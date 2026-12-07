/* 자료실 · 최신동향 및 교육트렌드 표시 (데이터: https://jbdongsim.co.kr/assets/trends-data.js) */
(function () {
  function boot() {
  var D = (window.JB_TRENDS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  var CATS = ['정책', '부산', '통계·인구', '예산·연구', 'AI·디지털', '문해력·인문', '뇌과학·발달', '마음·사회정서'];
  var COL = {'정책':'#1C3D68','부산':'#C2401F','통계·인구':'#3B82C4','예산·연구':'#7A5AC8','AI·디지털':'#1F8A70','문해력·인문':'#B67A00','뇌과학·발달':'#D6336C','마음·사회정서':'#0F8B8D'};
  var css = '.tr-item{padding:14px 2px;border-bottom:1px solid var(--line)}.tr-item:last-child{border-bottom:0}' +
    '.tr-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px;color:var(--muted)}' +
    '.tr-cat{font-weight:800;font-size:11.5px;color:#fff;border-radius:6px;padding:2px 7px}' +
    '.tr-new{font-weight:800;font-size:11px;color:#C2401F;border:1px solid #F3B7A8;border-radius:6px;padding:1px 6px;background:#FFF1EC}' +
    '.tr-title{display:block;margin-top:6px;font-weight:800;font-size:15.5px;line-height:1.45;color:var(--navy)}a.tr-title:hover{color:var(--sky);text-decoration:underline}' +
    '.tr-sum{margin:5px 0 0;font-size:14px;line-height:1.6;color:var(--ink)}' +
    '.tr-files{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tr-files a{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;color:var(--navy);background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:4px 10px}.tr-files a:hover{border-color:var(--sky)}' +
    '.tr-chips{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 16px}.tr-chips button{font:inherit;font-size:13.5px;font-weight:700;padding:7px 13px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--navy);cursor:pointer}.tr-chips button.on{background:var(--navy);color:#fff;border-color:var(--navy)}' +
    '.tr-search{width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:11px 14px;border:1px solid var(--line);border-radius:12px;margin-bottom:10px;background:var(--soft)}' +
    '.tr-count{font-size:13px;color:var(--muted);margin:0 0 6px}.tr-empty{padding:20px 0;color:var(--muted);text-align:center}';

  var PIN = [{href:'/report-tk2027', img:'https://jbdongsim.co.kr/images/report-tk2027-01.jpg', badge:'📌 고정 · 리포트', title:'『트렌드 코리아 2027』을 읽고: 유아교육 현장 인사이트 리포트', desc:'10개 키워드를 4막의 흐름으로 읽고, 우리 원에서 바로 해볼 3가지까지 정리했습니다.', meta:'임파워먼트 연구소 · 10쪽'}];
  css += '.tr-pin{display:flex;gap:16px;align-items:center;margin:4px 0 14px;padding:14px;border-radius:16px;background:linear-gradient(135deg,#F3F8FD 0%,#EAF5F1 100%);border:1.5px solid #12294A;box-shadow:0 10px 24px -16px rgba(18,41,74,.5);text-decoration:none;color:inherit;transition:transform .15s}' +
    '.tr-pin:hover{transform:translateY(-2px)}.tr-pin img{flex:none;width:96px;height:136px;object-fit:cover;border-radius:10px;box-shadow:0 6px 14px -6px rgba(18,41,74,.45);background:#fff}' +
    '.tr-pin-b{display:inline-block;font-size:11.5px;font-weight:800;color:#fff;background:#12294A;border-radius:6px;padding:3px 8px}' +
    '.tr-pin b{display:block;margin-top:7px;font-size:17px;line-height:1.4;color:var(--navy);word-break:keep-all}' +
    '.tr-pin p{margin:5px 0 0;font-size:13.5px;line-height:1.55;color:var(--ink);word-break:keep-all}' +
    '.tr-pin-m{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;font-size:12.5px;color:var(--muted)}' +
    '.tr-pin-go{font-weight:800;font-size:13px;color:#fff;background:var(--teal);border-radius:999px;padding:5px 12px}' +
    '@media(max-width:600px){.tr-pin{gap:12px;padding:12px}.tr-pin img{width:78px;height:110px}.tr-pin b{font-size:15.5px}.tr-pin p{font-size:13px}}';
  function pinHtml() { return PIN.map(function (p) { return '<a class="tr-pin" href="' + p.href + '"><img src="' + p.img + '" alt="' + esc(p.title) + ' 표지" loading="lazy"><div><span class="tr-pin-b">' + p.badge + '</span><b>' + esc(p.title) + '</b><p>' + esc(p.desc) + '</p><div class="tr-pin-m"><span>' + esc(p.meta) + '</span><span class="tr-pin-go">리포트 보기 →</span></div></div></a>'; }).join(''); }
  function putPin(el) { if (!PIN.length || !el || document.getElementById(el.id + 'Pin')) return; var w = document.createElement('div'); w.id = el.id + 'Pin'; w.innerHTML = pinHtml(); el.parentNode.insertBefore(w, el); }
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var today = new Date(); var nd = function (d) { return (today - new Date(d + 'T00:00:00+09:00')) / 864e5 <= 3; };
  function item(x, small) {
    var f = (x.files || []).map(function (a) { return '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">📎 ' + esc(a.name) + '</a>'; }).join('');
    return '<div class="tr-item"><div class="tr-meta"><span class="tr-cat" style="background:' + (COL[x.cat] || '#5B6B82') + '">' + esc(x.cat) + '</span>' + (nd(x.date) ? '<span class="tr-new">NEW</span>' : '') + '<span>' + esc(x.date.replace(/-/g, '.')) + '</span><span>· ' + esc(x.src) + '</span></div>' +
      '<a class="tr-title" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.title) + '</a>' + (small ? '' : '<p class="tr-sum">' + esc(x.summary) + '</p>') + (f ? '<div class="tr-files">' + f + '</div>' : '') + '</div>';
  }
  var L = document.getElementById('trendLatest');
  putPin(L);
  if (L) { L.innerHTML = D.length ? D.slice(0, 5).map(function (x) { return item(x, true); }).join('') : '<div class="tr-empty">자료 업로드 준비 중입니다.</div>'; var c = document.getElementById('trendCount'); if (c) c.textContent = D.length; }
  var A = document.getElementById('trendsAll');
  if (A) {
    putPin(document.getElementById('trendSearch'));
    var cur = '전체', q = '';
    var ch = document.getElementById('trendChips'), sr = document.getElementById('trendSearch'), cn = document.getElementById('trendNum');
    var params = new URLSearchParams(location.search); if (params.get('cat') && CATS.indexOf(params.get('cat')) >= 0) cur = params.get('cat');
    function draw() {
      ch.innerHTML = ['전체'].concat(CATS).map(function (c) { var n = c === '전체' ? D.length : D.filter(function (x) { return x.cat === c; }).length; return '<button type="button" data-c="' + c + '" class="' + (c === cur ? 'on' : '') + '">' + c + ' ' + n + '</button>'; }).join('');
      var list = D.filter(function (x) { return (cur === '전체' || x.cat === cur) && (!q || (x.title + x.summary + x.src).toLowerCase().indexOf(q) >= 0); });
      cn.textContent = list.length + '건';
      A.innerHTML = list.length ? list.map(function (x) { return item(x, false); }).join('') : '<div class="tr-empty">해당하는 소식이 없습니다.</div>';
    }
    ch.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.c; draw(); });
    if (sr) sr.addEventListener('input', function () { q = sr.value.trim().toLowerCase(); draw(); });
    draw();
  }
  }
  if (window.JB_TRENDS) boot(); else { var s = document.createElement('script'); s.src = 'https://jbdongsim.co.kr/assets/trends-data.js?t=' + Math.floor(Date.now() / 600000); s.onload = boot; s.onerror = boot; document.head.appendChild(s); }
})();
