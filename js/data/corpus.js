/**
 * Corpus editorial do Instituto Philip Schaff
 *
 * Acervo dedicado às obras de Philip Schaff (1819–1893) e a textos paralelos
 * à sua produção acadêmica.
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

export const BOOK_CATEGORIES = [
  { id: 'historia-da-igreja', label: 'História da Igreja' },
  { id: 'cristologia-apologetica', label: 'Cristologia & Apologética' },
  { id: 'teologia-eclesiologia', label: 'Teologia & Eclesiologia' }
];

export const CORPUS_WORKS = [
  {
    id: 'historia-da-igreja-crista-vol-1',
    title: 'História da Igreja Cristã, Volume I: O Cristianismo Apostólico',
    originalTitle: 'History of the Christian Church, Volume I: Apostolic Christianity',
    author: 'Philip Schaff',
    authorAbnt: 'SCHAFF, Philip',
    authorInText: 'SCHAFF',
    year: 1882,
    yearDisplay: '1882',
    period: 'igreja-primitiva',
    category: 'historia-da-igreja',
    categoryLabel: 'História da Igreja',
    language: 'en',
    languageLabel: 'Inglês',
    translator: 'Instituto Philip Schaff',
    sourceEdition: 'Philip Schaff, History of the Christian Church, Volume I: Apostolic Christianity, A.D. 1–100 (Nova York: Charles Scribner’s Sons, ed. rev. 1882 / 1910; CCEL).',
    summary: 'Primeiro volume da coleção de oito volumes, sobre as origens do cristianismo e a era apostólica (1–100 d.C.). Edição consolidada em português brasileiro.',
    tags: ['Cristianismo primitivo', 'Pentecostes', 'Igreja apostólica', 'História da Igreja', 'Português'],
    bookDataPath: 'assets/books/historia-da-igreja-crista-vol-1.json',
    pdf: {
      path: 'assets/documents/historia-da-igreja-crista-vol-1.pdf',
      pages: 872
    }
  },
  {
    id: 'a-pessoa-de-cristo',
    title: 'A Pessoa de Cristo: O milagre da história',
    originalTitle: 'The Person of Christ: The Miracle of History',
    author: 'Philip Schaff',
    authorAbnt: 'SCHAFF, Philip',
    authorInText: 'SCHAFF',
    year: 1866,
    yearDisplay: '1866',
    period: 'era-moderna',
    category: 'cristologia-apologetica',
    categoryLabel: 'Cristologia & Apologética',
    language: 'en',
    languageLabel: 'Inglês',
    translator: 'Instituto Philip Schaff',
    sourceEdition: 'Philip Schaff, The Person of Christ: The Miracle of History, with a Reply to Strauss and Renan, and a Collection of Testimonies of Unbelievers (Nova York, 1866).',
    summary: 'Tratado apologético e cristológico de Philip Schaff com resposta a Strauss e Renan e coletânea de testemunhos de incrédulos. Edição consolidada em português brasileiro (ref. Nova York, 1866).',
    tags: ['Cristologia', 'Philip Schaff', 'Strauss', 'Renan', 'Apologética', 'Português'],
    bookDataPath: 'assets/books/a-pessoa-de-cristo.json',
    pdf: {
      path: 'assets/documents/a-pessoa-de-cristo.pdf',
      pages: 189
    }
  },
  {
    id: 'o-principio-do-protestantismo',
    title: 'O Princípio do Protestantismo (Edição Integral)',
    originalTitle: 'The Principle of Protestantism (Das Princip des Protestantismus)',
    author: 'Philip Schaff',
    authorAbnt: 'SCHAFF, Philip',
    authorInText: 'SCHAFF',
    year: 1845,
    yearDisplay: '1845',
    period: 'era-moderna',
    category: 'teologia-eclesiologia',
    categoryLabel: 'Teologia & Eclesiologia',
    language: 'en',
    languageLabel: 'Inglês',
    translator: 'Instituto Philip Schaff',
    sourceEdition: 'Philip Schaff, The Principle of Protestantism, trad. inglesa de John W. Nevin (1845), org. Bard Thompson e George H. Bricker (Lancaster Series on the Mercersburg Theology, vol. I, United Church Press, 1964).',
    summary: 'Texto integral do tratado inaugural de Philip Schaff (1845), acompanhado da introdução de John W. Nevin e do aparato editorial da Lancaster Series (1964), em edição brasileira revista.',
    tags: ['Philip Schaff', 'John W. Nevin', 'Teologia de Mercersburg', 'Reforma', 'Eclesiologia', 'Português'],
    bookDataPath: 'assets/books/o-principio-do-protestantismo.json',
    pdf: {
      path: 'assets/documents/o-principio-do-protestantismo.pdf',
      pages: 205
    }
  }
];
