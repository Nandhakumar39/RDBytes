/* ========================================================================
   PORTFOLIO — category filtering
   ======================================================================== */
(function(){
  const { $all, $ } = RD.utils;
  const filterBtns = $all('.filter-btn');
  const items = $all('.portfolio-item');
  if(!filterBtns.length || !items.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.cat === filter;
        if(window.gsap){
          if(match){
            item.classList.remove('is-hidden');
            gsap.fromTo(item, { opacity:0, y:16 }, { opacity:1, y:0, duration:.45, ease:'power2.out' });
          } else {
            gsap.to(item, {
              opacity:0, y:16, duration:.3, ease:'power2.in',
              onComplete(){ item.classList.add('is-hidden'); }
            });
          }
        } else {
          item.classList.toggle('is-hidden', !match);
        }
      });

      if(window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
})();
