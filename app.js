(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('is-open');
    }));
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('enquiry-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const required = [...form.querySelectorAll('[required]')];
      const firstInvalid = required.find(field => !field.value.trim() || (field.type === 'tel' && field.value.trim().length < 7));
      if (firstInvalid) {
        firstInvalid.focus();
        if (status) status.textContent = firstInvalid.type === 'tel' && firstInvalid.value.trim() ? 'Please enter a valid phone number.' : 'Please complete all three fields to prepare your enquiry.';
        return;
      }
      if (status) status.textContent = 'Thanks — this demo form does not send or store your details. Connect it to Unity Fit before launch.';
    });
  }
  const toast = document.getElementById('toast');
  document.querySelectorAll('[data-whatsapp], .contact-reveal').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      if (toast) {
        toast.textContent = 'Add Unity Fit’s verified phone and WhatsApp numbers before launch.';
        toast.classList.add('is-visible');
        window.clearTimeout(window.__unityFitToastTimer);
        window.__unityFitToastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3400);
      }
    });
  });
})();

// The three cinematic chapters are independent full-viewport sections; no artificial pinned runway.

// Gentle section reveals, skipped automatically for reduced-motion users.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.section-heading, .service-row, .proof-card, .packages-copy, .package-option, .visit-copy, .contact-form, .hybrid-copy');
  targets.forEach(item => item.classList.add('reveal-in'));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
  }), {threshold:.12});
  targets.forEach(item => observer.observe(item));
})();
