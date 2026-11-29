/* ==========================================================
   KAAKA — Faction42's Brand World mascot.
   A director crow, drawn as a flat-vector character on a
   simple skeleton rig so the SAME character can hit any pose.
   F42Mascot.svg(poseName) -> SVG string
   ========================================================== */
(function () {
  const C = {
    ink: '#0d0d0f', ink2: '#26262b', beak: '#ffc83d', beak2: '#f39a1e', beakHi: '#ffe08a',
    red: '#D3141F', red2: '#a20d16', jersey: '#4d8bff', jersey2: '#2f6be0', shorts: '#D3141F', shorts2: '#a20d16',
    shoe: '#36d27f', shoe2: '#1fa95f', sole: '#f4f4f2', white: '#ffffff', paper: '#f4f4f2', eye: '#ffffff'
  };
  let uid = 0;
  const r = (deg) => `rotate(${deg})`;

  /* ---- parts (each in its own local space) ---- */
  // Limb segment: drawn pointing DOWN (+y) from the joint.
  const seg = (len, w, col = C.ink) =>
    `<path d="M0 0 L0 ${len}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;

  // Wing-hand: three feather fingers + thumb, pointing down.
  const hand = (open = 0.5) => `
    <g>
      <path d="M-6 -2 C-9 6 -7 13 -3 16 C-2 10 -1 6 0 4 C1 8 2 12 5 15 C8 10 8 4 6 -2 Z" fill="${C.ink}"/>
      <path d="M5 2 C10 ${4 + open * 4} 12 ${8 + open * 4} 10 ${12 + open * 4}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>`;

  // Sneaker: sits on the ankle, toe pointing +x.
  const shoe = () => `
    <g>
      <path d="M-9 -6 C-9 -13 4 -14 12 -8 C19 -4 22 1 20 5 L-9 5 Z" fill="${C.shoe}"/>
      <path d="M-2 -10 C2 -11 6 -10 9 -8" stroke="${C.shoe2}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M2 -7 l4 -1 M5 -5 l4 -1" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="-10" y="4" width="32" height="5" rx="2.5" fill="${C.sole}"/>
    </g>`;

  // Head: neck at 0,0. Facing +x.
  const head = (o = {}) => {
    const blink = o.blink ? 'kaaka-blink' : '';
    const brow = o.brow ?? -6; // brow tilt (determined)
    const mouthOpen = o.shout ? 1 : 0;
    return `
    <g>
      <!-- back feather tuft -->
      <path d="M-22 -40 L-38 -48 L-28 -36 L-40 -34 L-26 -28 L-36 -20 L-20 -22 Z" fill="${C.ink}"/>
      <!-- skull -->
      <path d="M-24 -26 C-28 -52 -6 -66 12 -60 C28 -55 32 -38 26 -22 C20 -8 2 -4 -10 -8 C-18 -11 -22 -18 -24 -26 Z" fill="${C.ink}"/>
      <path d="M-10 -58 C-2 -62 8 -62 14 -58" stroke="${C.ink2}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- beak: upper -->
      <path d="M16 -44 C38 -46 58 -38 72 -24 C56 -26 36 -26 18 -24 Z" fill="${C.beak}"/>
      <path d="M22 -42 C36 -43 50 -38 60 -31" stroke="${C.beakHi}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- beak: lower (opens when shouting) -->
      <g transform="rotate(${mouthOpen * 16} 18 -24)">
        <path d="M18 -24 C34 -25 52 -25 66 -22 C52 -14 32 -12 20 -15 Z" fill="${C.beak2}"/>
      </g>
      ${mouthOpen ? `<path d="M20 -24 C34 -24 46 -22 54 -19 C44 -16 30 -16 22 -19Z" fill="${C.red2}"/>` : ''}
      <!-- eye -->
      <g class="${blink}">
        <ellipse cx="6" cy="-38" rx="12" ry="13" fill="${C.eye}"/>
        <ellipse cx="10" cy="-37" rx="5.6" ry="6.6" fill="${C.ink}"/>
        <circle cx="12.5" cy="-40" r="2.2" fill="${C.white}"/>
      </g>
      <!-- brow -->
      <path d="M-6 ${-53 - brow * .3} L18 ${-50 + brow * .4}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <!-- director's beret -->
      <g transform="rotate(-12 0 -58)">
        <path d="M-26 -58 C-26 -74 22 -78 30 -62 C24 -55 -12 -52 -26 -58 Z" fill="${C.red}"/>
        <path d="M-24 -58 C-10 -54 16 -56 30 -62 C24 -55 -12 -52 -24 -58Z" fill="${C.red2}"/>
        <rect x="0" y="-79" width="4" height="8" rx="2" fill="${C.red2}"/>
      </g>
    </g>`;
  };

  // Torso: hips at 0,0, chest up (-y). Facing +x.
  const torso = () => `
    <g>
      <!-- shorts -->
      <path d="M-20 -6 L20 -6 L22 12 L4 14 L0 6 L-4 14 L-22 12 Z" fill="${C.shorts}"/>
      <path d="M-20 -6 L20 -6 L20 -1 L-20 -1 Z" fill="${C.shorts2}"/>
      <!-- jersey -->
      <path d="M-19 -2 C-22 -20 -21 -38 -14 -50 L14 -50 C21 -38 22 -20 19 -2 Z" fill="${C.jersey}"/>
      <path d="M-19 -2 C-22 -20 -21 -38 -14 -50 L-8 -50 C-13 -36 -14 -18 -11 -2 Z" fill="${C.jersey2}"/>
      <path d="M-8 -50 L0 -40 L8 -50" stroke="${C.paper}" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <text x="3" y="-14" text-anchor="middle" font-family="Inter Tight, Arial, sans-serif" font-weight="800" font-size="19" letter-spacing="-1" fill="${C.paper}">42</text>
    </g>`;

  /* ---- props: drawn in hand space (hand points down, grip at ~0,12) ---- */
  const props = {
    megaphone: () => `
      <g transform="translate(2 12) rotate(-90)">
        <rect x="-4" y="-5" width="10" height="10" rx="2" fill="${C.ink2}"/>
        <path d="M6 -6 L34 -16 L34 16 L6 6 Z" fill="${C.red}"/>
        <path d="M6 -6 L34 -16 L34 -9 L6 -1 Z" fill="#ff4a55"/>
        <ellipse cx="34" cy="0" rx="4" ry="16" fill="${C.red2}"/>
      </g>
      <g transform="translate(2 12) rotate(-90)" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".85">
        <path d="M44 -14 L52 -20 M46 0 L56 0 M44 14 L52 20"/>
      </g>`,
    camera: () => `
      <g transform="translate(-6 4) rotate(90)">
        <rect x="-18" y="-14" width="40" height="26" rx="4" fill="${C.ink2}"/>
        <rect x="-18" y="-14" width="40" height="6" rx="3" fill="#3a3a42"/>
        <circle cx="-8" cy="-24" r="10" fill="${C.ink2}"/><circle cx="-8" cy="-24" r="4" fill="#55555f"/>
        <circle cx="12" cy="-22" r="8" fill="${C.ink2}"/><circle cx="12" cy="-22" r="3" fill="#55555f"/>
        <path d="M22 -8 L34 -14 L34 10 L22 4 Z" fill="#3a3a42"/>
        <circle cx="34" cy="-2" r="6" fill="#9fd0ff"/><circle cx="35.5" cy="-4" r="2" fill="#fff"/>
        <circle cx="-12" cy="-2" r="3" fill="${C.red}"/>
      </g>`,
    clapper: () => `
      <g transform="translate(0 16) rotate(-8)">
        <rect x="-20" y="0" width="40" height="28" rx="3" fill="${C.ink2}"/>
        <path d="M-14 8 H14 M-14 15 H8 M-14 22 H12" stroke="${C.paper}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
        <g transform="rotate(-24 -20 0)">
          <rect x="-20" y="-8" width="40" height="8" fill="${C.paper}"/>
          <path d="M-14 -8 L-8 0 M-2 -8 L4 0 M10 -8 L16 0" stroke="${C.ink}" stroke-width="4"/>
        </g>
        <rect x="-20" y="0" width="40" height="5" fill="${C.paper}"/>
        <path d="M-14 0 L-8 5 M-2 0 L4 5 M10 0 L16 5" stroke="${C.ink}" stroke-width="4"/>
      </g>`,
    reel: () => `
      <g transform="translate(0 20)">
        <circle r="20" fill="${C.ink2}"/>
        <circle r="17" fill="#3a3a42"/>
        <g fill="${C.ink2}"><circle cx="0" cy="-9" r="5"/><circle cx="8.5" cy="4.5" r="5"/><circle cx="-8.5" cy="4.5" r="5"/></g>
        <circle r="3" fill="${C.red}"/>
        <path d="M18 8 C34 14 40 30 30 44 C24 52 30 60 40 60" stroke="${C.ink2}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M18 8 C34 14 40 30 30 44 C24 52 30 60 40 60" stroke="${C.yellow || '#ffc83d'}" stroke-width="2" stroke-dasharray="2 4" fill="none"/>
      </g>`,
    phone: () => `
      <g transform="translate(0 10) rotate(-90)">
        <rect x="-8" y="-14" width="16" height="28" rx="3" fill="${C.ink2}"/>
        <rect x="-6" y="-11" width="12" height="20" rx="1.5" fill="#ff9ad5"/>
        <path d="M-2 -4 L3 -1 L-2 2 Z" fill="#fff"/>
      </g>`,
    trophy: () => `
      <g transform="translate(0 8)">
        <path d="M-12 -2 H12 C12 14 6 20 0 20 C-6 20 -12 14 -12 -2 Z" fill="#ffc83d"/>
        <path d="M-12 2 C-20 2 -20 12 -10 12 M12 2 C20 2 20 12 10 12" stroke="#ffc83d" stroke-width="3" fill="none"/>
        <rect x="-3" y="20" width="6" height="8" fill="#f39a1e"/><rect x="-9" y="28" width="18" height="5" rx="1" fill="${C.ink2}"/>
        <path d="M-6 2 C-6 10 -3 14 0 15" stroke="#ffe08a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </g>`
  };

  /* ---- the rig ----
     p: { tilt, head, sh:[back,front] upper-arm angles, el:[back,front] elbow, hip:[back,front], kn:[back,front],
          foot:[b,f], prop:{ hand:'front'|'back', name }, y (lift), shout, lines }  angles in degrees, 0 = straight down,
          positive = swing forward (toward +x).  */
  function build(p) {
    const A = (a) => -a; // forward swing = counter-clockwise in SVG
    const arm = (side) => {
      const i = side === 'back' ? 0 : 1;
      const sx = side === 'back' ? -6 : 8;
      const prop = p.prop && p.prop.hand === side ? props[p.prop.name]() : '';
      return `<g transform="translate(${sx} -44) ${r(A(p.sh[i]))}">
          ${seg(22, 8)}
          <g transform="translate(0 22) ${r(A(p.el[i]))}">
            ${seg(20, 7)}
            <g transform="translate(0 20)">${prop}${hand(p.open ?? .5)}</g>
          </g>
        </g>`;
    };
    const leg = (side) => {
      const i = side === 'back' ? 0 : 1;
      const hx = side === 'back' ? -8 : 8;
      return `<g transform="translate(${hx} 10) ${r(A(p.hip[i]))}">
          ${seg(24, 7)}
          <g transform="translate(0 24) ${r(A(-p.kn[i]))}">
            ${seg(24, 6.5)}
            <g transform="translate(0 26) ${r(A(p.foot?.[i] ?? -(p.hip[i] - p.kn[i])))}">${shoe()}</g>
          </g>
        </g>`;
    };
    const lines = p.lines ? `
      <g stroke="${C.ink}" stroke-width="3" stroke-linecap="round" opacity=".55">
        ${p.lines.map(([x, y, l]) => `<path d="M${x} ${y} h${-l}"/>`).join('')}
      </g>` : '';
    const back = (s) => s === 'back';
    return `
      ${lines}
      <g transform="translate(0 ${-(p.y || 0)}) ${r(-(p.tilt || 0))}">
        <g opacity=".92">${leg('back')}</g>
        <g filter="brightness(.8)">${arm('back')}</g>
        ${torso()}
        ${leg('front')}
        <g transform="translate(2 -50) ${r(-(p.head || 0))} scale(1.14)">${head({ shout: p.shout, brow: p.brow, blink: true })}</g>
        ${arm('front')}
      </g>`;
  }

  /* ---- pose library ---- */
  const poses = {
    action:  { label: 'ACTION!', tilt: 6, head: 6, sh: [-30, 120], el: [40, 10], hip: [-22, 26], kn: [6, 30], prop: { hand: 'front', name: 'megaphone' }, shout: true, brow: -8, lines: [[-40, -60, 14], [-44, -48, 20], [-40, -36, 12]] },
    shoot:   { label: 'ROLLING', tilt: 2, head: -4, sh: [30, 70], el: [70, 95], hip: [-10, 14], kn: [10, 18], prop: { hand: 'front', name: 'camera' }, brow: -4 },
    run:     { label: 'IN THE CUT', tilt: 18, head: 10, y: 10, sh: [-60, 30], el: [80, 50], hip: [-48, 52], kn: [70, 20], prop: { hand: 'front', name: 'reel' }, brow: -10, lines: [[-50, -70, 26], [-56, -52, 34], [-50, -32, 22], [-46, -12, 16]] },
    clap:    { label: 'TAKE 42', tilt: -2, head: 4, sh: [70, 100], el: [60, 40], hip: [-8, 10], kn: [4, 8], prop: { hand: 'front', name: 'clapper' }, brow: -6 },
    selfie:  { label: 'POSTED', tilt: -6, head: -10, sh: [-20, 118], el: [10, -24], hip: [-14, 20], kn: [8, 12], prop: { hand: 'front', name: 'phone' }, brow: -2 },
    win:     { label: 'PREMIERE', tilt: 0, head: 14, y: 18, sh: [150, -170], el: [10, 14], hip: [-30, 34], kn: [60, 64], prop: { hand: 'front', name: 'trophy' }, brow: 2, open: 1, lines: [[-34, 70, 0]] }
  };

  function svg(name = 'action', opts = {}) {
    const p = poses[name] || poses.action;
    const id = 'kaaka' + (uid++);
    const shadow = opts.shadow === false ? '' : `<ellipse cx="6" cy="${118}" rx="${46 - (p.y || 0) * .6}" ry="7" fill="#000" opacity="${.22 - (p.y || 0) * .004}"/>`;
    return `<svg class="kaaka" viewBox="-72 -128 164 252" role="img" aria-label="Kaaka the Faction42 mascot, ${p.label.toLowerCase()} pose">
      <defs>
        <filter id="${id}o" x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="${opts.outline ?? 3.2}" result="d"/>
          <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="o"/>
          <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      ${shadow}
      <g filter="url(#${id}o)" transform="translate(0 64)">${build(p)}</g>
    </svg>`;
  }

  window.F42Mascot = { svg, poses: Object.keys(poses), label: (n) => (poses[n] || poses.action).label };
})();
