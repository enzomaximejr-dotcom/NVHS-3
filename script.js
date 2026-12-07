/* ===== MAXIME · interactions + email delivery ===== */
const CONFIG = {
  email: 'enzomaximejr@gmail.com',   // where form messages are delivered (via FormSubmit, free)
  whatsapp: '250000000000'            // EDIT: number with country code, digits only (Rwanda = 250...)
};

(function () {
  const nav = document.getElementById('nav');
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const heroBg = document.querySelector('.hero-bg');

  // Sticky nav style + subtle hero parallax
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('solid', y > 50);
    if (y < window.innerHeight) heroBg.style.transform = 'translateY(' + y * 0.18 + 'px)';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    items.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.08 + 's'; io.observe(el); });
  } else items.forEach(el => el.classList.add('in'));

  // WhatsApp links
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('Hello, I would like to ask about admissions at Nu-Vision High School.');
  });

  // Forms: validate, send, and only report success if delivery really succeeded
  document.querySelectorAll('form[data-form]').forEach(form => {
    const status = form.querySelector('.status');
    const btn = form.querySelector('button[type=submit]');
    const say = (msg, cls) => { status.textContent = msg; status.className = 'status ' + (cls || ''); };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll('[required]').forEach(f => {
        const v = f.value.trim();
        const bad = !v || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v));
        f.classList.toggle('bad', bad);
        if (bad) ok = false;
      });
      if (!ok) return say('Please complete all fields with a valid email address.', 'err');
      if (form.querySelector('.hp').value) return; // spam trap

      const data = Object.fromEntries(new FormData(form));
      data._subject = 'MAXIME: ' + form.dataset.form;
      data._template = 'table';
      data._captcha = 'false';
      if (data.email) data._replyto = data.email;

      btn.disabled = true; say('Sending…');
      try {
        const res = await fetch('https://formsubmit.co/ajax/' + CONFIG.email, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (res.ok && (out.success === true || out.success === 'true')) {
          say('Thank you. Your message was sent and we will reply by email. This is an enquiry only and does not guarantee admission.', 'ok');
          form.reset();
        } else {
          throw new Error(out.message || 'Delivery failed');
        }
      } catch (err) {
        say('Your message was NOT sent. Please email ' + CONFIG.email + ' directly or try again later.', 'err');
      } finally { btn.disabled = false; }
    });
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
