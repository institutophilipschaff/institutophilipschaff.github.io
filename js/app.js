/**
 * Aplicação Principal — Instituto Philip Schaff (Traduções de História da Igreja)
 * Roteamento por hash, coordenação de catálogo/leitor/linha do tempo/estúdio,
 * modal acessível de citações ABNT e notificações via ARIA live region.
 */

import { CORPUS_WORKS } from './data/corpus.js';
import { createA11yManager } from './utils/a11y.js';
import { generateAbntCitations, copyToClipboard } from './utils/abnt.js';
import { createCatalogView } from './views/catalog.js';
import { createTimelineView } from './views/timeline.js';
import { createReaderView } from './views/reader.js';
import { createStudioView } from './views/studio.js';

const CUSTOM_WORKS_KEY = 'ips_custom_works_v1';

const VIEWS = ['catalogo', 'linha-do-tempo', 'leitor', 'estudio', 'sobre'];

function loadCustomWorks() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CUSTOM_WORKS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomWorks(list) {
  try {
    localStorage.setItem(CUSTOM_WORKS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

document.addEventListener('DOMContentLoaded', () => {
  let customWorks = loadCustomWorks();
  let lastFocusedBeforeModal = null;
  let activeCitation = null;

  const toastRegion = document.getElementById('toast-region');
  const srAnnouncer = document.getElementById('sr-announcer');

  function announce(message) {
    if (!srAnnouncer) return;
    srAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      srAnnouncer.textContent = message;
    });
  }

  function showToast(message) {
    announce(message);
    if (!toastRegion) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  function getAllWorks() {
    const customIds = new Set(customWorks.map((w) => w.id));
    return [...customWorks, ...CORPUS_WORKS.filter((w) => !customIds.has(w.id))];
  }

  function getWorkById(id) {
    return getAllWorks().find((w) => w.id === id) || null;
  }

  // Inicializa gerenciador de acessibilidade (4 temas + tipografia + escala + espaçamento)
  createA11yManager({ onAnnounce: showToast });

  // Modal de Citação ABNT
  const abntModal = document.getElementById('abnt-modal');
  const abntModalTitle = document.getElementById('abnt-modal-title');
  const abntCloseBtn = document.getElementById('abnt-modal-close');
  const abntTabs = document.querySelectorAll('[data-abnt-tab]');
  const abntPanels = document.querySelectorAll('[data-abnt-panel]');

  function setAbntTab(tabName) {
    abntTabs.forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.getAttribute('data-abnt-tab') === tabName));
    });
    abntPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute('data-abnt-panel') !== tabName;
    });
  }

  function openCitationModal(workId) {
    const work = getWorkById(workId);
    if (!work || !abntModal) return;
    activeCitation = generateAbntCitations(work);
    lastFocusedBeforeModal = document.activeElement;

    if (abntModalTitle) abntModalTitle.textContent = `Citação ABNT — ${work.title}`;
    const fullOut = document.getElementById('abnt-full-output');
    if (fullOut) fullOut.innerHTML = activeCitation.fullHtml;

    const parenOut = document.getElementById('abnt-intext-parenthetical');
    if (parenOut) parenOut.textContent = activeCitation.inTextParenthetical;

    const narrOut = document.getElementById('abnt-intext-narrative');
    if (narrOut) narrOut.textContent = activeCitation.inTextNarrative;

    const bibOut = document.getElementById('abnt-bibtex-output');
    if (bibOut) bibOut.textContent = activeCitation.bibtex;

    setAbntTab('full');
    abntModal.classList.add('is-open');
    abntModal.setAttribute('aria-hidden', 'false');
    abntCloseBtn?.focus();
  }

  function closeCitationModal() {
    if (!abntModal) return;
    abntModal.classList.remove('is-open');
    abntModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  abntTabs.forEach((tab) => {
    tab.addEventListener('click', () => setAbntTab(tab.getAttribute('data-abnt-tab')));
  });

  abntCloseBtn?.addEventListener('click', closeCitationModal);
  abntModal?.addEventListener('click', (e) => {
    if (e.target === abntModal) closeCitationModal();
  });

  document.getElementById('abnt-copy-full-rich')?.addEventListener('click', async () => {
    if (!activeCitation) return;
    const ok = await copyToClipboard({ plain: activeCitation.fullPlain, html: activeCitation.fullHtml });
    showToast(ok ? 'Referência ABNT copiada com formatação (negrito/itálico)!' : 'Falha ao copiar.');
  });

  document.getElementById('abnt-copy-full-plain')?.addEventListener('click', async () => {
    if (!activeCitation) return;
    const ok = await copyToClipboard({ plain: activeCitation.fullPlain });
    showToast(ok ? 'Referência ABNT copiada em texto simples!' : 'Falha ao copiar.');
  });

  document.getElementById('abnt-copy-intext')?.addEventListener('click', async () => {
    if (!activeCitation) return;
    const ok = await copyToClipboard({ plain: activeCitation.inTextParenthetical });
    showToast(ok ? `Citação ${activeCitation.inTextParenthetical} copiada!` : 'Falha ao copiar.');
  });

  document.getElementById('abnt-copy-bibtex')?.addEventListener('click', async () => {
    if (!activeCitation) return;
    const ok = await copyToClipboard({ plain: activeCitation.bibtex });
    showToast(ok ? 'Registro BibTeX copiado!' : 'Falha ao copiar.');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && abntModal?.classList.contains('is-open')) {
      closeCitationModal();
    }
  });

  // Navegação e views
  function navigateToReader(workId) {
    window.location.hash = `#leitor/${encodeURIComponent(workId)}`;
  }

  const catalogView = createCatalogView({
    getAllWorks,
    onOpenReader: navigateToReader,
    onOpenCitation: openCitationModal
  });

  const timelineView = createTimelineView({
    getWorkById,
    onOpenReader: navigateToReader
  });

  const readerView = createReaderView({
    getAllWorks,
    getWorkById,
    onOpenCitation: openCitationModal,
    onNotify: showToast
  });

  createStudioView({
    onPublishCustomWork: (work) => {
      customWorks = [work, ...customWorks.filter((w) => w.id !== work.id)];
      saveCustomWorks(customWorks);
      catalogView.render();
      readerView.refreshList();
      showToast(`Edição "${work.title}" publicada localmente no Catálogo e aberta no Leitor.`);
      navigateToReader(work.id);
    },
    onNotify: showToast
  });

  // Menu mobile
  const mobileNavBtn = document.getElementById('btn-mobile-nav');
  const primaryNav = document.getElementById('primary-nav');

  function closeMobileNav() {
    primaryNav?.classList.remove('is-open');
    mobileNavBtn?.setAttribute('aria-expanded', 'false');
  }

  mobileNavBtn?.addEventListener('click', () => {
    const next = !primaryNav?.classList.contains('is-open');
    primaryNav?.classList.toggle('is-open', next);
    mobileNavBtn.setAttribute('aria-expanded', String(next));
  });

  // Roteador por hash
  function applyRoute() {
    const rawHash = (window.location.hash || '#catalogo').replace(/^#/, '');
    const [routeRaw, paramRaw] = rawHash.split('/');
    const viewName = VIEWS.includes(routeRaw) ? routeRaw : 'catalogo';
    const param = paramRaw ? decodeURIComponent(paramRaw) : null;

    if (viewName !== 'leitor') {
      readerView.exitFocusMode();
    }

    VIEWS.forEach((v) => {
      const sec = document.getElementById(`view-${v}`);
      if (sec) sec.classList.toggle('is-active', v === viewName);
    });

    document.querySelectorAll('[data-nav-view]').forEach((link) => {
      const isCurrent = link.getAttribute('data-nav-view') === viewName;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (viewName === 'leitor') {
      const targetId = param || readerView.getCurrentWorkId() || getAllWorks()[0]?.id;
      readerView.openWork(targetId);
    } else if (viewName === 'linha-do-tempo') {
      timelineView.render();
    }

    closeMobileNav();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  window.addEventListener('hashchange', applyRoute);
  applyRoute();
});
