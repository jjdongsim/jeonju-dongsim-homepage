/* 2026-12-04 2027 협약원 대상 무료 원가 만들기 프로젝트 - 홈 첫 화면 팝업
   - 한 화면에 들어가는 크기(스크롤 없음), 손 모양 '자세히 보기' 버튼 → 안내 페이지(/wonga)로 이동
   - LIVE=false 동안은 주소에 ?wonga=1 이 있을 때만 보임 (대표님 최종 확인용) */
(function(){
  if (window.__wongaEv) return; window.__wongaEv = 1;
  var LIVE = true; /* 2026-12-05 대표님 정식 오픈 승인 */
  var force = /[?&]wonga=1/.test(location.search);
  if (!LIVE && !force) return;
  var KEY = 'jb-wonga-hide', today = new Date(Date.now() + 9*3600e3).toISOString().slice(0,10);
  if (!force) { try { if (localStorage.getItem(KEY) === today) return; } catch(e){} }
  var css = '.wg-ov{position:fixed;inset:0;z-index:9000;background:rgba(3,17,56,.6);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px)}'+
  '.wg-box{position:relative;width:min(400px,100%,calc((100vh - 190px)*0.8));background:#0b1b4a;border-radius:20px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.45);animation:wgIn .18s ease}'+
  '@keyframes wgIn{from{transform:translateY(14px) scale(.97);opacity:0}to{transform:none;opacity:1}}'+
  '.wg-box a.wg-img{display:block;line-height:0}.wg-box img{display:block;width:100%;height:auto;aspect-ratio:4/5}'+
  '.wg-act{padding:12px 16px 2px;background:#0b1b4a;text-align:center;display:flex;justify-content:center;-webkit-text-size-adjust:100%;text-size-adjust:100%}'+
  '.wg-go{position:relative;display:inline-flex;flex:0 1 auto;max-width:100%;align-items:center;justify-content:center;gap:.4em;width:auto;box-sizing:border-box;color:#031138;font:900 15px/1.2 "Pretendard Variable",Pretendard,system-ui,sans-serif;white-space:nowrap;text-decoration:none;padding:.67em 2.67em;border-radius:12px;border:1.5px solid rgba(3,17,56,.18);background-color:#fffdf5;background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20320%2042%27%20preserveAspectRatio%3D%27none%27%3E%3Cg%20fill%3D%27%23031138%27%20fill-opacity%3D%27.26%27%3E%3Cellipse%20cx%3D%2752%27%20cy%3D%2726%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%2052%2026)%27%2F%3E%3Crect%20x%3D%2754.6%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Cellipse%20cx%3D%2770%27%20cy%3D%2721%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%2070%2021)%27%2F%3E%3Crect%20x%3D%2772.6%27%20y%3D%278%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Cellipse%20cx%3D%27250%27%20cy%3D%2723.5%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%20250%2023.5)%27%2F%3E%3Crect%20x%3D%27252.6%27%20y%3D%2710.5%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Cellipse%20cx%3D%27268%27%20cy%3D%2718.5%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%20268%2018.5)%27%2F%3E%3Crect%20x%3D%27270.6%27%20y%3D%275.5%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Crect%20x%3D%27252.6%27%20y%3D%275.5%27%20width%3D%2716.6%27%20height%3D%272.2%27%2F%3E%3Cellipse%20cx%3D%27292%27%20cy%3D%2728%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%20292%2028)%27%2F%3E%3Crect%20x%3D%27294.6%27%20y%3D%2715%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Cpath%20d%3D%27M295.6%2015%20q5%203%203%209%20q-1-4-3-5z%27%2F%3E%3Cellipse%20cx%3D%27116%27%20cy%3D%2731%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%20116%2031)%27%2F%3E%3Crect%20x%3D%27118.6%27%20y%3D%2718%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3Cellipse%20cx%3D%27206%27%20cy%3D%2713.5%27%20rx%3D%273.3%27%20ry%3D%272.4%27%20transform%3D%27rotate(-22%20206%2013.5)%27%2F%3E%3Crect%20x%3D%27202.4%27%20y%3D%2713.5%27%20width%3D%271%27%20height%3D%2713%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E\"),linear-gradient(rgba(3,17,56,.22),rgba(3,17,56,.22)),linear-gradient(rgba(3,17,56,.22),rgba(3,17,56,.22)),linear-gradient(rgba(3,17,56,.22),rgba(3,17,56,.22)),linear-gradient(rgba(3,17,56,.22),rgba(3,17,56,.22)),linear-gradient(rgba(3,17,56,.22),rgba(3,17,56,.22));background-repeat:no-repeat;background-size:100% 100%,100% 1px,100% 1px,100% 1px,100% 1px,100% 1px;background-position:0 0,0 calc(50% - 10px),0 calc(50% - 5px),0 50%,0 calc(50% + 5px),0 calc(50% + 10px);box-shadow:0 6px 16px rgba(0,0,0,.25);letter-spacing:-.3px;text-shadow:0 0 3px #fffdf5,0 0 3px #fffdf5}'+
  '.wg-go:before{content:"\\1D11E";position:absolute;left:.2em;top:50%;transform:translateY(-56%);font:400 2.4em/1 "Noto Music","Segoe UI Symbol","Apple Symbols","Noto Sans Symbols 2",serif;color:rgba(3,17,56,.34);pointer-events:none}'+
  /* 2026-12-06 대표님 요청: 손가락 표시를 버튼 오른쪽 끝으로 */
    '.wg-go .hand{position:absolute;right:.7em;top:50%;margin-top:-.66em;line-height:1}'+
    '.wg-go:hover{background-color:#fff3d0}.wg-go .hand{font-size:1.13em;display:inline-block;animation:wgTap 1.1s ease-in-out infinite}'+
  '@keyframes wgTap{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) rotate(-8deg)}}'+
  '.wg-foot{display:flex;justify-content:space-between;align-items:center;padding:8px 16px 12px;background:#0b1b4a}'+
  '.wg-foot button{letter-spacing:0;background:none;border:0;color:#c9d3f2;font:700 13.5px "Pretendard Variable",Pretendard,system-ui,sans-serif;cursor:pointer;padding:6px 2px}'+
  '.wg-box.wg-land{display:grid;grid-template-rows:1fr auto;align-items:center}.wg-box.wg-land a.wg-img{grid-row:1/3;grid-column:1}.wg-box.wg-land .wg-act{grid-column:2;grid-row:1;padding:16px 18px;align-self:center}.wg-box.wg-land .wg-foot{grid-column:2;grid-row:2;padding:8px 18px 16px}'+
  '.wg-x{position:absolute;top:10px;right:10px;z-index:3;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#031138;font:700 22px/40px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var ov = document.createElement('div'); ov.className = 'wg-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','2027 협약원 대상 무료 원가 만들기 프로젝트');
  ov.innerHTML = '<div class="wg-box">'+
    '<a class="wg-img" href="/wonga"><img src="https://jbdongsim.co.kr/images/event/wonga-cover.jpg?v=2" alt="2027 협약 감사 이벤트 - 우리 원 원가 만들기 프로젝트. 전주동심과 2027년 협약을 맺어 주시는 원에 원하시는 노랫말과 리듬으로 우리 원만의 원가를 무료로 만들어 드립니다."></a>'+
    '<div class="wg-act"><a class="wg-go" href="/wonga">원가 만들기 자세히 보기<span class="hand">👆</span></a></div>'+
    '<div class="wg-foot"><button type="button" class="wg-hide">오늘 하루 보지 않기</button><button type="button" class="wg-cl">닫기</button></div></div>';
  function close(){ ov.remove(); document.documentElement.style.overflow = ''; }
  ov.addEventListener('click', function(e){
    if (e.target === ov || e.target.closest('.wg-x') || e.target.closest('.wg-cl')) return close();
    if (e.target.closest('.wg-hide')) { try { localStorage.setItem(KEY, today); } catch(_){} return close(); }
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && ov.isConnected) close(); });
  function fit(){ var act = ov.querySelector('.wg-act'), go = ov.querySelector('.wg-go'); if (!act || !go) return; var bxx = ov.querySelector('.wg-box'); var bw = bxx.dataset.side ? (+bxx.dataset.side) * 1.6 : (bxx.offsetWidth || 400); var fs = Math.round(Math.max(15, Math.min(22, bw * 0.0375)) * 2) / 2; go.style.fontSize = fs + 'px'; [].forEach.call(ov.querySelectorAll('.wg-foot button'), function(b){ b.style.fontSize = Math.max(13.5, fs * 0.9) + 'px'; }); var room = act.clientWidth - 32; while ((go.scrollWidth > go.clientWidth + 1 || go.offsetWidth >= room - 1) && fs > 9) { fs -= 0.5; go.style.fontSize = fs + 'px'; } }
  function size(){ var box = ov.querySelector('.wg-box'), act = ov.querySelector('.wg-act'), foot = ov.querySelector('.wg-foot'), img = ov.querySelector('a.wg-img'); if (!box) return; var coarse = matchMedia('(pointer:coarse)').matches, shortSide = Math.min(screen.width, screen.height); var kind = window.__wgKind || (!coarse ? 'pc' : (shortSide >= 600 ? 'tablet' : 'phone')); if (kind === 'pc') return; var pad = innerWidth <= 640 ? 8 : 16; ov.style.padding = pad + 'px';
    var land = kind === 'tablet' && innerWidth > innerHeight * 1.15; box.classList.toggle('wg-land', land);
    if (land) { var H = innerHeight - pad * 2 - 12, iw = Math.floor(H * 0.8), sw = Math.max(230, Math.min(320, Math.floor(iw * 0.6))); if (iw + sw > innerWidth - pad * 2) { iw = Math.floor((innerWidth - pad * 2) / 1.6); sw = Math.floor(iw * 0.6); } box.style.width = (iw + sw) + 'px'; box.style.gridTemplateColumns = iw + 'px ' + sw + 'px'; box.dataset.side = sw; return; }
    box.style.gridTemplateColumns = ''; delete box.dataset.side; var maxW = kind === 'tablet' ? 640 : 440; var extra = (act ? act.offsetHeight : 60) + (foot ? foot.offsetHeight : 45); var w = Math.floor(Math.min(maxW, innerWidth - pad * 2, (innerHeight - pad * 2 - extra - 12) / 1.25)); box.style.width = Math.max(220, w) + 'px'; }
  function relayout(){ size(); fit(); size(); }
  function show(){ document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden'; relayout(); setTimeout(relayout, 300); addEventListener('resize', relayout); }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
