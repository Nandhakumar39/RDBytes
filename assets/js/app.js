/* ========================================================================
   APP — bootstraps small page-wide bits once everything else has run
   ======================================================================== */
(function(){
  const { $ } = RD.utils;

  const yearEl = $('#year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Once the preloader finishes, refresh ScrollTrigger so measurements
  // (which can shift while the loader covers real content) are accurate.
  window.addEventListener('rd:loaded', () => {
    if(window.ScrollTrigger) ScrollTrigger.refresh();
    document.body.classList.add('is-ready');
  });
})();
