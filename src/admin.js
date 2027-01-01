// 관리자 화면. 이 저장소만 고칠 수 있는 GitHub 키를 비밀번호로 잠가 이 브라우저에만 둔다.
// 키와 비밀번호는 코드나 저장소에 절대 넣지 않는다.
{
  const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg'), pub = $('#pub');
  const cfg = JSON.parse($('#cfg').textContent);
  const KEY = `admin:${cfg.repo}`, API = `https://api.github.com/repos/${cfg.repo}`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  // ── 고칠 수 있는 내용 ──────────────────────────────
  const url = { type: 'url', hint: 'https:// 로 시작하는 주소를 붙여 넣으세요.' };
  const KINDS = {
    notices: { tab: '공지사항', add: '새 공지 쓰기', tip: '날짜가 최근인 글이 위에 나옵니다.', fields: [
      ['title', '제목', { req: 1 }], ['date', '날짜', { type: 'date', req: 1 }], ['type', '구분', { opts: ['안내', '모집', '모임', '후기', '협약'] }],
      ['body', '내용', { area: 'tall', req: 1, hint: '한 줄을 비우면 문단이 나뉩니다. 줄 앞에 "- "를 쓰면 목록이 됩니다.' }],
      ['image', '사진', { photo: 1 }], ['imageAlt', '사진 설명', { hint: '사진을 못 보는 분에게 읽어 드리는 설명입니다.' }],
      ['linkUrl', '연결할 주소', url], ['linkLabel', '연결 버튼 글자', { hint: '비우면 "자세히 보기"로 나옵니다.' }]],
      name: x => x.title, sub: x => `${x.date.replaceAll('-', '.')} · ${x.type}` },
    slides: { tab: '첫 화면 배너', add: '배너 추가', tip: '홈페이지 첫 화면에서 넘어가는 큰 사진입니다. 3장에서 5장이 알맞습니다.', move: 1, min: 1, fields: [
      ['title', '큰 글자', { area: '', req: 1, hint: '줄을 바꾸면 화면에서도 줄이 바뀝니다. 두 줄이 가장 보기 좋습니다.' }], ['text', '설명', { area: '' }],
      ['image', '사진', { photo: 1, req: 1, hint: '가로로 긴 사진이 좋습니다.' }], ['imageAlt', '사진 설명', {}],
      ['page', '버튼을 누르면 갈 곳', { pages: 1 }], ['button', '버튼 글자', {}]],
      name: x => x.title.replaceAll('\n', ' '), sub: x => x.text },
    mentors: { tab: '멘토', add: '멘토 추가', tip: '본인의 동의를 받은 뒤 이름과 사진을 올려 주세요.', move: 1, fields: [
      ['name', '이름', { req: 1 }], ['role', '직함', { hint: '예: 멘토' }], ['text', '소개', { area: '', req: 1 }],
      ['image', '사진', { photo: 1, hint: '사진이 없으면 아래에서 고른 과목 그림이 나옵니다.' }], ['subject', '맡은 과목', { opts: cfg.subjects }]],
      name: x => x.name, sub: x => `${x.role} · ${x.subject}` },
    press: { tab: '언론보도', add: '기사 추가', tip: '위에 있는 기사부터 나옵니다.', move: 1, top: 1, fields: [
      ['title', '기사 제목', { req: 1 }], ['paper', '언론사', { req: 1 }], ['date', '날짜', { req: 1, hint: '예: 2027.01' }], ['url', '기사 주소', { ...url, req: 1 }]],
      name: x => x.title, sub: x => `${x.paper} · ${x.date}` },
    info: { tab: '은퇴정보', add: '정보 추가', tip: '카페 글이나 도움 되는 글을 연결합니다.', move: 1, top: 1, fields: [
      ['title', '제목', { req: 1 }], ['type', '분야', { opts: ['건강', '재무', '인간관계', '일자리', '귀촌', '인문학', '취미·생활'] }], ['url', '글 주소', { ...url, req: 1 }]],
      name: x => x.title, sub: x => x.type },
    history: { tab: '걸어온 길', add: '기록 추가', tip: '오래된 일부터 차례로 나옵니다.', move: 1, fields: [
      ['date', '날짜', { req: 1, hint: '예: 2027년 1월 1일' }], ['title', '제목', { req: 1 }], ['text', '설명', { area: '' }]],
      name: x => x.title, sub: x => x.date },
    site: { tab: '기본 정보', single: 1, tip: '비워 둔 칸은 홈페이지에 나오지 않습니다.', fields: [
      ['phone', '대표전화', {}], ['fax', '팩스', {}], ['email', '이메일', { type: 'email' }], ['address', '주소', { req: 1 }], ['chair', '이사장', {}], ['bizNo', '사업자등록번호', {}],
      ['naver', '네이버 카페 주소', { ...url, req: 1 }], ['daangn', '당근 카페 주소', { ...url, req: 1 }],
      ['allowSearch', '네이버·구글 검색에 나오게 하기', { bool: 1, hint: '내용 확인이 모두 끝난 뒤 켜 주세요.' }]] },
  };

  let token = '', data = {}, base = {}, photos = new Map(), tab = 'notices', busy = false, editing = false, touched = false;
  const changed = k => JSON.stringify(data[k]) !== base[k]?.json;
  const dirty = () => Object.keys(base).filter(changed);

  // ── 비밀번호로 잠그기 ──────────────────────────────
  const b64 = u => { let s = ''; for (const c of new Uint8Array(u)) s += String.fromCharCode(c); return btoa(s); };
  const un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const derive = async (pw, salt) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const seal = async (pw, t) => { const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)); return JSON.stringify({ v: 1, salt: b64(salt), iv: b64(iv), ct: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await derive(pw, salt), new TextEncoder().encode(t))) }); };
  const open = async pw => { const o = JSON.parse(localStorage.getItem(KEY)); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(o.iv) }, await derive(pw, un64(o.salt)), un64(o.ct))); };
  const stored = () => { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } };

  // ── GitHub ────────────────────────────────────────
  class Fail extends Error {}
  const gh = async (path, body, method) => {
    let r;
    try { r = await fetch(API + path, { method: method || (body ? 'POST' : 'GET'), cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' }, body: body && JSON.stringify(body) }); } catch (e) { throw new Fail('인터넷 연결을 확인하고 다시 눌러 주세요.'); }
    if (r.ok) return r.json();
    const e = new Fail(r.status === 401 ? '관리자 키가 만료되었거나 바뀌었습니다. 나가기를 누른 뒤 "처음부터 다시 등록"으로 새 키를 넣어 주세요.' : r.status === 403 || r.status === 404 ? '이 키로는 홈페이지를 고칠 수 없습니다. 키를 만들 때 저장소와 권한을 맞게 골랐는지 확인해 주세요.' : `GitHub가 응답하지 않습니다. 잠시 뒤 다시 눌러 주세요. (${r.status})`);
    e.status = r.status; throw e;
  };
  const text = s => new TextDecoder().decode(un64(s.replace(/\s/g, '')));
  const loadAll = async () => {
    const got = await Promise.all(Object.keys(KINDS).map(async k => { const f = await gh(`/contents/content/${k}.json?ref=main`); return [k, f.sha, JSON.parse(text(f.content))]; }));
    data = {}; base = {}; photos = new Map();
    for (const [k, sha, v] of got) { data[k] = v; base[k] = { sha, json: JSON.stringify(v) }; }
  };

  // ── 화면 ──────────────────────────────────────────
  const say = (el, m) => { el.hidden = !m; el.textContent = m || ''; };
  const field = (id, label, o, v) => {
    const top = `<b>${label}${o.req ? '<em>꼭 필요</em>' : ''}</b>`, hint = o.hint ? `<small>${esc(o.hint)}</small>` : '', a = `id="f-${id}" name="${id}"`;
    const list = (os) => `<select ${a}>${os.map(([x, t]) => `<option value="${esc(x)}"${x === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    if (o.photo) return `<div class="f"><b>${label}${o.req ? '<em>꼭 필요</em>' : ''}</b><div class="photo" data-photo="${id}" data-v="${esc(v || '')}"><img alt="지금 사진"><label><input type="file" accept="image/*" id="f-${id}"><span class="btn alt">사진 고르기</span></label>${o.req ? '' : '<button type="button" class="sm del" data-nophoto>사진 빼기</button>'}</div>${hint}</div>`;
    if (o.bool) return `<label class="f">${top}<select ${a}><option value="">아니요</option><option value="1"${v ? ' selected' : ''}>네</option></select>${hint}</label>`;
    if (o.opts) return `<label class="f">${top}${list([...new Set([...o.opts, ...(v ? [v] : [])])].map(x => [x, x]))}${hint}</label>`;
    if (o.pages) return `<label class="f">${top}${list([['', '버튼 없음'], ...cfg.pages, ...data.notices.map(n => [`notice-${n.id}`, `공지: ${n.title}`])])}${hint}</label>`;
    if (o.area !== undefined) return `<label class="f">${top}<textarea ${a} class="${o.area}">${esc(v)}</textarea>${hint}</label>`;
    return `<label class="f">${top}<input ${a} type="${o.type === 'date' ? 'date' : o.type === 'email' ? 'email' : o.type === 'url' ? 'url' : 'text'}" value="${esc(v)}" autocomplete="off">${hint}</label>`;
  };
  const src = v => (photos.has(v) ? photos.get(v).view : `assets/${v}`);

  const refresh = () => {
    const d = dirty();
    pub.classList.remove('done');
    pub.hidden = !d.length || editing;
    if (d.length) { $('#pubmsg').textContent = `아직 홈페이지에 올리지 않은 내용이 있습니다: ${d.map(k => KINDS[k].tab).join(', ')}`; $('#undo').hidden = $('#go').hidden = false; $('#go').disabled = $('#undo').disabled = busy; }
    document.querySelectorAll('.tabs button').forEach(b => { b.classList.toggle('mod', changed(b.dataset.k)); b.setAttribute('aria-pressed', b.dataset.k === tab); });
  };

  const showList = () => {
    editing = touched = false;
    const K = KINDS[tab];
    app.innerHTML = `<h1>무엇을 고칠까요?</h1><div class="tabs">${Object.entries(KINDS).map(([k, x]) => `<button type="button" data-k="${k}">${x.tab}</button>`).join('')}</div><section class="card" id="panel"></section>`;
    app.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => { if (busy) return; const go = () => { tab = b.dataset.k; showList(); }; if (touched) ask('쓰던 내용을 버릴까요?', '아직 저장을 누르지 않은 내용이 사라집니다.', '버리고 이동', go); else go(); }));
    if (K.single) return showForm(0);
    const rows = data[tab].map((x, i) => [x, i]);
    if (tab === 'notices') rows.sort((a, b) => b[0].date.localeCompare(a[0].date) || b[0].id - a[0].id);
    $('#panel').innerHTML = `<div class="lh"><h2>${K.tab}</h2><button type="button" class="btn" id="add">${K.add}</button></div><p class="tip">${K.tip}</p><ul class="rows">${rows.map(([x, i]) => `<li><div><b>${esc(K.name(x))}</b><small>${esc(K.sub(x))}</small></div><span>${K.move ? `<button type="button" class="sm" data-up="${i}" aria-label="위로"${i ? '' : ' disabled'}>▲</button><button type="button" class="sm" data-down="${i}" aria-label="아래로"${i < data[tab].length - 1 ? '' : ' disabled'}>▼</button>` : ''}<button type="button" class="sm" data-edit="${i}">고치기</button><button type="button" class="sm del" data-del="${i}"${data[tab].length <= (K.min || 0) ? ' disabled' : ''}>지우기</button></span></li>`).join('') || '<li>아직 내용이 없습니다.</li>'}</ul>`;
    $('#add').addEventListener('click', () => { if (!busy) showForm(-1); });
    $('#panel').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || busy) return;
      const L = data[tab], swap = (i, j) => { [L[i], L[j]] = [L[j], L[i]]; showList(); };
      if (b.dataset.edit) showForm(+b.dataset.edit);
      else if (b.dataset.up) swap(+b.dataset.up, +b.dataset.up - 1);
      else if (b.dataset.down) swap(+b.dataset.down, +b.dataset.down + 1);
      else if (b.dataset.del) ask(`이 내용을 지울까요?`, `${K.name(L[+b.dataset.del])} — "홈페이지에 올리기"를 눌러야 실제로 지워집니다.`, '지우기', () => { L.splice(+b.dataset.del, 1); showList(); });
    });
    refresh();
  };

  const ask = (title, msg, yes, fn) => {
    dlg.innerHTML = `<h2>${esc(title)}</h2><p>${esc(msg)}</p><div class="act"><button type="button" class="btn red" data-y>${esc(yes)}</button><button type="button" class="btn alt" data-n>그만두기</button></div>`;
    dlg.querySelector('[data-y]').addEventListener('click', () => { dlg.close(); fn(); });
    dlg.querySelector('[data-n]').addEventListener('click', () => dlg.close());
    dlg.showModal();
  };

  const showForm = i => {
    const K = KINDS[tab], isNew = i < 0;
    const x = K.single ? data[tab] : isNew ? { ...(tab === 'notices' ? { date: today(), type: '안내' } : {}) } : data[tab][i];
    editing = !K.single;
    $('#panel').innerHTML = `<h2>${K.single ? K.tab : isNew ? K.add : `${K.tab} 고치기`}</h2><p class="tip">${K.single ? K.tip : '다 쓰셨으면 아래의 저장을 눌러 주세요.'}</p><form novalidate><p class="err" role="alert" hidden></p>${K.fields.map(([id, l, o]) => field(id, l, o, x[id])).join('')}<div class="act"><button class="btn">저장</button>${tab === 'notices' ? '<button type="button" class="btn alt" id="prev">미리보기</button>' : ''}${K.single ? '' : '<button type="button" class="btn alt" id="back">그만두기</button>'}</div></form>`;
    const form = $('#panel form'), err = $('#panel .err');
    const touch = () => { touched = editing = true; refresh(); };
    form.addEventListener('input', touch);
    const draw = box => { const im = box.querySelector('img'), v = box.dataset.v, no = box.querySelector('[data-nophoto]'); im.hidden = !v; if (v) im.src = src(v); if (no) no.hidden = !v; };
    form.querySelectorAll('[data-photo]').forEach(box => {
      draw(box);
      box.querySelector('input').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; say(err, ''); try { box.dataset.v = await shrink(f); draw(box); touch(); } catch (x) { say(err, '이 사진은 열 수 없습니다. JPG나 PNG 사진으로 골라 주세요.'); err.scrollIntoView({ block: 'center' }); } });
      box.querySelector('[data-nophoto]')?.addEventListener('click', () => { box.dataset.v = ''; draw(box); touch(); });
    });
    const read = () => { const o = { ...x }; for (const [id, , op] of K.fields) o[id] = op.photo ? form.querySelector(`[data-photo="${id}"]`).dataset.v : op.bool ? !!form.elements[id].value : form.elements[id].value.replace(/\r/g, '').trim(); return o; };
    form.addEventListener('submit', e => {
      e.preventDefault(); if (busy) return;
      const o = read();
      for (const [id, l, op] of K.fields) {
        const bad = op.req && !o[id] ? `"${l}" 칸을 채워 주세요.` : op.type === 'url' && o[id] && !/^https?:\/\/\S+$/i.test(o[id]) ? `"${l}"는 https:// 로 시작해야 합니다.` : op.type === 'email' && o[id] && !/^\S+@\S+\.\S+$/.test(o[id]) ? '이메일 주소를 다시 확인해 주세요.' : '';
        if (bad) { say(err, bad); err.scrollIntoView({ block: 'center' }); form.querySelector(`#f-${id}`).focus({ preventScroll: true }); return; }
      }
      if (K.single) data[tab] = o;
      else if (isNew) { if (tab === 'notices') data[tab].unshift({ id: String(Math.max(0, ...data[tab].map(n => +n.id)) + 1), ...o }); else if (K.top) data[tab].unshift(o); else data[tab].push(o); } else data[tab][i] = o;
      showList(); scrollTo(0, 0);
    });
    $('#back')?.addEventListener('click', () => { if (touched) ask('쓰던 내용을 버릴까요?', '아직 저장을 누르지 않은 내용이 사라집니다.', '버리기', showList); else showList(); });
    $('#prev')?.addEventListener('click', () => {
      const o = read();
      dlg.innerHTML = '<article class="post"><header><i></i><h2></h2><time></time></header><div></div></article><div class="act"><button type="button" class="btn">닫기</button></div>';
      dlg.querySelector('i').textContent = o.type; dlg.querySelector('h2').textContent = o.title || '(제목 없음)'; dlg.querySelector('time').textContent = o.date.replaceAll('-', '.');
      const d = dlg.querySelector('article div');
      if (o.image) { const im = new Image(); im.src = src(o.image); im.alt = o.imageAlt; d.append(im); }
      for (const b of o.body.split(/\n\s*\n/).filter(Boolean)) { const ls = b.split('\n'), li = ls.every(l => /^\s*- /.test(l)), el = document.createElement(li ? 'ul' : 'p'); ls.forEach((l, k) => { if (li) { const e = document.createElement('li'); e.textContent = l.replace(/^\s*- /, ''); el.append(e); } else { if (k) el.append(document.createElement('br')); el.append(l); } }); d.append(el); }
      if (o.linkUrl) { const s = document.createElement('span'); s.className = 'btn'; s.textContent = o.linkLabel || '자세히 보기'; d.append(s); }
      dlg.querySelector('button').addEventListener('click', () => dlg.close()); dlg.showModal(); dlg.scrollTop = 0;
    });
    refresh();
  };

  // 사진은 크기를 줄여 JPG로 바꾼다. 이때 사진 속 위치 정보도 함께 지워진다.
  const shrink = async file => {
    const bm = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1600 / Math.max(bm.width, bm.height)), c = document.createElement('canvas');
    c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bm, 0, 0, c.width, c.height);
    const view = c.toDataURL('image/jpeg', 0.85), name = `uploads/photo-${Date.now()}.jpg`;
    photos.set(name, { view, b64: view.split(',')[1] });
    return name;
  };

  // ── 홈페이지에 올리기 ──────────────────────────────
  const publish = async () => {
    const ks = dirty(); if (!ks.length || busy) return;
    busy = true; refresh(); $('#pubmsg').textContent = '올리는 중입니다. 창을 닫지 마세요.';
    try {
      const head = (await gh('/git/ref/heads/main')).object.sha, commit = await gh(`/git/commits/${head}`);
      for (const k of ks) { const f = await gh(`/contents/content/${k}.json?ref=${head}`); if (f.sha !== base[k].sha) throw new Fail(`다른 곳에서 ${KINDS[k].tab} 내용을 먼저 고쳤습니다. 쓰던 글을 복사해 두고 "모두 취소"를 눌러 새로 불러와 주세요.`); }
      const files = ks.map(k => [`content/${k}.json`, `${JSON.stringify(data[k], null, 2)}\n`]), used = JSON.stringify(ks.map(k => data[k]));
      const tree = files.map(([path, content]) => ({ path, mode: '100644', type: 'blob', content }));
      for (const [name, p] of photos) if (!p.sent && used.includes(name)) tree.push({ path: `public/assets/${name}`, mode: '100644', type: 'blob', sha: (await gh('/git/blobs', { content: p.b64, encoding: 'base64' })).sha });
      const t = await gh('/git/trees', { base_tree: commit.tree.sha, tree });
      const c = await gh('/git/commits', { message: `관리자 화면에서 수정: ${ks.map(k => KINDS[k].tab).join(', ')}`, tree: t.sha, parents: [head] });
      await gh('/git/refs/heads/main', { sha: c.sha, force: false }, 'PATCH');
      for (const [name, p] of photos) if (used.includes(name)) p.sent = 1;
      // 방금 올린 것을 새 기준으로 삼는다
      for (const k of ks) base[k] = { json: JSON.stringify(data[k]), sha: (await gh(`/contents/content/${k}.json?ref=${c.sha}`)).sha };
      busy = false; if (!editing) showList(); refresh(); wait(c.sha);
    } catch (e) {
      busy = false; refresh(); pub.hidden = false;
      $('#pubmsg').textContent = e.status === 422 || e.status === 409 ? '다른 곳에서 동시에 고치고 있습니다. 잠시 뒤 다시 눌러 주세요.' : e instanceof Fail ? e.message : '올리지 못했습니다. 잠시 뒤 다시 눌러 주세요.';
    }
  };
  let watch = 0;
  const wait = async sha => {
    const me = ++watch, note = (m, done) => { if (me !== watch || dirty().length || editing) return; pub.hidden = false; pub.classList.toggle('done', !!done); $('#undo').hidden = $('#go').hidden = true; $('#pubmsg').textContent = m; };
    note('저장했습니다. 홈페이지를 새로 만드는 중입니다. 보통 1~2분 걸립니다.');
    for (let i = 0; i < 40 && me === watch; i++) {
      await new Promise(r => setTimeout(r, 6000));
      try { if ((await (await fetch(`version.txt?${Date.now()}`, { cache: 'no-store' })).text()).trim() === sha) return note('홈페이지에 반영되었습니다. 예전 화면이 보이면 새로고침을 눌러 주세요.', 1); } catch (e) {}
    }
    note('저장은 되었지만 반영이 늦어지고 있습니다. 10분 뒤에도 그대로면 홈페이지를 만든 분께 알려 주세요.');
  };

  // ── 들어가기 ──────────────────────────────────────
  const enter = async () => { await loadAll(); $('#who').hidden = false; showList(); };
  const login = () => {
    app.innerHTML = '<section class="card narrow"><h1>관리자 들어가기</h1><form><p class="err" role="alert" hidden></p><label class="f"><b>비밀번호</b><input type="password" id="pw" autocomplete="current-password" required></label><div class="act"><button class="btn">들어가기</button></div></form><p style="margin-top:1.6rem"><button type="button" class="sm" id="reset">비밀번호를 잊었어요 · 처음부터 다시 등록</button></p></section>';
    const err = $('.err'), b = $('form button');
    $('#pw').focus();
    $('form').addEventListener('submit', async e => {
      e.preventDefault(); b.disabled = true; b.textContent = '확인하는 중'; say(err, '');
      try { token = await open($('#pw').value); } catch (x) { say(err, '비밀번호가 맞지 않습니다.'); b.disabled = false; b.textContent = '들어가기'; $('#pw').select(); return; }
      try { await enter(); } catch (x) { token = ''; say(err, x instanceof Fail ? x.message : '내용을 불러오지 못했습니다. 잠시 뒤 다시 해 주세요.'); b.disabled = false; b.textContent = '들어가기'; }
    });
    $('#reset').addEventListener('click', () => ask('처음부터 다시 등록할까요?', '이 컴퓨터에 저장된 관리자 키를 지웁니다. 홈페이지 내용은 그대로 남습니다. 새 키가 필요합니다.', '다시 등록', () => { localStorage.removeItem(KEY); setup(); }));
  };
  const setup = () => {
    const make = `https://github.com/settings/personal-access-tokens/new?name=happyretire-admin&description=${encodeURIComponent('행복한은퇴학교 홈페이지 관리자 화면')}&target_name=${cfg.repo.split('/')[0]}&expires_in=365&contents=write`;
    app.innerHTML = `<section class="card narrow"><h1>처음 한 번만 등록합니다</h1><p>이 컴퓨터에서 홈페이지를 고칠 수 있도록 관리자 키를 등록합니다. 홈페이지를 만든 분이 해 주세요.</p><ol class="how"><li><a href="${esc(make)}" target="_blank" rel="noopener">GitHub에서 키 만들기</a>를 엽니다.</li><li>Repository access에서 <b>Only select repositories</b>를 고르고 <b>${esc(cfg.repo.split('/')[1])}</b>만 선택합니다.</li><li>Permissions에 <b>Contents: Read and write</b>가 있는지 봅니다.</li><li>맨 아래 Generate token을 누르고, 나온 키를 복사해 아래에 붙여 넣습니다.</li></ol><form><p class="err" role="alert" hidden></p><label class="f"><b>관리자 키</b><input type="password" id="tk" autocomplete="off" spellcheck="false" required><small>github_pat_ 으로 시작합니다.</small></label><label class="f"><b>앞으로 쓸 비밀번호</b><input type="password" id="p1" autocomplete="new-password" required><small>10자 이상으로, 다른 곳에서 쓰지 않는 비밀번호를 정해 주세요.</small></label><label class="f"><b>비밀번호 한 번 더</b><input type="password" id="p2" autocomplete="new-password" required></label><div class="act"><button class="btn">등록하기</button></div></form><p class="note">키는 비밀번호로 잠겨 이 컴퓨터의 이 브라우저에만 저장됩니다. 여러 사람이 쓰는 컴퓨터에서는 등록하지 마세요.</p></section>`;
    const err = $('.err'), b = $('form button');
    $('form').addEventListener('submit', async e => {
      e.preventDefault();
      const t = $('#tk').value.trim(), p = $('#p1').value, bad = !t.startsWith('github_pat_') ? '관리자 키는 github_pat_ 으로 시작합니다. 다시 복사해 주세요.' : p.length < 10 ? '비밀번호를 10자 이상으로 정해 주세요.' : p !== $('#p2').value ? '두 비밀번호가 서로 다릅니다.' : '';
      if (bad) return say(err, bad);
      say(err, ''); b.disabled = true; b.textContent = '확인하는 중';
      try { token = t; await gh('/git/blobs', { content: 'check', encoding: 'utf-8' }); localStorage.setItem(KEY, await seal(p, t)); await enter(); } catch (x) { token = ''; say(err, x.status === 401 ? '키가 맞지 않습니다. GitHub에서 키 전체를 다시 복사해 주세요.' : x instanceof Fail ? x.message : '이 브라우저에 저장할 수 없습니다. 비공개 창이 아닌지 확인해 주세요.'); b.disabled = false; b.textContent = '등록하기'; }
    });
  };

  $('#go').addEventListener('click', publish);
  $('#undo').addEventListener('click', () => ask('바꾼 내용을 모두 취소할까요?', '아직 올리지 않은 내용이 사라지고, 지금 홈페이지에 있는 내용을 다시 불러옵니다.', '모두 취소', async () => { busy = true; refresh(); try { await loadAll(); busy = false; showList(); } catch (e) { busy = false; refresh(); $('#pubmsg').textContent = e instanceof Fail ? e.message : '다시 불러오지 못했습니다.'; } }));
  const leave = () => { watch++; token = ''; data = {}; base = {}; photos = new Map(); editing = touched = false; pub.hidden = true; $('#who').hidden = true; login(); };
  $('#lock').addEventListener('click', () => { if (busy) return; if (dirty().length || editing) ask('저장하지 않고 나갈까요?', '아직 홈페이지에 올리지 않은 내용이 사라집니다.', '나가기', leave); else leave(); });
  addEventListener('beforeunload', e => { if (busy || editing || dirty().length) e.preventDefault(); });
  if (stored()) login(); else setup();
}
