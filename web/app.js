const state = {
  catalog: null,
  activeCategory: 'all',
  activeDate: 'all',
  search: '',
  activeEntry: null,
  activeTab: 'preview',
};

const $ = (sel) => document.querySelector(sel);

const els = {
  catNav: $('#categoryNav'),
  dailyNav: $('#dailyNav'),
  searchInput: $('#searchInput'),
  grid: $('#entriesGrid'),
  emptyState: $('#emptyState'),
  pageTitle: $('#pageTitle'),
  pageMeta: $('#pageMeta'),
  totalCount: $('#totalCount'),
  updatedAt: $('#updatedAt'),
  themeToggle: $('#themeToggle'),
  refreshBtn: $('#refreshBtn'),
  openCuratorPrompt: $('#openCuratorPrompt'),
  openBuilderPrompt: $('#openBuilderPrompt'),
  emptyCuratorBtn: $('#emptyCuratorBtn'),
  emptyBuilderBtn: $('#emptyBuilderBtn'),
  inspector: $('#inspectorDialog'),
  inspectorTitle: $('#inspectorTitle'),
  inspectorSub: $('#inspectorSub'),
  inspectorTabs: $('#inspectorTabs'),
  inspectorBody: $('#inspectorBody'),
  closeInspector: $('#closeInspector'),
  promptDialog: $('#promptDialog'),
  promptDialogTitle: $('#promptDialogTitle'),
  promptDialogBody: $('#promptDialogBody'),
  copyPromptBtn: $('#copyPromptBtn'),
  closePromptDialog: $('#closePromptDialog'),
  toast: $('#toast'),
};

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove('show'), 2200);
}

/* Two-state theme toggle following modern-web-guidance */
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveTheme() {
  try {
    return localStorage.getItem('color-scheme') || getSystemTheme();
  } catch {
    return getSystemTheme();
  }
}

function applyThemeMeta(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = stored || 'light dark';
  updateThemeButton();
}

function updateThemeButton() {
  const effective = getEffectiveTheme();
  els.themeToggle.textContent = effective === 'dark' ? '浅色模式' : '深色模式';
  els.themeToggle.setAttribute('aria-label', effective === 'dark' ? '切换到浅色模式' : '切换到深色模式');
}

els.themeToggle.addEventListener('click', () => {
  const current = getEffectiveTheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const system = getSystemTheme();
  try {
    if (target === system) {
      localStorage.removeItem('color-scheme');
      applyThemeMeta(null);
    } else {
      localStorage.setItem('color-scheme', target);
      applyThemeMeta(target);
    }
  } catch {
    applyThemeMeta(target);
  }
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateThemeButton);
window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') applyThemeMeta(e.newValue);
});

/* Top-layer exit fallback for Safari/Firefox per modern-web-guidance */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

async function closeDialogAnimated(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

/* Safari fallback for <dialog closedby="any"> + animated cancel */
function setupDialog(dialog) {
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialogAnimated(dialog);
  });
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) closeDialogAnimated(dialog);
    });
  }
}

setupDialog(els.inspector);
setupDialog(els.promptDialog);

els.closeInspector.addEventListener('click', () => closeDialogAnimated(els.inspector));
els.closePromptDialog.addEventListener('click', () => closeDialogAnimated(els.promptDialog));

/* Fetch catalog.json */
async function loadCatalog() {
  try {
    const res = await fetch(`../catalog.json?t=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.catalog = await res.json();
    renderAll();
  } catch (err) {
    els.pageMeta.textContent = `读取 catalog.json 失败：${err.message}`;
  }
}

function getFilteredEntries() {
  const entries = state.catalog?.entries || [];
  const q = state.search.trim().toLowerCase();
  return entries.filter((item) => {
    if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
    if (state.activeDate !== 'all' && item.collectedAt !== state.activeDate) return false;
    if (!q) return true;
    const hay = [
      item.title,
      item.sourceProduct,
      item.highlight,
      item.category,
      ...(item.tags || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderSidebar() {
  const entries = state.catalog?.entries || [];
  const categories = state.catalog?.categories || [];

  const catItems = [
    { id: 'all', label: '全部收录', count: entries.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: entries.filter((e) => e.category === c.id).length,
    })),
  ];

  els.catNav.innerHTML = catItems
    .map(
      (c) => `
      <li>
        <button class="nav-btn" data-cat="${c.id}" aria-current="${state.activeCategory === c.id}">
          <span>${c.label}</span>
          <span class="nav-count">${c.count}</span>
        </button>
      </li>`
    )
    .join('');

  els.catNav.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      renderAll();
    });
  });

  const logs = state.catalog?.dailyLogs || [];
  if (logs.length === 0) {
    els.dailyNav.innerHTML = `<li style="padding: 4px 10px; font-size: 12px; color: var(--text-muted);">暂无收录批次</li>`;
  } else {
    const logItems = [
      { date: 'all', label: '全部日期', count: entries.length },
      ...logs.slice(0, 14).map((l) => ({ date: l.date, label: l.date, count: l.count })),
    ];
    els.dailyNav.innerHTML = logItems
      .map(
        (l) => `
        <li>
          <button class="nav-btn" data-date="${l.date}" aria-current="${state.activeDate === l.date}">
            <span>${l.label}</span>
            <span class="nav-count">${l.count}</span>
          </button>
        </li>`
      )
      .join('');
    els.dailyNav.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDate = btn.dataset.date;
        renderAll();
      });
    });
  }
}

function extractPreviewSwatches(tokens) {
  const colors = tokens?.colors || {};
  return Object.values(colors).filter((v) => typeof v === 'string' && v.trim()).slice(0, 5);
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderGrid() {
  const entries = state.catalog?.entries || [];
  const filtered = getFilteredEntries();
  const catObj = (state.catalog?.categories || []).find((c) => c.id === state.activeCategory);

  els.totalCount.textContent = String(entries.length);
  els.updatedAt.textContent = state.catalog?.updatedAt || '尚未首次收录';
  els.pageTitle.textContent = catObj ? `${catObj.label} · ${catObj.en}` : '全部 UI/UX 收录';
  els.pageMeta.textContent =
    entries.length === 0
      ? '每日 22:00 自动从真实产品与设计系统收录 10–20 条高水准设计'
      : `当前显示 ${filtered.length} / ${entries.length} 条${state.activeDate !== 'all' ? ` · 批次 ${state.activeDate}` : ''}`;

  if (entries.length === 0) {
    els.grid.hidden = true;
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.grid.hidden = false;

  if (filtered.length === 0) {
    els.grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1; margin: 0;">
      <h2>没有匹配的收录条目</h2>
      <p>换个关键词或切换分类试试。</p>
    </div>`;
    return;
  }

  els.grid.innerHTML = filtered
    .map((item, idx) => {
      const swatches = extractPreviewSwatches(item.tokens);
      const previewHtml = item.screenshot
        ? `<img src="../${escapeHtml(item.screenshot)}" alt="${escapeHtml(item.title)}" loading="lazy">`
        : item.snippetPath
        ? `<iframe class="card-preview-frame" src="../${escapeHtml(item.snippetPath)}" loading="lazy" tabindex="-1" sandbox="allow-scripts" title="${escapeHtml(item.title)}"></iframe>`
        : swatches.length
        ? `<div class="card-swatches">${swatches
            .map((c) => `<span class="swatch-chip" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
            .join('')}</div>`
        : `<span style="font-size:12px;color:var(--text-muted);">点击查看详情</span>`;

      const match = String(item.title || '').match(/^(.+?)\s*\(([^)]+)\)$/);
      const titleZh = match ? match[1].trim() : item.title;
      const titleEn = match ? match[2].trim() : '';

      const tagsHtml = (item.tags || [])
        .slice(0, 4)
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join('');

      return `
        <button class="card" style="--i:${idx}" data-id="${escapeHtml(item.id)}">
          <div class="card-preview">
            ${previewHtml}
            <span class="card-badge">${escapeHtml(item.category)}</span>
          </div>
          <div class="card-body">
            <div class="card-top">
              <span class="card-source">${escapeHtml(item.sourceProduct || '')}</span>
              <span class="card-source">${escapeHtml(item.collectedAt || '')}</span>
            </div>
            <div>
              <h3 class="card-title">${escapeHtml(titleZh)}</h3>
              ${titleEn ? `<div class="card-title-en">${escapeHtml(titleEn)}</div>` : ''}
            </div>
            <p class="card-highlight">${escapeHtml(item.highlight || '')}</p>
            <div class="tag-row">${tagsHtml}</div>
          </div>
        </button>`;
    })
    .join('');

  els.grid.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      const entry = entries.find((e) => e.id === card.dataset.id);
      if (entry) openInspector(entry);
    });
  });
}

function renderAll() {
  renderSidebar();
  renderGrid();
}

/* Entry Inspector Dialog */
async function openInspector(entry) {
  state.activeEntry = entry;
  state.activeTab = 'preview';
  els.inspectorTitle.textContent = entry.title;
  els.inspectorSub.innerHTML = `
    <span>${escapeHtml(entry.sourceProduct || '')}</span>
    <span>·</span>
    <span>${escapeHtml(entry.collectedAt || '')}</span>
    ${entry.sourceUrl ? `<span>·</span><a href="${escapeHtml(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">访问原站 ↗</a>` : ''}
  `;
  els.inspector.showModal();
  await renderInspectorTab();
}

async function fetchTextSafe(relPath) {
  if (!relPath) return null;
  try {
    const res = await fetch(`../${relPath}?t=${Date.now()}`);
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

async function renderInspectorTab() {
  const entry = state.activeEntry;
  if (!entry) return;

  els.inspectorTabs.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === state.activeTab));
  });

  if (state.activeTab === 'preview') {
    const snippet = await fetchTextSafe(entry.snippetPath);
    if (snippet) {
      els.inspectorBody.innerHTML = `
        <iframe class="preview-frame" sandbox="allow-scripts" title="Live UI preview"></iframe>
      `;
      els.inspectorBody.querySelector('iframe').srcdoc = snippet;
    } else if (entry.screenshot) {
      els.inspectorBody.innerHTML = `<img src="../${escapeHtml(entry.screenshot)}" alt="${escapeHtml(entry.title)}" style="max-width:100%;border-radius:10px;border:1px solid var(--border-subtle);">`;
    } else {
      els.inspectorBody.innerHTML = `<p style="color:var(--text-secondary);">暂无可预览代码片段或截图。</p>`;
    }
    return;
  }

  if (state.activeTab === 'spec') {
    const spec = await fetchTextSafe(entry.specPath);
    els.inspectorBody.innerHTML = `<div class="spec-prose">${escapeHtml(spec || entry.highlight || '暂无详细规范。')}</div>`;
    return;
  }

  if (state.activeTab === 'tokens') {
    const raw = await fetchTextSafe(entry.tokensPath);
    let parsed = entry.tokens || null;
    if (raw) {
      try { parsed = JSON.parse(raw); } catch {}
    }
    const colors = parsed?.colors || {};
    const swatchCards = Object.entries(colors)
      .filter(([, v]) => v)
      .map(
        ([k, v]) => `
        <div class="token-card">
          <span class="token-dot" style="background:${escapeHtml(v)}"></span>
          <div>
            <div class="token-name">${escapeHtml(k)}</div>
            <div class="token-val">${escapeHtml(v)}</div>
          </div>
        </div>`
      )
      .join('');

    const jsonStr = raw || JSON.stringify(parsed || {}, null, 2);
    els.inspectorBody.innerHTML = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:12px;">
        <button class="btn" id="copyTokensBtn">复制 tokens.json</button>
      </div>
      ${swatchCards ? `<div class="token-grid">${swatchCards}</div>` : ''}
      <pre class="code-box">${escapeHtml(jsonStr)}</pre>
    `;
    $('#copyTokensBtn')?.addEventListener('click', async () => {
      await navigator.clipboard.writeText(jsonStr);
      showToast('已复制 tokens.json');
    });
    return;
  }

  if (state.activeTab === 'code') {
    const snippet = (await fetchTextSafe(entry.snippetPath)) || '<!-- 暂无代码片段 -->';
    els.inspectorBody.innerHTML = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:12px;">
        <button class="btn" id="copySnippetBtn">复制代码片段</button>
      </div>
      <pre class="code-box">${escapeHtml(snippet)}</pre>
    `;
    $('#copySnippetBtn')?.addEventListener('click', async () => {
      await navigator.clipboard.writeText(snippet);
      showToast('已复制 snippet.html');
    });
  }
}

els.inspectorTabs.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.activeTab = btn.dataset.tab;
    renderInspectorTab();
  });
});

/* Prompts Modal */
let currentPromptText = '';
async function openPromptModal(title, relPath) {
  els.promptDialogTitle.textContent = title;
  els.promptDialogBody.textContent = '加载中…';
  els.promptDialog.showModal();
  const text = await fetchTextSafe(relPath);
  currentPromptText = text || '未能读取提示词文件。';
  els.promptDialogBody.textContent = currentPromptText;
}

els.copyPromptBtn.addEventListener('click', async () => {
  if (!currentPromptText) return;
  await navigator.clipboard.writeText(currentPromptText);
  showToast('已复制完整提示词');
});

els.openCuratorPrompt.addEventListener('click', () =>
  openPromptModal('提示词 1 · UI/UX 每日收录官', 'prompts/01-curator-prompt.md')
);
els.openBuilderPrompt.addEventListener('click', () =>
  openPromptModal('提示词 2 · UI/UX 设计执行官', 'prompts/02-builder-prompt.md')
);
els.emptyCuratorBtn.addEventListener('click', () =>
  openPromptModal('提示词 1 · UI/UX 每日收录官', 'prompts/01-curator-prompt.md')
);
els.emptyBuilderBtn.addEventListener('click', () =>
  openPromptModal('提示词 2 · UI/UX 设计执行官', 'prompts/02-builder-prompt.md')
);

/* Search + Keyboard shortcut */
els.searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderGrid();
});

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== els.searchInput && !els.inspector.open && !els.promptDialog.open) {
    e.preventDefault();
    els.searchInput.focus();
  }
});

els.refreshBtn.addEventListener('click', async () => {
  await loadCatalog();
  showToast('已刷新收录数据');
});

updateThemeButton();
loadCatalog();
