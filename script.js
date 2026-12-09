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
