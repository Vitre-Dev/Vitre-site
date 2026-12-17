// Tema de Natal da Vitre: liga sozinho de 1/12 a 6/1 e some depois, sem precisar mexer no site.
(function () {
  var d = new Date(), m = d.getMonth(), dia = d.getDate();
  if (!(m === 11 || (m === 0 && dia <= 6))) return;
  var doc = document.documentElement;
  doc.classList.add('natal');
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gorro: mesmo desenho dentro do SVG animado e por cima das imagens paradas
  var GORRO = '<defs><linearGradient id="ntg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset="1" stop-color="#9f1239"/></linearGradient></defs>' +
    '<path d="M-132 -122 C -104 -214 16 -264 150 -234 C 118 -210 104 -170 118 -122 Z" fill="url(#ntg)"/>' +
    '<rect x="-152" y="-140" width="292" height="40" rx="20" fill="#f8fafc"/>' +
    '<circle cx="150" cy="-234" r="22" fill="#f8fafc"/>';
  function gorroNoSvg() {
    document.querySelectorAll('.v-body').forEach(function (b) {
      if (b.querySelector('.nt-g')) return;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'nt-g'); g.innerHTML = GORRO; b.appendChild(g);
    });
  }
  gorroNoSvg();
  setTimeout(gorroNoSvg, 800);
  document.querySelectorAll('img[src*="vito-"]').forEach(function (img) {
    if (img.closest('.wa-tip')) return;
    var w = document.createElement('span'); w.className = 'nt-gorro ' + img.className;
    img.className = ''; img.style.width = '100%';
    img.parentNode.insertBefore(w, img); w.appendChild(img);
    w.insertAdjacentHTML('beforeend', '<svg viewBox="-160 -260 330 155" aria-hidden="true">' + GORRO.replace(/ntg/g, 'ntg2') + '</svg>');
  });

  // Faixa de boas festas (fechou, não volta nessa visita)
  var fechou = false;
  try { fechou = sessionStorage.getItem('nt-bar') === '0'; } catch (e) {}
  var header = document.querySelector('header');
  if (!fechou && header) {
    var bar = document.createElement('div');
    bar.className = 'nt-bar';
    bar.innerHTML = '<span>🎄 Boas festas da Vitre!<span class="nt-longo"> Planejando 2027? Site, app, sistema ou automação, com prévia antes de pagar.</span><span class="nt-curto"> Site, app, sistema ou automação pra 2027.</span></span> <a href="orcamento.html">Pedir orçamento</a><button type="button" aria-label="Fechar aviso de boas festas">×</button>';
    header.parentNode.insertBefore(bar, header);
    bar.querySelector('button').addEventListener('click', function () {
      bar.remove(); try { sessionStorage.setItem('nt-bar', '0'); } catch (e) {}
    });
  }

  // Luzinhas
  if (header) {
    var cores = ['#ff4d6d', '#ffc94d', '#34d399', '#22d3ee'], b = '', fio = 'M0 4';
    for (var x = 0; x < 2400; x += 40) {
      fio += ' Q ' + (x + 20) + ' 14 ' + (x + 40) + ' 4';
      var y = 9, c = cores[(x / 40) % 4];
      b += '<g class="l"><ellipse cx="' + (x + 20) + '" cy="' + (y + 7) + '" rx="4" ry="6" fill="' + c + '"/><ellipse cx="' + (x + 20) + '" cy="' + (y + 7) + '" rx="9" ry="10" fill="' + c + '" opacity=".25"/></g>';
    }
    window.addEventListener('scroll', function () { document.documentElement.classList.toggle('nt-rolou', window.scrollY > 60); }, { passive: true });
    var l = document.createElement('div'); l.className = 'nt-luzes'; l.setAttribute('aria-hidden', 'true');
    l.innerHTML = '<svg viewBox="0 0 2400 26" preserveAspectRatio="xMinYMin slice"><path d="' + fio + '" stroke="#2b3a33" stroke-width="1.5" fill="none"/>' + b + '</svg>';
    header.appendChild(l);
  }

  // Neve leve
  if (reduz) return;
  var cv = document.createElement('canvas'); cv.className = 'nt-neve'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), flocos = [];
  function tam() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  tam(); addEventListener('resize', tam);
  var n = Math.round(Math.min(70, W / 18));
  for (var i = 0; i < n; i++) flocos.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.2, v: .3 + Math.random() * .7, o: Math.random() * 6.28 });
  var t = 0;
  (function loop() {
    if (document.hidden) { requestAnimationFrame(loop); return; }
    t += .01; ctx.clearRect(0, 0, W, H); ctx.fillStyle = 'rgba(232,241,255,.75)';
    flocos.forEach(function (f) {
      f.y += f.v; f.x += Math.sin(t + f.o) * .35;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    });
    requestAnimationFrame(loop);
  })();
})();
