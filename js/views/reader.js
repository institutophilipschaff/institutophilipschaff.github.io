/**
 * Leitor Imersivo com Texto Paralelo Bilíngue, Notas Clicáveis e Citação ABNT
 * Instituto Philip Schaff — Traduções de História da Igreja
 */

import { PERIODS } from '../data/corpus.js';
import { escapeHtml, generateAbntCitations, copyToClipboard } from '../utils/abnt.js';

export function formatTranslationWithNotes(text, notes = [], prefix = 'reader') {
  const escaped = escapeHtml(text || '');
  return escaped.replace(/\[(\d+)\]/g, (match, numStr) => {
    const id = Number(numStr);
    const note = notes.find((n) => Number(n.id) === id);
    if (!note) return match;
    const label = `Abrir nota crítica ${id}: ${note.lemma || note.type || 'Nota'}`;
    return `<button type="button" class="note-ref" id="${prefix}-note-ref-${id}" data-note-id="${id}" aria-expanded="false" aria-controls="${prefix}-note-card-${id}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${id}</button>`;
  });
}

export function createReaderView({ getAllWorks, getWorkById, onOpenCitation, onNotify }) {
  const state = {
    workId: null,
    mode: 'parallel', // 'parallel' | 'translation' | 'original'
    notesOpen: true,
    activeNoteId: null,
    focusMode: false
  };

  const els = {
    section: document.getElementById('view-leitor'),
    progressBar: document.getElementById('reader-progress-bar'),
    workSelect: document.getElementById('reader-work-select'),
    modeButtons: document.querySelectorAll('[data-reader-mode]'),
    toggleNotesBtn: document.getElementById('btn-toggle-notes'),
    focusModeBtn: document.getElementById('btn-focus-mode'),
    citeBtn: document.getElementById('btn-reader-cite'),
    printBtn: document.getElementById('btn-reader-print'),
    layout: document.getElementById('reader-layout'),
    paper: document.getElementById('reader-paper'),
    notesList: document.getElementById('notes-panel-list'),
    notesCount: document.getElementById('notes-panel-count'),
    closeNotesBtn: document.getElementById('btn-close-notes-panel')
  };

  function getPeriodName(periodId) {
    return PERIODS.find((p) => p.id === periodId)?.label || periodId;
  }

  function populateWorkSelect() {
    if (!els.workSelect) return;
    const works = getAllWorks();
    if (!works.length) {
      els.workSelect.innerHTML = '<option value="">Nenhuma obra publicada</option>';
      els.workSelect.disabled = true;
      return;
    }
    els.workSelect.disabled = false;
    els.workSelect.innerHTML = works
      .map(
        (w) =>
          `<option value="${escapeHtml(w.id)}" ${w.id === state.workId ? 'selected' : ''}>${escapeHtml(w.yearDisplay)} — ${escapeHtml(w.title)}</option>`
      )
      .join('');
  }

  function setMode(mode) {
    state.mode = mode;
    if (els.paper) els.paper.setAttribute('data-mode', mode);
    els.modeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-reader-mode') === mode));
    });
  }

  function setNotesOpen(isOpen) {
    state.notesOpen = isOpen;
    els.layout?.classList.toggle('notes-collapsed', !isOpen);
    els.toggleNotesBtn?.setAttribute('aria-pressed', String(isOpen));
  }

  function setFocusMode(isFocused) {
    state.focusMode = isFocused;
    document.body.classList.toggle('focus-mode', isFocused);
    if (els.focusModeBtn) {
      els.focusModeBtn.setAttribute('aria-pressed', String(isFocused));
      els.focusModeBtn.textContent = isFocused ? 'Sair do Modo Foco' : 'Modo Foco';
    }
    if (isFocused) {
      onNotify('Modo Foco ativado. Pressione Esc ou clique em "Sair do Modo Foco" para voltar.');
    }
  }

  function selectNote(noteId, { scrollIntoPanel = true } = {}) {
    const id = Number(noteId);
    state.activeNoteId = id;
    if (!state.notesOpen) setNotesOpen(true);

    // Update inline ref buttons
    els.paper?.querySelectorAll('.note-ref').forEach((btn) => {
      const isMatch = Number(btn.getAttribute('data-note-id')) === id;
      btn.setAttribute('aria-expanded', String(isMatch));
      btn.closest('.parallel-row')?.classList.toggle('is-highlighted', isMatch);
    });

    // Update cards in notes panel
    let targetCard = null;
    els.notesList?.querySelectorAll('.note-card').forEach((card) => {
      const isMatch = Number(card.getAttribute('data-note-card')) === id;
      card.classList.toggle('is-active', isMatch);
      if (isMatch) targetCard = card;
    });

    if (targetCard && scrollIntoPanel) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      targetCard.focus({ preventScroll: true });
    }
  }

  function renderWork(workId) {
    const works = getAllWorks();
    const work = getWorkById(workId) || works[0];

    if (!work) {
      state.workId = null;
      state.activeNoteId = null;
      populateWorkSelect();
      if (els.citeBtn) els.citeBtn.disabled = true;
      if (els.printBtn) els.printBtn.disabled = true;
      if (els.paper) {
        els.paper.innerHTML = `
          <div class="empty-state" style="border:none;padding:2.5rem 1rem;">
            <span class="kicker">Leitor Bilíngue</span>
            <h2 style="margin-top:0.5rem;">Nenhuma obra carregada no momento</h2>
            <p style="max-width:54ch;margin:0.75rem auto 1.4rem;color:var(--text-secondary);">
              O catálogo oficial está vazio aguardando a publicação das primeiras traduções validadas. Você já pode redigir e testar edições bilíngues com notas clicáveis e citação ABNT diretamente no Estúdio do Tradutor.
            </p>
            <a href="#estudio" class="btn btn-primary">Abrir Estúdio do Tradutor</a>
          </div>
        `;
      }
      if (els.notesCount) els.notesCount.textContent = '0 notas';
      if (els.notesList) {
        els.notesList.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">As notas críticas da obra selecionada aparecerão aqui.</p>`;
      }
      if (els.progressBar) els.progressBar.style.width = '0%';
      return;
    }

    if (els.citeBtn) els.citeBtn.disabled = false;
    if (els.printBtn) els.printBtn.disabled = false;

    state.workId = work.id;
    state.activeNoteId = null;
    populateWorkSelect();
    setMode(state.mode);
    setNotesOpen(state.notesOpen);

    const abnt = generateAbntCitations(work);
    const notes = work.notes || [];

    if (els.paper) {
      els.paper.innerHTML = `
        <header class="reader-edition-header">
          <div class="work-card-meta">
            <span class="badge">${escapeHtml(getPeriodName(work.period))}</span>
            <span class="badge badge-lang">${escapeHtml(work.languageLabel || work.language)}</span>
            <span class="badge">${escapeHtml(work.yearDisplay || '')}</span>
          </div>
          <h2>${escapeHtml(work.title)}</h2>
          <p class="reader-original-title" lang="${escapeHtml(work.language || 'und')}">${escapeHtml(work.originalTitle || '')}</p>
          <div class="reader-meta-grid">
            <div>
              <span class="reader-meta-label">Autor / Origem</span>
              <strong>${escapeHtml(work.author)}</strong>
            </div>
            <div>
              <span class="reader-meta-label">Tradução e Notas</span>
              <span>${escapeHtml(work.translator || 'Equipe Editorial dos Institutos Philip Schaff')}</span>
            </div>
            <div>
              <span class="reader-meta-label">Fonte de Referência</span>
              <span>${escapeHtml(work.sourceEdition || 'Edição crítica em domínio público')}</span>
            </div>
          </div>
        </header>

        <div class="parallel-header" aria-hidden="true">
          <span>Seção</span>
          <span class="col-original">Texto Original (${escapeHtml(work.languageLabel || work.language)})</span>
          <span class="col-translation">Tradução em Português</span>
        </div>

        <div class="parallel-body" role="region" aria-label="Texto bilíngue paralelo">
          ${(work.segments || [])
            .map(
              (seg) => `
                <div class="parallel-row" data-segment="${escapeHtml(seg.num)}">
                  <div class="segment-num" aria-label="Seção ${escapeHtml(seg.num)}">§ ${escapeHtml(seg.num)}</div>
                  <p class="segment-original" lang="${escapeHtml(work.language || 'und')}">${escapeHtml(seg.original)}</p>
                  <p class="segment-translation" lang="pt-BR">${formatTranslationWithNotes(seg.translation, notes, 'reader')}</p>
                </div>
              `
            )
            .join('')}
        </div>

        <section class="reader-endnotes" aria-labelledby="reader-endnotes-heading">
          <h3 id="reader-endnotes-heading">Aparato Crítico e Notas da Edição (${notes.length})</h3>
          ${
            notes.length
              ? `<ol class="endnotes-list">
                  ${notes
                    .map(
                      (n) => `
                        <li class="endnote-item">
                          <div><span class="note-num">${n.id}</span></div>
                          <div>
                            <span class="badge">${escapeHtml(n.type || 'Nota')}</span>
                            ${n.lemma ? `<strong style="margin-left:0.4rem;">${escapeHtml(n.lemma)}:</strong>` : ''}
                            <span>${escapeHtml(n.text)}</span>
                          </div>
                        </li>
                      `
                    )
                    .join('')}
                </ol>`
              : `<p style="color:var(--text-muted);margin-top:0.5rem;">Esta edição ainda não possui notas críticas registradas.</p>`
          }
        </section>

        <section class="reader-abnt-box" aria-labelledby="reader-abnt-heading">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div>
              <span class="kicker">Referência Acadêmica</span>
              <h3 id="reader-abnt-heading" style="margin-top:0.25rem;">Como citar esta tradução (ABNT NBR 6023:2018)</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-reader-copy-abnt">Copiar ABNT</button>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-reader-more-cite">Ver BibTeX e Autor-Data</button>
            </div>
          </div>
          <div class="abnt-output-card">${abnt.fullHtml}</div>
          <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">
            Citação no corpo do texto (NBR 10520): <code>${escapeHtml(abnt.inTextParenthetical)}</code>
          </p>
        </section>
      `;

      document.getElementById('btn-reader-copy-abnt')?.addEventListener('click', async () => {
        const ok = await copyToClipboard({ plain: abnt.fullPlain, html: abnt.fullHtml });
        onNotify(ok ? 'Referência ABNT copiada com formatação!' : 'Não foi possível copiar automaticamente.');
      });

      document.getElementById('btn-reader-more-cite')?.addEventListener('click', () => {
        onOpenCitation(work.id);
      });
    }

    // Render lateral notes panel
    if (els.notesCount) {
      els.notesCount.textContent = `${notes.length} ${notes.length === 1 ? 'nota' : 'notas'}`;
    }

    if (els.notesList) {
      if (!notes.length) {
        els.notesList.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Nenhuma nota crítica cadastrada para esta obra.</p>`;
      } else {
        els.notesList.innerHTML = notes
          .map(
            (n) => `
              <article class="note-card" id="reader-note-card-${n.id}" data-note-card="${n.id}" tabindex="-1">
                <div class="note-card-head">
                  <span class="note-num" aria-hidden="true">${n.id}</span>
                  <span class="badge">${escapeHtml(n.type || 'Nota')}</span>
                </div>
                ${n.lemma ? `<span class="note-lemma">“${escapeHtml(n.lemma)}”</span>` : ''}
                <p class="note-body">${escapeHtml(n.text)}</p>
                <button type="button" class="btn btn-ghost btn-sm" data-back-to-ref="${n.id}">
                  ↑ Voltar ao trecho [${n.id}]
                </button>
              </article>
            `
          )
          .join('');
      }
    }

    updateScrollProgress();
  }

  function updateScrollProgress() {
    if (!els.progressBar || !els.section || !els.section.classList.contains('is-active')) return;
    const rect = els.paper?.getBoundingClientRect();
    if (!rect) return;
    const total = Math.max(1, els.paper.offsetHeight - window.innerHeight * 0.6);
    const scrolled = Math.max(0, -rect.top + 120);
    const pct = Math.min(100, Math.max(0, Math.round((scrolled / total) * 100)));
    els.progressBar.style.width = `${pct}%`;
  }

  function bindEvents() {
    els.workSelect?.addEventListener('change', (e) => {
      const id = e.target.value;
      window.location.hash = `#leitor/${encodeURIComponent(id)}`;
    });

    els.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.getAttribute('data-reader-mode'));
      });
    });

    els.toggleNotesBtn?.addEventListener('click', () => {
      setNotesOpen(!state.notesOpen);
    });

    els.closeNotesBtn?.addEventListener('click', () => {
      setNotesOpen(false);
    });

    els.focusModeBtn?.addEventListener('click', () => {
      setFocusMode(!state.focusMode);
    });

    els.citeBtn?.addEventListener('click', () => {
      if (state.workId) onOpenCitation(state.workId);
    });

    els.printBtn?.addEventListener('click', () => {
      window.print();
    });

    els.paper?.addEventListener('click', (e) => {
      const refBtn = e.target.closest('.note-ref');
      if (!refBtn) return;
      selectNote(refBtn.getAttribute('data-note-id'), { scrollIntoPanel: true });
    });

    els.notesList?.addEventListener('click', (e) => {
      const backBtn = e.target.closest('[data-back-to-ref]');
      if (backBtn) {
        const id = backBtn.getAttribute('data-back-to-ref');
        const refEl = document.getElementById(`reader-note-ref-${id}`);
        if (refEl) {
          refEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          refEl.focus();
        }
        return;
      }
      const card = e.target.closest('[data-note-card]');
      if (card) {
        selectNote(card.getAttribute('data-note-card'), { scrollIntoPanel: false });
      }
    });

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.focusMode) {
        setFocusMode(false);
      }
    });
  }

  bindEvents();

  return {
    openWork: renderWork,
    refreshList: populateWorkSelect,
    exitFocusMode: () => state.focusMode && setFocusMode(false),
    getCurrentWorkId: () => state.workId
  };
}
