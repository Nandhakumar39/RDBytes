/* ========================================================================
   COUNTERS — animated statistics, triggered on scroll into view
   ======================================================================== */
(function(){
  const { $all } = RD.utils;
  const counters = $all('.counter');
  if(!counters.length) return;

  function animateCounter(el){
    const target = parseFloat(el.dataset.count || '0');
    const obj = { v: 0 };
    const formatter = new Intl.NumberFormat('en-IN');

    if(window.gsap){
      gsap.to(obj, {
        v: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate(){ el.textContent = formatter.format(Math.floor(obj.v)); },
        onComplete(){ el.textContent = formatter.format(target); }
      });
    } else {
      el.textContent = formatter.format(target);
    }
  }

  if(window.ScrollTrigger){
    counters.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => animateCounter(el)
      });
    });
  } else if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold:0.4 });
    counters.forEach((el) => io.observe(el));
  } else {
    counters.forEach(animateCounter);
  }
})();
