/* Carregado no <head> para aplicar o tema antes da pintura (evita "piscar"). */
(function () {
  var t = null;
  try { t = localStorage.getItem('tema'); } catch (e) {}
  if (t !== 'claro' && t !== 'escuro') {
    t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
  }
  document.documentElement.setAttribute('data-tema', t);
})();
