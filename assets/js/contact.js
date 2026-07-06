/* ========================================================================
   CONTACT — form validation + newsletter signup (front-end only, no backend)
   ======================================================================== */
(function(){
  const { $, isValidEmail, isValidPhone } = RD.utils;

  /* ---- Main contact form ---- */
  const form = $('#contactForm');
  if(form){
    const successMsg = $('#formSuccess');

    function setInvalid(fieldEl, invalid){
      fieldEl.classList.toggle('is-invalid', invalid);
    }

    function validateField(input){
      const field = input.closest('.form-field');
      if(!field) return true;
      let valid = true;

      if(input.hasAttribute('required') && !input.value.trim()) valid = false;
      if(valid && input.type === 'email') valid = isValidEmail(input.value);
      if(valid && input.type === 'tel') valid = isValidPhone(input.value);

      setInvalid(field, !valid);
      return valid;
    }

    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if(input.closest('.form-field').classList.contains('is-invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = Array.from(form.querySelectorAll('input, select, textarea'));
      const allValid = inputs.map(validateField).every(Boolean);

      if(!allValid){
        const firstInvalid = form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea');
        if(firstInvalid) firstInvalid.focus();
        return;
      }

      // No backend wired up in this static build — surface a clear success state.
      successMsg.classList.add('is-visible');
      form.reset();
      setTimeout(() => successMsg.classList.remove('is-visible'), 6000);
    });
  }

  /* ---- Footer newsletter ---- */
  const newsletter = $('#newsletterForm');
  if(newsletter){
    const msg = $('#newsletterMsg');
    const input = $('#newsletterEmail');

    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!isValidEmail(input.value)){
        input.focus();
        return;
      }
      msg.classList.add('is-visible');
      newsletter.reset();
      setTimeout(() => msg.classList.remove('is-visible'), 5000);
    });
  }
})();
