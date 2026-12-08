// Vito, o mascote interativo da Vitre
(function () {
  var uid = 0;
  var EYES = {
    normal: '<rect x="-52" y="-22" width="26" height="40" rx="13" fill="#22d3ee" filter="url(#vg{i})"/><rect x="26" y="-22" width="26" height="40" rx="13" fill="#22d3ee" filter="url(#vg{i})"/><circle cx="-44" cy="-12" r="5" fill="#fff"/><circle cx="34" cy="-12" r="5" fill="#fff"/>',
    happy: '<path d="M-56 4 Q-39 -24 -22 4" stroke="#22d3ee" stroke-width="10" fill="none" stroke-linecap="round" filter="url(#vg{i})"/><path d="M22 4 Q39 -24 56 4" stroke="#22d3ee" stroke-width="10" fill="none" stroke-linecap="round" filter="url(#vg{i})"/>',
    think: '<rect x="-46" y="-30" width="24" height="34" rx="12" fill="#22d3ee" filter="url(#vg{i})"/><rect x="30" y="-30" width="24" height="34" rx="12" fill="#22d3ee" filter="url(#vg{i})"/><circle cx="-38" cy="-24" r="5" fill="#fff"/><circle cx="38" cy="-24" r="5" fill="#fff"/>',
    star: '<path d="M-39 -26 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#facc15" filter="url(#vg{i})"/><path d="M39 -26 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#facc15" filter="url(#vg{i})"/>',
    heart: '<path d="M-39 18 C-62 0 -62 -24 -48 -26 C-42 -27 -39 -22 -39 -18 C-39 -22 -36 -27 -30 -26 C-16 -24 -16 0 -39 18Z" fill="#ff4fa3" filter="url(#vg{i})"/><path d="M39 18 C16 0 16 -24 30 -26 C36 -27 39 -22 39 -18 C39 -22 42 -27 48 -26 C62 -24 62 0 39 18Z" fill="#ff4fa3" filter="url(#vg{i})"/>',
    wink: '<path d="M-56 0 Q-39 -24 -22 0" stroke="#22d3ee" stroke-width="10" fill="none" stroke-linecap="round" filter="url(#vg{i})"/><rect x="26" y="-22" width="26" height="40" rx="13" fill="#22d3ee" filter="url(#vg{i})"/><circle cx="34" cy="-12" r="5" fill="#fff"/>',
    cool: '<path d="M-84 -22 H84" stroke="#1f2937" stroke-width="8"/><rect x="-80" y="-26" width="68" height="44" rx="16" fill="#0f172a" stroke="url(#vs{i})" stroke-width="5"/><rect x="12" y="-26" width="68" height="44" rx="16" fill="#0f172a" stroke="url(#vs{i})" stroke-width="5"/><path d="M-70 -16 l18 0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M22 -16 l18 0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>',
    dizzy: '<path d="M-52 -14 l22 22 M-30 -14 l-22 22" stroke="#22d3ee" stroke-width="9" stroke-linecap="round" filter="url(#vg{i})"/><path d="M30 -14 l22 22 M52 -14 l-22 22" stroke="#22d3ee" stroke-width="9" stroke-linecap="round" filter="url(#vg{i})"/>',
    fire: '<path transform="translate(-39,16) scale(.4)" d="' + 'M0 0 C-30 0 -34 -34 -14 -60 C-12 -40 -2 -44 0 -100 C10 -60 34 -52 30 -24 C28 -8 16 0 0 0Z' + '" fill="#fb923c" filter="url(#vg{i})"/><path transform="translate(39,16) scale(.4)" d="M0 0 C-30 0 -34 -34 -14 -60 C-12 -40 -2 -44 0 -100 C10 -60 34 -52 30 -24 C28 -8 16 0 0 0Z" fill="#fb923c" filter="url(#vg{i})"/>',
    zap: '<path d="M-34 -30 L-54 4 -38 4 -46 28 -22 -8 -38 -8 -26 -30Z" fill="#fde047" filter="url(#vg{i})"/><path d="M44 -30 L24 4 40 4 32 28 56 -8 40 -8 52 -30Z" fill="#fde047" filter="url(#vg{i})"/>'
  };
  // Superpoderes do Vito: camada de trás (b) e da frente (f)
  var FLAME = 'M0 0 C-30 0 -34 -34 -14 -60 C-12 -40 -2 -44 0 -100 C10 -60 34 -52 30 -24 C28 -8 16 0 0 0Z';
  function flame(x, y, s, d, flip) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ',' + (flip ? -s : s) + ')"><g class="v-flame" style="animation-delay:' + d + 's">' +
      '<path d="' + FLAME + '" fill="url(#vf{i})"/><path d="' + FLAME + '" transform="scale(.55)" fill="#fef9c3" opacity=".9"/></g></g>';
  }
  function leg(x, side) {
    return '<g class="v-leg ' + side + '" transform="translate(' + x + ',95)"><g class="v-leg-in">' +
      '<rect x="-15" y="0" width="30" height="112" rx="15" fill="url(#va{i})"/>' +
      '<rect x="-17" y="54" width="34" height="10" rx="5" fill="#05070d" opacity=".35"/>' +
      '<path d="M-26 104 h40 a24 22 0 0 1 24 22 v4 h-82 v-6 a20 20 0 0 1 18 -20z" fill="#e8f1ff"/>' +
      '<rect x="-26" y="126" width="64" height="8" rx="4" fill="#e246ef"/></g></g>';
  }
  function bolt(pts, d) {
    return '<g class="v-bolt" style="animation-delay:' + d + 's"><polyline points="' + pts + '" fill="none" stroke="#fde047" stroke-width="12" stroke-linejoin="round" filter="url(#vg{i})"/>' +
      '<polyline points="' + pts + '" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>';
  }
  var FX = {
    pernas: { b: '<g class="v-legs">' + leg(-62, 'l') + leg(62, 'r') + '</g>', f: '' },
    furacao: {
      b: '<g class="v-torn">' + [[130, 160, 28], [162, 128, 23], [192, 96, 19], [218, 68, 15], [240, 44, 11], [260, 24, 8]].map(function (e, k) {
        return '<ellipse class="v-tw" style="animation-delay:-' + (k * .12) + 's" cx="0" cy="' + e[0] + '" rx="' + e[1] + '" ry="' + e[2] + '" fill="none" stroke="url(#vs{i})" stroke-width="' + (10 - k) + '" stroke-dasharray="70 26" stroke-linecap="round" opacity=".9"/>';
      }).join('') + '</g>',
      f: '<g class="v-wind" fill="none" stroke="#a5f3fc" stroke-width="6" stroke-linecap="round" opacity=".8">' +
        '<path d="M-250 -120 q60 -30 120 0" style="animation-delay:0s"/><path d="M140 -40 q60 -30 120 0" style="animation-delay:.2s"/>' +
        '<path d="M-260 60 q60 -30 120 0" style="animation-delay:.35s"/><path d="M150 140 q60 -30 110 0" style="animation-delay:.1s"/></g>' +
        '<g class="v-debris"><rect x="-200" y="20" width="18" height="18" rx="4" fill="#8b5cf6"/><circle cx="210" cy="-60" r="10" fill="#22d3ee"/><rect x="180" y="150" width="14" height="14" rx="3" fill="#e246ef"/></g>'
    },
    fogo: {
      b: flame(-125, -60, 1.5, 0) + flame(125, -60, 1.5, .15) + flame(0, -110, 2.1, .3) + flame(-160, 90, 1.1, .1) + flame(160, 90, 1.1, .25) +
        flame(-55, 125, 1.1, .05, 1) + flame(55, 125, 1.1, .2, 1),
      f: '<g class="v-embers" fill="#fdba74"><circle cx="-180" cy="40" r="7"/><circle cx="190" cy="0" r="6" style="animation-delay:.4s"/><circle cx="-120" cy="-180" r="5" style="animation-delay:.8s"/><circle cx="140" cy="-200" r="6" style="animation-delay:.2s"/><circle cx="0" cy="-280" r="5" style="animation-delay:.6s"/></g>'
    },
    raio: {
      b: '<circle class="v-zring" cx="0" cy="0" r="200" fill="none" stroke="#fde047" stroke-width="6" stroke-dasharray="20 18"/>',
      f: bolt('0,-520 -34,-430 18,-380 -26,-310 6,-262 -4,-230', 0) +
        bolt('-250,-260 -205,-200 -235,-150 -185,-90', .25) + bolt('255,-210 210,-150 240,-100 190,-40', .5) +
        bolt('-245,80 -200,120 -230,170 -180,210', .7) + bolt('250,110 205,150 235,195 185,235', .15)
    }
  };
  var DUR = { pernas: 3800, furacao: 3200, fogo: 3300, raio: 2800 };
  var FX_CSS =
    '.v-legs{transform-box:fill-box;transform-origin:50% 0;animation:vlegs .5s cubic-bezier(.3,1.6,.5,1) both}' +
    '@keyframes vlegs{from{transform:scaleY(0)}to{transform:none}}' +
    '.v-leg-in{transform-box:fill-box;transform-origin:50% 0;animation:vwalk .38s ease-in-out infinite alternate}' +
    '.v-leg.r .v-leg-in{animation-direction:alternate-reverse}' +
    '@keyframes vwalk{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}' +
    '.v-body{transform-box:fill-box;transform-origin:50% 60%}' +
    '.vp-pernas .v-body{animation:vdance .38s ease-in-out infinite alternate}' +
    '@keyframes vdance{from{transform:translateY(0) rotate(-5deg)}to{transform:translateY(-12px) rotate(5deg)}}' +
    '.vp-pernas svg{animation:vstroll 3.8s ease-in-out}' +
    '@keyframes vstroll{0%,100%{transform:none}30%{transform:translateX(70px)}70%{transform:translateX(-40px)}}' +
    '.vp-furacao svg,.vp-fogo svg{animation:vlift 3.2s ease-in-out}' +
    '@keyframes vlift{0%,100%{transform:none}20%,80%{transform:translateY(-46px)}}' +
    '.vp-furacao .v-body{animation:vspin .45s linear infinite}' +
    '@keyframes vspin{0%{transform:scaleX(1)}25%{transform:scaleX(.12)}50%{transform:scaleX(-1)}75%{transform:scaleX(.12)}100%{transform:scaleX(1)}}' +
    '.v-torn{transform-box:fill-box;transform-origin:50% 0;animation:vtorn .5s ease-in-out infinite alternate,vlegs .4s ease-out}' +
    '@keyframes vtorn{from{transform:translateX(-10px) skewX(-6deg)}to{transform:translateX(10px) skewX(6deg)}}' +
    '.v-tw{animation:vdash .5s linear infinite}@keyframes vdash{to{stroke-dashoffset:-96}}' +
    '.v-wind path{stroke-dasharray:140;animation:vwind .7s linear infinite}@keyframes vwind{from{stroke-dashoffset:140;opacity:0}40%{opacity:1}to{stroke-dashoffset:-140;opacity:0}}' +
    '.v-debris>*{transform-box:fill-box;transform-origin:center;animation:vdeb .9s linear infinite}' +
    '.v-debris{transform-origin:0 0;animation:vorbit 1.1s linear infinite}@keyframes vorbit{to{transform:rotate(360deg)}}@keyframes vdeb{to{transform:rotate(-360deg)}}' +
    '.vp-fogo svg{filter:drop-shadow(0 0 26px rgba(249,115,22,.75))}' +
    '.v-flame{transform-box:fill-box;transform-origin:50% 100%;animation:vflick .32s ease-in-out infinite alternate,vlegs .35s ease-out}' +
    '@keyframes vflick{from{transform:scale(.92,.88) skewX(-4deg)}to{transform:scale(1.08,1.22) skewX(4deg)}}' +
    '.v-embers circle{animation:vember 1.2s ease-out infinite}@keyframes vember{from{transform:translateY(0);opacity:1}to{transform:translateY(-120px);opacity:0}}' +
    '.vp-raio svg{filter:drop-shadow(0 0 24px rgba(253,224,71,.8))}' +
    '.vp-raio .v-body{animation:vshake .07s linear infinite}@keyframes vshake{0%{transform:translate(-4px,2px)}50%{transform:translate(4px,-2px)}100%{transform:translate(-2px,-3px)}}' +
    '.vp-raio .v-orb{fill:#fde047}' +
    '.v-bolt{opacity:0;animation:vbolt 1s steps(1) infinite}@keyframes vbolt{0%{opacity:1}8%{opacity:0}14%{opacity:1}22%{opacity:0}100%{opacity:0}}' +
    '.v-zring{transform-box:fill-box;transform-origin:center;animation:vzring .6s ease-out infinite}@keyframes vzring{from{transform:scale(.6);opacity:1}to{transform:scale(1.25);opacity:0}}' +
    '.vito-flash{position:fixed;inset:0;background:#fff8c5;pointer-events:none;z-index:80;opacity:0;animation:vflash 1s steps(1) 2}' +
    '@keyframes vflash{0%{opacity:.5}8%{opacity:0}14%{opacity:.35}22%{opacity:0}}';
  (function () { var s = document.createElement('style'); s.textContent = FX_CSS; document.head.appendChild(s); })();
  var MOUTH = {
    smile: '<path d="M-24 36 Q0 58 24 36" stroke="#e8f1ff" stroke-width="8" fill="none" stroke-linecap="round"/>',
    open: '<path d="M-26 32 Q0 74 26 32 Z" fill="#e246ef"/><path d="M-14 50 Q0 60 14 50" stroke="#ffb4f5" stroke-width="5" fill="none" stroke-linecap="round"/>',
    hmm: '<path d="M-14 44 L18 38" stroke="#e8f1ff" stroke-width="8" stroke-linecap="round"/>',
    o: '<ellipse cx="0" cy="44" rx="13" ry="16" fill="#e246ef"/>'
  };
  var ARM_UP_L = '<g class="v-arm-l" transform="translate(-170,-70) rotate(-20)"><rect x="-16" y="-40" width="32" height="64" rx="16" fill="url(#va{i})"/><circle cx="0" cy="-48" r="22" fill="url(#va{i})"/></g>';
  var ARM_UP_R = '<g class="v-arm-r" transform="translate(170,-70) rotate(20)"><rect x="-16" y="-40" width="32" height="64" rx="16" fill="url(#va{i})"/><circle cx="0" cy="-48" r="22" fill="url(#va{i})"/></g>';
  var ARMS = {
    down: '<circle cx="-168" cy="40" r="26" fill="url(#va{i})"/><circle cx="168" cy="40" r="26" fill="url(#va{i})"/>',
    wave: '<circle cx="-168" cy="40" r="26" fill="url(#va{i})"/>' + ARM_UP_R,
    up: ARM_UP_L + ARM_UP_R,
    chin: '<circle cx="-168" cy="40" r="26" fill="url(#va{i})"/><circle cx="70" cy="118" r="24" fill="url(#va{i})"/>',
    thumb: '<circle cx="-168" cy="40" r="26" fill="url(#va{i})"/><g transform="translate(172,-10)"><circle r="28" fill="url(#va{i})"/><rect x="-9" y="-62" width="18" height="40" rx="9" fill="url(#va{i})"/></g>'
  };
  var EXTRA = {
    none: '',
    question: '<g transform="translate(170,-230)"><circle r="44" fill="#0b1020" stroke="#22d3ee" stroke-width="5"/><text y="20" text-anchor="middle" font-family="Orbitron, sans-serif" font-weight="900" font-size="56" fill="#22d3ee">?</text><circle cx="-46" cy="54" r="10" fill="#0b1020" stroke="#22d3ee" stroke-width="4"/></g>',
    confetti: '<g class="v-confetti"><rect x="-220" y="-250" width="16" height="8" rx="3" fill="#22d3ee"/><rect x="200" y="-270" width="16" height="8" rx="3" fill="#e246ef"/><rect x="-235" y="-90" width="14" height="7" rx="3" fill="#facc15"/><rect x="215" y="-120" width="14" height="7" rx="3" fill="#8b5cf6"/><circle cx="-150" cy="-280" r="7" fill="#facc15"/><circle cx="140" cy="-300" r="6" fill="#22d3ee"/></g>',
    hearts: '<g class="v-hearts" fill="#ff4fa3"><path d="M-180 -200 c-14 -12 -14 -28 -4 -30 c5 -1 8 3 8 6 c0 -3 3 -7 8 -6 c10 2 10 18 -12 30z"/><path d="M190 -240 c-14 -12 -14 -28 -4 -30 c5 -1 8 3 8 6 c0 -3 3 -7 8 -6 c10 2 10 18 -12 30z"/><path d="M220 -100 c-10 -9 -10 -20 -3 -22 c4 -1 6 2 6 4 c0 -2 2 -5 6 -4 c7 2 7 13 -9 22z"/></g>'
  };
  var POSES = {
    tranquilo: { e: 'normal', m: 'smile', a: 'down', x: 'none' },
    ola: { e: 'happy', m: 'open', a: 'wave', x: 'none' },
    pensando: { e: 'think', m: 'hmm', a: 'chin', x: 'question' },
    comemorando: { e: 'star', m: 'open', a: 'up', x: 'confetti' },
    apaixonado: { e: 'heart', m: 'smile', a: 'down', x: 'hearts' },
    joinha: { e: 'wink', m: 'smile', a: 'thumb', x: 'none' },
    oculos: { e: 'cool', m: 'smile', a: 'down', x: 'none' },
    tonto: { e: 'dizzy', m: 'o', a: 'up', x: 'none' },
    surpreso: { e: 'normal', m: 'o', a: 'up', x: 'none' },
    p_pernas: { e: 'happy', m: 'open', a: 'up', x: 'none' },
    p_furacao: { e: 'dizzy', m: 'o', a: 'up', x: 'none' },
    p_fogo: { e: 'fire', m: 'open', a: 'up', x: 'none' },
    p_raio: { e: 'zap', m: 'open', a: 'up', x: 'none' }
  };

  function svg(i) {
    return '<svg viewBox="-260 -320 520 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="vs' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".6" stop-color="#8b5cf6"/><stop offset="1" stop-color="#e246ef"/></linearGradient>' +
      '<linearGradient id="vgl' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity=".28"/><stop offset="1" stop-color="#8b5cf6" stop-opacity=".32"/></linearGradient>' +
      '<linearGradient id="va' + i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>' +
      '<radialGradient id="vo' + i + '"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e246ef"/><stop offset="1" stop-color="#e246ef" stop-opacity="0"/></radialGradient>' +
      '<filter id="vg' + i + '" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="vb' + i + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>' +
      '<clipPath id="vc' + i + '"><rect x="-140" y="-130" width="280" height="250" rx="62"/></clipPath>' +
      '<linearGradient id="vf' + i + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fde047"/><stop offset=".45" stop-color="#f97316"/><stop offset="1" stop-color="#ef4444" stop-opacity=".85"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="0" cy="240" rx="80" ry="9" fill="#000" opacity=".45"/>' +
      '<g class="v-fx-back"></g>' +
      '<g class="v-body">' +
      '<line x1="0" y1="-130" x2="0" y2="-205" stroke="#a78bfa" stroke-width="8" stroke-linecap="round"/>' +
      '<circle class="v-orb" cx="0" cy="-214" r="34" fill="url(#vo' + i + ')"/><circle cx="0" cy="-214" r="13" fill="#fff"/>' +
      '<rect x="-140" y="-130" width="280" height="250" rx="62" fill="#8b5cf6" opacity=".45" filter="url(#vb' + i + ')"/>' +
      '<rect x="-140" y="-130" width="280" height="250" rx="62" fill="#0b1020"/>' +
      '<rect x="-140" y="-130" width="280" height="250" rx="62" fill="url(#vgl' + i + ')"/>' +
      '<g clip-path="url(#vc' + i + ')"><polygon points="-140,-130 -40,-130 -140,-30" fill="#fff" opacity=".12"/></g>' +
      '<rect x="-140" y="-130" width="280" height="250" rx="62" fill="none" stroke="url(#vs' + i + ')" stroke-width="10"/>' +
      '<rect x="-104" y="-92" width="208" height="170" rx="40" fill="#05070d" stroke="rgba(148,197,255,.18)" stroke-width="3"/>' +
      '<g class="v-face" transform="translate(0,-8)"><g class="v-eyes"></g><g class="v-mouth"></g>' +
      '<ellipse cx="-70" cy="34" rx="16" ry="9" fill="#e246ef" opacity=".45"/><ellipse cx="70" cy="34" rx="16" ry="9" fill="#e246ef" opacity=".45"/></g>' +
      '<g transform="translate(0,100)"><circle r="17" fill="url(#vs' + i + ')"/><polygon points="-8,-8 -3,-8 0,2 3,-8 8,-8 2,9 -2,9" fill="#fff"/></g>' +
      '<g class="v-arms"></g>' +
      '</g><g class="v-extra"></g><g class="v-fx-front"></g></svg>';
  }

  function Vito(el, pose) {
    this.el = el;
    this.i = ++uid;
    el.innerHTML = svg(this.i) + (el.innerHTML || '');
    this.svg = el.querySelector('svg');
    this.face = el.querySelector('.v-face');
    this.pose = null;
    this.setPose(pose || 'tranquilo');
    var self = this;
    // pisca de vez em quando
    (function blink() {
      setTimeout(function () {
        if (self.pose === 'tranquilo' || self.pose === 'surpreso') {
          self.el.classList.add('v-blink');
          setTimeout(function () { self.el.classList.remove('v-blink'); }, 160);
        }
        blink();
      }, 2500 + Math.random() * 3500);
    })();
  }
  Vito.prototype.setPose = function (name) {
    var p = POSES[name] || POSES.tranquilo, i = this.i;
    function r(s) { return s.replace(/\{i\}/g, i); }
    this.el.querySelector('.v-eyes').innerHTML = r(EYES[p.e]);
    this.el.querySelector('.v-mouth').innerHTML = r(MOUTH[p.m]);
    this.el.querySelector('.v-arms').innerHTML = r(ARMS[p.a]);
    this.el.querySelector('.v-extra').innerHTML = r(EXTRA[p.x]);
    this.el.setAttribute('data-pose', name);
    this.pose = name;
  };
  Vito.prototype.look = function (cx, cy) {
    var b = this.svg.getBoundingClientRect();
    var dx = cx - (b.left + b.width / 2), dy = cy - (b.top + b.height * 0.42);
    var d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, d / 400);
    this.face.style.transform = 'translate(' + (dx / d * 14 * k).toFixed(1) + 'px,' + (-8 + dy / d * 10 * k).toFixed(1) + 'px)';
  };
  // Superpoder: pernas, furacao, fogo ou raio. Volta sozinho para "tranquilo".
  Vito.prototype.power = function (name, done) {
    if (this.busy || !FX[name]) return false;
    var self = this, i = this.i, el = this.el;
    function r(s) { return s.replace(/\{i\}/g, i); }
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.busy = true;
    this.setPose('p_' + name);
    if (!calm) {
      el.querySelector('.v-fx-back').innerHTML = r(FX[name].b);
      el.querySelector('.v-fx-front').innerHTML = r(FX[name].f);
      el.classList.add('vp-' + name);
      if (name === 'raio' && this.flash) {
        var fl = document.createElement('div'); fl.className = 'vito-flash'; document.body.appendChild(fl);
        setTimeout(function () { fl.remove(); }, 2100);
      }
    }
    setTimeout(function () {
      el.classList.remove('vp-' + name);
      el.querySelector('.v-fx-back').innerHTML = '';
      el.querySelector('.v-fx-front').innerHTML = '';
      self.busy = false;
      self.setPose('tranquilo');
      if (done) done();
    }, DUR[name]);
    return true;
  };
  Vito.POWERS = ['pernas', 'furacao', 'fogo', 'raio'];
  Vito.prototype.bounce = function () {
    var el = this.el;
    el.classList.remove('v-jump'); void el.offsetWidth; el.classList.add('v-jump');
  };
  window.VitoMascote = Vito;

  // ===== Montagem no site =====
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroEl = document.getElementById('vitoHero');
  var sayEl = document.getElementById('vitoSay');
  var hero = heroEl ? new Vito(heroEl, 'ola') : null;
  var sayTimer;
  function say(el, html, ms) {
    if (!el) return;
    el.innerHTML = html;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(el._t);
    if (ms) el._t = setTimeout(function () { el.classList.remove('show'); }, ms);
  }
  if (hero) {
    hero.flash = true;
    var tocou = false;
    say(sayEl, 'Oiii! O <b>Vito</b> chegou! 👋<br>Quer brincar comigo? Me toca!');
    sayTimer = setTimeout(function () { hero.setPose('tranquilo'); }, 3500);
    // Mostra um poder sozinho uma vez, pra pessoa descobrir que ele é interativo
    setTimeout(function () {
      if (tocou || hero.busy) return;
      hero.power('pernas');
      say(sayEl, 'Olha só! O Vito ganhou <b>perninhas</b>! 🦵✨', 3800);
    }, 6000);
    // [pose ou "@poder", fala]. A personalidade do Vito: fofo, curioso, brincalhão e muito imaginativo.
    var falas = [
      ['@pernas', 'Perninhas, ativar! O Vito vai dançar! 🦵🎶'],
      ['ola', 'Você voltou! O Vito tava com saudade 🥹'],
      ['@furacao', 'Modo furacããão! Segura o chapéu! 🌪️'],
      ['joinha', 'Psiu... clica em <b>"Quero um orçamento"</b>. É nosso segredo 🤫'],
      ['@fogo', 'O Vito tá pegando fogo de tanta ideia! 🔥'],
      ['apaixonado', 'O Vito ama fazer sites, apps e sistemas. Ama muito! 💜'],
      ['@raio', 'Carregando energia... <b>ZAAAP!</b> ⚡'],
      ['pensando', 'Hmm... o Vito tá imaginando o app do seu negócio 💭'],
      ['oculos', 'O Vito não dorme. Trabalha 24h, igual a um bom site 😎'],
      ['comemorando', 'Agora vamos brincar de <b>"seu negócio no topo do Google"</b>! 🎉'],
      ['surpreso', 'Ei! Isso fez cócegas! 😳']
    ];
    var n = 0, clicks = 0, clickReset;
    function tap() {
      tocou = true;
      if (hero.busy) return;
      clicks++; clearTimeout(clickReset);
      clickReset = setTimeout(function () { clicks = 0; }, 1500);
      hero.bounce();
      clearTimeout(sayTimer);
      if (clicks >= 5) {
        hero.setPose('tonto');
        say(sayEl, 'Tudo tá girando... o Vito vai precisar de um <b>cafezinho</b> 😵‍💫', 3500);
        clicks = 0;
      } else {
        var f = falas[n++ % falas.length];
        if (f[0].charAt(0) === '@') { hero.power(f[0].slice(1)); say(sayEl, f[1], 3600); return; }
        hero.setPose(f[0]);
        say(sayEl, f[1], 4500);
      }
      sayTimer = setTimeout(function () { if (!hero.busy) hero.setPose('tranquilo'); }, 4500);
    }
    heroEl.addEventListener('click', tap);
    heroEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } });
  }

  // ===== Vito acompanhante (canto da tela) =====
  var mini = document.getElementById('vitoMini');
  var miniV = mini ? new Vito(mini.querySelector('.vm-bot'), 'tranquilo') : null;
  var miniSay = mini ? mini.querySelector('.vm-say') : null;
  var menu = mini ? mini.querySelector('.vm-menu') : null;
  if (mini) {
    var heroSec = document.querySelector('.hero');
    if ('IntersectionObserver' in window && heroSec) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          mini.classList.toggle('on', !e.isIntersecting);
          document.body.classList.toggle('vito-on', !e.isIntersecting);
          if (e.isIntersecting) { menu.classList.remove('open'); miniSay.classList.remove('show'); }
        });
      }, { threshold: 0.05 }).observe(heroSec);
    } else { mini.classList.add('on'); }

    var reacts = [
      ['#servicos', 'joinha', 'Site, app ou sistema? O Vito não consegue escolher, ama os três! 💜'],
      ['#pense', 'pensando', 'Bora jogar? São só 5 perguntinhas, o Vito promete 🤔'],
      ['#sistemas', 'apaixonado', 'Planilha? O Vito tem medo de planilha 😱 Bora trocar por sistema!'],
      ['#demos', '@raio', 'Essas demos funcionam de verdade! Pode apertar tudo ⚡'],
      ['#beneficios', 'joinha', 'Um site é tipo um amigo que trabalha <b>por você</b> 💪'],
      ['#portfolio', 'apaixonado', 'O Vito ajudou a fazer todos esses! Bom... quase 😅'],
      ['#orcamento', 'oculos', 'Escolhe aí que a mensagem vai <b>prontinha</b>! O Vito ajuda 😎'],
      ['#pedido', 'joinha', 'Quanto mais detalhe, melhor o orçamento 💜'],
      ['#como-funciona', 'tranquilo', 'Você vê tudo antes de pagar. O Vito promete 🤞'],
      ['#duvidas', 'pensando', 'O Vito também tinha dúvidas. Toca em mim! 👇'],
      ['.cta-sec', '@pernas', 'O Vito vai dançar se você chamar a gente! 🕺']
    ];
    if ('IntersectionObserver' in window) {
      var seen = {};
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var r = e.target._vr;
          setTimeout(function () {
            if (!r || seen[r[0]] || !mini.classList.contains('on') || menu.classList.contains('open') || miniV.busy) return;
            seen[r[0]] = 1;
            if (r[1].charAt(0) === '@') { miniV.power(r[1].slice(1)); say(miniSay, r[2], 4200); return; }
            miniV.setPose(r[1]); miniV.bounce();
            say(miniSay, r[2], 4200);
            clearTimeout(miniV._t);
            miniV._t = setTimeout(function () { miniV.setPose('tranquilo'); }, 4200);
          }, 250);
        });
      }, { threshold: 0.35 });
      reacts.forEach(function (r) { var el = document.querySelector(r[0]); if (el) { el._vr = r; io.observe(el); } });
    }

    mini.querySelector('.vm-bot').addEventListener('click', function () {
      var open = !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      miniSay.classList.remove('show');
      miniV.setPose(open ? 'ola' : 'tranquilo'); miniV.bounce();
    });
    mini.querySelector('.vm-close').addEventListener('click', function () {
      menu.classList.remove('open'); miniV.setPose('tranquilo');
    });
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); miniV.setPose('joinha'); setTimeout(function () { miniV.setPose('tranquilo'); }, 2500); });
    });
    var fun = menu.querySelector('.vm-fun');
    var poderFalas = {
      pernas: 'Olha o Vito andando! Pé direito, pé esquerdo... 🦵',
      furacao: 'Weeee! O Vito virou um furacão! 🌪️',
      fogo: 'Cuidado, o Vito tá quentíssimo! 🔥',
      raio: 'Energia máxima! <b>ZAAAP!</b> ⚡'
    };
    var np = 0;
    if (fun) fun.addEventListener('click', function () {
      menu.classList.remove('open');
      if (miniV.busy) return;
      var p = Vito.POWERS[np++ % Vito.POWERS.length];
      miniV.power(p);
      say(miniSay, poderFalas[p], 3500);
    });
  }

  // ===== Olhos seguem o mouse / o dedo =====
  if (!reduce) {
    var raf = 0, px = 0, py = 0;
    function onMove(x, y) {
      px = x; py = y;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        if (hero) hero.look(px, py);
        if (miniV && mini.classList.contains('on')) miniV.look(px, py);
      });
    }
    window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('touchstart', function (e) { var t = e.touches[0]; if (t) onMove(t.clientX, t.clientY); }, { passive: true });
  }
})();
