/**
 * Leitor Imersivo por Capítulos — Instituto Philip Schaff
 * Leitura em texto corrido com temas de acessibilidade, controle tipográfico,
 * sumário lateral, Modo Foco, citação ABNT e download de PDF.
 */

import { PERIODS } from '../data/corpus.js?v=20261218i';
import { escapeHtml, generateAbntCitations, copyToClipboard } from '../utils/abnt.js?v=20261218i';

const STORAGE_KEY_PREFIX = 'ips_reader_chapter_v1_';

export function createReaderView({ getAllWorks, getWorkById, onOpenCitation, onNotify }) {
  const state = {
    workId: null,
    chapterId: null,
    tocOpen: true,
    focusMode: false,
    bookCache: new Map(),
    renderToken: 0
  };

  const els = {
    section: document.getElementById('view-leitor'),
    progressBar: document.getElementById('reader-progress-bar'),
    workSelect: document.getElementById('reader-work-select'),
    chapterSelect: document.getElementById('reader-chapter-select'),
    toggleTocBtn: document.getElementById('btn-toggle-toc'),
    focusModeBtn: document.getElementById('btn-focus-mode'),
    citeBtn: document.getElementById('btn-reader-cite'),
    pdfBtn: document.getElementById('btn-reader-pdf'),
    printBtn: document.getElementById('btn-reader-print'),
    layout: document.getElementById('reader-layout'),
    paper: document.getElementById('reader-paper'),
    tocList: document.getElementById('toc-panel-list'),
    tocCount: document.getElementById('toc-panel-count'),
    closeTocBtn: document.getElementById('btn-close-toc-panel')
  };

  function getPeriodName(periodId) {
    return PERIODS.find((p) => p.id === periodId)?.label || periodId;
  }

  function saveLastChapter(workId, chapterId) {
    try {
      localStorage.setItem(STORAGE_KEY_PREFIX + workId, chapterId);
    } catch {
      // Ignora erro de storage bloqueado
    }
  }

  function loadLastChapter(workId) {
    try {
      return localStorage.getItem(STORAGE_KEY_PREFIX + workId);
    } catch {
      return null;
    }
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
          `<option value="${escapeHtml(w.id)}" ${w.id === state.workId ? 'selected' : ''}>${escapeHtml(w.title)}</option>`
      )
      .join('');
  }

  function populateChapterControls(bookData) {
    const chapters = bookData?.chapters || [];
    if (els.chapterSelect) {
      els.chapterSelect.disabled = !chapters.length;
      els.chapterSelect.innerHTML = chapters
        .map(
          (ch) =>
            `<option value="${escapeHtml(ch.id)}" ${ch.id === state.chapterId ? 'selected' : ''}>${ch.index}. ${escapeHtml(ch.shortTitle || ch.title)}</option>`
        )
        .join('');
    }

    if (els.tocCount) {
      els.tocCount.textContent = `${chapters.length} ${chapters.length === 1 ? 'seção' : 'seções'}`;
    }

    if (els.tocList) {
      if (!chapters.length) {
        els.tocList.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Nenhum capítulo disponível.</p>';
        return;
      }

      els.tocList.innerHTML = `
        <ol class="toc-list">
          ${chapters
            .map((ch) => {
              const isCurrent = ch.id === state.chapterId;
              const pageRange = ch.startPage === ch.endPage
                ? `p. ${ch.startPage}`
                : `pp. ${ch.startPage}–${ch.endPage}`;
              return `
                <li>
                  <button
                    type="button"
                    class="toc-item ${isCurrent ? 'is-active' : ''}"
                    data-toc-chapter="${escapeHtml(ch.id)}"
                    aria-current="${isCurrent ? 'true' : 'false'}"
                  >
                    <span class="toc-item-num">${String(ch.index).padStart(2, '0')}</span>
                    <span class="toc-item-body">
                      <span class="toc-item-title">${escapeHtml(ch.shortTitle || ch.title)}</span>
                      <span class="toc-item-pages">${escapeHtml(pageRange)}</span>
                    </span>
                  </button>
                </li>
              `;
            })
            .join('')}
        </ol>
      `;
    }
  }

  function setTocOpen(isOpen) {
    state.tocOpen = isOpen;
    els.layout?.classList.toggle('notes-collapsed', !isOpen);
    els.toggleTocBtn?.setAttribute('aria-pressed', String(isOpen));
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

  async function fetchBookData(work) {
    if (state.bookCache.has(work.id)) {
      return state.bookCache.get(work.id);
    }
    const url = `${work.bookDataPath}?v=20261218i`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Falha ao carregar texto da obra (${res.status})`);
    }
    const data = await res.json();
    state.bookCache.set(work.id, data);
    return data;
  }

  function renderBlocksHtml(blocks = []) {
    return blocks
      .map((block) => {
        const text = escapeHtml(block.text || '');
        if (!text) return '';
        if (block.type === 'h2') return `<h3 class="book-subheading-major">${text}</h3>`;
        if (block.type === 'h3') return `<h4 class="book-subheading">${text}</h4>`;
        return `<p>${text}</p>`;
      })
      .join('');
  }

  function renderChapterContent(work, bookData, chapter, { scrollToTop = false } = {}) {
    state.chapterId = chapter.id;
    saveLastChapter(work.id, chapter.id);
    populateChapterControls(bookData);

    const chapters = bookData.chapters || [];
    const curIdx = chapters.findIndex((c) => c.id === chapter.id);
    const prevChapter = curIdx > 0 ? chapters[curIdx - 1] : null;
    const nextChapter = curIdx >= 0 && curIdx < chapters.length - 1 ? chapters[curIdx + 1] : null;

    const abnt = generateAbntCitations(work);
    const pageRange = chapter.startPage === chapter.endPage
      ? `p. ${chapter.startPage}`
      : `pp. ${chapter.startPage}–${chapter.endPage}`;
    const pdfChapterHref = work.pdf?.path ? `${work.pdf.path}#page=${chapter.startPage}` : null;

    if (els.paper) {
      els.paper.innerHTML = `
        <header class="reader-edition-header">
          <div class="work-card-meta">
            <span class="badge">${escapeHtml(getPeriodName(work.period))}</span>
            <span class="badge badge-lang">Original: ${escapeHtml(work.languageLabel || work.language)}</span>
            ${work.pdf?.pages ? `<span class="badge">${escapeHtml(work.pdf.pages)} páginas no PDF</span>` : ''}
            <span class="badge">${chapters.length} seções</span>
          </div>
          <h2>${escapeHtml(work.title)}</h2>
          <p class="reader-original-title" lang="${escapeHtml(work.language || 'und')}">${escapeHtml(work.originalTitle || '')}</p>
          <div class="reader-meta-grid">
            <div>
              <span class="reader-meta-label">Autor</span>
              <strong>${escapeHtml(work.author)}</strong>
            </div>
            <div>
              <span class="reader-meta-label">Edição Digital</span>
              <span>${escapeHtml(work.translator || 'Instituto Philip Schaff')}</span>
            </div>
            <div>
              <span class="reader-meta-label">Fonte de Referência</span>
              <span>${escapeHtml(work.sourceEdition || 'Edição em domínio público')}</span>
            </div>
          </div>
        </header>

        <div class="book-chapter-shell">
          <div class="book-chapter-head">
            <span class="kicker">Seção ${chapter.index} de ${chapters.length} · ${escapeHtml(pageRange)} do PDF</span>
            <h2 class="book-chapter-title" id="active-chapter-title">${escapeHtml(chapter.title)}</h2>
            ${
              pdfChapterHref
                ? `<div class="book-chapter-links">
                    <a class="book-pdf-jump" href="${escapeHtml(pdfChapterHref)}" target="_blank" rel="noopener noreferrer">
                      Abrir esta seção no PDF original (p. ${escapeHtml(chapter.startPage)}) ↗
                    </a>
                  </div>`
                : ''
            }
          </div>

          <div class="book-prose" lang="pt-BR">
            ${renderBlocksHtml(chapter.blocks)}
          </div>

          <nav class="chapter-nav" aria-label="Navegação entre capítulos">
            ${
              prevChapter
                ? `<button type="button" class="btn btn-secondary chapter-nav-btn" data-jump-chapter="${escapeHtml(prevChapter.id)}">
                    ← Anterior: ${escapeHtml(prevChapter.shortTitle || prevChapter.title)}
                  </button>`
                : '<span></span>'
            }
            ${
              nextChapter
                ? `<button type="button" class="btn btn-primary chapter-nav-btn chapter-nav-next" data-jump-chapter="${escapeHtml(nextChapter.id)}">
                    Próximo: ${escapeHtml(nextChapter.shortTitle || nextChapter.title)} →
                  </button>`
                : `<a href="#catalogo" class="btn btn-secondary chapter-nav-btn chapter-nav-next">Voltar ao acervo</a>`
            }
          </nav>
        </div>

        <section class="reader-abnt-box" aria-labelledby="reader-abnt-heading">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div>
              <span class="kicker">Referência Acadêmica</span>
              <h3 id="reader-abnt-heading" style="margin-top:0.25rem;">Como citar esta obra (ABNT NBR 6023:2018)</h3>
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

      els.paper.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-jump-chapter');
          const nextCh = chapters.find((c) => c.id === targetId);
          if (nextCh) {
            renderChapterContent(work, bookData, nextCh, { scrollToTop: true });
          }
        });
      });
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    updateReadingProgress();
  }

  async function renderWork(workId, chapterId = null) {
    const works = getAllWorks();
    const work = getWorkById(workId) || works[0];

    if (!work) {
      state.workId = null;
      state.chapterId = null;
      populateWorkSelect();
      if (els.citeBtn) els.citeBtn.disabled = true;
      if (els.printBtn) els.printBtn.disabled = true;
      if (els.pdfBtn) els.pdfBtn.hidden = true;
      if (els.paper) {
        els.paper.innerHTML = `
          <div class="empty-state" style="border:none;padding:2.5rem 1rem;">
            <span class="kicker">Leitor Imersivo</span>
            <h2 style="margin-top:0.5rem;">Nenhuma obra carregada no momento</h2>
            <p style="max-width:54ch;margin:0.75rem auto 1.4rem;color:var(--text-secondary);">
              Selecione uma obra disponível no acervo do Instituto Philip Schaff para iniciar a leitura.
            </p>
            <a href="#catalogo" class="btn btn-primary">Voltar ao Acervo</a>
          </div>
        `;
      }
      if (els.progressBar) els.progressBar.style.width = '0%';
      return;
    }

    const token = ++state.renderToken;
    state.workId = work.id;
    populateWorkSelect();
    setTocOpen(state.tocOpen);

    if (els.citeBtn) els.citeBtn.disabled = false;
    if (els.printBtn) els.printBtn.disabled = false;
    if (els.pdfBtn) {
      if (work.pdf?.path) {
        els.pdfBtn.hidden = false;
        els.pdfBtn.href = work.pdf.path;
        els.pdfBtn.setAttribute('download', '');
      } else {
        els.pdfBtn.hidden = true;
      }
    }

    if (!state.bookCache.has(work.id)) {
      if (els.chapterSelect) {
        els.chapterSelect.disabled = true;
        els.chapterSelect.innerHTML = '<option value="">Carregando capítulos…</option>';
      }
      if (els.tocCount) els.tocCount.textContent = 'Carregando…';
      if (els.tocList) {
        els.tocList.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Carregando sumário da obra…</p>';
      }
      if (els.paper) {
        els.paper.innerHTML = `
          <div class="reader-loading" role="status" aria-live="polite">
            <span class="kicker">Preparando leitura</span>
            <h2>${escapeHtml(work.title)}</h2>
            <p>Carregando os capítulos desta edição para leitura acessível…</p>
          </div>
        `;
      }
    }

    try {
      const bookData = await fetchBookData(work);
      if (token !== state.renderToken) return;

      const chapters = bookData.chapters || [];
      if (!chapters.length) {
        throw new Error('Nenhum capítulo encontrado nesta edição.');
      }

      const remembered = loadLastChapter(work.id);
      const targetChapter =
        chapters.find((c) => c.id === chapterId) ||
        chapters.find((c) => c.id === remembered) ||
        chapters[0];

      renderChapterContent(work, bookData, targetChapter, { scrollToTop: false });
    } catch (err) {
      if (token !== state.renderToken) return;
      if (els.chapterSelect) {
        els.chapterSelect.disabled = true;
        els.chapterSelect.innerHTML = '<option value="">Indisponível</option>';
      }
      if (els.tocCount) els.tocCount.textContent = '0 seções';
      if (els.tocList) {
        els.tocList.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Sumário indisponível no momento.</p>';
      }
      if (els.paper) {
        els.paper.innerHTML = `
          <div class="empty-state" style="border:none;padding:2.5rem 1rem;">
            <span class="kicker">Aviso de carregamento</span>
            <h2 style="margin-top:0.5rem;">Não foi possível carregar o texto no leitor</h2>
            <p style="max-width:54ch;margin:0.75rem auto 1.4rem;color:var(--text-secondary);">
              ${escapeHtml(err?.message || 'Tente recarregar a página ou abrir a edição em PDF.')}
            </p>
            ${
              work.pdf?.path
                ? `<a href="${escapeHtml(work.pdf.path)}" class="btn btn-primary">Abrir PDF completo</a>`
                : ''
            }
          </div>
        `;
      }
    }
  }

  function updateReadingProgress() {
    if (!els.progressBar || !els.section?.classList.contains('is-active')) return;
    const docEl = document.documentElement;
    const scrollTop = window.scrollY || docEl.scrollTop;
    const maxScroll = docEl.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    els.progressBar.style.width = `${pct.toFixed(1)}%`;
  }

  function bindEvents() {
    els.workSelect?.addEventListener('change', (e) => {
      const nextId = e.target.value;
      window.location.hash = `#leitor/${encodeURIComponent(nextId)}`;
    });

    els.chapterSelect?.addEventListener('change', (e) => {
      const chapterId = e.target.value;
      const work = getWorkById(state.workId);
      const bookData = state.bookCache.get(state.workId);
      const chapter = bookData?.chapters?.find((c) => c.id === chapterId);
      if (work && bookData && chapter) {
        renderChapterContent(work, bookData, chapter, { scrollToTop: true });
      }
    });

    els.tocList?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toc-chapter]');
      if (!btn) return;
      const chapterId = btn.getAttribute('data-toc-chapter');
      const work = getWorkById(state.workId);
      const bookData = state.bookCache.get(state.workId);
      const chapter = bookData?.chapters?.find((c) => c.id === chapterId);
      if (work && bookData && chapter) {
        renderChapterContent(work, bookData, chapter, { scrollToTop: true });
      }
    });

    els.toggleTocBtn?.addEventListener('click', () => {
      setTocOpen(!state.tocOpen);
    });

    els.closeTocBtn?.addEventListener('click', () => {
      setTocOpen(false);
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

    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.focusMode) {
        setFocusMode(false);
      }
    });
  }

  bindEvents();

  return {
    openWork(workId, chapterId = null) {
      renderWork(workId, chapterId);
    },
    getCurrentWorkId() {
      return state.workId;
    },
    exitFocusMode() {
      if (state.focusMode) setFocusMode(false);
    }
  };
}
