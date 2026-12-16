/**
 * Estúdio do Tradutor — Instituto Philip Schaff
 * Bancada completa para preparação de edições bilíngues, inserção de caracteres clássicos,
 * notas críticas clicáveis, prévia em tempo real, citação ABNT e exportação JSON/Markdown.
 */

import { PERIODS, LANGUAGES } from '../data/corpus.js';
import { escapeHtml, generateAbntCitations, copyToClipboard } from '../utils/abnt.js';
import { formatTranslationWithNotes } from './reader.js';

const DRAFT_STORAGE_KEY = 'ips_studio_draft_v1';

const CLASSICAL_CHARS = [
  '§', '—', '«', '»', '†',
  'α', 'β', 'γ', 'δ', 'ε', 'η', 'θ', 'λ', 'μ', 'π', 'ρ', 'σ', 'τ', 'φ', 'χ', 'ψ', 'ω',
  'ά', 'έ', 'ή', 'ί', 'ό', 'ύ', 'ώ', 'ἀ', 'ἁ', 'ἐ', 'ἑ', 'ὀ', 'ὁ',
  'ā', 'ē', 'ī', 'ō', 'ū', 'æ', 'œ', 'ä', 'ö', 'ü', 'ß'
];

const SAMPLE_DRAFT = {
  id: 'inacio-romanos-4',
  title: 'Epístola aos Romanos: O Trigo de Deus (Cap. IV)',
  originalTitle: 'Πρὸς Ῥωμαίους (Κεφ. Δʹ)',
  author: 'Inácio de Antioquia',
  authorAbnt: 'INÁCIO DE ANTIOQUIA',
  year: 110,
  yearDisplay: 'c. 107–110 d.C.',
  period: 'igreja-primitiva',
  language: 'grc',
  translator: 'Tradutor Colaborador — Estúdio IPS',
  sourceEdition: 'Texto grego segundo M. W. Holmes, The Apostolic Fathers (3ª ed., 2007).',
  summary: 'Escrita a caminho do martírio em Roma, esta passagem clássica apresenta a metáfora eucarística de Inácio como "trigo de Deus" moído para tornar-se pão puro de Cristo.',
  segments: [
    {
      num: '4.1',
      original: 'Ἐγὼ γράφω πάσαις ταῖς ἐκκλησίαις καὶ ἐντέλλομαι πᾶσιν, ὅτι ἐγὼ ἑκὼν ὑπὲρ Θεοῦ ἀποθνῄσκω, ἐάνπερ ὑμεῖς μὴ κωλύσητε. Παρακαλῶ ὑμᾶς, μὴ εὔνοια ἄκαιρος γένησθέ μοι.',
      translation: 'Eu escrevo a todas as igrejas e a todos recomendo que morro de livre vontade por Deus, contanto que vós não me impeçais. Suplico-vos que não vos torneis para mim uma benevolência inoportuna.[1]'
    },
    {
      num: '4.1b',
      original: 'Ἄφετέ με θηρίων εἶναι βοράν, δι’ ὧν ἔνεστιν Θεοῦ ἐπιτυχεῖν. Σῖτός εἰμι Θεοῦ, καὶ δι’ ὀδόντων θηρίων ἀλήθομαι, ἵνα καθαρὸς ἄρτος εὑρεθῶ τοῦ Χριστοῦ.',
      translation: 'Deixai-me ser alimento das feras, por meio das quais me é dado alcançar a Deus. Sou trigo de Deus, e sou moído pelos dentes das feras, para que eu seja achado pão puro de Cristo.[2]'
    }
  ],
  notes: [
    {
      id: 1,
      type: 'Contexto Histórico',
      lemma: 'benevolência inoportuna',
      text: 'Inácio temia que membros influentes da igreja de Roma interviessem junto às autoridades imperiais para obter seu indulto e privá-lo do testemunho do martírio.'
    },
    {
      id: 2,
      type: 'Nota Teológica',
      lemma: 'pão puro de Cristo (καθαρὸς ἄρτος)',
      text: 'Linguagem marcadamente eucarística que liga o martírio à comunhão com o sacrifício de Cristo, tema recorrente nas sete cartas autênticas de Inácio.'
    }
  ]
};

function createBlankDraft() {
  return {
    id: 'nova-traducao-ips',
    title: '',
    originalTitle: '',
    author: '',
    authorAbnt: '',
    year: 350,
    yearDisplay: '',
    period: 'era-patristica',
    language: 'la',
    translator: '',
    sourceEdition: '',
    summary: '',
    segments: [
      { num: '1', original: '', translation: '' }
    ],
    notes: []
  };
}

export function createStudioView({ onPublishCustomWork, onNotify }) {
  let draft = loadDraft();
  let lastFocusedInput = null;
  let activePreviewNote = null;

  const els = {
    form: document.getElementById('studio-meta-form'),
    charBar: document.getElementById('studio-char-bar'),
    segmentsContainer: document.getElementById('studio-segments-list'),
    notesContainer: document.getElementById('studio-notes-list'),
    previewContent: document.getElementById('studio-preview-content'),
    previewAbnt: document.getElementById('studio-preview-abnt'),
    previewNoteBox: document.getElementById('studio-preview-note-box'),
    wordStats: document.getElementById('studio-word-stats'),
    importInput: document.getElementById('studio-import-file')
  };

  function loadDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || 'null');
      if (saved && Array.isArray(saved.segments)) return saved;
    } catch {
      // ignore
    }
    return structuredClone(SAMPLE_DRAFT);
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore
    }
  }

  function slugify(str) {
    return (str || 'traducao-estudio')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'traducao-estudio';
  }

  function buildWorkObject() {
    const langObj = LANGUAGES.find((l) => l.code === draft.language);
    return {
      id: draft.id?.trim() || slugify(draft.title),
      title: draft.title?.trim() || 'Edição em Preparação (Sem Título)',
      originalTitle: draft.originalTitle?.trim() || '',
      author: draft.author?.trim() || 'Autor a definir',
      authorAbnt: draft.authorAbnt?.trim() || '',
      year: Number(draft.year) || 0,
      yearDisplay: draft.yearDisplay?.trim() || (draft.year ? String(draft.year) : 's.d.'),
      period: draft.period || 'era-patristica',
      language: draft.language || 'la',
      languageLabel: langObj ? langObj.label : draft.language,
      translator: draft.translator?.trim() || 'Tradutor Colaborador',
      sourceEdition: draft.sourceEdition?.trim() || 'Preparado no Estúdio do Tradutor (IPS)',
      summary: draft.summary?.trim() || 'Edição bilíngue preparada no Estúdio do Tradutor dos Institutos Philip Schaff.',
      tags: ['Estúdio do Tradutor'],
      isCustom: true,
      segments: draft.segments.map((s, idx) => ({
        num: s.num?.trim() || String(idx + 1),
        original: s.original || '',
        translation: s.translation || ''
      })),
      notes: draft.notes.map((n, idx) => ({
        id: Number(n.id) || idx + 1,
        type: n.type || 'Nota Filológica',
        lemma: n.lemma || '',
        text: n.text || ''
      }))
    };
  }

  function renderCharBar() {
    if (!els.charBar) return;
    els.charBar.innerHTML =
      `<span class="a11y-label" style="margin-right:0.35rem;">Caracteres clássicos:</span>` +
      CLASSICAL_CHARS.map(
        (ch) => `<button type="button" class="char-btn" data-insert-char="${escapeHtml(ch)}" title="Inserir ${escapeHtml(ch)}">${escapeHtml(ch)}</button>`
      ).join('');
  }

  function syncMetaInputsFromDraft() {
    const fields = ['title', 'originalTitle', 'author', 'authorAbnt', 'year', 'yearDisplay', 'period', 'language', 'translator', 'sourceEdition', 'summary'];
    fields.forEach((key) => {
      const input = document.getElementById(`studio-${key}`);
      if (input) input.value = draft[key] ?? '';
    });
  }

  function renderSegmentsEditor() {
    if (!els.segmentsContainer) return;
    els.segmentsContainer.innerHTML = draft.segments
      .map(
        (seg, idx) => `
          <div class="studio-segment-card" data-seg-idx="${idx}">
            <div class="studio-segment-head">
              <div style="display:flex;align-items:center;gap:0.5rem;">
                <label class="field-label" style="margin:0;" for="seg-num-${idx}">Seção §</label>
                <input id="seg-num-${idx}" type="text" class="input" style="width:92px;min-height:36px;padding:0.25rem 0.5rem;" data-seg-field="num" data-seg-idx="${idx}" value="${escapeHtml(seg.num)}" />
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm" data-insert-note-marker="${idx}" title="Insere o próximo marcador de nota [n] e cria a nota correspondente">+ Inserir Nota [n]</button>
                <button type="button" class="btn btn-ghost btn-sm" data-move-seg="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="Mover seção para cima">↑</button>
                <button type="button" class="btn btn-ghost btn-sm" data-move-seg="${idx}" data-dir="1" ${idx === draft.segments.length - 1 ? 'disabled' : ''} aria-label="Mover seção para baixo">↓</button>
                <button type="button" class="btn btn-ghost btn-sm" data-remove-seg="${idx}" ${draft.segments.length <= 1 ? 'disabled' : ''} aria-label="Remover seção">Remover</button>
              </div>
            </div>
            <div class="studio-segment-cols">
              <div>
                <label class="field-label" for="seg-orig-${idx}">Texto Original</label>
                <textarea id="seg-orig-${idx}" class="textarea" data-seg-field="original" data-seg-idx="${idx}" lang="${escapeHtml(draft.language)}" placeholder="Cole ou transcreva o texto na língua original...">${escapeHtml(seg.original)}</textarea>
              </div>
              <div>
                <label class="field-label" for="seg-trans-${idx}">Tradução (PT-BR)</label>
                <textarea id="seg-trans-${idx}" class="textarea" data-seg-field="translation" data-seg-idx="${idx}" lang="pt-BR" placeholder="Redija a tradução em português (use [1], [2] para notas)...">${escapeHtml(seg.translation)}</textarea>
              </div>
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderNotesEditor() {
    if (!els.notesContainer) return;
    if (!draft.notes.length) {
      els.notesContainer.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Nenhuma nota crítica adicionada. Clique em <strong>+ Inserir Nota [n]</strong> em uma seção ou em <strong>Adicionar Nota</strong> abaixo.</p>`;
      return;
    }
    const noteTypes = ['Nota Filológica', 'Contexto Histórico', 'Nota Teológica', 'Referência Bíblica', 'Variante Textual'];
    els.notesContainer.innerHTML = draft.notes
      .map(
        (n, idx) => `
          <div class="studio-note-row" data-note-idx="${idx}">
            <div style="padding-top:0.5rem;"><span class="note-num">${n.id}</span></div>
            <div>
              <label class="sr-only" for="studio-note-type-${idx}">Tipo da nota ${n.id}</label>
              <select id="studio-note-type-${idx}" class="select" style="min-height:38px;padding:0.3rem 0.5rem;font-size:0.84rem;" data-note-field="type" data-note-idx="${idx}">
                ${noteTypes.map((t) => `<option value="${escapeHtml(t)}" ${n.type === t ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}
              </select>
              <label class="sr-only" for="studio-note-lemma-${idx}">Termo de referência da nota ${n.id}</label>
              <input id="studio-note-lemma-${idx}" type="text" class="input" style="margin-top:0.4rem;min-height:36px;padding:0.3rem 0.5rem;font-size:0.84rem;" placeholder="Lema / expressão" data-note-field="lemma" data-note-idx="${idx}" value="${escapeHtml(n.lemma || '')}" />
            </div>
            <div>
              <label class="sr-only" for="studio-note-text-${idx}">Texto da nota ${n.id}</label>
              <textarea id="studio-note-text-${idx}" class="textarea" style="min-height:82px;font-size:0.88rem;" placeholder="Comentário crítico ou histórico..." data-note-field="text" data-note-idx="${idx}">${escapeHtml(n.text || '')}</textarea>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-remove-note="${idx}" aria-label="Remover nota ${n.id}">✕</button>
          </div>
        `
      )
      .join('');
  }

  function renderPreview() {
    const work = buildWorkObject();
    const abnt = generateAbntCitations(work);

    if (els.wordStats) {
      const origWords = work.segments.map((s) => s.original).join(' ').trim().split(/\s+/).filter(Boolean).length;
      const transWords = work.segments.map((s) => s.translation).join(' ').trim().split(/\s+/).filter(Boolean).length;
      els.wordStats.textContent = `${work.segments.length} seções • ${origWords} palavras no original • ${transWords} palavras na tradução • ${work.notes.length} notas`;
    }

    if (els.previewContent) {
      els.previewContent.innerHTML = `
        <div style="margin-bottom:1rem;padding-bottom:0.85rem;border-bottom:1px solid var(--border-hairline);">
          <div class="work-card-meta">
            <span class="badge">${escapeHtml(work.yearDisplay)}</span>
            <span class="badge badge-lang">${escapeHtml(work.languageLabel)}</span>
          </div>
          <h3 style="margin-bottom:0.2rem;">${escapeHtml(work.title)}</h3>
          ${work.originalTitle ? `<p class="work-card-original" style="margin:0;" lang="${escapeHtml(work.language)}">${escapeHtml(work.originalTitle)}</p>` : ''}
        </div>
        <div>
          ${work.segments
            .map(
              (seg) => `
                <div class="parallel-row" style="grid-template-columns:42px minmax(0,1fr) minmax(0,1fr);gap:0.75rem;padding:0.75rem 0.4rem;">
                  <div class="segment-num">§${escapeHtml(seg.num)}</div>
                  <p class="segment-original" style="font-size:0.95rem;padding-right:0.75rem;" lang="${escapeHtml(work.language)}">${escapeHtml(seg.original || '—')}</p>
                  <p class="segment-translation" style="font-size:0.95rem;" lang="pt-BR">${formatTranslationWithNotes(seg.translation || '—', work.notes, 'studio')}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;
    }

    if (els.previewNoteBox) {
      if (activePreviewNote) {
        const note = work.notes.find((n) => Number(n.id) === Number(activePreviewNote));
        if (note) {
          els.previewNoteBox.hidden = false;
          els.previewNoteBox.innerHTML = `
            <div class="note-card is-active" style="margin-top:0.85rem;">
              <div class="note-card-head">
                <span><strong>Nota [${note.id}]</strong> — ${escapeHtml(note.type)}</span>
                <button type="button" class="btn btn-ghost btn-sm" id="studio-close-note-preview">Fechar</button>
              </div>
              ${note.lemma ? `<span class="note-lemma">“${escapeHtml(note.lemma)}”</span>` : ''}
              <p class="note-body" style="margin:0;">${escapeHtml(note.text || 'Nota ainda sem texto.')}</p>
            </div>
          `;
          document.getElementById('studio-close-note-preview')?.addEventListener('click', () => {
            activePreviewNote = null;
            renderPreview();
          });
        } else {
          els.previewNoteBox.hidden = true;
        }
      } else {
        els.previewNoteBox.hidden = true;
      }
    }

    if (els.previewAbnt) {
      els.previewAbnt.innerHTML = abnt.fullHtml;
    }
  }

  function renderAll() {
    syncMetaInputsFromDraft();
    renderSegmentsEditor();
    renderNotesEditor();
    renderPreview();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportMarkdown() {
    const work = buildWorkObject();
    const abnt = generateAbntCitations(work);
    const lines = [
      `# ${work.title}`,
      work.originalTitle ? `*${work.originalTitle}*` : '',
      '',
      `- **Autor:** ${work.author}`,
      `- **Data:** ${work.yearDisplay}`,
      `- **Idioma Original:** ${work.languageLabel}`,
      `- **Tradução e Notas:** ${work.translator}`,
      `- **Fonte:** ${work.sourceEdition}`,
      '',
      '## Texto Bilíngue Paralelo',
      '',
      '| Seção | Original | Tradução (PT-BR) |',
      '| :--- | :--- | :--- |',
      ...work.segments.map(
        (s) =>
          `| § ${s.num} | ${s.original.replace(/\n/g, ' ').replace(/\|/g, '\\|')} | ${s.translation.replace(/\n/g, ' ').replace(/\|/g, '\\|')} |`
      ),
      '',
      '## Notas Críticas',
      '',
      ...work.notes.map((n) => `${n.id}. **(${n.type})** ${n.lemma ? `*${n.lemma}*: ` : ''}${n.text}`),
      '',
      '## Referência ABNT (NBR 6023:2018)',
      '',
      abnt.fullPlain
    ];
    downloadFile(`${work.id}.md`, lines.filter((l) => l !== null).join('\n'), 'text/markdown;charset=utf-8');
    onNotify(`Arquivo Markdown (${work.id}.md) exportado.`);
  }

  function insertAtCursor(el, text) {
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, start) + text + el.value.slice(end);
    el.focus();
    const nextPos = start + text.length;
    el.setSelectionRange(nextPos, nextPos);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function bindEvents() {
    // Populate period & language selects
    const periodSelect = document.getElementById('studio-period');
    if (periodSelect) {
      periodSelect.innerHTML = PERIODS.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.label)}</option>`).join('');
    }
    const langSelect = document.getElementById('studio-language');
    if (langSelect) {
      langSelect.innerHTML = LANGUAGES.map((l) => `<option value="${escapeHtml(l.code)}">${escapeHtml(l.label)}</option>`).join('');
    }

    // Track last focused input for character helper bar
    document.getElementById('view-estudio')?.addEventListener('focusin', (e) => {
      if (e.target.matches('input[type="text"], textarea')) {
        lastFocusedInput = e.target;
      }
    });

    // Metadata updates
    els.form?.addEventListener('input', (e) => {
      const id = e.target.id;
      if (!id || !id.startsWith('studio-')) return;
      const key = id.replace('studio-', '');
      draft[key] = e.target.value;
      if (key === 'title') {
        draft.id = slugify(e.target.value);
      }
      saveDraft();
      renderPreview();
    });

    // Classical characters helper bar
    els.charBar?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-insert-char]');
      if (!btn) return;
      const ch = btn.getAttribute('data-insert-char');
      if (lastFocusedInput) {
        insertAtCursor(lastFocusedInput, ch);
      } else {
        copyToClipboard({ plain: ch });
        onNotify(`Caractere "${ch}" copiado para a área de transferência.`);
      }
    });

    // Segments input & actions
    els.segmentsContainer?.addEventListener('input', (e) => {
      const idx = Number(e.target.getAttribute('data-seg-idx'));
      const field = e.target.getAttribute('data-seg-field');
      if (Number.isNaN(idx) || !field || !draft.segments[idx]) return;
      draft.segments[idx][field] = e.target.value;
      saveDraft();
      renderPreview();
    });

    els.segmentsContainer?.addEventListener('click', (e) => {
      const insertNoteBtn = e.target.closest('[data-insert-note-marker]');
      if (insertNoteBtn) {
        const idx = Number(insertNoteBtn.getAttribute('data-insert-note-marker'));
        const nextId = draft.notes.reduce((m, n) => Math.max(m, Number(n.id) || 0), 0) + 1;
        draft.notes.push({ id: nextId, type: 'Nota Filológica', lemma: '', text: '' });
        const ta = document.getElementById(`seg-trans-${idx}`);
        if (ta) {
          insertAtCursor(ta, `[${nextId}]`);
        } else {
          draft.segments[idx].translation += `[${nextId}]`;
        }
        saveDraft();
        renderNotesEditor();
        renderPreview();
        document.getElementById(`studio-note-text-${draft.notes.length - 1}`)?.focus();
        return;
      }

      const moveBtn = e.target.closest('[data-move-seg]');
      if (moveBtn) {
        const idx = Number(moveBtn.getAttribute('data-move-seg'));
        const dir = Number(moveBtn.getAttribute('data-dir'));
        const target = idx + dir;
        if (target >= 0 && target < draft.segments.length) {
          [draft.segments[idx], draft.segments[target]] = [draft.segments[target], draft.segments[idx]];
          saveDraft();
          renderSegmentsEditor();
          renderPreview();
        }
        return;
      }

      const remBtn = e.target.closest('[data-remove-seg]');
      if (remBtn && draft.segments.length > 1) {
        const idx = Number(remBtn.getAttribute('data-remove-seg'));
        draft.segments.splice(idx, 1);
        saveDraft();
        renderSegmentsEditor();
        renderPreview();
      }
    });

    // Notes input & removal
    els.notesContainer?.addEventListener('input', (e) => {
      const idx = Number(e.target.getAttribute('data-note-idx'));
      const field = e.target.getAttribute('data-note-field');
      if (Number.isNaN(idx) || !field || !draft.notes[idx]) return;
      draft.notes[idx][field] = e.target.value;
      saveDraft();
      renderPreview();
    });

    els.notesContainer?.addEventListener('click', (e) => {
      const remBtn = e.target.closest('[data-remove-note]');
      if (!remBtn) return;
      const idx = Number(remBtn.getAttribute('data-remove-note'));
      draft.notes.splice(idx, 1);
      saveDraft();
      renderNotesEditor();
      renderPreview();
    });

    // Preview clickable note refs
    els.previewContent?.addEventListener('click', (e) => {
      const refBtn = e.target.closest('.note-ref');
      if (!refBtn) return;
      activePreviewNote = Number(refBtn.getAttribute('data-note-id'));
      renderPreview();
    });

    // Toolbar buttons
    document.getElementById('studio-add-segment')?.addEventListener('click', () => {
      draft.segments.push({ num: String(draft.segments.length + 1), original: '', translation: '' });
      saveDraft();
      renderSegmentsEditor();
      renderPreview();
    });

    document.getElementById('studio-add-note')?.addEventListener('click', () => {
      const nextId = draft.notes.reduce((m, n) => Math.max(m, Number(n.id) || 0), 0) + 1;
      draft.notes.push({ id: nextId, type: 'Nota Filológica', lemma: '', text: '' });
      saveDraft();
      renderNotesEditor();
      renderPreview();
    });

    document.getElementById('studio-load-sample')?.addEventListener('click', () => {
      draft = structuredClone(SAMPLE_DRAFT);
      activePreviewNote = null;
      saveDraft();
      renderAll();
      onNotify('Exemplo editorial (Inácio de Antioquia — Epístola aos Romanos) carregado.');
    });

    document.getElementById('studio-new-blank')?.addEventListener('click', () => {
      draft = createBlankDraft();
      activePreviewNote = null;
      saveDraft();
      renderAll();
      onNotify('Novo rascunho em branco iniciado.');
    });

    document.getElementById('studio-publish-reader')?.addEventListener('click', () => {
      const work = buildWorkObject();
      onPublishCustomWork(work);
    });

    document.getElementById('studio-export-json')?.addEventListener('click', () => {
      const work = buildWorkObject();
      downloadFile(`${work.id}.json`, JSON.stringify(work, null, 2), 'application/json;charset=utf-8');
      onNotify(`Edição exportada em JSON (${work.id}.json).`);
    });

    document.getElementById('studio-export-md')?.addEventListener('click', exportMarkdown);

    document.getElementById('studio-copy-abnt')?.addEventListener('click', async () => {
      const abnt = generateAbntCitations(buildWorkObject());
      const ok = await copyToClipboard({ plain: abnt.fullPlain, html: abnt.fullHtml });
      onNotify(ok ? 'Citação ABNT do rascunho copiada!' : 'Não foi possível copiar.');
    });

    document.getElementById('studio-import-trigger')?.addEventListener('click', () => {
      els.importInput?.click();
    });

    els.importInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || !Array.isArray(parsed.segments)) {
          throw new Error('Formato inválido');
        }
        draft = { ...createBlankDraft(), ...parsed };
        saveDraft();
        renderAll();
        onNotify(`Arquivo "${file.name}" importado com sucesso.`);
      } catch {
        onNotify('Não foi possível importar o JSON. Verifique se o arquivo segue o esquema do Estúdio.');
      } finally {
        e.target.value = '';
      }
    });
  }

  renderCharBar();
  bindEvents();
  renderAll();

  return { renderAll };
}
