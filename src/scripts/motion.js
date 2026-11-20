// Vanilla motion + UI. No deps. ~3 KB.
const d = document, rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = d) => [...r.querySelectorAll(s)];

// M2 reveal + M4 map pack + M11 marker, fire once
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.matches('[data-mp]')) e.target.classList.add('go');
  io.unobserve(e.target);
}), { threshold: 0.2 });
$('[data-reveal],[data-mp],mark').forEach((el) => io.observe(el));

// M7 pause marquee off-screen
const mq = d.querySelector('[data-mq]');
if (mq) new IntersectionObserver(([e]) => mq.classList.toggle('paused', !e.isIntersecting)).observe(mq);

// M8 glow follow
if (matchMedia('(hover:hover)').matches) $('[data-glow]').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Magnetic pull (max 6px, desktop)
if (!rm && matchMedia('(hover:hover) and (pointer:fine)').matches) $('[data-magnetic]').forEach((b) => {
  b.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 12}px,${((e.clientY - r.top) / r.height - .5) * 12}px)`;
  });
  b.addEventListener('pointerleave', () => (b.style.transform = ''));
});

// M9 nav hide/show
const nav = d.getElementById('nav');
let ly = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (nav) nav.classList.toggle('hide', y > 400 && y > ly);
  ly = y;
}, { passive: true });

// Services dropdown: close on outside click / Esc
$('.dd details').forEach((dt) => {
  d.addEventListener('click', (e) => { if (!dt.contains(e.target)) dt.open = false; });
  dt.addEventListener('keydown', (e) => { if (e.key === 'Escape') { dt.open = false; dt.querySelector('summary').focus(); } });
  dt.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { dt.open = false; }));
});

// Mobile menu
const sheet = d.getElementById('sheet'), openB = d.getElementById('menu-open'), closeB = d.getElementById('menu-close');
const setMenu = (o) => {
  sheet.classList.toggle('open', o);
  d.body.classList.toggle('locked', o);
  openB.setAttribute('aria-expanded', o);
  (o ? closeB : openB).focus();
};
openB?.addEventListener('click', () => setMenu(true));
closeB?.addEventListener('click', () => setMenu(false));
d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet?.classList.contains('open')) setMenu(false); });
sheet?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Sticky mobile CTA after hero leaves view
const hero = d.querySelector('[data-hero]'), mcta = d.getElementById('mcta');
if (hero && mcta) new IntersectionObserver(([e]) => {
  mcta.classList.toggle('show', !e.isIntersecting);
  mcta.setAttribute('aria-hidden', e.isIntersecting);
}).observe(hero);

// M3 odometer (used when real numbers exist): <span data-odo="1234">
$('[data-odo]').forEach((el) => {
  const v = el.dataset.odo;
  el.setAttribute('aria-label', v);
  el.innerHTML = [...v].map((c, i) => /\d/.test(c)
    ? `<span class="odo" aria-hidden="true"><span class="strip" style="--d:${v.length - 1 - i};transform:translateY(0)">${'0123456789'.replace(/./g, (x) => `<b>${x}</b>`)}</span></span>` : `<span aria-hidden="true">${c}</span>`).join('');
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    $('.strip', el).forEach((s, i) => { s.style.transform = `translateY(${-0.9 * v.replace(/\D/g, '')[i]}em)`; });
    o.disconnect();
  }, { threshold: 0.2 }).observe(el);
});

// Forms (audit + contact): validate on blur, POST via fetch. Plain POST still works without JS.
const msg = { business: 'Enter your business name as it shows on Google.', city: 'Enter your city.', email: 'Enter a valid email.', name: 'Enter your name.', message: 'Tell us a little about your towing company.' };
$('[data-form]').forEach((f) => {
  const fields = $('input:not([type=hidden]),textarea', f);
  const check = (i) => {
    const v = i.value.trim(), err = d.getElementById(i.id + 'e');
    const r = !v ? (i.required ? msg[i.name] || 'This field is required.' : '') : i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? msg.email : '';
    i.setAttribute('aria-invalid', !!r);
    if (r && err) i.setAttribute('aria-describedby', err.id); else i.removeAttribute('aria-describedby');
    if (err) err.textContent = r;
    return !r;
  };
  fields.forEach((i) => i.addEventListener('blur', () => check(i)));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = fields.filter((i) => !check(i));
    if (bad.length) return bad[0].focus();
    const btn = f.querySelector('button[type=submit]'), label = btn.firstElementChild, txt = label.textContent, ok = f.querySelector('.ok');
    btn.disabled = true; label.textContent = f.dataset.busy || 'Sending…';
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { accept: 'application/json' } });
      if (!r.ok) throw 0;
      if (f.dataset.next) return location.assign(f.dataset.next);
      f.querySelector('.fields').hidden = true;
      ok.hidden = false; ok.textContent = f.dataset.ok; ok.tabIndex = -1; ok.focus();
    } catch {
      btn.disabled = false; label.textContent = txt;
      ok.hidden = false; ok.textContent = 'Something went wrong. Please try again or email hello@towinggrowth.com.';
      window.turnstile?.reset(f.querySelector('.cf-turnstile'));
    }
  });
});

// Turnstile: lazy-load on first form interaction
$('[data-form]').forEach((f) => f.addEventListener('focusin', () => {
  if (window.__ts) return;
  window.__ts = 1;
  const s = d.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'; s.async = true;
  d.head.appendChild(s);
}, { once: true }));
