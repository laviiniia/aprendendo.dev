# Aprendendo.Dev

Site de estudos para TI: você sorteia um termo técnico, pesquisa, explica em voz alta e recebe um relatório com transcrição, métricas de fala e os conceitos que ficaram de fora.

O planejamento completo está em [docs/planejamento.md](docs/planejamento.md).

## Como rodar

É uma página estática, sem dependências nem build. O microfone exige `localhost` ou HTTPS, então suba um servidor local na pasta do projeto:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

O `--bind 127.0.0.1` é importante: sem ele, o Python serve a pasta inteira (inclusive `.git/`) para qualquer pessoa na mesma rede.

Depois abra http://localhost:8080 (o hub) ou http://localhost:8080/dev/ (o Aprendendo.Dev) http://localhost:8080/design/ (o Aprendendo.Design) ou http://localhost:8080/english/ (o Aprendendo.English). Use **Chrome ou Edge** para ter transcrição automática; em outros navegadores dá para gravar o áudio e digitar a transcrição.

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | Hub Aprendendo.app: lista os Aprendendo (.Dev, .Design e .English) |
| `css/hub.css` | Estilos do hub |
| `dev/index.html` | Aprendendo.Dev, com as 7 telas: home/roleta, pesquisa, gravação, relatório, salvos, configurações |
| `css/styles.css` | Estilos com tema claro/escuro (pelo sistema ou pelo botão no topo) e CSS de impressão (PDF) |
| `design/index.html` | Aprendendo.Design: as mesmas telas, com o banco de termos de Design |
| `js/termos-design.js` | Banco com 131 termos de Design (UX/UI) em 13 áreas: fundamentos visuais, tipografia, cor, layout, pesquisa, arquitetura de informação, interação, componentes, design systems, acessibilidade, processo, UX writing e carreira |
| `english/index.html` | Aprendendo.English: as mesmas telas, com o banco de termos de inglês e a transcrição em inglês por padrão |
| `js/termos-english.js` | Banco com 90 temas de inglês em 9 áreas: tempos verbais, gramática, condicionais e modais, vocabulário, pronúncia, conversação, trabalho, escrita e como aprender. Os conceitos aceitam explicação em inglês ou português |
| `js/termos.js` | Banco com 170 termos em 12 áreas, cada um com conceitos-chave e termos relacionados |
| `js/tema.js` | Botão de tema claro/escuro, compartilhado pelo hub e pelos Aprendendo (sem escolha salva, segue o sistema) |
| `js/app.js` | Roleta, timers, gravação (`MediaRecorder`), transcrição (Web Speech API), análise, exportação e histórico |

## O que a V1 faz

- Filtro por área e nível, roleta que evita repetir os últimos 15 termos
- Timer de pesquisa (5 a 15 min) com links de busca, anotações e conceitos-chave escondidos como spoiler
- Escolha entre **falar** ou **digitar** a explicação (a última escolha fica lembrada)
- Gravação com medidor de volume, detecção de pausas longas e transcrição ao vivo; transcrição editável antes do relatório
- Modo digitar com timer próprio (3 a 10 min), que começa no primeiro caractere; o relatório troca as métricas de fala por palavras escritas
- Relatório com palavras por minuto, palavras de preenchimento, termos técnicos detectados, conceitos cobertos e faltantes, nota de clareza estimada e sugestões
- Exportação em Markdown e PDF (impressão do navegador), histórico local com evolução da nota
- Botão “Copiar prompt para IA”, que monta o prompt de análise de imprecisões para colar na Claude (ponte até a V2)

## Como a análise funciona (V1)

Sem IA: a transcrição é normalizada (minúsculas, sem acento) e comparada com os sinônimos de cada conceito-chave em `termos.js`. A nota de clareza é uma estimativa: cobertura de conceitos vale 6 pontos, fluidez (pouco preenchimento) vale 2 e ritmo entre 100 e 170 palavras/min vale 2.

Para adicionar ou melhorar termos, edite `js/termos.js`. O formato está documentado no topo do arquivo. Sinônimos bons em cada conceito deixam a detecção mais precisa.

## Privacidade

O áudio não é salvo: o histórico guarda só o texto, no `localStorage` do navegador. A transcrição usa o reconhecimento de voz do navegador; no Chrome e no Edge, esse serviço processa o áudio nos servidores do fornecedor do navegador.

## Próximos passos (roadmap)

- **V2:** análise com a API da Claude (imprecisões e nota reais), evolução por área, termos relacionados sugeridos pela IA
- **V3:** login e sincronização, trilhas de estudo, repetição espaçada, compartilhar relatório, modo desafio

## Como criar um novo Aprendendo

O `js/app.js` serve a todas as trilhas. Cada uma tem só:

1. Um banco de termos (`js/termos-<trilha>.js`) no formato de `termos.js`, que também define `window.APRENDENDO_TRILHA` com o prefixo do histórico no navegador, o papel do avaliador no prompt de IA, links de pesquisa extras e, se precisar, configurações iniciais (`padrao`) e palavras de preenchimento (`preenchimento`).
2. Uma pasta com o `index.html` (copie `dev/index.html` e troque título, marca e banco de termos). Para uma cor própria, crie uma classe `trilha-<nome>` em `css/styles.css`.
3. Um cartão no hub (`index.html` da raiz).
