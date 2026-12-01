/*
 * Banco de termos do Aprendendo.English (inglês para quem fala português).
 *
 * Mesmo formato do js/termos.js: [termo, nivel, conceitos, relacionados]
 *   nivel        i = iniciante · m = intermediário · a = avançado
 *   conceitos    conceitos-chave separados por ";"
 *                cada conceito aceita sinônimos separados por "|"
 *                (o primeiro é o nome exibido; os demais ajudam a detectar na fala)
 *                Os sinônimos vêm em inglês e em português: a explicação pode ser
 *                feita em qualquer uma das duas línguas.
 *   relacionados termos sugeridos para estudar depois, separados por ","
 *                (use o nome exato de outro termo para virar atalho no relatório)
 */
(function () {
  const AREAS = {
    tempos: "Tempos verbais",
    gramatica: "Gramática e estrutura",
    modais: "Condicionais e modais",
    vocabulario: "Vocabulário",
    pronuncia: "Pronúncia",
    conversacao: "Conversação",
    trabalho: "Inglês para o trabalho",
    escrita: "Escrita",
    aprendizado: "Como aprender inglês",
  };

  const BANCO = {
    tempos: [
      ["Simple present", "i", "habits and routines|habit|routine|hábito|rotina; facts and general truths|fact|truth|fato|verdade; -s in the third person|third person|he she it|terceira pessoa|s no final", "Present continuous, Adverbs of frequency"],
      ["Present continuous", "i", "happening now|right now|at the moment|acontecendo agora|agora; to be + -ing|am is are|ing|verbo to be; temporary situations and plans|temporary|plans|temporário|planos", "Simple present, Stative verbs"],
      ["Simple past", "i", "finished action in the past|finished|past|passado|terminada; regular verbs with -ed|ed|regular|regulares; irregular verbs|irregular|went|irregulares|did", "Past continuous, Present perfect vs simple past"],
      ["Past continuous", "i", "action in progress in the past|in progress|was were|estava|em andamento; interrupted by another action|interrupted|when|while|interrompida; background of a story|background|story|cenário|história", "Simple past, Storytelling"],
      ["Present perfect", "m", "have or has + past participle|have|has|past participle|particípio; past connected to the present|connected|until now|até agora|ligação com o presente; experiences, ever and never|experience|ever|never|already|yet|experiência", "Present perfect vs simple past, Present perfect continuous"],
      ["Present perfect vs simple past", "m", "simple past has a finished time|finished time|yesterday|last year|tempo definido; present perfect has no specific time|no specific time|unspecified|sem tempo definido; result or experience now|result|experience|now|resultado", "Present perfect, Simple past"],
      ["Present perfect continuous", "a", "have been + -ing|have been|been|ing; action that started and continues|started|continues|for|since|começou e continua; focus on duration|duration|how long|duração|quanto tempo", "Present perfect, For vs since"],
      ["Past perfect", "a", "had + past participle|had|past participle|particípio; past before another past|before|earlier|antes de outro passado|passado do passado; sequence of events|sequence|order|ordem|sequência", "Simple past, Reported speech"],
      ["Will vs going to", "i", "will for decisions now and predictions|decision|prediction|will|decisão na hora|previsão; going to for plans|plan|intention|going to|plano|intenção; going to with evidence|evidence|look at those clouds|evidência", "Present continuous, Future continuous"],
      ["Future continuous", "m", "will be + -ing|will be|ing; action in progress in the future|in progress|future|andamento no futuro; polite questions about plans|polite|plans|educado", "Will vs going to"],
      ["Used to", "m", "past habits|habit|hábito no passado|costumava; not true anymore|anymore|not now|não mais; be used to is different|be used to|get used to|acostumado|diferente", "Simple past, Would for past habits"],
      ["Would for past habits", "a", "repeated actions in the past|repeated|repetidas|ações repetidas; only actions, not states|actions|not states|estados|ação; nostalgic stories|stories|memories|lembranças|histórias", "Used to"],
      ["For vs since", "i", "for with a period of time|for|period|duration|período; since with a starting point|since|starting point|início|ponto de partida; used with present perfect|present perfect|have", "Present perfect, Present perfect continuous"],
    ],
    gramatica: [
      ["Articles a / an / the", "i", "a and an are indefinite|indefinite|a|an|indefinido; the is definite|definite|specific|the|definido|específico; an before a vowel sound|vowel sound|som de vogal|an hour", "Countable vs uncountable nouns"],
      ["Countable vs uncountable nouns", "i", "countable can be counted|countable|count|contável; uncountable has no plural|uncountable|no plural|incontável|water|information; much, many and a lot of|much|many|a lot of|little|few", "Articles a / an / the, Quantifiers"],
      ["Quantifiers", "m", "some and any|some|any; much and many|much|many; a few and a little|few|little|pouco|poucos", "Countable vs uncountable nouns"],
      ["Prepositions in / on / at", "i", "at for exact points|at|exact|specific time|ponto exato|horário; on for days and surfaces|on|days|surface|dias|superfície; in for months, years and enclosed spaces|in|months|years|inside|meses|anos|dentro", "Prepositions of movement"],
      ["Prepositions of movement", "m", "to and into|to|into|para|para dentro; through and across|through|across|através; out of and onto|out of|onto|from|de", "Prepositions in / on / at, Phrasal verbs"],
      ["Comparatives and superlatives", "i", "-er and more|er|more|comparativo|mais; -est and the most|est|the most|superlativo|o mais; irregular forms|good better best|bad worse worst|irregular", "Adjective order"],
      ["Adjective order", "m", "opinion before fact|opinion|opinião; size, age, shape, color|size|age|shape|color|tamanho|idade|cor; origin, material and purpose|origin|material|purpose|origem|material", "Comparatives and superlatives"],
      ["Passive voice", "m", "to be + past participle|be|past participle|particípio|ser; focus on the action or object|focus|object|action|foco|objeto; by for the agent|by|agent|agente|quem fez", "Present perfect, Formal vs informal English"],
      ["Relative clauses", "m", "who for people|who|pessoas; which and that for things|which|that|coisas; defining vs non-defining with commas|defining|non-defining|commas|vírgula|essencial", "Linking words"],
      ["Reported speech", "a", "reporting what someone said|reporting|said|told|discurso indireto|o que alguém disse; backshift of tenses|backshift|tense changes|past|voltar o tempo; say vs tell|say|tell|told me", "Past perfect, Say vs tell"],
      ["Gerund vs infinitive", "m", "gerund is verb + -ing|gerund|ing|gerúndio; infinitive is to + verb|infinitive|to|infinitivo; some verbs change meaning|meaning|stop|remember|try|muda o sentido", "Phrasal verbs"],
      ["Question formation", "i", "auxiliary before the subject|auxiliary|do|does|did|auxiliar; wh- words|what|where|why|how|who|palavras de pergunta; subject questions without do|subject question|who called|sem auxiliar", "Question tags, Simple present"],
      ["Question tags", "m", "short question at the end|tag|end|no final|pergunta curta; positive sentence, negative tag|positive|negative|opposite|oposto; confirming or checking|confirm|check|right|confirmar|né", "Question formation, Intonation"],
      ["Stative verbs", "m", "states, not actions|states|not actions|estado|não ação; not used in continuous|continuous|ing|not used|não usa; know, like, want, believe|know|like|want|believe|need|own", "Present continuous"],
      ["Subject-verb agreement", "i", "singular subject, singular verb|singular|concordância|sujeito; he, she, it take -s|he she it|third person|s|terceira pessoa; tricky subjects like everyone|everyone|people|news|team|coletivo", "Simple present"],
    ],
    modais: [
      ["Zero conditional", "i", "general truths and facts|general truth|fact|always|verdade geral|fato; if + present, present|if|present|presente; when can replace if|when|whenever|quando", "First conditional"],
      ["First conditional", "i", "real future possibility|real|possible|future|possibilidade real|futuro; if + present, will|if|will|present; consequence|consequence|result|consequência", "Zero conditional, Second conditional"],
      ["Second conditional", "m", "imaginary or unlikely present or future|imaginary|unlikely|hypothetical|imaginário|improvável; if + past, would|if|past|would; were for all persons|were|if i were you|conselho", "First conditional, Third conditional, Wish and if only"],
      ["Third conditional", "a", "imaginary past|past|imaginary|regret|passado imaginário|arrependimento; if + had + participle|had|participle|particípio; would have + participle|would have|consequence|teria", "Second conditional, Mixed conditionals"],
      ["Mixed conditionals", "a", "mix of past and present|mix|past|present|misturar; past condition, present result|past condition|present result|resultado no presente; present condition, past result|present condition|past result", "Third conditional, Second conditional"],
      ["Can / could / be able to", "i", "ability|can|able|habilidade|consegue; permission and requests|permission|request|may i|permissão|pedido; could for past ability and politeness|could|past|polite|educado|passado", "Polite requests"],
      ["Must vs have to", "m", "must is internal obligation|must|internal|personal|obrigação pessoal; have to is external obligation|have to|external|rules|regras|obrigação externa; mustn't vs don't have to|mustn't|don't have to|proibido|não precisa", "Should and ought to"],
      ["Should and ought to", "i", "advice|advice|recommendation|conselho|recomendação; opinion about the right thing|right thing|opinion|deveria; should have for regret|should have|regret|deveria ter", "Must vs have to, Giving opinions"],
      ["May / might / could (possibility)", "m", "possibility|possible|maybe|possibilidade|talvez; might is less certain|less certain|might|menos certeza; must and can't for deduction|deduction|must be|can't be|dedução", "Can / could / be able to"],
      ["Wish and if only", "a", "wish + past for the present|wish|past|present|desejo; wish + had for past regrets|had|regret|arrependimento|passado; wish + would for annoying habits|would|annoying|irritante", "Second conditional, Third conditional"],
    ],
    vocabulario: [
      ["Phrasal verbs", "i", "verb + particle|verb|particle|preposition|verbo|partícula; meaning changes|meaning|different|muda o sentido|idiomático; separable or not|separable|inseparable|separável", "Prepositions of movement, Collocations"],
      ["False friends", "i", "look similar but mean different|look similar|different meaning|parecidos|sentido diferente|falsos cognatos; actually, pretend, push|actually|pretend|push|realize|exquisite; common mistakes for Brazilians|brazilians|mistake|erro comum|brasileiros", "Cognates"],
      ["Cognates", "i", "similar words in both languages|similar|same origin|parecidas|mesma origem; help understanding|help|understand|ajudam|entender; Latin origin|latin|latim|origem", "False friends"],
      ["Collocations", "m", "words that go together|go together|naturally|combinam|naturais; make a decision, heavy rain|make a decision|heavy rain|strong coffee|exemplos; sound natural|natural|native|fluent|nativo", "Make vs do, Phrasal verbs"],
      ["Make vs do", "i", "make for creating|make|create|produce|criar|produzir; do for tasks and activities|do|task|activity|tarefa|atividade; fixed expressions|fixed|expressions|make a mistake|do homework|expressões fixas", "Collocations"],
      ["Say vs tell", "i", "say something|say|something|dizer algo; tell someone|tell|someone|tell me|contar para alguém; fixed expressions with tell|tell the truth|tell a story|tell a lie|expressões", "Reported speech"],
      ["Idioms", "m", "meaning is not literal|not literal|figurative|figurado|não literal; learn in context|context|contexto|uso; break the ice, piece of cake|break the ice|piece of cake|exemplos", "Collocations, Small talk"],
      ["Prefixes and suffixes", "m", "prefixes change the meaning|prefix|un|re|dis|prefixo; suffixes change the word class|suffix|ness|tion|ful|less|sufixo|classe; build vocabulary faster|vocabulary|build|faster|vocabulário", "Word families"],
      ["Word families", "m", "same root|root|raiz|família; noun, verb, adjective, adverb|noun|verb|adjective|adverb|substantivo|verbo|adjetivo; decide, decision, decisive|decide|decision|exemplo", "Prefixes and suffixes"],
      ["Formal vs informal English", "m", "register|register|registro|contexto; formal for work and writing|formal|work|email|trabalho; informal with friends|informal|friends|contractions|gonna|amigos|contrações", "Professional emails, Linking words"],
      ["Adverbs of frequency", "i", "always, usually, sometimes, never|always|usually|sometimes|never|often|frequência; before the main verb|before|main verb|antes do verbo; after the verb to be|after be|to be|depois do to be", "Simple present"],
    ],
    pronuncia: [
      ["TH sound", "i", "tongue between the teeth|tongue|teeth|língua entre os dentes; voiced and voiceless|voiced|voiceless|this|think|sonoro|surdo; not t, d, f or s|not|t|d|f|s|não é", "Minimal pairs"],
      ["-ed endings", "i", "three sounds|three|t|d|id|três sons; id after t and d|id|wanted|needed; don't add a vowel|extra vowel|vogal|silent|não pronuncia o e", "Simple past, Connected speech"],
      ["-s endings", "i", "three sounds|s|z|iz|três sons; iz after s, sh, ch|iz|watches|buses; plural and third person|plural|third person|terceira pessoa", "Simple present"],
      ["Word stress", "m", "one syllable is stronger|stress|syllable|stronger|sílaba tônica|mais forte; changes meaning|meaning|record|present|muda o sentido; dictionary marks|dictionary|mark|dicionário", "Schwa, Sentence stress"],
      ["Schwa", "m", "most common sound in English|common|frequente|mais comum; weak unstressed vowel|weak|unstressed|vogal fraca|átona; uh sound|uh|about|banana|som neutro", "Word stress, Connected speech"],
      ["Sentence stress", "m", "content words are stressed|content words|nouns|verbs|palavras de conteúdo; function words are weak|function words|weak|palavras funcionais|fracas; English rhythm|rhythm|stress timed|ritmo", "Word stress, Intonation"],
      ["Connected speech", "a", "words link together|linking|link|junta|ligação; reductions like gonna and wanna|gonna|wanna|reduction|redução; helps listening|listening|understand natives|entender nativos|compreensão", "Schwa, Listening strategies"],
      ["Minimal pairs", "i", "words with one sound different|one sound|different|um som diferente; ship and sheep|ship|sheep|bit|beat; train the ear|train|ear|listen|treinar o ouvido", "TH sound, Vowel length"],
      ["Vowel length", "m", "short and long vowels|short|long|curta|longa; changes meaning|meaning|ship|sheep|muda o sentido; Portuguese has no difference|portuguese|português|não existe", "Minimal pairs"],
      ["Intonation", "m", "rising and falling|rising|falling|sobe|desce; yes or no questions rise|yes no question|rise|perguntas de sim ou não; shows emotion and meaning|emotion|attitude|meaning|emoção|intenção", "Question tags, Sentence stress"],
      ["Silent letters", "i", "letters not pronounced|silent|not pronounced|muda|não pronuncia; knife, hour, listen|knife|hour|listen|island|exemplos; learn by listening|listening|ouvir|dictionary", "Word stress"],
    ],
    conversacao: [
      ["Small talk", "i", "light topics|weather|weekend|light|assuntos leves|tempo; open questions|open question|how was|perguntas abertas; keeps the conversation going|keep going|follow up|manter a conversa", "Asking for clarification, Idioms"],
      ["Asking for clarification", "i", "could you repeat|repeat|say that again|repetir; what do you mean|what do you mean|meaning|o que quer dizer; it's ok not to understand|it's ok|normal|tudo bem não entender", "Listening strategies, Small talk"],
      ["Giving opinions", "i", "I think, in my opinion|i think|in my opinion|i believe|eu acho|na minha opinião; give a reason|because|reason|motivo|porque; soften the opinion|i guess|maybe|might|suavizar", "Agreeing and disagreeing, Should and ought to"],
      ["Agreeing and disagreeing", "m", "agree|i agree|exactly|concordo; disagree politely|i see your point|but|discordar|educado; avoid being too direct|direct|soften|polite|direto demais", "Giving opinions, Polite requests"],
      ["Polite requests", "i", "could you, would you|could you|would you|poderia; would you mind + -ing|would you mind|ing|se importaria; please is not enough|please|tone|não basta|tom", "Can / could / be able to, Formal vs informal English"],
      ["Storytelling", "m", "past tenses together|past|tenses|past continuous|tempos do passado; sequence words|first|then|after that|finally|sequência; reaction and feeling|feeling|reaction|emoção|reação", "Past continuous, Linking words"],
      ["Fillers in English", "m", "words to gain time|gain time|ganhar tempo|well; well, let me think|well|let me think|you know|i mean; better than Portuguese fillers|portuguese|né|tipo|em português|evitar", "Asking for clarification"],
      ["Talking about yourself", "i", "name, job and where you are from|name|job|from|nome|trabalho; hobbies and interests|hobbies|interests|like|gosto; ask back|and you|what about you|perguntar de volta", "Self-introduction at work, Small talk"],
    ],
    trabalho: [
      ["Self-introduction at work", "i", "name and role|role|position|cargo|função; what you do and your team|team|work on|responsável|time; short and clear|short|clear|curto|claro", "Talking about yourself, Job interview"],
      ["Job interview", "m", "tell me about yourself|tell me about yourself|apresentação; STAR method for examples|star|situation|task|action|result|exemplos; questions for the interviewer|questions|ask|perguntas para o entrevistador", "Self-introduction at work, Talking about yourself"],
      ["Meetings", "m", "opening and agenda|agenda|start|pauta; giving updates|update|progress|atualização|status; interrupting politely|sorry to interrupt|can i add|interromper", "Agreeing and disagreeing, Asking for clarification"],
      ["Professional emails", "i", "greeting and closing|dear|hi|best regards|saudação|despedida; clear subject and purpose|subject|purpose|assunto|objetivo; polite and concise|polite|concise|educado|direto", "Formal vs informal English, Linking words"],
      ["Presentations", "m", "structure|introduction|conclusion|estrutura|introdução; signposting|first|moving on|to sum up|transições; slow down and pause|slow|pause|devagar|pausa", "Sentence stress, Linking words"],
      ["Negotiation", "a", "make a proposal|proposal|offer|proposta; conditions with if|if|condition|conditional|condição; polite disagreement|polite|i see your point|discordar educadamente", "First conditional, Agreeing and disagreeing"],
      ["Giving feedback in English", "m", "be specific|specific|example|específico; positive first, then improvement|positive|improvement|could|melhorar; soft language|might|maybe consider|suave", "Should and ought to, Polite requests"],
    ],
    escrita: [
      ["Paragraph structure", "i", "topic sentence|topic sentence|main idea|ideia principal; supporting details|support|details|examples|detalhes|exemplos; one idea per paragraph|one idea|uma ideia", "Essay structure, Linking words"],
      ["Linking words", "i", "addition: and, also, moreover|and|also|moreover|furthermore|adição; contrast: but, however|but|however|although|contraste; cause and result: because, so|because|so|therefore|causa|consequência", "Paragraph structure, Relative clauses"],
      ["Essay structure", "m", "introduction with thesis|introduction|thesis|introdução|tese; body paragraphs|body|paragraphs|desenvolvimento; conclusion|conclusion|summary|conclusão|resumo", "Paragraph structure"],
      ["Punctuation in English", "m", "comma rules|comma|vírgula; apostrophe for contractions and possession|apostrophe|it's|its|apóstrofo; capital letters|capital|i|days|months|maiúscula", "Run-on sentences"],
      ["Run-on sentences", "m", "two sentences joined without punctuation|joined|run-on|frases emendadas; comma splice|comma splice|vírgula; fix with period, conjunction or semicolon|period|conjunction|semicolon|ponto|conjunção", "Punctuation in English, Linking words"],
      ["Contractions", "i", "short forms|don't|it's|i'm|forma curta; informal tone|informal|tone|informal; avoid in formal writing|formal|avoid|evitar no formal", "Formal vs informal English"],
      ["Avoiding direct translation", "m", "think in English|think in english|pensar em inglês; translation sounds unnatural|unnatural|literal|tradução literal|estranho; learn whole phrases|phrases|chunks|frases inteiras|blocos", "Collocations, False friends"],
    ],
    aprendizado: [
      ["Comprehensible input", "m", "understand most of it|understand|most|entender a maior parte; a little above your level|above your level|i+1|um pouco acima; lots of listening and reading|listening|reading|input|ouvir|ler", "Listening strategies, Immersion"],
      ["Shadowing", "m", "repeat right after the audio|repeat|after|imitar|repetir; copy rhythm and intonation|rhythm|intonation|ritmo|entonação; improves pronunciation and fluency|pronunciation|fluency|pronúncia|fluência", "Connected speech, Intonation"],
      ["Spaced repetition", "m", "review at increasing intervals|review|intervals|revisar|intervalos; before forgetting|forget|esquecer|curva do esquecimento; flashcards and apps|flashcards|anki|apps", "Active vs passive vocabulary"],
      ["Active vs passive vocabulary", "i", "passive is what you understand|passive|understand|entende|passivo; active is what you use|active|use|speak|write|usa|ativo; practice to activate|practice|use it|praticar", "Spaced repetition, Collocations"],
      ["CEFR levels", "i", "A1 to C2|a1|a2|b1|b2|c1|c2|níveis; common European framework|european|framework|quadro europeu; can-do descriptions|can do|what you can do|o que consegue fazer", "Comprehensible input"],
      ["Immersion", "i", "surround yourself with English|surround|everyday|cercar|dia a dia; series, music and podcasts|series|music|podcasts|séries|música; change device language|device|phone|celular|idioma do aparelho", "Comprehensible input, Listening strategies"],
      ["Listening strategies", "m", "listen for the main idea|main idea|gist|ideia principal; don't translate every word|every word|translate|traduzir tudo; subtitles in English|subtitles|captions|legenda em inglês", "Connected speech, Comprehensible input"],
      ["Speaking practice", "i", "speak from the start|speak|from the start|falar desde o início; mistakes are part of it|mistakes|errors|errar|erros fazem parte; talk to yourself or record|record|talk to yourself|gravar|falar sozinho", "Shadowing, Fillers in English"],
    ],
  };

  const NIVEL = { i: "iniciante", m: "intermediario", a: "avancado" };
  const slug = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const TERMOS = [];
  for (const [area, lista] of Object.entries(BANCO)) {
    for (const [termo, nivel, conceitos, relacionados] of lista) {
      TERMOS.push({
        id: slug(termo),
        termo,
        area,
        nivel: NIVEL[nivel],
        conceitos: conceitos.split(";").map((c) => {
          const alts = c.split("|").map((a) => a.trim()).filter(Boolean);
          return { nome: alts[0], alts };
        }),
        relacionados: relacionados.split(",").map((r) => r.trim()).filter(Boolean),
      });
    }
  }

  window.APRENDENDO_TRILHA = {
    prefixo: "aprendendo-english:",
    avaliador: "um professor de inglês experiente, que ensina brasileiros. Avalie o conteúdo e também a correção do inglês usado (gramática, vocabulário e naturalidade), listando os erros em \"imprecisoes\"",
    linksExtras: [
      ["Cambridge Dictionary", "https://dictionary.cambridge.org/search/english/direct/?q={q}", []],
      ["YouGlish", "https://youglish.com/pronounce/{q}/english", ["pronuncia"]],
    ],
    padrao: { idioma: "en-US" },
    preenchimento: {
      "you know": "you know", "i mean": "I mean", "kind of": "kind of", "sort of": "sort of",
      um: "um", uh: "uh", erm: "erm", basically: "basically", actually: "actually", literally: "literally",
    },
  };
  window.APRENDENDO_AREAS = AREAS;
  window.APRENDENDO_TERMOS = TERMOS;
})();
