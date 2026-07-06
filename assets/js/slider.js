/* ========================================================================
   SLIDER — testimonial Swiper carousel + FAQ accordion
   ======================================================================== */
(function(){
  const { $, $all } = RD.utils;

  /* ---- Testimonial Swiper ---- */
  if(window.Swiper && $('.testimonial-swiper')){
    new Swiper('.testimonial-swiper', {
      loop:true,
      grabCursor:true,
      autoHeight:true,
      autoplay:{ delay:5500, disableOnInteraction:false },
      speed:700,
      pagination:{ el:'.swiper-pagination', clickable:true },
      navigation:{ nextEl:'.testimonial-swiper__next', prevEl:'.testimonial-swiper__prev' }
    });
  }

  /* ---- FAQ accordion ---- */
  $all('.faq-item').forEach((item) => {
    const btn = $('.faq-item__q', item);
    const panel = $('.faq-item__a', item);
    if(!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // close siblings
      $all('.faq-item').forEach((other) => {
        if(other !== item){
          other.classList.remove('is-open');
          $('.faq-item__a', other).style.maxHeight = null;
        }
      });

      if(isOpen){
        item.classList.remove('is-open');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }

      if(window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 400);
    });
  });
})();
