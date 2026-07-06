/* ========================================================================
   NAVBAR — sticky state, mobile drawer
   ======================================================================== */
(function(){
  const { $ } = RD.utils;
  const navbar = $('#navbar');
  const burger = $('#burgerBtn');
  const drawer = $('#drawer');
  const drawerClose = $('#drawerClose');
  const drawerOverlay = $('#drawerOverlay');

  function onScroll(){
    if(!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  function openDrawer(){
    drawer.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if(RD.lenis) RD.lenis.stop();
  }
  function closeDrawer(){
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if(RD.lenis) RD.lenis.start();
  }

  if(burger){
    burger.addEventListener('click', () => {
      drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
    });
  }
  if(drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if(drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  RD.utils.$all('.drawer__links a').forEach((a) => a.addEventListener('click', closeDrawer));
})();
