/**
 * Visão do Acervo de Obras Filtrável por Categoria Temática — Instituto Philip Schaff
 */

import { BOOK_CATEGORIES } from '../data/corpus.js?v=20261218q';
import { escapeHtml } from '../utils/abnt.js?v=20261218l';

export function createCatalogView({ getAllWorks, onOpenReader, onOpenCitation }) {
  const state = {
    category: 'all',
    query: '',
    sort: 'year-asc'
  };

  const els = {
    search: document.getElementById('catalog-search'),
    sort: document.getElementById('catalog-sort'),
    clearBtn: document.getElementById('catalog-clear-filters'),
    categoryFilters: document.getElementById('catalog-category-filters'),
    countStatus: document.getElementById('catalog-count-status'),
    grid: document.getElementById('catalog-grid')
  };

  function getCategoryLabel(categoryId) {
    return BOOK_CATEGORIES.find((c) => c.id === categoryId)?.label || categoryId;
  }

  function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  }

  function renderFilterChips() {
    if (!els.categoryFilters) return;
    const categoryItems = [{ id: 'all', label: 'Todas as categorias' }, ...BOOK_CATEGORIES];
    els.categoryFilters.innerHTML = categoryItems
      .map(
        (c) =>
          `<button type="button" class="filter-chip" data-filter-category="${escapeHtml(c.id)}" aria-pressed="${state.category === c.id}">${escapeHtml(c.label)}</button>`
      )
      .join('');
  }

  function filterAndSort(works) {
    const q = normalizeSearch(state.query.trim());

    const filtered = works.filter((w) => {
      if (state.category !== 'all' && w.category !== state.category) return false;
      if (q) {
        const haystack = normalizeSearch([
          w.title,
          w.originalTitle,
          w.author,
          w.summary,
          w.yearDisplay,
          w.categoryLabel,
          ...(w.tags || [])
        ].join(' '));
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (state.sort === 'year-desc') return (b.year || 0) - (a.year || 0);
      if (state.sort === 'title-asc') return (a.title || '').localeCompare(b.title || '', 'pt-BR');
      if (state.sort === 'author-asc') return (a.author || '').localeCompare(b.author || '', 'pt-BR');
      return (a.year || 0) - (b.year || 0);
    });
  }

  function render() {
    const works = getAllWorks();
    renderFilterChips();

    const visible = filterAndSort(works);

    if (els.countStatus) {
      const total = works.length;
      if (total === 0) {
        els.countStatus.textContent = 'Acervo em preparação: 0 obras publicadas no catálogo.';
      } else {
        els.countStatus.textContent =
          visible.length === total
            ? `Exibindo todas as ${total} obras traduzidas do acervo.`
            : `Exibindo ${visible.length} de ${total} obras conforme os filtros selecionados.`;
      }
    }

    if (!els.grid) return;

    if (works.length === 0) {
      els.grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Acervo em preparação</h3>
          <p style="max-width:56ch;margin:0.65rem auto 0;color:var(--text-secondary);">
            O catálogo está preparado para receber os documentos e traduções validados pela equipe editorial do Instituto Philip Schaff.
          </p>
        </div>
      `;
      return;
    }

    if (visible.length === 0) {
      els.grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhuma obra encontrada</h3>
          <p>Não há obras correspondentes à combinação atual de categoria e busca.</p>
          <button type="button" class="btn btn-secondary" id="catalog-empty-reset">Limpar filtros do acervo</button>
        </div>
      `;
      document.getElementById('catalog-empty-reset')?.addEventListener('click', resetFilters);
      return;
    }

    els.grid.innerHTML = visible
      .map((work) => {
        const workLink = `#leitor/${encodeURIComponent(work.id)}`;
        const catLabel = work.categoryLabel || getCategoryLabel(work.category);
        return `
          <article class="work-card" aria-labelledby="work-title-${escapeHtml(work.id)}">
            <div class="work-card-meta">
              <span class="badge">${escapeHtml(work.yearDisplay || String(work.year))}</span>
              ${catLabel ? `<span class="badge badge-lang">${escapeHtml(catLabel)}</span>` : ''}
              <span class="badge">Edição em português</span>
            </div>
            <h2 class="work-card-title" id="work-title-${escapeHtml(work.id)}">
              <a href="${escapeHtml(workLink)}" data-open-work="${escapeHtml(work.id)}">${escapeHtml(work.title)}</a>
            </h2>
            <p class="work-card-original" lang="${escapeHtml(work.language || 'und')}">${escapeHtml(work.originalTitle || '')}</p>
            <p class="work-card-author">${escapeHtml(work.author)}</p>
            <p class="work-card-summary">${escapeHtml(work.summary)}</p>
            <div class="work-card-stats">
              ${work.pdf?.pages ? `<span>${escapeHtml(work.pdf.pages)} páginas</span>` : ''}
            </div>
            <div class="work-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-work="${escapeHtml(work.id)}">
                Leitura completa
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
    state.sort = 'year-asc';
    if (els.search) els.search.value = '';
    if (els.sort) els.sort.value = 'year-asc';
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
      const btn = e.target.closest('[data-filter-category]');
      if (!btn) return;
      state.category = btn.getAttribute('data-filter-category');
      render();
    });

    els.grid?.addEventListener('click', (e) => {
      const openTarget = e.target.closest('[data-open-work]');
      if (openTarget) {
        e.preventDefault();
        onOpenReader(openTarget.getAttribute('data-open-work'));
        return;
      }
      const citeTarget = e.target.closest('[data-cite-work]');
      if (citeTarget) {
        onOpenCitation(citeTarget.getAttribute('data-cite-work'));
      }
    });
  }

  bindEvents();
  render();

  return { render, resetFilters };
}
