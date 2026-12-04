import dns from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

// 교사가 넣은 그림 주소를 서버가 대신 받아 올 때 쓰는 안전장치.
// 서버 안쪽 주소(내부망·자기 자신·클라우드 설정 주소)로는 접속하지 않고,
// 크기와 형식이 그림으로 확인된 것만 돌려준다.
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const ALLOWED_PORTS = new Set(['', '80', '443']);

const blockedAddresses = new net.BlockList();
[
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 3],
].forEach(([address, prefix]) => blockedAddresses.addSubnet(address, prefix, 'ipv4'));
[
  ['::', 127],
  ['64:ff9b::', 96],
  ['2001:db8::', 32],
  ['fc00::', 7],
  ['fe80::', 10],
  ['ff00::', 8],
].forEach(([address, prefix]) => blockedAddresses.addSubnet(address, prefix, 'ipv6'));

export function isBlockedAddress(address) {
  const family = net.isIP(address);
  if (family === 4) {
    return blockedAddresses.check(address, 'ipv4');
  }
  if (family === 6) {
    // IPv4를 감싼 IPv6 주소(::ffff:…)는 안에 든 IPv4로 판단하고, 풀어 쓸 수 없는 꼴은 막는다.
    if (/^::ffff:/i.test(address)) {
      const mapped = address.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
      return mapped ? blockedAddresses.check(mapped[1], 'ipv4') : true;
    }
    return blockedAddresses.check(address, 'ipv6');
  }
  return true;
}

// 접속 직전에 실제로 연결될 주소를 검사한다(이름만 검사하고 다른 주소로 연결되는 일을 막음).
function guardedLookup(hostname, options, callback) {
  const lookupOptions = typeof options === 'object' && options !== null ? options : {};
  dns.lookup(hostname, { ...lookupOptions, all: true }, (error, addresses) => {
    if (error) {
      callback(error);
      return;
    }
    if (addresses.length === 0 || addresses.some((entry) => isBlockedAddress(entry.address))) {
      callback(new Error('허용되지 않는 주소'));
      return;
    }
    if (lookupOptions.all) {
      callback(null, addresses);
      return;
    }
    callback(null, addresses[0].address, addresses[0].family);
  });
}

function parseImageUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch (_) {
    throw new Error('주소 형식 오류');
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('http(s) 주소만 허용');
  }
  if (url.username || url.password) {
    throw new Error('계정 정보가 든 주소는 허용하지 않음');
  }
  if (!ALLOWED_PORTS.has(url.port)) {
    throw new Error('허용되지 않는 포트');
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(hostname) && isBlockedAddress(hostname)) {
    throw new Error('허용되지 않는 주소');
  }

  return url;
}

function detectImageMime(buffer) {
  if (buffer.length >= 8 && buffer.readUInt32BE(0) === 0x89504e47 && buffer.readUInt32BE(4) === 0x0d0a1a0a) {
    return 'image/png';
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  if (buffer.length >= 6 && ['GIF87a', 'GIF89a'].includes(buffer.toString('latin1', 0, 6))) {
    return 'image/gif';
  }
  if (
    buffer.length >= 12 &&
    buffer.toString('latin1', 0, 4) === 'RIFF' &&
    buffer.toString('latin1', 8, 12) === 'WEBP'
  ) {
    return 'image/webp';
  }
  return null;
}

function requestOnce(url, signal) {
  return new Promise((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;
    const request = client.get(
      url,
      {
        lookup: guardedLookup,
        signal,
        headers: { 'User-Agent': 'metacog-unicorn/1.0 (image fetch)', Accept: 'image/*' },
      },
      (response) => {
        const status = response.statusCode || 0;

        if (status >= 300 && status < 400 && response.headers.location) {
          response.resume();
          resolve({ redirect: response.headers.location });
          return;
        }
        if (status < 200 || status >= 300) {
          response.resume();
          reject(new Error(`이미지 응답 상태 ${status}`));
          return;
        }

        const declaredLength = Number(response.headers['content-length']);
        if (Number.isFinite(declaredLength) && declaredLength > MAX_IMAGE_BYTES) {
          response.destroy();
          reject(new Error('이미지가 너무 큼'));
          return;
        }

        const chunks = [];
        let received = 0;
        response.on('data', (chunk) => {
          received += chunk.length;
          if (received > MAX_IMAGE_BYTES) {
            response.destroy();
            reject(new Error('이미지가 너무 큼'));
            return;
          }
          chunks.push(chunk);
        });
        response.on('end', () => resolve({ buffer: Buffer.concat(chunks) }));
        response.on('error', reject);
        response.on('close', () => {
          if (!response.complete) {
            reject(new Error('연결이 중간에 끊김'));
          }
        });
      }
    );
    request.on('error', reject);
  });
}

export async function fetchImageSafely(rawUrl, { timeoutMs = 8000 } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  let url = parseImageUrl(rawUrl);

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const result = await requestOnce(url, signal);

    if (result.redirect) {
      url = parseImageUrl(new URL(result.redirect, url).toString());
      continue;
    }

    const mime = detectImageMime(result.buffer);
    if (!mime) {
      throw new Error('그림 파일이 아님(PNG·JPEG·GIF·WEBP만 허용)');
    }
    return { mime, buffer: result.buffer };
  }

  throw new Error('주소 이동이 너무 많음');
}
