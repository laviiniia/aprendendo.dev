/*
 * Banco de termos do Aprendendo.Design (UX/UI e design de produto).
 *
 * Mesmo formato do js/termos.js: [termo, nivel, conceitos, relacionados]
 *   nivel        i = iniciante · m = intermediário · a = avançado
 *   conceitos    conceitos-chave separados por ";"
 *                cada conceito aceita sinônimos separados por "|"
 *                (o primeiro é o nome exibido; os demais ajudam a detectar na fala)
 *   relacionados termos sugeridos para estudar depois, separados por ","
 *                (use o nome exato de outro termo para virar atalho no relatório)
 */
(function () {
  const AREAS = {
    fundamentos: "Fundamentos visuais",
    tipografia: "Tipografia",
    cor: "Cor",
    layout: "Layout e grid",
    pesquisa: "Pesquisa com usuários",
    arquitetura: "Arquitetura de informação",
    interacao: "Design de interação",
    ui: "Componentes de interface",
    sistemas: "Design systems",
    acessibilidade: "Acessibilidade",
    processo: "Processo e métodos",
    conteudo: "UX writing e conteúdo",
    carreira: "Carreira e portfólio",
  };

  const BANCO = {
    fundamentos: [
      ["Hierarquia visual", "i", "ordem de leitura|o que ver primeiro|ordem|prioridade; tamanho, cor e peso|tamanho|peso|cor|contraste; guia o olhar|guiar|olhar|atenção", "Contraste, Ponto focal, Escala tipográfica"],
      ["Contraste", "i", "diferença entre elementos|diferença|diferente; destaque|chamar atenção|destacar; tamanho, cor, forma ou peso|tamanho|cor|forma|peso", "Hierarquia visual, Contraste de cor (WCAG)"],
      ["Alinhamento", "i", "linha invisível|eixo|linha; organização e ordem|organizado|ordem|limpo; conectar elementos|conecta|relação", "Grid de colunas, Proximidade"],
      ["Proximidade", "i", "elementos próximos|perto|próximo; agrupamento|grupo|agrupar|relacionados; espaço separa grupos|espaço|distância|separar", "Leis da Gestalt, Espaço em branco"],
      ["Repetição e consistência", "i", "repetir padrões|repetir|padrão; consistência|consistente|coerente; reconhecimento|aprender uma vez|familiar", "Design system, Design tokens"],
      ["Espaço em branco", "i", "espaço negativo|espaço vazio|respiro|respirar; legibilidade e foco|legibilidade|foco|clareza; não é desperdício|não é espaço perdido|elegância|sofisticação", "Proximidade, Escala de espaçamento"],
      ["Leis da Gestalt", "m", "percepção do todo|todo|conjunto|cérebro; proximidade e semelhança|proximidade|semelhança|similaridade; fechamento e continuidade|fechamento|continuidade|figura e fundo", "Proximidade, Hierarquia visual"],
      ["Equilíbrio", "m", "peso visual|peso; simétrico|simetria; assimétrico|assimetria|dinâmico", "Ponto focal, Regra dos terços"],
      ["Ponto focal", "i", "onde o olho vai primeiro|primeiro|atenção; um elemento dominante|dominante|destaque|principal; evitar competir|competição|muitos destaques", "Hierarquia visual, Contraste"],
      ["Ritmo visual", "m", "repetição com variação|repetição|variação; fluxo|movimento|percorrer; intervalos regulares|intervalo|cadência|espaçamento", "Repetição e consistência, Escala de espaçamento"],
      ["Escala e proporção", "m", "tamanho relativo|relação de tamanho|proporção; importância|ênfase|hierarquia; proporção áurea ou escala modular|áurea|modular|razão", "Escala tipográfica, Hierarquia visual"],
    ],
    tipografia: [
      ["Serifa vs sem serifa", "i", "serifa|traço no final|pezinho; sem serifa|sans serif|limpa; personalidade e uso|personalidade|tom|tela|impresso", "Pareamento de fontes, Legibilidade vs leiturabilidade"],
      ["Escala tipográfica", "m", "tamanhos pré-definidos|tamanhos|conjunto de tamanhos; razão entre tamanhos|razão|proporção|modular; hierarquia de títulos|títulos|h1|hierarquia", "Hierarquia visual, Design tokens"],
      ["Altura de linha", "i", "espaço entre linhas|entrelinha|line height|leading; legibilidade|leitura|ler; maior em textos longos|1,5|texto corrido|parágrafo", "Comprimento de linha, Legibilidade vs leiturabilidade"],
      ["Comprimento de linha", "m", "caracteres por linha|caracteres|largura da linha; 45 a 75 caracteres|45|75|ideal; linhas longas cansam|cansa|perder a linha|voltar", "Altura de linha, Grid de colunas"],
      ["Kerning e tracking", "m", "kerning|par de letras|entre duas letras; tracking|espaçamento geral|entre todas as letras|letter spacing; ajuste fino|ajuste|caixa alta|títulos", "Peso e estilo da fonte"],
      ["Pareamento de fontes", "m", "combinar fontes|combinar|par; contraste entre elas|contraste|diferentes; poucas famílias|duas fontes|no máximo|limite", "Serifa vs sem serifa, Hierarquia visual"],
      ["Legibilidade vs leiturabilidade", "m", "legibilidade|distinguir letras|reconhecer caracteres|legibility; leiturabilidade|conforto de leitura|readability|texto longo; tamanho, espaçamento e contraste|tamanho|espaçamento|contraste", "Altura de linha, Comprimento de linha"],
      ["Peso e estilo da fonte", "i", "peso|negrito|bold|regular|light; itálico|estilo|ênfase; criar hierarquia|hierarquia|destaque|diferenciar", "Escala tipográfica, Hierarquia visual"],
      ["Fontes variáveis", "a", "um arquivo|único arquivo|arquivo; eixos|peso contínuo|largura|eixo; performance e flexibilidade|desempenho|performance|flexível", "Peso e estilo da fonte"],
      ["Tipografia responsiva", "m", "tamanho muda com a tela|tela|viewport|dispositivo; unidades relativas|rem|em|clamp|relativa; manter a leitura|legibilidade|mobile|celular", "Design responsivo, Escala tipográfica"],
    ],
    cor: [
      ["Propriedades da cor", "i", "matiz|hue|qual cor; saturação|intensidade|vivacidade|pureza; brilho|luminosidade|claro ou escuro|valor", "Modelos de cor, Paleta de cores"],
      ["Psicologia das cores", "i", "emoções|sensação|sentimento; cultura e contexto|cultura|contexto|depende; marca e significado|marca|significado|associação", "Paleta de cores"],
      ["Harmonias de cores", "m", "círculo cromático|roda de cores|círculo; complementares|opostas|complementar; análogas e tríade|análogas|vizinhas|tríade", "Paleta de cores, Propriedades da cor"],
      ["Regra 60-30-10", "i", "60% dominante|60|dominante|base; 30% secundária|30|secundária; 10% destaque|10|destaque|acento", "Paleta de cores, Hierarquia visual"],
      ["Paleta de cores", "i", "cor primária|primária|marca; neutras|cinzas|neutros; cores de estado|sucesso|erro|alerta|feedback", "Cores semânticas, Design tokens"],
      ["Cores semânticas", "m", "significado|função|papel; erro, sucesso e alerta|erro|sucesso|alerta|aviso; não depender só da cor|ícone|texto junto|só a cor", "Paleta de cores, Daltonismo"],
      ["Modo escuro", "m", "não é só inverter|inverter|não é inverter; evitar preto puro|preto puro|cinza escuro; ajustar saturação e contraste|saturação|contraste|elevação", "Design tokens, Contraste de cor (WCAG)"],
      ["Modelos de cor", "m", "RGB|tela|luz; CMYK|impressão|tinta; HEX e HSL|hex|hsl|hexadecimal", "Propriedades da cor"],
      ["Gradiente", "i", "transição entre cores|transição|mistura; linear ou radial|linear|radial; profundidade e destaque|profundidade|volume|destaque", "Harmonias de cores"],
    ],
    layout: [
      ["Grid de colunas", "i", "colunas|divisão em colunas; gutter e margem|gutter|calha|margem|espaço entre colunas; consistência e alinhamento|alinhamento|consistência|estrutura", "Alinhamento, Design responsivo"],
      ["Grid de 8 pontos", "m", "múltiplos de 8|8|oito|múltiplo; espaçamento consistente|consistência|espaçamento|ritmo; facilita o handoff|desenvolvimento|telas|escala", "Escala de espaçamento, Design tokens"],
      ["Escala de espaçamento", "m", "valores fixos de espaço|valores|escala|tamanhos de espaço; consistência|consistente|padrão; tokens|token|variável", "Grid de 8 pontos, Espaço em branco"],
      ["Design responsivo", "i", "adapta à tela|adaptar|tamanho de tela|dispositivo; breakpoints|ponto de quebra|breakpoint; layout fluido|fluido|flexível|porcentagem", "Mobile first, Breakpoints"],
      ["Mobile first", "i", "começar pelo celular|celular|mobile|menor tela; priorizar conteúdo|prioridade|essencial|o que importa; expandir para telas maiores|desktop|expandir|progressivo", "Design responsivo"],
      ["Breakpoints", "m", "ponto onde o layout muda|muda o layout|quebra; baseado no conteúdo|conteúdo|quando quebra; larguras comuns|768|1024|tablet|desktop", "Design responsivo, Grid de colunas"],
      ["Padrão F e padrão Z", "m", "padrão F|f|texto|leitura em F; padrão Z|z|zigue-zague|páginas simples; como o olho percorre|olhar|varredura|escaneia", "Hierarquia visual, Ponto focal"],
      ["Regra dos terços", "i", "dividir em três|terços|nove partes|3x3; pontos de interseção|interseção|cruzamento; composição mais dinâmica|composição|interessante|dinâmica", "Equilíbrio, Ponto focal"],
      ["Above the fold", "i", "visível sem rolar|sem rolar|primeira tela|dobra; prioridade de conteúdo|prioridade|mais importante; o usuário rola|rolagem|scroll|mito", "Hierarquia visual, Padrão F e padrão Z"],
      ["Cards e layout modular", "i", "blocos independentes|bloco|módulo|card; agrupa informações|agrupar|conteúdo relacionado; reorganiza em telas diferentes|responsivo|reorganizar|grade", "Card, Grid de colunas"],
    ],
    pesquisa: [
      ["Entrevista com usuários", "i", "perguntas abertas|aberta|por quê; não induzir|neutra|não sugerir|viés; entender comportamento e dores|dor|comportamento|necessidade|contexto", "Persona, Viés de confirmação"],
      ["Persona", "i", "usuário fictício|fictício|representação|arquétipo; baseada em pesquisa|pesquisa|dados|real; objetivos e dores|objetivo|dor|necessidade|comportamento", "Entrevista com usuários, Mapa de empatia"],
      ["Jornada do usuário", "i", "etapas|passo a passo|fases; pensamentos e sentimentos|sentimento|emoção|pensamento; pontos de dor e oportunidades|dor|oportunidade|atrito", "Persona, Blueprint de serviço"],
      ["Teste de usabilidade", "i", "usuários reais|usuário real|participantes; tarefas|tarefa|cenário; observar sem ajudar|observar|não ajudar|pensar em voz alta", "Avaliação heurística, Métricas de UX"],
      ["Pesquisa qualitativa vs quantitativa", "m", "qualitativa|por quê|entrevista|profundidade; quantitativa|quanto|números|escala|questionário; combinar as duas|combinar|complementar|triangular", "Entrevista com usuários, Teste A/B"],
      ["Card sorting", "m", "usuários agrupam|agrupar|organizar cartões|cartões; aberto ou fechado|aberto|fechado|categorias; organizar a navegação|navegação|categorias|modelo mental", "Tree testing, Taxonomia"],
      ["Teste A/B", "m", "duas versões|versão a e b|variações; dividir o tráfego|tráfego|grupos|aleatório; significância estatística|significância|estatística|amostra|métrica", "Métricas de UX, Pesquisa qualitativa vs quantitativa"],
      ["Jobs to be done", "m", "trabalho que o usuário contrata|contratar|trabalho|job; progresso desejado|progresso|resultado|objetivo; foco no contexto, não no perfil|contexto|situação|não demografia", "Persona, Entrevista com usuários"],
      ["Mapa de empatia", "i", "o que pensa e sente|pensa|sente; o que diz e faz|diz|faz; vê e ouve|vê|ouve|dores e ganhos", "Persona, Jornada do usuário"],
      ["Viés de confirmação", "m", "buscar o que confirma|confirmar|confirma o que já acredita; perguntas indutoras|induzir|indutora|sugerir resposta; distorce a pesquisa|distorcer|viés|neutralidade", "Entrevista com usuários"],
      ["Métricas de UX", "m", "taxa de sucesso|sucesso|completar tarefa|conclusão; tempo na tarefa|tempo|eficiência; satisfação|nps|sus|csat", "Teste de usabilidade, Teste A/B"],
      ["Pesquisa de mesa (desk research)", "i", "dados que já existem|existentes|secundária|já existem; concorrentes e estudos|concorrente|estudo|benchmark|artigos; antes de ir a campo|começo|barato|antes", "Análise de concorrentes"],
      ["Análise de concorrentes", "i", "estudar concorrentes|concorrente|benchmark; pontos fortes e fracos|forte|fraco|oportunidade; não copiar|não é copiar|inspiração|diferenciar", "Pesquisa de mesa (desk research)"],
    ],
    arquitetura: [
      ["Arquitetura de informação", "i", "organizar conteúdo|organizar|estrutura; rotular|rótulos|nomes; facilitar encontrar|encontrar|achar|navegação", "Mapa do site, Taxonomia"],
      ["Mapa do site", "i", "estrutura de páginas|páginas|telas; hierarquia|árvore|níveis; visão geral do produto|visão geral|planejar|mapa", "Arquitetura de informação, Fluxo de usuário"],
      ["Taxonomia", "m", "classificação|categorias|classificar; rótulos consistentes|rótulos|nomes|vocabulário; hierarquia de categorias|hierarquia|subcategoria|níveis", "Card sorting, Arquitetura de informação"],
      ["Tree testing", "m", "testar a hierarquia|árvore|estrutura|hierarquia; sem interface visual|sem layout|só texto|sem visual; usuários acham o item|encontrar|tarefa|onde clicaria", "Card sorting, Mapa do site"],
      ["Fluxo de usuário", "i", "passos para um objetivo|passos|caminho|objetivo; decisões e caminhos alternativos|decisão|alternativo|erro; entrada e saída|início|fim|ponto de entrada", "Jornada do usuário, Wireframe"],
      ["Padrões de navegação", "i", "menu|barra de navegação|tab bar|abas; menu hambúrguer|hambúrguer|escondido; breadcrumbs e busca|breadcrumb|busca|trilha", "Arquitetura de informação, Navegação"],
      ["Modelo mental", "m", "o que o usuário espera|expectativa|espera; experiências anteriores|experiência|outros produtos|aprendeu; alinhar o design|alinhar|corresponder|quebra", "Lei de Jakob, Card sorting"],
      ["Divulgação progressiva", "m", "mostrar aos poucos|aos poucos|progressivo; o essencial primeiro|essencial|principal|básico; reduz a sobrecarga|carga cognitiva|sobrecarga|complexidade", "Carga cognitiva, Lei de Hick"],
    ],
    interacao: [
      ["Affordance", "i", "o objeto sugere o uso|sugere|indica como usar|percebido; percepção do usuário|percepção|parece clicável|parece; botão parece apertável|apertável|clicável|pegar", "Signifier, Feedback de interface"],
      ["Signifier", "m", "sinal visível|sinal|pista|indicador; mostra onde agir|onde clicar|onde agir|ação; complementa a affordance|affordance|norman|comunica", "Affordance"],
      ["Feedback de interface", "i", "resposta a uma ação|resposta|reação|retorno; imediato|na hora|rápido|imediato; estado do sistema|estado|o que aconteceu|status", "Microinteração, Estados de componente"],
      ["Microinteração", "m", "pequena interação|detalhe|pequena; gatilho, regra e feedback|gatilho|regra|feedback|loop; deixa a interface viva|prazer|encantar|animação", "Feedback de interface, Animação na interface"],
      ["Lei de Fitts", "m", "tempo para alcançar o alvo|tempo|alcançar|apontar; tamanho do alvo|tamanho|maior|área; distância|distância|longe|perto|cantos", "Área de toque, Lei de Hick"],
      ["Lei de Hick", "m", "mais opções, mais tempo|opções|escolhas|quantidade; tempo de decisão|decisão|decidir|tempo; reduzir e agrupar|reduzir|simplificar|agrupar", "Divulgação progressiva, Carga cognitiva"],
      ["Lei de Jakob", "m", "usuários passam mais tempo em outros sites|outros sites|outros produtos; esperam o mesmo funcionamento|esperam|convenção|padrão; não reinventar|reinventar|familiar|consistência", "Modelo mental, Repetição e consistência"],
      ["Carga cognitiva", "m", "esforço mental|esforço|mental|pensar; memória de trabalho|memória|lembrar|reconhecer; simplificar e reduzir|simplificar|reduzir|menos|clareza", "Lei de Hick, Divulgação progressiva"],
      ["Estados de componente", "i", "padrão, hover e pressionado|hover|pressionado|padrão|default; foco e desabilitado|foco|desabilitado|disabled; carregando, erro e vazio|carregando|erro|vazio|loading", "Feedback de interface, Componentes e variantes"],
      ["Animação na interface", "m", "tem propósito|propósito|função|guiar; duração e easing|duração|easing|curva|rápida; respeitar redução de movimento|reduzir movimento|reduced motion|acessibilidade", "Microinteração, Feedback de interface"],
      ["Prevenção de erros", "i", "evitar o erro antes|evitar|prevenir|antes; confirmação e desfazer|confirmação|desfazer|undo; restrições e padrões|restrição|desabilitar|valor padrão|validação", "Mensagens de erro, Avaliação heurística"],
      ["Efeito estético-usabilidade", "m", "bonito parece mais fácil|bonito|estética|agradável; usuários toleram mais|tolerar|perdoar|paciência; pode esconder problemas|esconder|mascarar|testar", "Teste de usabilidade"],
    ],
    ui: [
      ["Botão primário e secundário", "i", "ação principal|primário|principal|destaque; ações secundárias|secundário|menos destaque|outline; um primário por tela|um só|competir|hierarquia", "Hierarquia visual, Estados de componente"],
      ["Modal", "i", "janela sobre o conteúdo|sobreposição|sobre|janela; interrompe o fluxo|interrompe|bloqueia|foco; usar com moderação|moderação|importante|confirmação|fechar", "Toast, Prevenção de erros"],
      ["Toast", "i", "mensagem temporária|temporária|some sozinha|rápida; não bloqueia|não interrompe|não bloqueia; feedback de ação|feedback|confirmação|desfazer", "Feedback de interface, Modal"],
      ["Formulário", "i", "rótulo visível|rótulo|label; validação e erros|validação|erro|inline; poucos campos|menos campos|só o necessário|agrupar", "Mensagens de erro, Placeholder vs rótulo"],
      ["Placeholder vs rótulo", "m", "placeholder some ao digitar|some|desaparece|digitar; rótulo sempre visível|rótulo|label|visível; acessibilidade e memória|acessibilidade|lembrar|contraste", "Formulário, Acessibilidade em formulários"],
      ["Estado vazio", "i", "quando não há conteúdo|vazio|sem dados|primeira vez; explica e orienta|explicar|orientar|o que fazer; chamada para ação|ação|botão|começar", "Estados de componente, Microcopy"],
      ["Skeleton screen", "m", "esqueleto do layout|esqueleto|forma|placeholder; mostra a estrutura enquanto carrega|carregando|estrutura|enquanto; percepção de velocidade|percepção|mais rápido|spinner", "Estados de componente, Feedback de interface"],
      ["Abas", "i", "alternar entre vistas|alternar|vistas|seções; mesmo nível|mesmo contexto|relacionado; aba ativa clara|ativa|selecionada|indicador", "Padrões de navegação"],
      ["Dropdown e select", "i", "lista de opções|opções|lista; economiza espaço|espaço|esconde; muitas ou poucas opções|poucas opções|radio|busca", "Formulário, Lei de Hick"],
      ["Card", "i", "agrupa conteúdo relacionado|agrupar|conteúdo|container; resumo e ação|resumo|ação|entrada; área clicável clara|clicável|link|toque", "Cards e layout modular"],
      ["Ícones", "i", "reconhecimento rápido|rápido|reconhecer|símbolo; acompanhar com texto|rótulo|texto|ambíguo; estilo consistente|consistente|mesmo estilo|família", "Signifier, Texto alternativo"],
      ["Navegação", "i", "onde estou|localização|onde estou; para onde posso ir|caminhos|opções|ir; como voltar|voltar|retornar|breadcrumb", "Padrões de navegação, Arquitetura de informação"],
    ],
    sistemas: [
      ["Design system", "i", "componentes reutilizáveis|componentes|reutilizar|biblioteca; padrões e diretrizes|regras|diretrizes|guia|documentação; consistência e escala|consistência|escala|velocidade", "Design tokens, Atomic design"],
      ["Design tokens", "m", "variáveis de design|variáveis|valores|token; cor, espaço e tipografia|cor|espaço|tipografia|raio; ponte entre design e código|código|desenvolvimento|fonte única", "Design system, Modo escuro"],
      ["Atomic design", "m", "átomos e moléculas|átomo|molécula; organismos e templates|organismo|template; páginas|página|composição|hierarquia", "Design system, Componentes e variantes"],
      ["Componentes e variantes", "i", "componente reutilizável|componente|mestre|instância; variantes|variante|tipos|tamanhos; propriedades|propriedade|estado|configurar", "Estados de componente, Auto layout"],
      ["Auto layout", "m", "layout que se ajusta|ajusta|se adapta|cresce; direção e espaçamento|direção|horizontal|vertical|espaçamento|gap; padding e alinhamento|padding|alinhamento|preencher", "Componentes e variantes, Escala de espaçamento"],
      ["Documentação de componentes", "m", "quando usar|uso|quando usar|quando não usar; exemplos e anatomia|anatomia|exemplo|partes; do e don't|faça|não faça|boas práticas", "Design system"],
      ["Governança de design system", "a", "quem decide|decisão|responsável|time; processo de contribuição|contribuição|contribuir|propor; versionamento e comunicação|versão|changelog|comunicar|deprecar", "Design system, Documentação de componentes"],
      ["Biblioteca compartilhada", "i", "componentes publicados|publicar|biblioteca|library; atualização em todos os arquivos|atualizar|propagar|sincronizar; fonte única da verdade|fonte única|oficial|central", "Design system, Componentes e variantes"],
      ["Theming", "a", "trocar a aparência|temas|tema|aparência; tokens semânticos|semântico|alias|tokens; mesma estrutura, outro visual|mesma estrutura|marcas|white label|modo escuro", "Design tokens, Modo escuro"],
    ],
    acessibilidade: [
      ["WCAG", "i", "diretrizes de acessibilidade|diretrizes|guia|w3c; níveis A, AA e AAA|aa|aaa|nível; perceptível, operável, compreensível e robusto|perceptível|operável|compreensível|robusto", "Contraste de cor (WCAG), Leitor de tela"],
      ["Contraste de cor (WCAG)", "i", "razão de contraste|razão|contraste|proporção; 4,5 para 1 em texto|4,5|4.5|texto normal|1; 3 para 1 em texto grande|3|texto grande|componentes", "Contraste, Daltonismo"],
      ["Leitor de tela", "i", "lê a interface em voz alta|voz|lê|ouvir|nvda|voiceover; ordem e estrutura|ordem|estrutura|títulos|semântica; rótulos acessíveis|rótulo|nome acessível|aria", "Texto alternativo, ARIA"],
      ["Texto alternativo", "i", "descreve a imagem|descrever|imagem|alt; para leitor de tela|leitor de tela|cego|deficiência visual; decorativa fica vazia|decorativa|vazio|ignorar", "Leitor de tela, Ícones"],
      ["Navegação por teclado", "i", "usar sem mouse|teclado|sem mouse|tab; foco visível|foco|outline|indicador; ordem lógica|ordem|sequência|lógica", "Estados de componente, Leitor de tela"],
      ["Área de toque", "i", "tamanho mínimo|mínimo|tamanho|44|48; dedo, não cursor|dedo|toque|mobile; espaço entre alvos|espaço|distância|erro de toque", "Lei de Fitts"],
      ["Daltonismo", "i", "dificuldade de distinguir cores|distinguir|cores|vermelho e verde; não depender só da cor|só da cor|ícone|texto|padrão; simular e testar|simular|testar|ferramenta", "Cores semânticas, Contraste de cor (WCAG)"],
      ["ARIA", "a", "atributos de acessibilidade|atributos|aria|role; complementa o HTML|html semântico|semântica|nativo; primeira regra: evitar se der|evitar|primeira regra|nativo primeiro", "Leitor de tela, Navegação por teclado"],
      ["Acessibilidade em formulários", "m", "rótulos associados|rótulo|label|associado; erros claros e anunciados|erro|anunciar|mensagem; não usar só placeholder|placeholder|instrução|ajuda", "Formulário, Placeholder vs rótulo"],
      ["Design inclusivo", "m", "diversidade de pessoas|diversidade|todos|diferentes; deficiências permanentes, temporárias e situacionais|permanente|temporária|situacional; beneficia todos|todos ganham|efeito rampa|curb cut", "WCAG"],
    ],
    processo: [
      ["Design thinking", "i", "empatia|empatizar|entender; definir e idear|definir|idear|ideação; prototipar e testar|prototipar|testar|iterar", "Double diamond, Prototipação"],
      ["Double diamond", "m", "descobrir e definir|descobrir|definir|problema; desenvolver e entregar|desenvolver|entregar|solução; divergir e convergir|divergir|convergir|abrir e fechar", "Design thinking"],
      ["Wireframe", "i", "estrutura da tela|estrutura|esqueleto|layout; baixa fidelidade|baixa fidelidade|simples|sem cor; foco em conteúdo e hierarquia|conteúdo|hierarquia|organização", "Prototipação, Fidelidade do protótipo"],
      ["Prototipação", "i", "simular o produto|simular|interativo|clicável; testar antes de construir|testar|validar|antes; barato e rápido|barato|rápido|iterar", "Wireframe, Teste de usabilidade"],
      ["Fidelidade do protótipo", "m", "baixa fidelidade|papel|rascunho|sketch; alta fidelidade|alta|parecido com o real|detalhado; escolher pelo objetivo|objetivo|o que testar|fase", "Wireframe, Prototipação"],
      ["Avaliação heurística", "m", "especialistas avaliam|especialista|avaliador; heurísticas de Nielsen|nielsen|10 heurísticas|princípios; encontra problemas sem usuários|sem usuários|barato|problemas|severidade", "Teste de usabilidade, Prevenção de erros"],
      ["Handoff para desenvolvimento", "m", "especificações|medidas|especificação|spec; estados e casos de borda|estados|casos|borda|erro; comunicação contínua|conversa|comunicação|acompanhar|dev mode", "Design tokens, Documentação de componentes"],
      ["MVP", "i", "produto mínimo viável|mínimo|viável; aprender rápido|aprender|validar|hipótese; não é produto ruim|não é ruim|essencial|qualidade", "Prototipação, Teste A/B"],
      ["Crítica de design", "i", "feedback sobre o objetivo|objetivo|problema|meta; não é gosto pessoal|gosto|pessoal|opinião; perguntas e alternativas|pergunta|alternativa|construtivo", "Apresentação de design"],
      ["Blueprint de serviço", "a", "linha de frente e bastidores|frente|bastidores|backstage; processos e sistemas|processos|sistemas|suporte; além da tela|serviço|ponta a ponta|pessoas", "Jornada do usuário"],
      ["Discovery e delivery", "m", "discovery|descobrir|entender o problema|o que fazer; delivery|entregar|construir|como fazer; contínuo e em paralelo|contínuo|paralelo|ciclo", "Double diamond, MVP"],
    ],
    conteudo: [
      ["UX writing", "i", "texto da interface|texto|palavras|interface; claro, conciso e útil|claro|conciso|útil|simples; guia a ação|ação|orientar|próximo passo", "Microcopy, Voz e tom"],
      ["Microcopy", "i", "textos pequenos|pequeno|curto|botões|rótulos; reduz dúvidas|dúvida|ansiedade|confiança; contexto certo|contexto|momento|onde", "UX writing, Estado vazio"],
      ["Voz e tom", "m", "voz é a personalidade|voz|personalidade|constante; tom muda com a situação|tom|situação|contexto|muda; consistência da marca|marca|consistência|guia", "UX writing"],
      ["Mensagens de erro", "i", "dizer o que aconteceu|o que aconteceu|problema|explicar; como resolver|resolver|solução|próximo passo; sem culpar o usuário|não culpar|tom|humano|sem código", "Prevenção de erros, Microcopy"],
      ["Rótulos de botão", "i", "verbo de ação|verbo|ação; dizer o resultado|resultado|o que acontece|específico; evitar ok e enviar genéricos|genérico|ok|enviar|clique aqui", "Botão primário e secundário, Microcopy"],
      ["Linguagem simples", "m", "palavras do dia a dia|simples|comum|cotidiano; frases curtas|curta|direta|objetiva; evitar jargão|jargão|técnico|siglas", "UX writing, Design inclusivo"],
      ["Escaneabilidade", "m", "usuários escaneiam|escanear|passar o olho|não leem tudo; títulos e listas|título|lista|tópicos|negrito; informação mais importante primeiro|primeiro|pirâmide invertida|importante", "Padrão F e padrão Z, Hierarquia visual"],
      ["Conteúdo primeiro", "m", "começar pelo conteúdo real|conteúdo real|texto real|primeiro; evitar lorem ipsum|lorem ipsum|texto falso|placeholder; layout serve ao conteúdo|layout|servir|tamanho real", "Wireframe, UX writing"],
    ],
    carreira: [
      ["Portfólio", "i", "mostrar processo|processo|como pensa; poucos projetos bons|qualidade|poucos|melhores; resultado e impacto|resultado|impacto|métrica", "Estudo de caso"],
      ["Estudo de caso", "i", "problema e contexto|problema|contexto|desafio; processo e decisões|processo|decisões|por quê; resultado e aprendizado|resultado|aprendizado|impacto|métrica", "Portfólio, Apresentação de design"],
      ["Apresentação de design", "m", "começar pelo problema|problema|objetivo|contexto; justificar decisões|justificar|por quê|decisão|dados; adaptar ao público|público|stakeholder|linguagem", "Crítica de design, Comunicação com stakeholders"],
      ["Comunicação com stakeholders", "m", "entender objetivos de negócio|negócio|objetivo|meta; alinhar expectativas|alinhar|expectativa|acordo; falar em impacto|impacto|resultado|métrica|valor", "Apresentação de design, Métricas de produto"],
      ["Métricas de produto", "m", "conversão e retenção|conversão|retenção|engajamento; ligar design a resultado|resultado|impacto|negócio; definir antes de lançar|antes|meta|hipótese|baseline", "Métricas de UX, Teste A/B"],
      ["Designer generalista vs especialista", "i", "generalista|vários temas|ponta a ponta|t-shaped; especialista|profundidade|foco|um tema; depende do time e da fase|time|empresa|fase|contexto", "Portfólio"],
      ["Trabalhar com desenvolvedores", "i", "envolver cedo|cedo|desde o início|junto; entender limitações técnicas|limitação|técnico|viabilidade|esforço; parceria, não entrega|parceria|colaboração|conversar", "Handoff para desenvolvimento"],
      ["Receber feedback", "i", "separar trabalho de identidade|não é pessoal|pessoal|identidade; perguntar o porquê|por quê|perguntar|entender; filtrar e decidir|filtrar|decidir|priorizar|agradecer", "Crítica de design"],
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
    prefixo: "aprendendo-design:",
    avaliador: "um avaliador experiente de Design (UX/UI e design de produto)",
    linksExtras: [
      ["Nielsen Norman Group", "https://www.nngroup.com/search/?q={q}", ["pesquisa", "interacao", "arquitetura", "processo", "conteudo", "ui"]],
      ["Laws of UX", "https://lawsofux.com/", ["interacao"]],
      ["W3C/WAI", "https://www.w3.org/WAI/search/?q={q}", ["acessibilidade"]],
    ],
  };
  window.APRENDENDO_AREAS = AREAS;
  window.APRENDENDO_TERMOS = TERMOS;
})();
