/**
 * Corpus editorial dos Institutos Philip Schaff
 *
 * Catálogo mantido limpo para receber exclusivamente documentos e traduções
 * validados pela equipe editorial.
 *
 * Esquema de cada obra a adicionar em CORPUS_WORKS:
 * {
 *   id: 'slug-unico',
 *   title: 'Título da Edição em Português',
 *   originalTitle: 'Título no Idioma Original',
 *   author: 'Autor ou Concílio',
 *   authorAbnt: 'SOBRENOME, Nome',
 *   authorInText: 'SOBRENOME',
 *   year: 325,
 *   yearDisplay: '325 d.C.',
 *   century: 'Século IV',
 *   period: 'igreja-primitiva' | 'era-patristica' | 'idade-media' | 'reforma' | 'era-moderna',
 *   language: 'grc' | 'la' | 'de' | 'en',
 *   languageLabel: 'Grego Patrístico',
 *   translator: 'Nome do Tradutor',
 *   sourceEdition: 'Referência da edição crítica conferida',
 *   summary: 'Sinopse editorial',
 *   tags: ['Tag 1', 'Tag 2'],
 *   segments: [{ num: '1', original: '...', translation: '...[1]' }],
 *   notes: [{ id: 1, type: 'Nota Filológica', lemma: '...', text: '...' }]
 * }
 */

export const PERIODS = [
  { id: 'igreja-primitiva', label: 'Igreja Primitiva (séc. I–III)', short: 'Séc. I–III' },
  { id: 'era-patristica', label: 'Era Patrística e Concílios (séc. IV–V)', short: 'Séc. IV–V' },
  { id: 'idade-media', label: 'Idade Média (séc. VI–XV)', short: 'Séc. VI–XV' },
  { id: 'reforma', label: 'Reforma Protestante (séc. XVI)', short: 'Séc. XVI' },
  { id: 'era-moderna', label: 'Era Moderna (séc. XVII–XIX)', short: 'Séc. XVII–XIX' }
];

export const LANGUAGES = [
  { code: 'grc', label: 'Grego (Koiné / Patrístico)', short: 'Grego' },
  { code: 'la', label: 'Latim Eclesiástico', short: 'Latim' },
  { code: 'de', label: 'Alemão', short: 'Alemão' },
  { code: 'en', label: 'Inglês', short: 'Inglês' }
];

export const CORPUS_WORKS = [];
