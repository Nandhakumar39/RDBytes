/* ========================================================================
   SCROLL — Lenis smooth scroll + GSAP ScrollTrigger driven reveals
   ======================================================================== */
(function(){
  const { $, $all, prefersReducedMotion } = RD.utils;
  const reduced = prefersReducedMotion();

  if(window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---- Lenis smooth scroll ---- */
  let lenis;
  if(window.Lenis && !reduced){
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true
    });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    if(window.ScrollTrigger){
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }
  RD.lenis = lenis;

  /* ---- Scroll progress bar ---- */
  const progressBar = $('#scrollProgress');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = h.scrollTop || window.scrollY;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    if(progressBar) progressBar.style.width = pct + '%';

    const backBtn = $('#backToTop');
    if(backBtn) backBtn.classList.toggle('is-visible', scrolled > 480);
  }
  window.addEventListener('scroll', updateProgress, { passive:true });
  if(lenis) lenis.on('scroll', updateProgress);
  updateProgress();

  /* ---- Back to top ---- */
  const backBtn = $('#backToTop');
  if(backBtn){
    backBtn.addEventListener('click', () => {
      if(lenis) lenis.scrollTo(0, { duration:1.4 });
      else window.scrollTo({ top:0, behavior:'smooth' });
    });
  }

  /* ---- Anchor links use Lenis ---- */
  $all('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if(id.length < 2) return;
      const target = $(id);
      if(!target) return;
      e.preventDefault();
      if(lenis) lenis.scrollTo(target, { duration:1.2, offset:-80 });
      else target.scrollIntoView({ behavior:'smooth' });
    });
  });

  /* ---- Generic reveal-up scroll triggers ---- */
  if(window.gsap && window.ScrollTrigger){
    $all('.reveal-up').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('is-inview'),
        once: true
      });
    });

    /* ---- Hero title split-text reveal ---- */
    if(window.SplitType){
      const heroLines = $all('.hero__title .split-line');
      const split = new SplitType(heroLines, { types:'words' });
      gsap.set(split.words, { yPercent:120, opacity:0 });
      gsap.to(split.words, {
        yPercent:0, opacity:1, duration:1, ease:'power4.out', stagger:0.045, delay:.3
      });
    }

    /* ---- Section title split reveal on scroll ---- */
    $all('[data-split]').forEach((el) => {
      if(!window.SplitType) return;
      const split = new SplitType(el, { types:'words' });
      gsap.set(split.words, { yPercent:110, opacity:0 });
      ScrollTrigger.create({
        trigger: el,
        start:'top 85%',
        once:true,
        onEnter(){
          gsap.to(split.words, { yPercent:0, opacity:1, duration:.9, ease:'power4.out', stagger:.03 });
        }
      });
    });

    /* ---- Service cards stagger ---- */
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      gsap.from(card, {
        y:40, opacity:0, duration:.7, ease:'power3.out',
        scrollTrigger:{ trigger: card, start:'top 92%' },
        delay: (i % 3) * 0.08
      });
    });

    /* ---- Portfolio items stagger ---- */
    gsap.utils.toArray('.portfolio-item').forEach((item, i) => {
      gsap.from(item, {
        y:50, opacity:0, duration:.7, ease:'power3.out',
        scrollTrigger:{ trigger: item, start:'top 92%' },
        delay: (i % 4) * 0.07
      });
    });

    /* ---- Process timeline fill ---- */
    const line = $('.process__line-fill');
    if(line){
      gsap.to(line, {
        width:'100%', ease:'none',
        scrollTrigger:{
          trigger:'.process__timeline', start:'top 70%', end:'bottom 70%', scrub:.6
        }
      });
    }

    /* ---- Parallax on hero gradient ---- */
    gsap.to('.hero__bg-gradient', {
      yPercent:20, ease:'none',
      scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:true }
    });
  } else {
    // no GSAP fallback: reveal everything immediately
    $all('.reveal-up').forEach((el) => el.classList.add('is-inview'));
  }

  /* ---- Hero waveform (raga equalizer signature) ---- */
  function buildHeroWave(){
    const svg = $('#heroWaveSvg');
    if(!svg) return;
    const bars = 60;
    const w = 1200, h = 120;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E8A33D"/>
          <stop offset="100%" stop-color="#2E9A93"/>
        </linearGradient>
      </defs>
    `;
    const gap = w / bars;
    for(let i=0;i<bars;i++){
      const barH = 14 + Math.abs(Math.sin(i*0.4)) * 70 + Math.random()*10;
      const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
      rect.setAttribute('x', i*gap + gap*0.25);
      rect.setAttribute('width', gap*0.5);
      rect.setAttribute('height', barH);
      rect.setAttribute('y', (h - barH)/2);
      rect.setAttribute('rx', gap*0.25);
      rect.setAttribute('fill', 'url(#waveGradient)');
      rect.style.opacity = 0.25 + (i / bars) * 0.5;
      svg.appendChild(rect);
      if(window.gsap && !reduced){
        gsap.to(rect, {
          scaleY: 1.4 + Math.random()*0.6,
          transformOrigin:'center',
          duration: 0.6 + Math.random()*0.8,
          repeat:-1, yoyo:true, ease:'sine.inOut', delay: i*0.02
        });
      }
    }
  }
  buildHeroWave();
})();
