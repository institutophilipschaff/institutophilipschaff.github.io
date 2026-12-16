/**
 * Corpus editorial dos Institutos Philip Schaff
 *
 * Catálogo dedicado às obras de Philip Schaff (1819–1893) e a textos paralelos
 * à sua produção acadêmica, mantido limpo para receber exclusivamente
 * documentos e traduções validados pela equipe editorial.
 *
 * Esquema de cada obra a adicionar em CORPUS_WORKS:
 * {
 *   id: 'slug-unico',
 *   title: 'Título da Edição em Português',
 *   originalTitle: 'Título no Idioma Original',
 *   author: 'Philip Schaff (ou autor paralelo)',
 *   authorAbnt: 'SCHAFF, Philip',
 *   authorInText: 'SCHAFF',
 *   year: 1858,
 *   yearDisplay: '1858',
 *   century: 'Século XIX',
 *   period: 'igreja-primitiva' | 'era-patristica' | 'idade-media' | 'reforma' | 'era-moderna',
 *   language: 'en' | 'de' | 'fr' | 'pt',
 *   languageLabel: 'Inglês',
 *   translator: 'Nome do Tradutor',
 *   sourceEdition: 'Referência da edição original conferida',
 *   summary: 'Sinopse editorial',
 *   tags: ['Tag 1', 'Tag 2'],
 *   segments: [{ num: '1', original: '...', translation: '...[1]' }],
 *   notes: [{ id: 1, type: 'Nota Editorial', lemma: '...', text: '...' }]
 * }
 */

export const PERIODS = [
  { id: 'igreja-primitiva', label: 'Igreja Primitiva (séc. I–III)', short: 'Séc. I–III' },
  { id: 'era-patristica', label: 'Era Patrística e Concílios (séc. IV–V)', short: 'Séc. IV–V' },
  { id: 'idade-media', label: 'Idade Média (séc. VI–XV)', short: 'Séc. VI–XV' },
  { id: 'reforma', label: 'Reforma Protestante (séc. XVI)', short: 'Séc. XVI' },
  { id: 'era-moderna', label: 'Era Moderna & Obra de Schaff (séc. XVII–XIX)', short: 'Séc. XVII–XIX' }
];

export const LANGUAGES = [
  { code: 'en', label: 'Inglês', short: 'Inglês' },
  { code: 'de', label: 'Alemão', short: 'Alemão' },
  { code: 'fr', label: 'Francês', short: 'Francês' },
  { code: 'pt', label: 'Português', short: 'Português' }
];

export const CORPUS_WORKS = [];
