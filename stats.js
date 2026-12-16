// Estatísticas (Umami): conta o clique em qualquer link do site, sem precisar marcar um por um.
// Links com data-umami-event (ex.: "Clique App Store") ficam de fora, porque o Umami já os conta.
// A página onde o clique aconteceu vai junto, registrada pelo próprio Umami.
(() => {
  const place = a =>
    a.closest("dialog") ? "contato" :
    a.closest("footer") ? "rodape" :
    a.closest("nav, header") ? "menu" : "texto";

  function count(e) {
    if (e.type === "auxclick" && e.button !== 1) return; // botão do meio abre em outra aba; o direito não conta
    const a = e.target.closest?.("a[href]");
    if (!a || a.dataset.umamiEvent) return;
    try { window.umami?.track("Clique em link", { destino: a.getAttribute("href"), local: place(a) }); } catch {}
  }
  addEventListener("click", count);
  addEventListener("auxclick", count);
})();
