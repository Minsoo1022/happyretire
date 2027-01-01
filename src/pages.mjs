// 페이지 내용. 공지·보도·연혁·연락처는 content/ 폴더의 JSON에서 고칩니다.
import { books } from './subjects.mjs';

// 상단 메뉴
export const menu = [
  ['협회소개', [['about', '협회 소개'], ['history', '걸어온 길'], ['mentors', '멘토 소개'], ['location', '오시는 길']]],
  ['은퇴학교', [['school', '학교 안내'], ['subjects', '여섯 과목'], ['oneday', '원데이 클래스']]],
  ['소모임', [['turtle', '행복한 거북이'], ['groups', '여러 소모임']]],
  ['은퇴정보', [['info', '은퇴정보 모음'], ['links', '도움 되는 기관']]],
  ['알림마당', [['notice', '공지사항'], ['press', '언론보도'], ['faq', '자주 묻는 질문']]],
  ['참여안내', [['join', '참여 방법'], ['contact', '문의하기']]],
];

const icon = d => `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ic = {
  board: icon('<rect x="6" y="8" width="36" height="25" rx="2"/><path d="M13 17h15M13 24h9M16 33l-4 8M32 33l4 8"/>'),
  book: icon('<path d="M24 13c-5-4-11-5-18-4v27c7-1 13 0 18 4 5-4 11-5 18-4V9c-7-1-13 0-18 4zM24 13v27"/>'),
  coin: icon('<ellipse cx="24" cy="12" rx="15" ry="6"/><path d="M9 12v12c0 3 7 6 15 6s15-3 15-6V12M9 24v11c0 3 7 6 15 6s15-3 15-6V24"/>'),
  people: icon('<circle cx="24" cy="15" r="7"/><path d="M11 41c0-9 5-14 13-14s13 5 13 14M9 23a5 5 0 1 1 3-9M4 36c0-5 2-8 5-9M39 23a5 5 0 1 0-3-9M44 36c0-5-2-8-5-9"/>'),
  info: icon('<path d="M10 6h20l8 8v28H10zM30 6v8h8M17 22h14M17 29h14M17 36h9"/>'),
  pin: icon('<path d="M24 43S38 30 38 19a14 14 0 1 0-28 0c0 11 14 24 14 24z"/><circle cx="24" cy="19" r="5"/>'),
};
const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
const dot = d => d.replaceAll('-', '.');
const cover = ([name, col, , , art]) => `<div class="cover" style="--c:${col}" aria-hidden="true"><b>${name}</b><svg viewBox="0 0 120 112">${art}</svg></div>`;

export default ({ site, notices, press, info, history }) => {
  const S = Object.fromEntries(books.map(b => [b[2], b]));
  const cafes = `<div class="two"><a class="cafe nv" href="${site.naver}"><b>네이버 카페</b><span>멘토 상담실과 자료실, 독서·지역·취미 소모임</span><em>카페 열기 ${arrow}</em></a><a class="cafe dg" href="${site.daangn}"><b>당근 카페</b><span>건강관리, 제2의 커리어, 고민상담, 귀농·귀촌</span><em>카페 열기 ${arrow}</em></a></div>`;
  const facts = rows => `<dl class="facts">${rows.filter(r => r[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

  const home = `
<section class="hero" aria-roledescription="슬라이드" aria-label="주요 소식">
<div class="track" id="track" tabindex="0">
<article class="slide" style="--g:#fefbf6"><div class="ph"><img src="assets/building.jpg" alt="소나무와 돌담 뒤로 보이는 붉은색 학교 건물"></div><div class="wrap"><div class="say"><h2>은퇴는 끝이 아닌<br>새로운 시작</h2><p>먼저 걸어 본 사람의 경험을 나누는 곳, 여주의 행복한은퇴학교입니다.</p><a class="btn" href="about.html">협회 소개 보기</a></div></div></article>
<article class="slide" style="--g:#f5f1ea"><div class="ph"><img src="assets/classroom.jpg" alt="책장이 있는 공간에서 둘러앉아 이야기를 나누는 모습"></div><div class="wrap"><div class="say"><h2>배우고 나누고<br>함께 성장하는 인생 2막</h2><p>건강, 재무, 인간관계, 일자리, 귀촌, 인문학. 여섯 과목으로 다음 걸음을 준비합니다.</p><a class="btn" href="subjects.html">여섯 과목 보기</a></div></div></article>
<article class="slide" style="--g:#fff0de"><div class="ph"><img src="assets/river.svg" alt="여주 남한강의 황포돛배와 강변길을 달리는 사람들 그림"></div><div class="wrap"><div class="say"><h2>여주대학교와 함께<br>평생학습을 만듭니다</h2><p>2026년 10월 업무협약을 맺고 은퇴세대와 청년을 잇는 배움을 준비하고 있습니다.</p><a class="btn" href="notice-4.html">협약 소식 보기</a></div></div></article>
</div>
<div class="wrap ctl"><div><button type="button" id="prev" aria-label="이전 슬라이드">${arrow}</button><span id="count" aria-live="off">1 / 3</span><button type="button" id="next" aria-label="다음 슬라이드">${arrow}</button><button type="button" id="play" aria-pressed="true">멈춤</button></div></div>
</section>
<nav class="quick" aria-label="바로가기"><div class="wrap"><a class="main" href="join.html">함께하기 ${arrow}</a>
<a href="oneday.html">${ic.board}<span>원데이 클래스</span></a><a href="subjects.html">${ic.book}<span>여섯 과목</span></a><a href="turtle.html">${ic.coin}<span>행복한 거북이</span></a><a href="mentors.html">${ic.people}<span>멘토 소개</span></a><a href="info.html">${ic.info}<span>은퇴정보</span></a><a href="location.html">${ic.pin}<span>오시는 길</span></a></div></nav>

<section class="sec"><div class="wrap news">
<div><div class="hd"><h2>공지사항</h2><a href="notice.html">더보기 ${arrow}</a></div><ul class="lines">${notices.slice(0, 4).map(n => `<li><a href="notice-${n.id}.html"><i>${n.type}</i><span>${n.title}</span><time datetime="${n.date}">${dot(n.date)}</time></a></li>`).join('')}</ul></div>
<div><div class="hd"><h2>언론보도</h2><a href="press.html">더보기 ${arrow}</a></div><ul class="lines pr">${press.slice(0, 4).map(p => `<li><a href="${p.url}"><span>${p.title}</span><time>${p.paper}</time></a></li>`).join('')}</ul></div>
<a class="ban" href="notice-1.html"><b>협회 정회원을 모십니다</b><span>활동을 함께 이끌 후원회원 가입 안내</span><em>자세히 보기 ${arrow}</em><img src="assets/logo.png" alt="" width="213" height="168"></a>
</div></section>

<section class="sec tint"><div class="wrap"><div class="hd"><h2>여섯 과목으로 준비하는 은퇴 이후</h2><a href="subjects.html">과목 안내 ${arrow}</a></div>
<div class="shelf">${books.map(b => `<a href="subjects.html">${cover(b)}<span>${b[2]}</span></a>`).join('')}</div></div></section>

<section class="sec"><div class="wrap"><div class="hd"><h2>학교에서 하는 일</h2></div><div class="acts">
<a href="oneday.html"><div class="pic slate"><b>첫 수업의 주제</b><span>행복한 은퇴와 AI</span><span>슬로우조깅</span><span>은퇴 후 재무관리</span></div><h3>원데이 클래스</h3><p>하루 동안 세 강의를 듣고 토론하고 몸을 움직입니다.</p></a>
<a href="turtle.html"><div class="pic peach"><img src="assets/turtle.svg" alt=""></div><h3>연구모임 행복한 거북이</h3><p>은퇴 자산을 안전하게 운용하는 법을 함께 공부합니다.</p></a>
<a href="notice-4.html"><div class="pic"><img class="fill" src="assets/river.svg" alt=""></div><h3>여주대학교와 세대 잇기</h3><p>은퇴자 멘토단과 대학생, 청년이 만나는 멘토링을 준비합니다.</p></a>
</div></div></section>

<section class="sec green"><div class="wrap"><div class="hd"><h2>카페에서 먼저 만나요</h2></div><p class="lead">누구나 가입할 수 있습니다. 새 소식과 모임 후기는 카페에 올라옵니다.</p>${cafes}</div></section>`;

  const pages = [
    { id: 'about', title: '협회 소개', html: `
<div class="split"><div><h2>은퇴한 사람이 가르치고, 은퇴할 사람이 배웁니다</h2><p>${site.org}는 여주에 뿌리를 둔 사회적협동조합입니다. 은퇴를 끝이 아닌 새로운 시작으로 보고, 행복한은퇴학교를 열어 인생 2막을 함께 준비합니다.</p><p>여러 직업 현장을 거친 은퇴자들이 직접 강사와 멘토로 나섭니다. 은퇴자를 도움받는 사람으로만 보지 않고, 경험과 전문성을 지역에 나누는 사람으로 세우는 것이 협회의 뜻입니다.</p></div><img src="assets/building.jpg" alt="소나무와 돌담 뒤로 보이는 붉은색 학교 건물"></div>
<h2>협회가 하는 일</h2><ul class="tiles"><li><b>은퇴 준비 교육</b>행복한은퇴학교를 열어 여섯 과목을 함께 배웁니다.</li><li><b>멘토링</b>먼저 은퇴한 멘토가 경험을 나누고 고민을 듣습니다.</li><li><b>모임과 네트워크</b>연구모임과 소모임, 온라인 카페로 사람을 잇습니다.</li><li><b>지역 협력</b>여주대학교와 평생학습, 세대 잇기를 함께 준비합니다.</li></ul>
<h2>기본 정보</h2>${facts([['이름', site.org], ['이사장', site.chair], ['운영 학교', site.name], ['주소', site.address], ['협력 대학', '여주대학교 (2026년 10월 업무협약)'], ['대표전화', site.phone], ['이메일', site.email]])}` },

    { id: 'history', title: '걸어온 길', html: `<h2>2026년, 첫해의 기록</h2><ol class="road">${history.map(h => `<li><time>${h.date}</time><b>${h.title}</b><span>${h.text}</span></li>`).join('')}</ol>` },

    { id: 'mentors', title: '멘토 소개', html: `<h2>먼저 걸어 본 사람이 길을 안내합니다</h2><p>원데이 클래스에서 강의를 맡은 멘토입니다.</p><div class="mentors">
<article>${cover(S['건강관리'])}<div><h3>이성대 <small>이사장 · 멘토</small></h3><p>슬로우조깅의 효과와 방법을 알려 주고 함께 달립니다.</p></div></article>
<article>${cover(S['인문학'])}<div><h3>박영민 <small>멘토</small></h3><p>행복한 은퇴의 의미와 AI를 생활에서 쓰는 법을 이야기합니다.</p></div></article>
<article>${cover(S['재무설계'])}<div><h3>이종희 <small>멘토</small></h3><p>은퇴 후 재무관리와 자산 배분을 함께 토론합니다.</p></div></article></div>
<p class="note">상담하고 싶은 내용이 있으면 <a href="${site.naver}">네이버 카페</a>의 ‘멘토 상담실’에 글을 남겨 주세요.</p>` },

    { id: 'location', title: '오시는 길', html: `<img class="wide" src="assets/building.jpg" alt="소나무와 돌담 뒤로 보이는 붉은색 학교 건물"><h2>붉은 건물을 찾아오세요</h2>${facts([['협회', site.address], ['강의실', '세런디피티78 (여주시 상거동)'], ['대표전화', site.phone]])}<p><a class="btn" href="https://map.naver.com/p/search/여주%20세런디피티78">네이버 지도에서 찾기</a></p><p class="note">수업과 모임마다 장소가 다를 수 있습니다. 오시기 전에 카페 공지를 확인해 주세요.</p>` },

    { id: 'school', title: '학교 안내', html: `<div class="split"><div><h2>듣기만 하지 않고 함께 이야기합니다</h2><p>행복한은퇴학교는 은퇴를 앞둔 분과 이미 은퇴한 분이 함께 배우는 학교입니다. 은퇴 이후의 삶을 여섯 과목으로 나누어 준비합니다.</p><p>강의를 듣고 나면 서로 묻고 답합니다. 몸을 쓰는 과목은 직접 해 봅니다.</p></div><img src="assets/classroom.jpg" alt="책장이 있는 공간에서 둘러앉아 이야기를 나누는 모습"></div>
<h2>수업은 이렇게 흘러갑니다</h2><ol class="steps"><li><b>인사 나누기</b>서로 소개하며 하루를 엽니다.</li><li><b>강의와 토론</b>멘토의 이야기를 듣고 자유롭게 묻습니다.</li><li><b>직접 해 보기</b>슬로우조깅처럼 몸으로 익히는 시간을 둡니다.</li><li><b>모임으로 잇기</b>수업이 끝나도 카페와 소모임에서 만납니다.</li></ol><p><a class="btn" href="oneday.html">지난 원데이 클래스 보기</a> <a class="btn alt" href="join.html">참여 방법 보기</a></p>` },

    { id: 'subjects', title: '여섯 과목', html: `<h2>관심 있는 과목부터 시작하세요</h2><div class="books">${books.map(b => `<article>${cover(b)}<div><h3>${b[2]}</h3><p>${b[3]}</p></div></article>`).join('')}</div><p class="note">카페에는 취미생활, AI 공부, 고민 상담 게시판도 있습니다.</p>` },

    { id: 'oneday', title: '원데이 클래스', html: `<div class="board"><h2>2026년 8월 8일 원데이 클래스</h2><p>여주 세런디피티78에 있는 강의실에서 열었습니다.</p><div class="nums"><div><b>17명</b>함께한 참가자</div><div><b>10시~17시</b>하루 과정</div><div><b>세 강의</b>토론과 야외 실습</div></div><ol><li><small>1강 · 박영민 멘토</small><b>행복한 은퇴와 AI 활용</b>행복한 은퇴가 무엇인지 생각해 보고, AI를 생활에서 쓰는 방법을 익혔습니다.</li><li><small>2강 · 이성대 멘토</small><b>슬로우조깅</b>효과와 방법을 배운 뒤 밖으로 나가 직접 달려 보았습니다.</li><li><small>3강 · 이종희 멘토</small><b>은퇴 후 재무관리</b>은퇴 자산을 어떻게 나누어 관리할지 함께 토론했습니다.</li></ol></div><p><a class="btn" href="${notices.find(n => n.id === '2').link.url}">현장 사진과 후기 보기</a></p><p class="note">다음 수업 일정은 공지사항과 카페에서 알려 드립니다.</p>` },

    { id: 'turtle', title: '행복한 거북이', html: `<div class="split"><div><h2>은퇴 자산은 거북이처럼 천천히, 안전하게</h2><p>은퇴 자산을 안전하게 운용하는 방법을 함께 공부하는 연구모임입니다. 2026년 9월에 시작했습니다.</p><p>각자의 좋은 사례를 꺼내 놓고 지혜를 모읍니다. 첫 정기모임에서는 주가가 크게 떨어질 때의 대응과 리밸런싱을 주제로 발표하고 이야기를 나눴습니다.</p><p><a class="btn" href="${notices.find(n => n.id === '3').link.url}">1차 모임 후기</a> <a class="btn alt" href="https://cafe.naver.com/koreahappyretire/525">발표 자료</a></p></div><div class="peach"><img src="assets/turtle.svg" alt="천천히 걷는 거북이 그림"></div></div><p class="note">함께 공부하는 모임이며 특정 상품을 권유하지 않습니다. 투자 판단과 책임은 본인에게 있습니다.</p>` },

    { id: 'groups', title: '여러 소모임', html: `<h2>좋아하는 일로 만나는 사람들</h2><p>네이버 카페에 소모임 게시판이 있습니다. 관심 있는 곳에 인사를 남겨 보세요.</p><ul class="tiles"><li><b>독서모임 사랑방</b>좋은 책을 추천하고 함께 읽습니다.</li><li><b>지역 모임 사랑방</b>가까이 사는 회원끼리 만납니다.</li><li><b>취미 모임 사랑방</b>같은 취미를 가진 회원이 모입니다.</li><li><b>행복한 거북이</b>은퇴 자산 운용을 함께 공부합니다.</li></ul><p><a class="btn" href="${site.naver}">네이버 카페에서 참여하기</a></p>` },

    { id: 'info', title: '은퇴정보 모음', html: `<h2>카페에서 골라 모은 글</h2><div class="chips" role="group" aria-label="분야 고르기"><button type="button" data-f="" aria-pressed="true">전체</button>${[...new Set(info.map(i => i.type))].map(t => `<button type="button" data-f="${t}" aria-pressed="false">${t}</button>`).join('')}</div><ul class="lines big" id="infos">${info.map(i => `<li data-t="${i.type}"><a href="${i.url}"><i>${i.type}</i><span>${i.title}</span>${arrow}</a></li>`).join('')}</ul><p class="note">글을 누르면 당근 카페로 이동합니다. 지원 제도의 조건과 금액은 바뀔 수 있으니 해당 기관에서 한 번 더 확인해 주세요.</p>` },

    { id: 'links', title: '도움 되는 기관', html: `<h2>은퇴 준비에 자주 찾는 공공기관</h2><ul class="tiles link">${[['국민연금공단', '내 연금 조회와 노후준비 상담', 'https://www.nps.or.kr'], ['고용24', '일자리 찾기와 취업 지원 제도', 'https://www.work24.go.kr'], ['국민건강보험공단', '건강검진과 보험료 안내', 'https://www.nhis.or.kr'], ['복지로', '받을 수 있는 복지 서비스 찾기', 'https://www.bokjiro.go.kr'], ['그린대로', '귀농·귀촌 종합 안내', 'https://www.greendaero.go.kr']].map(([a, b, u]) => `<li><a href="${u}"><b>${a}</b>${b}${arrow}</a></li>`).join('')}</ul>` },

    { id: 'notice', title: '공지사항', html: `<table class="tbl"><thead><tr><th class="no">번호</th><th class="ty">구분</th><th>제목</th><th class="dt">날짜</th></tr></thead><tbody>${notices.map(n => `<tr><td class="no">${n.id}</td><td class="ty">${n.type}</td><td><a href="notice-${n.id}.html">${n.title}</a></td><td class="dt">${dot(n.date)}</td></tr>`).join('')}</tbody></table>` },

    { id: 'press', title: '언론보도', html: `<table class="tbl"><thead><tr><th class="ty">언론사</th><th>제목</th><th class="dt">날짜</th></tr></thead><tbody>${press.map(p => `<tr><td class="ty">${p.paper}</td><td><a href="${p.url}">${p.title}</a></td><td class="dt">${p.date}</td></tr>`).join('')}</tbody></table><p class="note">제목을 누르면 언론사 홈페이지로 이동합니다.</p>` },

    { id: 'faq', title: '자주 묻는 질문', html: `<div class="faq">${[
      ['아직 은퇴하지 않았는데 참여할 수 있나요?', '네. 은퇴를 앞둔 분과 이미 은퇴한 분 모두 환영합니다.'],
      ['어떻게 참여하나요?', `네이버 카페나 당근 카페에 가입하시면 됩니다. 순서는 <a href="join.html">참여 방법</a>에 있습니다.`],
      ['수업 일정은 어디에서 보나요?', `이 홈페이지의 <a href="notice.html">공지사항</a>과 카페에서 알려 드립니다.`],
      ['수업은 어디에서 하나요?', `지난 원데이 클래스는 여주 세런디피티78의 강의실에서 열었습니다. <a href="location.html">오시는 길</a>을 참고해 주세요.`],
      ['‘행복한 거북이’는 투자 상품을 소개하는 모임인가요?', '아닙니다. 은퇴 자산을 안전하게 운용하는 방법을 함께 공부하는 모임이며, 특정 상품을 권유하지 않습니다.'],
      ['카페에서 지켜야 할 점이 있나요?', '정치·종교처럼 다툼이 생기기 쉬운 글과 상업적인 글은 삼가 주세요.'],
    ].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>` },

    { id: 'join', title: '참여 방법', html: `<h2>세 걸음이면 됩니다</h2><ol class="steps three"><li><b>카페 가입하기</b>네이버와 당근 중 자주 쓰시는 곳을 고릅니다.</li><li><b>인사 나누기</b>가입인사 게시판에 짧게 소개해 주세요.</li><li><b>모임에 나오기</b>공지를 보고 수업과 정기모임에 참여합니다.</li></ol>${cafes}<h2>협회 정회원(후원회원)</h2><p>협회 활동을 함께 이끌고 싶은 분은 정회원으로 가입하실 수 있습니다. 가입 방법은 네이버 카페 공지사항에 있습니다.</p><p><a class="btn alt" href="notice-1.html">정회원 안내 보기</a></p>` },

    { id: 'contact', title: '문의하기', html: `<h2>궁금한 점을 남겨 주세요</h2>${site.phone || site.email ? facts([['대표전화', site.phone], ['팩스', site.fax], ['이메일', site.email]]) : ''}<p>네이버 카페의 알맞은 게시판에 글을 남겨 주세요.</p><ul class="tiles"><li><b>QnA</b>학교와 수업에 대해 묻는 곳입니다.</li><li><b>멘토 상담실</b>은퇴 준비 고민을 멘토와 나누는 곳입니다.</li><li><b>나의 고민 QnA</b>회원들과 생각을 나누는 곳입니다.</li></ul><p><a class="btn" href="${site.naver}">네이버 카페로 이동</a></p>` },
  ];

  const details = notices.map((n, i) => ({
    id: `notice-${n.id}`, parent: 'notice', title: n.title, html: `<article class="post"><header><i>${n.type}</i><h2>${n.title}</h2><time datetime="${n.date}">${dot(n.date)}</time></header>${n.image ? `<img src="assets/${n.image}" alt="${n.imageAlt}">` : ''}${n.body.map(p => `<p>${p}</p>`).join('')}${n.list ? `<ul>${n.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}${n.link ? `<p><a class="btn" href="${n.link.url}">${n.link.label}</a></p>` : ''}</article><nav class="pn" aria-label="이전 글과 다음 글">${notices[i - 1] ? `<a href="notice-${notices[i - 1].id}.html"><b>다음 글</b>${notices[i - 1].title}</a>` : ''}${notices[i + 1] ? `<a href="notice-${notices[i + 1].id}.html"><b>이전 글</b>${notices[i + 1].title}</a>` : ''}</nav><p><a class="btn alt" href="notice.html">목록으로</a></p>`,
  }));

  return { home, pages: [...pages, ...details] };
};
