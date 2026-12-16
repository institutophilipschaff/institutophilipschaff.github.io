/**
 * Visão do Catálogo Filtravel por Período e Idioma — Instituto Philip Schaff
 */

import { PERIODS, LANGUAGES } from '../data/corpus.js';
import { escapeHtml } from '../utils/abnt.js';

export function createCatalogView({ getAllWorks, onOpenReader, onOpenCitation }) {
  const state = {
    period: 'all',
    language: 'all',
    query: '',
    sort: 'year-asc'
  };

  const els = {
    search: document.getElementById('catalog-search'),
    sort: document.getElementById('catalog-sort'),
    clearBtn: document.getElementById('catalog-clear-filters'),
    periodFilters: document.getElementById('catalog-period-filters'),
    languageFilters: document.getElementById('catalog-language-filters'),
    countStatus: document.getElementById('catalog-count-status'),
    grid: document.getElementById('catalog-grid'),
    metricWorks: document.getElementById('metric-works'),
    metricNotes: document.getElementById('metric-notes'),
    metricLanguages: document.getElementById('metric-languages')
  };

  function getPeriodLabel(periodId) {
    return PERIODS.find((p) => p.id === periodId)?.short || periodId;
  }

  function renderFilterChips() {
    if (els.periodFilters) {
      const periodItems = [{ id: 'all', label: 'Todos os períodos' }, ...PERIODS];
      els.periodFilters.innerHTML = periodItems
        .map(
          (p) =>
            `<button type="button" class="filter-chip" data-filter-period="${escapeHtml(p.id)}" aria-pressed="${state.period === p.id}">${escapeHtml(p.label)}</button>`
        )
        .join('');
    }

    if (els.languageFilters) {
      const langItems = [{ code: 'all', label: 'Todos os idiomas' }, ...LANGUAGES];
      els.languageFilters.innerHTML = langItems
        .map(
          (l) =>
            `<button type="button" class="filter-chip" data-filter-language="${escapeHtml(l.code)}" aria-pressed="${state.language === l.code}">${escapeHtml(l.label)}</button>`
        )
        .join('');
    }
  }

  function filterAndSort(works) {
    const q = state.query.trim().toLowerCase();

    const filtered = works.filter((w) => {
      if (state.period !== 'all' && w.period !== state.period) return false;
      if (state.language !== 'all' && w.language !== state.language) return false;
      if (q) {
        const haystack = [
          w.title,
          w.originalTitle,
          w.author,
          w.summary,
          w.yearDisplay,
          w.languageLabel,
          ...(w.tags || [])
        ]
          .join(' ')
          .toLowerCase();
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

  function updateMetrics(works) {
    if (els.metricWorks) els.metricWorks.textContent = String(works.length);
    if (els.metricNotes) {
      const totalNotes = works.reduce((acc, w) => acc + (w.notes ? w.notes.length : 0), 0);
      els.metricNotes.textContent = String(totalNotes);
    }
    if (els.metricLanguages) {
      const langs = new Set(works.map((w) => w.language));
      els.metricLanguages.textContent = String(langs.size);
    }
  }

  function render() {
    const works = getAllWorks();
    updateMetrics(works);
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
          <p style="max-width:56ch;margin:0.65rem auto 1.25rem;color:var(--text-secondary);">
            O catálogo está limpo e pronto para receber exclusivamente documentos e traduções validados pela curadoria editorial dos Institutos Philip Schaff.
          </p>
          <a href="#estudio" class="btn btn-primary">Preparar tradução no Estúdio do Tradutor</a>
        </div>
      `;
      return;
    }

    if (visible.length === 0) {
      els.grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhuma obra encontrada</h3>
          <p>Não há fontes primárias correspondentes à combinação atual de período, idioma e busca.</p>
          <button type="button" class="btn btn-secondary" id="catalog-empty-reset">Limpar filtros do catálogo</button>
        </div>
      `;
      document.getElementById('catalog-empty-reset')?.addEventListener('click', resetFilters);
      return;
    }

    els.grid.innerHTML = visible
      .map((work) => {
        const segCount = work.segments?.length || 0;
        const noteCount = work.notes?.length || 0;
        const customBadge = work.isCustom
          ? `<span class="badge badge-accent">Rascunho do Estúdio</span>`
          : '';
        return `
          <article class="work-card" aria-labelledby="work-title-${escapeHtml(work.id)}">
            <div class="work-card-meta">
              <span class="badge">${escapeHtml(work.yearDisplay || String(work.year))}</span>
              <span class="badge badge-lang">${escapeHtml(work.languageLabel || work.language)}</span>
              <span class="badge">${escapeHtml(getPeriodLabel(work.period))}</span>
              ${customBadge}
            </div>
            <h3 class="work-card-title" id="work-title-${escapeHtml(work.id)}">
              <a href="#leitor/${escapeHtml(work.id)}" data-open-work="${escapeHtml(work.id)}">${escapeHtml(work.title)}</a>
            </h3>
            <p class="work-card-original" lang="${escapeHtml(work.language || 'und')}">${escapeHtml(work.originalTitle || '')}</p>
            <p class="work-card-author">${escapeHtml(work.author)}</p>
            <p class="work-card-summary">${escapeHtml(work.summary)}</p>
            <div class="work-card-stats">
              <span>${segCount} ${segCount === 1 ? 'seção bilíngue' : 'seções bilíngues'}</span>
              <span>•</span>
              <span>${noteCount} ${noteCount === 1 ? 'nota crítica' : 'notas críticas'}</span>
            </div>
            <div class="work-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-work="${escapeHtml(work.id)}">
                Ler em Texto Paralelo
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-cite-work="${escapeHtml(work.id)}" aria-label="Gerar citação ABNT de ${escapeHtml(work.title)}">
                Citar (ABNT)
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetFilters() {
    state.period = 'all';
    state.language = 'all';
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

    els.periodFilters?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter-period]');
      if (!btn) return;
      state.period = btn.getAttribute('data-filter-period');
      render();
    });

    els.languageFilters?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter-language]');
      if (!btn) return;
      state.language = btn.getAttribute('data-filter-language');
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
