/**
 * Gerador de Referências e Citações ABNT (NBR 6023:2018 e NBR 10520:2023)
 * Instituto Philip Schaff — Traduções de História da Igreja
 */

const PT_MONTHS_ABNT = [
  'jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.',
  'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'
];

export const SITE_BASE_URL = 'https://institutophilipschaff.github.io';

export function formatAbntAccessDate(date = new Date()) {
  const day = date.getDate();
  const month = PT_MONTHS_ABNT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function deriveAbntAuthor(work) {
  if (work.authorAbnt && work.authorAbnt.trim()) return work.authorAbnt.trim();
  const raw = (work.author || 'AUTOR DESCONHECIDO').trim();
  const parts = raw.split(/\s+/);
  if (parts.length === 1) return parts[0].toUpperCase();
  const last = parts.pop().toUpperCase();
  return `${last}, ${parts.join(' ')}`;
}

function deriveInTextAuthor(work) {
  if (work.authorInText && work.authorInText.trim()) return work.authorInText.trim();
  const abnt = deriveAbntAuthor(work);
  return abnt.split(',')[0].trim().toUpperCase();
}

function splitTitleSubtitle(title = '') {
  const idx = title.indexOf(':');
  if (idx === -1) return { main: title.trim(), sub: '' };
  return {
    main: title.slice(0, idx).trim(),
    sub: title.slice(idx + 1).trim()
  };
}

export function generateAbntCitations(work, options = {}) {
  const accessDate = formatAbntAccessDate(options.date || new Date());
  const pubYear = options.editionYear || new Date().getFullYear();
  const url = `${SITE_BASE_URL}/#leitor/${encodeURIComponent(work.id || 'rascunho')}`;
  const authorEntry = deriveAbntAuthor(work);
  const inTextAuthor = deriveInTextAuthor(work);
  const translator = work.translator || 'Equipe Editorial do Instituto Philip Schaff';
  const { main, sub } = splitTitleSubtitle(work.title || 'Sem título');

  const titleHtml = sub
    ? `<strong>${escapeHtml(main)}</strong>: ${escapeHtml(sub)}`
    : `<strong>${escapeHtml(main)}</strong>`;
  const titlePlain = sub ? `${main}: ${sub}` : main;

  const isArticle = work.kind === 'article';
  const isBookEdition = Boolean(work.bookDataPath || work.pdf);
  const originalYear = work.year ? String(work.year) : (work.yearDisplay || '');
  const originalInfo = originalYear ? ` (ed. original: ${originalYear})` : '';
  const editionRole = isArticle
    ? 'Tradução integral em português'
    : (isBookEdition ? 'Tradução e edição digital' : 'Tradução bilíngue e notas críticas');
  const journalSegmentHtml = isArticle && work.journal ? ` <em>${escapeHtml(work.journal)}</em>.` : '';
  const journalSegmentPlain = isArticle && work.journal ? ` ${work.journal}.` : '';

  const authorWithDot = authorEntry.endsWith('.') ? authorEntry : `${authorEntry}.`;

  const fullHtml =
    `${escapeHtml(authorWithDot)} ${titleHtml}.${journalSegmentHtml} ` +
    `${editionRole}: ${escapeHtml(translator)}. ` +
    `<em>Instituto Philip Schaff</em>, ${pubYear}${escapeHtml(originalInfo)}. ` +
    `Disponível em: &lt;<a href="${escapeHtml(url)}">${escapeHtml(url)}</a>&gt;. ` +
    `Acesso em: ${escapeHtml(accessDate)}.`;

  const fullPlain =
    `${authorWithDot} ${titlePlain}.${journalSegmentPlain} ` +
    `${editionRole}: ${translator}. ` +
    `Instituto Philip Schaff, ${pubYear}${originalInfo}. ` +
    `Disponível em: ${url}. Acesso em: ${accessDate}.`;

  const inTextParenthetical = isBookEdition
    ? `(${inTextAuthor}, ${pubYear})`
    : `(${inTextAuthor}, ${pubYear}, § ${work.segments?.[0]?.num || '1'})`;
  const inTextNarrative = isBookEdition
    ? `${work.author || inTextAuthor} (${pubYear})`
    : `${work.author || inTextAuthor} (${pubYear}, § ${work.segments?.[0]?.num || '1'})`;

  const bibKey = (work.id || 'schaff_traducao').replace(/[^a-zA-Z0-9_]/g, '_');
  const bibType = isArticle ? 'article' : 'book';
  const bibtex = [
    `@${bibType}{${bibKey}_${pubYear},`,
    `  author       = {${authorEntry}},`,
    `  title        = {${titlePlain}},`,
    ...(isArticle && work.journal ? [`  journal      = {${work.journal}},`] : []),
    `  translator   = {${translator}},`,
    `  publisher    = {Instituto Philip Schaff},`,
    `  year         = {${pubYear}},`,
    `  note         = {Fonte original: ${originalYear || 's.d.'}. Acesso em: ${accessDate}},`,
    `  url          = {${url}}`,
    `}`
  ].join('\n');

  return {
    fullHtml,
    fullPlain,
    inTextParenthetical,
    inTextNarrative,
    bibtex,
    url,
    accessDate
  };
}

export async function copyToClipboard({ plain, html }) {
  try {
    if (html && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      const item = new ClipboardItem({
        'text/plain': new Blob([plain], { type: 'text/plain' }),
        'text/html': new Blob([html], { type: 'text/html' })
      });
      await navigator.clipboard.write([item]);
      return true;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(plain);
      return true;
    }
  } catch {
    // Fallback below
  }

  const ta = document.createElement('textarea');
  ta.value = plain;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}
