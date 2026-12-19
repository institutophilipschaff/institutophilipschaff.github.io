/**
 * Visão da Aba de Artigos e Estudos — Instituto Philip Schaff
 */

import { escapeHtml } from '../utils/abnt.js?v=20261218l';

const CATEGORIES = [
  { id: 'all', label: 'Todos os tipos' },
  { id: 'Artigo Acadêmico', label: 'Artigos acadêmicos' },
  { id: 'Resenha Histórica', label: 'Resenhas históricas' }
];

export function createArticlesView({ getAllArticles, onOpenReader, onOpenCitation }) {
  const state = {
    category: 'all',
    query: '',
    sort: 'year-desc'
  };

  const els = {
    search: document.getElementById('articles-search'),
    sort: document.getElementById('articles-sort'),
    clearBtn: document.getElementById('articles-clear-filters'),
    categoryFilters: document.getElementById('articles-category-filters'),
    countStatus: document.getElementById('articles-count-status'),
    grid: document.getElementById('articles-grid')
  };

  function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  }

  function renderFilterChips() {
    if (!els.categoryFilters) return;
    els.categoryFilters.innerHTML = CATEGORIES
      .map(
        (c) =>
          `<button type="button" class="filter-chip" data-article-category="${escapeHtml(c.id)}" aria-pressed="${state.category === c.id}">${escapeHtml(c.label)}</button>`
      )
      .join('');
  }

  function filterAndSort(articles) {
    const q = normalizeSearch(state.query.trim());

    const filtered = articles.filter((art) => {
      if (state.category !== 'all' && art.category !== state.category) return false;
      if (q) {
        const haystack = normalizeSearch([
          art.title,
          art.originalTitle,
          art.author,
          art.journal,
          art.summary,
          art.yearDisplay,
          art.category,
          ...(art.tags || [])
        ].join(' '));
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (state.sort === 'year-asc') return (a.year || 0) - (b.year || 0);
      if (state.sort === 'title-asc') return (a.title || '').localeCompare(b.title || '', 'pt-BR');
      if (state.sort === 'author-asc') return (a.author || '').localeCompare(b.author || '', 'pt-BR');
      return (b.year || 0) - (a.year || 0);
    });
  }

  function render() {
    const articles = getAllArticles();
    renderFilterChips();

    const visible = filterAndSort(articles);

    if (els.countStatus) {
      const total = articles.length;
      els.countStatus.textContent =
        visible.length === total
          ? `Exibindo todos os ${total} artigos publicados.`
          : `Exibindo ${visible.length} de ${total} artigos conforme os filtros selecionados.`;
    }

    if (!els.grid) return;

    if (visible.length === 0) {
      els.grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhum artigo encontrado</h3>
          <p>Não há artigos correspondentes à busca ou ao filtro selecionado.</p>
          <button type="button" class="btn btn-secondary" id="articles-empty-reset">Limpar filtros</button>
        </div>
      `;
      document.getElementById('articles-empty-reset')?.addEventListener('click', resetFilters);
      return;
    }

    els.grid.innerHTML = visible
      .map((art) => {
        const readerLink = `#leitor/${encodeURIComponent(art.id)}`;
        return `
          <article class="work-card" aria-labelledby="article-title-${escapeHtml(art.id)}">
            <div class="work-card-meta">
              <span class="badge">${escapeHtml(art.yearDisplay || String(art.year))}</span>
              <span class="badge badge-lang">${escapeHtml(art.category || 'Artigo')}</span>
              <span class="badge">Edição em português</span>
            </div>
            <h2 class="work-card-title" id="article-title-${escapeHtml(art.id)}">
              <a href="${escapeHtml(readerLink)}" data-open-article="${escapeHtml(art.id)}">${escapeHtml(art.title)}</a>
            </h2>
            <p class="work-card-original" lang="${escapeHtml(art.language || 'en')}">${escapeHtml(art.originalTitle || '')}</p>
            <p class="work-card-author">${escapeHtml(art.author)}</p>
            ${art.journal ? `<p class="article-journal">${escapeHtml(art.journal)}</p>` : ''}
            <p class="work-card-summary">${escapeHtml(art.summary)}</p>
            <div class="work-card-stats">
              ${art.pages ? `<span>${escapeHtml(art.pages)} páginas</span>` : ''}
            </div>
            <div class="work-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-article="${escapeHtml(art.id)}">
                Leitura completa
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-cite-article="${escapeHtml(art.id)}" aria-label="Gerar citação ABNT de ${escapeHtml(art.title)}">
                Citar (ABNT)
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetFilters() {
    state.category = 'all';
    state.query = '';
    state.sort = 'year-desc';
    if (els.search) els.search.value = '';
    if (els.sort) els.sort.value = 'year-desc';
    render();
  }

  function bindEvents() {
    els.search?.addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });

    els.sort?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });

    els.clearBtn?.addEventListener('click', resetFilters);

    els.categoryFilters?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-article-category]');
      if (!btn) return;
      state.category = btn.getAttribute('data-article-category');
      render();
    });

    els.grid?.addEventListener('click', (e) => {
      const openTarget = e.target.closest('[data-open-article]');
      if (openTarget) {
        e.preventDefault();
        onOpenReader(openTarget.getAttribute('data-open-article'));
        return;
      }
      const citeTarget = e.target.closest('[data-cite-article]');
      if (citeTarget) {
        onOpenCitation(citeTarget.getAttribute('data-cite-article'));
      }
    });
  }

  bindEvents();
  render();

  return { render, resetFilters };
}
