# Aprendendo.Dev — Estruturação do Projeto

Site de estudos para TI (programação, desenvolvimento de software, IA, dados e áreas correlatas), inspirado no [empauta.co](https://empauta.co). O usuário sorteia um termo, pesquisa, explica em voz alta, e o site gera um relatório completo para baixar ou salvar.

---

## 1. Análise do empauta.co

### O que é
Gerador de assuntos para treinar repertório e fala. Frase central do site: **"Gira um assunto, pesquisa 10 min, depois fala 1 min."**

### Fluxo
1. **Escolher categorias** (Moda, Beleza, Entretenimento, Cultura Pop, Arte, Arquitetura, Psicologia, História, Em alta)
2. **Girar** uma roleta que sorteia um assunto
3. **Pesquisar** por 10 minutos (timer)
4. **Falar** por 1 minuto (timer)
5. **Salvar a pauta** (aba "Salvos")

### Por que funciona
- Sorteio remove a dificuldade de escolher o que estudar
- Tempo curto e fixo reduz a barreira para começar
- Pesquisar e depois explicar em voz alta é a técnica de Feynman: expor o que você não sabe
- Interface mínima, sem cadastro, uso imediato no celular

### O que o site não faz (oportunidades)
- Não grava nem transcreve a fala
- Não gera relatório
- Não mede evolução
- Não avalia o conteúdo explicado

---

## 2. Conceito do Aprendendo.Dev

**Mesmo ritual, com feedback.** O usuário gira um termo técnico, pesquisa, explica em voz alta com gravação, e recebe um relatório com transcrição, métricas e análise de lacunas.

### Fluxo do usuário
1. **Filtra** por área e nível
2. **Gira** e sorteia um termo
3. **Pesquisa** (timer configurável de 5 a 15 min), com links úteis e bloco de anotações
4. **Explica em voz alta** (timer de 1 a 3 min) com gravação de áudio
5. **Transcrição automática** da fala
6. **Relatório gerado** com tudo da sessão
7. **Salva ou baixa** o relatório

---

## 3. Áreas e categorias

| Área | Exemplos de subtemas |
|---|---|
| Programação | paradigmas, linguagens, tipagem, memória, concorrência |
| Web / Frontend | DOM, renderização, acessibilidade, performance, frameworks |
| Backend e APIs | REST, GraphQL, autenticação, filas, cache |
| Banco de dados | SQL, NoSQL, índices, transações, modelagem |
| Dados e Analytics | ETL, warehouse, estatística, visualização, pipelines |
| IA / Machine Learning | modelos, treino, avaliação, LLMs, embeddings |
| DevOps / Cloud | CI/CD, containers, orquestração, observabilidade, IaC |
| Segurança | criptografia, OWASP, autenticação, ataques comuns |
| Algoritmos e Estruturas de Dados | complexidade, ordenação, grafos, árvores |
| Arquitetura de Software | padrões, microsserviços, eventos, escalabilidade |
| Engenharia de Software | testes, versionamento, metodologias, code review |
| Carreira e Soft Skills | comunicação, entrevistas técnicas, documentação |

---

## 4. Banco de termos (exemplos iniciais)

### Programação
closure, recursão, imutabilidade, polimorfismo, herança vs composição, garbage collection, race condition, deadlock, tipagem estática vs dinâmica, programação funcional, orientação a objetos, callback, promise, async/await, event loop, escopo, hoisting, ponteiro, stack vs heap, thread vs processo

### Web / Frontend
DOM, virtual DOM, SSR vs CSR, hydration, lazy loading, debounce, throttle, CORS, responsividade, acessibilidade (a11y), Core Web Vitals, service worker, PWA, state management, componentização, bundler, tree shaking

### Backend e APIs
REST, GraphQL, gRPC, idempotência, rate limiting, cache, CDN, WebSocket, webhook, JWT, OAuth 2.0, sessão vs token, middleware, fila de mensagens, paginação, versionamento de API, CRUD

### Banco de dados
normalização, índice, chave primária e estrangeira, JOIN, transação, ACID, CAP theorem, sharding, replicação, ORM, N+1 query, migration, view, stored procedure, NoSQL, consistência eventual

### Dados e Analytics
ETL vs ELT, data warehouse, data lake, OLTP vs OLAP, data leakage, pipeline de dados, qualidade de dados, outlier, correlação vs causalidade, A/B testing, dashboard, KPI, feature engineering, data lineage

### IA / Machine Learning
overfitting, underfitting, bias-variance, gradiente descendente, função de perda, embeddings, tokenização, transformer, attention, fine-tuning, RAG, prompt engineering, hallucination, aprendizado supervisionado vs não supervisionado, validação cruzada, matriz de confusão, precision e recall

### DevOps / Cloud
CI/CD, container, imagem Docker, Kubernetes, infraestrutura como código, observabilidade, logs, métricas e traces, deploy blue-green, canary release, load balancer, autoscaling, serverless, SLA, SLO

### Segurança
criptografia simétrica vs assimétrica, hash, salt, XSS, CSRF, SQL injection, OWASP Top 10, princípio do menor privilégio, MFA, zero trust, pentest

### Algoritmos e Estruturas de Dados
Big O, array vs lista ligada, pilha, fila, hash table, árvore binária, heap, grafo, BFS vs DFS, programação dinâmica, busca binária, divisão e conquista, algoritmo guloso

### Arquitetura de Software
monolito vs microsserviços, event-driven, CQRS, event sourcing, SOLID, DRY, KISS, clean architecture, hexagonal, domain-driven design, escalabilidade horizontal vs vertical, acoplamento e coesão

### Engenharia de Software
TDD, teste unitário vs integração vs e2e, mock, Git flow, code review, refatoração, dívida técnica, Scrum, Kanban, MVP, semantic versioning

### Estrutura de cada termo (modelo de dados)
```json
{
  "id": "closure",
  "termo": "Closure",
  "area": "programacao",
  "nivel": "intermediario",
  "conceitos_chave": ["escopo léxico", "função retornada", "captura de variáveis"],
  "links": ["https://developer.mozilla.org/..."],
  "tags": ["javascript", "funcional"]
}
```

O campo `conceitos_chave` é o que alimenta a análise de lacunas no relatório.

---

## 5. O relatório (diferencial do projeto)

Cada sessão gera um documento com:

- **Cabeçalho:** termo, área, nível, data e duração da pesquisa e da fala
- **Anotações** feitas durante a pesquisa
- **Transcrição** completa da explicação
- **Métricas de fala:** duração, palavras por minuto, pausas, palavras de preenchimento ("tipo", "né", "então")
- **Termos técnicos usados** (detectados na transcrição)
- **Conceitos cobertos vs faltantes** (comparação com `conceitos_chave`)
- **Erros ou imprecisões conceituais** apontados pela análise
- **Nota de clareza** e sugestões de melhoria
- **Próximos passos:** termos relacionados para estudar
- **Exportação:** PDF ou Markdown, além de salvar no histórico

### Modelo do relatório em Markdown
```markdown
# Relatório de estudo — {termo}

**Área:** {area} · **Nível:** {nivel} · **Data:** {data}
**Pesquisa:** {min_pesquisa} min · **Fala:** {min_fala} min

## Minhas anotações
{anotacoes}

## O que eu expliquei (transcrição)
{transcricao}

## Métricas
- Palavras por minuto: {wpm}
- Palavras de preenchimento: {preenchimento}
- Termos técnicos usados: {termos_usados}

## Análise
- Conceitos cobertos: {cobertos}
- Conceitos que faltaram: {faltantes}
- Imprecisões: {imprecisoes}
- Nota de clareza: {nota}/10

## Para estudar a seguir
{termos_relacionados}
```

---

## 6. Telas

1. **Home:** filtros de área e nível, botão **Girar**
2. **Roleta:** animação e termo sorteado
3. **Pesquisa:** timer, anotações, links sugeridos, botão "Pronto, pesquisei"
4. **Gravação:** timer, botão gravar/pausar/parar, indicador de áudio, transcrição ao vivo (opcional)
5. **Relatório:** visualização, baixar PDF/MD, salvar
6. **Salvos / Histórico:** lista de sessões, filtros por área, evolução
7. **Configurações:** tempo de pesquisa e fala, idioma, nível padrão

---

## 7. Arquitetura sugerida

| Parte | Opção |
|---|---|
| Frontend | página única (HTML/JS) na V1; Next.js ou similar nas versões seguintes |
| Gravação | `MediaRecorder` API (nativa do navegador) |
| Transcrição | Web Speech API (grátis, mas limitada e dependente do navegador) ou Whisper via API para melhor qualidade |
| Análise do relatório | API da Claude: prompt recebe termo + conceitos-chave + transcrição e devolve JSON com lacunas, imprecisões e nota |
| Armazenamento | V1: localStorage/IndexedDB. Depois: banco com login |
| Exportação | PDF no cliente (jsPDF ou impressão do navegador) e Markdown |

### Exemplo de saída esperada da análise (JSON)
```json
{
  "conceitos_cobertos": ["escopo léxico", "função retornada"],
  "conceitos_faltantes": ["captura de variáveis"],
  "imprecisoes": ["Disse que closure copia as variáveis; na verdade mantém referência ao escopo."],
  "nota_clareza": 7,
  "sugestoes": ["Use um exemplo com contador.", "Reduza o uso de 'tipo'."],
  "termos_relacionados": ["escopo", "currying", "IIFE"]
}
```

---

## 8. Roadmap

### V1 — MVP
- Roleta de termos com filtros
- Timers de pesquisa e fala
- Gravação de áudio e transcrição
- Relatório em Markdown/PDF com métricas básicas
- Salvar localmente

### V2 — Análise com IA
- Lacunas, imprecisões e nota via Claude
- Histórico com evolução ao longo do tempo
- Termos relacionados sugeridos

### V3 — Plataforma
- Login e sincronização
- Trilhas de estudo ("30 dias de Backend")
- Repetição espaçada (termos com nota baixa voltam a cair)
- Compartilhar relatório
- Modo desafio (explicar para um "iniciante" ou para um "entrevistador")

---

## 9. Pontos de atenção

- **Transcrição de termos técnicos:** reconhecimento de voz erra nomes em inglês ("closure", "idempotência"); considerar permitir edição da transcrição antes da análise
- **Privacidade do áudio:** informar claramente se o áudio é enviado a serviços externos; preferir guardar apenas o texto
- **Permissão do microfone:** tratar negação e navegadores sem suporte
- **Qualidade do banco de termos:** `conceitos_chave` bem escritos determinam a qualidade da análise
- **Custo:** análise por IA e transcrição via API têm custo por uso; limitar sessões ou usar cache

---

## 10. Próximos passos

1. Montar o banco de termos com 100+ itens, por área e nível
2. Prototipar a V1 (roleta, timers, gravação, relatório)
3. Testar a transcrição com termos técnicos
4. Definir o prompt de análise e validar com sessões reais
