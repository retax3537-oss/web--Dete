/* =========================================================
   CASE CLOSED | 명탐정 코난 아카이브 — script.js (전체본)
   1) 아래 DATA 영역: 에피소드·극장판·등장인물 내용을 여기서 수정하세요.
   2) 그 아래: 렌더링 / 필터 / 모달 / 타이핑 효과
   3) 맨 아래: 즐겨찾기 · 시청 체크리스트
   ========================================================= */

/* ---------- DATA ---------- */
const EPISODES = [
  { tag: 'black',   label: '검은 조직', title: '롤러코스터 살인사건',
    desc: '트로피컬 랜드에서 수상한 거래 현장을 목격한 신이치는 정체불명의 약을 먹고 어린아이가 된다. 모든 이야기의 시작.' },
  { tag: 'black',   label: '검은 조직', title: '하이바라 아이의 등장',
    desc: '조직에서 도망친 과학자 소녀가 코난 곁에 나타난다. 두 사람의 위태로운 공조가 시작된다.' },
  { tag: 'mystery', label: '레전드 추리', title: '잠든 코고로의 탄생',
    desc: '마취시계와 나비넥타이 변성기로 코난이 코고로를 대신해 사건을 풀어내는 기본 공식이 자리 잡는다.' },
  { tag: 'mystery', label: '레전드 추리', title: '소년 탐정단 결성',
    desc: '겐타, 미츠히코, 아유미와 함께하는 소년 탐정단의 첫 사건. 가볍지만 추리는 정석이다.' },
  { tag: 'mystery', label: '레전드 추리', title: '서쪽의 명탐정 핫토리 헤이지 등장',
    desc: '오사카에서 온 고교생 탐정이 코난의 라이벌이자 든든한 동료로 합류한다.' },
  { tag: 'kid',     label: '괴도 키드', title: '괴도 키드 첫 등장',
    desc: '달빛 아래 나타난 괴도 신사와 코난의 첫 대결. 예고장과 마술, 그리고 반전.' },
  { tag: 'kid',     label: '괴도 키드', title: '키드 vs 코난, 보석을 둘러싼 대결',
    desc: '한 번도 잡히지 않는 괴도를 상대로 코난이 던지는 한 수. 시리즈 단골 대결 구도의 정수.' },
];

const MOVIES = [
  { year: 2002, title: '베이커가의 유령',
    desc: '가상현실 게임 속 19세기 런던에서 벌어지는 사건. 잭 더 리퍼와 셜록 홈즈의 향기가 가득하다.' },
  { year: 2004, title: '은빛 날개의 마술사',
    desc: '여객기 안에서 펼쳐지는 괴도 키드와 코난의 공조와 대결.' },
  { year: 2009, title: '칠흑의 추적자',
    desc: '검은 조직이 전면에 등장해 긴장감이 극에 달하는 극장판.' },
  { year: 2016, title: '순흑의 악몽',
    desc: '조직 멤버를 둘러싸고 FBI, 공안, CIA가 얽히는 스케일 큰 첩보 추리극.' },
  { year: 2023, title: '흑철의 어영',
    desc: '해상 시설을 무대로 하이바라 아이가 중심에 서는 이야기.' },
];

const avatar = (emoji, bg) =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
    '<rect width="200" height="200" fill="' + bg + '"/>' +
    '<text x="100" y="128" font-size="96" text-anchor="middle">' + emoji + '</text></svg>');

const CHARACTERS = [
  { name: '에도가와 코난', en: 'Conan Edogawa', role: '주인공', emoji: '🔍', color: '#2b4fb3',
    desc: '조직의 약으로 어린아이가 된 고교생 탐정 쿠도 신이치. 정체를 숨긴 채 사건을 해결한다.',
    keyword: '#진실', line: '진실은 언제나 단 하나!' },
  { name: '모리 란', en: 'Ran Mori', role: '히로인', emoji: '🥋', color: '#b23a58',
    desc: '신이치의 소꿉친구이자 가라테 실력자. 코난의 정체를 모른 채 곁을 지킨다.',
    keyword: '#가라테', line: '강하고 다정한 탐정 사무소의 딸.' },
  { name: '모리 코고로', en: 'Kogoro Mori', role: '탐정 사무소 소장', emoji: '🕴️', color: '#5b4a3a',
    desc: '란의 아버지이자 사설탐정. 코난의 마취침 덕분에 "잠든 코고로"로 이름을 날린다.',
    keyword: '#잠든 코고로', line: '허술해 보여도 가끔은 날카롭다.' },
  { name: '하이바라 아이', en: 'Ai Haibara', role: '전 조직 과학자', emoji: '🧪', color: '#3f7f7a',
    desc: '조직에서 약을 개발하던 과학자. 같은 약을 먹고 어린아이가 되어 코난 곁에 머문다.',
    keyword: '#APTX4869', line: '냉정한 말투 뒤에 숨은 이야기.' },
  { name: '괴도 키드', en: 'Kaito Kid', role: '괴도 신사', emoji: '🎩', color: '#2a2f4a',
    desc: '예고장을 보내고 보석을 훔치는 달빛 아래의 마술사. 코난의 영원한 맞수.',
    keyword: '#마술', line: '쇼 타임은 언제나 화려하게.' },
  { name: '핫토리 헤이지', en: 'Heiji Hattori', role: '서쪽의 명탐정', emoji: '🧢', color: '#7a4b22',
    desc: '오사카의 고교생 탐정. 신이치와 실력을 겨루는 라이벌이자 가장 믿음직한 동료.',
    keyword: '#오사카', line: '동쪽의 신이치, 서쪽의 헤이지.' },
  { name: '아카이 슈이치', en: 'Shuichi Akai', role: 'FBI 수사관', emoji: '🎯', color: '#3a3a3a',
    desc: '조직에 잠입했던 FBI 수사관. 뛰어난 저격 실력을 가졌다.',
    keyword: '#FBI', line: '말수는 적지만 믿을 수 있는 사람.' },
  { name: '아가사 히로시', en: 'Hiroshi Agasa', role: '발명가 박사', emoji: '💡', color: '#8a6d1f',
    desc: '코난의 비밀을 아는 이웃집 박사. 마취시계와 변성기 나비넥타이 등 도구를 만든다.',
    keyword: '#발명', line: '코난의 든든한 조력자.' },
];

const QUOTES = [
  '몸은 어린아이, 두뇌는 어른. 명탐정 코난!',
  '진실은 언제나 단 하나.',
  '사건 파일을 열람합니다…',
];

/* ---------- 유틸 ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

/* ---------- 에피소드 ---------- */
const episodeGrid = $('#episode-grid');

function renderEpisodes(filter = 'all') {
  episodeGrid.replaceChildren();
  EPISODES.filter((e) => filter === 'all' || e.tag === filter).forEach((e) => {
    const card = el('article', 'card');
    card.dataset.tag = e.tag;
    card.append(el('span', 'badge badge-' + e.tag, e.label), el('h3', 'card-title', e.title), el('p', 'card-desc', e.desc));
    episodeGrid.appendChild(card);
  });
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-selected', btn.classList.contains('active'));
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn);
    });
    renderEpisodes(btn.dataset.filter);
  });
});

/* ---------- 극장판 ---------- */
function renderMovies() {
  const grid = $('#movie-grid');
  grid.replaceChildren();
  MOVIES.forEach((m) => {
    const card = el('article', 'card movie-card');
    card.append(el('span', 'badge badge-year', m.year + '년 개봉'), el('h3', 'card-title', m.title), el('p', 'card-desc', m.desc));
    grid.appendChild(card);
  });
}

/* ---------- 등장인물 + 모달 ---------- */
const modal = $('#char-modal');
let lastOpener = null;

function openModal(c, opener) {
  lastOpener = opener;
  $('#modal-img').src = avatar(c.emoji, c.color);
  $('#modal-img').alt = c.name;
  $('#modal-role').textContent = c.role;
  $('#modal-name').textContent = c.name;
  $('#modal-en').textContent = c.en;
  $('#modal-desc').textContent = c.desc;
  $('#modal-keyword').textContent = c.keyword;
  $('#modal-quote').textContent = c.line;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#modal-close').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastOpener) lastOpener.focus();
}

function renderCharacters() {
  const grid = $('#character-grid');
  grid.replaceChildren();
  CHARACTERS.forEach((c) => {
    const card = el('article', 'char-card');
    const open = el('button', 'char-open');
    open.type = 'button';
    open.setAttribute('aria-label', c.name + ' 상세 보기');
    const img = el('img', 'char-thumb');
    img.src = avatar(c.emoji, c.color);
    img.alt = '';
    open.append(img, el('h3', 'char-name', c.name), el('span', 'char-role', c.role));
    open.addEventListener('click', () => openModal(c, open));
    card.appendChild(open);
    grid.appendChild(card);
  });
}

$('#modal-close').addEventListener('click', closeModal);
$('#modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

/* ---------- 히어로 타이핑 ---------- */
(function typing() {
  const target = $('#typing-quote');
  if (!target) return;
  if (calm) { target.textContent = QUOTES[0]; return; }
  let q = 0, i = 0, deleting = false;
  (function tick() {
    const full = QUOTES[q];
    i += deleting ? -1 : 1;
    target.textContent = full.slice(0, i);
    let wait = deleting ? 30 : 70;
    if (!deleting && i === full.length) { deleting = true; wait = 1800; }
    else if (deleting && i === 0) { deleting = false; q = (q + 1) % QUOTES.length; wait = 400; }
    setTimeout(tick, wait);
  })();
})();

/* ---------- 시작 ---------- */
renderEpisodes();
renderMovies();
renderCharacters();

/* =========================================================
   즐겨찾기 / 시청 체크리스트
   ========================================================= */
/* 즐겨찾기 / 시청 체크리스트 — script.js 뒤에 불러오세요 */
(() => {
  'use strict';

  const STORAGE_KEY = 'conan-archive-mylist-v1';
  const GRIDS = [
    { id: 'episode-grid', label: '에피소드', canSee: true },
    { id: 'movie-grid', label: '극장판', canSee: true },
    { id: 'character-grid', label: '등장인물', canSee: false },
  ];

  const registry = new Map(); // key -> { gridId, label, title, el }
  let state = load();
  let activeTab = 'fav';

  /* ---------- 저장 ---------- */
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return {
        fav: Array.isArray(s && s.fav) ? s.fav : [],
        seen: Array.isArray(s && s.seen) ? s.seen : [],
      };
    } catch (e) {
      return { fav: [], seen: [] };
    }
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* 무시 */ }
  }

  function toggle(list, key) {
    const i = state[list].indexOf(key);
    if (i === -1) state[list].push(key);
    else state[list].splice(i, 1);
    save();
    refresh();
  }

  /* ---------- 카드 꾸미기 ---------- */
  function titleOf(card) {
    const h = card.querySelector('h1,h2,h3,h4,h5,h6,[class*="title"],[class*="name"]');
    const t = (h ? h.textContent : card.textContent).trim().replace(/\s+/g, ' ');
    return t.slice(0, 60);
  }

  function makeBtn(kind, key, title) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fv-btn fv-' + kind;
    b.textContent = kind === 'fav' ? '★' : '✓';
    b.dataset.key = key;
    b.dataset.title = title;
    b.addEventListener('click', (e) => {
      e.stopPropagation(); // 카드 클릭(모달 열기 등)과 분리
      toggle(kind, key);
    });
    return b;
  }

  function decorate(cfg) {
    const grid = document.getElementById(cfg.id);
    if (!grid) return;
    Array.from(grid.children).forEach((card) => {
      if (card.classList.contains('fv-card')) return;
      const title = titleOf(card);
      if (!title) return;
      const key = cfg.id + ':' + title;
      registry.set(key, { gridId: cfg.id, label: cfg.label, title, el: card });
      card.classList.add('fv-card');
      const box = document.createElement('div');
      box.className = 'fv-actions';
      box.appendChild(makeBtn('fav', key, title));
      if (cfg.canSee) box.appendChild(makeBtn('seen', key, title));
      card.appendChild(box);
    });
    refresh();
  }

  function refresh() {
    document.querySelectorAll('.fv-btn').forEach((b) => {
      const kind = b.classList.contains('fv-fav') ? 'fav' : 'seen';
      const on = state[kind].includes(b.dataset.key);
      b.setAttribute('aria-pressed', on);
      const t = b.dataset.title;
      b.setAttribute(
        'aria-label',
        kind === 'fav'
          ? (on ? t + ' 즐겨찾기 해제' : t + ' 즐겨찾기에 추가')
          : (on ? t + ' 시청 완료 취소' : t + ' 시청 완료로 표시')
      );
      b.title = b.getAttribute('aria-label');
    });
    registry.forEach((v, key) => {
      if (v.el) v.el.classList.toggle('is-seen', state.seen.includes(key));
    });
    renderPanel();
  }

  /* ---------- 패널 ---------- */
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'fv-fab';
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.innerHTML = '<span>내 목록</span><span class="fv-count">0</span>';

  const panel = document.createElement('aside');
  panel.className = 'fv-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', '내 목록');
  panel.innerHTML =
    '<div class="fv-head"><h2>내 목록</h2>' +
    '<button type="button" class="fv-close" aria-label="닫기">&times;</button></div>' +
    '<div class="fv-tabs" role="tablist">' +
    '<button type="button" class="fv-tab" role="tab" data-tab="fav">즐겨찾기</button>' +
    '<button type="button" class="fv-tab" role="tab" data-tab="seen">시청 기록</button></div>' +
    '<div class="fv-body"></div>';

  const body = panel.querySelector('.fv-body');
  const countEl = fab.querySelector('.fv-count');

  function openPanel() {
    panel.classList.add('open');
    fab.setAttribute('aria-expanded', 'true');
    panel.querySelector('.fv-close').focus();
  }
  function closePanel() {
    panel.classList.remove('open');
    fab.setAttribute('aria-expanded', 'false');
    fab.focus();
  }

  fab.addEventListener('click', openPanel);
  panel.querySelector('.fv-close').addEventListener('click', closePanel);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
  });
  panel.querySelectorAll('.fv-tab').forEach((t) =>
    t.addEventListener('click', () => { activeTab = t.dataset.tab; renderPanel(); })
  );

  function labelOf(key) {
    const r = registry.get(key);
    if (r) return r;
    const [gridId, ...rest] = key.split(':');
    const cfg = GRIDS.find((g) => g.id === gridId);
    return { gridId, label: cfg ? cfg.label : '', title: rest.join(':'), el: null };
  }

  function goTo(key) {
    const r = labelOf(key);
    const target = r.el && document.body.contains(r.el) ? r.el : document.getElementById(r.gridId);
    if (!target) return;
    closePanel();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
  }

  function progressHTML() {
    return GRIDS.filter((g) => g.canSee).map((g) => {
      let total = 0;
      registry.forEach((v) => { if (v.gridId === g.id) total++; });
      const done = state.seen.filter((k) => k.startsWith(g.id + ':')).length;
      const pct = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
      return '<div class="fv-progress"><p><span>' + g.label + '</span><span>' +
        done + ' / ' + total + '</span></p><div class="fv-bar"><span style="width:' + pct + '%"></span></div></div>';
    }).join('');
  }

  function renderPanel() {
    countEl.textContent = state.fav.length;
    panel.querySelectorAll('.fv-tab').forEach((t) =>
      t.setAttribute('aria-selected', t.dataset.tab === activeTab)
    );

    const keys = state[activeTab];
    body.innerHTML = activeTab === 'seen' ? progressHTML() : '';

    if (!keys.length) {
      const p = document.createElement('p');
      p.className = 'fv-empty';
      p.textContent = activeTab === 'fav'
        ? '카드의 ★ 버튼을 눌러 마음에 드는 에피소드, 극장판, 인물을 저장해 보세요.'
        : '카드의 ✓ 버튼을 눌러 본 에피소드와 극장판을 기록해 보세요.';
      body.appendChild(p);
      return;
    }

    const ul = document.createElement('ul');
    ul.className = 'fv-list';
    keys.forEach((key) => {
      const r = labelOf(key);
      const li = document.createElement('li');
      li.className = 'fv-item';

      const tag = document.createElement('span');
      tag.className = 'fv-item-tag';
      tag.textContent = r.label;

      const go = document.createElement('button');
      go.type = 'button';
      go.className = 'fv-item-title';
      go.textContent = r.title;
      go.addEventListener('click', () => goTo(key));

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'fv-remove';
      rm.setAttribute('aria-label', r.title + ' 목록에서 삭제');
      rm.innerHTML = '&times;';
      rm.addEventListener('click', () => toggle(activeTab, key));

      li.append(tag, go, rm);
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  /* ---------- 시작 ---------- */
  function init() {
    document.body.append(fab, panel);
    GRIDS.forEach((cfg) => {
      decorate(cfg);
      const grid = document.getElementById(cfg.id);
      // 필터 등으로 카드가 다시 그려질 때마다 버튼을 다시 붙입니다.
      if (grid) new MutationObserver(() => decorate(cfg)).observe(grid, { childList: true });
    });
    refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
