/* Valle vivo: la cuenca del Valle de México de día, en ilustración plana y geométrica.
   Kit de primitivas (devuelven SVG como texto) + los siete lugares, uno por sección.
   Lo animado usa clases CSS (a-bob, a-spin…) que solo corren dentro de un elemento .live. */
window.MUNDO = (() => {
  /* Paleta cálida mexicana, plana: tinta, crema, terracota, jacaranda, maíz, talavera, nopal, cielo, agua, rosa, adobe, smog */
  const C = {
    tinta: '#2A2340', tinta2: '#4A3F66', crema: '#FBF3E4', papel: '#F3E5C8', arena: '#E8CFA4', adobe: '#D9A877',
    terracota: '#C65A3A', terracota2: '#E59274', jacaranda: '#7D5BA6', jacaranda2: '#B9A0D9',
    maiz: '#EFB02F', maiz2: '#F7D67E', maizT: '#A8710A', talavera: '#1E5AA0', talavera2: '#7FA9D9',
    nopal: '#4D8A45', nopal2: '#97C385', rosa: '#B84A78', rosa2: '#DE93B2',
    cielo: '#BFDCEA', cielo2: '#A9CFE2', smog: '#C9A57A', gris: '#8C8499', gris2: '#D6CEDB', blanco: '#FFFFFF',
    piel: '#B97A55', piel2: '#7E4E33', madera: '#A8703F', madera2: '#7A4C2A', agua: '#4F93AE', agua2: '#86BFD0',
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
  const PIV = (x, y) => `transform-box:view-box;transform-origin:${x}px ${y}px`;
  let uid = 0; const nid = pre => pre + (++uid);

  /* ---------------- primitivas ---------------- */
  const dientes = (n, ri, re, rot = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? ri : re, a = rot + (i * Math.PI) / n; d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ',' + (rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  const sol = (x, y, rr, col = C.maiz, col2 = C.terracota2, centro = C.maiz2) => tr(x, y, 1, g(p(dientes(20, rr * .82, rr * 1.2), col2) + p(dientes(20, rr * .7, rr, Math.PI / 20), col), anim('a-spin fb')) + c(0, 0, rr * .64, centro));
  const nube = (x, y, k = 1, col = C.blanco, dl = 0) => tr(x, y, k, g([[0, 0, 40], [44, -16, 52], [98, 0, 40], [50, 12, 38]].map(([cx, cy, rr]) => c(cx, cy, rr, col)).join(''), anim('a-cloud', dl)));
  const edificio = (x, y, w, h, col, win = C.maiz2, seed = 1, apag = '#5B5070') => { const q = rng(seed), cols = Math.max(2, Math.floor(w / 30)), rows = Math.max(2, Math.floor(h / 40)), vw = (w - 14) / cols, vh = (h - 22) / rows; let o = r(x, y - h, w, h, col);
    if (vh - 9 >= 3 && vw - 6 >= 3) for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) o += r(x + 7 + j * vw + 3, y - h + 12 + i * vh + 3, vw - 6, vh - 9, q() > .45 ? win : apag, 2); return o; };
  const tinaco = (x, y, k = 1) => tr(x, y, k, r(-20, -6, 40, 6, C.tinta2, 2) + r(-16, -40, 32, 34, C.tinta, 5) + e(0, -40, 16, 5, C.tinta2));
  const barrio = (x0, x1, y, seed, hMin, hMax, cols, win = C.maiz2, apag = '#5B5070', tin = .3) => { const q = rng(seed); let o = '', x = x0;
    while (x < x1) { const w = 70 + q() * 120, h = hMin + q() * (hMax - hMin); o += edificio(x, y, w, h, cols[Math.floor(q() * cols.length)], win, Math.floor(q() * 99), apag); if (q() < tin) o += tinaco(x + 22 + q() * (w - 44), y - h, .8); x += w + 4 + q() * 10; }
    return o; };
  const casa = (x, y, k = 1, pared = C.terracota2, techo = C.terracota, vent = C.maiz2) => tr(x, y, k, r(-50, -80, 100, 80, pared) + r(-56, -88, 112, 10, techo, 2) + r(-34, -60, 22, 24, vent, 2) + r(10, -52, 24, 52, C.tinta2, 2));
  const arbol = (x, y, k = 1, col = C.nopal, col2 = C.nopal2) => tr(x, y, k, r(-5, -30, 10, 30, C.madera2) + c(0, -52, 30, col) + c(-16, -40, 18, col2, { opacity: .55 }));
  const jacaranda = (x, y, k = 1) => tr(x, y, k, s('M0,0 L0,-44 M0,-36 L-18,-64 M0,-42 L16,-70', C.madera2, 7) + c(-22, -72, 26, C.jacaranda) + c(16, -82, 30, C.jacaranda) + c(-2, -100, 26, C.jacaranda2) + c(28, -62, 18, C.jacaranda2) + c(-36, -60, 16, C.jacaranda2) +
    [[-10, -30], [22, -20], [-28, -14]].map(([px, py], i) => g(c(px, py, 3.5, C.jacaranda2), anim('a-float fb', i * 1.3))).join(''));
  const ahuejote = (x, y, k = 1) => tr(x, y, k, r(-3, -24, 6, 24, C.madera2) + e(0, -90, 16, 72, C.nopal) + e(4, -100, 8, 52, C.nopal2, { opacity: .6 }));
  const nopal = (x, y, k = 1) => tr(x, y, k, e(0, -30, 20, 30, C.nopal) + e(-22, -64, 15, 22, C.nopal, { transform: 'rotate(-25 -22 -64)' }) + e(20, -70, 14, 22, C.nopal2, { transform: 'rotate(20 20 -70)' }) + c(-24, -88, 5, C.terracota2) + c(22, -94, 5, C.maiz));
  const maceta = (x, y, k = 1) => tr(x, y, k, nopal(0, -40, .9) + p('M-26,0 L-32,-36 L32,-36 L26,0Z', C.terracota) + r(-36, -44, 72, 10, C.terracota2, 3));
  const persona = (x, y, k = 1, ropa = C.jacaranda, piel = C.piel, pelo = C.tinta) => tr(x, y, k, p('M-30,0 L-23,-70 Q0,-82 23,-70 L30,0 Z', ropa) + r(-8, -92, 16, 18, piel) + c(0, -108, 21, piel) + p('M-22,-108 Q-23,-134 0,-132 Q23,-134 22,-108 Q14,-124 0,-122 Q-14,-124 -22,-108Z', pelo));
  /* estación RAMA: torrecita con caseta y toma de PM, siempre apoyada en una azotea o en el piso (y = base) */
  const torre = (x, y, k = 1, dl = 0) => tr(x, y, k, r(-48, -10, 96, 10, C.tinta2, 2) + r(-36, -76, 72, 66, C.crema, 6) + r(-36, -76, 72, 13, C.talavera, 4) + r(-24, -54, 19, 15, C.talavera2, 2) + r(5, -54, 19, 15, C.talavera2, 2) +
    r(-4, -152, 8, 76, C.tinta) + r(-17, -164, 34, 12, C.tinta, 4) + r(-11, -180, 22, 16, C.gris2, 3) + s('M-32,-120 L32,-120', C.tinta, 4) + c(32, -120, 6, C.maiz) + c(0, -188, 6, C.terracota, anim('a-blink', dl)));
  const garita = (x, y, k = 1) => tr(x, y, k, r(-36, -72, 7, 72, C.tinta) + r(29, -72, 7, 72, C.tinta) + r(-46, -142, 92, 74, C.blanco, 4, { stroke: C.gris, 'stroke-width': 3 }) +
    [0, 1, 2, 3, 4].map(i => s(`M-38,${-130 + i * 13} L38,${-130 + i * 13}`, C.gris2, 3)).join('') + p('M-54,-142 L0,-166 L54,-142Z', C.terracota));
  const anemometro = (x, y, k = 1) => tr(x, y, k, r(-4, -200, 8, 200, C.tinta) + g(g([0, 120, 240].map(a => g(s('M0,0 L40,0', C.tinta, 5) + c(44, 0, 11, C.crema, { stroke: C.tinta, 'stroke-width': 3 }), { transform: `rotate(${a})` })).join(''), anim('a-spinf', 0, PIV(0, 0))), { transform: 'translate(0,-200)' }) + c(0, -200, 7, C.maiz));
  const veleta = (x, y, k = 1) => tr(x, y, k, r(-4, -210, 8, 210, C.tinta) + s('M-24,-176 L24,-176 M0,-198 L0,-154', C.tinta, 3) + g(g(s('M-40,0 L50,0', C.tinta, 6) + p('M50,-14 L80,0 L50,14Z', C.terracota) + p('M-62,-18 L-32,0 L-62,18Z', C.tinta), anim('a-vane', 0, PIV(0, 0))), { transform: 'translate(0,-214)' }) + c(0, -214, 6, C.maiz));
  const termometro = (x, y, k = 1) => tr(x, y, k, r(-16, -200, 32, 200, C.crema, 16, { stroke: C.tinta, 'stroke-width': 4 }) + c(0, -18, 20, C.terracota) + g(r(-6, -150, 12, 140, C.terracota, 6), anim('a-grow fb')) + [0, 1, 2, 3, 4].map(i => s(`M8,${-172 + i * 28} h8`, C.tinta, 3)).join(''));
  const satelite = (x, y, k = 1) => tr(x, y, k, g(r(-20, -26, 40, 52, C.crema, 6) + r(-14, -18, 28, 10, C.talavera2, 2) + r(-112, -16, 84, 32, C.talavera, 3) + r(28, -16, 84, 32, C.talavera, 3) +
    [-98, -80, -62, -44].map(xx => r(xx, -16, 2, 32, C.talavera2)).join('') + [42, 60, 78, 96].map(xx => r(xx, -16, 2, 32, C.talavera2)).join('') + r(-28, -3, 8, 6, C.tinta) + r(20, -3, 8, 6, C.tinta) + s('M0,26 L0,44', C.tinta, 4) + c(0, 48, 7, C.terracota), anim('a-rock fb')));
  const coche = (x, y, k = 1, col = C.talavera) => tr(x, y, k, p('M-60,-14 L-48,-40 L30,-40 L48,-14 L64,-12 L64,8 L-64,8 L-64,-12 Z', col) + r(-40, -36, 30, 18, C.cielo, 3) + r(-4, -36, 28, 18, C.cielo, 3) + c(-36, 10, 13, C.tinta) + c(38, 10, 13, C.tinta) + c(-36, 10, 5, C.gris2) + c(38, 10, 5, C.gris2));
  const humo = (x, y, k = 1, col = C.gris2, dl = 0) => tr(x, y, k, [[0, 0, 18, 0], [16, -30, 24, .4], [-6, -66, 30, .8], [20, -104, 36, 1.2]].map(([cx, cy, rr, d]) => c(cx, cy, rr, col, { ...anim('a-puff fb', dl + d), opacity: .85 })).join(''));
  const fabrica = (x, y, k = 1, humoCol = C.gris2) => tr(x, y, k, p('M-120,0 L-120,-90 L-70,-60 L-70,-90 L-20,-60 L-20,-90 L30,-60 L30,0 Z', C.gris) + r(40, -190, 34, 190, C.terracota2) + r(40, -190, 34, 16, C.terracota) + r(-104, -40, 22, 22, C.maiz2, 2) + r(-54, -40, 22, 22, C.maiz2, 2) + r(-4, -40, 22, 22, C.tinta2, 2) + humo(57, -210, 1, humoCol));
  const molecula = (x, y, k = 1, a = C.terracota, b = C.talavera2, dl = 0) => tr(x, y, k, g(s('M0,0 L30,-22 M0,0 L32,20', C.tinta, 6) + c(0, 0, 18, a) + c(32, -24, 12, b) + c(34, 22, 12, b), anim('a-bob', dl)));
  const tarjeta = (x, y, w, h, col = C.crema, rx = 18) => r(x, y + 8, w, h, 'rgba(42,35,64,.16)', rx) + r(x, y, w, h, col, rx);
  const serie = (x, y, w, h, ys, col = C.tinta, sw = 5, ex = {}) => s(ys.map((v, i) => (i ? 'L' : 'M') + (x + (w * i) / (ys.length - 1)).toFixed(1) + ',' + (y + h / 2 - v * h / 2).toFixed(1)).join(''), col, sw, ex);
  const onda = (n, seed = 3, amp = 1) => { const q = rng(seed); let a = 0; return [...Array(n)].map((_, i) => { a = .7 * a + (q() - .5) * .9; return Math.max(-1, Math.min(1, (Math.sin(i * .35) * .5 + a * .6) * amp)); }); };
  const pos = (x, y, w, h, ys, i) => [x + (w * i) / (ys.length - 1), y + h / 2 - (ys[i] * h) / 2];
  /* una serie como puntos (lecturas por hora); los índices en miss son huecos */
  const puntos = (x, y, w, h, ys, miss = [], col = C.tinta, rr = 9, mcol = C.terracota, ex = {}) => ys.map((v, i) => { const [px, py] = pos(x, y, w, h, ys, i);
    return miss.includes(i) ? c(px, py, rr, 'none', { stroke: mcol, 'stroke-width': 3, 'stroke-dasharray': '4 4' }) : c(px, py, rr, col, ex); }).join('');
  const flecha = (x1, y1, x2, y2, col = C.tinta, w = 6, ex = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16;
    return s(`M${x1},${y1} L${hx},${hy}`, col, w, ex) + p(`M${x2},${y2} L${hx + Math.sin(a) * 10},${hy - Math.cos(a) * 10} L${hx - Math.sin(a) * 10},${hy + Math.cos(a) * 10}Z`, col); };
  const lupa = (x, y, rr, inner = '', col = C.tinta) => { const id = nid('lp'); return g(`<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath>` + g(c(x, y, rr, C.crema) + inner, { 'clip-path': `url(#${id})` }) + c(x, y, rr, 'none', { stroke: col, 'stroke-width': 10 }) + s(`M${x + rr * .72},${y + rr * .72} L${x + rr * 1.35},${y + rr * 1.35}`, col, 18)); };
  const mapa = (x, y, w, h, seed = 4, fondo = C.arena, cuad = C.papel) => { const q = rng(seed); let o = r(x, y, w, h, fondo, 14); const nx = 5, ny = 4, cw = w / nx, ch = h / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const k = q(); o += r(x + i * cw + 8, y + j * ch + 8, cw - 16, ch - 16, k > .78 ? C.nopal2 : k > .64 ? C.talavera2 : cuad, 6); }
    return o; };
  const grafo = (pts, pares, col = C.tinta, w = 4, ex = {}) => pares.map(([a, b]) => s(`M${pts[a][0]},${pts[a][1]} L${pts[b][0]},${pts[b][1]}`, col, w, ex)).join('');
  const nodo = (x, y, rr, col, dl = null) => c(x, y, rr, col, dl == null ? {} : anim('a-glowf', dl)) + c(x, y, rr, 'none', { stroke: C.tinta, 'stroke-width': 4 });
  const particulas = (n, seed, x, y, w, h, cols = [C.blanco], op = .5, tam = [4, 12]) => { const q = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const xx = x + q() * w, yy = y + q() * h, z = tam[0] + q() * (tam[1] - tam[0]), col = cols[Math.floor(q() * cols.length)], k = Math.floor(q() * 3);
    const sh = k === 0 ? c(xx, yy, z / 2, col) : k === 1 ? r(xx - z / 2, yy - z / 2, z, z, col, 1) : p(`M${xx},${yy - z / 1.6} L${xx + z / 1.8},${yy + z / 2.6} L${xx - z / 1.8},${yy + z / 2.6}Z`, col);
    o += g(sh, { ...anim('a-float fb', q() * 4), opacity: op }); } return o; };
  /* Iztaccíhuatl (izquierda) y Popocatépetl (derecha, con fumarola); base en y = 0, Popo centrado en x = 0 */
  const volcanes = (x, y, k = 1, col = '#C3ADC6', col2 = '#B29ABA', nieve = C.crema, fum = true) => tr(x, y, k,
    p('M-1060,0 C-980,-60 -930,-90 -880,-120 L-800,-150 L-740,-200 L-690,-185 L-620,-240 L-560,-225 L-500,-250 L-440,-205 L-380,-180 C-340,-150 -300,-110 -250,-60 L-200,0 Z', col) +
    p('M-762,-182 L-740,-200 L-714,-192 L-698,-176 L-728,-172 Z M-642,-224 L-620,-240 L-594,-232 L-578,-214 L-612,-212 Z M-522,-238 L-500,-250 L-468,-236 L-452,-216 L-488,-222 Z', nieve) +
    p('M-340,0 L-30,-330 L30,-330 L340,0 Z', col2) +
    p('M-30,-330 L30,-330 L96,-262 L72,-248 L48,-268 L22,-238 L0,-262 L-24,-236 L-52,-266 L-80,-246 L-96,-262 Z', nieve) +
    (fum ? humo(0, -350, 1.1, '#E9E1E6') : ''));
  const torreLatino = (x, y, k = 1, col = '#8E7FA0') => tr(x, y, k, p('M-56,0 L-56,-500 L-46,-520 L-46,-580 L-34,-600 L-34,-640 L-18,-660 L-6,-740 L6,-740 L18,-660 L34,-640 L34,-600 L46,-580 L46,-520 L56,-500 L56,0Z', col) + [...Array(22)].map((_, i) => r(-44, -480 + i * 22, 88, 6, C.blanco, 0, { opacity: .18 })).join(''));
  const catedral = (x, y, k = 1, col = '#C9B6CF', col2 = '#B8A1C2') => tr(x, y, k, r(-260, -150, 520, 150, col) +
    [-205, 205].map(cx => r(cx - 55, -300, 110, 300, col2) + r(cx - 45, -360, 90, 64, col2) + e(cx, -362, 45, 30, col2) + r(cx - 5, -420, 10, 44, col2) + r(cx - 22, -250, 44, 60, C.crema, 22, { opacity: .5 })).join('') +
    e(0, -170, 80, 70, col2) + r(-6, -262, 12, 30, col2) + p('M-90,0 L-90,-120 Q0,-200 90,-120 L90,0Z', col2) + r(-30, -90, 60, 90, '#8F7A9C', 30));
  const papelPicado = (x0, x1, y, n, cols, sag = 40) => { const w = (x1 - x0) / n; let o = s(`M${x0},${y} Q${(x0 + x1) / 2},${y + sag * 2} ${x1},${y}`, C.tinta, 3);
    for (let i = 0; i < n; i++) { const tt = (i + .5) / n, cx = x0 + (x1 - x0) * tt, yy = y + 4 * sag * tt * (1 - tt), fw = w * .78, fh = fw * 1.1, L = cx - fw / 2;
      const hole = (hx, hy, rr) => `M${hx - rr},${hy} a${rr},${rr} 0 1,0 ${2 * rr},0 a${rr},${rr} 0 1,0 ${-2 * rr},0`;
      const dia = (hx, hy, rr) => `M${hx},${hy - rr} L${hx + rr},${hy} L${hx},${hy + rr} L${hx - rr},${hy}Z`;
      const d = `M${L},${yy} h${fw} v${fh} l${-fw / 4},-10 l${-fw / 4},10 l${-fw / 4},-10 l${-fw / 4},10 Z ` + hole(cx, yy + fh * .48, fw * .13) + dia(cx - fw * .27, yy + fh * .25, fw * .09) + dia(cx + fw * .27, yy + fh * .25, fw * .09) + hole(cx - fw * .25, yy + fh * .72, fw * .06) + hole(cx + fw * .25, yy + fh * .72, fw * .06);
      o += g(p(d, cols[i % cols.length], { 'fill-rule': 'evenodd' }), anim('a-sway', (i % 5) * .35, 'transform-box:fill-box;transform-origin:50% 0')); }
    return o; };
  const toldo = (x, y, w, a, b = C.crema, n = 8) => { const sw = w / n; let o = ''; for (let i = 0; i < n; i++) { const col = i % 2 ? b : a, X = x + i * sw;
    o += p(`M${X + 14},${y} L${X + sw + 14},${y} L${X + sw},${y + 70} L${X},${y + 70} Z`, col) + p(`M${X},${y + 70} a${sw / 2},${sw / 3} 0 0,0 ${sw},0 Z`, col); } return o; };
  const letrero = (cx, y, txt, w = 240, size = 38) => s(`M${cx - w / 2 + 20},${y - 34} L${cx - w / 2 + 34},${y} M${cx + w / 2 - 20},${y - 34} L${cx + w / 2 - 34},${y}`, C.tinta, 3) + r(cx - w / 2, y, w, 62, '#D8B485', 6) + hand(cx, y + 32, size, txt, C.tinta);
  const puesto = (x, y, w, a, items = '', sign = '') => r(x + 14, y - 330, 10, 330, C.madera2) + r(x + w - 24, y - 330, 10, 330, C.madera2) + r(x, y - 130, w, 16, C.madera) + r(x + 6, y - 114, w - 12, 114, a) + r(x + 6, y - 114, w - 12, 114, C.crema, 0, { opacity: .55 }) +
    items + toldo(x - 14, y - 380, w + 28, a) + (sign ? letrero(x + w / 2, y - 294, sign, Math.min(w - 40, 300)) : '');
  const caja = (x, y, txt, w = 150, col = C.madera, size = 24) => tr(x, y, 1, r(-w / 2, -60, w, 60, col, 4) + s(`M${-w / 2 + 8},-30 H${w / 2 - 8}`, C.madera2, 3, { opacity: .5 }) + r(-w / 2 + 12, -48, w - 24, 34, C.crema, 4) + t(0, -30, size, txt, C.tinta));
  const libros = (x, y, n = 4, seed = 2) => { const q = rng(seed); let o = '', xx = x; for (let i = 0; i < n; i++) { const w = 16 + q() * 10, h = 50 + q() * 30; o += r(xx, y - h, w, h, [C.terracota, C.talavera, C.nopal, C.maiz, C.jacaranda][Math.floor(q() * 5)], 3); xx += w + 3; } return o; };
  const trajinera = (x, y, k, col, nombre, dl = 0, size = 30) => tr(x, y, k, e(0, 34, 226, 12, C.agua, { opacity: .45 }) + g(
    p('M-210,-12 L210,-12 L186,28 L-186,28 Z', col) + r(-214, -20, 428, 12, C.maiz) + [-150, -50, 50, 150].map(px => r(px - 4, -120, 8, 100, C.madera2)).join('') +
    r(-196, -132, 392, 16, C.terracota2, 4) + p('M-176,-132 L-176,-192 Q0,-262 176,-192 L176,-132 Z', C.crema) + s('M-176,-192 Q0,-262 176,-192', col, 10) +
    [[-150, -150], [150, -150], [0, -228]].map(([px, py]) => c(px, py, 10, C.terracota) + c(px, py, 4, C.maiz)).join('') +
    t(0, -168, size, nombre, C.tinta) + s('M196,-16 L252,-170', C.madera2, 5) + persona(214, -18, .42, C.nopal), anim('a-bob', dl)));
  const laptop = (x, y, w, h, inner = '', scr = C.tinta2) => r(x, y, w, h, C.tinta, 12) + r(x + 12, y + 12, w - 24, h - 24, scr, 6) + inner + p(`M${x - 30},${y + h} L${x + w + 30},${y + h} L${x + w + 50},${y + h + 18} L${x - 50},${y + h + 18} Z`, C.gris);
  const fuego = (x, y, k = 1, dl = 0) => tr(x, y, k, g(p('M-30,0 C-36,-30 -10,-40 -12,-76 C10,-50 30,-46 26,0 Z', C.terracota) + p('M-16,0 C-18,-20 -2,-26 -2,-46 C12,-30 18,-24 14,0Z', C.maiz), anim('a-flick', dl, 'transform-box:fill-box;transform-origin:50% 100%')));
  const dado = (x, y, k = 1) => tr(x, y, k, g(r(-34, -34, 68, 68, C.crema, 12, { stroke: C.tinta, 'stroke-width': 5 }) + [[-16, -16], [16, 16], [0, 0], [16, -16], [-16, 16]].map(([a, b]) => c(a, b, 6, C.tinta)).join(''), anim('a-rock fb')));
  /* caja con memoria: una red recurrente */
  const memoria = (x, y, k = 1, col = C.talavera, dl = 0) => tr(x, y, k, r(-60, -50, 120, 100, col, 18) + s('M-26,-50 C-34,-104 34,-104 26,-50', C.maiz, 7, { 'stroke-dasharray': '7 10', ...anim('a-flow', dl) }) + p('M18,-62 L28,-46 L36,-62Z', C.maiz) + c(0, 0, 18, C.maiz2, anim('a-pulse fb', dl)));
  const reloj = (x, y, rr = 40) => tr(x, y, 1, c(0, 0, rr, C.crema, { stroke: C.tinta, 'stroke-width': rr * .14 }) + g(s(`M0,0 L0,${-rr * .62}`, C.tinta, rr * .12), anim('a-spin', 0, PIV(0, 0))) + g(s(`M0,0 L${rr * .46},0`, C.terracota, rr * .12), anim('a-spinf', 0, PIV(0, 0))) + c(0, 0, rr * .1, C.tinta));
  const curita = (x, y, k = 1, rot = -20) => g(r(-52, -17, 104, 34, '#E8B98C', 17) + r(-17, -17, 34, 34, '#F3D3B0', 4) + [[-36, -5], [-36, 6], [32, -5], [32, 6], [-26, 0], [24, 0]].map(([a, b]) => c(a, b, 2.2, '#C99A6A')).join(''), { transform: `translate(${x},${y}) rotate(${rot}) scale(${k})` });
  const postit = (x, y, txt, col = C.maiz2, rot = -4, size = 30, w = 170) => g(r(-w / 2, -32, w, 64, 'rgba(42,35,64,.14)', 3, { transform: 'translate(3,5)' }) + r(-w / 2, -32, w, 64, col, 3) + hand(0, 2, size, txt, C.tinta), { transform: `translate(${x},${y}) rotate(${rot})` });
  const svg = (vb, inner) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const cieloDia = (h1 = 140, h2 = 330, h3 = 560, a = C.cielo2, b = C.cielo, c3 = '#F4D9BF', d = '#F6C9A0') => r(0, 0, 1920, 1080, d) + r(0, 0, 1920, h3, c3) + r(0, 0, 1920, h2, b) + r(0, 0, 1920, h1, a);

  /* ---------------- los siete lugares (1920×1080) ----------------
     La tarjeta del título ocupa abajo a la izquierda (x 90–1410, y 690–990): lo protagonista va arriba o a la derecha. */
  const lugares = {
    // 01 · la azotea del club al amanecer: GitHub, Zotero y las juntas
    hicimos() { let o = cieloDia(140, 330, 560) + sol(500, 420, 74) + nube(1240, 120, .9) + nube(240, 190, .7, '#FFF4E6', 1.5) + nube(1580, 230, .6, C.blanco, 3);
      o += volcanes(1180, 640, 1, '#C7AFC6', '#B79BB8');
      o += barrio(-20, 1940, 770, 4, 40, 150, ['#CDB3C2', '#D8BFAE', '#C3B4CF'], '#EBDCCB', '#C2ADBB', .4);
      o += papelPicado(-20, 1940, 26, 18, [C.terracota, C.maiz, C.talavera, C.nopal, C.jacaranda, C.rosa], 46);
      o += jacaranda(230, 770, 2.3);
      // cuarto de azotea: Zotero en la repisa y el calendario de juntas
      o += r(950, 440, 450, 330, '#EAD2B0') + r(940, 428, 470, 20, C.terracota2) + tinaco(1340, 428, 1.5) + tinaco(1280, 428, 1.2);
      o += tarjeta(985, 480, 190, 150, C.crema, 8) + [...Array(7)].map((_, i) => r(1000 + i * 24, 500, 18, 18, C.papel, 3) + r(1000 + i * 24, 526, 18, 18, C.papel, 3) + r(1000 + i * 24, 552, 18, 18, C.papel, 3)).join('') +
        [[1048, 500], [1048, 526], [1048, 552]].map(([x, y], i) => g(c(x + 9, y + 9, 10, 'none', { stroke: C.terracota, 'stroke-width': 3 }), anim('a-pop fb', i * .5))).join('') + hand(1080, 604, 26, '1 por semana · 3 juntas');
      o += r(1205, 560, 170, 12, C.madera2) + libros(1212, 560, 6, 5) + tarjeta(1300, 498, 64, 62, C.terracota, 8) + t(1332, 530, 44, 'Z', C.crema);
      o += hand(1290, 600, 28, 'Zotero');
      // la azotea (pretil)
      o += r(0, 770, 1920, 310, '#E2B98E') + r(0, 758, 1920, 26, C.terracota) + r(0, 784, 1920, 8, '#B5492E', 0, { opacity: .4 });
      // pizarrón con el tablero de GitHub, sobre un caballete
      o += s('M1490,1010 L1560,330 M1800,1010 L1730,330 M1645,1010 L1645,600', C.madera2, 12);
      o += tarjeta(1440, 300, 410, 300, C.crema, 14) + hand(1645, 336, 30, 'GitHub · issues') + [0, 1, 2].map(i => r(1462 + i * 128, 362, 116, 10, [C.terracota, C.maiz, C.nopal][i], 5)).join('') +
        [[1462, 384], [1462, 436], [1590, 384], [1718, 384], [1718, 436], [1718, 488]].map(([x, y]) => r(x, y, 116, 42, C.blanco, 6, { stroke: '#E3D4BC', 'stroke-width': 2 }) + r(x + 10, y + 12, 66, 7, C.gris2, 3) + r(x + 10, y + 24, 44, 7, C.gris2, 3)).join('') +
        g(r(1462, 488, 116, 42, C.maiz2, 6) + r(1472, 500, 66, 7, C.tinta2, 3) + c(1562, 509, 8, C.talavera), anim('a-kanban', 0, '--kx:128px'));
      o += persona(1520, 1060, 1, C.talavera) + persona(1660, 1060, 1.06, C.terracota, C.piel2) + persona(1800, 1060, .96, C.nopal) + maceta(1880, 770, .8);
      return o + particulas(30, 7, 0, 0, 1920, 700, [C.blanco, C.maiz2], .5, [3, 9]); },

    // 02 · la ciudad bajo el smog al mediodía, con los volcanes al fondo
    problemas() { let o = r(0, 0, 1920, 1080, '#E4CFAE') + r(0, 0, 1920, 440, '#DAD8CC') + r(0, 0, 1920, 200, '#CFDCE0');
      o += c(1660, 170, 120, '#F6E7C2', { opacity: .45 }) + c(1660, 170, 72, '#F8EBC9');
      o += volcanes(860, 620, 1.15, '#BDAAB5', '#AE97A9', '#EFE6DA');
      o += g(p('M-200,470 C200,420 600,500 1000,450 S1700,420 2200,470 L2200,660 C1700,610 1200,680 800,640 S100,620 -200,660 Z', C.smog, { opacity: .55 }), anim('a-cloud'));
      o += barrio(-20, 1940, 1080, 21, 170, 400, [C.terracota2, C.adobe, C.jacaranda2, C.talavera2, '#E9D3B5'], C.maiz2, '#6A5B78', .35);
      o += torreLatino(1330, 1080, 1, '#8E7FA0');
      o += edificio(1460, 1080, 170, 560, C.talavera2, C.maiz2, 7) + torre(1545, 520, 1.1);
      o += edificio(1700, 1080, 190, 470, C.adobe, C.maiz2, 9) + torre(1795, 610, 1.1, .6) + c(1712, 470, 32, C.crema, { stroke: C.terracota, 'stroke-width': 4 }) + t(1712, 473, 44, '?', C.terracota, anim('a-blink'));
      o += r(0, 0, 1920, 1080, C.smog, 0, { opacity: .12 });
      return o + particulas(80, 31, 0, 120, 1920, 900, ['#A98660', C.smog, '#8E7461'], .5, [3, 9]); },

    // 03 · la plaza a media mañana: la pregunta en una lona y tres pistas que llegan a un hueco
    pregunta() { let o = r(0, 0, 1920, 1080, C.cielo) + r(0, 0, 1920, 150, C.cielo2) + r(0, 440, 1920, 220, '#DCEBEF') + nube(1500, 500, .6) + nube(140, 520, .5, C.blanco, 2);
      o += barrio(-20, 760, 660, 5, 110, 210, ['#D9C2B5', '#CDB9D2', '#E2CCB0'], '#F0E3D0', '#C9B5C6', .3) + catedral(1160, 660, .62) + barrio(1460, 1940, 660, 3, 110, 230, ['#D9C2B5', '#CDB9D2', '#E2CCB0'], '#F0E3D0', '#C9B5C6', .3);
      // estaciones vecinas sobre azoteas (pista 2)
      o += edificio(800, 660, 90, 120, '#E2CCB0', '#F0E3D0', 3, '#C9B5C6') + torre(845, 540, .45) + edificio(900, 660, 80, 150, '#D9C2B5', '#F0E3D0', 4, '#C9B5C6') + torre(940, 510, .45, .5);
      // la plaza
      o += r(0, 660, 1920, 420, '#EADCC2') + [700, 760, 840, 940, 1060].map((y, i) => s(`M0,${y} H1920`, '#DCC9A8', 3 + i)).join('') + [...Array(13)].map((_, i) => s(`M${960 + (i - 6) * 60},660 L${960 + (i - 6) * 330},1080`, '#DCC9A8', 3)).join('');
      // la lona con la pregunta
      o += r(118, 56, 14, 660, C.madera2) + r(1788, 56, 14, 660, C.madera2) + c(125, 52, 12, C.maiz) + c(1795, 52, 12, C.maiz) + s('M132,70 L170,96 M1788,70 L1750,96', C.tinta, 3);
      o += r(160, 98, 1600, 372, 'rgba(42,35,64,.16)', 12) + r(150, 86, 1620, 372, C.crema, 12) + r(150, 86, 1620, 372, 'none', 12, { stroke: C.terracota, 'stroke-width': 8 }) + [...Array(18)].map((_, i) => c(200 + i * 89, 110, 6, [C.terracota, C.maiz, C.talavera, C.nopal][i % 4])).join('');
      const k1 = `<tspan fill="${C.terracota}">correlación entre contaminantes</tspan>`, k2 = `<tspan fill="${C.talavera}">dependencia entre estaciones</tspan>`, k3 = `<tspan fill="${C.maizT}">autocorrelación en el tiempo</tspan>`, k4 = `<tspan fill="${C.nopal}">mejor método de imputación</tspan>`;
      [`¿Cómo se pueden usar la ${k1}`, `(PM10, PM2.5, SO₂, NO₂, CO), la ${k2}`, `y la ${k3} para elegir el ${k4}`, `de los datos faltantes de PM10 en la CDMX?`].forEach((l, i) => { o += hand(960, 178 + i * 82, 62, l, C.tinta); });
      // pista 1: contaminantes en el aire
      o += molecula(560, 560, 1, C.terracota, C.terracota2) + molecula(650, 500, .8, C.terracota, C.maiz2, .6) + molecula(470, 520, .7, C.terracota2, C.talavera2, 1.2);
      // pista 3: el reloj de la plaza
      o += r(1296, 560, 10, 140, C.tinta) + r(1276, 696, 50, 12, C.tinta2, 4) + reloj(1301, 548, 46);
      // el hueco de PM10: una estación con un hueco en su serie, en un kiosco
      o += r(1530, 896, 240, 40, C.adobe, 6) + r(1510, 930, 280, 18, C.madera, 4) + torre(1600, 896, 1.6) + tarjeta(1660, 600, 230, 120, C.crema, 10) + puntos(1680, 620, 190, 70, [.1, .3, .2, .5, .4, .7, .6, .3, .4], [4, 5, 6], C.tinta, 7) + t(1765, 656, 40, '?', C.terracota, anim('a-blink'));
      o += [[620, 560, C.terracota, 0], [940, 480, C.talavera, .4], [1340, 560, C.maizT, .8]].map(([x, y, col, dl]) => s(`M${x},${y} C${x + 200},${y + 40} 1500,560 1700,640`, col, 7, { 'stroke-dasharray': '6 16', ...anim('a-flow', dl) })).join('');
      return o + persona(1880, 1000, .9, C.rosa) + particulas(24, 5, 0, 480, 1920, 200, [C.blanco], .45, [3, 7]); },

    // 04 · los canales de Xochimilco en la mañana: cuatro trajineras, una por objetivo
    objetivos() { let o = cieloDia(150, 360, 470, C.cielo2, C.cielo, '#F2DCC4', '#F2DCC4') + nube(300, 150, .8) + nube(1000, 90, .6, C.blanco, 2);
      o += volcanes(1260, 470, .72, '#C9B6CC', '#B9A2BE');
      o += r(0, 452, 1920, 36, C.nopal2) + [...Array(28)].map((_, i) => ahuejote(30 + i * 70 + (i % 3) * 8, 470, .7 + (i % 4) * .08)).join('');
      // a dónde vamos: predecir PM10 y PM2.5
      o += r(1660, 330, 8, 130, C.madera2) + r(1840, 330, 8, 130, C.madera2) + tarjeta(1620, 300, 268, 70, C.crema, 8) + t(1754, 335, 30, 'PM10 · PM2.5', C.tinta);
      o += r(0, 488, 1920, 592, C.agua2) + [...Array(9)].map((_, i) => s(`M${(i % 3) * 600 + 40},${540 + i * 58} q40,-12 80,0 t80,0`, C.blanco, 4, { opacity: .6, 'stroke-dasharray': '10 14', ...anim('a-flow', i * .3) })).join('');
      o += [[200, 520], [1100, 520], [1500, 530]].map(([x, y]) => e(x, y, 26, 8, C.nopal) + c(x + 10, y - 6, 6, C.rosa2)).join('');
      o += trajinera(330, 600, .62, C.terracota, '1 · Base de datos', 0) + trajinera(740, 650, .72, C.talavera, '2 · Exploración', .6) + trajinera(1170, 610, .84, C.nopal, '3 · Técnicas', 1.2) + trajinera(1640, 760, 1.04, C.jacaranda, '4 · Evaluación', 1.8);
      return o + particulas(20, 9, 0, 0, 1920, 440, [C.blanco, C.maiz2], .5, [3, 8]); },

    // 05 · panorama de mediodía: azoteas con RAMA, el observatorio de REDMET y el cielo de las bases nuevas
    datos() { let o = cieloDia(220, 520, 660, C.cielo2, C.cielo, '#F1DDC0', '#F1DDC0') + nube(700, 120, .8) + nube(1100, 240, .6, C.blanco, 2);
      o += volcanes(1760, 660, .5, '#C3ADC6', '#B29ABA');
      o += p('M1150,660 C1240,560 1360,540 1440,596 C1480,626 1530,650 1600,660 Z', '#B9A58E') + fuego(1360, 566, .8) + fuego(1400, 580, .55, .5) + humo(1370, 540, .9, '#B8A9A2', .3);
      o += satelite(1500, 160, .8) + s('M1500,214 L1376,540', C.maiz, 4, { 'stroke-dasharray': '6 12', ...anim('a-flow') });
      o += r(0, 660, 1920, 420, '#DCC39C');
      // el cerrito del observatorio
      o += p('M640,1080 L700,720 C760,630 900,596 1000,596 C1100,596 1230,630 1300,710 L1370,1080 Z', C.nopal2) + s('M780,640 L1240,640', C.madera2, 4, { opacity: 0 });
      o += garita(870, 612, 1.05) + anemometro(1000, 600, 1.15) + veleta(1130, 612, 1.1) + termometro(1220, 650, .55);
      // azoteas con estaciones RAMA
      o += edificio(20, 1080, 210, 600, C.terracota2, C.maiz2, 3) + torre(125, 480, 1) + edificio(250, 1080, 170, 500, C.talavera2, C.maiz2, 5) + torre(335, 580, .9, .5) + edificio(440, 1080, 200, 690, C.jacaranda2, C.maiz2, 8) + torre(540, 390, 1.05, 1);
      return o + particulas(30, 41, 0, 0, 1920, 640, [C.blanco, C.maiz2, C.smog], .45, [3, 9]); },

    // 06 · el estudio al atardecer: el calendario de las dos semanas de trabajo
    eda() { let o = r(0, 0, 1920, 1080, '#EBC9A0') + r(0, 0, 1920, 30, '#D9B286');
      const cid = nid('ve');
      o += r(110, 100, 680, 500, C.madera2, 10) + `<clipPath id="${cid}"><rect x="130" y="120" width="640" height="460"/></clipPath>` +
        g(r(130, 120, 640, 460, '#E9A07F') + r(130, 120, 640, 200, '#C99BC4') + r(130, 120, 640, 90, '#A98DC0') + volcanes(520, 600, .48, '#8F6F98', '#7E5F8A', '#F6C6B5') + barrio(120, 790, 580, 6, 30, 90, ['#6E5A7E', '#5E4C70'], C.maiz2, '#4D3F5E', .3), { 'clip-path': `url(#${cid})` }) +
        s('M450,120 V580 M130,350 H770', C.madera2, 12) + r(100, 590, 700, 20, C.madera, 4);
      o += g(s('M880,0 L880,40', C.tinta, 3) + p('M852,40 L908,40 L926,80 L834,80 Z', C.terracota) + c(880, 86, 10, C.maiz2), anim('a-swing', 0, PIV(880, 0)));
      // el corcho con el calendario
      o += r(900, 66, 960, 650, '#C99A62', 14) + r(926, 92, 908, 598, C.crema, 6) + t(1380, 130, 32, 'diciembre 2026 · enero 2027', C.tinta);
      ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((d, i) => { o += t(1000 + i * 126, 176, 24, d, C.gris); });
      const sem = [[14, 15, 16, 17, 18, 19, 20], [21, 22, 23, 24, 25, 26, 27], [28, 29, 30, 31, 1, 2, 3], [4, 5, 6, 7, 8, 9, 10], [11, 12, 13, 14, 15, 16, 17]];
      sem.forEach((w, i) => w.forEach((d, j) => { const x = 942 + j * 126, y = 196 + i * 82;
        const k = i === 0 ? (d >= 15 && d <= 19 ? 's1' : d === 20 ? 'des' : 'n') : i === 1 ? 'des' : i === 2 ? (j < 6 ? 'des' : 'n') : i === 3 ? 's2' : (j === 0 ? 's2' : j === 1 ? 'ent' : 'n');
        const fill = { s1: C.maiz2, des: '#E3DCD6', s2: C.nopal2, ent: C.terracota, n: C.papel }[k];
        o += r(x, y, 116, 72, fill, 8) + t(x + 22, y + 22, 22, d, k === 'ent' ? C.crema : k === 'des' ? C.gris : C.tinta, { 'text-anchor': 'start' });
        if (k === 'ent') o += g(p(dientes(5, 10, 22, -Math.PI / 2), C.maiz2), { transform: `translate(${x + 80},${y + 42})` }); }));
      o += g(s('M960,290 L1800,452', C.gris, 4, { opacity: .5 }) + hand(1380, 360, 52, 'descanso · sin trabajo', C.tinta2), {}) + hand(1380, 418, 30, '20 dic – 2 ene', C.gris);
      o += [[C.maiz2, 'semana 1'], [C.nopal2, 'semana 2'], [C.terracota, 'entrega']].map(([col, txt], i) => r(1000 + i * 260, 618, 30, 30, col, 6) + hand(1086 + i * 260, 634, 32, txt, C.tinta)).join('');
      o += postit(1720, 60, '¡solo 2 semanas!', C.maiz2, 6, 36, 250);
      // escritorio con la laptop
      o += r(0, 890, 1920, 26, C.madera) + r(0, 916, 1920, 164, '#B88A5B') + laptop(1480, 730, 320, 160, [...Array(12)].map((_, i) => { const h = [70, 40, 22, 12, 18, 10, 8, 14, 30, 50, 34, 20][i]; return s(`M${1510 + i * 22},850 V${850 - h}`, C.maiz2, 4) + c(1510 + i * 22, 850 - h, 5, C.maiz2); }).join(''));
      o += maceta(1880, 890, .8) + r(1400, 846, 40, 44, C.crema, 6) + s('M1440,856 q16,8 0,22', C.crema, 5);
      return o + particulas(18, 5, 110, 100, 680, 500, [C.maiz2, C.blanco], .45, [3, 7]); },

    // 07 · el tianguis de herramientas al mediodía
    aprender() { let o = cieloDia(120, 300, 600, C.cielo2, C.cielo, '#F3DDBF', '#F3DDBF') + nube(240, 120, .7) + nube(1300, 80, .6, C.blanco, 2);
      const fach = [C.terracota2, C.maiz2, C.talavera2, C.jacaranda2, C.nopal2, C.rosa2, C.adobe];
      for (let i = 0; i < 10; i++) { const x = -20 + i * 200, h = 300 + (i * 53) % 120; o += r(x, 760 - h, 200, h, fach[i % fach.length]) + r(x, 760 - h, 200, 14, 'rgba(42,35,64,.15)') + r(x + 30, 760 - h + 50, 50, 70, C.crema, 4) + r(x + 120, 760 - h + 50, 50, 70, C.crema, 4) + r(x + 24, 760 - h + 120, 62, 8, C.tinta2) + r(x + 114, 760 - h + 120, 62, 8, C.tinta2); }
      o += papelPicado(-20, 1940, 60, 20, [C.rosa, C.maiz, C.talavera, C.nopal, C.terracota, C.jacaranda], 50);
      o += r(0, 760, 1920, 320, '#CDB89A') + r(0, 760, 1920, 12, '#B9A281');
      o += jacaranda(150, 770, 2);
      o += puesto(520, 770, 400, C.talavera, libros(560, 640, 9, 3) + tarjeta(760, 586, 120, 54, C.crema, 6) + hand(820, 614, 26, 'LSTM'), 'Teoría ML / DL');
      o += puesto(960, 770, 400, C.jacaranda, libros(1000, 640, 7, 8) + tarjeta(1170, 580, 150, 60, C.crema, 6) + s('M1182,628 L1216,604 L1246,616 L1306,588', C.jacaranda, 4), 'Estadística');
      o += puesto(1420, 770, 460, C.nopal, caja(1520, 640, 'PyTorch', 170) + caja(1700, 640, 'pandas', 150) + caja(1610, 580, 'scikit-learn', 170, C.adobe, 20) + caja(1790, 580, 'statsmodels', 170, C.adobe, 20), 'Herramientas');
      o += persona(1380, 1000, 1, C.terracota) + persona(1900, 1010, .95, C.maiz);
      return o + particulas(26, 13, 0, 0, 1920, 700, [C.blanco, C.maiz2, C.rosa2], .45, [3, 8]); },
  };
  return { C, rng, A, D, r, c, e, p, s, g, tr, t, hand, anim, PIV, nid, dientes, sol, nube, edificio, tinaco, barrio, casa, arbol, jacaranda, ahuejote, nopal, maceta, persona, torre, garita, anemometro, veleta, termometro, satelite, coche, humo, fabrica, molecula, tarjeta,
    serie, onda, pos, puntos, flecha, lupa, mapa, grafo, nodo, particulas, volcanes, torreLatino, catedral, papelPicado, toldo, letrero, puesto, caja, libros, trajinera, laptop, fuego, dado, memoria, reloj, curita, postit, svg,
    lugar: id => svg('0 0 1920 1080', lugares[id]()) };
})();
