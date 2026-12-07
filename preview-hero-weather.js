/* 2026-12-03 대표님 요청: 홈 첫 화면 그림을 그날 부산 날씨에 맞춘 실사(AI) 사진으로 실시간 교체
   - 날씨: Open-Meteo 무료 API (부산 35.18, 129.08), 30분마다 다시 확인
   - 비 → 우산 쓴 아이들 / 눈 → 눈밭 / 한여름·28도 이상 → 해운대 바다 / 흐림·안개 → 연날리기 / 밤 → 담요 텐트 책읽기
     맑음 → 계절(봄 벚꽃, 여름 바다, 가을 낙엽, 겨울 공원)
   - 2026-12-04 대표님 요청: 부산은 겨울에도 따뜻한 편 → 겨울 맑은 날은 기온별로 옷차림 다르게
     5도 미만 두꺼운 패딩(눈 없는 바닷가 공원) / 5~10도 가벼운 패딩·조끼, 모자 없음 / 10도 이상 플리스·가디건, 모자·목도리 없음
   - 2026-12-06 대표님 요청: 여름(6~8월) 맑은 낮은 28도 이상 해운대 바다, 28도 미만 여름 숲 물총놀이
     밤은 6~8월이거나 25도 이상(열대야)이면 얇은 여름 잠옷 텐트 사진
   - 2026-12-06 대표님 요청: 3월 1일~20일 맑은 낮은 벚꽃 피기 전 초봄(매화·산수유, 얇은 점퍼)
   - 2026-12-06 대표님 요청: 5월 10일~31일 맑은 낮은 얇은 옷 늦봄 공원, 9월 1일~15일은 얇은 옷 코스모스 초가을
   - 교육 프로그램 페이지 그림(11개 영역)은 그대로. 휴대폰·태블릿은 홈 그림 자체를 숨김 */
(function () {
  var art = document.querySelector('.home-hero .hero-art');
  if (!art) return;
  var img = art.querySelector('.visual-link img') || art.querySelector('img');
  if (!img) return;
  var BASE = 'https://jbdongsim.co.kr/images/wx/home-wx-', VER = '?v=1';
  var ALT = {
    rain: '비 오는 날 우산을 쓰고 웃으며 걸어가는 아이들',
    snow: '눈 오는 날 눈밭에서 뒹굴며 노는 아이들',
    sea: '여름 해운대 바다에서 물놀이하며 웃는 아이들',
    spring: '봄날 벚꽃 아래를 뛰어노는 아이들',
    autumn: '가을 낙엽 더미에서 노는 아이들',
    winter: '추운 겨울날 부산 바닷가 공원에서 비눗방울 놀이를 하는 아이들',
    'winter-mild': '포근한 겨울날 부산 바닷가 산책길에서 뛰노는 아이들',
    'winter-warm': '따뜻한 겨울 오후 부산 바닷가 잔디밭에서 바람개비를 들고 노는 아이들',
    cloudy: '흐린 날 바닷가 언덕에서 연을 날리는 아이들',
    night: '밤에 담요 텐트 안에서 그림책을 읽는 아이들',
    'spring-early': '벚꽃 피기 전 매화와 산수유가 핀 공원 길을 걷는 아이들',
    'spring-late': '늦봄 초록 공원에서 반팔 차림으로 뛰노는 아이들',
    'autumn-early': '초가을 코스모스 꽃밭에서 얇은 옷차림으로 노는 아이들',
    'summer-forest': '여름 숲 그늘 시냇물에서 물총놀이를 하는 아이들',
    'night-summer': '여름밤 얇은 잠옷을 입고 텐트 안에서 그림책을 읽는 아이들'
  };
  var st = document.createElement('style');
  st.textContent =
    '.home-hero .hero-art.wx .pin,.home-hero .hero-art.wx .pin-link,.home-hero .hero-art.wx .hero-hotspot{display:none!important}' +
    '.home-hero .hero-art.wx img{transition:opacity .5s}' +
    '.home-hero .hero-art.wx .visual-link{pointer-events:none;cursor:default}.home-hero .hero-art.wx{cursor:default}' +
    '.home-hero .hero-art .wx-badge{position:absolute;left:18px;bottom:18px;z-index:3;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(3,17,56,.62);color:#fff;font-size:14px;font-weight:800;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);pointer-events:none;letter-spacing:-.01em}' +
    '.home-hero .hero-art .wx-badge i{font-style:normal;font-size:17px}' +
    '.home-hero .hero-art .wx-badge small{font-weight:600;opacity:.85;font-size:12.5px}' +
    '.home-hero .hero-art .wx-ai{position:absolute;right:16px;bottom:14px;z-index:3;font-size:11px;color:rgba(255,255,255,.85);text-shadow:0 1px 3px rgba(0,0,0,.6);pointer-events:none}';
  document.head.appendChild(st);

  var kst = function () { return new Date(Date.now() + 9 * 3600e3); };
  var season = function (mo) { return mo >= 3 && mo <= 5 ? 'spring' : mo >= 6 && mo <= 8 ? 'sea' : mo >= 9 && mo <= 11 ? 'autumn' : 'winter'; };
  var WMO = function (c) {
    if (c === 0) return ['☀️', '맑음'];
    if (c <= 2) return ['🌤️', '구름 조금'];
    if (c === 3) return ['☁️', '흐림'];
    if (c === 45 || c === 48) return ['🌫️', '안개'];
    if (c >= 51 && c <= 57) return ['🌦️', '이슬비'];
    if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return ['🌧️', '비'];
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ['❄️', '눈'];
    if (c >= 95) return ['⛈️', '뇌우'];
    return ['🌤️', '날씨'];
  };
  var pick = function (c, t, day) {
    var mo = kst().getUTCMonth() + 1;
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95) return 'rain';
    if (!day) return ((mo >= 6 && mo <= 8) || (t != null && t >= 25)) ? 'night-summer' : 'night';
    if (t != null && t >= 28) return 'sea';
    if (c === 3 || c === 45 || c === 48) return 'cloudy';
    var s = season(mo);
    if (s === 'sea') return 'summer-forest';
    var dd = kst().getUTCDate();
    if (s === 'spring' && mo === 3 && dd <= 20) return 'spring-early';
    if (s === 'spring' && mo === 5 && dd >= 10) return 'spring-late';
    if (s === 'autumn' && mo === 9 && dd <= 15) return 'autumn-early';
    if (s === 'winter' && t != null) { if (t >= 10) return 'winter-warm'; if (t >= 5) return 'winter-mild'; }
    return s;
  };
  var badge = null, ai = null, current = '';
  var show = function (key, info) {
    var url = BASE + key + '.jpg' + (/^winter/.test(key) ? '?v=2' : VER);
    var done = function () {
      if (current !== key) { img.style.opacity = '0'; setTimeout(function () { img.src = url; img.alt = ALT[key] + ' (AI로 만든 이미지)'; img.style.opacity = '1'; }, current ? 250 : 0); }
      current = key; art.classList.add('wx');
      /* 2026-12-03 대표님 요청: 홈 사진은 눌러도 이동하지 않음 */
      var lk = art.querySelector('.visual-link'); if (lk && lk.hasAttribute('href')) { lk.removeAttribute('href'); lk.removeAttribute('aria-label'); lk.setAttribute('tabindex', '-1'); lk.setAttribute('aria-hidden', 'true'); }
      /* 2026-12-03 대표님 요청: 홈 사진 위 'AI로 만든 이미지' 글자는 표시하지 않음 (이미지 설명 alt에는 남김) */
      if (info) {
        if (!badge) { badge = document.createElement('div'); badge.className = 'wx-badge'; art.appendChild(badge); }
        badge.innerHTML = '<i>' + info[0] + '</i>부산 지금 · ' + info[1] + (info[2] != null ? ' <small>' + Math.round(info[2]) + '°C</small>' : '');
      }
    };
    var pre = new Image(); pre.onload = done; pre.onerror = function () {}; pre.src = url;
  };
  var guess = function () { var k = kst(), h = k.getUTCHours(); var mo = k.getUTCMonth() + 1; return (h >= 19 || h < 6) ? (mo >= 6 && mo <= 8 ? 'night-summer' : 'night') : (season(mo) === 'sea' ? 'summer-forest' : (mo === 3 && k.getUTCDate() <= 20) ? 'spring-early' : (mo === 5 && k.getUTCDate() >= 10) ? 'spring-late' : (mo === 9 && k.getUTCDate() <= 15) ? 'autumn-early' : season(mo)); };
  // 최근 30분 안에 확인한 날씨가 있으면 먼저 보여 줌 (깜빡임 줄이기)
  try { var c = JSON.parse(sessionStorage.getItem('jb-wx') || 'null'); if (c && Date.now() - c.t < 30 * 60e3) show(c.k, c.i); } catch (e) {}
  var load = function () {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch('https://api.open-meteo.com/v1/forecast?latitude=35.8242&longitude=127.1480&current=weather_code,temperature_2m,is_day&timezone=Asia%2FSeoul', ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (d) {
        clearTimeout(to);
        var cu = d && d.current; if (!cu) throw 0;
        var key = pick(cu.weather_code, cu.temperature_2m, cu.is_day === 1);
        var w = WMO(cu.weather_code), info = [cu.is_day === 1 || key === 'rain' || key === 'snow' ? w[0] : '🌙', w[1], cu.temperature_2m];
        try { sessionStorage.setItem('jb-wx', JSON.stringify({ t: Date.now(), k: key, i: info })); } catch (e) {}
        show(key, info);
      })
      .catch(function () { clearTimeout(to); if (!current) show(guess(), null); });
  };
  load();
  setInterval(load, 30 * 60e3);
})();
