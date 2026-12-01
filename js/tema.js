/* Tema claro/escuro compartilhado pelo hub e pelos Aprendendo.
   Sem escolha salva, segue o sistema. Carregado no <head> para não piscar. */
(function () {
  "use strict";
  const CHAVE = "aprendendo.tema";
  const raiz = document.documentElement;
  const escuroSistema = window.matchMedia("(prefers-color-scheme: dark)");

  function lerSalvo() {
    try { const v = localStorage.getItem(CHAVE); return v === "claro" || v === "escuro" ? v : null; } catch { return null; }
  }
  function salvar(v) {
    try { localStorage.setItem(CHAVE, v); } catch { /* sem storage: vale só nesta página */ }
  }
  function atual() {
    return lerSalvo() || (escuroSistema.matches ? "escuro" : "claro");
  }
  function aplicar(tema) {
    raiz.dataset.theme = tema === "escuro" ? "dark" : "light";
    const btn = document.getElementById("btn-tema");
    if (btn) {
      const proximo = tema === "escuro" ? "claro" : "escuro";
      btn.textContent = tema === "escuro" ? "☀" : "☾";
      btn.setAttribute("aria-label", `Usar tema ${proximo}`);
      btn.title = `Usar tema ${proximo}`;
    }
  }

  aplicar(atual());
  escuroSistema.addEventListener("change", () => { if (!lerSalvo()) aplicar(atual()); });

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-tema");
    if (!btn) return;
    aplicar(atual());
    btn.addEventListener("click", () => {
      const novo = atual() === "escuro" ? "claro" : "escuro";
      salvar(novo);
      aplicar(novo);
    });
  });
})();
