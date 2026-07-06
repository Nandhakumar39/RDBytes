/* ========================================================================
   CURSOR — custom cursor, link-hover expand, magnetic buttons
   ======================================================================== */
(function(){
  const { $, $all, isCoarsePointer } = RD.utils;
  if(isCoarsePointer()) return; // touch devices keep native cursor

  const cursor = $('#cursor');
  if(!cursor) return;
  document.documentElement.classList.add('has-custom-cursor');

  const dot = $('.cursor__dot', cursor);
  const ring = $('.cursor__ring', cursor);

  let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
  let ringX = mouseX, ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if(window.gsap){
      gsap.set(dot, { x:mouseX, y:mouseY });
    } else {
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    }
  });

  // smooth trailing ring
  function raf(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    if(window.gsap){
      gsap.set(ring, { x:ringX, y:ringY });
    } else {
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
    }
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // hover states on interactive elements
  $all('[data-cursor="link"], a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-link'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-link'));
  });

  document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('is-hidden'));

  // ---- Magnetic buttons ----
  $all('.btn--magnetic').forEach((btn) => {
    const strength = 0.35;
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const relX = e.clientX - (r.left + r.width/2);
      const relY = e.clientY - (r.top + r.height/2);
      if(window.gsap){
        gsap.to(btn, { x:relX*strength, y:relY*strength, duration:.4, ease:'power3.out' });
      }
    });
    btn.addEventListener('mouseleave', () => {
      if(window.gsap) gsap.to(btn, { x:0, y:0, duration:.5, ease:'elastic.out(1,0.4)' });
    });
  });

  // ---- 3D tilt on service cards ----
  $all('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      if(window.gsap){
        gsap.to(card, { rotateY: px*6, rotateX: -py*6, duration:.4, ease:'power2.out', transformPerspective:600 });
      }
    });
    card.addEventListener('mouseleave', () => {
      if(window.gsap) gsap.to(card, { rotateX:0, rotateY:0, duration:.6, ease:'power3.out' });
    });
  });
})();
