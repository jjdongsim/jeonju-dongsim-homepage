(() => {
const AREAS = [
  ['사회정서','https://jbdongsim.co.kr/images/area-01.png'],['영어','https://jbdongsim.co.kr/images/area-02.png'],['독서·문해력','https://jbdongsim.co.kr/images/area-03.png'],['과학','https://jbdongsim.co.kr/images/area-04.png'],['미술','https://jbdongsim.co.kr/images/area-05.png'],['영아·오감놀이','https://jbdongsim.co.kr/images/area-06.png'],
  ['코딩·AI플랫폼','https://jbdongsim.co.kr/images/area-07.png'],['누리과정','https://jbdongsim.co.kr/images/area-08.png'],['생태','https://jbdongsim.co.kr/images/area-09.png'],['PBL프로젝트','https://jbdongsim.co.kr/images/area-11.png'],['한글·수','https://jbdongsim.co.kr/images/area-12.png']
];
const PROGRAMS = [
  {area:'사회정서', name:'셀업키즈 (SEL UP)', vendor:'신한에듀', target:'유아(3,4,5세)', ages:['유아'], intro:'K-SEL 5대 역량을 놀이로 키우는 사회정서학습 프로그램입니다.', points:['K-SEL 5대 핵심역량 중심','1~3단계 사회정서 성장','SEL 그림책·게임·마음 일기장','매일 아침 클래스 타임 카드']},
  {area:'사회정서', name:'아이마이미', vendor:'신한에듀', target:'영아(1,2세)', ages:['영아'], intro:'영아의 스스로 하는 힘을 키우는 그림책·놀이교구 프로그램입니다.', points:['감정과 관계를 다루는 그림책','이음 놀이교구와 안전교육','클래식 명화·뮤지컬 명작','말하는 자동차 사운드 토이']},
  {area:'영어', name:'윙스 (WINGS)', vendor:'비상교육', target:'유아(3,4,5세)', ages:['유아'], intro:'아이가 직접 영어를 사용하며 배우는 참여형 영어 프로그램입니다.', points:['참여·활용·표현·성장 4단계','스토리 중심 커리큘럼','모든 아이가 함께 참여하는 수업','가정 연계 학습']},
  {area:'영어', name:'티키토키', vendor:'비상교육', target:'영아(2세)', ages:['영아'], intro:'이해한 영어를 직접 말하게 하는 만 2세 영아 발화 중심 영어 프로그램입니다.', points:['하루 10분 4STEP 루틴 (데일리송·챈트·스토리·노래)','스토리 애니메이션으로 이해하고 챈트로 익히기','스피킹북·이중언어 그림책·워크북·포스터','QR 영상과 디지털 라이브러리로 가정 연계']},
  {area:'영어', name:'점핑잉글리시', vendor:'키즈온', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'매일 듣고 따라 하며 배우는 만 2~5세 영어 프로그램입니다.', points:['연령별 단계 교재','동화·파닉스·문형 영상','회화·단어 영상 콘텐츠','매일 노출·반복 학습']},
  {area:'영어', name:'원어민 영어수업', vendor:'', target:'영유아(2,3,4,5세)', ages:['영아','유아'], points:['원어민 선생님이 진행하는 영어 수업','노래·놀이·체험 활동으로 자연스러운 영어 노출','수업 구성과 시범수업은 상담으로 안내']},
  {area:'독서·문해력', name:'책보플러스', vendor:'키즈엠', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'그림책 한 권을 읽고, 말하고, 만들며 문해 놀이로 깊이 만납니다.', points:['매월 그림책 2권·놀이책·말잼 키트','표지·그림·어휘를 살피는 단계별 읽기','말잼 챈트·카드로 어휘 말하기','흥미→이해→표현→확장 4단계 수업','연령별 연간 구성과 교실용 놀이 자료']},
  {area:'독서·문해력', name:'이야기모자', vendor:'키즈엠', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'아이가 책 속 주인공이 되어 이야기를 몸과 말로 경험하는 독서 프로그램입니다.', points:['만 2세 감각부터 5세 표현 독서까지','주 1회 마음 읽기·문해·몸·퀴즈 놀이','월 그림책 3권 (만 2세는 2권)','매일 독서 E-Book 17권과 가정 연계','안전·전래·사회정서·역사·직업 주제']},
  {area:'독서·문해력', name:'세힘', vendor:'비상교육', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'그림책을 읽은 뒤 손과 몸으로 이야기의 장면을 다시 만나는 책놀이입니다.', points:['그림책 장면을 관찰하고 이야기 나누기','스티커 붙이기·그리기 등 참여형 책놀이','인물과 상황을 상상하고 자기 말로 표현','책 읽기를 놀이·체험 활동으로 연결']},
  {area:'과학', name:'도대체과학연구소', vendor:'키즈엠', target:'유아(3,4,5세)', ages:['유아'], intro:'변인 모둠 재료로 스스로 차이를 발견하는 유아 과학 프로그램입니다.', points:['재료를 바꿔 보는 변인 실험','젤리아이 디지털 실험실','원리·생물·실험 연구소','매월 사이언스 데이 행사']},
  {area:'과학', name:'엉뚱한 과학', vendor:'레몬에듀', target:'유아(3,4,5세)', ages:['유아'], intro:'질문하고 탐구하며 함께 살아가는 미래형 유아 과학입니다.', points:['주차별 자기주도·협동·문화·환경','1~3단계 변인 제공 탐구','물리·화학·생명 탐구 교구']},
  {area:'미술', name:'꼬모아르떼', vendor:'비상교육', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'아이의 표현이 작품이 되는 비상교육 유아 미술 프로그램입니다.', points:['생각→표현→기록→공유 4단계 미술','월 3회 생활 주제 + 4주차 퓨전아르떼','매월 단계별 드로잉 북, KC 인증 재료','AI 도슨트·갤러리로 작품 기록·감상']},
  {area:'미술', name:'드아트빌', vendor:'신한에듀', target:'유아(3,4,5세)', ages:['유아'], intro:'생각하고 표현하는 디자인 미술 놀이 프로그램입니다.', points:['다양한 유형의 화지 활동','스스로 고른 재료로 표현','나만의 작품 만들기']},
  {area:'미술', name:'프레아트빌', vendor:'신한에듀', target:'영아(1,2세)', ages:['영아'], intro:'색을 만지고 마음을 표현하는 만 1~2세 영아 미술입니다.', points:['색과 재료를 손으로 만지는 감각 표현','소리·움직임과 함께하는 표현','결과보다 과정을 즐기는 미술']},
  {area:'영아·오감놀이', name:'오플레이', vendor:'신한에듀', target:'영아(1,2세)', ages:['영아'], intro:'두뇌 발달과 오감 자극을 돕는 영아 첫놀이 프로그램입니다.', points:['Step별 오감 놀잇감','모양 블록 넣기·끌차 놀이','톱니바퀴책 등 놀이 그림책','말놀이 그림책·자연친구책·안전화보']},
  {area:'영아·오감놀이', name:'플레이콩', vendor:'키즈엠', target:'영아(1,2세)', ages:['영아'], intro:'영아의 진짜 놀이를 지원하는 오감과 상상 놀이 프로그램입니다.', points:['만 1세 알콩이 오감놀이','만 2세 달콩이 상상놀이','놀이 그림책·실사책·퍼포먼스 DAY','매월 플라스틱 없는 놀잇감 3종','기본생활·안전교육 카드']},
  {area:'영아·오감놀이', name:'하임슐레', vendor:'비상교육', target:'영아(1,2세)', ages:['영아'], intro:'놀이로 시작하는 영아 발달과업 프로그램입니다.', points:['K-DST 기반 5대 발달 영역 설계','신체·언어·인지·사회성·자조','흥미 교구→발달과업 교구→워크북','매호 발달과업 교구 2종·흥미 교구 1종','문해력 그림책·놀이 레시피','성장에 맞춰 깊어지는 5단계·KC 인증']},
  {area:'코딩·AI플랫폼', name:'챗키드로', vendor:'블루키즈', target:'유아(3,4,5세)', ages:['유아'], intro:'교사가 안내하는 AI 대화·코딩 로봇 수업입니다.', points:['3단계 코딩 로봇·드론·블록','원에서 1인 1교구 수업','수료 후 가정으로 지급','가정용 앱·디지털 워크북']},
  {area:'누리과정', name:'누리과정 플러스', vendor:'비상교육', target:'유아(3,4,5세)', ages:['유아'], intro:'누리과정 36개 주제를 담은 유아학교 통합 프로그램입니다.', points:['누리과정 36개 주제','실물 재료·EBS 누리샘 연계','영역별 활동 자료·지도서','가정 연계 자료 제공']},
  {area:'생태', name:'초록별 도보미', vendor:'나은교육', target:'영유아(1,2,3,4,5세)', ages:['영아','유아'], intro:'자연놀이와 탄소중립을 배우는 통합 환경 교육입니다.', points:['자연놀이·탄소중립 2영역','돋보기·씨앗 심기 키트','분리배출함·기후 변화 실험','워크북·디지털 콘텐츠·가정 연계 QR']},
  {area:'코딩·AI플랫폼', name:'테비박스', vendor:'에듀앤플레이', target:'유아(3,4,5세)', ages:['유아'], intro:'놀이 중심 유아기관 통합 디지털 플랫폼입니다.', points:['매월 무료 콘텐츠 업데이트','누리과정·에듀·아트 BOX','AR 동물랜드 카드','테비홈 가정 연계']},
  {area:'코딩·AI플랫폼', name:'젤리아이', vendor:'키즈엠', target:'유아(3,4,5세)', ages:['유아'], intro:'오프라인과 AI 디지털을 잇는 유아 통합 플랫폼입니다.', points:['온·오프라인 블렌디드 학습','독서·한글·수학·영어·과학','한글·수학 어드벤처와 연동','젤리홈 가정 연계']},
  {area:'PBL프로젝트', name:'나은프로젝트', vendor:'나은교육', target:'유아(3,4,5세)', ages:['유아'], intro:'6주 동안 한 주제를 깊이 탐구하는 프로젝트 수업입니다.', points:['6주 단위 프로젝트 수업','전시로 배움 나누기','부모참관 수업으로 마무리']},
  {area:'PBL프로젝트', name:'한국프로젝트', vendor:'한국프로젝트출판사', target:'영유아(2,3,4,5세)', ages:['영아','유아'], intro:'아이가 직접 질문하고 탐구하며 생각을 나누는 프로젝트 수업입니다.', points:['연 5회 주제 프로젝트','기대해·가게놀이·화가·동시·마무리','주제별 4주 수업 분량','온라인 교사 교육과 교사 지원 자료']},
  {area:'한글·수', label:'한글', name:'한글어드벤처', vendor:'키즈엠', target:'유아(3,4,5세)', ages:['유아'], intro:'자음 모음 캐릭터 스토리로 배우는 한글 수업입니다.', points:['매일 10분 데일리 콘텐츠','소리 중심 파닉스 커리큘럼','자음 모음 캐릭터 스토리','TV조선 3년간 전국 방영']},
  {area:'한글·수', label:'수학', name:'수학어드벤처', vendor:'키즈엠', target:'유아(3,4,5세)', ages:['유아'], intro:'AI 교구로 배우는 초등 연계 수학 프로그램입니다.', points:['2022 개정 초등과정 연계','수와 연산 등 5개 영역','초등 1·2학년 과정까지','실생활 수학 토핑']},
  {area:'한글·수', label:'수학', name:'매쓰캥거루', vendor:'트리니타스교육', target:'유아(3,4,5세)', ages:['유아'], intro:'전 세계 110개국이 참여하는 창의사고력 수학입니다.', points:['유아(3,4,5세) 3단계 시리즈 (각 10권)','언어·역사·문화·과학·예술 STEAM','국내 최초 IB형 주제탐구','교재 영어 only·영어/한글 선택']},
  {area:'한글·수', name:'까르르한글수학', vendor:'섬김', target:'유아(3,4,5세)', ages:['유아'], intro:'한글·수학을 놀이 속에서 완성하는 유아 수업입니다.', points:['한글플러스·수학플러스 단계 수업','하루 15~20분 영상 수업','교사 상호작용·학습 앱 제공','만 5세 초등 이음 교육','매월 동화책 1권 (연 12권)']},
  {area:'한글·수', name:'아이한글수', vendor:'아이발견', target:'유아(3,4,5세)', ages:['유아'], intro:'유아(3,4,5세)가 한글과 수학을 함께 익히는 놀이형 워크북 20권 세트입니다.', points:['연령별 한글 10권 + 수학 10권 (3세·4세·5세 단계)','한글: 자음·모음 → 낱말 읽고 쓰기 → 받침·문장','수학: 수 세기(최대 200) → 모으기·가르기 → 덧셈·뺄셈','알기→읽기→쓰기→다지기 반복학습 구성','숨은그림찾기·길찾기·낱말 퍼즐 놀이 활동']}
];
const MEDIA = {"셀업키즈 (SEL UP)":[["2027 카탈로그","1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2"],["노래 영상","1W70y34-LYfWkhrrmWknHCSMPvwdKLkAk"]],"아이마이미":[["2027 연간자료 (3세)","1xeRFpemiG29XikuvgO0UuaZSUuHDwe8E"],["2027 연간자료 (4세)","1wWd57UqiOJ92HWl4qovXPG9RAxVVUROT"],["2027 OT 영상","1yKrbuB5ahIYyR70cfhwKnwcOkFiEjGkW"]],"윙스 (WINGS)":[["프로그램 소개 PPT","1M6_SCENFmsdzoZ3m6J9qe1Vd9Yn0G_SE"],["홍보 영상","1aDTa3gcPeir1_9KI9IYsmwm08858unmi"]],"점핑잉글리시":[["카탈로그","18yDKMSeF3-BSeY4yItbtyNaMgWEYKkYL"]],"책보플러스":[["홍보 영상","1IBUEb7HvGTQlUld2dzcmNVs6jQmYkxzl"],["브로슈어","1xVhRrUhkB0FCdpJPpmkJ-5lSDBN17Vef"]],"이야기모자":[["소개 영상","1iHcszw4YtKG_fAQVOH6b7Vqw8HOeyE5h"],["2027 브로슈어","1nt1f8h60VivIof4CCOK1DnOvFSUfM3J8"]],"세힘":[["소개 영상 (2024)","1Y5FPSnaftjO_m5tL0lFja_JDwWCqm5Dt"],["소개 PPT (2025)","1lWwmtYOgTGlrWoOAEWpOhZESlBSham7R"]],"도대체과학연구소":[["홍보 영상","1q3huxk9Pv-FDZPDMKFjq_RAGlf0aDgwz"],["2027 브로슈어","1i7cxz8JtoIPVNjyHpu30Yk0PYyol5o68"]],"엉뚱한 과학":[["홍보 영상","17sLXJm06FdkKLKP1LzfLx7v6-n5Umovx"],["카탈로그","1F53ooKsAvqAba3gFxYehkQ05DK0er9pK"]],"꼬모아르떼":[["소개 영상 (2024)","115ceZwp8vnUr56SBKiRZ_ZTC56iGhOVI"],["카탈로그","1cSRF7zrXo1Ogv2a4k_B9Dg94m6TW-21x"]],"오플레이":[["OT 영상","1syDTOwyPH3ksydRx16jSyVazKV_mT4q5"],["OT 자료 PPT","1RBBt8Msgd_S4KVv_9Tk5sd4yEzJQKZ-x"],["2027 연간자료","1uxqsb6_97F9AR59uiyBJSvpAQwDM90wu"]],"플레이콩":[["홍보 영상","1cXOqIiinyIBpRAcDpIiPzWnafqRenk9A"],["2027 브로슈어","100GvMk2TkpUJ0pCFi2c_I_iktfWydLZ-"]],"하임슐레":[["소개 영상 (2024)","1SXFF783VoZHN979I7Gs5jiVWj9K68wHW"],["카탈로그","1HKxLCU6vSX3N5KRMc6tSTm_8gNkpP5dk"]],"챗키드로":[["코딩 소개 이미지 (2026)","1nPUXA_LFU_324Ue8CrGEPtsvQd-6eRrL"]],"누리과정 플러스":[["프로그램 소개 PPT","1zq3Vy-IJxe_rX3XBLLRz93rLRoFO9rYw"]],"초록별 도보미":[["소개 영상","13vpSpqmKM9EEEFy9_JtLAoT_jVzzhkBl"],["2027 브로슈어","1L-8cUPqDU66Y39YjuisDpDG5vUdba-0J"]],"테비박스":[["OT 자료 PDF (2026)","1nQmHKYBktSr_H2gO60xC5WASH0IfPtUo"]],"젤리아이":[["홍보 영상","1HJQBG7ft_wJCw1upQy4aiNbAz_wve5HZ"],["2027 브로슈어","1FgSuwIZVFUoKlNSjpG0SRyFaZwJlaoKN"]],"나은프로젝트":[["연간교육계획안 (2026)","1uRL6BWOq9VlD7RiGYfe0rqLlKEylKxxq"]],"한글어드벤처":[["홍보 영상","12JTJVDtR-aO5G8AMKToN270TyXecd70p"],["2027 브로슈어","1h7UxDbVmSIzXzlClUcSgksrOxXAvlPwA"]],"매쓰캥거루":[["홍보 영상","1HEyh_eBYmnzhZ1Ks0Ylor9vRMFAssJ24"],["2027 브로셔","1_yxOOtLTpncX5X6xbDbcyiFGz0MopQvb"]],"까르르한글수학":[["홍보 영상","1LOJR27wiyrTp2jl9KbyyGkC-oVGQ6O7Q"],["영업용 PPT","1Yi9yeapp0_ytoR4Ju7NIrN9HcnoFLq6s"]],"수학어드벤처":[["홍보 영상","1ZtpRV0IOfezQ140lnESzNlO730V8aJ9g"],["2027 브로슈어","1z2fkfWlXmDEZy9m6lIAel1OziBgjoGp_"]]};
const TEL = '01050343866', KAKAO = 'mailto:jaj3939@naver.com';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || 'home';
const icon = a => AREAS.find(x => x[0] === a)[1];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q = new URLSearchParams(location.search);
// 2026-11-29 영역 이름 변경·통합: 예전 주소(?area=독서 등)도 새 이름으로 연결
const AREA_ALIAS = {'독서':'독서·문해력','영아반':'영아·오감놀이','코딩':'코딩·AI플랫폼','디지털·AI':'코딩·AI플랫폼','코딩·AI':'코딩·AI플랫폼'};
const areaOf = n => (n && AREA_ALIAS[n]) || n;
const qArea = areaOf(q.get('area'));
// 첫 화면·교육 프로그램 인포그래픽 11개 영역 위치 (그림 https://jbdongsim.co.kr/images/hero-3d-11.jpg 기준, % 좌표)
const HERO_HOTS = [["독서·문해력",21.5,5.6,15,21],["영어",42.3,1.7,15,21],["과학",62,6.7,15,21],["미술",76.8,19.8,15,21],["누리과정",80.1,40.5,15,21],["생태",70.6,61,15,21],["한글·수",51.8,71.3,15,21],["PBL프로젝트",31.3,71.3,15,21],["코딩·AI플랫폼",13,60.3,15,21],["사회정서",4.2,40.7,15,21],["영아·오감놀이",6.8,20.8,15,21]];

// 메뉴 표시
$$('[data-p]').forEach(a => a.classList.toggle('on', a.dataset.p === page || a.dataset.p2 === page));
$$('[data-n="areas"]').forEach(e => e.textContent = AREAS.length);
$$('[data-n="programs"]').forEach(e => e.textContent = PROGRAMS.length);

// 메인: 영역 타일, 프로그램 이름 띠
const tiles = $('#areaTiles');
if (tiles) {
  tiles.innerHTML = AREAS.map(([n, img]) => `<a class="atile" href="preview-programs.html?area=${encodeURIComponent(n)}" data-area="${n}" aria-haspopup="dialog" aria-label="${n} 프로그램 자료 미리보기"><img src="${img}" alt="" loading="lazy"><b>${n}</b><span>${PROGRAMS.filter(p => p.area === n).length}개 프로그램 · 자료 보기</span></a>`).join('');
  const areaGuide = document.createElement('dialog');
  areaGuide.className = 'area-guide';
  areaGuide.setAttribute('aria-labelledby', 'area-guide-title');
  areaGuide.innerHTML = '<div class="area-guide-head"><span>2027 교육 프로그램 자료 미리보기</span><button type="button" class="area-guide-close" aria-label="팝업 닫기">×</button></div><div class="area-guide-body"></div>';
  document.body.append(areaGuide);
  const openAreaGuide = n => {
    n = areaOf(n);
    const list = PROGRAMS.filter(p => p.area === n);
    areaGuide.querySelector('.area-guide-body').innerHTML = `
      <div class="area-guide-title"><img src="${icon(n)}" alt=""><div><small>전주동심 자체 요약 자료</small><h2 id="area-guide-title">${esc(n)} 프로그램</h2><p>${list.length}개 프로그램을 한눈에 비교해 보세요.</p></div></div>
      <div class="area-guide-list">${list.map(p => `<article><div class="area-guide-meta"><span>${esc(p.target)}</span>${p.vendor ? `<span>${esc(p.vendor)}</span>` : ''}</div><h3>${esc(p.name)}</h3>${p.intro ? `<p>${esc(p.intro)}</p>` : ''}<ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul><div class="area-guide-media">${(CARD_LINKS[p.name] || []).map(([t, id]) => cardLinkHtml(p.name, t, id, n)).join('')}</div><a href="preview-contact.html?area=${encodeURIComponent(n)}&program=${encodeURIComponent(p.name)}">이 프로그램 상담하기 →</a></article>`).join('')}</div>
      <section class="area-media-viewer" hidden aria-label="원본 자료 미리보기"></section>
      <p class="area-guide-note">프로그램 요약은 전주동심이 작성했습니다. 카탈로그와 프로그램홍보영상은 누구나 바로 볼 수 있어요. 연도가 표시된 구자료는 최신 구성과 다를 수 있습니다.</p>
      <a class="area-guide-all" href="preview-programs.html?area=${encodeURIComponent(n)}">${esc(n)} 프로그램 페이지 전체 보기 →</a>`;
    areaGuide.showModal();
  };
  tiles.addEventListener('click', e => { const tile = e.target.closest('.atile'); if (!tile) return; e.preventDefault(); openAreaGuide(tile.dataset.area); });
  areaGuide.addEventListener('click', e => {
    const button = e.target.closest('.area-media-open'); if (!button) return;
    const id = button.dataset.fileId, label = button.dataset.label;
    const viewer = areaGuide.querySelector('.area-media-viewer');
    viewer.hidden = false;
    viewer.innerHTML = `<div class="area-media-head"><h3>${esc(label)}</h3><button type="button" class="area-media-hide" aria-label="자료 미리보기 닫기">×</button></div><iframe title="${esc(label)} 미리보기" src="https://drive.google.com/file/d/${id}/preview" loading="lazy" allow="autoplay; fullscreen"></iframe><p>접근 권한이 있는 Google 계정에서 보입니다. <a href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener noreferrer">새 창에서 열기</a></p>`;
    viewer.scrollIntoView({behavior:'smooth',block:'start'});
  });
  areaGuide.addEventListener('click', e => { if (e.target.closest('.area-media-hide')) { const viewer = areaGuide.querySelector('.area-media-viewer'); viewer.hidden = true; viewer.innerHTML = ''; } });
  areaGuide.querySelector('.area-guide-close').addEventListener('click', () => areaGuide.close());
  areaGuide.addEventListener('click', e => { if (e.target === areaGuide) areaGuide.close(); });
  // 첫 화면 인포그래픽의 그림 9곳과 영역 배지도 동일한 자료 팝업을 연다.
  const heroArt = $('.hero-art');
  if (heroArt) {
    const hotspots = HERO_HOTS.map(([n, l, t, w, h]) => [n, l + '%', t + '%', w + '%', h + '%']);
    heroArt.insertAdjacentHTML('beforeend', hotspots.map(([n, left, top, width, height]) => `<a class="hero-hotspot" href="preview-programs.html?area=${encodeURIComponent(n)}" data-area="${n}" aria-label="${n} 프로그램 자료 팝업 열기" aria-haspopup="dialog" style="left:${left};top:${top};width:${width};height:${height}"></a>`).join(''));
    $$('.pin-link', heroArt).forEach(a => { a.dataset.area = areaOf(a.textContent.trim()); a.setAttribute('aria-haspopup', 'dialog'); a.setAttribute('aria-label', a.dataset.area + ' 프로그램 자료 팝업 열기'); });
    heroArt.addEventListener('click', e => { const hit = e.target.closest('.hero-hotspot,.pin-link'); if (!hit) return; e.preventDefault(); openAreaGuide(hit.dataset.area); });
  }
}
const tk = $('#ticker');
if (tk) { const h = PROGRAMS.map(p => `<span><img src="${icon(p.area)}" alt="">${esc(p.name)}</span>`).join(''); tk.innerHTML = h + h; }

// 프로그램 페이지
// 프로그램 카드 자료 버튼 (Google Drive 원본 링크)
const CARD_LINKS = {'셀업키즈 (SEL UP)':[['카탈로그 보기','1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2'],['프로그램홍보영상','yt']],'아이마이미':[['카탈로그 보기','1fMsLGsw9QpVTlD4GhS7E7y2iaF42Na3w'],['프로그램홍보영상','14jgHUO4UqF5-_2C5w2FUCDsSyAq7xNzn']],'윙스 (WINGS)':[['카탈로그 보기','1M6_SCENFmsdzoZ3m6J9qe1Vd9Yn0G_SE'],['프로그램홍보영상','1aDTa3gcPeir1_9KI9IYsmwm08858unmi'],['윙스 전용 홈페이지','https://www.visangwings.com/']],'티키토키':[['카탈로그 보기','mm'],['프로그램홍보영상','mm'],['티키토키 전용 홈페이지','https://tikitoki.ebsnurisam.com/']],'점핑잉글리시':[['카탈로그 보기','18yDKMSeF3-BSeY4yItbtyNaMgWEYKkYL'],['프로그램홍보영상','yt'],['점핑 전용 홈페이지','http://www.jumpingenglish.com/']],'책보플러스':[['카탈로그 보기','1xVhRrUhkB0FCdpJPpmkJ-5lSDBN17Vef'],['프로그램홍보영상','1IBUEb7HvGTQlUld2dzcmNVs6jQmYkxzl']],'이야기모자':[['카탈로그 보기','1nt1f8h60VivIof4CCOK1DnOvFSUfM3J8'],['프로그램홍보영상','1iHcszw4YtKG_fAQVOH6b7Vqw8HOeyE5h']],'세힘':[['카탈로그 보기','1lWwmtYOgTGlrWoOAEWpOhZESlBSham7R'],['프로그램홍보영상','1Y5FPSnaftjO_m5tL0lFja_JDwWCqm5Dt']],'도대체과학연구소':[['카탈로그 보기','1i7cxz8JtoIPVNjyHpu30Yk0PYyol5o68'],['프로그램홍보영상','1q3huxk9Pv-FDZPDMKFjq_RAGlf0aDgwz']],'엉뚱한 과학':[['카탈로그 보기','1F53ooKsAvqAba3gFxYehkQ05DK0er9pK'],['프로그램홍보영상','17sLXJm06FdkKLKP1LzfLx7v6-n5Umovx']],'오플레이':[['카탈로그 보기','1RBBt8Msgd_S4KVv_9Tk5sd4yEzJQKZ-x'],['프로그램홍보영상','1syDTOwyPH3ksydRx16jSyVazKV_mT4q5']],'플레이콩':[['카탈로그 보기','100GvMk2TkpUJ0pCFi2c_I_iktfWydLZ-'],['프로그램홍보영상','1cXOqIiinyIBpRAcDpIiPzWnafqRenk9A']],'하임슐레':[['카탈로그 보기','1HKxLCU6vSX3N5KRMc6tSTm_8gNkpP5dk'],['프로그램홍보영상','1SXFF783VoZHN979I7Gs5jiVWj9K68wHW']],'챗키드로':[['카탈로그 보기','1nPUXA_LFU_324Ue8CrGEPtsvQd-6eRrL'],['프로그램홍보영상','yt']],'누리과정 플러스':[['카탈로그 보기','1zq3Vy-IJxe_rX3XBLLRz93rLRoFO9rYw'],['프로그램홍보영상','yt']],'초록별 도보미':[['카탈로그 보기','1L-8cUPqDU66Y39YjuisDpDG5vUdba-0J'],['프로그램홍보영상','13vpSpqmKM9EEEFy9_JtLAoT_jVzzhkBl']],'테비박스':[['카탈로그 보기','1nQmHKYBktSr_H2gO60xC5WASH0IfPtUo'],['프로그램홍보영상','https://www.youtube.com/watch?v=1xMreF0I3_M']],'젤리아이':[['카탈로그 보기','1FgSuwIZVFUoKlNSjpG0SRyFaZwJlaoKN'],['프로그램홍보영상','1HJQBG7ft_wJCw1upQy4aiNbAz_wve5HZ']],'꼬모아르떼':[['카탈로그 보기','1cSRF7zrXo1Ogv2a4k_B9Dg94m6TW-21x'],['프로그램홍보영상','115ceZwp8vnUr56SBKiRZ_ZTC56iGhOVI']],'드아트빌':[['카탈로그 보기','cat'],['프로그램홍보영상','yt']],'프레아트빌':[['카탈로그 보기','cat'],['프로그램홍보영상','yt']],'나은프로젝트':[['카탈로그 보기','cat'],['연간주제 보기','topic'],['프로그램홍보영상','yt']],'한국프로젝트':[['카탈로그 보기','cat'],['연간주제 보기','topic'],['프로그램홍보영상','yt']],'한글어드벤처':[['카탈로그 보기','1h7UxDbVmSIzXzlClUcSgksrOxXAvlPwA'],['프로그램홍보영상','12JTJVDtR-aO5G8AMKToN270TyXecd70p'],['수업컨텐츠영상','sample']],'수학어드벤처':[['카탈로그 보기','1z2fkfWlXmDEZy9m6lIAel1OziBgjoGp_'],['프로그램홍보영상','1ZtpRV0IOfezQ140lnESzNlO730V8aJ9g'],['수업컨텐츠영상','sample']],'매쓰캥거루':[['카탈로그 보기','1_yxOOtLTpncX5X6xbDbcyiFGz0MopQvb'],['프로그램홍보영상','1HEyh_eBYmnzhZ1Ks0Ylor9vRMFAssJ24']],'아이한글수':[['카탈로그 보기','cat'],['세트 연간보기','topic']],'까르르한글수학':[['카탈로그 보기','1Yi9yeapp0_ytoR4Ju7NIrN9HcnoFLq6s'],['프로그램홍보영상','1LOJR27wiyrTp2jl9KbyyGkC-oVGQ6O7Q'],['수업컨텐츠영상','sample']],'원어민 영어수업':[['상담 문의','preview-contact.html?area=%EC%98%81%EC%96%B4&program=%EC%9B%90%EC%96%B4%EB%AF%BC%20%EC%98%81%EC%96%B4%EC%88%98%EC%97%85']]};
const cardHref = id => id.startsWith('http') ? [id, ' target="_blank" rel="noopener noreferrer"'] : id.includes('.html') ? [id, ''] : [`https://drive.google.com/file/d/${id}/view`, ' target="_blank" rel="noopener noreferrer"'];

const mmKind = t => /수업컨텐츠|샘플/.test(t) ? 'sample' : /영상/.test(t) ? 'video' : /주제|구성 교재|연간/.test(t) ? 'topic' : 'cat';
const mmOk = (name, t) => { const L = (window.JBMedia && window.JBMedia.lib) || {}; const it = L[name]; if (!it) return false; const k = mmKind(t); return k === 'sample' ? !!it.sample : k === 'video' ? !!(it.yt || it.mp4) : k === 'topic' ? !!it.topic : !!it.cat; };
const cardLinkHtml = (name, t, id, area) => (!/^https?:/.test(id) || /youtu/.test(id)) && !/\.html/.test(id) ? (mmOk(name, t) ? `<button type="button" class="card-link" data-mm-prog="${esc(name)}" data-mm-kind="${mmKind(t)}"${area ? ` data-mm-area="${esc(area)}"` : ''}>${t}</button>` : '') : (() => { const [h, x] = cardHref(id); return `<a class="card-link" href="${h}"${x}>${t}</a>`; })();
const cards = $('#cards');
if (cards) {
  let age = 'all', area = AREAS.some(a => a[0] === qArea) ? qArea : 'all';
  const areaBtns = $('#areaBtns');
  areaBtns.innerHTML = AREAS.map(([n, img]) => `<button type="button" data-area="${n}"><img src="${img}" alt="">${n}</button>`).join('');
  const render = () => {
    const list = PROGRAMS.filter(p => (age === 'all' || p.ages.includes(age)) && (area === 'all' || p.area === area));
    $('#count').innerHTML = `<b>${list.length}</b>개 프로그램` + (area !== 'all' ? ` · ${area} <a href="#" id="clr" style="text-decoration:underline; margin-left:6px">영역 전체 보기</a>` : '');
    cards.innerHTML = list.map(p => `
      <article class="pcard">
        <div class="hd"><img src="${icon(p.area)}" alt=""><div><span class="chip">${esc(p.label || p.area)}</span><h3>${esc(p.name)}</h3></div>${(() => { const L = (window.JBMedia && window.JBMedia.lib) || {}; const it = L[p.name]; const EX = {'드아트빌':'artvillage','프레아트빌':'preartvillage','나은프로젝트':'naun','한국프로젝트':'kproject','원어민 영어수업':'native'}; if (it && it.cat) return `<button type="button" class="pthumb" data-mm-prog="${esc(p.name)}" data-mm-kind="cat" aria-label="${esc(p.name)} 카탈로그 보기"><img src="https://jbdongsim.co.kr/images/cover-${it.cat[0]}.jpg" alt="${esc(p.name)} 카탈로그 표지" loading="lazy"></button>`; const ex = EX[p.name]; return ex ? `<span class="pthumb pthumb-${ex}" aria-hidden="true"><img src="https://jbdongsim.co.kr/images/cover-${ex}.jpg" alt="" loading="lazy"></span>` : ''; })()}</div>
        <div class="meta"><span class="chip age">${esc(p.target)}</span>${p.vendor ? `<span class="chip ven">${esc(p.vendor)}</span>` : ''}${CARD_LINKS[p.name] ? `<span class="card-links">${CARD_LINKS[p.name].map(([t, id]) => cardLinkHtml(p.name, t, id)).join('')}</span>` : ''}</div>
        ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}
        <ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </article>`).join('') || (() => { const other = age === '유아' ? '영아' : '유아'; const lb = a => a === '유아' ? '유아반' : '영아반'; return age !== 'all' && area !== 'all' ? `<div class="empty-res" style="padding:22px;border:1px dashed #D5DCE7;border-radius:16px;text-align:center;color:var(--muted)"><p style="margin:0 0 12px">${lb(age)}에는 ${esc(area)} 프로그램이 없어요.</p><button type="button" class="btn btn-line btn-sm" data-age-go="${other}">${lb(other)}으로 보기</button> <button type="button" class="btn btn-navy btn-sm" data-age-go="all">전체 보기</button></div>` : '<p style="color:var(--muted)">해당하는 프로그램이 없습니다.</p>'; })();
    $$('#ageSeg button').forEach(b => b.classList.toggle('on', b.dataset.age === age));
    $$('button', areaBtns).forEach(b => b.classList.toggle('on', b.dataset.area === area));
  };
  $('#ageSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { age = b.dataset.age; if (age === 'all') area = 'all'; render(); } });
  areaBtns.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { area = area === b.dataset.area ? 'all' : b.dataset.area; render(); /* 2026-12-04 대표님 요청: 영역을 누르면 그 과목 프로그램 목록으로 바로 이동 (PC·태블릿·휴대폰) */ if (area !== 'all') { const t = $('#count') || cards; const hd = document.querySelector('header.top, header'); const off = (hd && getComputedStyle(hd).position !== 'static' ? hd.getBoundingClientRect().height : 0) + 14; requestAnimationFrame(() => window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.scrollY - off), behavior: 'smooth' })); } } });
  // 2026-11-29 교육 프로그램 첫 화면 그림(영역 이름·그림)을 누르면 그 영역 프로그램만 보이게 연동
  const pArt = $('.phero-art');
  if (pArt) {
    pArt.insertAdjacentHTML('beforeend', HERO_HOTS.map(([n, l, t, w, h]) => `<a class="hero-hotspot" href="preview-programs.html?area=${encodeURIComponent(n)}#list" data-area="${n}" aria-label="${n} 프로그램 보기" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></a>`).join(''));
    pArt.addEventListener('click', e => { const a = e.target.closest('[data-area]'); if (!a) return; e.preventDefault(); area = areaOf(a.dataset.area); render(); const L = $('#list'); if (L) L.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }
  document.addEventListener('click', e => { if (e.target.id === 'clr') { e.preventDefault(); area = 'all'; render(); } const g = e.target.closest && e.target.closest('[data-age-go]'); if (g) { e.preventDefault(); age = g.dataset.ageGo; if (age === 'all') area = 'all'; render(); } });
  const guide = document.createElement('dialog');
  guide.className = 'program-guide';
  guide.id = 'selup-guide';
  guide.setAttribute('aria-labelledby', 'selup-guide-title');
  guide.innerHTML = `<div class="guide-head"><span>2027 프로그램 안내</span><button type="button" class="guide-close" aria-label="닫기">×</button></div>
    <div class="guide-body"><span class="chip">사회정서 · 유아반전용</span><h2 id="selup-guide-title">셀업키즈 (SEL UP)</h2><p class="guide-sub">2027 신한에듀 카탈로그와 프로그램 요약을 확인해 보세요.</p>
    <section class="guide-file" aria-label="2027 셀업 카탈로그"><h3>2027 셀업 카탈로그</h3><iframe title="2027 셀업 카탈로그 PDF" src="https://drive.google.com/file/d/1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2/preview" loading="lazy" allow="fullscreen"></iframe><p>미리보기가 보이지 않으면 <a href="https://drive.google.com/file/d/1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2/view" target="_blank" rel="noopener noreferrer">새 창에서 카탈로그 열기</a></p></section>
    <h3>아이의 마음에서 관계로</h3><p>감정을 알아차리고 표현하는 일에서 시작해 친구의 생각을 살피고, 함께 해결하며 스스로 선택하는 연습으로 이어집니다.</p>
    <div class="guide-steps"><div><b>1 · 나</b><span>내 감정과 행동 이해하기</span></div><div><b>2 · 우리</b><span>공감·소통·협력하기</span></div><div><b>3 · 성장</b><span>긍정적으로 생각하고 조절하기</span></div></div>
    <h3>교실에서의 활용</h3><ul><li>SEL 그림책과 놀이·게임으로 마음과 관계를 이야기합니다.</li><li>마음 일기장과 아침 클래스 타임 카드로 일상에 연결합니다.</li><li>활동 범위와 교구 구성은 2027학년도 최신 공급사 자료로 확인합니다.</li></ul>
    <p class="guide-note">위 프로그램 요약은 전주동심이 작성했습니다. 카탈로그의 내용과 실제 공급 범위는 최신 안내를 확인해 주세요.</p>
    <a class="guide-contact" href="preview-contact.html?area=%EC%82%AC%ED%9A%8C%EC%A0%95%EC%84%9C&program=%EC%85%80%EC%97%85%ED%82%A4%EC%A6%88%20(SEL%20UP)">상담·샘플 요청하기</a></div>`;
  document.body.append(guide);
  cards.addEventListener('click', e => { if (e.target.closest('.guide-link')) { e.preventDefault(); guide.showModal(); } });
  guide.querySelector('.guide-close').addEventListener('click', () => guide.close());
  guide.addEventListener('click', e => { if (e.target === guide) guide.close(); });
  render();
}

// 상담 신청서
const form = $('#form');
if (form) {
  const extra = ['원내행사', '부모교육행사', '원 운영 지원', '12/9 원장님 OT 교육', '시즌 선물'];
  $('#checks').innerHTML = AREAS.map(a => a[0]).concat(extra).map(n => `<label><input type="checkbox" name="area" value="${n}">${n}</label>`).join('');
  const pre = qArea; if (pre) { const c = $$('#checks input').find(i => i.value === pre); if (c) c.checked = true; }
  if (q.get('program')) form.msg.value = q.get('program') + ' 자료를 받아 보고 싶습니다.';
  let text = '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form), err = $('#err');
    if (!String(f.get('name')).trim() || !String(f.get('tel')).trim()) { err.style.display = 'block'; err.textContent = '성함과 연락처를 적어 주세요.'; return; }
    err.style.display = 'none';
    text = ['[전주동심 상담 신청]', '구분: ' + f.get('who'), '원 유형: ' + f.get('type'), '원 이름: ' + (f.get('org') || '-'), '성함: ' + f.get('name'), '연락처: ' + f.get('tel'), '관심 영역: ' + (f.getAll('area').join(', ') || '-'), '참석 인원·주문 수량: ' + (f.get('qty') || '-'), '문의: ' + (f.get('msg') || '-')].join('\n');
    $('#outText').textContent = text;
    $('#smsBtn').href = 'sms:' + TEL + '?&body=' + encodeURIComponent(text);
    const r = $('#result'), btn = $('#sendBtn'), title = $('#resultTitle'), btns = r.querySelector('.btns');
    if (f.get('website')) return;
    if (title) title.textContent = '메일 앱에서 상담 내용을 확인해 보내 주세요.';
    r.hidden = false;
    r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    location.href = 'mailto:jaj3939@naver.com?subject=' + encodeURIComponent('전주동심 상담 신청') + '&body=' + encodeURIComponent(text);
  });
  const copy = async () => { try { await navigator.clipboard.writeText(text); $('#copied').textContent = '내용을 복사했습니다. 붙여넣기 하시면 됩니다.'; } catch (e) { $('#copied').textContent = '복사가 막혀 있습니다. 위 내용을 길게 눌러 복사해 주세요.'; } };
  $('#copyBtn').addEventListener('click', copy);
  $('#kakaoBtn')?.addEventListener('click', copy);
}

// 등장 효과
const rvSel = '.stat,.menu a,.atile,.bcard,.pcard,.box,.card,.split > *,.proc div,.learn > div,.faq details,.steps3 > div,.quote,.info,.contact,.help,.flow,.panel > h2,.notice .box';
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const mark = () => $$(rvSel).forEach((el, i) => { if (el.classList.contains('rv')) return; el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  mark();
  if (cards) new MutationObserver(mark).observe(cards, { childList: true });
}

// 스크롤 진행 표시
const prog = $('#progress');
if (prog) addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
})();

/* 프로그램 카드 제목: 글자 크기는 모두 같게, 한 줄에 안 들어가면 단어 경계에서 두 줄 */
(function(){ const BR = {'도대체과학연구소':'도대체|과학연구소','까르르한글수학':'까르르|한글수학','점핑잉글리시':'점핑|잉글리시','나은프로젝트':'나은|프로젝트','한국프로젝트':'한국|프로젝트','한글어드벤처':'한글|어드벤처','수학어드벤처':'수학|어드벤처','매쓰캥거루':'매쓰|캥거루','책보플러스':'책보|플러스','꼬모아르떼':'꼬모|아르떼','프레아트빌':'프레|아트빌','아이마이미':'아이|마이미','드아트빌':'드|아트빌','이야기모자':'이야기|모자','테비박스':'테비|박스','젤리아이':'젤리|아이','챗키드로':'챗|키드로','플레이콩':'플레이|콩','하임슐레':'하임|슐레','오플레이':'오|플레이','셀업키즈':'셀업|키즈'};
  const over = h => h.scrollWidth > h.clientWidth + 1;
  const fit = () => { document.querySelectorAll('.pcard .hd h3').forEach(h => {
    if (!h.dataset.t) { h.dataset.t = h.textContent.trim(); const t = h.dataset.t.replace(/\(([^)]*)\)/g, m => m.replace(/ /g, '\u00a0')); h.textContent = ''; const b = BR[h.dataset.t]; (b ? b.split('|') : [t]).forEach((p,i) => { if (i) h.appendChild(document.createElement('wbr')); h.appendChild(document.createTextNode(p)); }); }
    h.style.whiteSpace = 'nowrap'; h.style.lineHeight = '';
    if (over(h)) { h.style.whiteSpace = 'normal'; h.style.lineHeight = '1.25'; }
  }); };
  const cards = document.getElementById('cards'); if (!cards) return;
  new MutationObserver(() => requestAnimationFrame(fit)).observe(cards, {childList:true});
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); requestAnimationFrame(fit); })();

/* 스마트폰 하단 메뉴: 학부모 대신 대표인사말 (PC는 그대로) */
(function(){ const d = document.querySelector('nav.dock'); if (!d || d.querySelector('.dock-about')) return;
  const a = document.createElement('a'); a.className = 'dock-about'; a.dataset.p = 'about'; a.href = 'preview-about.html'; a.setAttribute('aria-label', '대표인사말');
  a.innerHTML = '<i><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg></i>대표인사말';
  if (/^\/about(\.html)?\/?$/.test(location.pathname)) a.classList.add('on');
  d.appendChild(a); })();

/* 2026-11-29 하단 메뉴 자료실: PC는 원운영상품과 대표인사말 사이, 태블릿·휴대폰은 맨 오른쪽 */
(function(){ const d = document.querySelector('nav.dock'); if (!d || d.querySelector('.dock-res')) return;
  const a = document.createElement('a'); a.className = 'dock-res'; a.dataset.p = 'resources'; a.href = 'preview-resources.html'; a.setAttribute('aria-label', '자료실');
  a.innerHTML = '<i><svg viewBox="0 0 24 24"><path d="M4 4h5v16H4zM9 4h5v16H9z"/><path d="M14.500 5.200l4.300-1.100 3.200 15-4.300 1.100z"/><path d="M5.500 8h2M10.500 8h2"/></svg></i>자료실';
  if (/^\/resources(\.html)?\/?$/.test(location.pathname)) { a.classList.add('on'); d.querySelectorAll('a.on').forEach(x=>x.classList.remove('on')); a.classList.add('on'); }
  const ab = d.querySelector('.dock-about'); if (ab) d.insertBefore(a, ab); else d.appendChild(a); })();
