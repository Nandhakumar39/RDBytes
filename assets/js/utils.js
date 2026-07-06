/* ========================================================================
   UTILS — shared helpers
   ======================================================================== */
const RD = (window.RD = window.RD || {});

RD.utils = {
  /** query one */
  $(sel, ctx = document){ return ctx.querySelector(sel); },
  /** query all -> array */
  $all(sel, ctx = document){ return Array.from(ctx.querySelectorAll(sel)); },

  /** clamp a number between min/max */
  clamp(v, min, max){ return Math.min(Math.max(v, min), max); },

  /** simple debounce */
  debounce(fn, wait = 150){
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  },

  /** does the viewport prefer reduced motion */
  prefersReducedMotion(){
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  /** is this a touch / coarse-pointer device (skip cursor & tilt fx) */
  isCoarsePointer(){
    return window.matchMedia('(hover: none), (pointer: coarse)').matches;
  },

  /** basic email pattern check */
  isValidEmail(value){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },

  /** basic phone pattern check — allows +, spaces, digits, 7-15 digits */
  isValidPhone(value){
    const digits = value.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }
};
