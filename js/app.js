/* Aprendendo — V1 (página única, sem dependências). Serve a todas as trilhas (.Dev, .Design):
   o que muda entre elas vem do banco de termos, em window.APRENDENDO_TRILHA. */
(function () {
  "use strict";

  const AREAS = window.APRENDENDO_AREAS;
  const TERMOS = window.APRENDENDO_TERMOS;
  const NIVEIS = { iniciante: "Iniciante", intermediario: "Intermediário", avancado: "Avançado" };
  const TRILHA = {
    prefixo: "aprendendo:",               // chave do localStorage: cada trilha tem histórico próprio
    avaliador: "um avaliador técnico de TI",
    linksExtras: [],                      // [nome, url com {q}, áreas onde aparece (vazio = todas)]
    padrao: {},                           // configurações iniciais da trilha (ex.: idioma da transcrição)
    preenchimento: {},                    // palavras de preenchimento extras: forma normalizada → exibição
    ...(window.APRENDENDO_TRILHA || {}),
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Armazenamento local (tudo protegido por try/catch) ---------- */
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(TRILHA.prefixo + k); return v ? JSON.parse(v) : d; } catch { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(TRILHA.prefixo + k, JSON.stringify(v)); return true; } catch { return false; }
    },
  };

  const PADRAO = { pesquisaMin: 10, falaMin: 1, escritaMin: 5, modo: "falar", idioma: "pt-BR", nivel: "todos" };
  let cfg = { ...PADRAO, ...TRILHA.padrao, ...store.get("config", {}) };

  /* ---------- Utilidades ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();

  const fmtTempo = (ms) => {
    const neg = ms < 0;
    const t = Math.ceil(Math.abs(ms) / 1000);
    const s = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
    return neg ? "+" + s : s;
  };
  const fmtDuracao = (seg) => {
    seg = Math.round(seg || 0);
    const m = Math.floor(seg / 60), s = seg % 60;
    return m ? (s ? `${m} min ${s} s` : `${m} min`) : `${s} s`;
  };
  const fmtData = (iso) => new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
  const termoPorNome = (nome) => TERMOS.find((t) => norm(t.termo) === norm(nome));

  function bip() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; g.gain.value = 0.08;
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.25);
      o.onended = () => ctx.close();
    } catch { /* sem áudio, sem bip */ }
  }

  /* Timer regressivo que também conta o tempo decorrido (pode passar do zero). */
  function criarTimer(segundos, { onTick, onFim }) {
    let restante = segundos * 1000, decorrido = 0, rodando = false, ultimo = 0, id = null, fim = false;
    function passo() {
      const agora = performance.now();
      const d = agora - ultimo; ultimo = agora;
      restante -= d; decorrido += d;
      if (restante <= 0 && !fim) { fim = true; onFim && onFim(); }
      onTick(restante, decorrido);
    }
    return {
      iniciar() { if (rodando) return; rodando = true; ultimo = performance.now(); id = setInterval(passo, 200); onTick(restante, decorrido); },
      pausar() { if (!rodando) return; rodando = false; clearInterval(id); passo(); },
      somar(ms) { restante += ms; if (restante > 0) fim = false; onTick(restante, decorrido); },
      get rodando() { return rodando; },
      get decorrido() { return decorrido; },
    };
  }

  /* ---------- Navegação entre telas ---------- */
  let telaAtual = "home";
  function ir(tela) {
    if (telaAtual === "gravacao" && tela !== "gravacao") {
      encerrarGravacao(true);
      if (timerEscrita) timerEscrita.pausar();
    }
    if (telaAtual === "pesquisa" && tela !== "pesquisa" && timerPesquisa) timerPesquisa.pausar();
    telaAtual = tela;
    $$(".screen").forEach((s) => (s.hidden = s.id !== tela));
    $$(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.go === tela));
    if (tela === "salvos") renderSalvos();
    if (tela === "config") preencherConfig();
    window.scrollTo(0, 0);
  }
  $$("[data-go]").forEach((b) => b.addEventListener("click", () => ir(b.dataset.go)));

  /* ---------- Sessão atual ---------- */
  let sessao = null;
  function novaSessao(termo) {
    sessao = { termo, pesquisaSeg: 0, anotacoes: "", falaSeg: 0, pausas: 0, transcricao: "", relatorio: null, salvo: false };
  }

  /* ---------- 1. Home: filtros ---------- */
  let areasSel = new Set(store.get("areas", Object.keys(AREAS)));
  const selNivel = $("#nivel");
  selNivel.value = store.get("nivelFiltro", cfg.nivel);

  function poolAtual() {
    const n = selNivel.value;
    return TERMOS.filter((t) => areasSel.has(t.area) && (n === "todos" || t.nivel === n));
  }

  function renderAreas() {
    const n = selNivel.value;
    $("#areas").innerHTML = Object.entries(AREAS).map(([id, nome]) => {
      const qtd = TERMOS.filter((t) => t.area === id && (n === "todos" || t.nivel === n)).length;
      return `<button class="chip" data-area="${id}" aria-pressed="${areasSel.has(id)}">${esc(nome)}<span class="n">${qtd}</span></button>`;
    }).join("");
    const total = poolAtual().length;
    $("#pool-count").textContent = `${total} ${total === 1 ? "termo" : "termos"} no sorteio`;
    $("#btn-todas").textContent = areasSel.size === Object.keys(AREAS).length ? "Desmarcar todas" : "Marcar todas";
    $("#btn-girar").disabled = total === 0;
  }

  $("#areas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-area]");
    if (!b) return;
    const id = b.dataset.area;
    areasSel.has(id) ? areasSel.delete(id) : areasSel.add(id);
    store.set("areas", [...areasSel]);
    renderAreas();
  });
  $("#btn-todas").addEventListener("click", () => {
    areasSel = areasSel.size === Object.keys(AREAS).length ? new Set() : new Set(Object.keys(AREAS));
    store.set("areas", [...areasSel]);
    renderAreas();
  });
  selNivel.addEventListener("change", () => { store.set("nivelFiltro", selNivel.value); renderAreas(); });

  /* ---------- 2. Roleta ---------- */
  const reel = $("#reel"), reelMeta = $("#reel-meta");
  let girando = false, sorteado = null;

  function girar() {
    const pool = poolAtual();
    if (!pool.length || girando) return;
    const recentes = store.get("recentes", []);
    let candidatos = pool.filter((t) => !recentes.includes(t.id));
    if (!candidatos.length) candidatos = pool;
    const escolhido = candidatos[Math.floor(Math.random() * candidatos.length)];
    store.set("recentes", [escolhido.id, ...recentes.filter((id) => id !== escolhido.id)].slice(0, 15));

    girando = true;
    $("#btn-comecar").hidden = true;
    $("#btn-regirar").hidden = true;
    $("#btn-girar").disabled = true;
    reel.classList.remove("landed");
    reel.classList.add("spinning");
    reelMeta.textContent = "Girando…";

    const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let passos = reduzir ? 0 : 16, atraso = 45;
    (function tique() {
      if (passos-- > 0) {
        reel.textContent = pool[Math.floor(Math.random() * pool.length)].termo;
        atraso *= 1.13;
        setTimeout(tique, atraso);
        return;
      }
      girando = false;
      sorteado = escolhido;
      reel.classList.remove("spinning");
      void reel.offsetWidth;
      reel.classList.add("landed");
      reel.textContent = escolhido.termo;
      reelMeta.textContent = `${AREAS[escolhido.area]} · ${NIVEIS[escolhido.nivel]}`;
      $("#btn-girar").hidden = true;
      $("#btn-girar").disabled = false;
      $("#btn-comecar").hidden = false;
      $("#btn-regirar").hidden = false;
      $("#btn-comecar").focus();
    })();
  }

  function resetHome() {
    sorteado = null;
    reel.textContent = "?";
    reel.classList.remove("landed", "spinning");
    reelMeta.textContent = "Escolha as áreas e gire.";
    $("#btn-girar").hidden = false;
    $("#btn-comecar").hidden = true;
    $("#btn-regirar").hidden = true;
    renderAreas();
  }

  $("#btn-girar").addEventListener("click", girar);
  $("#btn-regirar").addEventListener("click", girar);
  $("#btn-comecar").addEventListener("click", () => sorteado && iniciarPesquisa(sorteado));

  /* ---------- 3. Pesquisa ---------- */
  let timerPesquisa = null;

  function bindTermo(termo) {
    $$("[data-bind='termo']").forEach((el) => (el.textContent = termo.termo));
    $$("[data-bind='meta']").forEach((el) => (el.textContent = `${AREAS[termo.area]} · ${NIVEIS[termo.nivel]}`));
  }

  function linksPara(termo) {
    const q = encodeURIComponent(termo.termo);
    const qArea = encodeURIComponent(`${termo.termo} ${AREAS[termo.area]}`);
    const links = [
      ["Google", `https://www.google.com/search?q=${qArea}`],
      ["Wikipédia", `https://pt.wikipedia.org/w/index.php?search=${q}`],
      ["YouTube", `https://www.youtube.com/results?search_query=${qArea}`],
    ];
    TRILHA.linksExtras.forEach(([nome, url, areas]) => {
      if (!areas || !areas.length || areas.includes(termo.area)) links.splice(1, 0, [nome, url.replace("{q}", q)]);
    });
    return links;
  }

  function iniciarPesquisa(termo) {
    novaSessao(termo);
    bindTermo(termo);
    $("#anotacoes").value = "";
    $(".spoiler").open = false;
    $("#lista-conceitos").innerHTML = termo.conceitos.map((c) => `<li>${esc(c.nome)}</li>`).join("");
    $("#links").innerHTML = linksPara(termo)
      .map(([nome, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${nome} ↗</a>`).join("");

    const el = $("#timer-pesquisa"), btn = $("#btn-pesq-play");
    if (timerPesquisa) timerPesquisa.pausar();
    timerPesquisa = criarTimer(cfg.pesquisaMin * 60, {
      onTick(r) { el.textContent = fmtTempo(r); el.classList.toggle("over", r < 0); },
      onFim() { bip(); },
    });
    btn.textContent = "Iniciar";
    ir("pesquisa");
    timerPesquisa.iniciar();
    btn.textContent = "Pausar";
  }

  $("#btn-pesq-play").addEventListener("click", (e) => {
    if (!timerPesquisa) return;
    if (timerPesquisa.rodando) { timerPesquisa.pausar(); e.target.textContent = "Continuar"; }
    else { timerPesquisa.iniciar(); e.target.textContent = "Pausar"; }
  });
  $("#btn-pesq-mais").addEventListener("click", () => timerPesquisa && timerPesquisa.somar(60000));

  $("#btn-pesquisei").addEventListener("click", () => {
    if (!sessao || !timerPesquisa) return;
    timerPesquisa.pausar();
    sessao.pesquisaSeg = timerPesquisa.decorrido / 1000;
    sessao.anotacoes = $("#anotacoes").value.trim();
    prepararGravacao();
    ir("gravacao");
  });

  /* ---------- 4. Gravação e transcrição ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const temGravacao = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const rec = {
    estado: "parado", // parado | gravando | pausado | fim
    stream: null, mr: null, chunks: [], audioUrl: null,
    ctx: null, analyser: null, raf: null,
    sr: null, srBloqueado: false, textoFinal: "", interim: "",
    pausas: 0, silencioDesde: null, emPausa: false, jaFalou: false,
    timer: null,
  };
  const elStatus = $("#rec-status"), elTimerFala = $("#timer-fala");

  function prepararGravacao() {
    encerrarGravacao(true);
    rec.estado = "parado";
    rec.textoFinal = ""; rec.interim = ""; rec.pausas = 0; rec.jaFalou = false; rec.srBloqueado = false;
    if (rec.audioUrl) { URL.revokeObjectURL(rec.audioUrl); rec.audioUrl = null; }
    $("#audio").hidden = true; $("#audio").removeAttribute("src");
    $("#transcricao").value = "";
    $("#live").textContent = "";
    $("#live-card").hidden = true;
    $("#pos-gravacao").hidden = true;
    $("#btn-gravar").hidden = false;
    $("#btn-gravar").textContent = "● Gravar";
    $("#btn-pausar").hidden = true;
    $("#btn-parar").hidden = true;
    $("#meter-bar").style.width = "0";
    elTimerFala.classList.remove("recording", "over");

    rec.timer = criarTimer(cfg.falaMin * 60, {
      onTick(r) { elTimerFala.textContent = fmtTempo(Math.max(r, 0)); },
      onFim() { bip(); pararGravacao(); },
    });
    elTimerFala.textContent = fmtTempo(cfg.falaMin * 60000);

    if (!temGravacao) {
      elStatus.textContent = "Este navegador não permite gravar áudio.";
      $("#btn-gravar").hidden = true;
    } else if (!SR) {
      elStatus.textContent = "Transcrição automática indisponível neste navegador (use Chrome ou Edge). O áudio será gravado e você pode escrever a transcrição.";
    } else {
      elStatus.textContent = "Quando estiver pronto, clique em Gravar. O navegador vai pedir acesso ao microfone.";
    }

    prepararEscrita();
    atualizarBotoesGravacao();
    aplicarModo(cfg.modo);
    if (!temGravacao) $("#escrita-status").textContent = "Este navegador não permite gravar áudio, então a explicação será por escrito.";
  }

  async function iniciarGravacao() {
    if (rec.estado === "pausado") return retomarGravacao();
    try {
      rec.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (err) {
      const negado = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
      const msg = negado
        ? "Acesso ao microfone negado. Mudei para o modo Digitar; para falar, libere o microfone no navegador."
        : "Nenhum microfone encontrado. Mudei para o modo Digitar.";
      elStatus.textContent = msg;
      aplicarModo("digitar");
      $("#escrita-status").textContent = msg;
      return;
    }

    rec.chunks = [];
    rec.mr = new MediaRecorder(rec.stream);
    rec.mr.ondataavailable = (e) => e.data.size && rec.chunks.push(e.data);
    rec.mr.onstop = () => {
      if (!rec.chunks.length) return;
      const blob = new Blob(rec.chunks, { type: rec.mr.mimeType || "audio/webm" });
      rec.audioUrl = URL.createObjectURL(blob);
      $("#audio").src = rec.audioUrl;
      $("#audio").hidden = false;
    };
    rec.mr.start(1000);

    // Medidor de volume + detecção de pausas longas
    try {
      rec.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = rec.ctx.createMediaStreamSource(rec.stream);
      rec.analyser = rec.ctx.createAnalyser();
      rec.analyser.fftSize = 1024;
      src.connect(rec.analyser);
      const buf = new Uint8Array(rec.analyser.fftSize);
      const loop = () => {
        rec.raf = requestAnimationFrame(loop);
        if (rec.estado !== "gravando") return;
        rec.analyser.getByteTimeDomainData(buf);
        let soma = 0;
        for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; soma += v * v; }
        const rms = Math.sqrt(soma / buf.length);
        $("#meter-bar").style.width = Math.min(100, rms * 600) + "%";
        const agora = performance.now();
        if (rms < 0.015) {
          if (rec.silencioDesde === null) rec.silencioDesde = agora;
          else if (agora - rec.silencioDesde > 1200 && !rec.emPausa && rec.jaFalou) { rec.pausas++; rec.emPausa = true; }
        } else {
          rec.silencioDesde = null; rec.emPausa = false; rec.jaFalou = true;
        }
      };
      loop();
    } catch { /* medidor é opcional */ }

    rec.estado = "gravando";
    iniciarSR();
    rec.timer.iniciar();
    atualizarBotoesGravacao();
  }

  function iniciarSR() {
    if (!SR || rec.srBloqueado) return;
    const r = new SR();
    r.lang = cfg.idioma;
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) rec.textoFinal += res[0].transcript.trim() + " ";
        else interim += res[0].transcript;
      }
      rec.interim = interim;
      renderLive();
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        rec.srBloqueado = true;
        elStatus.textContent = "A transcrição automática foi bloqueada. O áudio continua sendo gravado; digite a transcrição depois.";
      } else if (e.error === "network") {
        rec.srBloqueado = true;
        elStatus.textContent = "A transcrição precisa de internet. O áudio continua sendo gravado.";
      }
    };
    // O Chrome encerra o reconhecimento sozinho após silêncio: reinicia enquanto grava.
    r.onend = () => {
      if (rec.sr === r && rec.estado === "gravando" && !rec.srBloqueado) {
        try { r.start(); } catch { /* já iniciado */ }
      }
    };
    rec.sr = r;
    try { r.start(); } catch { /* ignore */ }
    $("#live-card").hidden = false;
  }

  function pararSR() {
    if (!rec.sr) return;
    const r = rec.sr;
    rec.sr = null;
    try { r.stop(); } catch { /* ignore */ }
    if (rec.interim) { rec.textoFinal += rec.interim.trim() + " "; rec.interim = ""; }
  }

  function renderLive() {
    $("#live").innerHTML = esc(rec.textoFinal) + `<span class="interim">${esc(rec.interim)}</span>`;
  }

  function pausarGravacao() {
    if (rec.estado !== "gravando") return;
    rec.estado = "pausado";
    try { rec.mr.pause(); } catch { /* ignore */ }
    pararSR();
    renderLive();
    rec.timer.pausar();
    $("#meter-bar").style.width = "0";
    atualizarBotoesGravacao();
  }

  function retomarGravacao() {
    rec.estado = "gravando";
    try { rec.mr.resume(); } catch { /* ignore */ }
    rec.silencioDesde = null;
    iniciarSR();
    rec.timer.iniciar();
    atualizarBotoesGravacao();
  }

  function pararGravacao() {
    if (rec.estado !== "gravando" && rec.estado !== "pausado") return;
    rec.timer.pausar();
    rec.estado = "fim";
    pararSR();
    encerrarGravacao(false);
    sessao.falaSeg = rec.timer.decorrido / 1000;
    sessao.pausas = rec.pausas;
    $("#transcricao").value = rec.textoFinal.trim();
    atualizarBotoesGravacao();
    mostrarEdicao();
    elStatus.textContent = rec.textoFinal.trim()
      ? `Gravação encerrada (${fmtDuracao(sessao.falaSeg)}). Revise a transcrição e gere o relatório.`
      : `Gravação encerrada (${fmtDuracao(sessao.falaSeg)}). Nenhuma fala foi transcrita: digite sua explicação para gerar o relatório.`;
  }

  /* Libera microfone e recursos. descartar=true também interrompe uma gravação em andamento. */
  function encerrarGravacao(descartar) {
    if (descartar && (rec.estado === "gravando" || rec.estado === "pausado")) {
      rec.estado = "parado";
      if (rec.timer) rec.timer.pausar();
      pararSR();
    }
    if (rec.mr && rec.mr.state !== "inactive") { try { rec.mr.stop(); } catch { /* ignore */ } }
    if (rec.stream) { rec.stream.getTracks().forEach((t) => t.stop()); rec.stream = null; }
    if (rec.raf) { cancelAnimationFrame(rec.raf); rec.raf = null; }
    if (rec.ctx) { rec.ctx.close().catch(() => {}); rec.ctx = null; }
    $("#meter-bar").style.width = "0";
  }

  function atualizarBotoesGravacao() {
    const g = rec.estado === "gravando", p = rec.estado === "pausado", f = rec.estado === "fim";
    $("#btn-gravar").hidden = g || f || !temGravacao;
    $("#btn-gravar").textContent = p ? "● Continuar" : "● Gravar";
    $("#btn-pausar").hidden = !g;
    $("#btn-parar").hidden = !(g || p);
    elTimerFala.classList.toggle("recording", g);
    if (g) elStatus.textContent = SR && !rec.srBloqueado ? "Gravando e transcrevendo…" : "Gravando…";
    if (p) elStatus.textContent = "Pausado.";
    // Não deixa trocar de modo no meio de uma gravação
    $("#modo-digitar").disabled = g || p;
    $("#modo-falar").disabled = g || p || !temGravacao;
  }

  function mostrarEdicao() {
    $("#pos-gravacao").hidden = false;
    atualizarBotaoGerar();
  }

  $("#btn-gravar").addEventListener("click", iniciarGravacao);
  $("#btn-pausar").addEventListener("click", pausarGravacao);
  $("#btn-parar").addEventListener("click", pararGravacao);

  /* ---------- 4b. Modo de explicação: falar ou digitar ---------- */
  let modo = "falar";
  let timerEscrita = null;
  const elEscrita = $("#explicacao-escrita"), elTimerEscrita = $("#timer-escrita");

  function atualizarBotaoGerar() {
    $("#btn-gerar").hidden = modo === "digitar" ? false : $("#pos-gravacao").hidden;
  }

  function aplicarModo(m) {
    modo = m === "digitar" || !temGravacao ? "digitar" : "falar";
    const digitar = modo === "digitar";
    $("#modo-falar").setAttribute("aria-checked", String(!digitar));
    $("#modo-digitar").setAttribute("aria-checked", String(digitar));
    $("#painel-falar").hidden = digitar;
    $("#painel-digitar").hidden = !digitar;
    $("#eyebrow-modo").textContent = digitar ? "Explique por escrito" : "Explique em voz alta";
    atualizarBotaoGerar();
  }

  function escolherModo(m) {
    if (rec.estado === "gravando" || rec.estado === "pausado") return;
    aplicarModo(m);
    if (cfg.modo !== modo) { cfg = { ...cfg, modo }; store.set("config", cfg); }
    (modo === "digitar" ? elEscrita : $("#btn-gravar")).focus();
  }
  $("#modo-falar").addEventListener("click", () => escolherModo("falar"));
  $("#modo-digitar").addEventListener("click", () => escolherModo("digitar"));

  function contarPalavras(texto) {
    const n = norm(texto);
    return n ? n.split(" ").length : 0;
  }

  function prepararEscrita() {
    if (timerEscrita) timerEscrita.pausar();
    elEscrita.value = "";
    $("#contador-palavras").textContent = "0 palavras";
    $("#escrita-status").textContent = "";
    elTimerEscrita.classList.remove("over");
    elTimerEscrita.textContent = fmtTempo(cfg.escritaMin * 60000);
    timerEscrita = criarTimer(cfg.escritaMin * 60, {
      onTick(r) { elTimerEscrita.textContent = fmtTempo(r); elTimerEscrita.classList.toggle("over", r < 0); },
      onFim() { bip(); $("#escrita-status").textContent = "Tempo esgotado. Termine a frase e gere o relatório."; },
    });
  }

  // O timer de escrita começa no primeiro caractere digitado
  elEscrita.addEventListener("input", () => {
    if (timerEscrita && !timerEscrita.rodando && elEscrita.value.trim() && telaAtual === "gravacao") timerEscrita.iniciar();
    const qtd = contarPalavras(elEscrita.value);
    $("#contador-palavras").textContent = `${qtd} ${qtd === 1 ? "palavra" : "palavras"}`;
  });

  $("#btn-gerar").addEventListener("click", () => {
    if (!sessao) return;
    let texto;
    if (modo === "digitar") {
      texto = elEscrita.value.trim();
      if (!texto) { $("#escrita-status").textContent = "Escreva sua explicação antes de gerar o relatório."; elEscrita.focus(); return; }
      timerEscrita.pausar();
      sessao.modo = "digitado";
      sessao.falaSeg = timerEscrita.decorrido / 1000;
      sessao.pausas = 0;
    } else {
      if (rec.estado === "gravando" || rec.estado === "pausado") pararGravacao();
      texto = $("#transcricao").value.trim();
      if (!texto) { elStatus.textContent = "A transcrição está vazia. Grave sua explicação ou corrija o texto."; $("#transcricao").focus(); return; }
      sessao.modo = "falado";
    }
    sessao.transcricao = texto;
    sessao.data = new Date().toISOString();
    sessao.relatorio = analisar(sessao);
    sessao.salvo = false;
    mostrarRelatorio(sessao);
  });

  /* ---------- Análise (V1: heurística local, sem IA) ---------- */
  // Forma normalizada (sem acento) → como exibir no relatório
  const PREENCHIMENTO_EXIBIR = {
    "tipo assim": "tipo assim", "meio que": "meio que", "sei la": "sei lá", "na verdade": "na verdade",
    tipo: "tipo", ne: "né", entao: "então", ai: "aí", hum: "hum", hmm: "hmm", ahn: "ahn", eh: "éh",
    basicamente: "basicamente", sabe: "sabe", enfim: "enfim", beleza: "beleza",
    ...TRILHA.preenchimento,
  };
  const PREENCHIMENTO = Object.keys(PREENCHIMENTO_EXIBIR)
    .sort((a, b) => b.split(" ").length - a.split(" ").length);
  const STOP = new Set("a o e de da do das dos em no na nos nas um uma uns umas que para por com os as se ao aos ou sem como mais the of and to an is are in on for with it this that be by at from".split(" "));

  function variantes(w) {
    const v = [w];
    if (w.endsWith("s")) v.push(w.slice(0, -1));
    if (w.endsWith("es")) v.push(w.slice(0, -2));
    if (w.endsWith("oes")) v.push(w.slice(0, -3) + "ao");
    if (w.endsWith("eis")) v.push(w.slice(0, -3) + "el");
    if (w.endsWith("ais")) v.push(w.slice(0, -3) + "al");
    return v;
  }
  function conjuntoPalavras(palavras) {
    const set = new Set();
    palavras.forEach((w) => variantes(w).forEach((v) => set.add(v)));
    return set;
  }
  /* Uma alternativa "aparece" se a frase inteira aparece ou se todas as palavras relevantes aparecem. */
  function contem(alt, textoNorm, set) {
    const a = norm(alt);
    if (!a) return false;
    if ((" " + textoNorm + " ").includes(" " + a + " ")) return true;
    const sig = a.split(" ").filter((w) => !STOP.has(w) && w.length > 1);
    if (!sig.length) return false;
    return sig.every((w) => variantes(w).some((v) => set.has(v)));
  }

  const GLOSSARIO = (() => {
    const nomes = new Set();
    TERMOS.forEach((t) => t.termo.split(/\s+vs\.?\s+|\/|\(|\)|,|\s+e\s+/i)
      .map((p) => p.trim()).filter((p) => p.length >= 3).forEach((p) => nomes.add(p)));
    return [...nomes];
  })();

  function analisar(s) {
    const termo = s.termo;
    const n = norm(s.transcricao);
    const palavras = n ? n.split(" ") : [];
    const set = conjuntoPalavras(palavras);

    // Palavras de preenchimento (expressões mais longas primeiro, sem contar duas vezes)
    let resto = " " + n + " ";
    const preenchimento = {};
    let totalPreench = 0;
    for (const f of PREENCHIMENTO) {
      const re = new RegExp(" " + f.replace(/ /g, " ") + "(?= )", "g");
      const qtd = (resto.match(re) || []).length;
      if (qtd) { preenchimento[PREENCHIMENTO_EXIBIR[f]] = qtd; totalPreench += qtd; resto = resto.replace(re, " §"); }
    }

    const digitado = escrito(s);
    const minutos = s.falaSeg / 60;
    // Palavras por minuto e pausas só fazem sentido na fala
    const wpm = !digitado && s.falaSeg >= 5 ? Math.round(palavras.length / minutos) : null;

    const conceitos = termo.conceitos.map((c) => ({ nome: c.nome, ok: c.alts.some((a) => contem(a, n, set)) }));
    const cobertos = conceitos.filter((c) => c.ok).map((c) => c.nome);
    const faltantes = conceitos.filter((c) => !c.ok).map((c) => c.nome);
    const cobertura = conceitos.length ? cobertos.length / conceitos.length : 0;

    const termosUsados = GLOSSARIO.filter((g) => contem(g, n, set));
    if (contem(termo.termo, n, set) && !termosUsados.includes(termo.termo)) termosUsados.unshift(termo.termo);

    // Nota de clareza estimada (0–10).
    // Fala: cobertura pesa 6, fluidez 2, ritmo 2. Escrita: cobertura pesa 8, fluidez 2 (não há ritmo).
    const taxa = palavras.length ? totalPreench / palavras.length : 1;
    const fluidez = taxa < 0.02 ? 2 : taxa < 0.05 ? 1 : 0;
    let nota;
    if (digitado) {
      nota = cobertura * 8 + fluidez;
    } else {
      nota = cobertura * 6 + fluidez;
      nota += wpm === null ? 1 : wpm >= 100 && wpm <= 170 ? 2 : wpm >= 80 && wpm <= 190 ? 1 : 0;
    }
    if (palavras.length < 40) nota = Math.min(nota, 4);
    nota = palavras.length ? Math.max(0, Math.min(10, Math.round(nota))) : 0;

    const sugestoes = [];
    if (faltantes.length) sugestoes.push(`Inclua na próxima explicação: ${faltantes.join(", ")}.`);
    if (palavras.length < 60) sugestoes.push("A explicação ficou curta. Uma estrutura que ajuda: definição → exemplo → quando usar → armadilha comum.");
    const top = Object.entries(preenchimento).sort((a, b) => b[1] - a[1])[0];
    if (top && taxa >= 0.03) {
      sugestoes.push(digitado
        ? `Corte o “${top[0]}” (${top[1]}×): no texto ele só ocupa espaço.`
        : `Reduza o “${top[0]}” (${top[1]}×). Trocar o vício por uma pausa curta soa mais seguro.`);
    }
    if (digitado && palavras.length >= 60) sugestoes.push("Bom treino! Para a entrevista, tente também a versão falada: escrever e falar exercitam habilidades diferentes.");
    if (wpm !== null && wpm > 170) sugestoes.push(`Ritmo rápido (${wpm} palavras/min). Desacelere nos pontos-chave.`);
    if (wpm !== null && wpm < 90 && palavras.length >= 20) sugestoes.push(`Ritmo lento (${wpm} palavras/min). Ensaiar a estrutura antes ajuda a fluir.`);
    if (s.pausas >= 5) sugestoes.push(`Foram ${s.pausas} pausas longas. Anotar 3 tópicos antes de gravar ajuda a não travar.`);
    if (!sugestoes.length) sugestoes.push("Ótima explicação! Desafio: explique de novo para um iniciante, usando uma analogia do dia a dia.");

    return {
      palavras: palavras.length, wpm, pausas: s.pausas,
      preenchimento, totalPreench,
      termosUsados, cobertos, faltantes, cobertura, nota, sugestoes,
    };
  }

  /* ---------- 5. Relatório ---------- */
  function escrito(s) { return s.modo === "digitado"; }

  function lista(itens, classe, vazio) {
    if (!itens.length) return `<p class="empty">${vazio}</p>`;
    return `<ul class="tags">${itens.map((i) => `<li class="tag ${classe}">${esc(i)}</li>`).join("")}</ul>`;
  }

  function mostrarRelatorio(s) {
    const t = s.termo, r = s.relatorio;
    const preench = Object.entries(r.preenchimento).map(([k, v]) => `${k} ×${v}`).join(", ");
    const relacionados = t.relacionados.map((nome) => {
      const alvo = termoPorNome(nome);
      return alvo
        ? `<li class="tag"><button data-estudar="${alvo.id}" title="Começar uma sessão com este termo">${esc(nome)} →</button></li>`
        : `<li class="tag">${esc(nome)}</li>`;
    }).join("");

    $("#relatorio-conteudo").innerHTML = `
      <span class="eyebrow">Relatório de estudo</span>
      <h1>${esc(t.termo)}</h1>
      <p class="meta">${esc(AREAS[t.area])} · ${NIVEIS[t.nivel]} · ${fmtData(s.data || new Date().toISOString())}<br>
        Pesquisa: ${fmtDuracao(s.pesquisaSeg)} · ${escrito(s) ? "Escrita" : "Fala"}: ${fmtDuracao(s.falaSeg)} · ${escrito(s) ? "⌨ por escrito" : "🎙 falado"}</p>

      <h2>Métricas</h2>
      <div class="metrics">
        <div class="metric"><b>${r.nota}/10</b><span>nota de clareza (estimada)</span></div>
        <div class="metric"><b>${Math.round(r.cobertura * 100)}%</b><span>conceitos cobertos</span></div>
        ${escrito(s) ? "" : `<div class="metric"><b>${r.wpm ?? "—"}</b><span>palavras por minuto</span></div>`}
        <div class="metric"><b>${r.totalPreench}</b><span>palavras de preenchimento</span></div>
        ${escrito(s) ? "" : `<div class="metric"><b>${r.pausas}</b><span>pausas longas (&gt;1,2 s)</span></div>`}
        <div class="metric"><b>${r.palavras}</b><span>${escrito(s) ? "palavras escritas" : "palavras ditas"}</span></div>
      </div>
      ${preench ? `<p class="note">Preenchimento: ${esc(preench)}</p>` : ""}

      <h2>Conceitos cobertos</h2>
      ${lista(r.cobertos, "ok", "Nenhum dos conceitos-chave foi detectado.")}
      <h2>Conceitos que faltaram</h2>
      ${lista(r.faltantes, "miss", "Nenhum: você cobriu todos os conceitos-chave.")}
      <h2>Termos técnicos usados</h2>
      ${lista(r.termosUsados, "", "Nenhum termo do banco foi detectado.")}

      <h2>Sugestões</h2>
      <ul class="plain">${r.sugestoes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="note">Imprecisões conceituais exigem análise por IA (prevista para a V2). Por enquanto, use “Copiar prompt para IA” e cole numa conversa com a Claude.</p>

      <h2>Minhas anotações</h2>
      ${s.anotacoes ? `<blockquote>${esc(s.anotacoes)}</blockquote>` : `<p class="empty">Sem anotações.</p>`}

      <h2>O que eu expliquei (${escrito(s) ? "por escrito" : "transcrição"})</h2>
      <blockquote>${esc(s.transcricao)}</blockquote>

      <h2>Para estudar a seguir</h2>
      <ul class="tags">${relacionados}</ul>
    `;
    $("#btn-salvar").disabled = s.salvo;
    $("#btn-salvar").textContent = s.salvo ? "Salvo ✓" : "Salvar no histórico";
    $("#relatorio-status").textContent = "";
    ir("relatorio");
  }

  $("#relatorio-conteudo").addEventListener("click", (e) => {
    const b = e.target.closest("[data-estudar]");
    if (!b) return;
    const t = TERMOS.find((x) => x.id === b.dataset.estudar);
    if (t) iniciarPesquisa(t);
  });

  function markdown(s) {
    const t = s.termo, r = s.relatorio;
    const preench = Object.entries(r.preenchimento).map(([k, v]) => `${k} ×${v}`).join(", ");
    const ou = (arr, vazio) => (arr.length ? arr.join(", ") : vazio);
    return `# Relatório de estudo — ${t.termo}

**Área:** ${AREAS[t.area]} · **Nível:** ${NIVEIS[t.nivel]} · **Data:** ${fmtData(s.data || new Date().toISOString())}
**Pesquisa:** ${fmtDuracao(s.pesquisaSeg)} · **${escrito(s) ? "Escrita" : "Fala"}:** ${fmtDuracao(s.falaSeg)} · **Formato:** ${escrito(s) ? "por escrito" : "falado"}

## Minhas anotações
${s.anotacoes || "_Sem anotações._"}

## O que eu expliquei (${escrito(s) ? "por escrito" : "transcrição"})
${s.transcricao}

## Métricas
${escrito(s)
    ? `- Palavras escritas: ${r.palavras}`
    : `- Palavras ditas: ${r.palavras}
- Palavras por minuto: ${r.wpm ?? "—"}
- Pausas longas (>1,2 s): ${r.pausas}`}
- Palavras de preenchimento: ${r.totalPreench}${preench ? ` (${preench})` : ""}
- Termos técnicos usados: ${ou(r.termosUsados, "nenhum detectado")}

## Análise
- Conceitos cobertos: ${ou(r.cobertos, "nenhum")}
- Conceitos que faltaram: ${ou(r.faltantes, "nenhum")}
- Imprecisões: análise por IA prevista para a V2
- Nota de clareza (estimada): ${r.nota}/10

### Sugestões
${r.sugestoes.map((x) => `- ${x}`).join("\n")}

## Para estudar a seguir
${t.relacionados.map((x) => `- ${x}`).join("\n")}
`;
  }

  function promptIA(s) {
    const t = s.termo;
    return `Você é ${TRILHA.avaliador}. Avalie a explicação ${escrito(s) ? "escrita" : "oral"} abaixo sobre o termo "${t.termo}" (área: ${AREAS[t.area]}, nível: ${NIVEIS[t.nivel]}).

Conceitos-chave esperados: ${t.conceitos.map((c) => c.nome).join("; ")}

${escrito(s) ? "Explicação escrita:" : "Transcrição (feita por reconhecimento de voz, pode conter erros em termos técnicos):"}
"""
${s.transcricao}
"""

Responda apenas com um JSON neste formato:
{
  "conceitos_cobertos": [],
  "conceitos_faltantes": [],
  "imprecisoes": ["frase dita → o que é correto"],
  "nota_clareza": 0,
  "sugestoes": [],
  "termos_relacionados": []
}`;
  }

  function baixar(nome, conteudo, tipo) {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = Object.assign(document.createElement("a"), { href: url, download: nome });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: texto });
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch { /* ignore */ }
      ta.remove(); return ok;
    }
  }

  const nomeArquivo = (s) => `relatorio-${s.termo.id}-${(s.data || new Date().toISOString()).slice(0, 10)}`;

  $("#btn-md").addEventListener("click", () => sessao && baixar(nomeArquivo(sessao) + ".md", markdown(sessao), "text/markdown;charset=utf-8"));
  $("#btn-pdf").addEventListener("click", () => {
    if (!sessao) return;
    const titulo = document.title;
    document.title = nomeArquivo(sessao);
    window.print();
    document.title = titulo;
  });
  $("#btn-prompt").addEventListener("click", async () => {
    if (!sessao) return;
    const ok = await copiar(promptIA(sessao));
    $("#relatorio-status").textContent = ok ? "Prompt copiado. Cole numa conversa com a Claude para a análise de imprecisões." : "Não foi possível copiar automaticamente.";
  });
  $("#btn-nova").addEventListener("click", () => { resetHome(); ir("home"); });

  /* ---------- 6. Histórico ---------- */
  /* O localStorage pode ter sido editado à mão: valida e força os tipos antes de usar no HTML. */
  const num = (v, min, max) => { const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min; };
  const txt = (v) => (typeof v === "string" ? v : "");
  const txts = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
  function sanear(h) {
    if (!h || typeof h !== "object" || !h.relatorio || !h.termoSnapshot) return null;
    const r = h.relatorio;
    const preenchimento = {};
    if (r.preenchimento && typeof r.preenchimento === "object") {
      for (const [k, v] of Object.entries(r.preenchimento)) preenchimento[txt(k)] = num(v, 0, 1e6);
    }
    const data = new Date(h.data);
    return {
      id: txt(h.id).replace(/[^a-z0-9]/gi, "").slice(0, 32) || "x",
      data: isNaN(data) ? new Date(0).toISOString() : data.toISOString(),
      termoId: txt(h.termoId),
      termoSnapshot: {
        termo: txt(h.termoSnapshot.termo),
        area: Object.hasOwn(AREAS, h.termoSnapshot.area) ? h.termoSnapshot.area : Object.keys(AREAS)[0],
        nivel: Object.hasOwn(NIVEIS, h.termoSnapshot.nivel) ? h.termoSnapshot.nivel : "iniciante",
      },
      pesquisaSeg: num(h.pesquisaSeg, 0, 86400), falaSeg: num(h.falaSeg, 0, 86400), pausas: num(h.pausas, 0, 1e6),
      anotacoes: txt(h.anotacoes), transcricao: txt(h.transcricao),
      modo: h.modo === "digitado" ? "digitado" : "falado",
      relatorio: {
        palavras: num(r.palavras, 0, 1e7), wpm: r.wpm == null ? null : Math.round(num(r.wpm, 0, 1e4)),
        pausas: num(r.pausas, 0, 1e6), preenchimento, totalPreench: num(r.totalPreench, 0, 1e7),
        termosUsados: txts(r.termosUsados), cobertos: txts(r.cobertos), faltantes: txts(r.faltantes),
        cobertura: num(r.cobertura, 0, 1), nota: Math.round(num(r.nota, 0, 10)), sugestoes: txts(r.sugestoes),
      },
    };
  }
  const lerHistorico = () => {
    const h = store.get("historico", []);
    return Array.isArray(h) ? h.map(sanear).filter(Boolean) : [];
  };

  function serializar(s) {
    return {
      id: s.id, data: s.data, termoId: s.termo.id,
      termoSnapshot: { termo: s.termo.termo, area: s.termo.area, nivel: s.termo.nivel },
      pesquisaSeg: s.pesquisaSeg, falaSeg: s.falaSeg, pausas: s.pausas, modo: s.modo,
      anotacoes: s.anotacoes, transcricao: s.transcricao, relatorio: s.relatorio,
    };
  }
  function desserializar(h) {
    const termo = TERMOS.find((t) => t.id === h.termoId) ||
      { id: h.termoId, ...h.termoSnapshot, conceitos: [], relacionados: [] };
    return { ...h, termo, salvo: true };
  }

  $("#btn-salvar").addEventListener("click", () => {
    if (!sessao || sessao.salvo) return;
    sessao.id = sessao.id || Date.now().toString(36);
    sessao.data = sessao.data || new Date().toISOString();
    const hist = lerHistorico();
    hist.unshift(serializar(sessao));
    if (store.set("historico", hist)) {
      sessao.salvo = true;
      $("#btn-salvar").disabled = true;
      $("#btn-salvar").textContent = "Salvo ✓";
      $("#relatorio-status").textContent = "Salvo no histórico deste navegador (só o texto, sem o áudio).";
    } else {
      $("#relatorio-status").textContent = "Não foi possível salvar: o armazenamento do navegador está indisponível. Baixe o .md para não perder.";
    }
  });

  const filtroArea = $("#filtro-area");
  filtroArea.innerHTML += Object.entries(AREAS).map(([id, nome]) => `<option value="${id}">${esc(nome)}</option>`).join("");
  filtroArea.addEventListener("change", renderSalvos);

  function sparkline(valores) {
    const w = 600, h = 90, pad = 8;
    if (valores.length < 2) return `<p class="muted small">Salve pelo menos duas sessões para ver a evolução.</p>`;
    const x = (i) => pad + (i * (w - pad * 2)) / (valores.length - 1);
    const y = (v) => h - pad - (v / 10) * (h - pad * 2);
    const pts = valores.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    const dots = valores.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="var(--accent)"><title>${v}/10</title></circle>`).join("");
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Notas das últimas ${valores.length} sessões">
      <line x1="${pad}" x2="${w - pad}" y1="${y(5)}" y2="${y(5)}" stroke="var(--border)" stroke-dasharray="4 4"/>
      <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke"/>${dots}</svg>`;
  }

  function renderSalvos() {
    const todos = lerHistorico();
    const hist = filtroArea.value ? todos.filter((h) => h.termoSnapshot.area === filtroArea.value) : todos;
    const media = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
    const notas = hist.map((h) => h.relatorio.nota);
    const wpms = hist.map((h) => h.relatorio.wpm).filter((v) => v != null);
    const cob = hist.map((h) => h.relatorio.cobertura);
    const mNota = media(notas), mWpm = media(wpms), mCob = media(cob);

    $("#stats").innerHTML = `
      <div class="metric"><b>${hist.length}</b><span>Palavras giradas</span></div>
      <div class="metric"><b>${mNota == null ? "–" : mNota.toFixed(1)}</b><span>nota média</span></div>
      <div class="metric"><b>${mCob == null ? "–" : Math.round(mCob * 100) + "%"}</b><span>cobertura média</span></div>
      <div class="metric"><b>${mWpm == null ? "–" : Math.round(mWpm)}</b><span>palavras/min média</span></div>`;

    $("#evolucao").hidden = hist.length === 0;
    $("#sparkline").innerHTML = sparkline(notas.slice(0, 20).reverse());

    $("#lista-salvos").innerHTML = hist.length
      ? hist.map((h) => `
        <li class="saved-item">
          <button class="open" data-abrir="${esc(h.id)}">
            <b>${esc(h.termoSnapshot.termo)}</b>
            <span>${esc(AREAS[h.termoSnapshot.area] || "")} · ${fmtData(h.data)} · ${Math.round(h.relatorio.cobertura * 100)}% dos conceitos · ${h.modo === "digitado" ? "⌨ escrito" : "🎙 falado"}</span>
          </button>
          <span class="nota">${h.relatorio.nota}/10</span>
          <button class="del" data-apagar="${esc(h.id)}" aria-label="Apagar sessão ${esc(h.termoSnapshot.termo)}" title="Apagar">✕</button>
        </li>`).join("")
      : `<li class="saved-empty">${todos.length ? "Nenhuma sessão nesta área." : "Nenhuma palavra foi girada ainda. Gire uma palavra, pesquise e escreva ou fale para salvar."}</li>`;
  }

  $("#lista-salvos").addEventListener("click", (e) => {
    const abrir = e.target.closest("[data-abrir]");
    const apagar = e.target.closest("[data-apagar]");
    const hist = lerHistorico();
    if (abrir) {
      const h = hist.find((x) => x.id === abrir.dataset.abrir);
      if (h) { sessao = desserializar(h); mostrarRelatorio(sessao); }
    } else if (apagar) {
      const h = hist.find((x) => x.id === apagar.dataset.apagar);
      if (h && confirm(`Apagar a sessão “${h.termoSnapshot.termo}” de ${fmtData(h.data)}? Não dá para desfazer.`)) {
        store.set("historico", hist.filter((x) => x.id !== h.id));
        renderSalvos();
      }
    }
  });

  /* ---------- 7. Configurações ---------- */
  const form = $("#form-config");
  function preencherConfig() {
    for (const [k, v] of Object.entries(cfg)) if (form.elements[k]) form.elements[k].value = String(v);
    $("#config-status").textContent = "";
  }
  form.addEventListener("change", () => {
    cfg = {
      pesquisaMin: Number(form.elements.pesquisaMin.value),
      falaMin: Number(form.elements.falaMin.value),
      escritaMin: Number(form.elements.escritaMin.value),
      modo: form.elements.modo.value === "digitar" ? "digitar" : "falar",
      idioma: form.elements.idioma.value,
      nivel: form.elements.nivel.value,
    };
    store.set("config", cfg);
    selNivel.value = cfg.nivel;
    store.set("nivelFiltro", cfg.nivel);
    renderAreas();
    $("#config-status").textContent = "Salvo. Vale a partir da próxima sessão.";
  });
  $("#btn-apagar").addEventListener("click", () => {
    const n = lerHistorico().length;
    if (!n) { $("#config-status").textContent = "O histórico já está vazio."; return; }
    if (confirm(`Apagar as ${n} sessões salvas? Não dá para desfazer.`)) {
      store.set("historico", []);
      $("#config-status").textContent = "Histórico apagado.";
    }
  });

  window.addEventListener("beforeunload", () => encerrarGravacao(true));

  renderAreas();
  ir("home");
})();
