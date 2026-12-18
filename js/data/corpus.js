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

export const CORPUS_WORKS = [
  {
    id: 'historia-da-igreja-crista-vol-1',
    title: 'História da Igreja Cristã, Volume I: O Cristianismo Apostólico',
    originalTitle: 'History of the Christian Church, Volume I: Apostolic Christianity',
    author: 'Philip Schaff',
    year: 1882,
    yearDisplay: 'Século XIX',
    period: 'igreja-primitiva',
    language: 'en',
    languageLabel: 'Inglês',
    summary: 'Primeiro volume da coleção de oito volumes, sobre as origens do cristianismo e a era apostólica (1–100 d.C.). Edição consolidada em português brasileiro.',
    tags: ['Cristianismo primitivo', 'Pentecostes', 'Igreja apostólica', 'Português', 'PDF'],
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
    year: 1866,
    yearDisplay: 'Século XIX',
    period: 'era-moderna',
    language: 'en',
    languageLabel: 'Inglês',
    summary: 'Tratado apologético e cristológico de Philip Schaff com resposta a Strauss e Renan e coletânea de testemunhos de incrédulos. Edição consolidada em português brasileiro (ref. Nova York, 1866).',
    tags: ['Cristologia', 'Philip Schaff', 'Strauss', 'Renan', 'Apologética', 'Português', 'PDF'],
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
    year: 1845,
    yearDisplay: 'Século XIX',
    period: 'era-moderna',
    language: 'en',
    languageLabel: 'Inglês',
    summary: 'Texto integral do tratado inaugural de Philip Schaff (1845), acompanhado da introdução de John W. Nevin e do aparato editorial da Lancaster Series (1964), em edição brasileira revista.',
    tags: ['Philip Schaff', 'John W. Nevin', 'Teologia de Mercersburg', 'Reforma', 'Eclesiologia', 'Português', 'PDF'],
    pdf: {
      path: 'assets/documents/o-principio-do-protestantismo.pdf',
      pages: 205
    }
  },
  {
    id: 'schaff-principio-protestantismo-introducao',
    title: 'O Princípio do Protestantismo: Introdução (Trechos Selecionados)',
    originalTitle: 'The Principle of Protestantism as Related to the Present State of the Church — Introduction (John W. Nevin)',
    author: 'Philip Schaff (Introdução de John W. Nevin)',
    authorAbnt: 'SCHAFF, Philip',
    authorInText: 'SCHAFF',
    year: 1845,
    yearDisplay: '4 mar. 1845',
    century: 'Século XIX',
    period: 'era-moderna',
    language: 'en',
    languageLabel: 'Inglês',
    translator: 'Tradução da equipe do Instituto Philip Schaff (seleção introdutória refinada)',
    sourceEdition: 'Philip Schaff, The Principle of Protestantism as Related to the Present State of the Church, trad. e introd. de John W. Nevin (Chambersburg, PA, 1845; Lancaster Series on the Mercersburg Theology, ed. Bard Thompson & George H. Bricker).',
    summary: 'Trechos selecionados e refinados da célebre Introdução de John W. Nevin (Mercersburg, 1845) à obra inaugural de Philip Schaff — abordando a origem do Discurso de Posse em Reading, o diálogo entre a teologia alemã e a vida prática americana, e a superação das falsas oposições entre espírito e forma, indivíduo e Igreja, Bíblia e tradição viva.',
    tags: ['Philip Schaff', 'John W. Nevin', 'Teologia de Mercersburg', 'Eclesiologia', 'Introdução'],
    featured: true,
    hideFromCatalog: true,
    segments: [
      {
        num: '§ 1',
        original: 'The work, of which a translation is here presented to the English public, has grown out of the author’s Inaugural Address, delivered at Reading on the 25th of October, 1844, and still retains to some extent its original form. Only a part of the Address, however, as previously prepared was spoken at that time; and it has been since considerably changed and enlarged in the way of preparation for the press. It is now accordingly more like a book than a pamphlet. If this may be supposed to require any apology, it is found in the difficulty and importance of the subject and in the anxiety of the writer to have his views with regard to it fully understood, from the first, by the Church which has called him into her service. Both the difficulties and perils of the subject indeed were felt to be greater in the progress of the work than had been anticipated at the start; and hence it became necessary that the investigation, only to do justice to itself, should be extended in the same proportion.',
        translation: 'A obra cuja tradução é aqui apresentada ao público de língua inglesa originou-se do Discurso de Posse do autor, proferido em Reading no dia 25 de outubro de 1844,[1] e ainda conserva, em certa medida, sua forma original. Naquela ocasião, porém, foi pronunciada apenas uma parte do discurso previamente redigido, que desde então foi consideravelmente revisto e ampliado para a impressão — aproximando-se agora mais de um livro do que de um opúsculo. Se tal extensão exigir alguma justificativa, ela se encontra na dificuldade e na magnitude do tema, bem como no vivo empenho do autor em ver suas posições plenamente compreendidas, desde o princípio, pela Igreja que o chamou ao seu serviço. Com efeito, tanto as dificuldades quanto os riscos do assunto revelaram-se maiores no decorrer da elaboração do que se havia previsto de início; tornou-se necessário, por isso, que a investigação, apenas para fazer justiça a si mesma, se estendesse na mesma proporção.'
      },
      {
        num: '§ 2',
        original: 'In the circumstances described, it is not strange certainly that the work should be pervaded with a true transatlantic German tone from beginning to end. I have endeavored indeed to make the translation run smooth and free in English, so far as the mere language is concerned. But the method and argument and thought will be found to a great extent invincibly German still. How could it in fact be otherwise? The writer’s entire nature and constitution are German. His whole Entwickelung besides has proceeded from the first in the element of German thought and feeling, under the active power of a thoroughly German education, up to the moment, when without all previous expectation on his own part, he found himself as by a divine voice constrained to quit Berlin for Mercersburg. In such a case, who would expect him to appear here in any different character? He is entitled to indulgence at least, as not yet having had time to become fully American.',
        translation: 'Nas circunstâncias descritas, certamente não surpreende que a obra seja perpassada, do início ao fim, por um genuíno tom alemão transatlântico. Esforcei-me, na verdade, para que a tradução fluísse com naturalidade e desembaraço em inglês no plano puramente linguístico; mas o método, a argumentação e o pensamento permanecem, em larga medida, invencivelmente alemães. Como poderia, de fato, ser diferente? Toda a índole e a constituição do autor são alemãs. Todo o seu Entwickelung (desenvolvimento)[2] transcorreu desde o começo no elemento do pensamento e da sensibilidade alemães, sob a força formativa de uma educação profundamente alemã, até o instante em que, sem nenhuma expectativa prévia de sua parte, sentiu-se constrangido como por uma voz divina a deixar Berlim por Mercersburg.[3] Em tais circunstâncias, quem esperaria vê-lo apresentar-se aqui com outro caráter? Cabe-lhe ao menos indulgência por não ter tido ainda tempo de se tornar plenamente americano.'
      },
      {
        num: '§ 3',
        original: 'We are a practical people preeminently and are entitled to great credit on this account. But it is in vain to expect that in this character simply we shall be able to do our duty to the world or to the Church of Christ. All great epochs in the world’s development, after all, owe their presence primarily to theory and speculation. Our religious life and practice can be sound and strong only in connection with a living, vigorous theology. But to be thus living and vigorous, our theology must be more than traditional. It must keep pace with the onward course of human thought, subduing it always with renewed victory to its own power. Not by ignoring the power of error, or fulminating upon it blind ecclesiastical anathemas, can theology be saved from death; but only by meeting and overcoming it in the strength of the Lord.',
        translation: 'Somos um povo eminentemente prático, e merecemos grande crédito por isso. É vão, porém, supor que apenas sob esse caráter seremos capazes de cumprir nosso dever para com o mundo ou para com a Igreja de Cristo. Todas as grandes épocas do desenvolvimento histórico, afinal, devem sua existência primariamente à teoria e à reflexão especulativa. Nossa vida e prática religiosas só podem ser sãs e vigorosas em ligação com uma teologia viva e robusta. Para ser assim viva e robusta, contudo, nossa teologia precisa ir além da mera repetição tradicional: deve acompanhar a marcha do pensamento humano, submetendo-o sempre, com renovada vitória, ao seu próprio poder. Não é ignorando a força do erro, nem fulminando contra ele anátemas eclesiásticos cegos, que a teologia se preserva da morte — mas apenas enfrentando-o e vencendo-o na força do Senhor.'
      },
      {
        num: '§ 4',
        original: 'To contend successfully with any error, it is all-important that we should understand properly and acknowledge fairly the truth in which it finds its life. The polemic, who assails such a system as popery or Puseyism with the assumption that its pretensions are built upon sheer wind, shows himself utterly unfit for his work and must necessarily betray more or less the cause he has undertaken to defend. All error of this sort involves truth, apprehended in a one-sided and extreme way, with the sacrifice of truth in the opposite direction. Hence a purely negative opposition to it, bent simply on the destruction of the system as a whole, must itself also become inevitably one-sided and false, and can only serve so far to justify and sustain what it labors to overthrow. Romanism includes generally some vast truth in every one of its vast errors; and no one is prepared to make war upon the error, who has not felt, in his inmost soul, the authority of its imprisoned truth, and who is not concerned to rescue and save this, while the prison itself is torn to the ground.',
        translation: 'Para combater com êxito qualquer erro, é de suma importância compreender corretamente e reconhecer com justiça a verdade na qual ele encontra sua vida. O polemista que investe contra um sistema como o papado ou o puseyismo[4] partindo do pressuposto de que suas pretensões repousam sobre o puro vento revela-se inteiramente inapto para o seu ofício e acabará, necessariamente, por comprometer a causa que se propôs defender. Todo erro dessa natureza encerra uma verdade apreendida de modo unilateral e extremo, com o sacrifício da verdade na direção oposta. Por isso, uma oposição puramente negativa, empenhada apenas em demolir o sistema em bloco, torna-se inevitavelmente ela própria unilateral e falsa, acabando por justificar e sustentar justamente aquilo que procura derrubar. O romanismo costuma abrigar alguma grande verdade em cada um de seus grandes erros; e ninguém está preparado para guerrear contra o erro se não sentiu, no mais íntimo da alma, a autoridade de sua verdade aprisionada,[5] nem se empenha em resgatá-la e preservá-la enquanto põe abaixo a própria prisão.'
      },
      {
        num: '§ 5',
        original: 'Some have told us that the controversy comes simply to this: whether we shall have a religion of forms or a religion of the spirit. They claim accordingly to be the friends of inward, living, practical piety, and charge upon the opposite tendency a secret disaffection to this great interest, as exalting the letter above the life, and substituting for the fact its mere sign. But the issue in this form is false. Religion is the union of soul and body, spirit and matter. To resolve it into naked forms is indeed to part with the substance for mere show; but it is just as vain to think of holding the substance, where forms are treated with contempt. ... He will be a spiritualist only, and not a formalist. Why not then become at once a Quaker? In its own nature, the issue is false. No such alternative as it supposes has any place in the idea of religion. It separates what God has joined together. Not soul or body, but soul and body, is the formula that represents humanity, as truly after its union with Christ as before.',
        translation: 'Alguns têm afirmado que toda a controvérsia se reduz simplesmente a isto: escolher entre uma religião de formas ou uma religião do espírito. Reivindicam, assim, o título de defensores da piedade interior, viva e prática, imputando à tendência oposta uma secreta aversão a esse grande bem, como se exaltasse a letra acima da vida e substituísse a realidade por seu mero sinal. Colocada nesses termos, porém, a questão é falsa. A religião é união de alma e corpo, espírito e matéria. Reduzi-la a formas vazias é, de fato, trocar a substância pela aparência; mas igualmente vão é supor que se pode conservar a substância quando as formas são tratadas com desprezo. ... Quer-se ser apenas espiritualista, e não formalista — por que não tornar-se, desde logo, um quacre?[6] Por sua própria natureza, o dilema é falso. Semelhante alternativa não encontra lugar na ideia de religião, pois separa aquilo que Deus uniu. Não “alma ou corpo”, mas alma e corpo: eis a fórmula que expressa a humanidade, tanto depois de sua união com Cristo quanto antes.'
      },
      {
        num: '§ 6',
        original: 'Again we are told the controversy has for its object the question whether salvation be an individual concern or something that comes wholly by the church—the fruit of a private, separate transaction of the subject with God’s word and Spirit, or the product of a more comprehensive, inexplicable force, residing in the mystical body of Christ, and showing itself particularly in and through the sacraments. But here again the issue is false and those who plant themselves upon it only betray their own incompetency for intermeddling with the subject. ... The position that religion is an individual interest, a strictly personal concern, a question between a man singly and his Maker, is one which it would be treason to the gospel to reject. ... But if it be so held as to exclude the dependence of the individual spiritual life on the general life of the church, it becomes necessarily one-sided and false. Individualism without the church is as little to be trusted as ecclesiasticism without individual experience. Both separately taken are false, or the truth only in a one-sided way; and the falsehood, sooner or later, must make itself practically felt. The full truth is the union of the two.',
        translation: 'Dizem-nos ainda que a controvérsia gira em torno de saber se a salvação é um assunto individual ou algo que provém inteiramente por meio da Igreja — fruto de uma relação privada e isolada do sujeito com a Palavra e o Espírito de Deus, ou produto de uma força mais abrangente que reside no corpo místico de Cristo e se manifesta de modo particular nos sacramentos e por meio deles. Também aqui, porém, o dilema é falso, e aqueles que se firmam sobre ele apenas revelam sua incompetência para intervir no debate. ... Afirmar que a religião é interesse individual, questão estritamente pessoal entre o ser humano singular e o seu Criador, é uma verdade cuja rejeição seria traição ao Evangelho. ... Contudo, se sustentada de modo a excluir a dependência da vida espiritual individual em relação à vida comum da Igreja, ela se torna necessariamente unilateral e falsa. O individualismo sem a Igreja é tão pouco confiável quanto o eclesiasticismo sem experiência pessoal. Tomados separadamente, ambos são falsos — ou verdades apenas parciais —, e essa falsidade cedo ou tarde se faz sentir na prática. A verdade plena reside na união de ambos.'
      },
      {
        num: '§ 7',
        original: 'But we are told, the issue is properly not between a Grotius or a George Fox and the church, but between the Bible and the church, evangelism and ecclesiasticism. As if the Bible could interpret itself, without the intervention of a human judgment, either public or private! There is gross sophistry in the alternative, as thus presented. In any true statement of the case, neither the judgment of the church nor that of the individual is to be exhibited as a professedly separate source of truth. Romanism and rationalism, in this view, fall here in opposite directions under the same condemnation. ... Neither side of the alternative separately taken is true, and yet neither is absolutely untrue. The church may err; and every man is bound to exercise his own reason in things pertaining to his salvation. But still the church is the pillar and ground of the truth. The Bible lives and has power as God’s word, only in and by the church, the Body of Christ. ... Private judgment, or if anyone please, the use of the Bible in this form, is a sacred right, to be parted with for no price by those whom the truth has made free; but it can hold only in the element of true church authority.',
        translation: 'Replica-se, contudo, que a questão não estaria propriamente entre um Grócio ou um George Fox e a Igreja, mas entre a Bíblia e a Igreja — entre evangelismo e eclesiasticismo. Como se a Bíblia pudesse interpretar-se a si mesma sem a mediação de um juízo humano, público ou privado! Há um sofisma grosseiro na alternativa assim formulada. Numa exposição fiel do problema, nem o juízo da Igreja nem o do indivíduo deve ser apresentado como fonte autônoma e separada de verdade. O romanismo e o racionalismo,[7] sob esse aspecto, incorrem, em direções opostas, na mesma condenação. ... Nenhum dos lados da alternativa, tomado isoladamente, é verdadeiro, e ainda assim nenhum é absolutamente falso. A Igreja pode errar, e cada pessoa tem o dever de exercer sua própria razão nas coisas concernentes à salvação; contudo, a Igreja permanece sendo coluna e baluarte da verdade.[8] A Bíblia vive e opera como Palavra de Deus apenas na Igreja e por meio dela, o Corpo de Cristo. ... O juízo privado — ou, se se preferir, o livre uso pessoal das Escrituras — é um direito sagrado, do qual não devem abrir mão, por preço algum, aqueles a quem a verdade libertou; mas ele só se sustenta legitimamente no elemento da verdadeira autoridade eclesial.'
      },
      {
        num: '§ 8',
        original: 'The case requires a reconciliation of these unhappily divided interests, in such form that the truth which each includes may be saved in the union of both. This of course is not to be reached by yielding to Rome. The very nature of the papacy is that it sacrifices the rights of the individual wholly to the authority of the church, which so far at the same time becomes itself false and dead. Puseyism is but a return toward the same error. We need not this. But as little may we feel ourselves abidingly satisfied with the mere contrary. What is to be reached after, as the true normal form of the Christian life, is such an inward marriage of the two general tendencies, as shall be sufficient to make them one. There is no reason at all why zeal for experimental godliness and zeal for the idea of the church should not go hand in hand together. The single case of Paul, to say nothing of Augustine and Anselm and Luther and many others that might be named, may furnish full proof to the contrary. ... Taking the present state of Protestantism as ultimate and complete, we must despair of its being able to stand against its enemies. Our faith in its divine mission can be intelligent, only as we confidently trust that it will yet in due time surmount its own present position, and stand forth redeemed, and disenthralled from the evils that now oppress it, to complete the Reformation so auspiciously begun in the sixteenth century.',
        translation: 'O caso exige uma reconciliação desses interesses infelizmente divididos, de tal modo que a verdade encerrada em cada um seja preservada na união de ambos. Isso, naturalmente, não se alcança cedendo a Roma: a própria natureza do papado consiste em sacrificar por inteiro os direitos do indivíduo à autoridade da Igreja, que assim se torna, na mesma medida, falsa e morta. O puseyismo nada mais é do que um retorno ao mesmo erro. Não precisamos disso; tampouco podemos dar-nos por definitivamente satisfeitos com o seu mero contrário. O que se deve almejar, como verdadeira forma normal da vida cristã, é um casamento interior dessas duas tendências gerais capaz de torná-las uma só. Não há razão alguma para que o zelo pela piedade vivida e o zelo pela ideia de Igreja não caminhem juntos de mãos dadas: o exemplo singular de Paulo — sem falar de Agostinho, Anselmo, Lutero e tantos outros que poderiam ser lembrados — fornece prova cabal do contrário. ... Tomar o estado atual do protestantismo como definitivo e completo levaria a desesperar de sua capacidade de resistir aos seus adversários. Nossa fé em sua missão divina só pode ser esclarecida na medida em que confiamos que ele saberá, a seu devido tempo, superar sua própria condição presente e erguer-se redimido e liberto dos males que ora o oprimem, para levar a termo a Reforma tão auspiciosamente iniciada no século XVI.'
      }
    ],
    notes: [
      {
        id: 1,
        type: 'Contexto Histórico',
        lemma: 'Discurso de Posse em Reading (25 out. 1844)',
        text: 'Em 25 de outubro de 1844, em Reading (Pensilvânia), o jovem Philip Schaff — então com 25 anos, recém-chegado da Universidade de Berlim — proferiu em alemão sua aula inaugural como professor de História da Igreja e Literatura Bíblica no Seminário Teológico Reformado Alemão de Mercersburg. O discurso ampliado foi publicado em 1845 em alemão (Das Prinzip des Protestantismus) e simultaneamente em inglês, na tradução de seu colega John Williamson Nevin, inaugurando a chamada Teologia de Mercersburg.'
      },
      {
        id: 2,
        type: 'Nota Editorial',
        lemma: 'Entwickelung (desenvolvimento)',
        text: 'Nevin preserva intencionalmente o termo alemão Entwickelung ("desenvolvimento orgânico"), conceito central na historiografia eclesiástica alemã do século XIX (especialmente em August Neander e no debate pós-hegeliano) que estruturará toda a obra posterior de Philip Schaff.'
      },
      {
        id: 3,
        type: 'Contexto Histórico',
        lemma: 'deixar Berlim por Mercersburg',
        text: 'Schaff formou-se em Tübingen, Halle e Berlim — onde atuou como Privatdozent sob a influência de August Neander e F. A. G. Tholuck — antes de aceitar o convite do Sínodo da Igreja Reformada Alemã nos Estados Unidos para lecionar em Mercersburg ao lado de John W. Nevin.'
      },
      {
        id: 4,
        type: 'Contexto Histórico',
        lemma: 'puseyismo',
        text: 'Designação corrente no século XIX para o Movimento de Oxford (Tractarianismo) na Igreja da Inglaterra, associado a Edward Bouverie Pusey (1800–1882) e John Henry Newman. Nevin e Schaff reconheciam a seriedade da crítica oxfordiana ao individualismo protestante, mas rejeitavam sua solução restauracionista voltada para Roma.'
      },
      {
        id: 5,
        type: 'Nota Teológica',
        lemma: 'verdade aprisionada',
        text: 'Princípio metodológico característico de Mercersburg: o erro teológico duradouro não se sustenta pelo absurdo puro, mas por absolutizar uma verdade real arrancada de seu equilíbrio orgânico; superá-lo exige resgatar essa verdade em síntese superior.'
      },
      {
        id: 6,
        type: 'Contexto Histórico',
        lemma: 'quacre',
        text: 'Referência à Sociedade Religiosa dos Amigos (quacres), fundada por George Fox (1624–1691), conhecida pela rejeição dos sacramentos exteriores e das formas litúrgicas fixas em nome da iluminação interior imediata.'
      },
      {
        id: 7,
        type: 'Variante Textual',
        lemma: 'romanismo e racionalismo',
        text: 'A edição original de 1845 contrapõe "Romanism and rationalism" (romanismo e racionalismo) como polos opostos que rompem o vínculo vivo entre Escritura e Igreja. Algumas digitalizações recentes por OCR apresentam a gralha "nationalism", corrigida aqui segundo o argumento do texto.'
      },
      {
        id: 8,
        type: 'Referência Bíblica',
        lemma: 'coluna e baluarte da verdade',
        text: 'Alusão direta a 1 Timóteo 3,15, texto-chave na eclesiologia de Nevin e Schaff para afirmar que a autoridade das Escrituras não se separa historicamente da comunhão viva da Igreja.'
      }
    ]
  }
];
