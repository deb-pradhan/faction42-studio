/* ==========================================================
   FACTION 42 — Interactions
   ========================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.F42 = { lenis };
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollTo = (target) => {
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2 || !document.querySelector(id)) return;
    e.preventDefault();
    closeMenu();
    scrollTo(id);
  }));

  /* ---------- Split helpers ---------- */
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('emoji-frame')) {
          walk(n);
        }
      });
    };
    walk(el);
  }

  function splitLines(el) {
    // Wrap each <br>-separated chunk in a mask line for a title-card reveal.
    const html = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = html.map((h) => `<span class="split-line"><span class="split-inner" style="display:inline-block">${h}</span></span>`).join('');
    return $$('.split-inner', el);
  }

  /* ---------- Preloader: film leader ---------- */
  const leader = $('#leader');
  function runLeader(done) {
    if (!hasGsap || reduce) { leader.remove(); document.body.classList.remove('is-loading'); done(); return; }
    // Brand motion: corners 0.9s, playhead scrub 1.7s (+0.2s) — then a clean wipe up.
    const tc = $('#leaderTc'), o = { f: 0 };
    const tl = gsap.timeline();
    tl.to('#leaderBar', { width: '100%', duration: 1.9, ease: 'power2.inOut' }, 0)
      .to(o, { f: 42 * 24, duration: 1.9, ease: 'power2.inOut', onUpdate: () => {
        const f = Math.round(o.f); tc.textContent = `00:00:${pad(Math.floor(f / 24))}:${pad(f % 24)}`; } }, 0)
      .to('.leader__inner', { y: -30, opacity: 0, duration: .5, ease: 'power2.in' }, 2.05)
      .to(leader, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.3)
      .call(() => { document.body.classList.remove('is-loading'); done(); }, null, 2.6)
      .call(() => leader.remove());
  }

  /* ---------- Hero intro ---------- */
  function heroIntro() {
    if (!hasGsap || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 })
      .from('#heroPill', { scaleX: 0, duration: 1, ease: 'expo.inOut' }, '-=1.0')
      .from('[data-hero-in]', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '-=0.9')
      .from('.reel', { y: 220, opacity: 0, rotate: 0, duration: 1.5, stagger: { each: 0.08, from: 'center' }, clearProps: 'opacity' }, '-=0.9')
      .from('.nav', { y: -30, opacity: 0, duration: 1 }, '-=1.4');
  }

  /* ---------- Scroll animations ---------- */
  function setupScroll() {
    if (!hasGsap) { $$('.w').forEach((w) => w.classList.add('on')); return; }
    gsap.registerPlugin(ScrollTrigger);

    // Title card reveals
    $$('[data-split]').forEach((el) => {
      const inner = splitLines(el);
      if (reduce) return;
      gsap.from(inner, {
        yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });

    if (!reduce) {
      $$('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });

      // Hero reels fan out on scroll
      const mm = gsap.matchMedia();
      mm.add('(min-width: 821px)', () => {
        const reels = $$('.reel');
        const spread = [-1, -0.5, 0, 0.5, 1];
        reels.forEach((r, i) => {
          gsap.to(r, {
            x: spread[i] * 60, y: (Math.abs(spread[i]) * -40) - 30, rotate: spread[i] * 6,
            ease: 'none',
            scrollTrigger: { trigger: '#reels', start: 'top 70%', end: 'bottom top', scrub: 1 }
          });
        });
        // Mission frames parallax
        gsap.to('.mission__frames .f1', { y: -60, rotate: -6, ease: 'none', scrollTrigger: { trigger: '.mission', start: 'top bottom', end: 'bottom top', scrub: 1 } });
        gsap.to('.mission__frames .f2', { y: 60, rotate: 7, ease: 'none', scrollTrigger: { trigger: '.mission', start: 'top bottom', end: 'bottom top', scrub: 1 } });

        // Stacked service cards: shrink as the next one arrives
        const cards = $$('.svc');
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, {
            scale: 0.9 + i * 0.015, filter: 'brightness(.75)', ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true }
          });
        });

        // Process steps drift
        $$('.step').forEach((s, i) => {
          gsap.from(s, { y: 160 + i * 40, rotate: i % 2 ? 4 : -4, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top bottom', end: 'top 30%', scrub: 1 } });
        });

        // Wordmark rise
        gsap.from('.wordmark', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: 1 } });
      });

      // Greenlight hero scale-in
      gsap.from('.gl-hero', { scale: 0.86, borderRadius: 80, ease: 'none', scrollTrigger: { trigger: '.gl-hero', start: 'top bottom', end: 'top 25%', scrub: 1 } });

      // Tickets
      gsap.from('.ticket', { y: 120, rotate: (i) => [-6, 0, 6][i], opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.tickets', start: 'top 80%' } });

      // Seats pop
      gsap.from('.seat', { scale: 0, rotate: -20, duration: 0.8, stagger: 0.12, ease: 'back.out(2)', scrollTrigger: { trigger: '.seats', start: 'top 85%' } });

      // Sprint bars
      gsap.from('.sprint__track i', { scaleX: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.sprint', start: 'top 75%' } });
      gsap.from('.hook .bar i, .variant .bar i', { scaleX: 0, transformOrigin: 'left', duration: 1.4, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.hooks', start: 'top 85%' } });
      gsap.from('.ui-row, .approve, .variant, .char-sheet > div', { x: -20, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '#steps', start: 'top 70%' } });
    }

    // Word-by-word pain reveal (scrubbed)
    const pain = $('#painText');
    splitWords(pain);
    const words = $$('.w', pain);
    const strikes = $$('.strike', pain);
    ScrollTrigger.create({
      trigger: pain, start: 'top 75%', end: 'bottom 45%', scrub: true,
      onUpdate: (self) => {
        const n = Math.round(self.progress * words.length);
        words.forEach((w, i) => w.classList.toggle('on', i < n));
        strikes.forEach((s) => s.classList.toggle('on', s.querySelector('.w:last-child')?.classList.contains('on')));
      }
    });
    if (reduce) words.forEach((w) => w.classList.add('on'));

    // Counters
    $$('[data-count]').forEach((el) => {
      const end = +el.dataset.count;
      const dec = +(el.dataset.dec || 0);
      const o = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = o.v.toFixed(dec); } })
      });
    });

    // Flywheel arc draw
    // Flywheel reel: playhead advances stage by stage while in view
    (() => {
      const arc = $('#fwArc'), C = 2 * Math.PI * 214;
      const frames = $$('.fw-frame'), labels = $$('.reel__label');
      let i = 0, timer = null;
      const set = (k) => {
        i = k;
        arc.style.strokeDasharray = (C * (k + 1) / 4) + ' ' + C;
        frames.forEach((f) => f.classList.toggle('is-on', +f.dataset.i === k));
        labels.forEach((l) => l.classList.toggle('is-on', +l.dataset.i === k));
      };
      const start = () => { if (timer) return; set(i); timer = setInterval(() => set((i + 1) % 4), 2600); };
      const stop = () => { clearInterval(timer); timer = null; };
      labels.forEach((l) => l.addEventListener('mouseenter', () => { stop(); set(+l.dataset.i); }));
      ScrollTrigger.create({ trigger: '#flywheel', start: 'top 85%', end: 'bottom 10%', onToggle: (st) => (st.isActive ? start() : stop()) });
    })();

    // Nav theme over dark sections
    const nav = $('#nav');
    $$('[data-theme="dark"]').forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec, start: 'top 60px', end: 'bottom 60px',
        onToggle: (self) => nav.classList.toggle('is-dark', self.isActive)
      });
    });

    // Timecode HUD tied to scroll — the page is a 2-minute film
    const tc = $('#tc'), tcScene = $('#tcScene');
    const RUNTIME = 120 * 24;
    const updateTC = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      const f = Math.round(p * RUNTIME);
      tc.textContent = `00:${pad(Math.floor(f / 1440))}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
      $('#slateTc').textContent = tc.textContent;
    };
    if (lenis) lenis.on('scroll', updateTC); else addEventListener('scroll', updateTC, { passive: true });
    $$('[data-scene-name]').forEach((sec) => {
      ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { if (s.isActive) tcScene.textContent = sec.dataset.sceneName.split(' — ')[0]; } });
    });

    addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------- Menu ---------- */
  const menu = $('#menu');
  function openMenu() {
    menu.classList.add('is-open');
    $('#menuOpen').setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
    if (hasGsap) {
      gsap.to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' });
      gsap.from('.menu__links li', { yPercent: 100, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.35 });
    } else menu.style.clipPath = 'none';
  }
  function closeMenu() {
    if (!menu.classList.contains('is-open')) return;
    $('#menuOpen').setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
    if (hasGsap) gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut', onComplete: () => menu.classList.remove('is-open') });
    else { menu.classList.remove('is-open'); menu.style.clipPath = ''; }
  }
  $('#menuOpen').addEventListener('click', openMenu);
  $('#menuClose').addEventListener('click', closeMenu);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Cursor ---------- */
  const cursor = $('#cursor');
  if (matchMedia('(hover: hover)').matches) {
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    const loop = () => {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => { cursor.querySelector('span').textContent = el.dataset.cursor.toUpperCase(); cursor.classList.add('is-big'); });
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-big'));
    });
    $$('a, button').forEach((el) => {
      if (el.closest('[data-cursor]')) return;
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hide'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hide'));
    });
  }

  /* Buttons: no magnetic pull (kept calm and on-brand; see CSS) */

  /* ---------- Reel tilt ---------- */
  if (matchMedia('(hover: hover)').matches) {
    $$('.reel').forEach((r) => {
      const inner = r.querySelector('.vid') || r.firstElementChild;
      r.addEventListener('mousemove', (e) => {
        const b = r.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        if (inner) inner.style.transform = `scale(1.08) translate(${x * -10}px, ${y * -10}px)`;
      });
      r.addEventListener('mouseleave', () => { if (inner) inner.style.transform = ''; });
      if (inner) inner.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
    });
  }

  /* ---------- Aspect-ratio demo ---------- */
  const arFrame = $('#arFrame');
  const arBtns = $$('#arDemo .ar-demo__tabs button');
  let arI = 0, arTimer;
  const setAR = (i) => { arI = i; arBtns.forEach((b, j) => b.classList.toggle('on', j === i)); arFrame.dataset.r = arBtns[i].dataset.r; };
  const arAuto = () => { clearInterval(arTimer); arTimer = setInterval(() => setAR((arI + 1) % arBtns.length), 2400); };
  arBtns.forEach((b, i) => b.addEventListener('click', () => { setAR(i); arAuto(); }));
  arAuto();

  /* ---------- Brand World switcher ---------- */
  const worldBgs = $$('#world .world__bg');
  const worldBtns = $$('#world .world__tabs button');
  let wI = 0, wTimer;
  const setW = (i) => {
    wI = i;
    worldBgs.forEach((b, j) => b.classList.toggle('off', j !== i));
    worldBtns.forEach((b, j) => b.classList.toggle('on', j === i));
    const bg = worldBgs[i] && worldBgs[i].querySelector('video');
    if (bg) { if (!bg.src && bg.dataset.src) { bg.poster = bg.dataset.poster || ''; bg.src = bg.dataset.src; } bg.currentTime = 0; bg.play().catch(() => {}); }
    if (hasGsap) gsap.fromTo(worldBgs[i], { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'expo.out' });
  };
  const wAuto = () => { clearInterval(wTimer); wTimer = setInterval(() => setW((wI + 1) % worldBgs.length), 2600); };
  worldBtns.forEach((b, i) => b.addEventListener('click', () => { setW(i); wAuto(); }));
  $('#world').addEventListener('click', (e) => { if (!e.target.closest('button')) { setW((wI + 1) % worldBgs.length); wAuto(); } });
  wAuto();

  /* ---------- Retainer calendar ---------- */
  const cal = $('#calGrid');
  const posts = { 1: 'REEL', 3: 'HOOK', 5: 'AD', 8: 'REEL', 10: 'AD', 12: 'REEL', 15: 'HOOK', 17: 'REEL', 19: 'AD', 22: 'REEL', 24: 'HOOK', 26: 'REEL' };
  for (let d = 1; d <= 28; d++) {
    const el = document.createElement('div');
    el.className = 'd' + (posts[d] ? ' post' : '') + (d === 8 ? ' hot' : '');
    el.textContent = pad(d);
    if (posts[d]) el.dataset.t = posts[d];
    cal.appendChild(el);
  }
  if (hasGsap && !reduce) gsap.from('#calGrid .d', { opacity: 0, scale: 0.6, duration: 0.5, stagger: 0.02, ease: 'back.out(2)', scrollTrigger: { trigger: '#calGrid', start: 'top 85%' } });

  /* ---------- FAQ ---------- */
  $$('#faq .qa').forEach((qa) => {
    qa.querySelector('button').addEventListener('click', () => {
      const open = !qa.classList.contains('open');
      $$('#faq .qa').forEach((q) => { q.classList.remove('open'); q.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (open) { qa.classList.add('open'); qa.querySelector('button').setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Clapperboard ---------- */
  const slate = $('#slate');
  let take = 1;
  const clap = () => {
    slate.classList.add('clap');
    setTimeout(() => {
      slate.classList.remove('clap');
      take = take >= 42 ? 1 : take + 1;
      $('#slateTake').textContent = pad(take);
    }, 260);
  };
  slate.addEventListener('click', clap);
  if (hasGsap) ScrollTrigger.create({ trigger: slate, start: 'top 70%', once: true, onEnter: () => setTimeout(clap, 400) });

  /* ---------- Numbered section labels, brand style: [001] ---------- */
  $$('[data-scene-name]').forEach((sec) => {
    const no = (sec.dataset.sceneName.match(/SC (\d+)/) || [])[1];
    const tag = sec.querySelector('.tag');
    if (no && tag && !tag.querySelector('.tag__no')) tag.insertAdjacentHTML('afterbegin', `<span class="tag__no">[0${no}]</span>`);
  });

  /* ---------- Marquees: duplicate content for a seamless loop ---------- */
  $$('.marquee__track').forEach((t) => {
    [...t.children].forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); t.appendChild(k); });
  });

  /* ---------- Lazy video loops: load + play only when on screen ---------- */
  const vids = $$('video.vid');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
        if (!v.src && v.dataset.src) { v.src = v.dataset.src; }
        if (!reduce) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
  }, { rootMargin: '600px 0px' });
  vids.forEach((v) => io.observe(v));

  /* ---------- Lightbox (YouTube, privacy-enhanced) ---------- */
  const lb = $('#lightbox'), lbFrame = $('#lbFrame');
  const openLB = (id, vertical) => {
    lbFrame.classList.toggle('vertical', !!vertical);
    lbFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Faction 42 film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
    $('#lbClose').focus();
  };
  const closeLB = () => {
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    setTimeout(() => { lbFrame.innerHTML = ''; }, 400);
    if (lenis) lenis.start();
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-yt]');
    if (!el) return;
    e.preventDefault();
    openLB(el.dataset.yt, el.matches('.reel, .short, .vshort'));
  });
  $$('[data-yt][tabindex]').forEach((el) => el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(el.dataset.yt, el.matches('.reel, .short, .vshort')); }
  }));
  $('#lbClose').addEventListener('click', closeLB);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });

  /* ---------- Go ---------- */
  setupScroll();
  runLeader(heroIntro);
})();
