/**
 * Corpus editorial dos Institutos Philip Schaff — Traduções de História da Igreja
 * Fontes primárias em domínio público com traduções originais em português,
 * aparato crítico bilíngue e metadados bibliográficos compatíveis com ABNT NBR 6023:2018.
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

export const CORPUS_WORKS = [
  {
    id: 'didaque-dois-caminhos',
    title: 'Didaquê: O Ensino dos Doze Apóstolos (Caps. I–II)',
    originalTitle: 'Διδαχὴ Κυρίου διὰ τῶν δώδεκα ἀποστόλων τοῖς ἔθνεσιν',
    author: 'Autor anônimo (Padres Apostólicos)',
    authorAbnt: 'DIDAQUÊ',
    authorInText: 'DIDAQUÊ',
    year: 100,
    yearDisplay: 'c. 90–110 d.C.',
    century: 'Século I–II',
    period: 'igreja-primitiva',
    language: 'grc',
    languageLabel: 'Grego Koiné',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto grego segundo o Códice Hierosolymitanus (H54), editado por F. X. Funk & K. Bihlmeyer.',
    summary: 'O mais antigo manual catequético e litúrgico preservado fora do Novo Testamento, inaugurando a tradição moral dos "Dois Caminhos" — o da vida e o da morte.',
    tags: ['Padres Apostólicos', 'Catequese', 'Ética Cristã', 'Liturgia'],
    featured: true,
    segments: [
      {
        num: '1.1',
        original: 'Ὁδοὶ δύο εἰσί, μία τῆς ζωῆς καὶ μία τοῦ θανάτου, διαφορὰ δὲ πολλὴ μεταξὺ τῶν δύο ὁδῶν.',
        translation: 'Há dois caminhos: um o da vida e outro o da morte; e há uma grande diferença entre esses dois caminhos.[1]'
      },
      {
        num: '1.2',
        original: 'Ἡ μὲν οὖν ὁδὸς τῆς ζωῆς ἐστιν αὕτη· πρῶτον ἀγαπήσεις τὸν Θεὸν τὸν ποιήσαντά σε, δεύτερον τὸν πλησίον σου ὡς σεαυτόν· πάντα δὲ ὅσα ἐὰν θελήσῃς μὴ γίνεσθαί σοι, καὶ σὺ ἄλλῳ μὴ ποίει.',
        translation: 'O caminho da vida, pois, é este: em primeiro lugar, amarás a Deus que te criou; em segundo lugar, ao teu próximo como a ti mesmo;[2] e tudo aquilo que não quiseres que seja feito a ti, também tu não faças a outrem.[3]'
      },
      {
        num: '1.3',
        original: 'Τούτων δὲ τῶν λόγων ἡ διδαχή ἐστιν αὕτη· εὐλογεῖτε τοὺς καταρωμένους ὑμῖν καὶ προσεύχεσθε ὑπὲρ τῶν ἐχθρῶν ὑμῶν, νηστεύετε δὲ ὑπὲρ τῶν διωκόντων ὑμᾶς· ποία γὰρ χάρις, ἐὰν ἀγαπᾶτε τοὺς ἀγαπῶντας ὑμᾶς;',
        translation: 'E o ensino[4] destas palavras é o seguinte: bendizei os que vos amaldiçoam e orai pelos vossos inimigos; jejuai, ainda, pelos que vos perseguem. Pois que graça há se amais apenas aqueles que vos amam?'
      },
      {
        num: '2.1–2',
        original: 'Δευτέρα δὲ ἐντολὴ τῆς διδαχῆς· οὐ φονεύσεις, οὐ μοιχεύσεις, οὐ παιδοφθορήσεις, οὐ πορνεύσεις, οὐ κλέψεις, οὐ μαγεύσεις, οὐ φαρμακεύσεις, οὐ φονεύσεις τέκνον ἐν φθορᾷ οὐδὲ γεννηθὲν ἀποκτενεῖς.',
        translation: 'Este é o segundo mandamento do ensino: não matarás, não cometerás adultério, não corromperás crianças, não praticarás imoralidade sexual, não furtarás, não praticarás magia, não prepararás venenos,[5] não matarás a criança por aborto nem farás perecer o recém-nascido.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'dois caminhos',
        text: 'A metáfora moral dos "Dois Caminhos" (ὁδοὶ δύο) possui raízes no judaísmo do Segundo Templo (cf. Dt 30,15-19; Jr 21,8; 1QS 3–4 de Qumran) e reaparece na Epístola de Barnabé (caps. 18–20). O manuscrito único (Códice Hierosolymitanus) foi redescoberto em 1873 em Constantinopla por Filoteu Briênio e publicado em 1883, despertando imediato estudo de Philip Schaff em sua obra "The Oldest Church Manual" (1885).'
      },
      {
        id: 2,
        type: 'Referência Bíblica',
        lemma: 'amarás a Deus… ao teu próximo',
        text: 'Síntese direta do duplo mandamento do amor em Mateus 22,37-39 e Marcos 12,30-31, articulando Deuteronômio 6,5 e Levítico 19,18.'
      },
      {
        id: 3,
        type: 'Nota Filológica',
        lemma: 'não faças a outrem',
        text: 'Formulação negativa da Regra de Ouro (cf. Tb 4,15; Hilel no Talmude Babilônico, Shabbat 31a), paralela à formulação positiva de Mateus 7,12 e Lucas 6,31.'
      },
      {
        id: 4,
        type: 'Nota Filológica',
        lemma: 'ensino (διδαχή)',
        text: 'O termo grego διδαχή (didachē) designa aqui a instrução catequética transmitida aos catecúmenos antes do batismo, unindo tradição oral dos ditos de Jesus (especialmente próximos ao Sermão do Monte) à disciplina comunitária.'
      },
      {
        id: 5,
        type: 'Nota Filológica',
        lemma: 'venenos (φαρμακεύσεις)',
        text: 'O verbo φαρμακεύω abrange tanto a preparação de poções mágicas e abortivas quanto o envenenamento, frequentemente condenados juntos na ética cristã primitiva contra práticas greco-romanas de exposição infantil.'
      }
    ]
  },
  {
    id: 'epistola-a-diogneto',
    title: 'Epístola a Diogneto: Os Cristãos no Mundo (Caps. V–VI)',
    originalTitle: 'Πρὸς Διόγνητον (Κεφ. Εʹ–ΣΤʹ)',
    author: 'Autor anônimo (Mathetes)',
    authorAbnt: 'EPÍSTOLA a Diogneto',
    authorInText: 'EPÍSTOLA A DIOGNETO',
    year: 160,
    yearDisplay: 'c. 130–200 d.C.',
    century: 'Século II',
    period: 'igreja-primitiva',
    language: 'grc',
    languageLabel: 'Grego Koiné',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto crítico segundo H. I. Marrou (Sources Chrétiennes 33bis) e B. Ehrman (Loeb Classical Library).',
    summary: 'Uma das joias literárias da apologética antiga: descreve o paradoxo da existência cristã no Império Romano, comparando os cristãos no mundo à alma no corpo.',
    tags: ['Apologética', 'Identidade Cristã', 'Império Romano', 'Patrística Grega'],
    featured: true,
    segments: [
      {
        num: '5.1–2',
        original: 'Χριστιανοὶ γὰρ οὔτε γῇ οὔτε φωνῇ οὔτε ἔθεσι διακεκριμένοι τῶν λοιπῶν εἰσιν ἀνθρώπων. Οὔτε γάρ που πόλεις ἰδίας κατοικοῦσιν οὔτε διαλέκτῳ τινὶ παρηλλαγμένῃ χρῶνται οὔτε βίον παράσημον ἀσκοῦσιν.',
        translation: 'Pois os cristãos não se distinguem dos demais seres humanos nem pela terra, nem pela língua, nem pelos costumes. Com efeito, não habitam cidades próprias, nem usam um dialeto diferente, nem levam um gênero de vida excêntrico.[1]'
      },
      {
        num: '5.5',
        original: 'Κατοικοῦσιν πατρίδας ἰδίας, ἀλλ’ ὡς πάροικοι· μετέχουσι πάντων ὡς πολῖται, καὶ πάνθ’ ὑπομένουσιν ὡς ξένοι· πᾶσα ξένη πατρίς ἐστιν αὐτῶν, καὶ πᾶσα πατρὶς ξένη.',
        translation: 'Habitam suas próprias pátrias, mas como peregrinos;[2] participam de tudo como cidadãos e suportam tudo como estrangeiros. Toda terra estrangeira lhes é pátria, e toda pátria lhes é terra estrangeira.'
      },
      {
        num: '5.8–11',
        original: 'Ἐν σαρκὶ τυγχάνουσιν, ἀλλ’ οὐ κατὰ σάρκα ζῶσιν. Ἐπὶ γῆς διατρίβουσιν, ἀλλ’ ἐν οὐρανῷ πολιτεύονται. Πείθονται τοῖς ὡρισμένοις νόμοις, καὶ τοῖς ἰδίοις βίοις νικῶσι τοὺς νόμους. Ἀγαπῶσι πάντας, καὶ ὑπὸ πάντων διώκονται.',
        translation: 'Estão na carne, mas não vivem segundo a carne.[3] Passam seus dias sobre a terra, mas têm sua cidadania no céu.[4] Obedecem às leis estabelecidas e, por suas próprias vidas, superam as leis. Amam a todos, e por todos são perseguidos.'
      },
      {
        num: '6.1–3',
        original: 'Ἁπλῶς δ’ εἰπεῖν, ὅπερ ἐστὶν ἐν σώματι ψυχή, τοῦτ’ εἰσὶν ἐν κόσμῳ Χριστιανοί. Ἔσπαρται κατὰ πάντων τῶν τοῦ σώματος μελῶν ἡ ψυχή, καὶ Χριστιανοὶ κατὰ τὰς τοῦ κόσμου πόλεις. Οἰκεῖ μὲν ἐν τῷ σώματι ψυχή, οὐκ ἔστι δὲ ἐκ τοῦ σώματος· καὶ Χριστιανοὶ ἐν κόσμῳ οἰκοῦσιν, οὐκ εἰσὶ δὲ ἐκ τοῦ κόσμου.',
        translation: 'Para dizê-lo simplesmente: o que a alma é no corpo, isso são os cristãos no mundo.[5] A alma está difundida por todos os membros do corpo, e os cristãos pelas cidades do mundo. A alma habita no corpo, mas não provém do corpo; assim também os cristãos habitam no mundo, mas não são do mundo.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'gênero de vida excêntrico',
        text: 'No século II, críticos pagãos acusavam os cristãos de constituírem um "terceiro gênero" (tertium genus) anti-social. O autor anônimo responde em grego ático elegante, demonstrando plena inserção cívica acompanhada de transcendência moral.'
      },
      {
        id: 2,
        type: 'Nota Filológica',
        lemma: 'peregrinos (πάροικοι)',
        text: 'O substantivo πάροικος (paroikos, "residente estrangeiro sem plenos direitos definitivos") deu origem à palavra portuguesa "paróquia" e evoca 1 Pedro 2,11 e Hebreus 11,13.'
      },
      {
        id: 3,
        type: 'Referência Bíblica',
        lemma: 'não vivem segundo a carne',
        text: 'Alusão direta à teologia paulina de 2 Coríntios 10,3 e Romanos 8,4-13.'
      },
      {
        id: 4,
        type: 'Nota Filológica',
        lemma: 'cidadania no céu (πολιτεύονται)',
        text: 'Do verbo πολιτεύομαι ("viver como cidadão de uma pólis"), ecoando Filipenses 3,20 (ἡμῶν γὰρ τὸ πολίτευμα ἐν οὐρανοῖς ὑπάρχει).'
      },
      {
        id: 5,
        type: 'Nota Teológica',
        lemma: 'o que a alma é no corpo',
        text: 'A analogia alma/corpo adapta o vocabulário do platonismo médio e do estoicismo (a alma que sustenta e coesiona o organismo) para descrever o papel preservador e redentor da Igreja na história humana.'
      }
    ]
  },
  {
    id: 'atanasio-encarnacao',
    title: 'Sobre a Encarnação do Verbo (Caps. 1, 8 e 54)',
    originalTitle: 'Περὶ τῆς ἐνανθρωπήσεως τοῦ Λόγου',
    author: 'Atanásio de Alexandria',
    authorAbnt: 'ATANÁSIO DE ALEXANDRIA',
    authorInText: 'ATANÁSIO DE ALEXANDRIA',
    year: 318,
    yearDisplay: 'c. 318–328 d.C.',
    century: 'Século IV',
    period: 'era-patristica',
    language: 'grc',
    languageLabel: 'Grego Patrístico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto grego segundo R. W. Thomson (Oxford Early Christian Texts, 1971) e C. Kannengiesser (SC 199).',
    summary: 'Tratado clássico da cristologia patrística no qual o jovem diácono de Alexandria expõe por que o Criador assumiu a natureza humana para vencer a corrupção e a morte.',
    tags: ['Cristologia', 'Soteriologia', 'Theosis', 'Alexandria'],
    featured: false,
    segments: [
      {
        num: '1.3–4',
        original: 'Τὴν γὰρ τοῦ κόσμου δημιουργίαν καὶ τὴν τῶν ὅλων σύστασιν πολλοὶ μὲν διαφόρως ἐξηγήσαντο· ... Ὁ δὲ τοῦ Θεοῦ Λόγος δι’ ἑαυτοῦ τὰ πάντα ἐποίησε, καὶ δι’ αὐτοῦ ὁ Πατὴρ τὴν σωτηρίαν τῶν ὅλων ἐνήργησεν.',
        translation: 'Pois muitos explicaram de modos diversos a criação do mundo e a constituição do universo... Mas o Verbo de Deus[1] fez todas as coisas por si mesmo, e por meio dele o Pai operou a salvação de todas as coisas.'
      },
      {
        num: '8.1–2',
        original: 'Διὰ τοῦτο ὁ ἀσώματος καὶ ἄφθαρτος καὶ ἄϋλος τοῦ Θεοῦ Λόγος παραγίνεται εἰς τὴν ἡμετέραν χώραν, οὐ μακρὰν ὢν πρότερον· οὐδὲν γὰρ μέρος τῆς κτίσεως κενὸν αὐτοῦ καταλέλειπται.',
        translation: 'Por essa razão, o Verbo incorpóreo, incorruptível e imaterial de Deus vem ao nosso domínio — não porque estivesse distante antes, pois nenhuma parte da criação jamais foi deixada vazia de sua presença.[2]'
      },
      {
        num: '54.3',
        original: 'Αὐτὸς γὰρ ἐνηνθρώπησεν, ἵνα ἡμεῖς θεοποιηθῶμεν· καὶ αὐτὸς ἐφανέρωσεν ἑαυτὸν διὰ σώματος, ἵνα ἡμεῖς τοῦ ἀοράτου Πατρὸς ἔννοιαν λάβωμεν.',
        translation: 'Pois ele mesmo se fez humano, para que nós fôssemos divinizados;[3] e manifestou-se a si mesmo por meio de um corpo, para que nós recebêssemos o conhecimento do Pai invisível.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Nota Filológica',
        lemma: 'Verbo de Deus (Λόγος)',
        text: 'O termo Λόγος une o sentido de "Palavra" criadora (Gn 1; Jo 1,1) e de "Razão/Ordem" que sustenta o cosmos contra o retorno ao não-ser (φθορά, corrupção).'
      },
      {
        id: 2,
        type: 'Nota Teológica',
        lemma: 'vazia de sua presença',
        text: 'Atanásio antecipa o que mais tarde a teologia reformada chamaria de extra calvinisticum: ao encarnar-se, o Logos não abandona o governo providencial do universo.'
      },
      {
        id: 3,
        type: 'Nota Teológica',
        lemma: 'fôssemos divinizados (θεοποιηθῶμεν)',
        text: 'Célebre fórmula da theosis (ou deificação por graça, não por essência). Em Atanásio, θεοποίησις significa a participação humana na incorruptibilidade, filiação adotiva e comunhão com Deus (cf. 2 Pe 1,4), nunca a dissolução da distinção entre Criador e criatura.'
      }
    ]
  },
  {
    id: 'simbolo-niceno-constantinopolitano',
    title: 'Símbolo Niceno-Constantinopolitano (325 / 381)',
    originalTitle: 'Τὸ Σύμβολον τῆς Νικαίας καὶ Κωνσταντινουπόλεως',
    author: 'Concílios Ecumênicos de Niceia (325) e Constantinopla (381)',
    authorAbnt: 'CONCÍLIO DE CONSTANTINOPLA (381)',
    authorInText: 'CONCÍLIO DE CONSTANTINOPLA',
    year: 381,
    yearDisplay: '325 / 381 d.C.',
    century: 'Século IV',
    period: 'era-patristica',
    language: 'grc',
    languageLabel: 'Grego Patrístico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto grego recebido dos Atos de Calcedônia (451), conforme Philip Schaff, The Creeds of Christendom, vol. II.',
    summary: 'O credo trinitário ecumênico mais amplamente confessado em toda a cristandade, definindo a consubstancialidade do Filho (homoousios) e a plena divindade do Espírito Santo.',
    tags: ['Credos', 'Trindade', 'Concílios Ecumênicos', 'Homoousios'],
    featured: true,
    segments: [
      {
        num: 'Art. I',
        original: 'Πιστεύομεν εἰς ἕνα Θεόν, Πατέρα παντοκράτορα, ποιητὴν οὐρανοῦ καὶ γῆς, ὁρατῶν τε πάντων καὶ ἀοράτων.',
        translation: 'Cremos em um só Deus, Pai Todo-Poderoso,[1] Criador do céu e da terra, de todas as coisas visíveis e invisíveis.'
      },
      {
        num: 'Art. II',
        original: 'Καὶ εἰς ἕνα Κύριον Ἰησοῦν Χριστόν, τὸν Υἱὸν τοῦ Θεοῦ τὸν μονογενῆ, τὸν ἐκ τοῦ Πατρὸς γεννηθέντα πρὸ πάντων τῶν αἰώνων, φῶς ἐκ φωτός, Θεὸν ἀληθινὸν ἐκ Θεοῦ ἀληθινοῦ, γεννηθέντα, οὐ ποιηθέντα, ὁμοούσιον τῷ Πατρί, δι’ οὗ τὰ πάντα ἐγένετο.',
        translation: 'E em um só Senhor Jesus Cristo, o Filho unigênito de Deus, gerado do Pai antes de todos os séculos; Luz de Luz, Deus verdadeiro de Deus verdadeiro; gerado, não criado, consubstancial ao Pai;[2] por quem todas as coisas foram feitas.'
      },
      {
        num: 'Art. III',
        original: 'Τὸν δι’ ἡμᾶς τοὺς ἀνθρώπους καὶ διὰ τὴν ἡμετέραν σωτηρίαν κατελθόντα ἐκ τῶν οὐρανῶν, καὶ σαρκωθέντα ἐκ Πνεύματος Ἁγίου καὶ Μαρίας τῆς παρθένου, καὶ ἐνανθρωπήσαντα.',
        translation: 'O qual, por nós humanos e para nossa salvação, desceu dos céus, encarnou-se pelo Espírito Santo e da Virgem Maria, e se fez homem.'
      },
      {
        num: 'Art. IV',
        original: 'Καὶ εἰς τὸ Πνεῦμα τὸ Ἅγιον, τὸ κύριον, τὸ ζωοποιόν, τὸ ἐκ τοῦ Πατρὸς ἐκπορευόμενον, τὸ σὺν Πατρὶ καὶ Υἱῷ συμπροσκυνούμενον καὶ συνδοξαζόμενον, τὸ λαλῆσαν διὰ τῶν προφητῶν.',
        translation: 'E no Espírito Santo, Senhor e Doador da vida, que procede do Pai;[3] que com o Pai e o Filho é juntamente adorado e glorificado; que falou pelos profetas.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Nota Filológica',
        lemma: 'Todo-Poderoso (παντοκράτορα)',
        text: 'Em grego, παντοκράτωρ significa literalmente "o que sustenta e governa todas as coisas" (correspondente ao hebraico YHWH Sabaoth na Septuaginta), enfatizando tanto soberania quanto cuidado providencial.'
      },
      {
        id: 2,
        type: 'Nota Teológica',
        lemma: 'consubstancial ao Pai (ὁμοούσιον τῷ Πατρί)',
        text: 'Termo decisivo introduzido em Niceia (325) contra a tese ariana de que o Filho seria criatura. Significa "da mesma substância/essência" (οὐσία) que o Pai. Philip Schaff dedicou extensas análises à história desse termo em sua History of the Christian Church (vol. III).'
      },
      {
        id: 3,
        type: 'Variante Textual',
        lemma: 'procede do Pai (ἐκ τοῦ Πατρὸς ἐκπορευόμενον)',
        text: 'O texto original grego de Constantinopla (381) afirma a processão do Pai (cf. Jo 15,26). A cláusula latina Filioque ("e do Filho") surgiu posteriormente no Ocidente (Concílio de Toledo, 589) e tornou-se um dos marcos teológicos da controvérsia entre Oriente e Ocidente.'
      }
    ]
  },
  {
    id: 'agostinho-confissoes',
    title: 'Confissões: O Coração Inquieto e a Beleza Tardia (I, 1 e X, 27)',
    originalTitle: 'Confessionum Libri Tredecim (I, 1; X, 27)',
    author: 'Agostinho de Hipona',
    authorAbnt: 'AGOSTINHO, Santo',
    authorInText: 'AGOSTINHO',
    year: 398,
    yearDisplay: 'c. 397–400 d.C.',
    century: 'Século IV',
    period: 'era-patristica',
    language: 'la',
    languageLabel: 'Latim Eclesiástico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto latino conforme a edição crítica de James J. O’Donnell (Oxford University Press, 1992).',
    summary: 'Duas das passagens mais célebres da literatura ocidental: a invocação inicial sobre o coração inquieto e o hino da memória em que Agostinho contempla a "Beleza tão antiga e tão nova".',
    tags: ['Autobiografia Espiritual', 'Patrística Latina', 'Graça', 'Filosofia Cristã'],
    featured: true,
    segments: [
      {
        num: 'I, 1.1',
        original: 'Magnus es, Domine, et laudabilis valde: magna virtus tua, et sapientiae tuae non est numerus. Et laudare te vult homo, aliqua portio creaturae tuae, et homo circumferens mortalitatem suam, circumferens testimonium peccati sui.',
        translation: 'Grande és tu, Senhor, e sumamente digno de louvor;[1] grande é o teu poder, e a tua sabedoria não tem medida. E quer louvar-te o ser humano, diminuta parcela da tua criação — o ser humano que carrega consigo a própria mortalidade e o testemunho do seu pecado.'
      },
      {
        num: 'I, 1.2',
        original: 'Tu excitas, ut laudare te delectet, quia fecisti nos ad te et inquietum est cor nostrum, donec requiescat in te.',
        translation: 'Tu o incitas a que se deleite em louvar-te, porque nos fizeste para ti, e inquieto está o nosso coração até que descanse em ti.[2]'
      },
      {
        num: 'X, 27.38',
        original: 'Sero te amavi, pulchritudo tam antiqua et tam nova, sero te amavi! Et ecce intus eras et ego foris, et ibi te quaerebam, et in ista formosa, quae fecisti, deformis inruebam.',
        translation: 'Tarde te amei, ó Beleza tão antiga e tão nova,[3] tarde te amei! E eis que estavas dentro, e eu fora; e lá fora te procurava, e, disforme, lançava-me sobre estas coisas belas que criaste.'
      },
      {
        num: 'X, 27.38b',
        original: 'Vocasti et clamasti et rupisti surditatem meam; coruscasti, splenduisti et fugasti caecitatem meam; fragrasti, et duxi spiritum et anhelo tibi; gustavi et esurio et sitio; tetigisti me, et exarsi in pacem tuam.',
        translation: 'Chamaste, clamaste e rompeste a minha surdez; brilhaste, resplandeceste e afugentaste a minha cegueira; exalaste teu perfume, eu o aspirei e agora suspiro por ti; provei-te, e tenho fome e sede; tocaste-me, e ardi de desejo pela tua paz.[4]'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Referência Bíblica',
        lemma: 'Grande és tu, Senhor',
        text: 'Agostinho tece sua abertura diretamente com a linguagem dos Salmos da Vetus Latina (Sl 47,2; 95,4; 144,3; 146,5). O título Confessiones possui sentido tríplice em latim cristão: confissão de pecados, confissão de louvor e confissão de fé.'
      },
      {
        id: 2,
        type: 'Nota Filológica',
        lemma: 'fecisti nos ad te',
        text: 'A preposição latina ad indica movimento e finalidade ("orientados para ti"), e não apenas origem. O verbo requiesco evoca o descanso sabático do sétimo dia (Gn 2,2), tema com o qual Agostinho encerra o Livro XIII.'
      },
      {
        id: 3,
        type: 'Nota Teológica',
        lemma: 'Beleza tão antiga e tão nova',
        text: 'Antiga por ser eterna e precedente a toda criatura; nova porque jamais envelhece e renova perpetuamente a alma. A tensão intus/foris ("dentro/fora") sintetiza a interioridade agostiniana.'
      },
      {
        id: 4,
        type: 'Nota Filológica',
        lemma: 'audição, visão, olfato, paladar, tato',
        text: 'Observe a retórica magistral dos cinco sentidos espirituais mobilizados em cadência rítmica crescente (vocasti → coruscasti → fragrasti → gustavi → tetigisti), ressaltando a iniciativa soberana da graça divina.'
      }
    ]
  },
  {
    id: 'anselmo-proslogion',
    title: 'Proslogion: A Fé que Busca Entendimento (Prólogo e Caps. I–II)',
    originalTitle: 'Proslogion seu Alloquium de Dei Existentia (Prooemium; Cap. I–II)',
    author: 'Anselmo de Cantuária',
    authorAbnt: 'ANSELMO DE CANTUÁRIA',
    authorInText: 'ANSELMO DE CANTUÁRIA',
    year: 1078,
    yearDisplay: '1077–1078',
    century: 'Século XI',
    period: 'idade-media',
    language: 'la',
    languageLabel: 'Latim Eclesiástico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto latino da edição crítica de F. S. Schmitt, Sancti Anselmi Opera Omnia, vol. I (1938).',
    summary: 'Obra fundacional da escolástica medieval escrita em forma de oração meditativa, onde Anselmo formula o lema "fides quaerens intellectum" e o célebre argumento ontológico.',
    tags: ['Escolástica', 'Teologia Filosófica', 'Oração', 'Idade Média'],
    featured: false,
    segments: [
      {
        num: 'Prooem.',
        original: 'Sub persona conantis erigere mentem suam ad contemplandum Deum et quaerentis intelligere quod credit, subditum scripsi opusculum. Et quoniam nec istud nec illud cuius supra memini dignum libri nomine aut cui auctoris praeponeretur nomen iudicabam, ... illud Monologion, id est soliloquium, istud vero Proslogion, id est alloquium, nominavi.',
        translation: 'Escrevi o presente opúsculo na pessoa de quem se esforça por elevar sua mente à contemplação de Deus e busca compreender aquilo em que crê.[1] ... Aquele primeiro intitulei Monologion, isto é, solilóquio; este, porém, Proslogion, isto é, alocução [colóquio dirigido a Deus].'
      },
      {
        num: 'Cap. I',
        original: 'Neque enim quaero intelligere ut credam, sed credo ut intelligam. Nam et hoc credo: quia "nisi credidero, non intelligam".',
        translation: 'Pois não busco compreender para crer, mas creio para compreender.[2] Com efeito, também creio nisto: "se eu não crer, não compreenderei".[3]'
      },
      {
        num: 'Cap. II',
        original: 'Ergo, Domine, qui das fidei intellectum, da mihi, ut quantum scis expedire intelligam, quia es sicut credimus, et hoc es quod credimus. Et quidem credimus te esse aliquid quo nihil maius cogitari possit.',
        translation: 'Portanto, Senhor, tu que concedes entendimento à fé, dá-me compreender, tanto quanto sabes ser conveniente, que existes assim como cremos, e que és aquilo que cremos. E, de fato, cremos que és algo maior do que o qual nada pode ser pensado.[4]'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'busca compreender aquilo em que crê',
        text: 'O título originalmente cogitado por Anselmo no mosteiro beneditino de Bec (Normandia) era Fides quaerens intellectum ("A fé que busca entendimento"), programa que definiu a relação entre fé e razão na teologia medieval.'
      },
      {
        id: 2,
        type: 'Nota Teológica',
        lemma: 'creio para compreender',
        text: 'Anselmo retoma a máxima agostiniana (Sermão 43,7,9; Tratados sobre o Evangelho de João 29,6), sublinhando que a razão teológica nasce no interior da adoração e da confiança em Deus.'
      },
      {
        id: 3,
        type: 'Referência Bíblica',
        lemma: 'se eu não crer, não compreenderei',
        text: 'Citação de Isaías 7,9 segundo a tradução latina antiga (Vetus Latina), derivada da Septuaginta (ἐὰν μὴ πιστεύσητε, οὐδὲ μὴ συνῆτε).'
      },
      {
        id: 4,
        type: 'Nota Filológica',
        lemma: 'aliquid quo nihil maius cogitari possit',
        text: 'Esta fórmula — frequentemente traduzida como "algo do qual nada maior se pode conceber" — constitui a premissa central do chamado argumento ontológico, debatido de Gaunilo e Tomás de Aquino até Descartes, Kant e Karl Barth.'
      }
    ]
  },
  {
    id: 'lutero-95-teses',
    title: 'Disputação sobre o Poder das Indulgências (95 Teses — Seleção)',
    originalTitle: 'Disputatio pro declaratione virtutis indulgentiarum',
    author: 'Martinho Lutero',
    authorAbnt: 'LUTERO, Martinho',
    authorInText: 'LUTERO',
    year: 1517,
    yearDisplay: '31 out. 1517',
    century: 'Século XVI',
    period: 'reforma',
    language: 'la',
    languageLabel: 'Latim Eclesiástico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto latino segundo a Edição de Weimar (D. Martin Luthers Werke, WA 1, 233–238).',
    summary: 'As teses acadêmicas redigidas em Wittenberg que convocavam um debate sobre a penitência cristã e o comércio de indulgências, precipitando a Reforma Protestante.',
    tags: ['Reforma Protestante', 'Penitência', 'Wittenberg', 'Indulgências'],
    featured: true,
    segments: [
      {
        num: 'Tese 1',
        original: 'Dominus et magister noster Iesus Christus dicendo "Poenitentiam agite etc." omnem vitam fidelium poenitentiam esse voluit.',
        translation: 'Nosso Senhor e Mestre Jesus Cristo, ao dizer "Arrependei-vos",[1] quis que toda a vida dos fiéis fosse arrependimento.'
      },
      {
        num: 'Tese 2',
        original: 'Quod verbum de poenitentia sacramentali (id est confessionis et satisfactionis, quae sacerdotum ministerio celebratur) non potest intelligi.',
        translation: 'Esta palavra não pode ser entendida acerca da penitência sacramental — isto é, da confissão e da satisfação que se celebram pelo ministério dos sacerdotes.'
      },
      {
        num: 'Tese 62',
        original: 'Verus thesaurus ecclesiae est sacrosanctum evangelium gloriae et gratiae Dei.',
        translation: 'O verdadeiro tesouro da Igreja é o sacrossanto Evangelho da glória e da graça de Deus.[2]'
      },
      {
        num: 'Teses 94–95',
        original: 'Exhortandi sunt Christiani, ut caput suum Christum per poenas, mortes infernosque sequi studeant, Ac sic magis per multas tribulationes intrare caelum quam per pacis securitatem confidant.',
        translation: 'Devem ser exortados os cristãos a que se empenhem em seguir a Cristo, sua Cabeça, através das penas, mortes e infernos; e, assim, confiem entrar no céu antes por meio de muitas tribulações[3] do que por uma falsa segurança de paz.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Nota Filológica',
        lemma: 'Arrependei-vos (Poenitentiam agite)',
        text: 'Lutero lê Mateus 4,17 à luz do Novo Testamento grego recém-publicado por Erasmo de Roterdã (1516), onde o verbo grego μετανοεῖτε (metanoeite, "mudai de mente/convertei-vos") contrastava com a tradução tradicional da Vulgata poenitentiam agite ("fazei penitência").'
      },
      {
        id: 2,
        type: 'Nota Teológica',
        lemma: 'verdadeiro tesouro da Igreja',
        text: 'Na teologia escolástica tardia das indulgências (Bula Unigenitus, 1343), o "tesouro dos méritos" (thesaurus meritorum) administrado pelo papado era composto pelos méritos excedentes de Cristo e dos santos. Lutero redefine o tesouro da Igreja como a própria pregação do Evangelho da graça.'
      },
      {
        id: 3,
        type: 'Referência Bíblica',
        lemma: 'por meio de muitas tribulações',
        text: 'Citação de Atos 14,22, encerrando a disputa com a marca da "teologia da cruz" (theologia crucis) que Lutero aprofundaria em Heidelberg em 1518.'
      }
    ]
  },
  {
    id: 'calvino-institutas-i-1',
    title: 'Institutas da Religião Cristã: Conhecimento de Deus e de Nós Mesmos (I, 1)',
    originalTitle: 'Institutio Christianae Religionis (Liber I, Caput I, §§ 1–2)',
    author: 'João Calvino',
    authorAbnt: 'CALVINO, João',
    authorInText: 'CALVINO',
    year: 1559,
    yearDisplay: '1559 (ed. definitiva)',
    century: 'Século XVI',
    period: 'reforma',
    language: 'la',
    languageLabel: 'Latim Eclesiástico',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto latino segundo a edição crítica Opera Selecta, vol. III (P. Barth & W. Niesel, Munique, 1928).',
    summary: 'O célebre parágrafo inaugural da edição definitiva de Genebra (1559), que articula a inseparável correlação epistemológica e espiritual entre o conhecimento de Deus e o autoconhecimento humano.',
    tags: ['Reforma Protestante', 'Teologia Reformada', 'Genebra', 'Epistemologia'],
    featured: false,
    segments: [
      {
        num: 'I, 1.1a',
        original: 'Tota fere sapientiae nostrae summa, quae vera demum ac solida sapientia censeri debeat, duabus partibus constat, Dei cognitione et nostri.',
        translation: 'Quase toda a soma da nossa sabedoria — a qual deve, enfim, ser julgada verdadeira e sólida sabedoria — consta de duas partes: o conhecimento de Deus e o conhecimento de nós mesmos.[1]'
      },
      {
        num: 'I, 1.1b',
        original: 'Caeterum, quum multis inter se vinculis connexae sint, utra tamen praecedat, et alteram pariat, non facile est discernere.',
        translation: 'Contudo, visto que estão ligadas entre si por numerosos vínculos, não é fácil discernir qual delas precede e gera a outra.'
      },
      {
        num: 'I, 1.1c',
        original: 'Primum enim nemo seipsum aspicere potest, quin mox ad Dei, in quo vivit et movetur, intuitionem sensus suos convertat: quia minime obscurum est, dotes, quibus nostra dignitas constat, nequaquam esse a nobis.',
        translation: 'Em primeiro lugar, ninguém pode contemplar a si mesmo sem logo voltar seus sentidos para a intuição de Deus, no qual vive e se move;[2] pois não é de modo algum obscuro que os dons nos quais consiste a nossa dignidade não provêm de nós mesmos.'
      },
      {
        num: 'I, 1.2',
        original: 'Rursum hominem in puram sui notitiam nunquam pervenire constat, nisi prius Dei faciem sit contemplatus, atque ex illius intuitu ad seipsum inspiciendum descendat.',
        translation: 'Por outro lado, é certo que o ser humano jamais alcança um conhecimento puro de si mesmo, a menos que antes tenha contemplado a face de Deus e, a partir dessa contemplação, desça para examinar a si próprio.[3]'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'conhecimento de Deus e de nós mesmos',
        text: 'Essa abertura já figurava na primeira edição de 1536, sendo refinada até a edição definitiva latina de 1559 (e francesa de 1560). Ecoa tanto a tradição agostiniana (Solilóquios II, 1: "Noverim me, noverim te") quanto o humanismo renascentista.'
      },
      {
        id: 2,
        type: 'Referência Bíblica',
        lemma: 'no qual vive e se move',
        text: 'Alusão direta ao discurso de Paulo no Areópago em Atos 17,28 ("pois nele vivemos, nos movemos e existimos").'
      },
      {
        id: 3,
        type: 'Nota Teológica',
        lemma: 'contemplado a face de Deus',
        text: 'Calvino ilustra essa dinâmica nos parágrafos seguintes com a metáfora da visão ofuscada pelo sol: enquanto o olhar permanece preso à terra, julgamo-nos sábios e justos; diante da pureza divina (cf. Is 6,5; Jó 42,5-6), nossa real condição se desvela.'
      }
    ]
  },
  {
    id: 'catecismo-heidelberg',
    title: 'Catecismo de Heidelberg: Nosso Único Consolo (Perguntas 1–2)',
    originalTitle: 'Heidelberger Katechismus (Fragen 1–2)',
    author: 'Zacarias Ursino & Gaspar Oleviano',
    authorAbnt: 'URSINO, Zacarias; OLEVIANO, Gaspar',
    authorInText: 'URSINO; OLEVIANO',
    year: 1563,
    yearDisplay: '1563',
    century: 'Século XVI',
    period: 'reforma',
    language: 'de',
    languageLabel: 'Alemão',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Texto alemão original da edição do Palatinado (Heidelberg, 1563), confrontado com Philip Schaff, The Creeds of Christendom, vol. III.',
    summary: 'Um dos documentos confessionais mais pastorais e calorosos da Reforma, abrindo com a célebre pergunta sobre o único consolo na vida e na morte e a tríplice estrutura de miséria, redenção e gratidão.',
    tags: ['Catecismos', 'Reforma Protestante', 'Pastoral', 'Palatinado'],
    featured: false,
    segments: [
      {
        num: 'Perg. 1',
        original: 'Frage 1: Was ist dein einiger Trost im Leben und im Sterben? Antwort: Daß ich mit Leib und Seele, beide im Leben und im Sterben, nicht mein, sondern meines getreuen Heilandes Jesu Christi eigen bin, der mit seinem teuren Blut für alle meine Sünden vollkommen bezahlet und mich aus aller Gewalt des Teufels erlöset hat.',
        translation: 'Pergunta 1: Qual é o teu único consolo[1] na vida e na morte? Resposta: Que, de corpo e alma, tanto na vida quanto na morte, não pertenço a mim mesmo, mas ao meu fiel Salvador Jesus Cristo,[2] que com o seu precioso sangue pagou plenamente por todos os meus pecados e me libertou de todo o poder do diabo.'
      },
      {
        num: 'Perg. 1b',
        original: 'Und also bewahret, daß ohne den Willen meines Vaters im Himmel kein Haar von meinem Haupt kann fallen, ja auch mir alles zu meiner Seligkeit dienen muß. Darum er mich auch durch seinen heiligen Geist des ewigen Lebens versichert, und ihm fortan zu leben von Herzen willig und bereit macht.',
        translation: 'E de tal modo me guarda que, sem a vontade do meu Pai celeste, nenhum cabelo pode cair da minha cabeça;[3] antes, todas as coisas precisam cooperar para a minha salvação. Por isso também, por meio do seu Espírito Santo, ele me assegura da vida eterna e me torna de coração disposto e pronto para, doravante, viver para ele.'
      },
      {
        num: 'Perg. 2',
        original: 'Frage 2: Wieviel Stücke sind dir nötig zu wissen, daß du in diesem Trost seliglich leben und sterben mögest? Antwort: Drei Stücke. Erstlich, wie groß meine Sünde und Elend sei. Zum andern, wie ich von allen meinen Sünden und Elend erlöset werde. Zum dritten, wie ich Gott für solche Erlösung soll dankbar sein.',
        translation: 'Pergunta 2: Quantas coisas te são necessárias saber para que possas viver e morrer bem-aventuradamente nesse consolo? Resposta: Três coisas.[4] Primeiro: quão grandes são o meu pecado e a minha miséria. Segundo: como sou redimido de todos os meus pecados e miséria. Terceiro: como devo ser grato a Deus por tal redenção.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Nota Filológica',
        lemma: 'único consolo (einiger Trost)',
        text: 'No alemão do século XVI, "einig" equivale ao moderno "einzig" ("único"). "Trost" (consolo, alento, firme confiança) tem ressonância profundamente pastoral e bíblica (cf. Is 40,1; 2 Co 1,3-5).'
      },
      {
        id: 2,
        type: 'Referência Bíblica',
        lemma: 'não pertenço a mim mesmo',
        text: 'Síntese de 1 Coríntios 6,19-20 e Romanos 14,7-9. O tom em primeira pessoa do singular ("eu", "meu") distingue o Catecismo de Heidelberg pelo caráter pessoal e devocional.'
      },
      {
        id: 3,
        type: 'Contexto Histórico',
        lemma: 'nenhum cabelo pode cair',
        text: 'Alusão a Mateus 10,30 e Lucas 21,18. Encomendado pelo Eleitor Frederico III do Palatinado, o catecismo buscou unir correntes melanc­tonianas e calvinistas em um documento pacificador e acessível ao povo.'
      },
      {
        id: 4,
        type: 'Nota Teológica',
        lemma: 'Três coisas (Miséria, Redenção, Gratidão)',
        text: 'Esta divisão tripartite organiza todas as 129 perguntas do Catecismo, espelhando a estrutura da Epístola aos Romanos (Rm 1–3; 3–11; 12–16): culpa, graça e gratidão (Elend, Erlösung, Dankbarkeit).'
      }
    ]
  },
  {
    id: 'schaff-historia-igreja-prefacio',
    title: 'História da Igreja Cristã: Natureza e Método da Historiografia (Vol. I, § 1)',
    originalTitle: 'History of the Christian Church — General Introduction (Vol. I, § 1)',
    author: 'Philip Schaff',
    authorAbnt: 'SCHAFF, Philip',
    authorInText: 'SCHAFF',
    year: 1858,
    yearDisplay: '1858 / 1882',
    century: 'Século XIX',
    period: 'era-moderna',
    language: 'en',
    languageLabel: 'Inglês',
    translator: 'Equipe Editorial dos Institutos Philip Schaff',
    sourceEdition: 'Philip Schaff, History of the Christian Church, vol. I: Apostolic Christianity (nova edição revisada, New York: Charles Scribner’s Sons, 1882), § 1.',
    summary: 'O manifesto historiográfico do próprio Philip Schaff, patrono intelectual dos Institutos: o estudo histórico da Igreja como disciplina científica, ecumênica e espiritualmente edificante.',
    tags: ['Historiografia', 'Philip Schaff', 'Ecumenismo Histórico', 'Método'],
    featured: true,
    segments: [
      {
        num: '§ 1.1',
        original: 'Church history is the rise and progress of the kingdom of heaven upon earth, for the glory of God and the salvation of the world. It begins with the creation of Adam, and with the incarnation of Christ, the second Adam, and will not be finished until the final triumph of Christ over sin and death.',
        translation: 'A história da Igreja é o surgimento e o progresso do reino dos céus sobre a terra, para a glória de Deus e a salvação do mundo.[1] Ela começa com a criação de Adão e com a encarnação de Cristo, o segundo Adão, e não estará concluída até o triunfo final de Cristo sobre o pecado e a morte.'
      },
      {
        num: '§ 1.2',
        original: 'It is the most interesting and important branch of general history. It deals not with dead antiquities, but with living forces that shape the character and destiny of nations and individuals.',
        translation: 'Ela é o ramo mais interessante e importante da história geral. Não lida com antiguidades mortas, mas com forças vivas que moldam o caráter e o destino de nações e indivíduos.[2]'
      },
      {
        num: '§ 1.3',
        original: 'The historian of the Church must be strictly impartial, truthful, and fair, doing full justice to every age, every party, and every individual, without concealing their defects or exaggerating their virtues. He must combine the scientific accuracy of the critic with the sympathetic insight of the believer.',
        translation: 'O historiador da Igreja deve ser estritamente imparcial, veraz e justo, fazendo plena justiça a cada época, a cada corrente e a cada indivíduo, sem ocultar seus defeitos nem exagerar suas virtudes. Deve combinar o rigor científico do crítico com a penetração simpática do crente.[3]'
      },
      {
        num: '§ 1.4',
        original: 'No true historian can be a narrow sectarian. The study of church history widens the horizon, deepens Christian charity, and teaches us to recognize the work of the Spirit in every branch of the universal Church.',
        translation: 'Nenhum verdadeiro historiador pode ser um sectário estreito. O estudo da história da Igreja amplia o horizonte, aprofunda a caridade cristã e nos ensina a reconhecer a obra do Espírito em cada ramo da Igreja universal.[4]'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'Philip Schaff (1819–1893)',
        text: 'Nascido em Coira (Suíça), formado em Tübingen, Halle e Berlim sob August Neander e F. C. Baur, Philip Schaff mudou-se para os Estados Unidos em 1844 (Seminário de Mercersburg e depois Union Theological Seminary, Nova York). Tornou-se ponte intelectual entre a erudição histórica alemã e o mundo anglófono.'
      },
      {
        id: 2,
        type: 'Nota Teológica',
        lemma: 'forças vivas',
        text: 'Contra o racionalismo reducionista e contra o tradicionalismo estático, Schaff propôs o conceito de "desenvolvimento histórico orgânico" — a continuidade viva do cristianismo em diálogo com a história cultural.'
      },
      {
        id: 3,
        type: 'Nota Metodológica',
        lemma: 'rigor científico do crítico',
        text: 'Esta síntese define a linha editorial dos Institutos Philip Schaff: fidelidade filológica às fontes primárias nas línguas originais, transparência no aparato crítico e abertura ecumênica a toda a tradição cristã.'
      },
      {
        id: 4,
        type: 'Contexto Histórico',
        lemma: 'Igreja universal',
        text: 'Schaff também editou as monumentais coleções Nicene and Post-Nicene Fathers (28 volumes) e The Creeds of Christendom (3 volumes), tornando fontes primárias acessíveis a gerações de leitores.'
      }
    ]
  }
];
