/* ── Envelope Intro ── */
(function () {
  const screen = document.getElementById('envelope-screen');
  const envelope = document.getElementById('envelope');
  const btn = document.getElementById('open-envelope-btn');
  if (!screen || !envelope || !btn) return;

  function openEnvelope() {
    // Step 1: open flap + reveal letter
    envelope.classList.add('opened');
    btn.style.opacity = '0';
    btn.style.pointerEvents = 'none';

    // Step 2: after letter is visible, fade out whole screen
    setTimeout(() => {
      screen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1600);
  }

  btn.addEventListener('click', openEnvelope);
  envelope.addEventListener('click', openEnvelope);

  // Prevent scroll while envelope is showing
  document.body.style.overflow = 'hidden';
})();

/* ── Gold Particles ── */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: -Math.random() * 0.6 - 0.2,
      alpha: Math.random() * 0.6 + 0.2,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < -5) { Object.assign(p, createParticle(), { y: canvas.height + 5 }); }
      if (p.x < -5 || p.x > canvas.width + 5) { Object.assign(p, createParticle()); }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

/* ── Countdown Timer ── */
(function () {
  const target = new Date('2026-07-26T00:00:00').getTime();
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs'),
  };

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      Object.values(els).forEach((el) => { if (el) el.textContent = '00'; });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (els.days)  els.days.textContent  = pad(d);
    if (els.hours) els.hours.textContent = pad(h);
    if (els.mins)  els.mins.textContent  = pad(m);
    if (els.secs)  els.secs.textContent  = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

/* ── Lightbox ── */
(function () {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lb-img');
  const lbClose  = document.getElementById('lb-close');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      lbImg.src = item.querySelector('img').src;
      lightbox.classList.add('active');
    });
  });

  function close() { lightbox.classList.remove('active'); }
  if (lbClose) lbClose.addEventListener('click', close);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
})();

/* ── Scroll Reveal ── */
(function () {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

/* ── RSVP Form → Google Forms ── */
(function () {
  const form    = document.getElementById('rsvp-form');
  const success = document.getElementById('rsvp-success');
  const errMsg  = document.getElementById('rsvp-error');
  if (!form) return;

  const FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSes8zXuusStJNt-khS1YQ-L-TjAJmXX0ftmS6e-m_W1k1L-kQ/formResponse';
  const FIELD_MAP = {
    name:      'entry.1315306010',
    contact:   'entry.2144715496',
    guests:    'entry.1332971023',
    attending: 'entry.2018953810',
    message:   'entry.1739998294',
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (errMsg) errMsg.textContent = '';

    const name      = form.querySelector('[name=name]').value.trim();
    const contact   = form.querySelector('[name=contact]').value.trim();
    const attending = form.querySelector('[name=attending]').value;

    if (!name || !contact || !attending) {
      if (errMsg) errMsg.textContent = 'Please fill in all required fields.';
      return;
    }

    const body = new FormData();
    body.append(FIELD_MAP.name,      name);
    body.append(FIELD_MAP.contact,   contact);
    body.append(FIELD_MAP.guests,    form.querySelector('[name=guests]').value.trim());
    body.append(FIELD_MAP.attending, attending);
    body.append(FIELD_MAP.message,   form.querySelector('[name=message]').value.trim());

    // Google Forms doesn't allow CORS — use no-cors to fire-and-forget
    fetch(FORM_ACTION, { method: 'POST', mode: 'no-cors', body })
      .catch(() => {});

    // Always show success (no-cors means we can't read the response)
    form.style.display = 'none';
    if (success) success.style.display = 'block';
  });
})();
