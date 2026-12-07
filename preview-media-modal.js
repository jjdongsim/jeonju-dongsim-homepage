/* 전주동심 공통 자료 팝업: 카탈로그(사이트 이미지) · 영상(유튜브/사이트 mp4) · 웹 자료(iframe) · 부모교육 자세히 보기 */
(function () {
  var LIB = {"나은프로젝트":{"cat":["naun",10],"topic":"https://jbdongsim.co.kr/images/topic-naun.png","yt":"Szs5BbkMfz4","hideTop":1},"드아트빌":{"cat":["deart",28],"mp4":"https://jbdongsim.co.kr/assets/video-deart.mp4?v=1"},"프레아트빌":{"cat":["preart",16],"mp4":"https://jbdongsim.co.kr/assets/video-preart.mp4?v=1"},"한국프로젝트":{"cat":["kproject",26],"topic":"https://jbdongsim.co.kr/images/topic-kproject.png","mp4":"https://jbdongsim.co.kr/assets/video-kproject.mp4?v=2"},"점핑잉글리시":{"cat":["jumping",5],"mp4":"https://jbdongsim.co.kr/assets/video-jumping.mp4"},"챗키드로":{"cat":["chatkidro",1],"yt":"j-lABwWfYeU"},"하임슐레":{"cat":["heim",2],"yt":"44Qi4JZx0Yw"},"꼬모아르떼":{"cat":["como",2],"mp4":"https://jbdongsim.co.kr/assets/video-como.mp4"},"수학어드벤처":{"cat":["math",13],"yt":"1Y4joLOKvPU","sample":{"mp4":"https://jbdongsim.co.kr/assets/sample-math.mp4?v=1"}},"매쓰캥거루":{"cat":["kangaroo",2],"yt":"6wYn7oRZ4fo"},"테비박스":{"cat":["tevi",2],"yt":"1xMreF0I3_M"},"한글어드벤처":{"cat":["hangul",15],"yt":"YNncKp5VlNE","sample":{"mp4":"https://jbdongsim.co.kr/assets/sample-hangul.mp4?v=1"}},"이야기모자":{"cat":["iyagi",14],"yt":"ezWyWAiUy2o"},"플레이콩":{"cat":["playkong",14],"yt":"FAlfhPOWWAk"},"초록별 도보미":{"cat":["chorok",14],"yt":"nF2I4IOCMrA"},"누리과정 플러스":{"cat":["nuri3",12],"yt":"OvA4Lk_D8js","hideTop":1},"윙스 (WINGS)":{"cat":["wings",6],"yt":"Doh-z7O-AT4"},"티키토키":{"cat":["tikitoki",12],"mp4":"https://jbdongsim.co.kr/assets/video-tikitoki.mp4"},"책보플러스":{"cat":["chaekbo",16],"yt":"wt08c8a5XNU","hideTop":1},"도대체과학연구소":{"cat":["dodaeche",16],"yt":"fKQAAekBknA"},"젤리아이":{"cat":["jelly",18],"yt":"wLHiW259wgs"},"셀업키즈 (SEL UP)":{"cat":["selup",14],"mp4":"https://jbdongsim.co.kr/assets/video-selup.mp4?v=2"},"아이마이미":{"cat":["imimi",24],"yt":"0IWJkLha3zg"},"엉뚱한 과학":{"cat":["eongttung",15],"yt":"k99iMQq_krM"},"세힘":{"cat":["sehim",25],"yt":"mPxON3v35-U"},"오플레이":{"cat":["oplay",28],"yt":"0enHcdh1vqY"},"아이한글수":{"cat":["aihs2",5],"topic":"https://jbdongsim.co.kr/images/topic-aihs.jpg?v=4","topicLabel":"세트 연간 구성 · 유아(3,4,5세)","topicTab":"세트 연간보기"},"까르르한글수학":{"cat":["kkarr2",2],"yt":"akFoLQKYAzc","hideTop":1,"sample":{"yt":"OleQCwX6Ksg","label":"까르르 한글 STEP 2-1 · 처음 나의 모습은??"}}};
  var EXTRA = { bag: { title: '가방 카탈로그', cat: ['bag', 56], cta: '원 운영 지원' }, eboard: { title: '전자칠판 · 젤리아이 × 에이텍시스템 65인치 4K', cat: ['eboard', 8], cta: '원 운영 지원' }, playdot: { title: '독점수입교구 카탈로그', cat: ['playdot', 40], cta: '원 운영 지원' } };
  var css = document.createElement('style');
  css.textContent = [
    '.mm{position:fixed;inset:0;z-index:150;background:rgba(10,22,44,.62);display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
    '.mm.on{display:flex}body.mm-lock{overflow:hidden}',
    '.mm-box{position:relative;width:min(980px,100%);max-height:min(92vh,100%);background:#fff;border-radius:26px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35)}',
    '.mm-head{display:flex;align-items:center;gap:12px;padding:18px 20px 12px 24px;border-bottom:1px solid #EEF1F6}',
    '.mm-head h3{margin:0;font-size:19px;font-weight:800;color:#12294A;flex:1;line-height:1.35}',
    '.mm-head small{display:block;font-size:12.5px;font-weight:700;color:#7A8699;margin-bottom:2px}',
    '.mm-x{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:#F1F4F9;color:#12294A;font-size:26px;line-height:42px;cursor:pointer}',
    '.mm-tabs[hidden]{display:none!important}.mm-tabs{display:flex;gap:8px;padding:12px 24px 0}.mm-tabs button{border:1.5px solid #D5DCE7;background:#fff;color:#12294A;font:inherit;font-size:14px;font-weight:800;padding:8px 16px;border-radius:999px;cursor:pointer}.mm-tabs button.on{background:#12294A;border-color:#12294A;color:#fff}',
    '.mm-body{overflow:auto;-webkit-overflow-scrolling:touch;padding:16px 24px 20px;flex:1}',
    '.mm-topic{overflow:auto;-webkit-overflow-scrolling:touch;border:1px solid #E3E8F0;border-radius:14px;background:#fff}.mm-topic img{display:block;width:100%;height:auto;cursor:zoom-in}.mm-topic.zoom img{width:220%;max-width:none;cursor:zoom-out}@media(min-width:900px){.mm-topic.zoom img{width:170%}}',
    '.mm-video{position:relative;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000}.mm-video iframe,.mm-video video{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '.mm-video.mm-hidetop iframe{top:-34%;height:134%}.mm-video.mm-hidetop{background:#000}',
    '.mm-label{font-size:15px;font-weight:800;color:#12294A;margin:4px 0 10px}',
    '.mm-pages{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));align-items:start}.mm-pages button{position:relative;display:block;padding:0;border:0;background:#F4F6FA;border-radius:10px;overflow:hidden;cursor:zoom-in;box-shadow:0 2px 10px rgba(18,41,74,.10)}.mm-pages img{width:100%;height:auto;display:block}.mm-pages button span{position:absolute;right:6px;bottom:6px;background:rgba(18,41,74,.78);color:#fff;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:999px}',
    '@media(max-width:600px){.mm-pages{grid-template-columns:repeat(2,1fr);gap:10px}}@media(max-height:500px){.mm-pages{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}}',
    '.mz{position:fixed;inset:0;z-index:400;background:rgba(6,14,28,.96);display:none;flex-direction:column}.mz.on{display:flex}',
    '.mz-top{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px 6px 18px;color:#fff;font-weight:800;font-size:15px}.mz-top small{display:block;font-size:12px;font-weight:600;opacity:.7}',
    '.mz-x{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#12294A;font-size:28px;line-height:44px;cursor:pointer}',
    '.mz-stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 8px 12px}',
    '.mz-stage img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;background:#fff;border-radius:6px;cursor:zoom-in;box-shadow:0 16px 50px rgba(0,0,0,.5)}',
    '.mz.zoom .mz-stage{display:block;text-align:center}.mz.zoom .mz-stage img{max-width:none;max-height:none;width:min(1800px,220vw);cursor:zoom-out}',
    '.mz-nav{position:fixed;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#12294A;font-size:28px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);z-index:2}.mz-prev{left:8px}.mz-next{right:8px}.mz.single .mz-nav,.mz.zoom .mz-nav{display:none}',
    'body.mz-lock{overflow:hidden}',
    '.mm-hint{font-size:12.5px;color:#7A8699;margin:10px 0 0}',
    '.mm-frame{width:100%;height:min(70vh,760px);border:0;border-radius:14px;background:#F4F6FA}',
    '.mm-foot{display:grid;gap:10px;padding:14px 24px 20px;border-top:1px solid #EEF1F6}',
    '.mm-foot a,.mm-foot button{display:block;text-align:center;font:inherit;font-size:16px;font-weight:800;padding:15px;border-radius:999px;text-decoration:none;cursor:pointer}',
    '.mm-cta{background:#1D3150;color:#fff;border:0}.mm-share{background:#F3F6FB;color:#1D3150;border:1.5px solid #D5DCE7}',
    '.mm-pe .pe-card-top{display:flex;gap:16px;align-items:flex-start;margin-bottom:12px}.mm-pe .pe-card-top img{width:120px;border-radius:12px}',
    '.mm-pe .pe-images img{max-width:100%;height:auto}.mm-pe .pe-detail-body{display:block!important}',
    '@media(min-width:700px){.mm-foot{grid-template-columns:2fr 1fr}}',
    '@media(max-width:600px){.mm{padding:8px}.mm-box{border-radius:20px;max-height:94vh}.mm-head{padding:14px 14px 10px 18px}.mm-body{padding:12px 14px 16px}.mm-tabs{padding:10px 14px 0}.mm-foot{padding:12px 14px 16px}.mm-pe .pe-card-top img{width:88px}}',
    ".mm-box.wide{width:min(1320px,100%);height:min(92vh,940px);max-height:none}",
    ".mm-box.wide .mm-body{padding:0;overflow:hidden;display:flex;flex-direction:column;min-height:0}",
    ".mm-split{display:grid;grid-template-columns:minmax(0,1fr);flex:1;min-height:0}.mm-box.has-side .mm-split{grid-template-columns:minmax(0,1fr) 340px}",
    ".mm-main{display:flex;flex-direction:column;min-height:0;min-width:0;background:#EDF1F7;padding:16px 18px 14px}",
    ".mm-mscroll{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch}",
    ".mv{display:flex;flex-direction:column;flex:1;min-height:0}",
    ".mv-stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px 52px}",
    ".mv-img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:8px;background:#fff;box-shadow:0 14px 40px -16px rgba(18,41,74,.45);cursor:zoom-in;transition:opacity .18s}",
    ".mv-img.ld{opacity:.35}",
    ".mv-arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#12294A;font-size:26px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(18,41,74,.22)}.mv-arrow.prev{left:4px}.mv-arrow.next{right:4px}.mv-arrow:disabled{opacity:.3;cursor:default}",
    ".mv-bar{flex:none;display:flex;align-items:center;gap:12px;padding:12px 4px 0}",
    ".mv-bar button{flex:none;font:inherit;font-size:14px;font-weight:800;padding:10px 18px;border-radius:999px;border:1.5px solid #C9D2E0;background:#fff;color:#12294A;cursor:pointer}.mv-bar button:disabled{opacity:.4;cursor:default}",
    ".mv-bar .mv-big{background:#12294A;border-color:#12294A;color:#fff}",
    ".mv-num{flex:none;font-weight:800;font-size:16px;color:#12294A;min-width:64px;text-align:center}",
    ".mv-range{flex:1;min-width:60px;accent-color:#12294A;cursor:pointer}",
    ".mm-side{display:flex;flex-direction:column;gap:0;padding:22px 22px 18px;border-left:1px solid #EEF1F6;overflow:auto;background:#fff}",
    ".ms-area{font-size:13px;font-weight:800;color:#1F8A70;letter-spacing:.02em}",
    ".ms-name{margin:6px 0 0;font-size:25px;font-weight:800;line-height:1.3;color:#12294A;word-break:keep-all}",
    ".ms-intro{margin:12px 0 0;font-size:15px;line-height:1.65;color:#4A5568;word-break:keep-all}",
    ".ms-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.ms-chips span{font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:#EEF4FF;color:#2F5DB0}.ms-chips span.v{background:#F4EFE4;color:#7A5A1E}",
    ".ms-h{margin:20px 0 10px;font-size:15px;font-weight:800;color:#12294A}",
    ".ms-pts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}",
    ".ms-pts li{position:relative;padding:11px 14px 11px 34px;border-radius:12px;background:#F3F6FB;font-size:14.5px;font-weight:700;line-height:1.45;color:#1E2B42;word-break:keep-all}",
    ".ms-pts li::before{content:'✓';position:absolute;left:13px;top:10px;color:#1F8A70;font-weight:900}",
    ".ms-btns{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;gap:9px}",
    ".ms-btns a,.ms-btns button{display:block;text-align:center;font:inherit;font-size:15.5px;font-weight:800;padding:14px;border-radius:999px;text-decoration:none;cursor:pointer}",
    ".ms-cta{background:#1F8A70;color:#fff;border:0;box-shadow:0 10px 22px -12px rgba(31,138,112,.8)}.ms-tel{background:#fff;color:#12294A;border:1.5px solid #12294A}.ms-share{background:#F3F6FB;color:#1D3150;border:1.5px solid #D5DCE7;font-size:14px!important;padding:10px!important}",
    ".ms-note{margin-top:8px;text-align:center;font-size:12.5px;color:#8A94A6}",
    ".mm-box.has-side .mm-foot{display:none}",
    "@media(max-width:899px){.mm-box.wide{height:auto;max-height:94vh}.mm-box.wide .mm-body{overflow:auto;display:block}.mm-split,.mm-box.has-side .mm-split{display:block}.mm-main{padding:10px 10px 12px}.mv-stage{height:min(58vh,560px);padding:0 4px}.mv-arrow{width:38px;height:38px;font-size:22px}.mv-bar{gap:8px;padding-top:10px}.mv-bar button{padding:8px 12px;font-size:13px}.mv-num{min-width:52px;font-size:14px}.mm-side{border-left:0;border-top:1px solid #EEF1F6;padding:16px 16px 18px}.ms-name{font-size:21px}.mm-mscroll{overflow:visible}}",
    "@media(max-width:480px){.mv-bar .mv-txt{display:none}.mv-bar{gap:6px}.mv-bar button{padding:8px 10px;font-size:12.5px}.mv-num{min-width:44px;font-size:13px}.mv-range{min-width:24px}.mm-box.wide .mm-body{overflow-x:hidden}}",
    ".mm.mm-full{padding:0}",
    ".mm-box.mwide{width:100%;height:100%;max-height:none;border-radius:0}",
    ".mm-box.mwide .mm-head small{color:#D9694F;font-size:14px;margin-bottom:3px}.mm-box.mwide .mm-head h3{font-size:21px}",
    ".mm-box.mwide .mm-body{padding:0;overflow:hidden;display:flex;flex-direction:column;min-height:0;flex:1}",
    ".mm-box.mwide .mm-split{display:flex;flex-direction:column;flex:1;min-height:0}",
    ".mm-box.mwide .mm-main{flex:1;min-height:0;display:flex;flex-direction:column;background:#EDF1F7;padding:14px 12px 0}",
    ".mm-box.mwide .mv-stage{flex:1;min-height:0;height:auto;padding:0 2px 14px}",
    ".mm-box.mwide .mv-arrow,.mm-box.mwide .mv-range{display:none}",
    ".mm-box.mwide .mv-bar{background:#fff;margin:0 -12px;padding:12px;border-top:1px solid #EEF1F6;gap:8px}",
    ".mm-box.mwide .mv-num{flex:1;font-size:17px}",
    ".mm-box.mwide .mv-bar button{padding:10px 16px;font-size:14.5px}",
    ".mm-box.mwide .mv-bar .mv-txt{display:inline}",
    ".mm-box.mwide .mm-mscroll{overflow:auto;padding-bottom:14px}",
    ".mm-foot .mm-tel{display:none}.mm-box.mwide .mm-foot .mm-tel{display:block;background:#fff;color:#12294A;border:1.5px solid #12294A}",
    ".mm-box.mwide .mm-share{display:none}",
    ".mm-box.mwide .mm-foot{grid-template-columns:1fr 1fr;gap:10px;padding:12px;border-top:1px solid #EEF1F6}",
    ".mm-box.mwide .mm-cta{background:#3F8F6E}",
    ".mm-box.mwide .mm-foot a{padding:14px 6px;font-size:15px}",
    "@media(max-width:380px){.mm-box.mwide .mv-bar button{padding:9px 11px;font-size:13px}.mm-box.mwide .mv-num{font-size:15px}.mm-box.mwide .mm-foot a{font-size:13.5px}}",
    ".mv-all{display:none}",
    ".mm-box.mwide .mv-all{display:block;position:absolute;top:0;right:4px;z-index:2;font:inherit;font-size:13px;font-weight:800;color:#12294A;background:rgba(255,255,255,.95);border:1.5px solid #C9D2E0;border-radius:999px;padding:7px 12px;box-shadow:0 4px 12px -6px rgba(18,41,74,.4);cursor:pointer}",
    ".mm-box.mwide .mv-stage{padding-top:44px}",
    ".mv-grid{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding-bottom:14px}",
    ".mv-grid-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px}",
    ".mv-grid-top b{font-size:14px;color:#12294A;line-height:1.4}",
    ".mv-back{flex:none;white-space:nowrap;font:inherit;font-size:13.5px;font-weight:800;color:#fff;background:#12294A;border:0;border-radius:999px;padding:8px 14px;cursor:pointer}",
    ".mv-grid .mm-pages{grid-template-columns:repeat(2,1fr);gap:10px}",
    "@media(min-width:601px){.mv-grid .mm-pages{grid-template-columns:repeat(3,1fr)}}",
    '@media(max-height:560px){.mm{padding:6px}.mm-box{max-height:98vh;border-radius:16px}.mm-head{padding:8px 12px 6px 18px}.mm-head h3{font-size:16px}.mm-head small{font-size:11px;margin:0}.mm-x{width:36px;height:36px;line-height:36px;font-size:22px}.mm-tabs{padding:6px 18px 0}.mm-tabs button{padding:5px 12px;font-size:13px}.mm-body{padding:8px 18px 10px}.mm-foot{grid-template-columns:2fr 1fr;gap:8px;padding:8px 18px 10px}.mm-foot a,.mm-foot button{padding:9px;font-size:14px}}'
  ].join('');
  document.head.appendChild(css);
  var box = document.createElement('div');
  box.className = 'mm'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<div class="mm-box"><div class="mm-head"><h3></h3><button type="button" class="mm-x" aria-label="닫기">×</button></div><div class="mm-tabs" hidden></div><div class="mm-body"></div><div class="mm-foot"><a class="mm-cta" href="/contact#quick-contact">상담하기</a><a class="mm-tel" href="tel:01050343866">전화 010-5034-3866</a><button type="button" class="mm-share">링크 공유</button></div></div>';
  document.body.appendChild(box);
  var $ = function (s) { return box.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var current = null;
  function sampleHtml(sm) {
    if (!sm) return '';
    if (sm.yt) return (sm.label ? '<p style="margin:0 2px 8px;font-weight:800;color:#14213D">' + esc(sm.label) + '</p>' : '') + '<div class="mm-video"><iframe src="https://www.youtube-nocookie.com/embed/' + sm.yt + '?autoplay=1&rel=0&playsinline=1&iv_load_policy=3&modestbranding=1" title="수업컨텐츠영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    if (sm.mp4) return '<div class="mm-video"><video src="' + sm.mp4 + '" controls autoplay playsinline preload="metadata"></video></div>';
    if (sm.drv) return '<div class="mm-video" style="position:relative;aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden"><iframe src="https://drive.google.com/file/d/' + sm.drv + '/preview" title="수업컨텐츠영상" allow="autoplay; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>';
    return '';
  }
  function videoHtml(it) {
    if (it.yt && it.ext) return '<div class="mm-video mm-ext" style="position:relative;aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden"><a href="https://www.youtube.com/watch?v=' + it.yt + '" target="_blank" rel="noopener" style="position:absolute;inset:0;display:block;color:#fff;text-decoration:none"><img src="https://i.ytimg.com/vi/' + it.yt + '/hqdefault.jpg" alt="' + esc(it.title || '영상') + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85"><span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:54px;border-radius:16px;background:#FF0033;display:grid;place-items:center;font-size:26px;box-shadow:0 8px 24px rgba(0,0,0,.4)">▶</span><span style="position:absolute;left:0;right:0;bottom:0;padding:12px 14px;background:linear-gradient(transparent,rgba(0,0,0,.75));font-weight:800;font-size:15px;text-align:center">유튜브에서 영상 보기 ↗</span></a></div><p style="margin:8px 2px 0;font-size:12.5px;color:#6B7890">영상 제공처 설정으로 유튜브 앱·사이트에서 재생됩니다.</p>';
    if (it.yt) return '<div class="mm-video' + (it.hideTop ? ' mm-hidetop' : '') + '"><iframe src="https://www.youtube-nocookie.com/embed/' + it.yt + '?autoplay=1&rel=0&playsinline=1&iv_load_policy=3&modestbranding=1" title="' + esc(it.title || '영상') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    if (it.mp4) return '<div class="mm-video"><video src="' + it.mp4 + '" controls autoplay playsinline preload="metadata"></video></div>';
    return '';
  }
  function catList(it) { var s = it.cat[0], n = it.cat[1], a = []; for (var i = 1; i <= n; i++) a.push('https://jbdongsim.co.kr/images/cat-' + s + '-' + pad(i) + '.jpg'); return a; }
  function catGrid(it) {
    var s = it.cat[0], n = it.cat[1], h = '<div class="mm-pages">';
    for (var i = 1; i <= n; i++) h += '<button type="button" data-zi="' + (i - 1) + '" aria-label="' + i + '쪽 크게 보기"><img src="https://jbdongsim.co.kr/images/cat-' + s + '-' + pad(i) + '.jpg" alt="' + esc(it.title || '') + ' 카탈로그 ' + i + '쪽" loading="' + (i < 5 ? 'eager' : 'lazy') + '"><span>' + i + '</span></button>';
    return '<p class="mm-hint" style="margin:0 0 10px">' + n + '쪽 · 보고 싶은 쪽을 누르면 크게 열려요.</p>' + h + '</div>';
  }
  var isPC = function () { return !window.matchMedia || window.matchMedia('(min-width:1181px)').matches; };
  function catHtml(it) {
    var n = it.cat[1];
    return '<div class="mv"><div class="mv-stage"><button type="button" class="mv-all" aria-label="전체 쪽 목록 보기">▦ 전체 쪽 보기 (' + n + ')</button><button type="button" class="mv-arrow prev" aria-label="이전 쪽">‹</button><img class="mv-img" alt=""><button type="button" class="mv-arrow next" aria-label="다음 쪽">›</button></div>' +
      '<div class="mv-bar"><button type="button" class="mv-prev">← <span class="mv-txt">이전</span></button><b class="mv-num">1 / ' + n + '</b><input type="range" class="mv-range" min="1" max="' + n + '" value="1" aria-label="쪽 이동"><button type="button" class="mv-next"><span class="mv-txt">다음</span> →</button><button type="button" class="mv-big">크게 보기</button></div></div>';
  }
  function fitImg(img, host) { if (!img || !host || !img.naturalWidth) return; var cs = getComputedStyle(host); var cw = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ch = host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); if (cw < 50 || ch < 50) return; var s = Math.min(cw / img.naturalWidth, ch / img.naturalHeight); img.style.width = Math.floor(img.naturalWidth * s) + 'px'; img.style.height = Math.floor(img.naturalHeight * s) + 'px'; img.style.maxWidth = 'none'; img.style.maxHeight = 'none'; }
  var mvList = [], mvIdx = 0;
  function mvShow(i) {
    if (!mvList.length) return; mvIdx = Math.max(0, Math.min(mvList.length - 1, i));
    var img = box.querySelector('.mv-img'); if (!img) return;
    img.classList.add('ld'); img.onload = function () { img.classList.remove('ld'); fitImg(img, box.querySelector('.mv-stage')); };
    img.src = mvList[mvIdx]; if (img.complete && img.naturalWidth) setTimeout(function () { img.classList.remove('ld'); fitImg(img, box.querySelector('.mv-stage')); }, 0); img.alt = (current && current.title || '') + ' 카탈로그 ' + (mvIdx + 1) + '쪽';
    var n = mvList.length;
    box.querySelector('.mv-num').textContent = (mvIdx + 1) + ' / ' + n;
    box.querySelector('.mv-range').value = mvIdx + 1;
    box.querySelector('.mv-prev').disabled = box.querySelector('.mv-arrow.prev').disabled = mvIdx === 0;
    box.querySelector('.mv-next').disabled = box.querySelector('.mv-arrow.next').disabled = mvIdx === n - 1;
    if (mvIdx + 1 < n) { var pre = new Image(); pre.src = mvList[mvIdx + 1]; }
  }
  function ctaHref(it) { return '/contact?area=' + encodeURIComponent(it.area || '') + (it.program ? '&program=' + encodeURIComponent(it.program) : '') + '#quick-contact'; }
  function sideHtml(it) {
    var f = it.info || {};
    return '<aside class="mm-side"><div class="ms-area">' + esc(f.area || it.kicker || '') + '</div><h4 class="ms-name">' + esc(it.title || '') + '</h4>' +
      (f.intro ? '<p class="ms-intro">' + esc(f.intro) + '</p>' : '') +
      ((f.target || f.vendor) ? '<div class="ms-chips">' + (f.target ? '<span>' + esc(f.target) + '</span>' : '') + (f.vendor ? '<span class="v">' + esc(f.vendor) + '</span>' : '') + '</div>' : '') +
      ((f.points || []).length ? '<div class="ms-h">핵심 내용</div><ul class="ms-pts">' + f.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="ms-btns"><a class="ms-cta" href="' + ctaHref(it) + '">상담 신청하기</a><a class="ms-tel" href="tel:01050343866">전화 010-5034-3866</a><button type="button" class="ms-share mm-share">링크 공유</button></div><p class="ms-note">쪽을 누르면 크게 볼 수 있습니다</p></aside>';
  }
  function topicHtml(it) {
    return '<div class="mm-label">' + (it.topicLabel || '연간 주제') + '</div><div class="mm-topic"><img src="' + it.topic + '" alt="' + esc(it.title || '') + ' ' + (it.topicLabel || '연간 주제') + '"></div><p class="mm-hint">이미지를 누르면 크게 열려요.</p>';
  }
  function show(view) {
    var it = current; if (!it) return;
    [].forEach.call($('.mm-tabs').children, function (b) { b.classList.toggle('on', b.dataset.v === view); });
    var host = box.querySelector('.mm-main') || $('.mm-body'), h = '';
    if (view === 'video') h = '<div class="mm-mscroll"><div class="mm-label">' + (it.videoLabel || '프로그램홍보영상') + '</div>' + videoHtml(it) + '</div>';
    else if (view === 'sample') h = '<div class="mm-mscroll"><div class="mm-label">수업컨텐츠영상</div>' + sampleHtml(it.sample) + '</div>';
    else if (view === 'cat') h = (isPC() || box.querySelector('.mm-box.mwide')) ? catHtml(it) : catGrid(it);
    else if (view === 'topic') h = '<div class="mm-mscroll">' + topicHtml(it) + '</div>';
    else if (view === 'frame') h = '<iframe class="mm-frame" src="' + it.frame + '" title="' + esc(it.title) + '" allowfullscreen></iframe>';
    else if (view === 'html') h = it.html;
    host.innerHTML = h;
    if (view === 'video') { fitVid(); setTimeout(fitVid, 120); }
    if (view === 'cat' && (isPC() || box.querySelector('.mm-box.mwide'))) { mvList = catList(it); mvShow(0); } else mvList = [];
    host.scrollTop = 0; $('.mm-body').scrollTop = 0;
  }
  /* 2026-12-05 태블릿·휴대폰: 영상이 한 화면 안에 다 보이도록 폭을 높이에 맞춤 (PC 그대로) */
  function fitVid() { var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches; if (isPC() && !touch) return; var sc = box.querySelector('.mm-mscroll'), v = sc && sc.querySelector('.mm-video'); if (!v || sc.querySelectorAll('.mm-video').length > 1) return; v.style.maxWidth = ''; v.style.margin = ''; var lab = sc.querySelector('.mm-label'), cs = getComputedStyle(sc); if (lab) lab.style.display = ''; var base = sc.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0) - 4; var avail = base - (lab ? lab.offsetHeight + 14 : 0); if (avail < 120) return; var mw = Math.floor(avail * 16 / 9); if (mw < v.offsetWidth) { if (lab && box.querySelector('.mm-tabs:not([hidden])')) { lab.style.display = 'none'; mw = Math.floor(base * 16 / 9); } if (mw < v.offsetWidth) { v.style.maxWidth = mw + 'px'; v.style.margin = '0 auto'; } } }
  window.addEventListener('resize', function () { if (box.classList.contains('on') && box.querySelector('.mm-mscroll .mm-video')) fitVid(); });
  function open(it, view) {
    current = it;
    $('.mm-head h3').innerHTML = (it.kicker ? '<small>' + esc(it.kicker) + '</small>' : '') + esc(it.title || '');
    var tabs = $('.mm-tabs'), opts = [];
    if (it.cat) opts.push(['cat', '카탈로그']);
    if (it.topic) opts.push(['topic', it.topicTab || '연간주제']);
    if (it.yt || it.mp4) opts.push(['video', '프로그램홍보영상']);
    if (it.sample) opts.push(['sample', '수업컨텐츠영상']);
    tabs.innerHTML = opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('');
    tabs.hidden = opts.length < 2 || !!it.html || !!it.frame;
    var cta = $('.mm-cta');
    cta.textContent = it.ctaText || '이 프로그램 상담하기';
    cta.href = '/contact?area=' + encodeURIComponent(it.area || '') + (it.program ? '&program=' + encodeURIComponent(it.program) : '') + '#quick-contact';
    var wide = isPC() && !!(it.cat || it.info) && !it.html && !it.frame, side = wide && !!it.info, mwide = !isPC() && !!it.cat && !it.html && !it.frame;
    $('.mm-box').classList.toggle('wide', wide); $('.mm-box').classList.toggle('has-side', side); $('.mm-box').classList.toggle('mwide', mwide); box.classList.toggle('mm-full', mwide);
    $('.mm-body').innerHTML = (wide || mwide) ? '<div class="mm-split"><div class="mm-main"></div>' + (side ? sideHtml(it) : '') + '</div>' : '';
    if (mwide && it.info && it.info.area) $('.mm-head h3').innerHTML = '<small>' + esc(it.info.area) + '</small>' + esc(it.title || '');
    if (mwide) $('.mm-cta').textContent = '상담 신청하기';
    box.classList.add('mm-on'); box.classList.add('on'); box.classList.toggle('mm-pe', !!it.html);
    document.body.classList.add('mm-lock');
    show(view || (it.html ? 'html' : it.frame ? 'frame' : opts.length ? opts[0][0] : 'cat'));
  }
  function close() { box.classList.remove('on'); document.body.classList.remove('mm-lock'); $('.mm-body').innerHTML = ''; mvList = []; current = null; }
  box.addEventListener('click', function (e) {
    var t = e.target.closest('.mm-tabs button'); if (t) return show(t.dataset.v);
    if (e.target.closest('.mv-all')) { var mvEl = box.querySelector('.mv'); if (mvEl && current) { mvEl.style.display = 'none'; var g = document.createElement('div'); g.className = 'mv-grid'; g.innerHTML = '<div class="mv-grid-top"><b>전체 ' + mvList.length + '쪽 · 보고 싶은 쪽을 누르세요</b><button type="button" class="mv-back">← 한 쪽씩 보기</button></div>' + catGrid(current).replace(/<p class="mm-hint"[^>]*>.*?<\/p>/, ''); mvEl.parentNode.appendChild(g); g.scrollTop = 0; } return; }
    var gb = e.target.closest('.mv-grid button[data-zi], .mv-back'); if (gb) { var gIdx = gb.hasAttribute('data-zi') ? +gb.getAttribute('data-zi') : mvIdx; var gEl = box.querySelector('.mv-grid'); if (gEl) gEl.remove(); var mv2 = box.querySelector('.mv'); if (mv2) mv2.style.display = ''; mvShow(gIdx); return; }
    if (e.target.closest('.mv-prev,.mv-arrow.prev')) return mvShow(mvIdx - 1);
    if (e.target.closest('.mv-next,.mv-arrow.next')) return mvShow(mvIdx + 1);
    if (e.target.closest('.mv-big') || e.target.closest('.mv-img')) return zOpen(mvList, mvIdx, (current && current.title || '') + ' 카탈로그');
    var zb = e.target.closest('.mm-pages button[data-zi]'); if (zb) { var imgs = [].map.call(box.querySelectorAll('.mm-pages img'), function (im) { return im.getAttribute('src'); }); return zOpen(imgs, +zb.getAttribute('data-zi'), (current && current.title || '') + ' 카탈로그'); }
    var zt = e.target.closest('.mm-topic img'); if (zt) return zOpen([zt.getAttribute('src')], 0, (current && current.title || '') + ' 연간 주제');
    if (e.target.closest('.mm-x') || e.target === box) return close();
    if (e.target.closest('.mm-share')) {
      var url = location.href.split('#')[0], title = (current && current.title) || document.title;
      if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { e.target.textContent = '링크를 복사했어요'; setTimeout(function () { e.target.textContent = '링크 공유'; }, 1800); });
    }
  });
  box.addEventListener('input', function (e) { if (e.target.classList.contains('mv-range')) mvShow(+e.target.value - 1); });
  document.addEventListener('keydown', function (e) { if (!box.classList.contains('on')) return; if (e.key === 'Escape') close(); else if (mvList.length && e.target.tagName !== 'INPUT') { if (e.key === 'ArrowLeft') mvShow(mvIdx - 1); else if (e.key === 'ArrowRight') mvShow(mvIdx + 1); } });
  var mvx = null;
  box.addEventListener('touchstart', function (e) { mvx = (e.touches.length === 1 && e.target.closest('.mv-stage')) ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (mvx === null) return; var dx = e.changedTouches[0].clientX - mvx; if (Math.abs(dx) > 50) mvShow(mvIdx + (dx < 0 ? 1 : -1)); mvx = null; });
  var ytId = function (u) { var m = String(u).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/); return m && m[1]; };
  // 크게 보기 창 (카탈로그·연간주제 공통): 화면에 한 쪽씩 잘림 없이, 좌우로 넘기기, 누르면 확대
  var mz = document.createElement('div');
  mz.className = 'mz'; mz.setAttribute('role', 'dialog'); mz.setAttribute('aria-modal', 'true'); mz.setAttribute('aria-label', '크게 보기');
  mz.innerHTML = '<div class="mz-top"><div class="mz-cap"></div><button type="button" class="mz-x" aria-label="닫기">×</button></div><div class="mz-stage"><img alt=""></div><button type="button" class="mz-nav mz-prev" aria-label="이전 쪽">‹</button><button type="button" class="mz-nav mz-next" aria-label="다음 쪽">›</button>';
  document.body.appendChild(mz);
  var zImg = mz.querySelector('.mz-stage img'), zCap = mz.querySelector('.mz-cap'), zList = [], zIdx = 0, zTitle = '';
  function zShow(i) {
    zIdx = (i + zList.length) % zList.length; mz.classList.remove('zoom');
    zImg.style.width = zImg.style.height = zImg.style.maxWidth = zImg.style.maxHeight = ''; zImg.onload = function () { if (!mz.classList.contains('zoom')) fitImg(zImg, mz.querySelector('.mz-stage')); }; zImg.src = zList[zIdx]; if (zImg.complete && zImg.naturalWidth) setTimeout(function () { if (!mz.classList.contains('zoom')) fitImg(zImg, mz.querySelector('.mz-stage')); }, 0); zImg.alt = zTitle + ' ' + (zIdx + 1) + '쪽';
    zCap.innerHTML = esc(zTitle) + '<small>' + (zList.length > 1 ? (zIdx + 1) + ' / ' + zList.length + ' · 좌우로 넘기고, ' : '') + '누르면 더 크게</small>';
    mz.querySelector('.mz-stage').scrollTop = 0;
  }
  function zOpen(list, i, title) { zList = list; zTitle = title; mz.classList.toggle('single', list.length < 2); mz.classList.add('on'); document.body.classList.add('mz-lock'); zShow(i || 0); }
  function zClose() { mz.classList.remove('on', 'zoom'); document.body.classList.remove('mz-lock'); zImg.removeAttribute('src'); if (mvList.length && zList === mvList) mvShow(zIdx); }
  mz.addEventListener('click', function (e) {
    if (e.target.closest('.mz-prev')) return zShow(zIdx - 1);
    if (e.target.closest('.mz-next')) return zShow(zIdx + 1);
    if (e.target === zImg) { mz.classList.toggle('zoom'); if (mz.classList.contains('zoom')) { zImg.style.width = zImg.style.height = zImg.style.maxWidth = zImg.style.maxHeight = ''; } else fitImg(zImg, mz.querySelector('.mz-stage')); return; }
    if (e.target.closest('.mz-x') || e.target.classList.contains('mz-stage')) zClose();
  });
  document.addEventListener('keydown', function (e) {
    if (!mz.classList.contains('on')) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') zClose(); else if (e.key === 'ArrowLeft') zShow(zIdx - 1); else if (e.key === 'ArrowRight') zShow(zIdx + 1);
  }, true);
  var zx = null;
  mz.addEventListener('touchstart', function (e) { zx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  mz.addEventListener('touchend', function (e) { if (zx === null || mz.classList.contains('zoom')) return; var dx = e.changedTouches[0].clientX - zx; if (Math.abs(dx) > 50 && zList.length > 1) zShow(zIdx + (dx < 0 ? 1 : -1)); zx = null; });
  window.addEventListener('resize', function () { if (mz.classList.contains('on') && !mz.classList.contains('zoom')) fitImg(zImg, mz.querySelector('.mz-stage')); var mi = box.querySelector('.mv-img'); if (box.classList.contains('on') && mi && mi.offsetParent) fitImg(mi, box.querySelector('.mv-stage')); });
  window.JBMedia = { open: open, lib: LIB, zoom: zOpen };
  var unTarget = function () { document.querySelectorAll('a[href*="youtube.com/watch"],a[href*="youtu.be/"]').forEach(function (a) { if (!a.closest('footer')) { a.removeAttribute('target'); a.setAttribute('aria-label', (a.getAttribute('aria-label') || '').replace(' (새 창)', '')); } }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', unTarget); else unTarget();
  document.addEventListener('click', function (e) {
    if (box.contains(e.target)) return;
    // 1) 프로그램 카드/영역 팝업 버튼
    var b = e.target.closest('[data-mm-prog]');
    if (b) { var p = b.dataset.mmProg, it = LIB[p]; if (!it) return; e.preventDefault();
      var o = Object.assign({ title: p, program: p, area: b.dataset.mmArea || '교육 프로그램', kicker: '교육 프로그램' }, it);
      var pc = b.closest('.pcard'); if (pc) { var q = function (s) { var el = pc.querySelector(s); return el ? el.textContent.trim() : ''; };
        o.info = { area: q('.hd .chip'), intro: q('.pintro'), target: q('.chip.age'), vendor: q('.chip.ven'), points: [].map.call(pc.querySelectorAll('ul li'), function (li) { return li.textContent.trim(); }) };
        if (o.info.area && !b.dataset.mmArea) o.area = o.info.area; }
      if (b.dataset.mmArea) document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
      return open(o, b.dataset.mmKind === 'sample' && it.sample ? 'sample' : b.dataset.mmKind === 'video' ? 'video' : b.dataset.mmKind === 'topic' && it.topic ? 'topic' : 'cat'); }
    // 2) 기타 자료 (가방 카탈로그, 웹 카탈로그)
    var x = e.target.closest('[data-mm-extra],[data-mm-frame]');
    if (x) { e.preventDefault();
      if (x.dataset.mmFrame) return open({ title: x.dataset.mmTitle || '자료 보기', kicker: '원운영상품', frame: x.dataset.mmFrame, area: '원 운영 지원', program: x.dataset.mmTitle, ctaText: '이 상품 상담하기' });
      var ex = EXTRA[x.dataset.mmExtra]; return open(Object.assign({ kicker: '원운영상품', area: ex.cta, program: ex.title, ctaText: '이 상품 상담하기' }, ex), 'cat'); }
    // 3) 유튜브 링크 (원내행사 등)
    var a = e.target.closest('a[href*="youtube.com/watch"],a[href*="youtu.be/"],a[href*="youtube.com/shorts/"]');
    if (a && !a.closest('footer')) { var id = ytId(a.href); if (!id) return; e.preventDefault();
      var card = a.closest('article'), h = card && card.querySelector('h4,h3');
      var title = h ? h.textContent.trim() : (a.getAttribute('aria-label') || '영상').replace(/ ?영상 보기.*$/, '');
      return open({ title: title, kicker: '원내행사 영상', yt: id, videoLabel: '행사 영상', area: '원내행사', program: title, ctaText: '이 행사 상담하기' }, 'video'); }
    // 4) 부모교육 자세히 보기
    var s = e.target.closest('.pe-detail > summary');
    if (s) { e.preventDefault(); var art = s.closest('.pe-card'), top = art.querySelector('.pe-card-top'), body = art.querySelector('.pe-detail-body');
      var t2 = art.querySelector('h3') ? art.querySelector('h3').textContent.trim() : '부모교육';
      var tag = art.querySelector('.pe-tag');
      return open({ title: t2, kicker: tag ? tag.textContent.trim() : '부모교육행사', html: '<div class="mm-pe">' + (top ? top.outerHTML : '') + (body ? body.outerHTML : '') + '</div>', area: '부모교육행사', program: t2, ctaText: '이 행사 상담하기' }); }
  });
})();

/* 2026-12-03 수업컨텐츠영상 자동재생 보완: 휴대폰(특히 아이폰)에서 소리 있는 자동재생이 막히면
   소리를 끈 채 바로 재생하고 '🔊 소리 켜기' 버튼을 띄운다 */
(function () {
  if (window.__mmAutoFix) return; window.__mmAutoFix = 1;
  function fix(v) {
    if (!v || v.__af) return; v.__af = 1;
    var p = v.play && v.play(); if (!p || !p.catch) return;
    p.catch(function () {
      v.muted = true; v.play().catch(function () {});
      var box = v.closest('.mm-video') || v.parentNode; if (!box) return;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      var b = document.createElement('button'); b.type = 'button'; b.textContent = '🔊 소리 켜기';
      b.style.cssText = 'position:absolute;right:12px;top:12px;z-index:5;border:0;border-radius:999px;padding:8px 14px;background:rgba(3,17,56,.8);color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer';
      b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); v.muted = false; v.play().catch(function () {}); b.remove(); };
      box.appendChild(b);
    });
  }
  new MutationObserver(function () { document.querySelectorAll('.mm-video video[autoplay]').forEach(fix); }).observe(document.documentElement, { childList: true, subtree: true });
})();
