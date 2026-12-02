import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-apptteul-footer="">
      <div className="site-footer-inner">
        <p className="site-footer-copy">
          <a href="https://apptteul.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>앱뜰</a>의 교육용 앱
        </p>
        <div className="site-footer-links">
          <Link href="/privacy">개인정보 처리방침</Link>
          <span className="site-footer-divider">|</span>
          <Link href="/terms">이용약관</Link>
          <span className="site-footer-divider">|</span>
          <Link href="/consent-sample">가정통신문 예시</Link>
        </div>
      </div>
    </footer>
  );
}
