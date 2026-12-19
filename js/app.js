/**
 * Aplicação Principal — Instituto Philip Schaff
 * Roteamento por hash, coordenação de catálogo/leitor/sobre,
 * modal acessível de citações ABNT e notificações via ARIA live region.
 */

import { CORPUS_WORKS } from './data/corpus.js?v=20261218i';
import { CORPUS_ARTICLES } from './data/articles.js?v=20261218l';
import { createA11yManager } from './utils/a11y.js?v=20261217c';
import { generateAbntCitations, copyToClipboard } from './utils/abnt.js?v=20261218l';
import { createCatalogView } from './views/catalog.js?v=20261218n';
import { createArticlesView } from './views/articles.js?v=20261218n';
import { createReaderView } from './views/reader.js?v=20261218l';

const VIEWS = ['inicio', 'catalogo', 'artigos', 'leitor', 'sobre'];
const catalogWorks = CORPUS_WORKS.filter((work) => !work.hideFromCatalog);
const allItems = [...CORPUS_WORKS, ...CORPUS_ARTICLES];
const readerWorks = allItems.filter((work) => Boolean(work.bookDataPath || work.segments?.length));

document.addEventListener('DOMContentLoaded', () => {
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

  function getCatalogWorks() {
    return catalogWorks;
  }

  function getAllArticles() {
    return CORPUS_ARTICLES;
  }

  function getWorkById(id) {
    return allItems.find((w) => w.id === id) || null;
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

  createCatalogView({
    getAllWorks: getCatalogWorks,
    onOpenReader: navigateToReader,
    onOpenCitation: openCitationModal
  });

  createArticlesView({
    getAllArticles,
    onOpenReader: navigateToReader,
    onOpenCitation: openCitationModal
  });

  const readerView = createReaderView({
    getAllWorks: () => readerWorks,
    getWorkById: (id) => readerWorks.find((work) => work.id === id),
    onOpenCitation: openCitationModal,
    onNotify: showToast
  });

  // Menu lateral retrátil (Drawer estilo YouTube)
  const drawerToggleBtn = document.getElementById('btn-drawer-toggle');
  const drawerCloseBtn = document.getElementById('btn-drawer-close');
  const sideDrawer = document.getElementById('side-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const mainContent = document.getElementById('conteudo-principal');
  const catalogSection = document.getElementById('view-catalogo');
  const catalogDetails = catalogSection?.querySelectorAll('[data-catalog-detail]');

  function setDrawerOpen(isOpen, { restoreFocus = false } = {}) {
    if (!sideDrawer || !drawerBackdrop) return;
    if (isOpen) {
      // Fecha o painel de acessibilidade se estiver aberto
      const a11yPanel = document.getElementById('a11y-menu-panel');
      const a11yBtn = document.getElementById('btn-a11y-menu');
      if (a11yPanel && !a11yPanel.hidden) {
        a11yPanel.hidden = true;
        a11yBtn?.setAttribute('aria-expanded', 'false');
      }
      drawerBackdrop.hidden = false;
      sideDrawer.hidden = false;
      // Força reflow para a transição deslizar suavemente a partir de translateX(-100%)
      void sideDrawer.offsetWidth;
      drawerBackdrop.classList.add('is-open');
      sideDrawer.classList.add('is-open');
      sideDrawer.setAttribute('aria-hidden', 'false');
      drawerToggleBtn?.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      drawerCloseBtn?.focus();
    } else {
      sideDrawer.classList.remove('is-open');
      drawerBackdrop.classList.remove('is-open');
      sideDrawer.setAttribute('aria-hidden', 'true');
      drawerToggleBtn?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
      setTimeout(() => {
        if (!sideDrawer.classList.contains('is-open')) {
          drawerBackdrop.hidden = true;
          sideDrawer.hidden = true;
        }
      }, 240);
      if (restoreFocus) drawerToggleBtn?.focus();
    }
  }

  drawerToggleBtn?.addEventListener('click', () => {
    const willOpen = !sideDrawer?.classList.contains('is-open');
    setDrawerOpen(willOpen);
  });

  drawerCloseBtn?.addEventListener('click', () => {
    setDrawerOpen(false, { restoreFocus: true });
  });

  drawerBackdrop?.addEventListener('click', () => {
    setDrawerOpen(false, { restoreFocus: true });
  });

  sideDrawer?.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link?.hash === window.location.hash) setDrawerOpen(false, { restoreFocus: true });
  });

  document.querySelector('.skip-link')?.addEventListener('click', (event) => {
    event.preventDefault();
    mainContent?.focus();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sideDrawer?.classList.contains('is-open')) {
      setDrawerOpen(false, { restoreFocus: true });
    }
  });

  // Roteador por hash
  function applyRoute({ focusContent = false } = {}) {
    const rawHash = window.location.hash.slice(1);
    const [routeRaw, paramRaw, chapterRaw] = rawHash.split('/');
    const anchor = document.getElementById(rawHash);
    const catalogTarget = catalogSection?.contains(anchor) ? anchor : null;
    const viewName = VIEWS.includes(routeRaw) ? routeRaw : (catalogTarget ? 'catalogo' : 'inicio');
    const param = paramRaw ? decodeURIComponent(paramRaw) : null;
    const chapterParam = chapterRaw ? decodeURIComponent(chapterRaw) : null;

    if (viewName !== 'leitor') {
      readerView.exitFocusMode();
    }

    catalogDetails?.forEach((detail) => {
      detail.hidden = !detail.contains(catalogTarget);
    });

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
      const targetId = param || readerView.getCurrentWorkId() || readerWorks[0]?.id;
      readerView.openWork(targetId, chapterParam);
    }

    setDrawerOpen(false);
    if (catalogTarget) {
      catalogTarget.focus({ preventScroll: true });
      catalogTarget.scrollIntoView({ block: 'start' });
    } else {
      if (focusContent) mainContent?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  // Carrossel de citações sobre a importância da história da Igreja (página inicial)
  function initHomeQuoteCarousel() {
    const carousel = document.getElementById('home-quote-carousel');
    const track = document.getElementById('quote-carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (!carousel || !track) return;

    const slides = track.querySelectorAll('.quote-slide');
    const total = slides.length;
    if (total < 2) return;

    const NORMAL_INTERVAL_MS = 6000;
    const MANUAL_INTERVAL_MS = 15000;
    let current = 0;
    let timerId = null;
    let touchStartX = null;

    function goTo(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
    }

    function stopAuto() {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext(delayMs = NORMAL_INTERVAL_MS) {
      stopAuto();
      if (document.hidden) return;
      timerId = setTimeout(() => {
        timerId = null;
        const homeActive = document.getElementById('view-inicio')?.classList.contains('is-active');
        if (homeActive && !document.hidden) {
          goTo(current + 1);
        }
        scheduleNext(NORMAL_INTERVAL_MS);
      }, delayMs);
    }

    prevBtn?.addEventListener('click', () => {
      goTo(current - 1);
      scheduleNext(MANUAL_INTERVAL_MS);
    });

    nextBtn?.addEventListener('click', () => {
      goTo(current + 1);
      scheduleNext(MANUAL_INTERVAL_MS);
    });

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(current - 1);
        scheduleNext(MANUAL_INTERVAL_MS);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(current + 1);
        scheduleNext(MANUAL_INTERVAL_MS);
      }
    });

    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0]?.clientX ?? null;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? current + 1 : current - 1);
        scheduleNext(MANUAL_INTERVAL_MS);
      }
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else scheduleNext(NORMAL_INTERVAL_MS);
    });

    goTo(0);
    scheduleNext(NORMAL_INTERVAL_MS);
  }

  initHomeQuoteCarousel();

  window.addEventListener('hashchange', () => applyRoute({ focusContent: true }));
  applyRoute();
});
