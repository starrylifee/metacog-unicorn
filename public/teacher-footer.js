/* 앱뜰 · 수업별 정보 처리 범위와 교사 자기점검. 외부 호출이나 브라우저 저장을 하지 않습니다. */
(() => {
  'use strict';
  const selector = ".site-footer";
  const mount = () => {
    const anchor = document.querySelector(selector);
    if (!anchor || document.getElementById('tdg-profile')) return;
    const slot = document.createElement('div');
    slot.id = 'tdg-slot';
    slot.setAttribute('lang', 'ko');
    slot.innerHTML = String.raw`
<style>
#tdg-slot,#tdg-sheet{box-sizing:border-box!important;display:block;min-width:0;line-height:normal;letter-spacing:normal;color-scheme:light;isolation:isolate}
#tdg-slot{width:100%;max-width:650px;flex:0 0 auto;margin-inline:auto;padding:1px 6px 4px;position:relative;z-index:1;pointer-events:auto}
#tdg-slot #tdg-profile#tdg-profile{margin:7px auto!important}
#tdg-slot #tdg-profile#tdg-profile summary:focus-visible,#tdg-sheet :focus-visible{outline:3px solid #347b69!important;outline-offset:3px!important}
#tdg-sheet{position:fixed!important;inset:0!important;width:min(680px,calc(100vw - 20px))!important;max-width:none!important;height:fit-content!important;max-height:90vh!important;max-height:90dvh!important;overflow-y:auto!important;overscroll-behavior:contain;margin:auto!important;padding:0 12px 12px!important;color:#13221c!important;border:2px solid #192d23!important;border-radius:18px!important;background:#f7faf7!important;box-shadow:0 12px 70px #061e1f44!important;pointer-events:auto!important;text-align:left;text-shadow:none;touch-action:pan-y;user-select:text}
#tdg-sheet:not([open]){display:none!important}
#tdg-sheet::backdrop{background:rgba(10,23,22,.57)}
#tdg-sheet .tdg-bar{display:flex!important;justify-content:space-between;align-items:center;gap:8px;position:sticky;top:0;z-index:1;background:#f7faf7;color:#12261b;padding:9px 0 7px;font:700 15px/1.4 system-ui,sans-serif}
#tdg-sheet .tdg-close{all:unset;display:block;flex:none;padding:8px 13px;cursor:pointer;border:1px solid #adbcaf;border-radius:12px;background:white;color:#1e3d2b;font:700 14px/1.2 system-ui,sans-serif}
#tdg-sheet .tdg-context{display:block;margin:0 0 6px;padding:10px 13px;border-radius:10px;background:#e2f3ed;color:#172f26;font:500 14px/1.65 system-ui,'Malgun Gothic',sans-serif;letter-spacing:normal;text-align:left;white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
/* The inline control occupies the existing terms row. Its full description stays in the dialog. */
#tdg-slot[data-inline]{
  display:inline-flex!important;position:relative!important;inset:auto!important;vertical-align:middle!important;
  flex:0 0 auto!important;align-items:center!important;align-self:center!important;justify-content:center!important;
  container-type:normal!important;box-sizing:border-box!important;width:max-content!important;max-width:100%!important;
  min-width:0!important;height:18px!important;min-height:0!important;padding:0!important;margin:0 2px!important;
  line-height:1!important;white-space:nowrap!important;overflow:visible!important;letter-spacing:normal!important;
  pointer-events:auto!important;z-index:1;isolation:isolate;text-align:left;cursor:pointer
}
#tdg-slot[data-inline][data-spaced]{margin-left:9px!important}
#tdg-slot[data-inline] #tdg-profile#tdg-profile:not([open]){
  display:block!important;flex:none!important;width:max-content!important;max-width:none!important;
  border:1px solid #17241a!important;border-radius:18px!important;box-shadow:1px 1px 0 #17241a!important;
  padding:3px 7px 3px 5px!important;height:28px!important;margin:0!important;
  font:600 12px/1.25 system-ui,'Malgun Gothic',sans-serif!important;overflow:visible!important
}
#tdg-slot[data-inline] #tdg-profile#tdg-profile>summary{
  display:inline-flex!important;flex-wrap:nowrap!important;align-items:center!important;
  height:20px!important;margin:0!important;padding:0!important;white-space:nowrap!important;gap:5px!important;vertical-align:top!important
}
#tdg-slot[data-inline] #tdg-profile#tdg-profile>summary svg{
  width:20px!important;height:20px!important;min-width:20px!important;min-height:20px!important;max-width:20px!important;max-height:20px!important;flex:none!important
}
#tdg-slot[data-inline] #tdg-profile#tdg-profile .tdg-t{font:700 12px/20px system-ui,'Malgun Gothic',sans-serif!important;white-space:nowrap!important}
#tdg-slot[data-inline] #tdg-profile#tdg-profile .tdg-s{
  max-width:none!important;flex:none!important;display:inline-block!important;font-size:11px!important;
  overflow:visible!important;text-overflow:clip!important;line-height:18px!important;white-space:nowrap!important
}
#tdg-slot[data-inline] #tdg-profile#tdg-profile .tdg-c{
  display:inline-flex!important;align-items:center!important;flex:none!important;white-space:nowrap!important;
  font:700 11.5px/18px system-ui,'Malgun Gothic',sans-serif!important;border-radius:12px!important;
  padding:0 6px!important;margin:0!important;height:18px!important
}
#tdg-slot[data-inline] #tdg-profile#tdg-profile .tdg-m{display:none!important}
#tdg-slot[data-inline]:not([data-size="full"]) #tdg-profile#tdg-profile .tdg-s,
#tdg-slot[data-inline]:is([data-size="short"],[data-size="small"]) #tdg-profile#tdg-profile .tdg-t,
#tdg-slot[data-inline][data-size="small"] #tdg-profile#tdg-profile .tdg-c .tdg-prefix{display:none!important}
#tdg-slot[data-inline][data-size="small"] #tdg-profile#tdg-profile:not([open]){
  padding-inline:3px!important
}
#tdg-slot[data-inline][data-size="small"] #tdg-profile#tdg-profile>summary{gap:3px!important}
#tdg-slot[data-inline][data-size="small"] #tdg-profile#tdg-profile .tdg-c{padding-inline:4px!important}
#tdg-slot[data-inline] #tdg-profile#tdg-profile:hover{background:#f3faf0!important}
/* Give the expanded chart its own box. The mini summary normally reserves only 20px. */
#tdg-sheet#tdg-sheet{width:min(744px,calc(100vw - 20px))!important;max-height:94vh!important;max-height:94dvh!important;box-sizing:border-box!important;line-height:1.5!important}
#tdg-sheet#tdg-sheet .tdg-bar{z-index:2;min-height:52px}
#tdg-sheet#tdg-sheet .tdg-bar span{font:700 15px/1.4 system-ui,'Malgun Gothic',sans-serif;white-space:normal;overflow-wrap:anywhere}
#tdg-sheet#tdg-sheet .tdg-context{padding:9px 12px;font-size:13.5px;line-height:1.55}
#tdg-sheet #tdg-profile#tdg-profile[open]{
  width:100%!important;max-width:none!important;min-width:0!important;margin:10px auto 3px!important;
  padding:14px 16px!important;border:1px solid #b7c7bc!important;border-radius:14px!important;
  box-shadow:none!important;font:400 13px/1.55 system-ui,'Malgun Gothic',sans-serif!important
}
#tdg-sheet #tdg-profile#tdg-profile[open]>summary{
  display:grid!important;height:auto!important;min-height:106px!important;max-height:none!important;
  grid-template-columns:106px max-content!important;grid-template-rows:auto auto!important;
  align-items:center!important;justify-content:center!important;gap:5px 15px!important;
  padding:0!important;margin:0!important;line-height:1.4!important;white-space:normal!important;
  position:static!important;overflow:visible!important
}
#tdg-sheet #tdg-profile#tdg-profile[open]>summary svg{grid-row:1 / 3!important;grid-column:1!important;align-self:center!important;
 width:106px!important;height:106px!important;max-width:106px!important;max-height:106px!important}
#tdg-sheet #tdg-profile#tdg-profile .tdg-t{grid-column:2!important;grid-row:1!important;align-self:end!important;font-size:15px!important}
#tdg-sheet #tdg-profile#tdg-profile .tdg-c{grid-column:2!important;grid-row:2!important;align-self:start!important;justify-self:start!important;font-size:13px!important;height:auto!important;line-height:1.5!important}
#tdg-sheet #tdg-profile#tdg-profile :is(.tdg-s,.tdg-m){display:none!important}
#tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b{font-size:13px!important;line-height:1.55!important}
#tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b .tdg-sh{color:#21533c!important;font-size:13px!important}
#tdg-sheet #tdg-profile#tdg-profile[open] .tdg-ax>li{margin:0!important;line-height:1.6!important}
#tdg-sheet #tdg-profile#tdg-profile[open] .tdg-pr>li{margin:0!important;padding-block:3px!important;line-height:1.55!important}
#tdg-sheet #tdg-profile#tdg-profile[open] .tdg-ax+.tdg-sh{clear:both!important;border-top:1px solid #dae2da!important;padding-top:9px!important}
@media(min-width:590px){
  #tdg-sheet #tdg-profile#tdg-profile[open]>summary{
    float:left!important;width:164px!important;min-height:174px!important;
    display:flex!important;flex-flow:column nowrap!important;gap:6px!important;
    justify-content:center!important;align-items:center!important
  }
  #tdg-sheet #tdg-profile#tdg-profile[open]>summary :is(.tdg-t,.tdg-c){align-self:center!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b{margin:0!important;border:0!important;padding:0!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b>:is(.tdg-n,.tdg-ax,.tdg-n+.tdg-sh){margin-inline-start:188px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b>.tdg-n{margin-bottom:2px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b>.tdg-n+.tdg-sh{margin-top:4px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-b>.tdg-ax{min-height:126px!important}
}
@media(max-width:440px){
  #tdg-sheet#tdg-sheet{padding-inline:8px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open]{padding:12px 10px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open]>summary{grid-template-columns:96px max-content!important;column-gap:10px!important;min-height:96px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open]>summary svg{width:96px!important;height:96px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-t{font-size:14px!important}
  #tdg-sheet #tdg-profile#tdg-profile[open] .tdg-pr b{flex:0 0 56px!important}
}
[data-tdg-row]{min-width:0;max-width:100%;align-items:center!important}
[data-tdg-row="base"]{flex-wrap:wrap!important;row-gap:5px!important;column-gap:10px!important}
[data-tdg-row="base"]>a,[data-tdg-row="base"]>span{white-space:nowrap!important}
[data-tdg-row="base"][data-tdg-tight]{column-gap:6px!important;justify-content:center!important}
[data-tdg-row="base"][data-tdg-stack]>span:first-child{flex-basis:100%!important;text-align:center!important}
[data-tdg-row="base"][data-tdg-stack]{justify-content:center!important}
[data-tdg-row="base"][data-tdg-compact] > :is(a,span){font-size:12px!important}
[data-tdg-row="base"][data-tdg-compact]>span a{font-size:inherit!important}
[data-tdg-row="base"][data-tdg-compact]{column-gap:5px!important}
[data-tdg-row="base"][data-tdg-compact]>a{padding-inline:0!important}
#tdg-slot[data-inline][data-hold]>#tdg-profile{display:none!important}
.site-footer-links[data-tdg-row]{align-items:center!important;flex-wrap:wrap;justify-content:center;gap:6px 9px}@media(max-width:580px){.site-footer-links[data-tdg-row]{font-size:12px!important;gap:6px}.site-footer-links[data-tdg-row] a{font-size:12px!important}}@media(max-width:640px){.site-footer-inner:has([data-tdg-row]){display:flex!important;justify-content:center!important;align-items:center!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:10px!important;padding:13px 8px!important}.site-footer-inner .site-footer-copy{margin:0!important}.site-footer-links[data-tdg-row]{width:100%!important;gap:5px!important;justify-content:center!important}.site-footer-links[data-tdg-row]>.site-footer-divider{display:none!important}.site-footer-links[data-tdg-row]>a{font-size:12px!important;white-space:nowrap!important;letter-spacing:-.03em!important}.site-footer-links[data-tdg-row] #tdg-slot{margin-left:0!important}}
@media screen{body:has(>.page-container>.entry-container):has(>.site-footer #tdg-slot){display:flex;flex-direction:column;min-height:100dvh}.page-container:has(>.entry-container):has(+.site-footer){min-height:0;flex:1 0 auto}.page-container:has(+.site-footer)>.entry-container{flex:1 0 auto;min-height:0;padding-block:clamp(14px,2.6dvh,38px)!important}.page-container:has(>.entry-container)+.site-footer{flex:none}.page-container:has(>.entry-container)+.site-footer .site-footer-inner{padding-block:14px max(15px,env(safe-area-inset-bottom));row-gap:9px}.entry-card .entry-divider{margin-block:clamp(10px,1.7vh,20px)}.entry-card>.subtitle{margin-bottom:clamp(13px,2.1vh,28px)}.entry-card>.heading-hero{margin-bottom:10px}.entry-card>.card-glass{padding-block:clamp(16px,2.8vh,30px)}.entry-card .form-group{margin-bottom:clamp(13px,2.2vh,21px)}.entry-card>.unicorn-avatar-large{width:clamp(72px,11vh,116px);height:clamp(72px,11vh,116px);margin-bottom:12px}.site-footer-links[data-tdg-row] #tdg-slot[data-inline]{height:16px!important}}@media(max-width:580px){.page-container:has(+.site-footer)>.entry-container{padding:14px 18px!important}.entry-card>.unicorn-avatar-large{width:76px;height:76px;margin-bottom:9px;font-size:2.65rem}.entry-card>.heading-hero{margin-bottom:6px;line-height:1.2}.entry-card>.subtitle{font-size:15px;line-height:1.4;word-break:keep-all;margin-bottom:13px}.page-container:has(>.entry-container)+.site-footer .site-footer-inner{padding-block:11px max(14px,env(safe-area-inset-bottom))}.entry-card>.card-glass{padding:16px}.entry-card .entry-divider{margin-block:12px}.entry-card .form-group{margin-bottom:13px}}
@media print{#tdg-slot,#tdg-sheet{display:none!important}}
</style>
<!--tdg-profile:start--><style id="tdg-pcss">#tdg-pcss#tdg-pcss{display:none!important}#tdg-profile#tdg-profile,#tdg-profile#tdg-profile :where(*:not(svg):not(svg *)){all:revert!important;box-sizing:border-box!important}#tdg-profile#tdg-profile{display:block!important;visibility:visible!important;opacity:1!important;position:static!important;float:none!important;clear:both!important;width:auto!important;max-width:650px!important;height:auto!important;min-height:0!important;max-height:none!important;margin:12px auto!important;padding:10px 14px!important;background:#fff!important;color:#10120e!important;border:2px solid #10120e!important;border-radius:14px!important;box-shadow:3px 3px #10120e!important;font:13px/1.55 system-ui,"Malgun Gothic",sans-serif!important;letter-spacing:normal!important;text-transform:none!important;text-align:left!important;text-indent:0!important;overflow:visible!important;overflow-wrap:anywhere!important;word-break:keep-all!important;transform:none!important;filter:none!important;clip:auto!important;clip-path:none!important;pointer-events:auto!important}#tdg-profile#tdg-profile :where(*:not(svg):not(svg *)){font-family:inherit!important;font-size:inherit!important;line-height:inherit!important;color:inherit!important;letter-spacing:inherit!important;text-transform:none!important;text-align:inherit!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important;filter:none!important;clip:auto!important;clip-path:none!important;overflow:visible!important;max-height:none!important;float:none!important;position:static!important;visibility:inherit!important;opacity:1!important;pointer-events:auto!important}#tdg-profile#tdg-profile>summary{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:4px 8px!important;margin:0!important;padding:0!important;cursor:pointer!important;list-style:none!important}#tdg-profile#tdg-profile>summary::-webkit-details-marker{display:none!important}#tdg-profile#tdg-profile>summary::marker{content:""!important}#tdg-profile#tdg-profile .tdg-t{display:inline!important;font-weight:700!important;font-size:14px!important;color:#10120e!important;white-space:nowrap!important}#tdg-profile#tdg-profile .tdg-c{display:inline-block!important;flex:none!important;padding:1px 8px!important;background:#f0f0e8!important;color:#10120e!important;border-radius:999px!important;font-size:11px!important;font-weight:700!important;white-space:nowrap!important}#tdg-profile#tdg-profile .tdg-c.tdg-c1{background:#ddf23d!important}#tdg-profile#tdg-profile .tdg-m{display:inline!important;margin-left:auto!important;color:#52554f!important;white-space:nowrap!important}#tdg-profile#tdg-profile .tdg-b{display:block!important;margin:10px 0 0!important;padding:10px 2px 2px!important;border-top:1px solid #ddddd5!important}#tdg-profile#tdg-profile:not([open]) .tdg-b{display:none!important}#tdg-profile#tdg-profile .tdg-n{display:block!important;font-weight:700!important;margin:0 0 6px!important}#tdg-profile#tdg-profile .tdg-sh{display:block!important;margin:8px 0 4px!important;padding:0!important;font-size:12px!important;font-weight:700!important;color:#52554f!important}#tdg-profile#tdg-profile ul{display:block!important;list-style:none!important;margin:0 0 8px!important;padding:0!important}#tdg-profile#tdg-profile li{display:flex!important;align-items:baseline!important;gap:8px!important;margin:3px 0!important;padding:0!important;list-style:none!important}#tdg-profile#tdg-profile .tdg-ax li>b{display:block!important;flex:0 0 92px!important;margin:0!important;padding:0!important;font-weight:700!important}#tdg-profile#tdg-profile .tdg-pr li>b{display:block!important;flex:0 0 72px!important;margin:0!important;padding:0!important;font-weight:700!important}#tdg-profile#tdg-profile .tdg-pr li.tdg-wait>b{color:#52554f!important}#tdg-profile#tdg-profile li>.tdg-v{display:block!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;padding:0!important}#tdg-profile#tdg-profile .tdg-u-txt{color:#7b7e76!important}#tdg-profile#tdg-profile .tdg-f{display:block!important;margin:8px 0 0!important;padding:8px 0 0!important;border-top:1px solid #ddddd5!important;color:#52554f!important;font-size:12px!important}#tdg-profile#tdg-profile :where(*)::before,#tdg-profile#tdg-profile :where(*)::after,#tdg-profile#tdg-profile::before,#tdg-profile#tdg-profile::after{content:none!important;display:none!important}#tdg-profile#tdg-profile svg{display:block!important;visibility:visible!important;opacity:1!important;flex:none!important;color:#10120e!important;width:44px!important;height:44px!important;min-width:44px!important;max-width:44px!important;min-height:44px!important;max-height:44px!important;margin:0!important;padding:0!important;border:0!important;outline:none!important;background:none!important;box-shadow:none!important;box-sizing:border-box!important;position:static!important;float:none!important;transform:none!important;filter:none!important;clip:auto!important;clip-path:none!important;overflow:visible!important;pointer-events:none!important}#tdg-profile#tdg-profile svg *{display:inline!important;visibility:visible!important;opacity:1!important;color:#10120e!important;fill-opacity:1!important;stroke-opacity:1!important;stroke-dasharray:none!important;stroke-dashoffset:0!important;stroke-linecap:butt!important;stroke-linejoin:miter!important;transform:none!important;filter:none!important;clip:auto!important;clip-path:none!important;vector-effect:none!important}#tdg-profile#tdg-profile svg .tdg-k{fill:#10120e!important;stroke:none!important}#tdg-profile#tdg-profile svg .tdg-l{fill:#ddf23d!important;stroke:#10120e!important;stroke-width:3px!important}#tdg-profile#tdg-profile svg .tdg-u{fill:#fff!important;stroke:#9a9e95!important;stroke-width:3px!important}#tdg-profile#tdg-profile svg .tdg-g{fill:none!important;stroke:#515849!important;stroke-width:1px!important}#tdg-profile#tdg-profile svg .tdg-a{fill:none!important;stroke:#81867a!important;stroke-width:1px!important}#tdg-profile#tdg-profile svg .tdg-p{fill:#93e8d1!important;fill-opacity:.78!important;stroke:#fff!important;stroke-width:4px!important}#tdg-profile#tdg-profile svg .tdg-d{fill:#fff!important;stroke:none!important}</style><details class="tdg-profile" id="tdg-profile"><summary><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="44" height="44" viewBox="-104 -104 208 208" style="flex:none;width:44px;height:44px;max-width:44px;margin:0"><polygon points="0,-101 78.96,-62.97 98.47,22.47 43.82,91 -43.82,91 -98.47,22.47 -78.96,-62.97" class="tdg-k" fill="#10120e"/><polygon points="0,-98 76.62,-61.1 60.2,-48.01 0,-77" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="76.62,-61.1 95.54,21.81 75.07,17.13 60.2,-48.01" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="95.54,21.81 42.52,88.29 33.41,69.37 75.07,17.13" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="42.52,88.29 -42.52,88.29 -33.41,69.37 33.41,69.37" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="-42.52,88.29 -95.54,21.81 -75.07,17.13 -33.41,69.37" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="-95.54,21.81 -76.62,-61.1 -60.2,-48.01 -75.07,17.13" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="-76.62,-61.1 0,-98 0,-77 -60.2,-48.01" class="tdg-l" fill="#ddf23d" stroke="#10120e" stroke-width="3"/><polygon points="0,-16 13.86,-8 13.86,8 0,16 -13.86,8 -13.86,-8" class="tdg-g" stroke="#515849" fill="none" stroke-width="1"/><polygon points="0,-32 27.71,-16 27.71,16 0,32 -27.71,16 -27.71,-16" class="tdg-g" stroke="#515849" fill="none" stroke-width="1"/><polygon points="0,-48 41.57,-24 41.57,24 0,48 -41.57,24 -41.57,-24" class="tdg-g" stroke="#515849" fill="none" stroke-width="1"/><polygon points="0,-64 55.43,-32 55.43,32 0,64 -55.43,32 -55.43,-32" class="tdg-g" stroke="#515849" fill="none" stroke-width="1"/><path class="tdg-a" d="M0 0L0 -64" stroke="#81867a" stroke-width="1"/><path class="tdg-a" d="M0 0L55.43 -32" stroke="#81867a" stroke-width="1"/><path class="tdg-a" d="M0 0L55.43 32" stroke="#81867a" stroke-width="1"/><path class="tdg-a" d="M0 0L0 64" stroke="#81867a" stroke-width="1"/><path class="tdg-a" d="M0 0L-55.43 32" stroke="#81867a" stroke-width="1"/><path class="tdg-a" d="M0 0L-55.43 -32" stroke="#81867a" stroke-width="1"/><polygon points="0,-32 13.86,-8 13.86,8 0,16 -41.57,24 -13.86,-8" class="tdg-p" fill="#93e8d1" fill-opacity=".78" stroke="white" stroke-width="4"/><circle class="tdg-d" cx="0" cy="-32" r="5" fill="white"/><circle class="tdg-d" cx="13.86" cy="-8" r="5" fill="white"/><circle class="tdg-d" cx="13.86" cy="8" r="5" fill="white"/><circle class="tdg-d" cx="0" cy="16" r="5" fill="white"/><circle class="tdg-d" cx="-41.57" cy="24" r="5" fill="white"/><circle class="tdg-d" cx="-13.86" cy="-8" r="5" fill="white"/></svg><strong class="tdg-t">SENDEV 정보 처리</strong><span class="tdg-c tdg-c1">원칙 7/7</span><span class="tdg-m">자세히 보기 ▾</span></summary><div class="tdg-b"><span class="tdg-n">메타인지 유니콘 · 2026-12-20 확인</span><span class="tdg-sh">정보 처리 6항목</span><ul class="tdg-ax"><li><b>정보 민감도</b><span class="tdg-v">개인별 학습 기록</span></li><li><b>식별 가능성</b><span class="tdg-v">이름·학번 등</span></li><li><b>수집 범위</b><span class="tdg-v">여러 종류의 기록</span></li><li><b>보관 기간</b><span class="tdg-v">학기 이후까지</span></li><li><b>열람 범위</b><span class="tdg-v">담당 교사까지</span></li><li><b>외부 전송</b><span class="tdg-v">외부 서비스 여러 곳</span></li></ul><span class="tdg-sh">7대 원칙 자기점검 7/7</span><ul class="tdg-pr"><li class="tdg-ok"><b>배움</b><span class="tdg-v">아이가 오늘 배운 것을 유니콘에게 설명하고 말이 막힌 대목을 다음 질문으로 남기게 합니다.</span></li><li class="tdg-ok"><b>역할</b><span class="tdg-v">저는 AI와 나눈 대화에서 아이가 스스로 설명을 고친 순간을 찾아 다음 수업에 반영합니다.</span></li><li class="tdg-ok"><b>정보 보호</b><span class="tdg-v">과제 대화는 저장되어 담당 교사가 볼 수 있으니 친구의 사정이나 연락처는 쓰지 않도록 합니다.</span></li><li class="tdg-ok"><b>검토</b><span class="tdg-v">일부러 개념을 뒤섞은 답을 넣고 유니콘이 오해를 그대로 받아들이는 대목이 있는지 살핍니다.</span></li><li class="tdg-ok"><b>공공성</b><span class="tdg-v">대화창에 글을 넣기 어려운 아이는 친구에게 가르쳐 보고 막힌 부분을 그림으로 남깁니다.</span></li><li class="tdg-ok"><b>저작물</b><span class="tdg-v">교과서의 설명을 그대로 옮기기 전에 아이가 자기 말로 바꾼 예를 하나 덧붙이게 합니다.</span></li><li class="tdg-ok"><b>설명</b><span class="tdg-v">AI가 이해한 듯 대답해도 다른 예로 다시 설명할 수 있는지 스스로 확인하게 합니다.</span></li></ul><span class="tdg-f">개발자가 스스로 점검하고 적은 정보 처리 범위와 7대 원칙 자기점검입니다. 바깥 7칸은 7대 원칙 확인 여부, 가운데 6축은 바깥으로 갈수록 정보를 적게, 짧게, 좁게 다룹니다. 안전 등급이나 점수가 아니며, 교육청 인증이나 학교 심의 결과를 뜻하지 않습니다.</span></div></details><!--tdg-profile:end-->`;
    const profile = slot.querySelector('details');
    const summary = profile.querySelector('summary');
    summary.setAttribute('aria-expanded', 'false');
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.setAttribute('aria-label', '정보 처리 6항목과 교사 자기점검 7개 확인 내용 보기');
    const row = anchor.querySelector('.site-footer-links');
    const terms = row && Array.from(row.querySelectorAll('a,button')).find(el => /이용약관|^약관$|^terms$/i.test(el.textContent.replace(/\s/g, '')));
    const privacy = row && Array.from(row.querySelectorAll('a,button')).find(el => /개인정보|처리방침|privacy/i.test(el.textContent.replace(/\s/g, '')));
    const count = summary.querySelector('.tdg-c');
    const prefix = document.createElement('span');
    prefix.className = 'tdg-prefix';
    prefix.textContent = '원칙\u00a0';
    count.replaceChildren(prefix, document.createTextNode('7/7'));
    summary.title = '정보 처리 6항목과 교사 자기점검 7/7';
    if (row && terms) {
      slot.dataset.inline = '';
      slot.dataset.size = 'small';
      row.setAttribute('data-tdg-row','other');
      if (!getComputedStyle(row).display.includes('flex') || (parseFloat(getComputedStyle(row).columnGap)||0) < 3) slot.dataset.spaced = '';
      if (terms.parentElement === row) terms.after(slot); else row.append(slot);
      // Try the most informative label that keeps the existing policy links together.
      let lastWidth = -1;
      const fit = () => {
        if (!slot.isConnected || !slot.contains(profile) || !terms.offsetWidth || !row.offsetWidth) return;
        const center = n => { const b=n.getBoundingClientRect(); return b.top + b.height/2; };
        const check = () => {
          const a = profile.getBoundingClientRect(), b = row.getBoundingClientRect(), t = terms.getBoundingClientRect();
          const within = a.left >= 1 && a.right <= document.documentElement.clientWidth - 1 && b.left >= -2 &&
            b.right <= document.documentElement.clientWidth + 2 && row.scrollWidth <= row.clientWidth+3;
          return within && Math.abs(center(terms)-center(summary)) <= 6 && a.left >= t.right + 1;
        };
        const sizes = profile.classList.contains('tdg-mini') ? ['full','label','short','small'] : ['label','short','small'];
        slot.dataset.size = 'small';
        if (row.dataset.tdgRow === 'base') {
          const brand = row.firstElementChild;
          const split = () => brand && (Math.abs(center(brand) - center(terms)) > 9 || !check());
          row.removeAttribute('data-tdg-compact');
          row.removeAttribute('data-tdg-tight');
          row.removeAttribute('data-tdg-stack');
          if (split()) row.dataset.tdgTight = '';
          if (split()) row.dataset.tdgCompact = '';
          if (split()) row.dataset.tdgStack = '';
        }
        const tightHeight = row.offsetHeight;
        const outerHeight = row.parentElement?.offsetHeight || 0;
        const together = privacy && Math.abs(center(terms)-center(privacy)) <= 6;
        for (const size of sizes) {
          slot.dataset.size = size;
          if (row.offsetHeight > tightHeight + 2 || (row.parentElement?.offsetHeight || 0) > outerHeight + 3 || !check()) continue;
          if (together && Math.abs(center(terms)-center(privacy)) > 6) continue;
          break;
        }
        lastWidth = row.parentElement?.clientWidth || 0;
      };
      fit();
      if (document.fonts) document.fonts.ready.then(fit);
      const refit=()=>{ if (slot.isConnected) fit(); else window.removeEventListener('resize',refit); };
      window.addEventListener('resize', refit, {passive:true});
      if ('ResizeObserver' in window && row.parentElement) {
        const observer = new ResizeObserver(() => {
          if (!slot.isConnected) {observer.disconnect();window.removeEventListener('resize',refit);return;}
          if (row.parentElement?.clientWidth !== lastWidth || (!lastWidth && row.offsetWidth)) fit();
        });
        observer.observe(row.parentElement);
      }
      slot.addEventListener('tdg-return',fit);
    } else {
      anchor.append(slot);
    }
    const sheet = document.createElement('dialog');
    sheet.id = 'tdg-sheet';
    sheet.lang = 'ko';
    sheet.setAttribute('aria-label', '정보 처리와 교사 자기점검');
    sheet.innerHTML = `<div class="tdg-bar"><span>메타인지 유니콘</span><button type="button" class="tdg-close" autofocus>닫기</button></div><div class="tdg-context">학급 과제에서 학생이 나눈 대화와 제출 기록은 담당 교사가 확인합니다. 대화 처리와 선택한 연동 기능을 포함했습니다. 저장본을 따로 지우지 않으면 학기가 끝난 뒤에도 남을 수 있습니다.</div>`;
    sheet.querySelector('button').addEventListener('click', () => sheet.close());
    sheet.addEventListener('click', event => {
      const bounds = sheet.getBoundingClientRect();
      if (event.target === sheet && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) sheet.close();
    });
    sheet.addEventListener('close', () => {
      profile.open = false;
      slot.append(profile);
      slot.style.minHeight = '';
      slot.style.removeProperty('width');
      slot.dispatchEvent(new Event('tdg-return'));
      summary.setAttribute('aria-expanded', 'false');
      sheet.remove();
      summary.focus({preventScroll:true});
    });
    summary.addEventListener('click', event => {
      event.preventDefault();
      if (sheet.open) { sheet.close(); return; }
      if (!slot.isConnected) return;
      const container = slot.closest('dialog[open]') || document.body;
      if (slot.hasAttribute('data-inline')) slot.style.setProperty('width', slot.offsetWidth + 'px', 'important');
      else slot.style.minHeight = slot.offsetHeight + 'px';
      container.append(sheet);
      sheet.append(profile);
      profile.open = true;
      summary.setAttribute('aria-expanded', 'true');
      sheet.showModal();
      sheet.scrollTop = 0;
    });
    for (const el of [slot, sheet]) {
      for (const key of ['pointerdown','touchstart','click','keydown','keyup']) {
        el.addEventListener(key, e => e.stopPropagation());
      }
    }
  };
  mount();
  const observer = new MutationObserver(changes => {
    if (document.getElementById('tdg-profile')) return;
    if (changes.some(change => change.addedNodes.length)) mount();
  });
  observer.observe(document.body, {childList:true, subtree:true});
})();
