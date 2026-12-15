/* El mundo del survey: una ciudad que respira aire, en ilustración plana y geométrica.
   Kit de primitivas (devuelven SVG como texto) + los siete lugares, uno por sección.
   Lo animado usa clases CSS (a-bob, a-spin…) que solo corren dentro de un elemento .live. */
window.MUNDO = (() => {
  const C = {
    tinta: '#1F2A44', tinta2: '#34406A', cielo: '#BFE0EA', cielo2: '#A3D1E0', crema: '#FBF5EA', papel: '#F4EAD5', arena: '#EBD3A6',
    coral: '#E85D3F', coral2: '#F28B6E', mostaza: '#F2B035', mostaza2: '#F8CF6E', menta: '#4FB59A', menta2: '#8FD3BC',
    azul: '#2F7FB0', azul2: '#6FB0D6', ciruela: '#6B4E8E', ciruela2: '#9C83BD', gris: '#8A93A6', gris2: '#CBD0DB', blanco: '#FFFFFF',
    noche: '#1B2440', noche2: '#283461', madera: '#B9824F', madera2: '#8C5A34', smog: '#D9B98E', piel: '#C98B5E', piel2: '#8E5B3B',
  };
  const rng = (seed = 1) => { let v = seed >>> 0 || 1; return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const A = o => Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => `${k}="${v}"`).join(' ');
  const D = s => `animation-delay:${s}s`;
  const r = (x, y, w, h, fill, rx = 0, ex = {}) => `<rect ${A({ x, y, width: w, height: h, rx, fill, ...ex })}/>`;
  const c = (x, y, rr, fill, ex = {}) => `<circle ${A({ cx: x, cy: y, r: rr, fill, ...ex })}/>`;
  const e = (x, y, rx, ry, fill, ex = {}) => `<ellipse ${A({ cx: x, cy: y, rx, ry, fill, ...ex })}/>`;
  const p = (d, fill, ex = {}) => `<path ${A({ d, fill, ...ex })}/>`;
  const s = (d, stroke, w = 6, ex = {}) => `<path ${A({ d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...ex })}/>`;
  const g = (inner, ex = {}) => `<g ${A(ex)}>${inner}</g>`;
  const tr = (x, y, k = 1, inner, ex = {}) => g(inner, { transform: `translate(${x},${y}) scale(${k})`, ...ex });
  const t = (x, y, size, txt, fill = C.tinta, ex = {}) => `<text ${A({ x, y, 'font-size': size, fill, 'text-anchor': 'middle', 'font-family': 'Bricolage Grotesque', 'font-weight': 800, 'dominant-baseline': 'middle', ...ex })}>${txt}</text>`;
  const hand = (x, y, size, txt, fill = C.tinta, ex = {}) => t(x, y, size, txt, fill, { 'font-family': 'Caveat', 'font-weight': 700, ...ex });
  const anim = (cls, delay = 0, extra = '') => ({ class: cls, style: `${D(delay)};${extra}` });

  /* ---------------- primitivas ---------------- */
  const dientes = (n, ri, re, rot = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? ri : re, a = rot + (i * Math.PI) / n; d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ',' + (rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  const sol = (x, y, rr, col = C.mostaza, col2 = C.coral, centro = C.mostaza2) => tr(x, y, 1, g(p(dientes(20, rr * .82, rr * 1.2), col2) + p(dientes(20, rr * .7, rr, Math.PI / 20), col), anim('a-spin fb')) + c(0, 0, rr * .64, centro));
  const luna = (x, y, rr) => c(x, y, rr * 1.6, C.blanco, { opacity: .08 }) + c(x, y, rr, '#F3EBD6') + c(x - rr * .3, y - rr * .2, rr * .18, '#E2D6BA') + c(x + rr * .35, y + rr * .3, rr * .12, '#E2D6BA');
  const nube = (x, y, k = 1, col = C.blanco, dl = 0) => tr(x, y, k, g([[0, 0, 40], [44, -16, 52], [98, 0, 40], [50, 12, 38]].map(([cx, cy, rr]) => c(cx, cy, rr, col)).join(''), anim('a-cloud', dl)));
  const estrellas = (n, seed, w, h, col = '#FFF6DE') => { const q = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = q() * w, y = q() * h, z = 1 + q() * 3; o += q() > .85 ? p(`M${x} ${y - z * 2}L${x + z * .6} ${y - z * .6}L${x + z * 2} ${y}L${x + z * .6} ${y + z * .6}L${x} ${y + z * 2}L${x - z * .6} ${y + z * .6}L${x - z * 2} ${y}L${x - z * .6} ${y - z * .6}Z`, col, anim('a-blink', q() * 2)) : c(x, y, z * .6, col, { opacity: .5 + q() * .5 }); } return o; };
  const edificio = (x, y, w, h, col, win = C.mostaza2, seed = 1, apag = C.tinta2) => { const q = rng(seed), cols = Math.max(2, Math.floor(w / 30)), rows = Math.max(2, Math.floor(h / 40)), vw = (w - 14) / cols, vh = (h - 22) / rows; let o = r(x, y - h, w, h, col);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) o += r(x + 7 + j * vw + 3, y - h + 12 + i * vh + 3, vw - 6, vh - 9, q() > .38 ? win : apag, 2); return o; };
  const casa = (x, y, k = 1, pared = C.coral2, techo = C.coral, vent = C.mostaza2) => tr(x, y, k, r(-40, -60, 80, 60, pared) + p('M-50,-58 L0,-100 L50,-58 Z', techo) + r(-26, -44, 18, 18, vent, 2) + r(6, -36, 18, 36, C.tinta2, 2));
  const arbol = (x, y, k = 1, col = C.menta, col2 = C.menta2) => tr(x, y, k, r(-5, -30, 10, 30, C.madera2) + c(0, -52, 30, col) + c(-16, -40, 18, col2, { opacity: .55 }));
  const persona = (x, y, k = 1, ropa = C.ciruela, piel = C.piel, pelo = C.tinta) => tr(x, y, k, p('M-30,0 L-23,-70 Q0,-82 23,-70 L30,0 Z', ropa) + r(-8, -92, 16, 18, piel) + c(0, -108, 21, piel) + p('M-22,-108 Q-23,-134 0,-132 Q23,-134 22,-108 Q14,-124 0,-122 Q-14,-124 -22,-108Z', pelo));
  const estacion = (x, y, k = 1) => tr(x, y, k, r(-60, -70, 120, 70, C.crema, 6) + r(-60, -70, 120, 14, C.azul, 4) + r(-42, -44, 36, 26, C.azul2, 3) + r(6, -44, 36, 26, C.azul2, 3) +
    r(-3, -150, 6, 80, C.tinta) + p('M-24,-150 L24,-150 L14,-138 L-14,-138 Z', C.tinta) + c(0, -158, 7, C.coral, anim('a-blink')) + s('M28,-120 Q44,-130 40,-146', C.tinta, 4) + c(40, -148, 6, C.mostaza));
  const sensor = (x, y, k = 1, dl = 0) => tr(x, y, k, r(-4, -180, 8, 180, C.tinta2) + p('M0,-180 Q30,-200 46,-186', 'none', { stroke: C.tinta2, 'stroke-width': 8 }) + c(50, -180, 12, C.mostaza2) +
    r(-22, -132, 34, 26, C.crema, 5) + c(2, -119, 4, C.menta, anim('a-blink', dl)) + s('M18,-128 Q26,-119 18,-110', C.menta, 3, anim('a-blink', dl + .3)));
  const telefono = (x, y, k = 1) => tr(x, y, k, r(-22, -40, 44, 80, C.tinta, 8) + r(-17, -32, 34, 58, C.azul2, 3) + c(0, 32, 3, C.gris2));
  const bici = (x, y, k = 1, col = C.coral) => tr(x, y, k, g(c(-42, 0, 26, 'none', { stroke: C.tinta, 'stroke-width': 7 }) + s('M-42,-26 L-42,26 M-68,0 L-16,0', C.tinta, 3), anim('a-spin fb')) +
    g(c(42, 0, 26, 'none', { stroke: C.tinta, 'stroke-width': 7 }) + s('M42,-26 L42,26 M16,0 L68,0', C.tinta, 3), anim('a-spin fb')) + s('M-42,0 L-14,-44 L26,-44 L42,0 M-14,-44 L4,0 L26,-44 M-18,-56 L-6,-56 M26,-44 L30,-60', col, 7) + r(-34, -78, 34, 22, C.crema, 4) + c(-17, -67, 4, C.menta, anim('a-blink')));
  const satelite = (x, y, k = 1) => tr(x, y, k, g(r(-20, -26, 40, 52, C.crema, 6) + r(-14, -18, 28, 10, C.azul2, 2) + r(-112, -16, 84, 32, C.azul, 3) + r(28, -16, 84, 32, C.azul, 3) +
    [-98, -80, -62, -44].map(xx => r(xx, -16, 2, 32, C.azul2)).join('') + [42, 60, 78, 96].map(xx => r(xx, -16, 2, 32, C.azul2)).join('') + r(-28, -3, 8, 6, C.tinta) + r(20, -3, 8, 6, C.tinta) + s('M0,26 L0,44', C.tinta, 4) + c(0, 48, 7, C.coral), anim('a-rock fb')));
  const coche = (x, y, k = 1, col = C.azul) => tr(x, y, k, p('M-60,-14 L-48,-40 L30,-40 L48,-14 L64,-12 L64,8 L-64,8 L-64,-12 Z', col) + r(-40, -36, 30, 18, C.cielo, 3) + r(-4, -36, 28, 18, C.cielo, 3) + c(-36, 10, 13, C.tinta) + c(38, 10, 13, C.tinta) + c(-36, 10, 5, C.gris2) + c(38, 10, 5, C.gris2));
  const humo = (x, y, k = 1, col = C.gris2, dl = 0) => tr(x, y, k, [[0, 0, 18, 0], [16, -30, 24, .4], [-6, -66, 30, .8], [20, -104, 36, 1.2]].map(([cx, cy, rr, d]) => c(cx, cy, rr, col, { ...anim('a-puff fb', dl + d), opacity: .85 })).join(''));
  const fabrica = (x, y, k = 1) => tr(x, y, k, p('M-120,0 L-120,-90 L-70,-60 L-70,-90 L-20,-60 L-20,-90 L30,-60 L30,0 Z', C.gris) + r(40, -190, 34, 190, C.coral2) + r(40, -190, 34, 16, C.coral) + r(-104, -40, 22, 22, C.mostaza2, 2) + r(-54, -40, 22, 22, C.mostaza2, 2) + r(-4, -40, 22, 22, C.tinta2, 2) + humo(57, -210, 1));
  const molecula = (x, y, k = 1, a = C.coral, b = C.azul2, dl = 0) => tr(x, y, k, g(s('M0,0 L30,-22 M0,0 L32,20', C.tinta, 6) + c(0, 0, 18, a) + c(32, -24, 12, b) + c(34, 22, 12, b), anim('a-bob', dl)));
  const tarjeta = (x, y, w, h, col = C.crema, rx = 18) => r(x, y + 8, w, h, 'rgba(31,42,68,.16)', rx) + r(x, y, w, h, col, rx);
  const serie = (x, y, w, h, ys, col = C.tinta, sw = 5, ex = {}) => s(ys.map((v, i) => (i ? 'L' : 'M') + (x + (w * i) / (ys.length - 1)).toFixed(1) + ',' + (y + h / 2 - v * h / 2).toFixed(1)).join(''), col, sw, ex);
  const onda = (n, seed = 3, amp = 1) => { const q = rng(seed); let a = 0; return [...Array(n)].map((_, i) => { a = .7 * a + (q() - .5) * .9; return Math.max(-1, Math.min(1, (Math.sin(i * .35) * .5 + a * .6) * amp)); }); };
  const flecha = (x1, y1, x2, y2, col = C.tinta, w = 6, ex = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16;
    return s(`M${x1},${y1} L${hx},${hy}`, col, w, ex) + p(`M${x2},${y2} L${hx + Math.sin(a) * 10},${hy - Math.cos(a) * 10} L${hx - Math.sin(a) * 10},${hy + Math.cos(a) * 10}Z`, col); };
  let lupaN = 0;
  const lupa = (x, y, rr, inner = '', col = C.tinta) => { const id = 'lp' + (++lupaN); return g(`<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath>` + g(c(x, y, rr, C.crema) + inner, { 'clip-path': `url(#${id})` }) + c(x, y, rr, 'none', { stroke: col, 'stroke-width': 10 }) + s(`M${x + rr * .72},${y + rr * .72} L${x + rr * 1.35},${y + rr * 1.35}`, col, 18)); };
  const mapa = (x, y, w, h, seed = 4, fondo = C.arena, cuad = C.papel) => { const q = rng(seed); let o = r(x, y, w, h, fondo, 14); const nx = 5, ny = 4, cw = w / nx, ch = h / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const k = q(); o += r(x + i * cw + 8, y + j * ch + 8, cw - 16, ch - 16, k > .78 ? C.menta2 : k > .62 ? C.azul2 : cuad, 6); }
    return o; };
  const grafo = (pts, pares, col = C.tinta, w = 4) => pares.map(([a, b]) => s(`M${pts[a][0]},${pts[a][1]} L${pts[b][0]},${pts[b][1]}`, col, w)).join('');
  const nodo = (x, y, rr, col, dl = null) => c(x, y, rr, col, dl == null ? {} : anim('a-glowf', dl)) + c(x, y, rr, 'none', { stroke: C.tinta, 'stroke-width': 4 });
  const particulas = (n, seed, x, y, w, h, cols = [C.blanco], op = .5, tam = [4, 12]) => { const q = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const xx = x + q() * w, yy = y + q() * h, z = tam[0] + q() * (tam[1] - tam[0]), col = cols[Math.floor(q() * cols.length)], k = Math.floor(q() * 3);
    const sh = k === 0 ? c(xx, yy, z / 2, col) : k === 1 ? r(xx - z / 2, yy - z / 2, z, z, col, 1) : p(`M${xx},${yy - z / 1.6} L${xx + z / 1.8},${yy + z / 2.6} L${xx - z / 1.8},${yy + z / 2.6}Z`, col);
    o += g(sh, { ...anim('a-float fb', q() * 4), opacity: op }); } return o; };
  const svg = (vb, inner) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  /* ---------------- los siete lugares (1920×1080) ---------------- */
  const lugares = {
    // 01 · los techos de la ciudad de día: quién mide el aire
    data() { let o = r(0, 0, 1920, 1080, C.cielo) + r(0, 620, 1920, 460, C.cielo2) + sol(1640, 190, 92) + nube(180, 170, 1.2) + nube(860, 120, .9, C.blanco, 1) + nube(1260, 260, .7, C.blanco, 2);
      o += g(satelite(0, 0, .9), { transform: 'translate(560,150)' }) + s('M380,240 Q560,120 760,170', C.blanco, 4, { 'stroke-dasharray': '4 14', opacity: .8 });
      const q = rng(5); let x = -20; while (x < 1940) { const w = 110 + q() * 110, h = 280 + q() * 300; o += edificio(x, 1080, w, h, [C.ciruela, C.tinta2, C.azul, C.ciruela2][Math.floor(q() * 4)], C.mostaza2, Math.floor(q() * 99)); x += w + 12; }
      o += r(0, 960, 1920, 120, C.tinta) + s('M0,1020 H1920', C.mostaza, 6, { 'stroke-dasharray': '40 40' });
      o += edificio(960, 1080, 240, 560, C.tinta2, C.mostaza2, 42) + r(950, 512, 260, 14, C.tinta) + estacion(1080, 512, 1.3) + sensor(300, 960, 1.1) + sensor(1500, 960, 1.1, .6) + g(g(bici(0, 0, .9), { class: 'a-ride', style: '--rx:520px' }), { transform: 'translate(700,940)' }) + persona(1700, 960, .9, C.menta);
      return o + particulas(40, 7, 0, 0, 1920, 900, [C.blanco, C.mostaza2], .55); },
    // 02 · el taller: donde se limpian las señales
    pre() { let o = r(0, 0, 1920, 1080, '#F1D9A7') + r(0, 0, 1920, 760, '#F6E3B9');
      for (let i = 0; i < 8; i++) o += r(i * 250 - 20, 0, 6, 760, '#E9CF97');
      o += r(120, 120, 560, 340, C.tinta, 18) + r(140, 140, 520, 300, C.noche2, 10) + serie(170, 200, 460, 180, onda(60, 4), C.menta2, 5) + r(390, 250, 70, 120, C.coral, 6, { opacity: .35 }) + hand(400, 480, 40, 'faltan datos', C.tinta);
      o += r(780, 160, 6, 120, C.tinta) + g(p('M783,280 L720,330 L846,330 Z', C.mostaza) + c(783, 336, 18, C.mostaza2, anim('a-blink')), anim('a-swing', 0, 'transform-box:view-box;transform-origin:783px 160px'));
      o += r(1060, 150, 700, 26, C.madera2, 4) + r(1060, 330, 700, 26, C.madera2, 4) + [0, 1, 2, 3].map(i => sensor(1130 + i * 170, 150, .55, i * .4)).join('') + [0, 1, 2].map(i => tarjeta(1100 + i * 220, 230, 160, 96, [C.crema, C.menta2, C.coral2][i], 12)).join('');
      o += r(0, 760, 1920, 320, C.madera) + r(0, 760, 1920, 30, C.madera2) + tr(1500, 760, 1, g(p(dientes(10, 70, 100), C.gris) + c(0, 0, 50, C.gris2) + c(0, 0, 20, C.tinta), anim('a-spin fb'))) + tr(1660, 700, .9, g(p(dientes(8, 40, 60), C.mostaza) + c(0, 0, 20, C.tinta), anim('a-spinr fb')));
      o += persona(860, 760, 1.4, C.azul) + r(520, 700, 220, 60, C.crema, 8) + r(540, 715, 60, 30, C.menta, 4) + r(620, 715, 100, 30, C.gris2, 4) + flecha(980, 640, 1080, 590, C.coral, 8);
      return o + particulas(30, 3, 0, 0, 1920, 760, [C.mostaza2, C.blanco], .5); },
    // 03 · la ciudad de noche vista desde arriba: dónde se esconde la contaminación
    pat() { let o = r(0, 0, 1920, 1080, C.noche) + estrellas(120, 9, 1920, 260) + luna(1700, 130, 60);
      o += p('M0,300 L1920,260 L1920,1080 L0,1080 Z', C.noche2); const q = rng(11);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 40 + i * 212, y = 340 + j * 180; o += r(x, y, 180, 150, q() > .8 ? '#2E4A4A' : '#33406E', 10); for (let k = 0; k < 5; k++) o += r(x + 14 + q() * 140, y + 14 + q() * 110, 14, 14, C.mostaza2, 2, { opacity: .3 + q() * .6 }); }
      [[480, 560, 0], [1110, 740, .7], [1500, 470, 1.4], [760, 880, 2]].forEach(([x, y, dl]) => { o += c(x, y, 120, C.coral, { ...anim('a-heat fb', dl), opacity: .28 }) + c(x, y, 60, C.coral2, { ...anim('a-heat fb', dl + .3), opacity: .5 }) + c(x, y, 16, C.mostaza2); });
      o += s('M480,560 C700,420 900,600 1110,740', C.mostaza, 6, { ...anim('a-flow'), 'stroke-dasharray': '8 18' }) + s('M1110,740 C1300,600 1380,520 1500,470', C.mostaza, 6, { ...anim('a-flow', .4), 'stroke-dasharray': '8 18' });
      return o + particulas(36, 13, 0, 260, 1920, 820, [C.coral2, C.mostaza2], .4, [3, 8]); },
    // 04 · el mapa sobre la mesa: adivinar el aire donde nadie mide
    inf() { let o = r(0, 0, 1920, 1080, C.madera) + [...Array(12)].map((_, i) => s(`M0,${i * 96 + 30} Q960,${i * 96 + 50} 1920,${i * 96 + 24}`, C.madera2, 3, { opacity: .35 })).join('');
      o += g(r(210, 110, 1500, 860, 'rgba(31,42,68,.25)', 12) + r(200, 96, 1500, 860, C.papel, 12), { transform: 'rotate(-2 960 540)' });
      let m = mapa(260, 150, 1380, 760, 8, C.arena, '#F7EEDB');
      m += s('M260,520 C600,480 900,640 1640,560', C.azul2, 26) + s('M760,150 L820,910', C.blanco, 18) + s('M260,330 L1640,380', C.blanco, 14);
      [[420, 300], [980, 460], [1400, 760], [620, 780]].forEach(([x, y], i) => { m += tr(x, y, 1, p('M0,0 C-22,-30 -28,-46 -28,-60 A28,28 0 0 1 28,-60 C28,-46 22,-30 0,0Z', C.coral) + c(0, -60, 11, C.crema)); });
      [[700, 300], [1200, 300], [1180, 640], [470, 560], [880, 820]].forEach(([x, y], i) => { m += c(x, y, 34, C.crema, { opacity: .9 }) + t(x, y + 2, 44, '?', C.tinta2, anim('a-blink', i * .4)); });
      o += g(m, { transform: 'rotate(-2 960 540)' }) + g(lupa(1300, 300, 110, c(1300, 300, 30, C.coral, { opacity: .4 }) + t(1300, 302, 60, '?', C.tinta)), anim('a-glide', 0, '--gx:-120px;--gy:60px'));
      o += tr(1760, 900, 1, c(0, 0, 70, C.crema) + c(0, 0, 54, C.madera2) + c(0, 0, 46, '#6B4226')) + g(r(-40, -14, 300, 28, C.mostaza, 14) + r(220, -14, 40, 28, C.coral2, 6), { transform: 'translate(150,960) rotate(-14)' });
      return o; },
    // 05 · el observatorio del clima al atardecer: lo que viene mañana
    fc() { let o = r(0, 0, 1920, 1080, '#5B6FA8') + r(0, 380, 1920, 700, '#7F86B8') + r(0, 600, 1920, 480, '#C08AA0') + sol(1460, 640, 110, C.mostaza, C.coral, C.mostaza2);
      o += nube(200, 200, 1.6, '#EDE3F1') + nube(900, 140, 1.2, '#EDE3F1', 1) + nube(1300, 300, 1, '#EDE3F1', 2);
      o += s('M0,420 C300,380 520,470 800,420 S1400,360 1920,420', C.coral, 8, { 'stroke-dasharray': '2 26', ...anim('a-flow') }) + [0, 1, 2, 3, 4, 5].map(i => p(`M${150 + i * 300},${410 + (i % 2) * 20} l26,-40 l26,40z`, C.coral)).join('');
      o += p('M0,760 C400,700 700,820 1100,760 S1700,700 1920,760 L1920,1080 L0,1080 Z', '#4F5E86') + p('M0,880 C500,820 900,920 1920,860 L1920,1080 L0,1080Z', C.tinta2);
      o += tr(560, 780, 1, r(-90, -150, 180, 150, C.crema, 8) + p('M-110,-150 A110,110 0 0 1 110,-150 Z', C.gris2) + r(-14, -150, 28, 80, C.tinta) + r(-60, -110, 34, 30, C.mostaza2, 4));
      o += tr(820, 780, 1, r(-4, -240, 8, 240, C.tinta) + g(g(s('M0,0 L60,0', C.tinta, 6) + p('M60,-14 L90,0 L60,14Z', C.coral) + p('M-40,-16 L0,0 L-40,16Z', C.tinta), anim('a-vane', 0, 'transform-box:view-box;transform-origin:0px 0px')), { transform: 'translate(0,-240)' }) +
        g(g([0, 120, 240].map(a => g(s('M0,0 L36,0', C.tinta, 5) + c(40, 0, 10, C.crema), { transform: `rotate(${a})` })).join(''), anim('a-spinf fb')), { transform: 'translate(0,-180)' }));
      o += tr(1100, 300, 1, c(0, 0, 90, C.crema) + c(0, 0, 90, 'none', { stroke: C.tinta, 'stroke-width': 10 }) + g(s('M0,0 L0,-60', C.tinta, 8), anim('a-spin', 0, 'transform-box:view-box;transform-origin:0 0')) + g(s('M0,0 L44,0', C.coral, 8), anim('a-spinf', 0, 'transform-box:view-box;transform-origin:0 0')) + c(0, 0, 8, C.tinta));
      return o + particulas(30, 21, 0, 0, 1920, 700, [C.blanco, C.mostaza2], .45); },
    // 06 · el archivo: los datos que todos pueden abrir
    ds() { let o = r(0, 0, 1920, 1080, '#5A3F62') + r(0, 840, 1920, 240, '#3E2B45');
      for (let col = 0; col < 5; col++) { const x = 120 + col * 340; o += r(x, 140, 300, 700, C.madera2, 8);
        for (let fila = 0; fila < 6; fila++) { const yy = 160 + fila * 112, open = (col * 7 + fila * 3) % 11 === 0; o += r(x + 16, yy, 268, 96, open ? C.mostaza2 : C.madera, 6) + r(x + 120, yy + 40, 60, 14, C.madera2, 7) + r(x + 70, yy + 14, 160, 20, C.crema, 3, { opacity: .85 }); } }
      o += r(1500, 520, 10, 320, C.madera2) + r(1620, 520, 10, 320, C.madera2) + [0, 1, 2, 3, 4].map(i => r(1500, 560 + i * 60, 130, 8, C.madera2)).join('') + persona(1565, 590, 1, C.menta);
      o += tr(960, 0, 1, s('M0,0 L0,120', C.tinta, 4) + g(p('M-70,190 L70,190 L40,120 L-40,120 Z', C.mostaza) + e(0, 190, 70, 14, C.mostaza2), anim('a-swing', 0, 'transform-box:view-box;transform-origin:0 0')));
      [[420, 760], [700, 700], [1180, 790]].forEach(([x, y], i) => o += g(tarjeta(x, y, 150, 100, C.crema, 6) + s(`M${x + 20},${y + 30} h100 M${x + 20},${y + 52} h80 M${x + 20},${y + 74} h90`, C.gris2, 6), anim('a-flyup', i * 1.2)));
      return o + particulas(40, 17, 0, 0, 1920, 840, [C.mostaza2, C.crema], .35, [3, 7]); },
    // 07 · la montaña al amanecer: lo que falta escalar
    ch() { let o = r(0, 0, 1920, 1080, '#F6C8A2') + r(0, 0, 1920, 360, '#E9A08A') + r(0, 0, 1920, 160, '#B97C95') + sol(960, 640, 140, C.mostaza2, C.mostaza, '#FFE6B0');
      o += p('M0,700 L320,420 L520,560 L760,300 L960,520 L1180,240 L1420,520 L1640,380 L1920,640 L1920,1080 L0,1080 Z', '#8F6A9C') + p('M1180,240 L1250,330 L1210,320 L1180,350 L1150,318 L1112,330 Z', C.crema);
      o += p('M0,820 L420,600 L760,760 L1080,560 L1400,780 L1920,620 L1920,1080 L0,1080 Z', '#6B4E8E') + p('M0,940 C500,860 1100,980 1920,900 L1920,1080 L0,1080Z', '#4A3768');
      o += s('M240,1040 C500,960 520,860 760,830 S1000,700 1080,600 S1160,380 1180,250', C.crema, 6, { 'stroke-dasharray': '4 18', ...anim('a-flow') }) + r(1178, 160, 6, 90, C.tinta) + g(p('M1184,160 L1250,178 L1184,198 Z', C.coral), anim('a-wave', 0, 'transform-box:view-box;transform-origin:1184px 179px'));
      [[380, 1010], [700, 860], [960, 700]].forEach(([x, y], i) => o += tr(x, y, .55, p('M0,-30 L22,0 L-22,0Z', C.menta) + p('M0,-56 L18,-24 L-18,-24Z', C.menta2)));
      return o + nube(300, 260, 1, '#FCE7DA') + nube(1500, 200, 1.1, '#FCE7DA', 1.5) + particulas(30, 23, 0, 0, 1920, 700, [C.blanco, C.mostaza2], .5); },
  };
  return { C, rng, A, D, r, c, e, p, s, g, tr, t, hand, anim, dientes, sol, luna, nube, estrellas, edificio, casa, arbol, persona, estacion, sensor, telefono, bici, satelite, coche, humo, fabrica, molecula, tarjeta, serie, onda, flecha, lupa, mapa, grafo, nodo, particulas, svg,
    lugar: id => svg('0 0 1920 1080', lugares[id]()) };
})();
