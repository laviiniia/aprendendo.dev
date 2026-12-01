/*
 * Banco de termos do Aprendendo.Dev.
 *
 * Formato compacto de cada entrada: [termo, nivel, conceitos, relacionados]
 *   nivel        i = iniciante · m = intermediário · a = avançado
 *   conceitos    conceitos-chave separados por ";"
 *                cada conceito aceita sinônimos separados por "|"
 *                (o primeiro é o nome exibido; os demais ajudam a detectar na fala)
 *   relacionados termos sugeridos para estudar depois, separados por ","
 *
 * Os conceitos-chave alimentam a análise de lacunas do relatório:
 * quanto melhor escritos, melhor a análise.
 */
(function () {
  const AREAS = {
    programacao: "Programação",
    frontend: "Web / Frontend",
    backend: "Backend e APIs",
    bd: "Banco de dados",
    dados: "Dados e Analytics",
    ia: "IA / Machine Learning",
    devops: "DevOps / Cloud",
    seguranca: "Segurança",
    algoritmos: "Algoritmos e Estruturas de Dados",
    arquitetura: "Arquitetura de Software",
    engenharia: "Engenharia de Software",
    carreira: "Carreira e Soft Skills",
  };

  const BANCO = {
    programacao: [
      ["Closure", "m", "escopo léxico|escopo; função interna|função retornada|retorna uma função; captura de variáveis|mantém referência|lembra", "Escopo, Currying, IIFE"],
      ["Recursão", "i", "caso base|condição de parada; chamada a si mesma|chama ela mesma|chama a si; pilha de chamadas|stack overflow|pilha", "Pilha, Divisão e conquista, Programação dinâmica"],
      ["Imutabilidade", "m", "não pode ser alterado|não muda|imutável; nova cópia|cópia|novo objeto; efeitos colaterais|side effect|previsibilidade", "Programação funcional, Race condition"],
      ["Polimorfismo", "m", "mesma interface|interface; comportamentos diferentes|várias formas|formas; sobrescrita|override|sobrecarga", "Herança vs composição, Orientação a objetos, SOLID"],
      ["Herança vs composição", "m", "herança|herda|é um; composição|tem um|compõe; acoplamento|flexibilidade", "Polimorfismo, Acoplamento e coesão"],
      ["Garbage collection", "m", "liberar memória|memória|libera; objetos sem referência|sem referência|inalcançáveis; automático|coletor|pausa", "Stack vs heap, Ponteiro"],
      ["Race condition", "a", "concorrência|threads|paralelo; ordem de execução|timing|ordem; recurso compartilhado|estado compartilhado|lock|mutex", "Deadlock, Thread vs processo, Imutabilidade"],
      ["Deadlock", "a", "espera circular|esperando um ao outro|espera mútua; recursos|lock|trava; bloqueio|travado|nenhum avança", "Race condition, Thread vs processo"],
      ["Tipagem estática vs dinâmica", "i", "tempo de compilação|compilação|compilador; tempo de execução|runtime|execução; tipo da variável|tipos|tipo", "Compilação vs interpretação, TypeScript"],
      ["Programação funcional", "m", "funções puras|função pura; imutabilidade|imutável; funções de alta ordem|map|filter|reduce", "Imutabilidade, Closure, Currying"],
      ["Orientação a objetos", "i", "classe|objeto; encapsulamento|encapsular; herança|polimorfismo", "Polimorfismo, SOLID, Herança vs composição"],
      ["Callback", "i", "função passada como argumento|passa uma função|argumento; executada depois|chamada depois|depois; assíncrono|callback hell", "Promise, Event loop"],
      ["Promise", "m", "valor futuro|futuro|eventual; estados|pendente|resolvida|rejeitada; then|catch|encadeamento", "Async/await, Callback, Event loop"],
      ["Async/await", "m", "promise|promessa; await|espera|aguarda; parece síncrono|síncrono|try catch", "Promise, Event loop"],
      ["Event loop", "a", "call stack|pilha de chamadas|pilha; fila de tarefas|fila|callback queue|microtask; single thread|uma thread|não bloqueante", "Callback, Promise, Async/await"],
      ["Escopo", "i", "onde a variável existe|visibilidade|acessível; escopo global|global; escopo de bloco|bloco|função|local", "Closure, Hoisting"],
      ["Hoisting", "m", "elevação|içamento|topo; declaração antes do uso|declarações|declaração; var let const|var|let|temporal dead zone", "Escopo, Closure"],
      ["Ponteiro", "m", "endereço de memória|endereço; referência|aponta; desreferenciar|null|nulo", "Stack vs heap, Garbage collection"],
      ["Stack vs heap", "m", "stack|pilha; heap|alocação dinâmica; tempo de vida|escopo|liberar", "Ponteiro, Garbage collection"],
      ["Thread vs processo", "m", "processo|memória isolada|isolado; thread|compartilha memória|leve; concorrência|paralelismo", "Race condition, Deadlock"],
    ],
    frontend: [
      ["DOM", "i", "árvore de nós|árvore|nós; representação do HTML|html|documento; manipular com JavaScript|javascript|api", "Virtual DOM, Renderização no navegador"],
      ["Virtual DOM", "m", "representação em memória|memória|cópia; diff|comparação|reconciliação; atualiza só o necessário|apenas o que mudou|mínimo", "DOM, Componentização"],
      ["SSR vs CSR", "m", "renderização no servidor|servidor|server side; renderização no cliente|navegador|client side; SEO|primeira renderização|tempo de carregamento", "Hydration, Core Web Vitals"],
      ["Hydration", "a", "HTML vindo do servidor|renderizado no servidor|servidor; JavaScript assume a página|interatividade|interativo; anexar eventos|eventos|listeners", "SSR vs CSR"],
      ["Lazy loading", "i", "carregar sob demanda|sob demanda|quando necessário; performance|desempenho|tempo de carregamento; imagens e componentes|imagens|code splitting", "Core Web Vitals, Bundler"],
      ["Debounce", "m", "espera o evento parar|depois que parar|último evento; atraso|delay|tempo; busca enquanto digita|digitação|input", "Throttle"],
      ["Throttle", "m", "limita a frequência|no máximo|intervalo; scroll e resize|scroll|resize|eventos; executa periodicamente|a cada", "Debounce"],
      ["CORS", "m", "origem|domínio|origin; o navegador bloqueia|navegador|bloqueia; cabeçalhos de permissão|cabeçalho|header|access control", "CSRF, Same-origin policy"],
      ["Responsividade", "i", "tamanhos de tela|telas diferentes|dispositivos; media queries|media query|breakpoint; layout flexível|flexbox|grid|mobile first", "Acessibilidade (a11y)"],
      ["Acessibilidade (a11y)", "i", "leitor de tela|deficiência|deficiências; HTML semântico|semântica|aria; contraste e teclado|contraste|teclado|navegação", "Responsividade"],
      ["Core Web Vitals", "m", "LCP|carregamento; INP|FID|interatividade; CLS|estabilidade visual|layout shift", "Lazy loading, SSR vs CSR"],
      ["Service worker", "a", "script em segundo plano|segundo plano|background; cache e offline|offline|cache; intercepta requisições|intercepta|proxy", "PWA, Cache"],
      ["PWA", "m", "aplicativo instalável|instalável|instalar; funciona offline|offline|service worker; manifest|manifesto", "Service worker"],
      ["State management", "m", "estado|state; compartilhado entre componentes|compartilhado|global; store|redux|context", "Componentização, Virtual DOM"],
      ["Componentização", "i", "componente|componentes; reutilização|reutilizar|reaproveitar; props|isolado|encapsulado", "State management"],
      ["Bundler", "m", "empacota arquivos|empacota|bundle|junta; dependências e módulos|módulos|import|dependências; webpack|vite|esbuild", "Tree shaking, Lazy loading"],
      ["Tree shaking", "a", "remove código não usado|código morto|não utilizado; módulos ES|import|export|estático; bundle menor|tamanho do bundle|menor", "Bundler"],
    ],
    backend: [
      ["REST", "i", "recursos|recurso; verbos HTTP|get|post|put|delete; stateless|sem estado", "GraphQL, CRUD, Idempotência"],
      ["GraphQL", "m", "query|consulta; schema|tipos; cliente escolhe os campos|campos|over fetching|overfetching", "REST, gRPC"],
      ["gRPC", "a", "protocol buffers|protobuf; HTTP/2|http 2|streaming; contrato|binário|rpc", "REST, GraphQL"],
      ["Idempotência", "m", "mesmo resultado|mesmo efeito; repetir a requisição|várias vezes|retry|repetir; PUT e DELETE|put|delete|chave de idempotência", "REST, Fila de mensagens"],
      ["Rate limiting", "m", "limite de requisições|limite|requisições; janela de tempo|por minuto|por segundo; status 429|429|token bucket|abuso", "Cache, Load balancer"],
      ["Cache", "i", "armazenamento temporário|temporário|guardar; acesso mais rápido|rápido|desempenho; invalidação|expiração|ttl", "CDN, Redis"],
      ["CDN", "i", "servidores distribuídos|distribuídos|edge; perto do usuário|perto|próximo|latência; conteúdo estático|estático|imagens", "Cache, Load balancer"],
      ["WebSocket", "m", "conexão persistente|persistente|aberta; bidirecional|duas vias|full duplex; tempo real|chat|notificações", "Webhook, REST"],
      ["Webhook", "m", "evento|notificação; requisição HTTP|post|requisição|callback; o servidor chama sua URL|url|chama", "WebSocket, Fila de mensagens"],
      ["JWT", "m", "token; assinatura|assinado|header payload assinatura; stateless|sem estado|expiração|claims", "OAuth 2.0, Sessão vs token"],
      ["OAuth 2.0", "a", "autorização delegada|delegar|delegação|autorização; access token|token; provedor externo|provedor|google|consentimento", "JWT, Sessão vs token"],
      ["Sessão vs token", "m", "sessão no servidor|sessão|cookie; token com o cliente|token|jwt; stateful vs stateless|stateful|stateless|escalabilidade", "JWT, OAuth 2.0"],
      ["Middleware", "m", "entre a requisição e a resposta|requisição|request; cadeia|pipeline|next; autenticação e logs|autenticação|log|logs", "REST"],
      ["Fila de mensagens", "m", "processamento assíncrono|assíncrono|assíncrona; produtor e consumidor|produtor|consumidor; desacoplamento|desacoplar|rabbitmq|kafka|sqs", "Event-driven, Idempotência"],
      ["Paginação", "i", "dividir em páginas|páginas|dividir|partes; limit e offset|offset|limit; cursor|performance", "REST, Índice"],
      ["Versionamento de API", "m", "versão|v1|v2; compatibilidade|breaking change|quebrar; na URL ou no cabeçalho|url|cabeçalho|header", "REST, Semantic versioning"],
      ["CRUD", "i", "create|criar; read|ler|update|atualizar; delete|deletar|excluir", "REST"],
    ],
    bd: [
      ["Normalização", "m", "evitar redundância|redundância|duplicação; formas normais|forma normal|1fn; integridade|anomalias|dividir tabelas", "Chave primária e estrangeira, JOIN"],
      ["Índice", "i", "busca mais rápida|rápido|acelerar; estrutura de dados|árvore b|b tree; custo na escrita|escrita|espaço", "N+1 query, Árvore binária"],
      ["Chave primária e estrangeira", "i", "chave primária|identificador único|único; chave estrangeira|referência|relacionamento; integridade referencial|integridade", "JOIN, Normalização"],
      ["JOIN", "i", "combinar tabelas|juntar|tabelas; inner join|inner; left join|left|outer", "Chave primária e estrangeira"],
      ["Transação", "m", "conjunto de operações|operações|unidade; commit|confirmar; rollback|desfazer|tudo ou nada", "ACID"],
      ["ACID", "m", "atomicidade; consistência; isolamento|durabilidade", "Transação, CAP theorem"],
      ["CAP theorem", "a", "consistência; disponibilidade; tolerância a partição|partição|dois dos três", "Consistência eventual, Replicação"],
      ["Sharding", "a", "particionamento horizontal|particionar|dividir os dados; chave de shard|shard key|chave; escalar|escalabilidade|vários servidores", "Replicação, Escalabilidade horizontal vs vertical"],
      ["Replicação", "m", "cópias dos dados|cópias|cópia; primário e réplica|primário|réplica|leitura; disponibilidade|tolerância a falhas|failover", "Sharding, Consistência eventual"],
      ["ORM", "i", "mapeamento objeto relacional|mapeamento|objetos; abstrai o SQL|sql|tabelas|abstrai; prisma|hibernate|sequelize|django", "N+1 query, Migration"],
      ["N+1 query", "m", "uma consulta para cada item|para cada|n consultas; lazy loading do ORM|orm|lazy loading; eager loading|join|include|performance", "ORM, Índice"],
      ["Migration", "i", "versionar o esquema|esquema|schema; alterações no banco|alteração|alterar tabela; up e down|reverter|rollback", "ORM"],
      ["View", "m", "consulta salva|consulta|query; tabela virtual|virtual; simplificar e restringir|simplificar|segurança|materializada", "Stored procedure"],
      ["Stored procedure", "m", "código no banco|banco de dados|banco; procedimento|rotina|função; parâmetros|reutilizar|performance", "View"],
      ["NoSQL", "i", "não relacional|sem tabelas; documento, chave-valor, grafo|documento|chave valor|grafo|colunar; esquema flexível|flexível|escala horizontal", "CAP theorem, Consistência eventual"],
      ["Consistência eventual", "a", "fica consistente com o tempo|eventualmente|com o tempo|eventual; réplicas|replicação|nós; dados desatualizados|desatualizado|disponibilidade", "CAP theorem, Replicação"],
    ],
    dados: [
      ["ETL vs ELT", "m", "extract|extrair; transform|transformar; load|carregar|ordem", "Data warehouse, Pipeline de dados"],
      ["Data warehouse", "m", "dados históricos|histórico|consolidados; análise|analítico|relatórios; estruturado|star schema|estrela|esquema", "Data lake, OLTP vs OLAP"],
      ["Data lake", "m", "dados brutos|bruto|cru; qualquer formato|não estruturados|formatos; armazenamento barato|armazenamento|s3", "Data warehouse, ETL vs ELT"],
      ["OLTP vs OLAP", "m", "transacional|transações|oltp; analítico|análise|olap; escritas vs agregações|escrita|agregações|leitura", "Data warehouse"],
      ["Data leakage", "a", "vazamento de informação|vazamento|informação do futuro|futuro; treino e teste|teste|treino; métricas otimistas demais|otimista|superestima", "Validação cruzada, Overfitting"],
      ["Pipeline de dados", "i", "etapas encadeadas|etapas|fluxo|sequência; ingestão|origem|fonte; orquestração|airflow|agendamento|automatizado", "ETL vs ELT, Data lineage"],
      ["Qualidade de dados", "i", "completude|nulos|faltantes; consistência|duplicados|duplicidade; validação|precisão|confiabilidade", "Outlier, Data lineage"],
      ["Outlier", "i", "valor atípico|atípico|fora do padrão; distorce a média|distorce|média|influencia; boxplot|desvio padrão|iqr|z score", "Qualidade de dados"],
      ["Correlação vs causalidade", "i", "correlação|andam juntas|relação; causalidade|causa|efeito; variável de confusão|confusão|terceira variável|experimento", "A/B testing"],
      ["A/B testing", "m", "grupo controle|controle|variante; divisão aleatória|aleatório|aleatoriamente|randomização; significância estatística|significância|p valor|amostra", "Correlação vs causalidade, KPI"],
      ["Dashboard", "i", "visualização|gráficos|painel; indicadores|métricas|kpi; tomada de decisão|decisão|acompanhamento", "KPI"],
      ["KPI", "i", "indicador-chave|indicador|desempenho; meta|objetivo; mensurável|medir|métrica", "Dashboard, A/B testing"],
      ["Feature engineering", "m", "criar variáveis|variáveis|features; transformar dados|transformação|normalização|encoding; melhorar o modelo|modelo|desempenho", "Data leakage, Overfitting"],
      ["Data lineage", "a", "origem dos dados|origem|de onde vem; transformações|caminho|rastrear; auditoria|rastreabilidade|impacto", "Pipeline de dados, Qualidade de dados"],
    ],
    ia: [
      ["Overfitting", "i", "decora o treino|decora|memoriza|treino; não generaliza|generalização|dados novos; regularização|validação|mais dados", "Underfitting, Bias-variance, Validação cruzada"],
      ["Underfitting", "i", "modelo simples demais|simples demais|muito simples|simples; não aprende o padrão|padrão|erro alto; aumentar a complexidade|complexidade", "Overfitting, Bias-variance"],
      ["Bias-variance", "a", "viés|bias; variância|variance; trade-off|tradeoff|equilíbrio|overfitting|underfitting", "Overfitting, Underfitting"],
      ["Gradiente descendente", "m", "minimizar o erro|minimizar|mínimo|reduzir erro; derivada|gradiente|inclinação; taxa de aprendizado|learning rate|passos", "Função de perda"],
      ["Função de perda", "m", "mede o erro|erro|diferença; previsão vs valor real|valor real|previsto|previsão; MSE ou entropia cruzada|mse|entropia cruzada|cross entropy", "Gradiente descendente"],
      ["Embeddings", "m", "vetores|vetor|números; significado|semântica|semelhantes; similaridade|distância|cosseno|espaço", "Tokenização, RAG"],
      ["Tokenização", "m", "tokens|token; dividir o texto|pedaços|partes; vocabulário|subpalavras|bpe", "Embeddings, Transformer"],
      ["Transformer", "a", "atenção|attention|self attention; processa em paralelo|paralelo|paralelização; encoder e decoder|encoder|decoder|llm", "Attention, Tokenização"],
      ["Attention", "a", "pesos de importância|pesos|peso|importância; query, key e value|query|key|value; contexto entre tokens|contexto|relação entre palavras|tokens", "Transformer"],
      ["Fine-tuning", "m", "modelo pré-treinado|pré treinado|base; treinar com dados específicos|dados específicos|ajustar|treinar mais; tarefa específica|domínio|específico", "RAG, Prompt engineering"],
      ["RAG", "m", "recuperação|busca|retrieval; documentos como contexto|documentos|base de conhecimento|contexto; geração com LLM|geração|llm|alucinação|embeddings", "Embeddings, Hallucination, Fine-tuning"],
      ["Prompt engineering", "i", "instruções claras|instruções|instrução|prompt; contexto e exemplos|exemplos|few shot|contexto; formato de saída|formato|iterar", "Hallucination, RAG"],
      ["Hallucination", "i", "inventa informação|inventa|informação falsa|falsa; parece confiante|convincente|confiante; verificar fontes|verificar|fontes|rag", "RAG, Prompt engineering"],
      ["Aprendizado supervisionado vs não supervisionado", "i", "dados rotulados|rótulos|rotulado|label; supervisionado|classificação|regressão; não supervisionado|agrupamento|clustering", "Overfitting, Matriz de confusão"],
      ["Validação cruzada", "m", "k-fold|k fold|dobras; dividir os dados|partes|divisões; avaliar generalização|generalização|média", "Overfitting, Data leakage"],
      ["Matriz de confusão", "m", "verdadeiro positivo|verdadeiros positivos|positivo; falso positivo e falso negativo|falso positivo|falso negativo|erros; avaliar classificação|classificação|acurácia", "Precision e recall"],
      ["Precision e recall", "m", "precision|precisão; recall|revocação|sensibilidade; F1 e trade-off|f1|trade off|falsos positivos|falsos negativos", "Matriz de confusão"],
    ],
    devops: [
      ["CI/CD", "i", "integração contínua|integração; entrega contínua|deploy contínuo|entrega; pipeline automatizado|pipeline|testes automatizados|automatizado", "Container, Deploy blue-green"],
      ["Container", "i", "isolamento|isolado; empacota app e dependências|dependências|empacota; leve, compartilha o kernel|kernel|leve|máquina virtual", "Imagem Docker, Kubernetes"],
      ["Imagem Docker", "i", "modelo do container|template|modelo|base; Dockerfile e camadas|dockerfile|camadas; registry|imutável|container", "Container, Kubernetes"],
      ["Kubernetes", "a", "orquestração|orquestrar|orquestrador; pods e cluster|pods|pod|cluster; escala e se recupera|autoscaling|self healing|réplicas|escala", "Container, Autoscaling"],
      ["Infraestrutura como código", "m", "infra descrita em código|código|declarativo|arquivos; versionada|git|versionamento|versionar; reproduzível|terraform|automatizar", "CI/CD"],
      ["Observabilidade", "m", "logs; métricas; traces|rastreamento|entender o sistema", "Logs, métricas e traces, SLO"],
      ["Logs, métricas e traces", "m", "logs|eventos; métricas|números|agregados; traces|caminho da requisição|requisição", "Observabilidade"],
      ["Deploy blue-green", "m", "dois ambientes|ambientes|azul|verde; troca o tráfego|tráfego|virar; rollback rápido|rollback|sem downtime", "Canary release, CI/CD"],
      ["Canary release", "m", "pequena porcentagem de usuários|porcentagem|parte dos usuários; liberação gradual|gradual|aos poucos; monitorar e reverter|monitorar|métricas|rollback", "Deploy blue-green"],
      ["Load balancer", "i", "distribui o tráfego|distribui|distribuir|requisições; vários servidores|servidores|instâncias; disponibilidade|round robin|health check", "Autoscaling, Escalabilidade horizontal vs vertical"],
      ["Autoscaling", "m", "escalar automaticamente|automático|automaticamente; conforme a demanda|demanda|carga|cpu; adicionar e remover instâncias|instâncias|custo", "Load balancer, Kubernetes"],
      ["Serverless", "m", "sem gerenciar servidor|servidor|infraestrutura; funções por evento|funções|lambda|eventos; paga pelo uso|pagar|cold start", "Container, Autoscaling"],
      ["SLA", "i", "acordo com o cliente|acordo|contrato|cliente; nível de serviço|disponibilidade|uptime; penalidade|multa|compromisso", "SLO"],
      ["SLO", "m", "objetivo interno|objetivo|meta|alvo; SLI|indicador|métrica; error budget|orçamento de erro|99", "SLA, Observabilidade"],
    ],
    seguranca: [
      ["Criptografia simétrica vs assimétrica", "m", "mesma chave|chave única|simétrica; chave pública e privada|chave pública|chave privada|par de chaves; TLS combina as duas|tls|https|troca de chaves", "Hash, MFA"],
      ["Hash", "i", "mão única|irreversível|não volta; tamanho fixo|resumo|digest; integridade e senhas|integridade|senhas|sha|bcrypt", "Salt, Criptografia simétrica vs assimétrica"],
      ["Salt", "m", "valor aleatório|aleatório; somado à senha antes do hash|senha|hash; impede rainbow table|rainbow table|tabela|senhas iguais", "Hash"],
      ["XSS", "m", "script injetado|script|javascript; conteúdo malicioso|injetado|injeção|malicioso; escapar a saída|escapar|sanitizar|csp", "CSRF, SQL injection"],
      ["CSRF", "m", "requisição forjada|forjada|falsificada; usuário autenticado|cookie|sessão; token CSRF|token|samesite", "XSS, CORS"],
      ["SQL injection", "i", "injetar código|injeção|injetar; na consulta SQL|consulta|sql|query; prepared statement|parâmetros|parametrizada|sanitizar", "XSS, OWASP Top 10"],
      ["OWASP Top 10", "i", "lista de referência|lista|ranking|dez; riscos mais comuns|vulnerabilidades|riscos|falhas; aplicações web|web|injeção|controle de acesso", "SQL injection, XSS"],
      ["Princípio do menor privilégio", "i", "apenas o necessário|mínimo necessário|mínimo; permissões|acesso; reduz o impacto|risco|dano|impacto", "Zero trust"],
      ["MFA", "i", "múltiplos fatores|fatores|dois fatores|2fa; algo que você sabe|senha; algo que você tem ou é|código|celular|biometria", "Zero trust, Hash"],
      ["Zero trust", "a", "nunca confiar por padrão|nunca confiar|não confiar|sempre verificar; verificar identidade|identidade|autenticação|verificar; sem perímetro confiável|perímetro|rede interna|microssegmentação", "Princípio do menor privilégio, MFA"],
      ["Pentest", "m", "ataque simulado|teste de invasão|invasão|ataque; encontrar vulnerabilidades|vulnerabilidades|falhas; autorizado, com relatório|autorizado|relatório|ético", "OWASP Top 10"],
    ],
    algoritmos: [
      ["Big O", "i", "como o custo cresce|complexidade|crescimento; tempo e espaço|tempo|espaço; pior caso|n ao quadrado|log n|entrada", "Busca binária, Hash table"],
      ["Array vs lista ligada", "i", "memória contígua|contígua|índice; nós com ponteiros|nós|ponteiros|próximo; custo de inserção e acesso|inserção|acesso|remoção", "Big O, Pilha"],
      ["Pilha", "i", "LIFO|último a entrar|último; push|empilhar; pop|desempilhar|topo", "Fila, Recursão"],
      ["Fila", "i", "FIFO|primeiro a entrar|primeiro; enqueue|enfileirar|inserir no fim; dequeue|desenfileirar|remover do início", "Pilha, BFS vs DFS"],
      ["Hash table", "m", "chave e valor|chave|valor; função hash|hash; colisão e acesso O(1)|colisão|constante|o 1", "Big O, Cache"],
      ["Árvore binária", "m", "nós e raiz|raiz|nós|nó; até dois filhos|dois filhos|esquerda|direita; busca e balanceamento|busca|ordenada|balanceada", "Heap, Índice"],
      ["Heap", "m", "árvore completa|árvore|completa; maior ou menor no topo|topo|raiz|mínimo|máximo; fila de prioridade|prioridade|heapsort", "Árvore binária, Fila"],
      ["Grafo", "m", "vértices|nós; arestas|conexões; direcionado ou ponderado|direcionado|ponderado|peso|rede", "BFS vs DFS"],
      ["BFS vs DFS", "m", "busca em largura|largura|nível por nível|fila; busca em profundidade|profundidade|pilha|recursão; menor caminho|caminho|grafo", "Grafo, Fila, Pilha"],
      ["Programação dinâmica", "a", "subproblemas|subproblema; reaproveitar resultados|memoização|memorização|sobrepostos|repetidos; tabela|bottom up|top down|reutiliza", "Recursão, Divisão e conquista"],
      ["Busca binária", "i", "lista ordenada|ordenada|ordenado; corta pela metade|metade|meio; O(log n)|log n|logarítmica", "Big O, Divisão e conquista"],
      ["Divisão e conquista", "m", "dividir o problema|dividir|divide; resolver as partes|conquistar|recursão|resolver; combinar|merge sort|quicksort", "Recursão, Busca binária"],
      ["Algoritmo guloso", "m", "melhor escolha local|escolha local|local; nem sempre dá o ótimo global|ótimo global|global|nem sempre; exemplos como troco e Dijkstra|troco|dijkstra|greedy", "Programação dinâmica, Grafo"],
    ],
    arquitetura: [
      ["Monolito vs microsserviços", "m", "monolito|um único deploy|uma aplicação; microsserviços|serviços independentes|independente; trade-offs de complexidade|complexidade|comunicação|escalar", "Event-driven, Domain-driven design"],
      ["Event-driven", "m", "eventos|evento; produtor e consumidor|produtor|consumidor|publica; desacoplamento|assíncrono|broker", "Fila de mensagens, Event sourcing"],
      ["CQRS", "a", "separar leitura e escrita|leitura|escrita; comandos|command|comando; consultas com modelo próprio|query|consulta|modelos diferentes", "Event sourcing"],
      ["Event sourcing", "a", "estado como sequência de eventos|sequência de eventos|eventos|histórico; reconstruir o estado|reconstruir|replay; auditoria|imutável|append", "CQRS, Event-driven"],
      ["SOLID", "m", "responsabilidade única|single responsibility; aberto/fechado e Liskov|aberto fechado|liskov; segregação e inversão de dependência|inversão de dependência|segregação de interface|interfaces", "Acoplamento e coesão, Clean architecture"],
      ["DRY", "i", "não se repita|repetição|duplicação; abstrair o que se repete|abstração|reutilizar|função; uma única fonte de verdade|um lugar|única fonte|manutenção", "KISS, SOLID"],
      ["KISS", "i", "manter simples|simples|simplicidade; evitar complexidade desnecessária|complexidade|complicado; legibilidade|entender|manutenção", "DRY"],
      ["Clean architecture", "a", "camadas|círculos; regra de dependência|dependências apontam para dentro|dependências; domínio independente de framework|regras de negócio|domínio|framework", "Arquitetura hexagonal, SOLID"],
      ["Arquitetura hexagonal", "a", "portas|ports; adaptadores|adapters; núcleo de domínio isolado|núcleo|domínio|isolado|testabilidade", "Clean architecture, Domain-driven design"],
      ["Domain-driven design", "a", "foco no domínio|domínio|negócio; linguagem ubíqua|linguagem comum|linguagem; bounded context|contexto delimitado|agregado|entidade", "Arquitetura hexagonal, Monolito vs microsserviços"],
      ["Escalabilidade horizontal vs vertical", "i", "horizontal: mais máquinas|horizontal|mais máquinas|mais servidores; vertical: máquina maior|vertical|máquina maior|mais cpu|memória; limites e custo|limite|custo|load balancer", "Load balancer, Sharding"],
      ["Acoplamento e coesão", "m", "acoplamento|dependência entre módulos|dependência; coesão|responsabilidade|focado; baixo acoplamento, alta coesão|baixo acoplamento|alta coesão", "SOLID, Herança vs composição"],
    ],
    engenharia: [
      ["TDD", "m", "escrever o teste antes|teste antes|primeiro; red, green, refactor|vermelho|verde|red green; refatorar|refatoração|design", "Teste unitário vs integração vs e2e, Refatoração"],
      ["Teste unitário vs integração vs e2e", "i", "unitário|unidade|isolado; integração|integrados|componentes juntos; ponta a ponta|e2e|usuário|pirâmide", "TDD, Mock"],
      ["Mock", "m", "simular|falso|dublê; isolar dependências|dependência|externa|isolar; verificar chamadas|stub|spy", "Teste unitário vs integração vs e2e"],
      ["Git flow", "m", "branches|branch|ramificação; main, develop e feature|develop|main|feature; release e hotfix|release|hotfix|merge", "Code review, Semantic versioning"],
      ["Code review", "i", "revisão de código|revisão|revisar; pull request|pr|merge request; qualidade e conhecimento|qualidade|bugs|compartilhar conhecimento", "Git flow, Refatoração"],
      ["Refatoração", "i", "melhorar a estrutura|melhorar|estrutura; sem mudar o comportamento|comportamento|funcionalidade; com testes|testes|legibilidade|manutenção", "Dívida técnica, TDD"],
      ["Dívida técnica", "i", "atalho tomado|atalho|gambiarra|solução rápida; juros, custo futuro|juros|custo futuro|custo; pagar a dívida|pagar|refatorar|priorizar", "Refatoração, MVP"],
      ["Scrum", "i", "sprints|sprint; papéis|product owner|scrum master; cerimônias|daily|retrospectiva|backlog", "Kanban, MVP"],
      ["Kanban", "i", "quadro com colunas|quadro|cartões|colunas; fluxo contínuo|fluxo; limite de WIP|wip|trabalho em progresso", "Scrum"],
      ["MVP", "i", "produto mínimo viável|mínimo|viável; validar hipóteses|validar|hipótese|aprender; feedback rápido|feedback|usuários|rápido", "Scrum, Dívida técnica"],
      ["Semantic versioning", "i", "major|maior|quebra; minor|menor|funcionalidade; patch|correção|compatibilidade", "Versionamento de API, Git flow"],
    ],
    carreira: [
      ["Entrevista técnica", "i", "raciocínio para resolver problemas|resolver problemas|problema|raciocínio; pensar em voz alta|voz alta|comunicar|explicar; perguntar e discutir trade-offs|perguntas|esclarecer|trade offs", "Método STAR, Big O"],
      ["Método STAR", "i", "situação; tarefa; ação e resultado|ação|resultado", "Entrevista técnica, Feedback"],
      ["Documentação técnica", "i", "saber o público|público|leitor; README e exemplos|readme|guia|exemplos; manter atualizada|atualizada|manter|clareza", "Comunicação com não técnicos"],
      ["Comunicação com não técnicos", "i", "evitar jargão|jargão|termos técnicos; analogias e exemplos|analogia|exemplo; focar no impacto|impacto|negócio|objetivo", "Documentação técnica"],
      ["Feedback", "i", "específico|exemplo concreto|concreto; sobre comportamento, não a pessoa|comportamento|não pessoal|ação; construtivo e frequente|construtivo|melhoria|frequente", "Método STAR"],
      ["Pair programming", "i", "duas pessoas|dupla|par; piloto e navegador|piloto|navegador|driver; troca de conhecimento|conhecimento|qualidade|revisão", "Code review"],
      ["Síndrome do impostor", "i", "sensação de fraude|dúvida|insegurança|fraude; ignorar a própria competência|competência|conquistas|capacidade; é comum|comum|normal|conversar", "Feedback"],
      ["Estimativa de tarefas", "m", "lidar com incerteza|incerteza|incerto; story points ou horas|story points|pontos|horas; quebrar em partes menores|quebrar|dividir|tarefas menores|margem", "Scrum, Kanban"],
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
    prefixo: "aprendendo:",
    avaliador: "um avaliador técnico de TI",
    linksExtras: [["MDN", "https://developer.mozilla.org/pt-BR/search?q={q}", ["programacao", "frontend", "backend", "seguranca"]]],
  };
  window.APRENDENDO_AREAS = AREAS;
  window.APRENDENDO_TERMOS = TERMOS;
})();
