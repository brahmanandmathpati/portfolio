/* Extra motion + contact-detail helpers. Independent of app.js.
   Delete this file and its <script> tag to remove everything here.
   Reduced-motion visitors only get the static bits (first phrase, copy buttons). */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const narrow = () => matchMedia('(max-width: 900px)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- rotating phrase under the role ---------- */
  const cyc = $('#cycle');
  const PHRASES = ['Data Analyst', 'Data Scientist', 'AI Engineer'];
  if (cyc && !reduced) {
    let wi = 0, ci = 0, del = false;
    (function tick() {
      const w = PHRASES[wi];
      ci += del ? -1 : 1;
      cyc.textContent = w.slice(0, ci);
      let d = del ? 35 : 75;
      if (!del && ci === w.length) { del = true; d = 1500; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % PHRASES.length; d = 350; }
      setTimeout(tick, d);
    })();
  }

  /* ---------- copy-to-clipboard + toast ---------- */
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let toastTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 1900);
  };
  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    const text = b.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    say(`COPIED  ✓  ${text}`);
  }));

  if (reduced) return;

  /* ---------- one-shot triggers: card lines draw, photo scan ---------- */
  const once = (els, delay, cls) => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add(cls), delay);
    }), { threshold: 0.2 });
    els.forEach((el) => io.observe(el));
  };
  once($$('.card'), 500, 'drawn');
  once($$('.portrait'), 1100, 'scan');

  /* ---------- pointer effects (mouse only) ---------- */
  const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
  let tmx = 0, tmy = 0;
  let ring = null;
  const magnets = [];

  if (fine) {
    ring = document.createElement('div');
    ring.id = 'ring';
    document.body.appendChild(ring);
    addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      tmx = (e.clientX / innerWidth - 0.5) * 2;
      tmy = (e.clientY / innerHeight - 0.5) * 2;
      ring.classList.add('vis');
    });
    document.addEventListener('mouseleave', () => ring.classList.remove('vis'));
    document.addEventListener('mouseover', (e) => {
      ring.classList.toggle('big', !!e.target.closest('a, button, .card, .svc li'));
    });

    // magnetic buttons (eased in the loop so it works alongside the build fade)
    $$('.btn, .dock .cta').forEach((el) => {
      const m = { el, x: 0, y: 0, tx: 0, ty: 0 };
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        m.tx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        m.ty = (e.clientY - (r.top + r.height / 2)) * 0.35;
      });
      el.addEventListener('mouseleave', () => { m.tx = 0; m.ty = 0; });
      magnets.push(m);
    });

    // card spotlight follows the cursor
    $$('.card').forEach((c) => c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--gx', `${e.clientX - r.left}px`);
      c.style.setProperty('--gy', `${e.clientY - r.top}px`);
    }));

    // nav links scramble their letters on hover
    const GL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
    $$('.pill.top .l').forEach((a) => {
      const txt = a.textContent;
      a.addEventListener('mouseenter', () => {
        clearInterval(a._s);
        let f = 0;
        a._s = setInterval(() => {
          f += 1;
          a.textContent = [...txt].map((c, i) => (i < f / 2 ? c : GL[(Math.random() * GL.length) | 0])).join('');
          if (f >= txt.length * 2) { clearInterval(a._s); a.textContent = txt; }
        }, 28);
      });
    });
  }

  /* ---------- click sparks ---------- */
  const COLORS = ['#f2431e', '#ffc23c', '#4aa8ff', '#3ddc84', '#a78bfa'];
  addEventListener('click', (e) => {
    for (let i = 0; i < 10; i++) {
      const s = document.createElement('i');
      s.className = 'spark';
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.background = COLORS[i % COLORS.length];
      document.body.appendChild(s);
      const ang = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 55;
      s.animate(
        [{ transform: 'translate(0,0) scale(1)', opacity: 1 },
         { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(0)`, opacity: 0 }],
        { duration: 550 + Math.random() * 250, easing: 'cubic-bezier(.2,.7,.2,1)' },
      ).onfinish = () => s.remove();
    }
  });

  /* ---------- main loop: progress, parallax, strip, marquee boost, ring, magnets ---------- */
  const rail = $('.rail');
  const giant = $('.giant');
  const portrait = $('.portrait');
  const stats = $('.stats');
  const strip = $('.outline-strip div');
  const mqRow = $('.mq-row');
  let stripHalf = 0;
  const measure = () => { stripHalf = strip ? strip.scrollWidth / 2 : 0; };
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);

  let mx = 0, my = 0, rx = pointer.x, ry = pointer.y, lastY = scrollY, vel = 0;
  (function loop() {
    const y = scrollY;
    mx += (tmx - mx) * 0.06;
    my += (tmy - my) * 0.06;

    if (!narrow() && y < innerHeight * 1.3) {
      if (giant) giant.style.translate = `${-mx * 18}px ${y * 0.28 - my * 10}px`;
      if (portrait) portrait.style.translate = `${mx * 12}px ${y * 0.1 + my * 7}px`;
      if (stats) stats.style.translate = `${-mx * 8}px ${y * -0.06}px`;
    }

    const max = document.documentElement.scrollHeight - innerHeight;
    if (rail) rail.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 1);

    vel += ((y - lastY) - vel) * 0.12;
    lastY = y;
    if (mqRow && mqRow.getAnimations) {
      const a = mqRow.getAnimations()[0];
      if (a) a.playbackRate = 1 + Math.min(8, Math.abs(vel) * 0.4);
    }
    if (strip && stripHalf) strip.style.translate = `${-((y * 0.45) % stripHalf)}px 0`;

    if (ring) {
      rx += (pointer.x - rx) * 0.2;
      ry += (pointer.y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    }
    magnets.forEach((m) => {
      m.x += (m.tx - m.x) * 0.2;
      m.y += (m.ty - m.y) * 0.2;
      m.el.style.translate = Math.abs(m.x) + Math.abs(m.y) < 0.05 ? '' : `${m.x}px ${m.y}px`;
    });
    requestAnimationFrame(loop);
  })();
})();
