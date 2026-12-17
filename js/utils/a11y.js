/**
 * Gerenciador de Acessibilidade — Instituto Philip Schaff
 * Controla os 4 temas acessíveis, família tipográfica (Serifa vs. Alta Legibilidade),
 * escala de fonte, espaçamento confortável/dislexia e movimento reduzido.
 */

const STORAGE_KEY = 'ips_a11y_prefs_v1';

export const THEMES = [
  { id: 'editorial', label: 'Papel Editorial', swatch: 'swatch-editorial' },
  { id: 'sepia', label: 'Sépia', swatch: 'swatch-sepia' },
  { id: 'dark', label: 'Noturno', swatch: 'swatch-dark' },
  { id: 'high-contrast', label: 'Alto Contraste', swatch: 'swatch-hc' }
];

const DEFAULT_PREFS = {
  theme: 'editorial',
  fontMode: 'editorial', // 'editorial' | 'legible'
  fontScale: 1,          // 0.9 .. 1.35
  spacing: 'standard',   // 'standard' | 'comfortable' | 'dyslexia'
  reducedMotion: false
};

export function createA11yManager({ onAnnounce }) {
  let prefs = loadPrefs();

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        return { ...DEFAULT_PREFS, ...saved };
      }
    } catch {
      // Ignore storage errors
    }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const prefersHighContrast = window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      ...DEFAULT_PREFS,
      theme: prefersHighContrast ? 'high-contrast' : (prefersDark ? 'dark' : 'editorial'),
      reducedMotion: Boolean(prefersReduced)
    };
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }

  function applyPrefs() {
    const root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme);
    root.setAttribute('data-font-mode', prefs.fontMode);
    root.setAttribute('data-spacing', prefs.spacing);
    root.setAttribute('data-reduced-motion', String(prefs.reducedMotion));
    root.style.setProperty('--font-scale', String(prefs.fontScale));

    // Sync theme buttons
    document.querySelectorAll('[data-theme-select]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-theme-select') === prefs.theme;
      btn.setAttribute('aria-pressed', String(isCurrent));
    });

    // Sync legible font toggle
    const legibleBtn = document.getElementById('btn-font-legible');
    if (legibleBtn) {
      legibleBtn.setAttribute('aria-pressed', String(prefs.fontMode === 'legible'));
    }

    // Sync spacing toggle
    const spacingBtn = document.getElementById('btn-spacing-cycle');
    if (spacingBtn) {
      const labels = {
        standard: 'Espaço: Padrão',
        comfortable: 'Espaço: Amplo',
        dyslexia: 'Espaço: Dislexia'
      };
      spacingBtn.textContent = labels[prefs.spacing] || labels.standard;
      spacingBtn.setAttribute('aria-pressed', String(prefs.spacing !== 'standard'));
    }

    // Sync scale readout
    const scaleReadout = document.getElementById('font-scale-readout');
    if (scaleReadout) {
      scaleReadout.textContent = `${Math.round(prefs.fontScale * 100)}%`;
    }
  }

  function setTheme(themeId) {
    if (!THEMES.some((t) => t.id === themeId)) return;
    prefs.theme = themeId;
    savePrefs();
    applyPrefs();
    const themeObj = THEMES.find((t) => t.id === themeId);
    onAnnounce(`Tema alterado para ${themeObj.label}.`);
  }

  function stepFontScale(delta) {
    const next = Math.min(1.35, Math.max(0.9, Number((prefs.fontScale + delta).toFixed(2))));
    prefs.fontScale = next;
    savePrefs();
    applyPrefs();
    onAnnounce(`Tamanho da fonte ajustado para ${Math.round(next * 100)}%.`);
  }

  function resetFontScale() {
    prefs.fontScale = 1;
    savePrefs();
    applyPrefs();
    onAnnounce('Tamanho da fonte restaurado para 100%.');
  }

  function toggleLegibleFont() {
    prefs.fontMode = prefs.fontMode === 'legible' ? 'editorial' : 'legible';
    savePrefs();
    applyPrefs();
    onAnnounce(
      prefs.fontMode === 'legible'
        ? 'Tipografia de alta legibilidade (Atkinson Hyperlegible) ativada.'
        : 'Tipografia editorial serifada restaurada.'
    );
  }

  function cycleSpacing() {
    const order = ['standard', 'comfortable', 'dyslexia'];
    const next = order[(order.indexOf(prefs.spacing) + 1) % order.length];
    prefs.spacing = next;
    savePrefs();
    applyPrefs();
    const names = {
      standard: 'padrão',
      comfortable: 'confortável',
      dyslexia: 'ampliado para dislexia'
    };
    onAnnounce(`Espaçamento de leitura alterado para ${names[next]}.`);
  }

  function bindEvents() {
    const menuBtn = document.getElementById('btn-a11y-menu');
    const menuPanel = document.getElementById('a11y-menu-panel');
    const closeBtn = document.getElementById('btn-a11y-close');

    function setMenuOpen(isOpen, { restoreFocus = false } = {}) {
      if (!menuBtn || !menuPanel) return;
      menuPanel.hidden = !isOpen;
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        // Fecha menu lateral se estiver aberto para evitar sobreposição
        const sideDrawer = document.getElementById('side-drawer');
        const backdrop = document.getElementById('drawer-backdrop');
        const drawerBtn = document.getElementById('btn-drawer-toggle');
        if (sideDrawer?.classList.contains('is-open')) {
          sideDrawer.classList.remove('is-open');
          sideDrawer.setAttribute('aria-hidden', 'true');
          sideDrawer.hidden = true;
          backdrop?.classList.remove('is-open');
          if (backdrop) backdrop.hidden = true;
          drawerBtn?.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('drawer-open');
        }
      } else if (restoreFocus) {
        menuBtn.focus();
      }
    }

    menuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = Boolean(menuPanel?.hidden);
      setMenuOpen(willOpen);
    });

    closeBtn?.addEventListener('click', () => {
      setMenuOpen(false, { restoreFocus: true });
    });

    document.addEventListener('click', (e) => {
      if (!menuPanel || menuPanel.hidden) return;
      if (!menuPanel.contains(e.target) && !menuBtn?.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuPanel && !menuPanel.hidden) {
        setMenuOpen(false, { restoreFocus: true });
      }
    });

    document.querySelectorAll('[data-theme-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTheme(btn.getAttribute('data-theme-select'));
      });
    });

    document.getElementById('btn-font-dec')?.addEventListener('click', () => stepFontScale(-0.1));
    document.getElementById('btn-font-reset')?.addEventListener('click', resetFontScale);
    document.getElementById('btn-font-inc')?.addEventListener('click', () => stepFontScale(0.1));
    document.getElementById('btn-font-legible')?.addEventListener('click', toggleLegibleFont);
    document.getElementById('btn-spacing-cycle')?.addEventListener('click', cycleSpacing);
  }

  applyPrefs();
  bindEvents();

  return {
    getPrefs: () => ({ ...prefs }),
    setTheme,
    stepFontScale,
    toggleLegibleFont,
    cycleSpacing
  };
}
