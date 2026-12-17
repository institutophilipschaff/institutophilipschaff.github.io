/**
 * Linha do Tempo Histórica — Instituto Philip Schaff
 * Marcos documentais, conciliares e editoriais do século I ao século XIX,
 * conectados diretamente às edições bilíngues do catálogo.
 */

export const TIMELINE_EVENTS = [
  {
    id: 'tl-didaque',
    year: 100,
    yearLabel: 'c. 90–110 d.C.',
    period: 'igreja-primitiva',
    periodLabel: 'Igreja Primitiva',
    title: 'Redação da Didaquê (Ensino dos Doze Apóstolos)',
    location: 'Síria / Palestina',
    description: 'Manual catequético e litúrgico mais antigo fora do cânon neotestamentário. Preserva instruções sobre os Dois Caminhos, o batismo, o jejum e a eucaristia nas comunidades pós-apostólicas.',
    workId: 'didaque-dois-caminhos'
  },
  {
    id: 'tl-diogneto',
    year: 160,
    yearLabel: 'c. 130–200 d.C.',
    period: 'igreja-primitiva',
    periodLabel: 'Igreja Primitiva',
    title: 'Epístola a Diogneto e a Apologética Grega',
    location: 'Alexandria / Ásia Menor',
    description: 'Em meio às perseguições esporádicas do século II, autores como Justino Mártir, Atenágoras e o anônimo autor de Diogneto defendem a fé cristã diante da cultura helenística.',
    workId: 'epistola-a-diogneto'
  },
  {
    id: 'tl-milao',
    year: 313,
    yearLabel: '313 d.C.',
    period: 'era-patristica',
    periodLabel: 'Era Patrística',
    title: 'Édito de Milão e Legalização do Cristianismo',
    location: 'Milão (Império Romano)',
    description: 'Constantino e Licínio concedem liberdade religiosa aos cristãos, encerrando a era das grandes perseguições imperiais e abrindo espaço para a convocação de concílios ecumênicos.',
    workId: null
  },
  {
    id: 'tl-atanasio',
    year: 318,
    yearLabel: 'c. 318 d.C.',
    period: 'era-patristica',
    periodLabel: 'Era Patrística',
    title: 'Atanásio escreve Sobre a Encarnação do Verbo',
    location: 'Alexandria (Egito)',
    description: 'Pouco antes da controvérsia ariana, o jovem Atanásio articula a obra redentora da encarnação e a restauração da imagem divina na humanidade.',
    workId: 'atanasio-encarnacao'
  },
  {
    id: 'tl-niceia',
    year: 325,
    yearLabel: '325 & 381 d.C.',
    period: 'era-patristica',
    periodLabel: 'Era Patrística',
    title: 'Concílios de Niceia (325) e Constantinopla (381)',
    location: 'Niceia / Constantinopla',
    description: 'Definição da fé trinitária clássica com o termo homoousios (consubstancial ao Pai) e promulgação do Símbolo Niceno-Constantinopolitano.',
    workId: 'simbolo-niceno-constantinopolitano'
  },
  {
    id: 'tl-agostinho',
    year: 398,
    yearLabel: 'c. 397–400 d.C.',
    period: 'era-patristica',
    periodLabel: 'Era Patrística',
    title: 'Agostinho de Hipona redige as Confissões',
    location: 'Hipona (Norte da África)',
    description: 'Obra-prima da espiritualidade e da filosofia cristã latina, inaugurando a introspecção autobiográfica diante de Deus e moldando a teologia ocidental por mais de um milênio.',
    workId: 'agostinho-confissoes'
  },
  {
    id: 'tl-calcedonia',
    year: 451,
    yearLabel: '451 d.C.',
    period: 'era-patristica',
    periodLabel: 'Era Patrística',
    title: 'Concílio de Calcedônia',
    location: 'Calcedônia (Bitínia)',
    description: 'A Definição de Calcedônia confessa Cristo em duas naturezas — divina e humana — "sem confusão, sem mudança, sem divisão, sem separação", na unidade de uma só Pessoa.',
    workId: null
  },
  {
    id: 'tl-anselmo',
    year: 1078,
    yearLabel: '1077–1078',
    period: 'idade-media',
    periodLabel: 'Idade Média',
    title: 'Anselmo de Cantuária e o Proslogion',
    location: 'Abadia de Bec (Normandia)',
    description: 'Consolidação do programa "fides quaerens intellectum" (a fé que busca entendimento), abrindo o período áureo da teologia escolástica medieval.',
    workId: 'anselmo-proslogion'
  },
  {
    id: 'tl-lutero',
    year: 1517,
    yearLabel: '31 out. 1517',
    period: 'reforma',
    periodLabel: 'Reforma Protestante',
    title: 'As 95 Teses de Martinho Lutero',
    location: 'Wittenberg (Saxônia)',
    description: 'Convocação acadêmica para debater a natureza do arrependimento e o abuso das indulgências; rapidamente impressas e traduzidas, catalisam a Reforma na Europa.',
    workId: 'lutero-95-teses'
  },
  {
    id: 'tl-calvino',
    year: 1559,
    yearLabel: '1536–1559',
    period: 'reforma',
    periodLabel: 'Reforma Protestante',
    title: 'Edição definitiva das Institutas de João Calvino',
    location: 'Genebra (Suíça)',
    description: 'Síntese magistral da teologia reformada em quatro livros, combinando erudição humanista, exegese bíblica e leitura crítica dos Pais da Igreja.',
    workId: 'calvino-institutas-i-1'
  },
  {
    id: 'tl-heidelberg',
    year: 1563,
    yearLabel: '1563',
    period: 'reforma',
    periodLabel: 'Reforma Protestante',
    title: 'Publicação do Catecismo de Heidelberg',
    location: 'Heidelberg (Palatinado)',
    description: 'Elaborado por Ursino e Oleviano, torna-se o mais amado catecismo pastoral da tradição reformada continental, estruturado em Miséria, Redenção e Gratidão.',
    workId: 'catecismo-heidelberg'
  },
  {
    id: 'tl-principio-protestantismo',
    year: 1845,
    yearLabel: '1844–1845',
    period: 'era-moderna',
    periodLabel: 'Era Moderna & Schaff',
    title: 'Discurso de Posse em Reading e publicação de O Princípio do Protestantismo',
    location: 'Reading / Mercersburg (Pensilvânia)',
    description: 'Originado da aula inaugural de Philip Schaff em 25 de outubro de 1844 e publicado em 1845 com tradução e introdução de John W. Nevin, o tratado inaugura a Teologia de Mercersburg e o debate sobre desenvolvimento histórico e unidade cristã.',
    workId: 'schaff-principio-protestantismo-introducao'
  },
  {
    id: 'tl-schaff',
    year: 1858,
    yearLabel: '1858–1893',
    period: 'era-moderna',
    periodLabel: 'Era Moderna & Schaff',
    title: 'Philip Schaff publica History of the Christian Church',
    location: 'Mercersburg / Nova York',
    description: 'Marco da historiografia eclesiástica moderna. Ao lado de The Creeds of Christendom e da série Nicene and Post-Nicene Fathers, inspira o compromisso editorial dos Institutos Philip Schaff.',
    workId: null
  }
];
