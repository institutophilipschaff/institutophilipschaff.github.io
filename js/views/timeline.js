/**
 * Visão da Linha do Tempo — Instituto Philip Schaff
 * Marcos da História da Igreja conectados diretamente ao Leitor Bilíngue.
 */

import { PERIODS } from '../data/corpus.js';
import { TIMELINE_EVENTS } from '../data/timeline.js';
import { escapeHtml } from '../utils/abnt.js';

export function createTimelineView({ getWorkById, onOpenReader }) {
  let selectedPeriod = 'all';

  const els = {
    filters: document.getElementById('timeline-filters'),
    track: document.getElementById('timeline-track'),
    summary: document.getElementById('timeline-summary')
  };

  function renderFilters() {
    if (!els.filters) return;
    const items = [{ id: 'all', label: 'Toda a Linha do Tempo (Séc. I–XIX)' }, ...PERIODS];
    els.filters.innerHTML = items
      .map(
        (p) =>
          `<button type="button" class="filter-chip" data-tl-period="${escapeHtml(p.id)}" aria-pressed="${selectedPeriod === p.id}">${escapeHtml(p.label)}</button>`
      )
      .join('');
  }

  function render() {
    renderFilters();
    const visible =
      selectedPeriod === 'all'
        ? TIMELINE_EVENTS
        : TIMELINE_EVENTS.filter((ev) => ev.period === selectedPeriod);

    if (els.summary) {
      const translatedCount = visible.filter((ev) => ev.workId && getWorkById(ev.workId)).length;
      els.summary.textContent =
        translatedCount > 0
          ? `${visible.length} marcos históricos exibidos — ${translatedCount} com edição bilíngue disponível no leitor.`
          : `${visible.length} marcos históricos de referência. As edições bilíngues serão vinculadas aqui conforme forem validadas no catálogo.`;
    }

    if (!els.track) return;

    els.track.innerHTML = visible
      .map((ev) => {
        const linkedWork = ev.workId ? getWorkById(ev.workId) : null;
        return `
          <article class="timeline-item ${linkedWork ? 'has-work' : ''}">
            <div class="timeline-header">
              <span class="timeline-year">${escapeHtml(ev.yearLabel)}</span>
              <span class="badge">${escapeHtml(ev.periodLabel)}</span>
              ${linkedWork ? `<span class="badge badge-lang">${escapeHtml(linkedWork.languageLabel)}</span>` : ''}
              <span class="timeline-location">${escapeHtml(ev.location)}</span>
            </div>
            <h3 class="timeline-title">${escapeHtml(ev.title)}</h3>
            <p class="timeline-desc">${escapeHtml(ev.description)}</p>
            ${
              linkedWork
                ? `<button type="button" class="btn btn-primary btn-sm" data-tl-open-work="${escapeHtml(linkedWork.id)}">
                     Ler edição bilíngue: ${escapeHtml(linkedWork.title)}
                   </button>`
                : `<span class="badge">Marco histórico de referência</span>`
            }
          </article>
        `;
      })
      .join('');
  }

  function bindEvents() {
    els.filters?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tl-period]');
      if (!btn) return;
      selectedPeriod = btn.getAttribute('data-tl-period');
      render();
    });

    els.track?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tl-open-work]');
      if (!btn) return;
      onOpenReader(btn.getAttribute('data-tl-open-work'));
    });
  }

  bindEvents();
  render();

  return { render };
}
