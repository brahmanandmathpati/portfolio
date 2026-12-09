/* BrahmaBuilds — agent build sequence
   Cursors fly to an element, a blue frame draws around it, then the element
   builds: [data-type] text types, everything else fades in from a blur.
   Edit AGENTS to change cursor names and colours.
   The dock toggle and prefers-reduced-motion skip the cursors and the typing.
*/
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = () => matchMedia('(max-width: 900px)').matches;

  const AGENTS = [
    ['Layout', '#ffc23c'],
    ['Typeset', '#4aa8ff'],
    ['Palette', '#ff7ad9'],
    ['Copy', '#3ddc84'],
    ['Motion', '#ff8a3d'],
    ['Assets', '#22d3ee'],
    ['React', '#c084fc'],
    ['Tailwind', '#e7e5e4'],
    ['Review', '#f5d90a'],
    ['Perf', '#34d399'],
    ['A11y', '#a78bfa'],
    ['Deploy', '#60a5fa'],
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const selLayer = $('#sel-layer');
  const agentLayer = $('#agent-layer');
  const boot = $('#boot');
  const toggle = $('#toggle');
  const toggleTxt = $('#toggleTxt');
  const liveN = $('#liveN');
  const pile = $('#pile');

  let agentsOn = !reduced;
  let lastStart = 0;
  let active = 0;
  let cluster = false;
  let looping = false;

  const year = $('#yr');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- typing + hidden states ---------- */
  function prepType(el) {
    if (el._chars) return;
    if (!el.getAttribute('aria-label')) {
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    }
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.nodeValue.length ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const chars = [];
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        const word = document.createElement('span');
        word.className = 'w';
        word.setAttribute('aria-hidden', 'true');
        for (const ch of part) {
          const span = document.createElement('span');
          span.className = 'ch';
          span.textContent = ch;
          word.appendChild(span);
          chars.push(span);
        }
        frag.appendChild(word);
      });
      node.parentNode.replaceChild(frag, node);
    });
    el._chars = chars;
  }

  /* Headings type. Sibling content fades. The frame target itself fades only when it has no typed child. */
  function prepTree(el) {
    if (el.hasAttribute('data-type')) prepType(el);
    el.querySelectorAll('[data-type]').forEach(prepType);
    const fadeKids = (node) => {
      [...node.children].forEach((child) => {
        if (child.hasAttribute('data-type')) return;
        if (child.querySelector('[data-type]')) fadeKids(child);
        else child.classList.add('hold');
      });
    };
    if (el.querySelector('[data-type]')) fadeKids(el);
    else if (!el.hasAttribute('data-type')) el.classList.add('hold');

    const locks = [];
    if (el.matches('a, button')) locks.push(el);
    el.querySelectorAll('a, button').forEach((n) => locks.push(n));
    locks.forEach((n) => n.setAttribute('tabindex', '-1'));
    el._locks = locks;
  }

  function unlock(el) {
    (el._locks || []).forEach((n) => n.removeAttribute('tabindex'));
  }

  function pad(el, n) {
    return String(n).padStart(+(el.dataset.pad || 2), '0');
  }

  function setFinal(el) {
    el.textContent = pad(el, +el.dataset.count);
  }

  function countUp(el) {
    const target = +el.dataset.count;
    const t0 = performance.now();
    const dur = 900;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pad(el, Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* Returns how long the typing runs, so the frame can hold until it finishes. */
  function typewrite(el, delay) {
    const chars = el._chars || [];
    if (!chars.length) return delay;
    const dur = Math.min(1300, 260 + chars.length * 34);
    const gap = dur / chars.length;
    chars.forEach((c, i) => {
      c.style.transitionDelay = `${delay + gap * i}ms`;
      c.classList.add('on');
    });
    return delay + dur;
  }

  function reveal(el, instant) {
    if (!el || el._done) return 0;
    el._done = true;
    unlock(el);

    const typed = [];
    if (el._chars) typed.push(el);
    el.querySelectorAll('[data-type]').forEach((n) => {
      if (n._chars) typed.push(n);
    });

    let typedFor = 0;
    if (instant) {
      typed.forEach((n) => n._chars.forEach((c) => {
        c.style.transition = 'none';
        c.classList.add('on');
      }));
      el.classList.add('now');
      el.querySelectorAll('.hold').forEach((n) => n.classList.add('now'));
    } else {
      typed.forEach((n) => {
        typedFor = typewrite(n, typedFor) + 60;
      });
    }

    if (el.classList.contains('hold')) el.classList.add('go');
    el.querySelectorAll('.hold').forEach((n) => n.classList.add('go'));

    const counts = el.hasAttribute('data-count') ? [el] : [];
    el.querySelectorAll('[data-count]').forEach((n) => counts.push(n));
    counts.forEach((n) => (instant ? setFinal(n) : countUp(n)));

    const faded = el.classList.contains('hold') || el.querySelector('.hold');
    return Math.max(typedFor, faded ? 700 : 0);
  }

  const items = $$('[data-build]');
  if (!reduced) {
    items.forEach(prepTree);
    $$('[data-count]').forEach((n) => { n.textContent = pad(n, 0); });
  }

  /* ---------- cursors ---------- */
  const arrow = (color) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.2 1.1l5.5 13.6 2.05-5.7 5.85-1.15z" fill="${color}" stroke="#0a0a0a" stroke-opacity=".55" stroke-width=".7"/></svg>`;

  const agents = AGENTS.map(([name, color]) => {
    const el = document.createElement('div');
    el.className = 'agent';
    el.innerHTML = `${arrow(color)}<div class="lab" style="background:${color}"><i></i>${name}</div>`;
    agentLayer.appendChild(el);
    return { el, name, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, next: 0, job: false };
  });

  function placeIdle(a, now) {
    const limit = narrow() ? 6 : 12;
    const idx = agents.indexOf(a);
    if (cluster && pile) {
      const r = pile.getBoundingClientRect();
      if (r.width > 8 && r.height > 8) {
        const ang = idx * 2.35 + (now % 1000) / 1000;
        const rad = 16 + (idx % 4) * 16;
        a.tx = r.left + r.width * 0.42 + Math.cos(ang) * rad;
        a.ty = r.top + Math.min(r.height * 0.55, 70) + Math.sin(ang) * rad * 0.55;
        a.next = now + 1400 + Math.random() * 2200;
        return;
      }
    }
    a.tx = 24 + Math.random() * Math.max(80, innerWidth - 140);
    a.ty = 64 + Math.random() * Math.max(80, innerHeight - 180);
    a.next = now + 1400 + Math.random() * 3200;
  }

  agents.forEach((a) => {
    a.x = 30 + Math.random() * Math.max(40, innerWidth - 160);
    a.y = 80 + Math.random() * Math.max(40, innerHeight - 200);
    a.tx = a.x;
    a.ty = a.y;
    a.next = performance.now() + Math.random() * 1200;
  });

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function frame(now) {
    const limit = narrow() ? 6 : 12;
    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      const hidden = i >= limit;
      a.el.classList.toggle('hide', hidden);
      if (hidden) {
        a.job = false;
        continue;
      }
      if (!a.job && now > a.next) placeIdle(a, now);
      const k = a.job ? 0.22 : 0.012;
      const d = a.job ? 0.64 : 0.9;
      a.vx = (a.vx + (a.tx - a.x) * k) * d;
      a.vy = (a.vy + (a.ty - a.y) * k) * d;
      a.x += a.vx;
      a.y += a.vy;
      const speed = Math.hypot(a.vx, a.vy);
      const blur = speed > 1.4 ? Math.min(3.2, (speed - 1.4) * 0.22) : 0;
      a.el.style.transform = `translate3d(${a.x}px,${a.y}px,0)`;
      a.el.style.filter = blur ? `blur(${blur.toFixed(2)}px)` : '';
    }
    if (liveN) liveN.textContent = String(limit);
    requestAnimationFrame(frame);
  }

  function startLoop() {
    if (looping) return;
    looping = true;
    requestAnimationFrame(frame);
  }

  /* ---------- build queue ---------- */
  const queue = [];

  function inView(el) {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  }

  function maxJobs() {
    return narrow() ? 2 : 4;
  }

  function enqueue(el) {
    if (el._queued || el._done) return;
    el._queued = true;
    queue.push(el);
    queue.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    pump();
  }

  function pump() {
    while (active < maxJobs() && queue.length) {
      const el = queue.shift();
      if (!el || el._done) continue;
      if (!agentsOn || !inView(el)) {
        reveal(el, true);
        continue;
      }
      active += 1;
      const now = performance.now();
      const startAt = Math.max(now, lastStart + 170);
      lastStart = startAt;
      setTimeout(() => runJob(el, () => {
        active -= 1;
        pump();
      }), startAt - now);
    }
  }

  function runJob(el, done) {
    if (!el || el._done || !agentsOn || !inView(el)) {
      reveal(el, true);
      done();
      return;
    }

    const box = document.createElement('div');
    box.className = 'sel';
    const tag = document.createElement('b');
    tag.className = 'tag';
    tag.textContent = el.dataset.build || 'Frame';
    const dim = document.createElement('b');
    dim.className = 'dim';
    ['tl', 'tr', 'bl', 'br'].forEach((name) => {
      const handle = document.createElement('i');
      handle.className = `h ${name}`;
      box.appendChild(handle);
    });
    box.prepend(dim);
    box.prepend(tag);
    selLayer.appendChild(box);

    const limit = narrow() ? 6 : 12;
    const free = agents.filter((a, i) => i < limit && !a.job);
    const a1 = free[Math.floor(Math.random() * free.length)];
    const rest = free.filter((a) => a !== a1);
    const a2 = rest[Math.floor(Math.random() * rest.length)];
    if (a1) a1.job = true;
    if (a2) a2.job = true;

    const GROW = 650;
    const HOLD = 450;
    const FADE = 300;
    const t0 = performance.now();
    let revealed = false;
    let anim = 700;
    let settled = false;
    const padPx = 7;

    const release = () => {
      [a1, a2].forEach((a) => {
        if (!a) return;
        a.job = false;
        a.next = performance.now() + 180;
      });
    };

    const settle = () => {
      if (settled) return;
      settled = true;
      if (!el._done) reveal(el, true);
      box.remove();
      release();
      done();
    };

    const tick = (now) => {
      if (!box.isConnected) {
        settle();
        return;
      }
      if (!agentsOn) {
        settle();
        return;
      }
      const t = now - t0;
      const r = el.getBoundingClientRect();
      const g = Math.min(1, t / GROW);
      const e = 1 - Math.pow(1 - g, 3);
      const x = r.left - padPx;
      const y = r.top - padPx;
      const w = Math.max(0, r.width + padPx * 2);
      const h = Math.max(0, r.height + padPx * 2);
      box.style.left = `${x}px`;
      box.style.top = `${y}px`;
      box.style.width = `${w * e}px`;
      box.style.height = `${h * e}px`;
      dim.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
      if (a1) {
        a1.tx = clamp(x - 4, 4, innerWidth - 120);
        a1.ty = clamp(y - 4, 4, innerHeight - 36);
      }
      if (a2) {
        a2.tx = clamp(x + w * e, 4, innerWidth - 120);
        a2.ty = clamp(y + h * e, 4, innerHeight - 36);
      }
      if (!revealed && t > GROW * 0.82) {
        revealed = true;
        anim = reveal(el, false);
      }
      if (t < GROW * 0.82 + anim + HOLD) {
        requestAnimationFrame(tick);
        return;
      }
      box.classList.add('out');
      setTimeout(settle, FADE);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- scroll ---------- */
  function watchNav() {
    const links = $$('.pill.top .l');
    const sections = ['top', 'work', 'about', 'journey', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const href = `#${entry.target.id}`;
        links.forEach((link) => {
          const on = link.getAttribute('href') === href;
          link.classList.toggle('on', on);
          if (on) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-42% 0px -48% 0px', threshold: 0 });
    sections.forEach((section) => spy.observe(section));
  }

  function watchBuilds() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        enqueue(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  }

  function watchCluster() {
    const contact = $('#contact');
    if (!contact) return;
    new IntersectionObserver((entries) => {
      const on = entries[0].isIntersecting;
      if (on === cluster) return;
      cluster = on;
      const now = performance.now();
      agents.forEach((a) => {
        if (!a.job) a.next = now;
      });
    }, { threshold: 0.35 }).observe(contact);
  }

  function showAgents() {
    agents.forEach((a, i) => {
      const limit = narrow() ? 6 : 12;
      if (i < limit) setTimeout(() => a.el.classList.add('in'), 90 * i);
    });
  }

  function setToggle(on) {
    agentsOn = on;
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    toggleTxt.textContent = on ? 'AGENTS ON' : 'AGENTS OFF';
    agentLayer.classList.toggle('off', !on);
    document.body.classList.toggle('agents-off', !on);
  }

  toggle.addEventListener('click', () => {
    const next = toggle.getAttribute('aria-pressed') !== 'true';
    setToggle(next);
    if (next) {
      showAgents();
      startLoop();
    }
    pump();
  });

  matchMedia('(max-width: 900px)').addEventListener('change', () => {
    const limit = narrow() ? 6 : 12;
    if (liveN) liveN.textContent = String(limit);
    if (!agentsOn) return;
    agents.forEach((a, i) => {
      if (i < limit) a.el.classList.add('in');
    });
  });

  function begin() {
    watchNav();
    watchCluster();
    if (reduced) {
      setToggle(false);
      return;
    }
    boot.classList.add('off');
    boot.addEventListener('transitionend', () => boot.remove(), { once: true });
    setTimeout(() => { if (boot.isConnected) boot.remove(); }, 800);
    watchBuilds();
    showAgents();
    startLoop();
  }

  if (reduced) begin();
  else {
    const bootN = $('#bootN');
    const bootTxt = $('#bootTxt');
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      const label = String(n).padStart(2, '0');
      if (bootN) bootN.textContent = label;
      if (bootTxt) bootTxt.textContent = `${label}/10`;
      if (n >= 10) {
        clearInterval(timer);
        setTimeout(begin, 360);
      }
    }, 160);
  }
})();
