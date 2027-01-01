// 홈페이지 만들기: node build.mjs            → dist/  (GitHub Pages용, 페이지마다 HTML 파일)
//                 node build.mjs --single   → preview/ (한 파일로 묶은 미리보기)
import { readFileSync as read, writeFileSync as write, rmSync, mkdirSync, cpSync } from 'node:fs';
import make, { menu } from './src/pages.mjs';
import { books } from './src/subjects.mjs';

// 내용 파일의 글자는 화면에 그대로 보이도록 HTML 기호를 바꾸고, 주소는 http(s)만 받는다
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (v, k) => Array.isArray(v) ? v.map(x => clean(x, k)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([a, x]) => [a, clean(x, a)])) : typeof v !== 'string' ? v : /url$|^naver$|^daangn$/i.test(k) && v && !/^https?:\/\//i.test(v) ? '' : esc(v);
const json = f => clean(JSON.parse(read(`content/${f}.json`, 'utf8')));
const site = json('site');
site.url = (site.url || process.env.SITE_URL || '').replace(/\/$/, '');
const notices = json('notices').sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
const { home, pages } = make({ site, notices, press: json('press'), info: json('info'), history: json('history'), mentors: json('mentors'), slides: json('slides') });
const single = process.argv.includes('--single');
const out = single ? 'preview' : 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync('public', out, { recursive: true });
cpSync('src/style.css', `${out}/assets/style.css`);
cpSync('src/app.js', `${out}/assets/app.js`);

const desc = '은퇴를 앞둔 분과 은퇴한 분이 함께 배우는 여주의 행복한은퇴학교입니다. 건강, 재무, 인간관계, 일자리, 귀촌, 인문학을 함께 준비합니다.';
const groupOf = id => menu.find(([, subs]) => subs.some(([s]) => s === id));

const header = `<a class="skip" href="#main">본문 바로가기</a>
<div class="util"><div class="wrap"><span>${site.org}</span><div><a href="${site.naver}">네이버 카페</a><a href="${site.daangn}">당근 카페</a><span class="fs" role="group" aria-label="글자 크기"><button type="button" data-fs="0" aria-label="글자 작게">가</button><button type="button" data-fs="1" aria-label="글자 크게">가</button><button type="button" data-fs="2" aria-label="글자 아주 크게">가</button></span></div></div></div>
<header class="top"><div class="wrap"><a class="logo" href="index.html"><img src="assets/logo.png" alt="" width="71" height="56"><span><b>${site.name}</b><small>행복한은퇴자협회</small></span></a>
<button type="button" id="burger" aria-expanded="false" aria-controls="gnb">메뉴</button>
<nav id="gnb" aria-label="주 메뉴"><ul>${menu.map(([g, subs]) => `<li data-g="${g}"><a href="${subs[0][0]}.html">${g}</a><ul>${subs.map(([s, t]) => `<li><a href="${s}.html">${t}</a></li>`).join('')}</ul></li>`).join('')}</ul></nav></div></header>`;

const footer = `<footer><div class="wrap"><div class="fl"><a href="about.html">협회 소개</a><a href="location.html">오시는 길</a><a href="faq.html">자주 묻는 질문</a><a href="contact.html">문의하기</a></div>
<div class="fi"><img src="assets/logo.png" alt="" width="99" height="78"><address><b>${site.org}</b><br>${[['이사장', site.chair], ['사업자등록번호', site.bizNo], ['주소', site.address], ['전화', site.phone], ['팩스', site.fax], ['이메일', site.email]].filter(r => r[1]).map(([a, b]) => `<span>${a} ${b}</span>`).join('')}<br><small>© 2026 행복한은퇴자협회${single ? '' : ' <a class="adm" href="admin.html">관리자</a>'}</small></address><div class="fc"><a href="${site.naver}">네이버 카페</a><a href="${site.daangn}">당근 카페</a></div></div></div></footer>
<a class="totop" href="#main" aria-label="맨 위로"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6M6 12l6-6 6 6"/></svg></a>`;

const sub = p => {
  const key = p.parent || p.id, [g, subs] = groupOf(key);
  return `<div class="vis"><div class="wrap"><p><a href="index.html">홈</a> › ${g} › ${subs.find(([s]) => s === key)[1]}</p><h1>${subs.find(([s]) => s === key)[1]}</h1></div></div>
<nav class="lnb" aria-label="${g} 메뉴"><div class="wrap">${subs.map(([s, t]) => `<a href="${s}.html"${s === key ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></nav>
<div class="wrap body">${p.html}</div>`;
};

const head = (title, path, extra = '') => `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
${extra}<meta name="description" content="${desc}">
${site.allowSearch || single ? '' : '<meta name="robots" content="noindex">\n'}<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">${site.url ? `<meta property="og:url" content="${site.url}/${path}"><meta property="og:image" content="${site.url}/assets/og.jpg"><link rel="canonical" href="${site.url}/${path}">` : ''}
<link rel="icon" type="image/png" href="favicon.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css">
<link rel="stylesheet" href="assets/style.css">
</head>`;
const shell = (title, path, id, main) => `${head(title, path)}
<body data-g="${id ? groupOf(id)[0] : ''}">
${header}
<main id="main">${main}</main>
${footer}
<script src="assets/app.js"></script>
</body>
</html>
`;

if (single) {
  // 페이지 사이 링크를 #주소로 바꾸어 한 파일 안에서 오가게 한다
  const hash = s => s.replace(/href="#main"/g, 'href="#home"').replace(/href="([a-z0-9-]+)\.html"/g, (_, i) => `href="#${i === 'index' ? 'home' : i}"`);
  const meta = '<meta name="claude:search" content="은퇴 준비를 함께 배우는 행복한은퇴학교의 기관 홈페이지입니다. 협회 소개, 여섯 과목, 원데이 클래스, 소모임, 은퇴정보, 공지사항, 언론보도, 참여 방법을 상단 메뉴에서 찾아볼 수 있습니다. 초록색 바탕에 슬라이드 배너와 바로가기, 게시판을 갖춘 단체 사이트이며 글자 크기를 바꿀 수 있습니다.">\n';
  const secs = [`<section data-page="home" data-g="" data-t="${site.name}"><h1 class="sr">${site.name}</h1>${home}</section>`, ...pages.map(p => `<section data-page="${p.id}" data-g="${groupOf(p.parent || p.id)[0]}" data-t="${p.title} | ${site.name}" hidden>${sub(p)}</section>`)];
  write(`${out}/index.html`, hash(`${head(site.name, '', meta)}\n<body>\n${header}\n<main id="main">${secs.join('\n')}</main>\n${footer}\n<script src="assets/app.js"></script>\n</body>\n</html>\n`));
} else {
  write(`${out}/index.html`, shell(`${site.name} | ${site.org}`, '', '', `<h1 class="sr">${site.name}</h1>${home}`));
  for (const p of pages) write(`${out}/${p.id}.html`, shell(`${p.title} | ${site.name}`, `${p.id}.html`, p.parent || p.id, sub(p)));
  write(`${out}/404.html`, shell(`페이지를 찾을 수 없습니다 | ${site.name}`, '404.html', '', '<div class="wrap body"><h1>페이지를 찾을 수 없습니다</h1><p>주소가 바뀌었거나 없는 페이지입니다.</p><p><a class="btn" href="index.html">홈으로 가기</a></p></div>'));
  write(`${out}/robots.txt`, site.allowSearch ? `User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}` : 'User-agent: *\nAllow: /\n');
  if (site.url) write(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...pages.map(p => `${p.id}.html`)].map(u => `<url><loc>${site.url}/${u}</loc></url>`).join('')}</urlset>\n`);
  write(`${out}/.nojekyll`, '');
  // 관리자 화면
  cpSync('src/admin.js', `${out}/assets/admin.js`);
  cpSync('src/admin.css', `${out}/assets/admin.css`);
  const cfg = { repo: site.repo, pages: menu.flatMap(([, s]) => s), subjects: books.map(b => b[2]) };
  write(`${out}/admin.html`, read('src/admin.html', 'utf8').replace('{{cfg}}', JSON.stringify(cfg).replace(/</g, '\\u003c')));
  write(`${out}/version.txt`, process.env.GITHUB_SHA || 'local');
}
console.log(`${out}/ 완성: 페이지 ${pages.length + 1}개`);
