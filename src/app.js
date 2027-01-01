{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // 글자 크기
  const size = n => { root.dataset.fs = n; $$('[data-fs]').forEach(b => b !== root && b.setAttribute('aria-pressed', b.dataset.fs === String(n))); };
  size(load('fs') || '0');
  $$('.fs button').forEach(b => b.addEventListener('click', () => { size(b.dataset.fs); save('fs', b.dataset.fs); }));

  // 휴대폰 메뉴
  const burger = $('#burger'), gnb = $('#gnb');
  const menu = open => { gnb.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? '닫기' : '메뉴'; };
  burger.addEventListener('click', () => menu(!gnb.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') { menu(false); if (gnb.contains(document.activeElement)) document.activeElement.blur(); } });

  const mark = g => $$('#gnb>ul>li').forEach(li => li.classList.toggle('on', li.dataset.g === g));

  // 미리보기(한 파일)에서는 #주소로 페이지를 바꾼다
  const secs = $$('[data-page]');
  if (secs.length) {
    const show = first => {
      const id = location.hash.slice(1), cur = secs.find(s => s.dataset.page === id) || secs[0];
      secs.forEach(s => { s.hidden = s !== cur; });
      document.title = cur.dataset.t; mark(cur.dataset.g); menu(false);
      if (document.activeElement && gnb.contains(document.activeElement)) document.activeElement.blur();
      if (!first) scrollTo(0, 0);
    };
    addEventListener('hashchange', () => show(false));
    $('.skip').addEventListener('click', e => { e.preventDefault(); $('#main').tabIndex = -1; $('#main').focus(); });
    $('.totop').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
    show(true);
  } else {
    mark(document.body.dataset.g);
    $('.totop').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  const up = $('.totop'), seen = () => up.classList.toggle('on', scrollY > 500);
  addEventListener('scroll', seen, { passive: true }); seen();

  // 첫 화면 슬라이드
  const track = $('#track');
  if (track) {
    const n = track.children.length, play = $('#play');
    let i = 0, auto = !matchMedia('(prefers-reduced-motion:reduce)').matches;
    const label = () => { $('#count').textContent = `${i + 1} / ${n}`; play.textContent = auto ? '멈춤' : '재생'; play.setAttribute('aria-pressed', auto); };
    const go = k => { i = (k + n) % n; track.scrollTo({ left: i * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); label(); };
    const by = d => { auto = false; go(i + d); };
    $('#prev').addEventListener('click', () => by(-1));
    $('#next').addEventListener('click', () => by(1));
    play.addEventListener('click', () => { auto = !auto; label(); });
    track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); by(e.key === 'ArrowLeft' ? -1 : 1); } });
    track.addEventListener('pointerdown', () => { auto = false; label(); });
    track.addEventListener('scrollend', () => { if (track.clientWidth) { i = Math.round(track.scrollLeft / track.clientWidth); label(); } });
    addEventListener('resize', () => { track.scrollLeft = i * track.clientWidth; });
    setInterval(() => { if (auto && track.clientWidth && !document.hidden && !$('.hero').matches(':hover,:focus-within')) go(i + 1); }, 7000);
    label();
  }

  // 은퇴정보 분야 고르기
  $$('.chips button').forEach(b => b.addEventListener('click', () => {
    $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#infos li').forEach(li => { li.hidden = !!b.dataset.f && li.dataset.t !== b.dataset.f; });
  }));
}
