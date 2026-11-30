/* ==========================================================
   Estado compartilhado do site: versão com rack ou sem rack.
   Todos os botões e caixas "com rack / sem rack" chamam
   Ambi.setRack(true|false). Cada parte do site escuta o evento
   "rackchange" para se atualizar. A escolha fica salva no navegador.
   O atributo data-rack no <html> mostra/esconde os elementos
   marcados com .only-com e .only-sem.
   ========================================================== */
(() => {
  "use strict";
  const KEY = "ambilight-rack";
  let com = true; // padrão: com rack
  try { com = localStorage.getItem(KEY) !== "sem"; } catch (e) { /* navegador sem armazenamento */ }
  const apply = () => { document.documentElement.dataset.rack = com ? "com" : "sem"; };
  apply();

  const A = (window.Ambi = window.Ambi || {});
  A.rack = () => com;
  A.setRack = (v) => {
    v = !!v;
    if (v === com) return;
    com = v;
    try { localStorage.setItem(KEY, com ? "com" : "sem"); } catch (e) { /* ignora */ }
    apply();
    window.dispatchEvent(new CustomEvent("rackchange", { detail: { com } }));
  };
})();
