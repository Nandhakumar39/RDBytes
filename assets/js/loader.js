/* ========================================================================
   LOADER — preloader progress + page-reveal handoff
   ======================================================================== */
(function(){
  const { $ } = RD.utils;
  const preloader = $('#preloader');
  const countEl = $('#preloaderCount');
  if(!preloader) return;

  let progress = 0;
  const target = { v: 0 };

  function tick(){
    // fake but pleasant progress curve, finishes when window 'load' fires
    target.v = Math.min(target.v + Math.random() * 12, 92);
    progress += (target.v - progress) * 0.2;
    if(countEl) countEl.textContent = Math.round(progress);
    if(progress < 92) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function finish(){
    if(countEl) countEl.textContent = 100;
    const bars = RD.utils.$all('.preloader__bars span');

    if(window.gsap){
      gsap.timeline({
        defaults:{ ease:'power3.inOut' },
        onComplete(){
          preloader.classList.add('is-done');
          preloader.style.display = 'none';
          document.documentElement.classList.add('is-loaded');
          RD.events && RD.events.emit && RD.events.emit('app:loaded');
          window.dispatchEvent(new CustomEvent('rd:loaded'));
        }
      })
      .to(bars, { scaleY: 1.4, duration:.25, stagger:.03 })
      .to('.preloader__inner', { y:-20, opacity:0, duration:.5 }, '+=.1')
      .to(preloader, { yPercent:-100, duration:.7 }, '-=.2');
    } else {
      preloader.classList.add('is-done');
      preloader.style.display = 'none';
      window.dispatchEvent(new CustomEvent('rd:loaded'));
    }
  }

  if(document.readyState === 'complete'){
    setTimeout(finish, 400);
  } else {
    window.addEventListener('load', () => setTimeout(finish, 400));
  }

  // safety net — never trap the user behind the loader
  setTimeout(finish, 4000);
})();
