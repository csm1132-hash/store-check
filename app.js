'use strict';

/* ================= 기준 데이터 ================= */
const ITEMS = window.CHECK_ITEMS || [];
const STORES = window.STORES || [];
const AREAS = [...new Set(ITEMS.map((i) => i.area))];
const AREA_SHORT = { '식품위생': '위생', '보관 · 유통기한': '보관', '시설 · 설비': '시설', '안전': '안전', '고객 서비스': '서비스' };
const RESULTS = ['적합', '부적합', '해당없음'];
const LS_INSP = 'storecheck.inspections.v1';
const LS_NAME = 'storecheck.inspector';

const $app = document.getElementById('app');

/* ================= 아이콘 (선 굵기 하나로 통일) ================= */
const P = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  minus: '<path d="M6 12h12"/>',
  camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.5-2h5.6l1.5 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5L20 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>',
  download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
};
const icon = (n, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const RESULT_ICON = { '적합': 'check', '부적합': 'x', '해당없음': 'minus' };

/* ================= 유틸 ================= */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const dotDate = (s) => s.replace(/-/g, '.');
const shortName = (name) => name.replace(/^누리담\s*/, '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function fmtScore(p) {
  if (p == null) return '—';
  const r = Math.round(p * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ================= 저장: 점검 기록은 localStorage, 사진은 IndexedDB ================= */
let inspections = loadInspections();
function loadInspections() {
  try { return JSON.parse(localStorage.getItem(LS_INSP)) || []; } catch { return []; }
}
function persist() {
  try {
    localStorage.setItem(LS_INSP, JSON.stringify(inspections));
    return true;
  } catch {
    toast('휴대폰 저장 공간이 부족합니다. 내보낸 기록을 지워 주세요.');
    return false;
  }
}
const getInspector = () => localStorage.getItem(LS_NAME) || '';
const findInsp = (id) => inspections.find((x) => x.id === id);

const dbReady = new Promise((resolve, reject) => {
  const req = indexedDB.open('storecheck', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('photos', { keyPath: 'id' });
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
async function idb(mode, fn) {
  const db = await dbReady;
  return new Promise((resolve, reject) => {
    const tx = db.transaction('photos', mode);
    const req = fn(tx.objectStore('photos'));
    let out;
    if (req) req.onsuccess = () => { out = req.result; };
    tx.oncomplete = () => resolve(out);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
const putPhoto = (rec) => idb('readwrite', (s) => s.put(rec));
const getPhoto = (id) => idb('readonly', (s) => s.get(id));
const delPhoto = (id) => idb('readwrite', (s) => s.delete(id));

const photoUrls = new Map();
async function photoUrl(id) {
  if (photoUrls.has(id)) return photoUrls.get(id);
  const rec = await getPhoto(id);
  if (!rec) return '';
  const url = URL.createObjectURL(rec.blob);
  photoUrls.set(id, url);
  return url;
}
function hydrateThumbs(root) {
  root.querySelectorAll('img[data-photo]').forEach(async (img) => {
    const url = await photoUrl(img.dataset.photo);
    if (url) img.src = url;
  });
}

let persistAsked = false;
function askPersistentStorage() {
  if (persistAsked || !navigator.storage?.persist) return;
  persistAsked = true;
  navigator.storage.persist().catch(() => {});
}

/* 사진을 긴 변 1600px JPEG로 줄여 저장 공간을 아낀다 */
async function compress(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const max = 1600;
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * s), h = Math.round(img.naturalHeight * s);
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(img, 0, 0, w, h);
    const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.82));
    return blob || file;
  } catch {
    return file;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/* ================= 점수 ================= */
function summarize(insp) {
  const s = { earned: 0, possible: 0, naPts: 0, pass: 0, fail: 0, na: 0, answered: 0, fails: [], critical: [], photoMissing: [], unanswered: [] };
  for (const it of ITEMS) {
    const a = insp.answers[it.code];
    if (!a) { s.unanswered.push(it); continue; }
    s.answered++;
    if (a.result === '해당없음') { s.na++; s.naPts += it.points; continue; }
    s.possible += it.points;
    if (a.result === '적합') { s.pass++; s.earned += it.points; continue; }
    s.fail++;
    s.fails.push(it);
    if (it.critical) s.critical.push(it);
    if (it.photo && !(a.photos || []).length) s.photoMissing.push(it);
  }
  s.pct = s.possible ? (s.earned / s.possible) * 100 : null;
  return s;
}
const areaIndexOf = (code) => AREAS.indexOf(ITEMS.find((i) => i.code === code).area);

/* ================= 화면 이동 ================= */
const go = (hash) => { location.hash = hash; };
function route() {
  const parts = (location.hash.slice(1) || '/').split('/').filter(Boolean).map(decodeURIComponent);
  window.scrollTo(0, 0);
  if (parts[0] === 'new') return viewPick();
  if (parts[0] === 'i' && findInsp(parts[1])) return viewInspect(parts[1], Number(parts[2]) || 0, parts[3]);
  if (parts[0] === 'r' && findInsp(parts[1])) return viewReview(parts[1]);
  return viewHome();
}
window.addEventListener('hashchange', route);

const topBar = (inner, back) => `
  <header class="bar"><div class="bar-in ${back ? 'has-back' : ''}">
    ${back ? `<a class="icon-btn" href="${back}" aria-label="뒤로">${icon('back')}</a>` : ''}
    ${inner}
  </div></header>`;

/* ================= 홈 ================= */
let editingName = false;
let nameError = '';

function viewHome() {
  const name = getInspector();
  const drafts = inspections.filter((x) => !x.completedAt).sort((a, b) => b.updatedAt - a.updatedAt);
  const done = inspections.filter((x) => x.completedAt).sort((a, b) => b.completedAt - a.completedAt);
  const unexported = done.filter((x) => !x.exportedAt);
  const exported = done.filter((x) => x.exportedAt);
  const showSetup = !name || editingName;

  $app.innerHTML = `
    ${topBar(`<h1 class="bar-title">매장 점검</h1>
      ${name && !editingName ? `<button type="button" class="who" data-act="rename" aria-label="점검자 바꾸기, 지금 ${esc(name)}">점검자 <b>${esc(name)}</b></button>` : ''}`)}
    <main class="page">
      ${showSetup ? `
        <form class="setup" data-form="name">
          <label for="name">점검자 이름</label>
          <div class="setup-row">
            <input id="name" class="field" name="name" autocomplete="name" enterkeyhint="done" value="${esc(name)}" placeholder="예: 한도윤" required>
            <button class="btn primary" type="submit">저장</button>
          </div>
          ${nameError ? `<p class="error" role="alert">${esc(nameError)}</p>` : '<p class="hint">이 휴대폰에 기억해 두고 점검마다 기록합니다.</p>'}
        </form>` : ''}

      <button type="button" class="btn primary big" data-act="new">새 점검 시작</button>

      <section class="section">
        <div class="section-head"><h2>진행 중<span class="count">${drafts.length || ''}</span></h2></div>
        ${drafts.length ? `<ul class="list">${drafts.map(draftRow).join('')}</ul>`
          : '<p class="empty">진행 중인 점검이 없습니다. 점검 도중에 화면을 닫아도 여기에서 이어서 할 수 있습니다.</p>'}
      </section>

      <section class="section">
        <div class="section-head"><h2>완료한 점검<span class="count">${done.length || ''}</span></h2></div>
        ${done.length ? exportBox(unexported, exported, done) : ''}
        ${done.length ? `<ul class="list">${done.map(doneRow).join('')}</ul>`
          : '<p class="empty">완료한 점검이 없습니다. 점검을 마치면 여기에 쌓이고, 사무실 엑셀에 붙일 CSV로 내보낼 수 있습니다.</p>'}
      </section>

      <p class="note">기록과 사진은 이 휴대폰의 브라우저 안에만 저장됩니다. 사무실로 넘길 때는 내보내기를 쓰세요.</p>
    </main>`;
}

function draftRow(x) {
  const s = summarize(x);
  return `<li class="row-actions">
    <a class="row-link" href="#/i/${encodeURIComponent(x.id)}/${x.lastArea || 0}">
      <div class="row-main">
        <div class="row-title">${esc(shortName(x.storeName))}</div>
        <div class="row-sub">${esc(x.storeCode)} · ${dotDate(x.date)} · ${esc(x.inspector)}</div>
      </div>
      <div class="row-end"><b>${s.answered}/${ITEMS.length}</b><span>이어서 하기</span></div>
    </a>
    <button type="button" class="row-del" data-act="delete" data-id="${esc(x.id)}" aria-label="${esc(shortName(x.storeName))} 점검 지우기">${icon('trash')}</button>
  </li>`;
}

function doneRow(x) {
  const s = summarize(x);
  return `<li><a class="row-link" href="#/r/${encodeURIComponent(x.id)}">
    <div class="row-main">
      <div class="row-title">${esc(shortName(x.storeName))}
        ${s.critical.length ? `<span class="tag tag-crit solid">중대 ${s.critical.length}</span>` : ''}
        ${x.exportedAt ? '<span class="tag tag-done">내보냄</span>' : ''}</div>
      <div class="row-sub">${dotDate(x.date)} · ${esc(x.inspector)} · 부적합 ${s.fail}</div>
    </div>
    <div class="row-end"><b>${fmtScore(s.pct)}<small>${s.pct == null ? '' : '점'}</small></b></div>
  </a></li>`;
}

function exportBox(unexported, exported, done) {
  return `<div class="export">
    ${unexported.length
      ? `<p>아직 내보내지 않은 점검 <b>${unexported.length}건</b>이 있습니다.</p>
         <div class="export-btns">
           <button type="button" class="btn" data-act="export-csv" data-scope="new">${icon('download')}엑셀용 CSV 내려받기</button>
           <button type="button" class="btn" data-act="export-zip" data-scope="new">${icon('download')}CSV와 사진을 ZIP으로 내려받기</button>
         </div>`
      : '<p>완료한 점검을 모두 내보냈습니다.</p>'}
    <div class="export-more">
      <button type="button" class="btn quiet" data-act="export-zip" data-scope="all">전체 ${done.length}건 다시 내보내기</button>
      ${exported.length ? `<button type="button" class="btn quiet danger" data-act="purge">내보낸 ${exported.length}건 지우기</button>` : ''}
    </div>
  </div>`;
}

/* ================= 매장 고르기 ================= */
let pickQuery = '';

function viewPick() {
  $app.innerHTML = `
    ${topBar('<h1 class="bar-title">매장 고르기</h1>', '#/')}
    <main class="page">
      <div class="search-wrap">
        <div class="search">
          ${icon('search')}
          <label class="sr-only" for="q">매장 찾기</label>
          <input id="q" class="field" type="search" placeholder="매장명, 매장코드, 권역" value="${esc(pickQuery)}" autocomplete="off" enterkeyhint="search">
        </div>
      </div>
      <div id="store-results"></div>
    </main>`;
  renderStores();
  const q = document.getElementById('q');
  q.addEventListener('input', () => { pickQuery = q.value; renderStores(); });
}

function renderStores() {
  const name = getInspector();
  const terms = pickQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s) => {
    const hay = `${s.name} ${s.code} ${s.region} ${s.sv} ${s.type}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  };
  const list = STORES.filter(hit);
  const mine = list.filter((s) => s.sv === name);
  const rest = mine.length ? list.filter((s) => s.sv !== name) : list;
  const row = (s) => {
    const draft = inspections.find((x) => x.storeCode === s.code && !x.completedAt);
    return `<li><button type="button" class="row-link" data-act="pick" data-code="${esc(s.code)}">
      <div class="row-main">
        <div class="row-title">${esc(shortName(s.name))}</div>
        <div class="row-sub">${esc(s.code)} · ${esc(s.region)} · ${esc(s.type)} · SV ${esc(s.sv)}</div>
      </div>
      ${draft ? '<span class="tag">진행 중</span>' : icon('chev')}
    </button></li>`;
  };
  const box = document.getElementById('store-results');
  if (!list.length) {
    box.innerHTML = `<p class="empty">“${esc(pickQuery)}”에 맞는 매장이 없습니다. 매장명 일부나 매장코드 숫자(예: 1003)로 찾아 보세요.</p>`;
    return;
  }
  box.innerHTML = `
    ${mine.length ? `<h2 class="group-label">내 담당 매장 ${mine.length}</h2><ul class="list">${mine.map(row).join('')}</ul>` : ''}
    ${rest.length ? `<h2 class="group-label">${mine.length ? '다른 매장' : '전체 매장'} ${rest.length}</h2><ul class="list">${rest.map(row).join('')}</ul>` : ''}`;
}

function startInspection(code) {
  const store = STORES.find((s) => s.code === code);
  if (!store) return;
  const existing = inspections.find((x) => x.storeCode === code && !x.completedAt);
  if (existing) {
    toast('진행 중이던 점검을 이어서 엽니다.');
    location.replace(`#/i/${encodeURIComponent(existing.id)}/${existing.lastArea || 0}`);
    return;
  }
  const date = today();
  const base = `IN-${date.replace(/-/g, '')}-${code.replace(/^\D+-?/, '')}`;
  let id = base, n = 2;
  while (findInsp(id)) id = `${base}-${n++}`;
  inspections.push({
    id, date, storeCode: store.code, storeName: store.name, region: store.region,
    inspector: getInspector(), answers: {}, lastArea: 0,
    createdAt: Date.now(), updatedAt: Date.now(), completedAt: null, exportedAt: null,
  });
  persist();
  askPersistentStorage();
  pickQuery = '';
  location.replace(`#/i/${encodeURIComponent(id)}/0`);
}

/* ================= 점검 ================= */
let cur = null; // { id, area }

function viewInspect(id, area, focusCode) {
  const insp = findInsp(id);
  if (insp.completedAt) { location.replace(`#/r/${encodeURIComponent(id)}`); return; }
  area = Math.min(Math.max(area, 0), AREAS.length - 1);
  cur = { id, area };
  if (insp.lastArea !== area) { insp.lastArea = area; persist(); }
  const areaName = AREAS[area];
  const items = ITEMS.filter((i) => i.area === areaName);

  $app.innerHTML = `
    ${topBar(`<h1 class="bar-title"><span class="name">${esc(shortName(insp.storeName))}</span><small>${esc(insp.storeCode)} · ${dotDate(insp.date)} · ${esc(insp.inspector)}</small></h1>
      <div class="bar-score" id="bar-score"></div>`, '#/')}
    <nav class="tabs" aria-label="점검 영역"><div class="tabs-in" id="tabs"></div></nav>
    <main class="page with-bottom">
      <h2 class="area-head">${esc(areaName)}</h2>
      <p class="area-sub" id="area-sub"></p>
      <ul class="items" id="items">${items.map((it) => itemRow(insp, it)).join('')}</ul>
      <div id="fill-rest"></div>
    </main>
    <div class="bottom"><div class="bottom-in" id="bottom"></div></div>`;
  hydrateThumbs($app);
  refreshChrome();
  document.querySelector('.tab[aria-current="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });

  if (focusCode) {
    const el = document.getElementById(`item-${focusCode}`);
    if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); });
  }
}

function itemRow(insp, it) {
  const a = insp.answers[it.code];
  const r = a?.result;
  return `<li class="item" id="item-${it.code}">
    <div class="item-meta">
      <span class="code">${it.code}</span><span class="pts">${it.points}점</span>
      ${it.critical ? '<span class="tag tag-crit">중대</span>' : ''}
      ${it.photo ? '<span class="tag">사진필수</span>' : ''}
    </div>
    <h3 class="item-title" id="t-${it.code}">${esc(it.title)}</h3>
    <p class="item-method">${esc(it.method)}</p>
    <div class="seg" role="radiogroup" aria-labelledby="t-${it.code}">
      ${RESULTS.map((x) => `<button type="button" role="radio" class="seg-btn" aria-checked="${r === x}" data-act="answer" data-code="${it.code}" data-result="${x}">${icon(RESULT_ICON[x])}${x}</button>`).join('')}
    </div>
    ${r === '부적합' ? failPanel(it, a) : ''}
  </li>`;
}

function failPanel(it, a) {
  const photos = a.photos || [];
  return `<div class="fail-panel">
    <label class="lbl" for="memo-${it.code}">메모</label>
    <textarea class="memo" id="memo-${it.code}" data-memo="${it.code}" rows="2" placeholder="무엇이 어떻게 문제인지 적어 주세요">${esc(a.memo || '')}</textarea>
    <div class="lbl-row"><span class="lbl">사진 ${photos.length}장</span>${it.photo ? '<span class="req">사진필수</span>' : ''}</div>
    <div class="photos">
      ${photos.map((pid, i) => `<div class="thumb">
        <button type="button" class="thumb-open" data-act="view-photo" data-photo="${pid}" aria-label="사진 ${i + 1} 크게 보기"><img data-photo="${pid}" alt=""></button>
        <button type="button" class="thumb-del" data-act="del-photo" data-code="${it.code}" data-photo="${pid}" aria-label="사진 ${i + 1} 지우기">${icon('x')}</button>
      </div>`).join('')}
      <button type="button" class="photo-add" data-act="camera" data-code="${it.code}">${icon('camera')}사진 찍기</button>
      <button type="button" class="photo-add" data-act="album" data-code="${it.code}">${icon('image')}앨범</button>
    </div>
    ${it.photo && !photos.length ? `<p class="warn" role="alert">${icon('alert')}사진필수 항목입니다. 사진을 붙여야 점검을 마칠 수 있습니다.</p>` : ''}
  </div>`;
}

function refreshItem(code) {
  const insp = findInsp(cur.id);
  const it = ITEMS.find((i) => i.code === code);
  const el = document.getElementById(`item-${code}`);
  if (!el) return;
  const tmp = document.createElement('template');
  tmp.innerHTML = itemRow(insp, it).trim();
  const fresh = tmp.content.firstElementChild;
  el.replaceWith(fresh);
  hydrateThumbs(fresh);
  refreshChrome();
}

function refreshChrome() {
  const insp = findInsp(cur.id);
  const s = summarize(insp);
  const areaName = AREAS[cur.area];
  const areaItems = ITEMS.filter((i) => i.area === areaName);
  const left = areaItems.filter((i) => !insp.answers[i.code]);

  document.getElementById('bar-score').innerHTML = `<b>${fmtScore(s.pct)}${s.pct == null ? '' : '점'}</b><span>현재 점수</span>`;

  document.getElementById('tabs').innerHTML = AREAS.map((ar, i) => {
    const its = ITEMS.filter((x) => x.area === ar);
    const done = its.filter((x) => insp.answers[x.code]).length;
    const fails = its.filter((x) => insp.answers[x.code]?.result === '부적합').length;
    return `<a class="tab" href="#/i/${encodeURIComponent(insp.id)}/${i}" aria-current="${i === cur.area}" aria-label="${esc(ar)}, ${its.length}개 중 ${done}개 완료${fails ? `, 부적합 ${fails}` : ''}" style="text-decoration:none">
      <span class="tab-name">${AREA_SHORT[ar] || esc(ar)}</span>
      <span class="tab-count"><span class="${done === its.length ? 'done' : ''}">${done}/${its.length}</span>${fails ? `<span class="fails">${icon('x', 'icon-xs')}${fails}</span>` : ''}</span>
    </a>`;
  }).join('');

  document.getElementById('area-sub').textContent =
    `${areaItems.length}개 항목 · 배점 ${areaItems.reduce((t, i) => t + i.points, 0)}점${left.length ? ` · ${left.length}개 남음` : ' · 모두 답함'}`;

  document.getElementById('fill-rest').innerHTML = left.length
    ? `<button type="button" class="btn block fill-rest" data-act="fill-rest">남은 ${left.length}개 모두 적합으로</button>` : '';

  const last = cur.area === AREAS.length - 1;
  document.getElementById('bottom').innerHTML = `
    <div class="bottom-progress"><b>${s.answered}/${ITEMS.length}</b> 답함${s.fail ? `<br>부적합 ${s.fail}${s.critical.length ? ` · <span class="crit-ink">중대 ${s.critical.length}</span>` : ''}` : ''}</div>
    ${last ? '' : `<a class="btn" href="#/r/${encodeURIComponent(insp.id)}" style="text-decoration:none">검토</a>`}
    <a class="btn primary" style="text-decoration:none" href="${last ? `#/r/${encodeURIComponent(insp.id)}` : `#/i/${encodeURIComponent(insp.id)}/${cur.area + 1}`}">
      ${last ? '검토하고 마치기' : `다음: ${AREA_SHORT[AREAS[cur.area + 1]]}`}${icon('chev')}</a>`;
}

function touch(insp) { insp.updatedAt = Date.now(); persist(); }

async function setAnswer(code, result) {
  const insp = findInsp(cur.id);
  const prev = insp.answers[code];
  if (prev?.result === result) return;
  if (prev?.result === '부적합' && ((prev.photos || []).length || (prev.memo || '').trim())) {
    const n = (prev.photos || []).length;
    const ok = confirm(`부적합에 적어 둔 메모${n ? `와 사진 ${n}장` : ''}을 지우고 ‘${result}’(으)로 바꿀까요?`);
    if (!ok) return;
    for (const pid of prev.photos || []) delPhoto(pid).catch(() => {});
  }
  insp.answers[code] = result === '부적합' ? { result, memo: '', photos: [] } : { result };
  touch(insp);
  refreshItem(code);
  if (result === '부적합') {
    const memo = document.getElementById(`memo-${code}`);
    memo?.closest('.item')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function fillRest() {
  const insp = findInsp(cur.id);
  const areaItems = ITEMS.filter((i) => i.area === AREAS[cur.area]);
  let n = 0;
  for (const it of areaItems) if (!insp.answers[it.code]) { insp.answers[it.code] = { result: '적합' }; n++; }
  touch(insp);
  areaItems.forEach((it) => refreshItem(it.code));
  toast(`${n}개 항목을 적합으로 표시했습니다.`);
}

let memoTimer;
function onMemoInput(code, value) {
  const insp = findInsp(cur.id);
  const a = insp.answers[code];
  if (!a) return;
  a.memo = value;
  clearTimeout(memoTimer);
  memoTimer = setTimeout(() => touch(insp), 300);
}

let pendingPhotoCode = null;
async function addPhotos(files) {
  const code = pendingPhotoCode;
  pendingPhotoCode = null;
  if (!code || !files.length || !cur) return;
  const insp = findInsp(cur.id);
  const a = insp.answers[code];
  if (!a || a.result !== '부적합') return;
  document.querySelectorAll(`#item-${code} .photo-add`).forEach((b) => { b.classList.add('busy'); b.disabled = true; });
  let saved = 0;
  for (const f of files) {
    try {
      const blob = await compress(f);
      const id = uid();
      await putPhoto({ id, blob, inspectionId: insp.id, itemCode: code, createdAt: Date.now() });
      a.photos = [...(a.photos || []), id];
      saved++;
    } catch {
      toast('사진을 저장하지 못했습니다. 저장 공간을 확인해 주세요.');
    }
  }
  touch(insp);
  refreshItem(code);
  if (saved) toast(`사진 ${saved}장을 붙였습니다.`);
}

async function removePhoto(code, pid) {
  const insp = findInsp(cur.id);
  const a = insp.answers[code];
  if (!a) return;
  if (!confirm('이 사진을 지울까요?')) return;
  a.photos = (a.photos || []).filter((x) => x !== pid);
  touch(insp);
  delPhoto(pid).catch(() => {});
  const url = photoUrls.get(pid);
  if (url) { URL.revokeObjectURL(url); photoUrls.delete(pid); }
  refreshItem(code);
}

async function openViewer(pid) {
  const dlg = document.getElementById('viewer');
  let img = dlg.querySelector('img');
  if (!img) { img = document.createElement('img'); img.alt = '부적합 사진'; dlg.prepend(img); }
  img.src = await photoUrl(pid);
  dlg.showModal();
}

/* ================= 검토 · 결과 ================= */
let justCompleted = null;

function viewReview(id) {
  const insp = findInsp(id);
  cur = null;
  const s = summarize(insp);
  const done = !!insp.completedAt;
  const blocking = s.unanswered.length + s.photoMissing.length;
  const enc = encodeURIComponent(insp.id);
  const link = (it) => `#/i/${enc}/${areaIndexOf(it.code)}/${it.code}`;

  const unansweredByArea = AREAS.map((ar, i) => ({ ar, i, its: s.unanswered.filter((it) => it.area === ar) })).filter((g) => g.its.length);
  const todo = !done && blocking ? `<section class="section todo" aria-labelledby="todo-h">
      <h2 id="todo-h">마치기 전에 할 일</h2>
      <p>아래를 채워야 점검 완료로 저장할 수 있습니다.</p>
      <ul>
        ${s.photoMissing.map((it) => `<li><a href="${link(it)}">${esc(it.title)}<span>사진 없음</span></a></li>`).join('')}
        ${unansweredByArea.map((g) => `<li><a href="${link(g.its[0])}">${esc(g.ar)}<span>${g.its.length}개 답하지 않음</span></a></li>`).join('')}
      </ul>
    </section>` : '';

  const seal = done ? `<svg class="seal ${justCompleted === id ? 'stamp' : ''}" viewBox="0 0 200 200" role="img" aria-label="점검 완료 ${dotDate(insp.date)} ${esc(insp.inspector)}">
      <defs><path id="seal-arc" d="M 30,100 a 70,70 0 1,1 140,0"/></defs>
      <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" stroke-width="6"/>
      <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text fill="currentColor" font-size="15" font-weight="700" letter-spacing="2"><textPath href="#seal-arc" startOffset="50%" text-anchor="middle">누리담 매장 점검</textPath></text>
      <text x="100" y="114" fill="currentColor" font-size="34" font-weight="800" text-anchor="middle">점검완료</text>
      <line x1="44" y1="128" x2="156" y2="128" stroke="currentColor" stroke-width="1.5"/>
      <text x="100" y="152" fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">${dotDate(insp.date)}</text>
      <text x="100" y="174" fill="currentColor" font-size="16" font-weight="700" text-anchor="middle">${esc(insp.inspector)}</text>
    </svg>` : '';
  justCompleted = null;

  $app.innerHTML = `
    ${topBar(`<h1 class="bar-title"><span class="name">${done ? '점검 결과' : '검토하고 마치기'}</span><small>${esc(shortName(insp.storeName))} · ${esc(insp.storeCode)} · ${dotDate(insp.date)}</small></h1>`,
      done ? '#/' : `#/i/${enc}/${insp.lastArea || 0}`)}
    <main class="page">
      <section class="section">
        <div class="score-block">
          <div class="score-main">
            <div class="score-num">${fmtScore(s.pct)}${s.pct == null ? '' : '<small>점</small>'}</div>
            <p class="score-detail">${s.possible ? `${s.possible}점 중 ${s.earned}점` : '채점할 항목이 아직 없습니다'}${s.na ? ` · 해당없음 ${s.na}개(${s.naPts}점) 제외` : ''}</p>
          </div>
          ${seal}
        </div>
        <div class="tally" aria-label="결과 집계">
          <div><b>${s.pass}</b>적합</div>
          <div class="t-fail"><b>${s.fail}</b>부적합</div>
          <div><b>${s.na}</b>해당없음</div>
        </div>
        ${s.critical.length ? `<div class="crit" role="alert">
            <h2>${icon('alert')}중대 항목 부적합 ${s.critical.length}건</h2>
            <ul>${s.critical.map((it) => `<li><span>${it.code}</span>${esc(it.title)}</li>`).join('')}</ul>
          </div>`
          : (s.answered ? `<div class="crit-none">${icon('check')}중대 항목 부적합 없음</div>` : '')}
      </section>
      ${todo}

      ${s.fails.length ? `<section class="section">
        <div class="section-head"><h2>부적합 항목<span class="count">${s.fails.length}</span></h2></div>
        <ul class="list fail-list">${s.fails.map((it) => {
          const a = insp.answers[it.code];
          const inner = `<div class="row-main">
              <div class="row-title">${esc(it.title)}${it.critical ? '<span class="tag tag-crit">중대</span>' : ''}</div>
              <div class="row-sub">${esc(it.area)} · ${it.points}점 · 사진 ${(a.photos || []).length}장</div>
              ${a.memo ? `<p class="fail-memo">${esc(a.memo)}</p>` : ''}
            </div>`;
          return `<li>${done ? `<div class="row-link">${inner}</div>` : `<a class="row-link" href="${link(it)}">${inner}${icon('chev')}</a>`}</li>`;
        }).join('')}</ul>
      </section>` : ''}

      <div class="actions">
        ${done
          ? `<a class="btn primary big" href="#/" style="text-decoration:none">처음 화면으로</a>
             <button type="button" class="btn block" data-act="reopen" data-id="${esc(insp.id)}">고칠 게 있어요 · 다시 열기</button>`
          : `<button type="button" class="btn primary big" data-act="complete" data-id="${esc(insp.id)}" ${blocking ? 'aria-disabled="true"' : ''}>점검 완료로 저장</button>
             ${blocking ? `<p class="hint" style="text-align:center">${s.photoMissing.length ? `사진 없는 사진필수 항목 ${s.photoMissing.length}개` : ''}${s.photoMissing.length && s.unanswered.length ? ', ' : ''}${s.unanswered.length ? `답하지 않은 항목 ${s.unanswered.length}개` : ''}를 채우면 저장할 수 있습니다.</p>` : ''}`}
      </div>
    </main>`;
}

function complete(id) {
  const insp = findInsp(id);
  const s = summarize(insp);
  if (s.unanswered.length || s.photoMissing.length) {
    toast(s.photoMissing.length ? '사진필수 항목에 사진이 없어 저장할 수 없습니다.' : '답하지 않은 항목이 있어 저장할 수 없습니다.');
    document.querySelector('.todo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  insp.completedAt = Date.now();
  insp.exportedAt = null;
  touch(insp);
  justCompleted = id;
  viewReview(id);
  toast('점검을 저장했습니다.');
}

function reopen(id) {
  const insp = findInsp(id);
  insp.completedAt = null;
  insp.exportedAt = null;
  touch(insp);
  go(`#/i/${encodeURIComponent(id)}/0`);
}

async function deleteInspection(id) {
  const insp = findInsp(id);
  if (!insp) return;
  if (!confirm(`${shortName(insp.storeName)} 점검(${dotDate(insp.date)})을 지울까요? 사진도 함께 지워지고 되돌릴 수 없습니다.`)) return;
  await dropInspections([insp]);
  viewHome();
  toast('점검을 지웠습니다.');
}

async function dropInspections(list) {
  for (const insp of list) {
    for (const a of Object.values(insp.answers)) for (const pid of a.photos || []) await delPhoto(pid).catch(() => {});
  }
  const ids = new Set(list.map((x) => x.id));
  inspections = inspections.filter((x) => !ids.has(x.id));
  persist();
}

/* ================= 내보내기 ================= */
const CSV_HEAD = ['점검ID', '점검일', '매장코드', '매장명', '권역', '점검자', '항목코드', '영역', '점검항목', '배점', '결과', '메모', '사진수'];
const cell = (v) => { v = String(v ?? ''); return /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };

function buildCsv(list) {
  const lines = [CSV_HEAD.join(',')];
  for (const insp of list) {
    for (const it of ITEMS) {
      const a = insp.answers[it.code] || {};
      lines.push([insp.id, insp.date, insp.storeCode, insp.storeName, insp.region, insp.inspector,
        it.code, it.area, it.title, it.points, a.result || '', (a.memo || '').replace(/\r?\n/g, ' '), (a.photos || []).length].map(cell).join(','));
    }
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

function buildSummaryCsv(list) {
  const head = ['점검ID', '점검일', '매장코드', '매장명', '점검자', '점수', '획득점수', '대상배점', '적합', '부적합', '해당없음', '중대부적합수', '중대부적합항목'];
  const lines = [head.join(',')];
  for (const insp of list) {
    const s = summarize(insp);
    lines.push([insp.id, insp.date, insp.storeCode, insp.storeName, insp.inspector, fmtScore(s.pct), s.earned, s.possible,
      s.pass, s.fail, s.na, s.critical.length, s.critical.map((i) => `${i.code} ${i.title}`).join(' / ')].map(cell).join(','));
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xffffffff; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }

/* 압축 없이 묶는 ZIP (사진은 이미 JPEG라 압축 이득이 거의 없다) */
function makeZip(files) {
  const enc = new TextEncoder();
  const d = new Date();
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const parts = [], central = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const crc = crc32(f.data), size = f.data.length;
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
    h.setUint16(10, time, true); h.setUint16(12, date, true);
    h.setUint32(14, crc, true); h.setUint32(18, size, true); h.setUint32(22, size, true);
    h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, f.data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint16(12, time, true); c.setUint16(14, date, true);
    c.setUint32(16, crc, true); c.setUint32(20, size, true); c.setUint32(24, size, true);
    c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
    central.push(new Uint8Array(c.buffer), name);
    offset += 30 + name.length + size;
  }
  const cdSize = central.reduce((t, a) => t + a.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, cdSize, true); e.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

const stamp = () => { const d = new Date(); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`; };

function exportList(scope) {
  const done = inspections.filter((x) => x.completedAt);
  return scope === 'all' ? done : done.filter((x) => !x.exportedAt);
}

function markExported(list) {
  const now = Date.now();
  list.forEach((x) => { x.exportedAt = now; });
  persist();
}

function exportCsv(scope) {
  const list = exportList(scope);
  if (!list.length) return toast('내보낼 점검이 없습니다.');
  download(new Blob([buildCsv(list)], { type: 'text/csv;charset=utf-8' }), `점검이력_${stamp()}.csv`);
  markExported(list);
  viewHome();
  toast(`${list.length}건을 CSV로 내보냈습니다.`);
}

async function exportZip(scope) {
  const list = exportList(scope);
  if (!list.length) return toast('내보낼 점검이 없습니다.');
  toast('ZIP 파일을 만드는 중입니다…');
  const enc = new TextEncoder();
  const files = [
    { name: '점검이력.csv', data: enc.encode(buildCsv(list)) },
    { name: '점검요약.csv', data: enc.encode(buildSummaryCsv(list)) },
  ];
  let missing = 0;
  for (const insp of list) {
    for (const it of ITEMS) {
      const photos = insp.answers[it.code]?.photos || [];
      for (let i = 0; i < photos.length; i++) {
        const rec = await getPhoto(photos[i]).catch(() => null);
        if (!rec) { missing++; continue; }
        files.push({ name: `사진/${insp.id}_${it.code}_${i + 1}.jpg`, data: new Uint8Array(await rec.blob.arrayBuffer()) });
      }
    }
  }
  download(makeZip(files), `점검내보내기_${stamp()}.zip`);
  markExported(list);
  viewHome();
  toast(missing ? `${list.length}건을 내보냈습니다. 찾을 수 없는 사진 ${missing}장은 빠졌습니다.` : `${list.length}건을 사진과 함께 내보냈습니다.`);
}

async function purgeExported() {
  const list = inspections.filter((x) => x.completedAt && x.exportedAt);
  if (!list.length) return;
  if (!confirm(`내보낸 점검 ${list.length}건과 사진을 이 휴대폰에서 지울까요? 내보낸 파일은 그대로 남습니다.`)) return;
  await dropInspections(list);
  viewHome();
  toast(`${list.length}건을 지웠습니다.`);
}

/* ================= 이벤트 ================= */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const { act } = el.dataset;
  switch (act) {
    case 'rename': editingName = true; nameError = ''; viewHome(); document.getElementById('name')?.focus(); break;
    case 'new':
      if (!getInspector()) { nameError = '점검자 이름을 먼저 적어 주세요.'; viewHome(); document.getElementById('name')?.focus(); break; }
      go('#/new'); break;
    case 'pick': startInspection(el.dataset.code); break;
    case 'answer': setAnswer(el.dataset.code, el.dataset.result); break;
    case 'fill-rest': fillRest(); break;
    case 'camera': pendingPhotoCode = el.dataset.code; document.getElementById('file-camera').click(); break;
    case 'album': pendingPhotoCode = el.dataset.code; document.getElementById('file-album').click(); break;
    case 'del-photo': removePhoto(el.dataset.code, el.dataset.photo); break;
    case 'view-photo': openViewer(el.dataset.photo); break;
    case 'close-viewer': document.getElementById('viewer').close(); break;
    case 'complete': complete(el.dataset.id); break;
    case 'reopen': reopen(el.dataset.id); break;
    case 'delete': deleteInspection(el.dataset.id); break;
    case 'export-csv': exportCsv(el.dataset.scope); break;
    case 'export-zip': exportZip(el.dataset.scope); break;
    case 'purge': purgeExported(); break;
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.dataset.form !== 'name') return;
  e.preventDefault();
  const v = e.target.elements.name.value.trim();
  if (!v) { nameError = '이름을 적어 주세요.'; viewHome(); document.getElementById('name')?.focus(); return; }
  localStorage.setItem(LS_NAME, v);
  editingName = false; nameError = '';
  viewHome();
  toast(`점검자: ${v}`);
});

document.addEventListener('input', (e) => {
  const code = e.target.dataset?.memo;
  if (code && cur) onMemoInput(code, e.target.value);
});

for (const id of ['file-camera', 'file-album']) {
  const input = document.getElementById(id);
  input.addEventListener('change', () => { addPhotos([...input.files]); input.value = ''; });
}

document.getElementById('viewer').addEventListener('click', (e) => {
  if (e.target.tagName === 'IMG' || e.target === e.currentTarget) e.currentTarget.close();
});

/* 화면을 떠날 때 메모를 바로 저장 */
const flush = () => { clearTimeout(memoTimer); persist(); };
window.addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

/* 오프라인용 캐시: http(s)로 열었을 때만 */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

route();
