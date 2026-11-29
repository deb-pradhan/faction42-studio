/* ==========================================================
   FACTION 42 — Scene library
   Hand-built cinematic frames (SVG + CSS), rendered into any
   element with data-scene="desert|rain|product|blinds|theater".
   Swap for real footage later: replace the div with <video>.
   ========================================================== */
(function () {
  let uid = 0;

  const hud = (label) => {
    if (label === 'none') return '';
    return `
    <div class="frame-hud">
      <div class="corners"></div>
      <div class="tl"><i class="rec-dot"></i><span class="mono">REC</span></div>
      <div class="tr"><span class="mono">${label || '4K · 24FPS'}</span></div>
      <div class="br"><span class="mono tc-live">00:00:00:00</span></div>
    </div>`;
  };

  const scenes = {
    desert() {
      return `
      <div class="scene sc-desert">
        <div class="sun"></div>
        <svg class="dunes" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d="M0 60 L0 34 Q50 14 110 30 T230 26 Q300 10 400 32 L400 60Z" fill="#2a1208"/>
          <path d="M0 60 L0 46 Q90 30 190 44 T400 42 L400 60Z" fill="#170904"/>
        </svg>
        <div class="haze"></div>
        <svg class="road" viewBox="0 0 400 150" preserveAspectRatio="none">
          <defs><linearGradient id="rg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b2a0d"/><stop offset=".35" stop-color="#1a0b05"/><stop offset="1" stop-color="#080403"/></linearGradient></defs>
          <polygon points="196,0 204,0 420,150 -20,150" fill="url(#rg${uid++})"/>
          <line x1="196" y1="0" x2="-20" y2="150" stroke="rgba(255,170,100,.35)" stroke-width="1"/>
          <line x1="204" y1="0" x2="420" y2="150" stroke="rgba(255,170,100,.35)" stroke-width="1"/>
          <line class="dash" x1="200" y1="0" x2="200" y2="150" stroke="#ffcf99" stroke-width="2.4"/>
        </svg>
        <svg class="rider" viewBox="0 0 40 46">
          <circle cx="20" cy="7" r="4.5" fill="#0a0402"/>
          <path d="M13 14 Q20 10 27 14 L28 28 L12 28Z" fill="#0a0402"/>
          <path d="M8 22 L32 22" stroke="#0a0402" stroke-width="2.2"/>
          <rect x="17.5" y="26" width="5" height="18" rx="2.5" fill="#0a0402"/>
          <rect x="17" y="29" width="6" height="2.4" rx="1" fill="#ff4b1f"/>
        </svg>
        <div class="flare"></div>
      </div>`;
    },

    rain() {
      const bok = [
        [12, 18, 46, 'rgba(255,140,60,.55)'], [62, 8, 30, 'rgba(255,190,120,.45)'], [80, 42, 54, 'rgba(255,95,31,.5)'],
        [30, 34, 22, 'rgba(255,210,160,.4)'], [48, 20, 38, 'rgba(255,120,40,.35)'], [6, 52, 30, 'rgba(255,150,70,.35)'],
        [90, 14, 24, 'rgba(255,220,180,.4)'], [70, 60, 20, 'rgba(255,140,60,.4)']
      ].map(([x, y, s, c], i) =>
        `<span class="bokeh" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:${c};animation-delay:-${i * 0.9}s"></span>`
      ).join('');
      return `
      <div class="scene sc-rain">
        ${bok}
        <div class="neon">4<br>2</div>
        <div class="street-glow"></div>
        <div class="reflect"></div>
        <svg class="figure" viewBox="0 0 60 200" preserveAspectRatio="xMidYMax meet">
          <ellipse cx="30" cy="18" rx="9" ry="11" fill="#050404"/>
          <path d="M26 27 L34 27 L35 34 L25 34Z" fill="#050404"/>
          <path d="M18 34 Q30 29 42 34 L47 118 Q50 148 45 160 L15 160 Q10 148 13 118Z" fill="#070505"/>
          <path d="M42 34 L47 118 Q50 148 45 160" fill="none" stroke="#ff7a35" stroke-width="1.4" opacity=".8"/>
          <path d="M39 12 Q40 20 38 26" fill="none" stroke="#ff9a5a" stroke-width="1.2" opacity=".7"/>
          <rect x="21" y="158" width="6" height="38" fill="#050404"/>
          <rect x="33" y="158" width="6" height="38" fill="#050404"/>
        </svg>
        <div class="rain"></div>
      </div>`;
    },

    product() {
      const id = uid++;
      const motes = Array.from({ length: 14 }, (_, i) =>
        `<span class="mote" style="left:${20 + Math.random() * 60}%;top:${50 + Math.random() * 45}%;animation-duration:${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 8}s;opacity:${0.4 + Math.random() * .6}"></span>`
      ).join('');
      return `
      <div class="scene sc-product">
        <div class="cone"></div>
        <div class="floor"></div>
        <div class="shadow"></div>
        <svg class="bottle" viewBox="0 0 100 200">
          <defs>
            <linearGradient id="gl${id}" x1="0" x2="1">
              <stop offset="0" stop-color="#2a0f04"/><stop offset=".28" stop-color="#b54813"/>
              <stop offset=".46" stop-color="#ffb067"/><stop offset=".6" stop-color="#c8561a"/><stop offset="1" stop-color="#1f0a03"/>
            </linearGradient>
            <linearGradient id="cp${id}" x1="0" x2="1"><stop offset="0" stop-color="#050404"/><stop offset=".45" stop-color="#3a2a20"/><stop offset="1" stop-color="#050404"/></linearGradient>
            <linearGradient id="sw${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
            <clipPath id="cl${id}"><rect x="14" y="46" width="72" height="146" rx="16"/></clipPath>
          </defs>
          <rect x="36" y="6" width="28" height="32" rx="4" fill="url(#cp${id})"/>
          <rect x="43" y="36" width="14" height="12" fill="#3a1c0a"/>
          <rect x="14" y="46" width="72" height="146" rx="16" fill="url(#gl${id})"/>
          <rect x="14" y="80" width="72" height="112" rx="0" fill="rgba(80,20,0,.25)" clip-path="url(#cl${id})"/>
          <rect x="23" y="56" width="5" height="122" rx="2.5" fill="#fff" opacity=".35"/>
          <g clip-path="url(#cl${id})"><rect class="sweep" x="0" y="40" width="40" height="160" fill="url(#sw${id})"/></g>
          <text x="50" y="132" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="22" fill="rgba(255,235,210,.55)" style="font-variation-settings:'wdth' 62">№42</text>
        </svg>
        ${motes}
      </div>`;
    },

    blinds() {
      return `
      <div class="scene sc-blinds">
        <div class="light"></div>
        <svg class="person" viewBox="0 0 200 230" preserveAspectRatio="xMidYMax meet">
          <path d="M66 62 Q64 18 102 16 Q140 16 138 64 Q140 86 130 104 Q120 120 100 122 Q80 120 70 104 Q62 88 66 62Z" fill="#0b0705"/>
          <path d="M60 58 Q58 10 104 8 Q150 12 146 60 Q138 34 104 30 Q74 30 60 58Z" fill="#070403"/>
          <rect x="88" y="116" width="24" height="24" fill="#0b0705"/>
          <path d="M18 230 Q26 150 100 136 Q174 150 182 230Z" fill="#0d0806"/>
          <path d="M66 62 Q62 88 70 104" fill="none" stroke="#ffb27a" stroke-width="1.6" opacity=".75"/>
          <path d="M18 230 Q26 150 92 137" fill="none" stroke="#ff9a5a" stroke-width="1.6" opacity=".55"/>
        </svg>
        <div class="dustline"></div>
      </div>`;
    },

    theater() {
      let seats = '';
      const rows = [[60, 14, 9], [86, 18, 8], [116, 24, 7], [150, 30, 6]];
      rows.forEach(([y, h, n], r) => {
        const w = 400 / n;
        for (let i = 0; i < n + 1; i++) {
          const x = i * w - (r % 2 ? w / 2 : 0);
          seats += `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="${h + 40}" rx="${h / 2}" fill="#060303"/>`;
          seats += `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="4" rx="2" fill="rgba(180,40,20,.45)"/>`;
        }
      });
      const motes = Array.from({ length: 18 }, () =>
        `<span class="mote" style="left:${30 + Math.random() * 40}%;top:${40 + Math.random() * 55}%;animation-duration:${6 + Math.random() * 6}s;animation-delay:-${Math.random() * 10}s;opacity:${0.3 + Math.random() * .6}"></span>`
      ).join('');
      return `
      <div class="scene sc-theater">
        <div class="screen"></div>
        <div class="beam"></div>
        ${motes}
        <svg class="seats" viewBox="0 0 400 160" preserveAspectRatio="none">${seats}</svg>
        <svg class="kid" viewBox="0 0 20 50" preserveAspectRatio="xMidYMax meet">
          <path d="M10 2 Q15 2 15 8 L15 11 Q10 13 5 11 L5 8 Q5 2 10 2Z" fill="#f2a72b"/>
          <ellipse cx="10" cy="9" rx="3" ry="3.4" fill="#120a06"/>
          <path d="M4 12 L16 12 L19 36 L1 36Z" fill="#f2a72b"/>
          <path d="M16 12 L19 36" stroke="#ffe2a8" stroke-width=".8"/>
          <rect x="6" y="36" width="3" height="12" fill="#0a0605"/><rect x="11" y="36" width="3" height="12" fill="#0a0605"/>
        </svg>
      </div>`;
    }
  };

  /* Ember — Brand World mascot. pose: 0 front, 1 three-quarter, 2 turn */
  const mascot = (pose = 0) => {
    const id = uid++;
    const ex = pose === 1 ? 10 : pose === 2 ? 22 : 0;
    const eyes = pose === 2
      ? `<g class="eye"><ellipse cx="${128}" cy="96" rx="11" ry="14" fill="#fff"/><circle cx="${133}" cy="98" r="6" fill="#0b0a09"/></g>`
      : `<g class="eye"><ellipse cx="${78 + ex}" cy="96" rx="13" ry="16" fill="url(#ey${id})"/><circle cx="${81 + ex}" cy="99" r="7" fill="#0b0a09"/><circle cx="${84 + ex}" cy="95" r="2.4" fill="#fff"/></g>
         <g class="eye"><ellipse cx="${122 + ex}" cy="96" rx="13" ry="16" fill="url(#ey${id})"/><circle cx="${125 + ex}" cy="99" r="7" fill="#0b0a09"/><circle cx="${128 + ex}" cy="95" r="2.4" fill="#fff"/></g>`;
    return `
    <svg viewBox="0 0 200 220" width="100%">
      <defs>
        <radialGradient id="mb${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffc49a"/><stop offset=".45" stop-color="#ff6a2b"/><stop offset=".85" stop-color="#c8380a"/><stop offset="1" stop-color="#8f2405"/></radialGradient>
        <radialGradient id="ey${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e4dc"/></radialGradient>
        <filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        <filter id="bs${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <ellipse cx="70" cy="204" rx="20" ry="9" fill="#2a120a"/>
      <ellipse cx="130" cy="204" rx="20" ry="9" fill="#2a120a"/>
      <ellipse cx="22" cy="130" rx="13" ry="20" fill="#e2490e" transform="rotate(-24 22 130)"/>
      <ellipse cx="178" cy="130" rx="13" ry="20" fill="#e2490e" transform="rotate(24 178 130)"/>
      <path d="M100 30 C160 30 186 80 184 128 C182 178 146 202 100 202 C54 202 18 178 16 128 C14 80 40 30 100 30Z" fill="url(#mb${id})"/>
      <path d="M40 160 C60 196 140 196 160 160 C150 200 50 200 40 160Z" fill="#6e1c03" opacity=".45" filter="url(#bs${id})"/>
      <path d="M168 84 C186 110 186 150 166 178" fill="none" stroke="#ffd2b0" stroke-width="4" stroke-linecap="round" opacity=".55" filter="url(#bs${id})"/>
      <ellipse cx="66" cy="66" rx="30" ry="18" fill="#fff" opacity=".35" filter="url(#bl${id})" transform="rotate(-24 66 66)"/>
      <ellipse cx="60" cy="58" rx="9" ry="5" fill="#fff" opacity=".7" filter="url(#bs${id})" transform="rotate(-24 60 58)"/>
      <ellipse cx="${100 + ex * .6}" cy="150" rx="46" ry="36" fill="#ffd9bf" opacity=".9"/>
      <text x="${100 + ex * .6}" y="164" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="36" fill="#ff5f1f" style="font-variation-settings:'wdth' 62">42</text>
      <path d="M58 34 Q100 4 142 34 Q128 22 100 22 Q72 22 58 34Z" fill="#0b0a09"/>
      <ellipse cx="100" cy="32" rx="46" ry="12" fill="#0b0a09"/>
      <circle cx="${120 - ex}" cy="14" r="6" fill="#0b0a09"/>
      ${eyes}
      <path d="M${88 + ex} 120 Q${100 + ex} 130 ${112 + ex} 120" fill="none" stroke="#0b0a09" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="${62 + ex}" cy="118" rx="9" ry="5" fill="#ff8a5c" opacity=".7"/>
      <ellipse cx="${138 + ex}" cy="118" rx="9" ry="5" fill="#ff8a5c" opacity=".7"/>
    </svg>`;
  };

  function render(root = document) {
    root.querySelectorAll('[data-scene]').forEach((el) => {
      if (el.dataset.rendered) return;
      const type = el.dataset.scene;
      if (!scenes[type]) return;
      el.style.position = el.style.position || 'absolute';
      el.style.inset = '0';
      // Optional video prop over the drawn scene (scene stays as fallback/poster underlay)
      const v = el.dataset.video;
      const video = v ? `<video class="vid" aria-hidden="true" preload="none" data-src="${v}.mp4" data-poster="${v}.jpg" muted loop playsinline></video>` : '';
      el.innerHTML = scenes[type]() + video + hud(el.dataset.hud);
      el.dataset.rendered = '1';
    });
    const M = window.F42Mascot;
    root.querySelectorAll('[data-mascot]').forEach((el) => { el.innerHTML = M ? M.svg(el.dataset.pose || 'action') : mascot(0); });
    root.querySelectorAll('[data-mascot-mini]').forEach((el) => {
      const pose = ['action', 'shoot', 'run'][+el.dataset.mascotMini] || 'action';
      el.style.display = 'block'; el.style.width = '100%';
      el.innerHTML = M ? M.svg(pose, { shadow: false, outline: 0 }) : mascot(+el.dataset.mascotMini);
    });
  }

  window.F42Scenes = { render };
  render();

  /* Live timecodes in every frame HUD */
  const tcs = [...document.querySelectorAll('.tc-live')].map((el) => ({ el, f: Math.floor(Math.random() * 2400) }));
  const pad = (n) => String(n).padStart(2, '0');
  const fmt = (f) => `${pad(Math.floor(f / 86400))}:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
  setInterval(() => { tcs.forEach((t) => { t.f += 1; t.el.textContent = fmt(t.f); }); }, 1000 / 24);
})();
