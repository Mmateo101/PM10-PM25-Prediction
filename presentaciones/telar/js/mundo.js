/* El telar de los datos: un taller textil mexicano en ilustración plana.
   Cada estación es un hilo de urdimbre, el tiempo es la trama que avanza y un dato faltante es un hueco en el tejido.
   Kit de primitivas (devuelven SVG como texto) + los siete lugares del taller, uno por sección.
   Lo animado usa clases CSS (a-sway, a-beat…) que solo corren dentro de un elemento .live. */
window.MUNDO = (() => {
  /* Tintes naturales, planos. */
  const C = {
    tinta: '#2A2320', tinta2: '#4A3F3A', tinta3: '#7A6C63',
    crudo: '#F3EBDD', crudo2: '#E6D9C2', crudo3: '#D3C0A0', blanco: '#FFFDF8',
    anil: '#2B4C7E', anil2: '#5F82B5', anil3: '#A9BFDD',
    grana: '#A8323E', grana2: '#D46A72', grana3: '#EFB3B0',
    cempa: '#E0861A', cempa2: '#F2B54A', cempa3: '#F8D99A',
    musgo: '#5E6E2F', musgo2: '#93A35A', musgo3: '#C9D39B',
    campeche: '#553257', campeche2: '#8A5F86', campeche3: '#C3A5BE',
    madera: '#A06B3F', madera2: '#704626', madera3: '#C99A68',
    barro: '#C56E48', barro2: '#9E4F31', adobe: '#D9A47A', azufre: '#D6BE45',
    piel: '#B57E55', piel2: '#7C4F33', cielo: '#BFD8D6', cielo2: '#9EC3C4', pizarra: '#2F3B33', gis: '#EDE7D9',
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
  const top = (cls, delay = 0) => anim(cls, delay, 'transform-box:fill-box;transform-origin:50% 0');  // pivote arriba al centro (cuelga)

  /* ---------------- cielo y ambiente ---------------- */
  const dientes = (n, ri, re, rot = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? ri : re, a = rot + (i * Math.PI) / n; d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ',' + (rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  const sol = (x, y, rr, col = C.cempa2, col2 = C.cempa, centro = C.cempa3) => tr(x, y, 1, g(p(dientes(16, rr * .82, rr * 1.22), col2) + p(dientes(16, rr * .7, rr, Math.PI / 16), col), anim('a-spin fb')) + c(0, 0, rr * .64, centro));
  const luna = (x, y, rr) => c(x, y, rr * 1.7, C.blanco, { opacity: .07 }) + c(x, y, rr, '#F1E6CC') + c(x - rr * .3, y - rr * .2, rr * .18, '#DDCFAF') + c(x + rr * .35, y + rr * .3, rr * .12, '#DDCFAF');
  const nube = (x, y, k = 1, col = C.blanco, dl = 0) => tr(x, y, k, g([[0, 0, 40], [44, -16, 52], [98, 0, 40], [50, 12, 38]].map(([cx, cy, rr]) => c(cx, cy, rr, col)).join(''), anim('a-cloud', dl)));
  const estrellas = (n, seed, w, h, col = '#FFF3D6', x0 = 0, y0 = 0) => { const q = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = x0 + q() * w, y = y0 + q() * h, z = 1 + q() * 3; o += q() > .8 ? g(c(x, y, z * .8, col), anim('a-blink', q() * 2)) : c(x, y, z * .6, col, { opacity: .45 + q() * .5 }); } return o; };
  const particulas = (n, seed, x, y, w, h, cols = [C.blanco], op = .5, tam = [4, 12]) => { const q = rng(seed); let o = ''; for (let i = 0; i < n; i++) { const xx = x + q() * w, yy = y + q() * h, z = tam[0] + q() * (tam[1] - tam[0]), col = cols[Math.floor(q() * cols.length)], k = Math.floor(q() * 3);
    // fibras: pelusas cortas y curvas, puntos y nudos
    const sh = k === 0 ? c(xx, yy, z / 2.4, col) : k === 1 ? s(`M${xx - z},${yy} q${z / 2},${-z / 1.4} ${z},0 t${z},0`, col, Math.max(1.5, z / 5)) : s(`M${xx},${yy - z / 1.4} q${z / 2},${z / 2} 0,${z * 1.4}`, col, Math.max(1.5, z / 5));
    o += g(sh, { ...anim('a-float fb', q() * 5), opacity: op }); } return o; };

  /* ---------------- el tejido ---------------- */
  // Tela tejida: nc columnas (urdimbre = estaciones) × nr filas (trama = tiempo). hole = [c0,c1,r0,r1] celdas faltantes.
  const tela = (x, y, w, h, o = {}) => {
    const nc = o.nc || 14, nr = o.nr || 10, cw = w / nc, rh = h / nr, gap = o.gap != null ? o.gap : Math.max(.8, Math.min(cw, rh) * .12), rad = Math.min(cw, rh) * .28;
    const warp = o.warp || [C.crudo], weft = o.weft || [C.crudo2], H = o.hole, inH = (i, j) => H && i >= H[0] && i <= H[1] && j >= H[2] && j <= H[3];
    const cell = (i, j, wc, fc) => { const cx = x + i * cw, cy = y + j * rh; return (i + j) % 2 === 0 ? r(cx + gap * 1.5, cy + gap * .25, cw - gap * 3, rh - gap * .5, wc, rad) : r(cx + gap * .25, cy + gap * 1.5, cw - gap * .5, rh - gap * 3, fc, rad); };
    let out = r(x, y, w, h, o.fondo || C.tinta2, o.rx || 0);
    if (H && o.hueco) out += r(x + H[0] * cw, y + H[2] * rh, (H[1] - H[0] + 1) * cw, (H[3] - H[2] + 1) * rh, o.hueco);
    for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) { if (inH(i, j)) continue; out += cell(i, j, o.wcol ? o.wcol(i, j) : warp[i % warp.length], o.fcol ? o.fcol(i, j) : weft[j % weft.length]); }
    if (H) {
      const hx = x + H[0] * cw, hy = y + H[2] * rh, hh = (H[3] - H[2] + 1) * rh, q = rng(H[0] * 7 + H[2] * 13 + 3);
      let fr = '';  // hilos sueltos (deshilachado) en los bordes del hueco
      for (let i = H[0]; i <= H[1]; i++) { const fx = x + i * cw + cw / 2, col = warp[i % warp.length], l1 = rh * (.5 + q() * .7), l2 = rh * (.4 + q() * .6);
        fr += g(s(`M${fx},${hy} q${(q() - .5) * cw},${l1 / 2} ${(q() - .5) * cw * .6},${l1}`, col, Math.max(1.5, cw * .22)), o.vivo ? top('a-swing', q() * 2) : {});
        fr += s(`M${fx},${hy + hh} q${(q() - .5) * cw},${-l2 / 2} ${(q() - .5) * cw * .6},${-l2}`, col, Math.max(1.5, cw * .22)); }
      out += fr;
      if (o.relleno) { let rf = ''; for (let j = H[2]; j <= H[3]; j++) for (let i = H[0]; i <= H[1]; i++) rf += cell(i, j, o.relleno, o.relleno2 || o.relleno); out += g(rf, o.rellenoAnim || {}); }
      if (o.marca) out += r(hx - 6, hy - 6, (H[1] - H[0] + 1) * cw + 12, hh + 12, 'none', 8, { stroke: o.marca, 'stroke-width': Math.max(3, cw * .2), 'stroke-dasharray': `${cw * .6} ${cw * .5}`, ...(o.marcaAnim || {}) });
    }
    return out; };
  const celda = (x, y, w, h, nc, nr, i, j) => ({ x: x + (i + .5) * w / nc, y: y + (j + .5) * h / nr });  // centro de la celda (i,j)
  // Hilos de urdimbre sueltos (verticales)
  const urdimbre = (x, y1, y2, n, gap, cols, w = 3, ex = {}) => [...Array(n)].map((_, i) => s(`M${x + i * gap},${y1} L${x + i * gap},${y2}`, cols[i % cols.length], w, ex)).join('');
  // Madeja colgada de una clavija en (x,y): ~150 de alto a k=1
  const madeja = (x, y, k = 1, col = C.grana, col2 = null) => { const c2 = col2 || 'rgba(0,0,0,.16)';
    let o = s('M0,0 L0,-14', C.madera2, 6) + c(0, -18, 7, C.madera2) + p('M0,0 C-36,16 -40,92 -15,148 Q0,166 15,148 C40,92 36,16 0,0Z', col);
    for (let yy = 30; yy <= 140; yy += 16) { const hw = 32 * Math.sin(Math.PI * Math.min(yy, 148) / 160); o += s(`M${-hw + 2},${yy} Q0,${yy + 9} ${hw - 2},${yy}`, c2, 3); }
    return tr(x, y, k, o + s('M0,10 C-8,60 8,100 0,146', 'rgba(255,255,255,.18)', 5) + r(-20, 20, 40, 11, C.crudo, 5)); };
  const ovillo = (x, y, rr, col, col2 = 'rgba(0,0,0,.18)', cola = true) => { let o = c(x, y, rr, col);
    [-50, 0, 40, 95].forEach((a, i) => { o += g(s(`M${x - rr * .86},${y + (i - 1.5) * rr * .2} Q${x},${y + rr * (.55 - i * .12)} ${x + rr * .86},${y + (i - 1.5) * rr * .2}`, col2, Math.max(1.5, rr * .1)), { transform: `rotate(${a} ${x} ${y})` }); });
    return o + (cola ? s(`M${x + rr * .7},${y + rr * .7} q${rr * .6},${rr * .45} ${rr * 1.3},${rr * .2}`, col, Math.max(2, rr * .12)) : ''); };
  const lanzadera = (x, y, k = 1, col = C.grana) => tr(x, y, k, p('M-70,0 Q-44,-17 0,-17 Q44,-17 70,0 Q44,17 0,17 Q-44,17 -70,0Z', C.madera) + p('M-70,0 Q-44,-17 0,-17 Q44,-17 70,0Z', C.madera3) + r(-32, -7, 64, 14, C.tinta, 6) + r(-24, -6, 48, 12, col, 5) + s('M-24,0 Q-70,10 -120,4', col, 3));
  const aguja = (x1, y1, x2, y2, col = C.tinta2, hilo = null) => { const a = Math.atan2(y2 - y1, x2 - x1); return s(`M${x1},${y1} L${x2},${y2}`, col, 4) + e(x1 + Math.cos(a) * 6, y1 + Math.sin(a) * 6, 4, 2, C.crudo, { transform: `rotate(${a * 180 / Math.PI} ${x1 + Math.cos(a) * 6} ${y1 + Math.sin(a) * 6})` }) + (hilo ? s(`M${x1},${y1} q-30,-24 -60,-4`, hilo, 3) : ''); };
  const nudo = (x, y, rr, col, ex = {}) => g(c(x, y, rr, col) + s(`M${x - rr * .5},${y} a${rr * .5},${rr * .5} 0 1 1 ${rr * .5},${rr * .5}`, 'rgba(0,0,0,.22)', Math.max(1.5, rr * .16)), ex);
  const hilo = (pts, col, w = 5, ex = {}) => s(pts, col, w, ex);
  const tijeras = (x, y, k = 1, rot = 0) => tr(x, y, k, g(c(-30, 22, 14, 'none', { stroke: C.grana, 'stroke-width': 7 }) + c(-30, -22, 14, 'none', { stroke: C.grana, 'stroke-width': 7 }) + p('M-18,14 L60,-4 L62,2 Z', C.tinta3) + p('M-18,-14 L60,4 L62,-2 Z', C.tinta2) + c(10, 0, 4, C.tinta), { transform: `rotate(${rot})` }));
  const polilla = (x, y, k = 1) => tr(x, y, k, g(e(-16, -4, 18, 11, C.crudo3), anim('a-flap fb')) + g(e(16, -4, 18, 11, C.crudo3), anim('a-flap fb', .1)) + e(0, 0, 5, 14, C.tinta3) + s('M-3,-12 l-6,-10 M3,-12 l6,-10', C.tinta3, 2));
  const canasta = (x, y, w, h, col = C.madera3, col2 = C.madera) => { let o = p(`M${x},${y} L${x + w},${y} L${x + w - w * .1},${y + h} L${x + w * .1},${y + h}Z`, col);
    for (let i = 1; i < 6; i++) o += s(`M${x + w * .04 * i / 2},${y + h * i / 6} L${x + w - w * .04 * i / 2},${y + h * i / 6}`, col2, 3); for (let i = 1; i < 9; i++) o += s(`M${x + w * i / 9},${y} L${x + w * .1 + (w * .8) * i / 9},${y + h}`, col2, 2, { opacity: .6 });
    return o + r(x - 6, y - 8, w + 12, 12, col2, 6); };
  const flecha = (x1, y1, x2, y2, col = C.tinta, w = 6, ex = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16;
    return s(`M${x1},${y1} L${hx},${hy}`, col, w, ex) + p(`M${x2},${y2} L${hx + Math.sin(a) * 10},${hy - Math.cos(a) * 10} L${hx - Math.sin(a) * 10},${hy + Math.cos(a) * 10}Z`, col); };
  // cinta del calendario: segmentos tejidos (trabajo) y urdimbre desnuda (descanso)
  const cinta = (x, y, w, h, segs) => { let o = '', xx = x; const tot = segs.reduce((a, b) => a + b.f, 0);
    segs.forEach(sg => { const sw = w * sg.f / tot;
      if (sg.tipo === 'hilos') o += r(xx, y, sw, h, sg.fondo || 'rgba(0,0,0,.08)') + urdimbre(xx + 8, y - 6, y + h + 6, Math.floor((sw - 8) / 16) + 1, 16, [C.crudo3], 3);
      else o += tela(xx, y, sw, h, { nc: Math.max(2, Math.round(sw / 18)), nr: Math.max(2, Math.round(h / 18)), warp: [sg.col, sg.col2 || sg.col], weft: [sg.col2 || C.crudo, sg.col], fondo: C.tinta2 });
      xx += sw; });
    return o; };

  /* ---------------- gente y objetos del taller ---------------- */
  const gente = (x, y, k = 1, o = {}) => { const ropa = o.ropa || C.anil, piel = o.piel || C.piel, pelo = o.pelo || C.tinta, banda = o.banda || C.cempa2;
    return tr(x, y, k, p('M-30,0 L-23,-70 Q0,-82 23,-70 L30,0 Z', ropa) + r(-25, -58, 50, 8, banda, 2) + r(-23, -40, 46, 5, banda, 2, { opacity: .7 }) + r(-8, -92, 16, 18, piel) + c(0, -108, 21, piel) +
      p('M-22,-108 Q-23,-134 0,-132 Q23,-134 22,-108 Q14,-124 0,-122 Q-14,-124 -22,-108Z', pelo) + (o.trenza ? s('M16,-104 Q30,-78 22,-48', pelo, 8) + c(22, -46, 4, o.trenza) : '') + (o.brazo ? s(o.brazo, piel, 10) : '')); };
  const espalda = (x, y, k = 1, ropa = C.anil, pelo = C.tinta) => tr(x, y, k, p('M-50,0 Q-48,-60 0,-66 Q48,-60 50,0Z', ropa) + c(0, -86, 28, pelo) + r(-10, -66, 20, 10, pelo));
  const papelPicado = (x1, x2, y, comba, cols, seed = 1) => { const q = rng(seed), n = Math.floor((x2 - x1) / 74); let o = s(`M${x1},${y} Q${(x1 + x2) / 2},${y + comba * 2} ${x2},${y}`, C.tinta2, 3);
    for (let i = 0; i < n; i++) { const tt = (i + .5) / n, fx = x1 + (x2 - x1) * tt, fy = y + 4 * comba * tt * (1 - tt), col = cols[i % cols.length], w = 56, h = 70;
      let f = p(`M${fx - w / 2},${fy} H${fx + w / 2} V${fy + h - 8} l-7,8 l-7,-8 l-7,8 l-7,-8 l-7,8 l-7,-8 l-7,8 l-7,-8 Z`, col);
      f += c(fx, fy + 24, 8, 'rgba(255,255,255,.55)') + p(`M${fx - 16},${fy + 44} l6,-8 l6,8 l-6,8Z M${fx + 4},${fy + 44} l6,-8 l6,8 l-6,8Z`, 'rgba(255,255,255,.55)') + r(fx - 20, fy + 8, 40, 4, 'rgba(255,255,255,.45)');
      o += g(f, top('a-swing', q() * 3)); }
    return o; };
  const maceta = (x, y, k = 1, tipo = 'agave') => { let pl = '';
    if (tipo === 'agave') pl = [[-60, -90, C.musgo], [-30, -130, C.musgo2], [0, -150, C.musgo], [30, -130, C.musgo2], [60, -90, C.musgo]].map(([dx, dy, col]) => p(`M-10,-50 Q${dx * .5},${dy * .6} ${dx},${dy} Q${dx * .3},${dy * .4} 10,-50Z`, col)).join('');
    else pl = [[0, -110, 34, 46], [-34, -160, 24, 32], [30, -165, 26, 34], [4, -200, 18, 24]].map(([dx, dy, rx, ry], i) => e(dx, dy, rx, ry, i % 2 ? C.musgo2 : C.musgo) + c(dx - 6, dy - 6, 2.5, C.crudo) + c(dx + 8, dy + 6, 2.5, C.crudo)).join('');
    return tr(x, y, k, pl + p('M-50,-60 L50,-60 L38,0 L-38,0Z', C.barro) + r(-56, -70, 112, 16, C.barro2, 4) + s('M-40,-34 H40', C.cempa2, 4)); };
  const arco = (x, y, w, h, col) => p(`M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h}Z`, col);
  const lampara = (x, y, largo, k = 1) => g(tr(x, y, k, s(`M0,0 L0,${largo}`, C.tinta, 3) + p(`M-150,${largo + 620} L-36,${largo + 40} L36,${largo + 40} L150,${largo + 620}Z`, C.cempa3, { opacity: .14 }) + p(`M-40,${largo + 40} L-18,${largo} L18,${largo} L40,${largo + 40}Z`, C.cempa) + e(0, largo + 42, 14, 8, C.cempa3)), top('a-sway'));
  const libro = (x, y, w, h, col, label = '', col2 = 'rgba(255,255,255,.35)', fs = 18, tcol = C.blanco) => r(x, y, w, h, col, 4) + r(x, y + 14, w, 6, col2) + r(x, y + h - 20, w, 6, col2) +
    (label ? t(x + w / 2, y + h / 2, fs, label, tcol, { transform: `rotate(-90 ${x + w / 2} ${y + h / 2})` }) : '');
  const pizarron = (x, y, w, h) => r(x - 16, y - 16, w + 32, h + 32, C.madera2, 8) + r(x, y, w, h, C.pizarra, 4) + r(x + w * .1, y + h - 8, w * .3, 8, C.gis, 3, { opacity: .5 });
  const reloj = (x, y, rr, col = C.crudo) => c(x, y, rr, col) + c(x, y, rr, 'none', { stroke: C.tinta, 'stroke-width': rr * .1 }) + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return c(x + Math.cos(a) * rr * .78, y + Math.sin(a) * rr * .78, rr * .05, C.tinta); }).join('') +
    g(s(`M${x},${y} L${x},${y - rr * .55}`, C.tinta, rr * .09), anim('a-spin', 0, `transform-box:view-box;transform-origin:${x}px ${y}px`)) + g(s(`M${x},${y} L${x + rr * .7},${y}`, C.grana, rr * .07), anim('a-spinf', 0, `transform-box:view-box;transform-origin:${x}px ${y}px`)) + c(x, y, rr * .09, C.tinta);
  const volcan = (x, y, w, h, col = C.campeche2, nieve = C.crudo) => p(`M${x - w / 2},${y} L${x - w * .09},${y - h} L${x + w * .09},${y - h} L${x + w / 2},${y}Z`, col) + p(`M${x - w * .09},${y - h} L${x + w * .09},${y - h} L${x + w * .2},${y - h * .58} L${x + w * .08},${y - h * .68} L${x},${y - h * .56} L${x - w * .1},${y - h * .7} L${x - w * .2},${y - h * .58}Z`, nieve);
  const humo = (x, y, k = 1, col = C.crudo3, dl = 0) => tr(x, y, k, [[0, 0, 18, 0], [16, -30, 24, .4], [-6, -66, 30, .8], [20, -104, 36, 1.2]].map(([cx, cy, rr, d]) => c(cx, cy, rr, col, { ...anim('a-puff fb', dl + d), opacity: .85 })).join(''));
  const satelite = (x, y, k = 1) => tr(x, y, k, g(r(-20, -26, 40, 52, C.crudo, 6) + r(-14, -18, 28, 10, C.anil3, 2) + r(-112, -16, 84, 32, C.anil, 3) + r(28, -16, 84, 32, C.anil, 3) +
    [-98, -80, -62, -44].map(xx => r(xx, -16, 2, 32, C.anil3)).join('') + [42, 60, 78, 96].map(xx => r(xx, -16, 2, 32, C.anil3)).join('') + r(-28, -3, 8, 6, C.tinta) + r(20, -3, 8, 6, C.tinta) + s('M0,26 L0,44', C.tinta, 4) + c(0, 48, 7, C.grana), anim('a-rock fb')));
  const coche = (x, y, k = 1, col = C.anil) => tr(x, y, k, p('M-60,-14 L-48,-40 L30,-40 L48,-14 L64,-12 L64,8 L-64,8 L-64,-12 Z', col) + r(-40, -36, 30, 18, C.cielo, 3) + r(-4, -36, 28, 18, C.cielo, 3) + c(-36, 10, 13, C.tinta) + c(38, 10, 13, C.tinta) + c(-36, 10, 5, C.crudo3) + c(38, 10, 5, C.crudo3));
  const fabrica = (x, y, k = 1) => tr(x, y, k, p('M-120,0 L-120,-90 L-70,-60 L-70,-90 L-20,-60 L-20,-90 L30,-60 L30,0 Z', C.tinta3) + r(40, -190, 34, 190, C.barro) + r(40, -190, 34, 16, C.barro2) + r(-104, -40, 22, 22, C.cempa3, 2) + r(-54, -40, 22, 22, C.cempa3, 2) + humo(57, -210, 1));
  const tarjeta = (x, y, w, h, col = C.crudo, rx = 14) => r(x, y + 7, w, h, 'rgba(42,35,32,.16)', rx) + r(x, y, w, h, col, rx);
  const serie = (x, y, w, h, ys, col = C.tinta, sw = 5, ex = {}) => s(ys.map((v, i) => (i ? 'L' : 'M') + (x + (w * i) / (ys.length - 1)).toFixed(1) + ',' + (y + h / 2 - v * h / 2).toFixed(1)).join(''), col, sw, ex);
  const onda = (n, seed = 3, amp = 1) => { const q = rng(seed); let a = 0; return [...Array(n)].map((_, i) => { a = .7 * a + (q() - .5) * .9; return Math.max(-1, Math.min(1, (Math.sin(i * .35) * .5 + a * .6) * amp)); }); };
  let lupaN = 0;
  const lupa = (x, y, rr, inner = '', col = C.tinta) => { const id = 'lpt' + (++lupaN); return g(`<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath>` + g(c(x, y, rr, C.blanco) + inner, { 'clip-path': `url(#${id})` }) + c(x, y, rr, 'none', { stroke: col, 'stroke-width': Math.max(5, rr * .09) }) + s(`M${x + rr * .72},${y + rr * .72} L${x + rr * 1.35},${y + rr * 1.35}`, C.madera2, Math.max(9, rr * .17))); };
  const grafo = (pts, pares, col = C.tinta, w = 4, ex = {}) => pares.map(([a, b]) => s(`M${pts[a][0]},${pts[a][1]} L${pts[b][0]},${pts[b][1]}`, col, w, ex)).join('');
  const piso = (y, col = C.madera, col2 = C.madera2, h = 1080 - y, W = 1920) => r(0, y, W, h, col) + [...Array(Math.ceil(h / 46))].map((_, i) => s(`M0,${y + 30 + i * 46} H${W}`, col2, 3, { opacity: .35 })).join('');
  const viga = (W = 1920, h = 70) => r(0, 0, W, h, C.madera2) + [...Array(Math.ceil(W / 220))].map((_, i) => r(i * 220 + 40, 0, 34, h + 26, C.madera)).join('');
  const svg = (vb, inner) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // telar de cintura visto de lado: poste a la izquierda, tejedora hincada a la derecha. Origen = piso bajo la tejedora.
  const telarCintura = (x, y, k = 1, cols = [C.grana, C.cempa, C.anil, C.musgo2]) => { let o = r(-372, -360, 24, 360, C.madera2) + r(-380, -370, 40, 16, C.madera);
    for (let i = 0; i < 9; i++) o += s(`M-352,${-250 + i * 3} L-60,${-196 + i * 7}`, cols[i % cols.length], 3);
    o += p('M-170,-214 L-60,-196 L-60,-134 L-170,-180Z', C.crudo) + [0, 1, 2, 3, 4].map(i => s(`M${-165 + i * 24},${-206 + i * 3} L${-165 + i * 24},${-176 + i * 8}`, cols[i % cols.length], 7)).join('');
    o += r(-358, -262, 12, 48, C.madera2, 4) + r(-66, -204, 12, 78, C.madera2, 4) + g(r(-250, -228, 10, 60, C.madera, 3), anim('a-beat'));
    o += s('M-60,-198 Q40,-212 62,-150 Q48,-96 -60,-130', C.grana, 9);
    o += e(30, -18, 86, 26, C.anil) + p('M-6,-30 L-18,-150 Q20,-176 58,-150 L70,-30Z', C.crudo) + r(-14, -122, 78, 12, C.grana, 3) + r(-10, -100, 74, 6, C.cempa, 2) + r(12, -176, 18, 20, C.piel) + c(22, -196, 24, C.piel) +
      p('M-2,-196 Q-2,-226 22,-224 Q48,-226 46,-196 Q36,-212 22,-210 Q8,-212 -2,-196Z', C.tinta) + s('M40,-190 Q62,-150 52,-110', C.tinta, 9) + c(52, -106, 5, C.grana) + s('M6,-140 L-56,-166', C.piel, 11) + s('M14,-120 L-56,-140', C.piel, 11);
    return tr(x, y, k, o); };
  // telar vertical de pie: marco, urdimbre multicolor, tela con hueco. Origen = centro del piso. Devuelve [svg, centroHueco]
  const telarVertical = (x, y, w, h, o = {}) => { const W = w, Hh = h, x0 = x - W / 2, y0 = y - Hh, warp = o.warp || [C.grana, C.anil, C.cempa, C.musgo2, C.campeche2, C.crudo3], n = o.n || 16, cx0 = x0 + 70, cw = (W - 140) / n;
    let out = r(x0, y0, 30, Hh, C.madera2) + r(x0 + W - 30, y0, 30, Hh, C.madera2) + r(x0 - 20, y0, W + 40, 30, C.madera) + r(x0 - 20, y - 70, W + 40, 34, C.madera) + r(x0 - 40, y - 16, 90, 16, C.madera2, 4) + r(x0 + W - 50, y - 16, 90, 16, C.madera2, 4);
    out += urdimbre(cx0 + cw / 2, y0 + 30, y - 70, n, cw, warp, Math.max(3, cw * .2));
    const ty = y0 + Hh * (o.ty || .32), th = Hh * (o.th || .36), nr = o.nr || 12;
    out += tela(cx0, ty, cw * n, th, { nc: n, nr, warp, weft: o.weft || [C.crudo, C.crudo2, C.crudo, C.cempa3], hole: o.hole, hueco: o.hueco || C.tinta2, vivo: true, fondo: C.tinta2, marca: o.marca, marcaAnim: anim('a-flow') });
    out += g(r(cx0 - 30, ty - 40, cw * n + 60, 16, C.madera3, 6), anim('a-beat')) + r(cx0 - 20, ty - 120, cw * n + 40, 10, C.madera, 4) + [...Array(n)].map((_, i) => s(`M${cx0 + cw * (i + .5)},${ty - 116} L${cx0 + cw * (i + .5)},${ty - 60}`, C.tinta3, 2)).join('');
    const hc = o.hole ? { x: cx0 + cw * (o.hole[0] + o.hole[1] + 1) / 2, y: ty + th / nr * (o.hole[2] + o.hole[3] + 1) / 2 } : null;
    return [out, hc]; };

  /* ---------------- los siete lugares del taller (1920×1080) ---------------- */
  const lugares = {
    // 01 · el patio de día: la mesa donde nos organizamos
    hic() { let o = r(0, 0, 1920, 1080, C.cielo) + r(0, 0, 1920, 120, C.cielo2) + sol(1720, 110, 64) + nube(240, 90, 1, C.blanco) + nube(1180, 60, .75, C.blanco, 1.5);
      o += r(0, 230, 1920, 590, C.adobe) + r(0, 214, 1920, 26, C.barro2) + r(0, 240, 1920, 12, 'rgba(0,0,0,.08)') + r(0, 740, 1920, 80, C.barro, 0, { opacity: .55 });
      o += arco(90, 330, 250, 490, C.barro2) + arco(110, 350, 210, 470, '#6E3826') + maceta(215, 820, 1.25, 'agave');
      o += arco(1420, 330, 230, 490, C.barro2) + arco(1440, 350, 190, 470, '#6E3826');
      // calendario bordado de juntas
      o += tarjeta(360, 300, 250, 220, C.crudo, 10) + r(360, 300, 250, 40, C.grana, 10) + r(360, 326, 250, 14, C.grana) + [...Array(15)].map((_, i) => { const x = 380 + (i % 5) * 44, y = 356 + Math.floor(i / 5) * 48, on = [1, 3, 6, 8, 11, 13].includes(i);
        return r(x, y, 34, 36, on ? C.cempa2 : C.crudo2, 5) + (on ? s(`M${x + 6},${y + 6} L${x + 28},${y + 30} M${x + 28},${y + 6} L${x + 6},${y + 30}`, C.grana, 4, anim('a-blink', i * .2)) : ''); }).join('') + hand(485, 550, 36, '3 juntas / semana', C.tinta2);
      // repisa con ovillos
      o += r(700, 340, 300, 16, C.madera2, 4) + ovillo(740, 312, 28, C.grana, undefined, false) + ovillo(800, 316, 24, C.cempa, undefined, false) + ovillo(856, 312, 28, C.anil, undefined, false) + ovillo(914, 316, 24, C.musgo2, undefined, false) + ovillo(966, 314, 26, C.campeche2, undefined, false);
      // la gente detrás de la mesa
      o += gente(650, 712, 1.9, { ropa: C.anil, banda: C.cempa2, trenza: C.grana, brazo: 'M14,-60 L60,-84' }) + gente(1380, 712, 1.9, { ropa: C.musgo, banda: C.grana2, pelo: C.tinta2 }) + gente(1180, 712, 1.75, { ropa: C.grana, banda: C.cempa3, trenza: C.cempa });
      // mesa larga
      o += r(560, 620, 960, 28, C.madera2, 6) + r(570, 606, 940, 22, C.madera, 6) + r(600, 648, 26, 180, C.madera2) + r(1450, 648, 26, 180, C.madera2);
      // laptop con tablero de tareas (GitHub)
      o += p('M700,604 L940,604 L960,614 L680,614Z', C.tinta2) + r(712, 446, 216, 156, C.tinta, 10) + r(722, 456, 196, 136, '#F6F1E6', 6) + [0, 1, 2].map(i => r(730 + i * 64, 464, 56, 10, [C.grana2, C.cempa2, C.musgo2][i], 3) + [0, 1, 2].slice(0, 3 - i).map(j => r(732 + i * 64, 482 + j * 30, 52, 24, C.crudo2, 4)).join('')).join('') +
        g(r(734, 486, 48, 20, C.cempa, 4), anim('a-hop', 0, '--hx:64px')) + hand(820, 432, 34, 'GitHub', C.tinta2);
      // papeles (Zotero) y canasta con ovillos
      o += [0, 1, 2, 3].map(i => g(r(1000 + i * 4, 590 - i * 12, 130, 14, [C.crudo, C.crudo2][i % 2], 2, { transform: `rotate(${(i % 2 ? 2 : -2)} 1065 ${596 - i * 12})` }))).join('') + r(1006, 520, 118, 30, C.crudo, 3) + s('M1018,530 h80 M1018,540 h60', C.tinta3, 3) + hand(1066, 498, 32, 'Zotero', C.tinta2);
      o += canasta(1230, 570, 160, 40) + ovillo(1265, 560, 22, C.grana, undefined, false) + ovillo(1310, 556, 24, C.anil, undefined, false) + ovillo(1355, 560, 20, C.cempa, undefined, false);
      // piso de barro
      o += r(0, 820, 1920, 260, C.barro) + [...Array(6)].map((_, i) => s(`M0,${860 + i * 46} H1920`, C.barro2, 3, { opacity: .45 })).join('') + [...Array(16)].map((_, i) => s(`M${i * 130 + (i % 2) * 40},820 L${i * 130 - 140},1080`, C.barro2, 3, { opacity: .3 })).join('');
      // telar de cintura amarrado al poste del patio
      o += telarCintura(1710, 940, 1.08);
      o += papelPicado(-20, 1940, 170, 40, [C.grana, C.cempa, C.anil, C.musgo2, C.campeche2, C.grana2], 4);
      return o + particulas(36, 7, 0, 260, 1920, 700, [C.crudo, C.cempa3], .55, [6, 16]); },

    // 02 · la pared de los tejidos rotos: lo que le falta a lo que existe
    prob() { let o = r(0, 0, 1920, 1080, '#EADFC8') + [...Array(30)].map((_, i) => { const q = rng(i + 3); return e(q() * 1920, q() * 780, 60 + q() * 120, 30 + q() * 50, '#E2D4B8', { opacity: .6 }); }).join('');
      o += p('M0,0 L560,0 L1380,820 L640,820Z', '#FFF7E6', { opacity: .35 }) + r(0, 760, 1920, 60, C.grana) + r(0, 754, 1920, 8, C.grana2);
      o += piso(820, C.madera, C.madera2);
      const yR = x => { const tt = (x - 40) / 1840; return 140 + 150 * tt * (1 - tt); };
      o += s(`M40,140 Q960,215 1880,140`, C.tinta2, 5) + c(40, 140, 9, C.tinta) + c(1880, 140, 9, C.tinta);
      const T = [
        { x: 230, w: 290, h: 400, warp: [C.grana, C.grana2], weft: [C.crudo, C.crudo2], hole: [4, 6, 6, 9] },
        { x: 590, w: 280, h: 440, warp: [C.anil, C.anil2, C.crudo], weft: [C.crudo, C.anil3], hole: [2, 4, 3, 5] },
        { x: 950, w: 300, h: 380, warp: [C.cempa, C.cempa2], weft: [C.grana, C.crudo], hole: [6, 8, 7, 10] },
        { x: 1310, w: 280, h: 420, warp: [C.musgo, C.musgo2, C.crudo], weft: [C.crudo2, C.musgo3], hole: [1, 3, 9, 11] },
        { x: 1670, w: 300, h: 400, warp: [C.campeche, C.campeche2, C.cempa2], weft: [C.crudo, C.campeche3], hole: [4, 7, 4, 8] },
      ];
      T.forEach((d, i) => { const y0 = yR(d.x) + 6, x0 = d.x - d.w / 2;
        o += g(tela(x0, y0, d.w, d.h, { nc: 10, nr: 14, warp: d.warp, weft: d.weft, hole: d.hole, hueco: '#D8C9AC', fondo: C.tinta2, vivo: true }) +
          urdimbre(x0 + 12, y0 + d.h, y0 + d.h + 30, 10, (d.w - 24) / 9, d.warp, 4) + r(x0 + 18, y0 - 14, 16, 30, C.madera, 3) + r(x0 + d.w - 34, y0 - 14, 16, 30, C.madera, 3), anim('a-sway', i * .7, 'transform-box:fill-box;transform-origin:50% 0')); });
      o += tr(760, 330, 1, g(polilla(0, 0, 1.4), anim('a-glide', 0, '--gx:-160px;--gy:90px')));
      o += canasta(1640, 900, 200, 110) + ovillo(1690, 890, 34, C.grana, undefined, false) + ovillo(1760, 884, 38, C.anil, undefined, false) + tijeras(1500, 1000, 1.2, -20);
      return o + particulas(26, 5, 0, 0, 1920, 760, [C.crudo3, C.tinta3], .45, [6, 14]); },

    // 03 · el telar grande: tres madejas convergen en el hueco de PM10
    preg() { let o = r(0, 0, 1920, 1080, '#E8CFA0') + viga() + p('M1520,120 L1800,120 L1400,880 L900,880Z', '#FFF3D6', { opacity: .3 });
      o += arco(1560, 110, 230, 300, '#BFD8D6') + r(1560, 300, 230, 110, C.cielo2) + s('M1675,110 V410 M1560,260 H1790', C.madera2, 8) + r(1545, 406, 260, 18, C.madera2, 4);
      o += piso(880, C.madera, C.madera2);
      const [lv, hc] = telarVertical(1450, 880, 660, 760, { n: 16, nr: 12, ty: .34, th: .34, hole: [7, 9, 4, 7], hueco: C.tinta, marca: C.grana });
      o += lv;
      o += r(130, 120, 780, 20, C.madera, 6) + [270, 520, 770].map(x => r(x - 6, 138, 12, 20, C.madera2, 3)).join('');
      const M3 = [[270, C.grana, 'contaminantes'], [520, C.anil, 'estaciones'], [770, C.cempa, 'tiempo']];
      M3.forEach(([x, col, lab], i) => { o += madeja(x, 176, 1.45, col) + hand(x, 440, 42, lab, col);
        const d = `M${x},${396} C${x + 160},${560 - i * 40} ${hc.x - 460},${hc.y + 40 - i * 60} ${hc.x - 30 + i * 30},${hc.y}`;
        o += s(d, col, 7) + s(d, C.crudo, 3, { 'stroke-dasharray': '6 22', ...anim('a-flow', i * .3) }); });
      o += hand(hc.x, hc.y - 170, 54, 'PM10', C.grana) + flecha(hc.x, hc.y - 138, hc.x, hc.y - 70, C.grana, 6);
      return o + particulas(34, 11, 900, 120, 900, 760, [C.crudo, C.cempa3], .5, [5, 12]); },

    // 04 · el mostrador de pedidos: lo que nos comprometemos a entregar
    obj() { let o = r(0, 0, 1920, 1080, C.anil3) + r(0, 0, 1920, 60, C.anil2) + r(0, 540, 1920, 100, C.anil2, 0, { opacity: .5 });
      // estantes con telas dobladas
      o += [180, 330, 480].map(y => r(100, y, 860, 18, C.madera2, 4)).join('');
      const q = rng(4); [180, 330, 480].forEach(y => { let x = 120; while (x < 920) { const w = 80 + q() * 50, n = 2 + Math.floor(q() * 3), col = [C.grana, C.cempa, C.musgo2, C.campeche2, C.anil, C.crudo][Math.floor(q() * 6)];
        for (let k = 0; k < n; k++) o += r(x, y - (k + 1) * 26, w, 24, k % 2 ? col : C.crudo2, 5) + s(`M${x + 6},${y - (k + 1) * 26 + 12} H${x + w - 6}`, k % 2 ? C.crudo : col, 3, { 'stroke-dasharray': '6 6' }); x += w + 14; } });
      // puerta a la calle, de día
      o += r(1560, 110, 280, 520, C.madera2, 8) + r(1580, 130, 240, 500, '#F6E7C4') + r(1580, 470, 240, 160, C.adobe) + sol(1760, 200, 40) + maceta(1650, 630, .9, 'nopal');
      // tendedero de pedidos
      o += s('M990,150 Q1260,210 1530,150', C.tinta2, 4);
      const tk = [[1060, 190, 150, 190, C.grana, ''], [1190, 196, 96, 130, C.cempa, '1'], [1290, 198, 96, 130, C.musgo, '2'], [1390, 196, 96, 130, C.anil, '3'], [1490, 186, 96, 130, C.campeche, '4']];
      tk.forEach(([x, y, w, h, col, n], i) => { o += g(tarjeta(x - w / 2, y, w, h, C.crudo, 8) + r(x - w / 2, y, w, 14, col, 8) + r(x - 8, y - 12, 16, 26, C.madera, 3) +
        (n ? t(x, y + 54, 46, n, col) : t(x, y + 62, 38, '★', col) + hand(x, y + 112, 30, 'general', C.tinta2)) + s(`M${x - w / 2 + 16},${y + h - 40} h${w - 32} M${x - w / 2 + 16},${y + h - 22} h${w - 50}`, C.crudo3, 4), top('a-swing', i * .4)); });
      o += hand(1260, 112, 46, 'pedidos', C.anil);
      // mostrador con greca bordada
      o += r(0, 640, 1920, 440, C.madera) + r(0, 620, 1920, 34, C.madera2, 4) + [...Array(24)].map((_, i) => p(`M${i * 80},760 l40,-40 l40,40 l-40,40Z`, i % 2 ? C.cempa2 : C.grana2, { opacity: .6 })).join('') + r(0, 840, 1920, 10, C.madera2);
      o += gente(1250, 640, 1.7, { ropa: C.grana, banda: C.cempa2, trenza: C.anil });
      o += r(1440, 560, 220, 60, C.crudo, 4) + s('M1550,560 V620', C.madera2, 3) + s('M1460,576 h76 M1460,592 h60 M1566,576 h76 M1566,592 h60', C.crudo3, 3);
      o += tr(1760, 620, 1, p('M-30,0 Q-30,-50 0,-56 Q30,-50 30,0Z', C.cempa) + r(-36, -6, 72, 8, C.madera2, 3) + c(0, -62, 7, C.cempa2));
      return o + particulas(20, 9, 960, 100, 900, 500, [C.blanco], .5, [5, 10]); },

    // 05 · el almacén de madejas, con luz de tarde
    var() { let o = r(0, 0, 1920, 1080, '#B87448') + r(0, 0, 1920, 90, '#8E5232');
      o += r(1500, 70, 300, 230, '#F6B26B') + c(1700, 240, 60, C.cempa2) + r(1500, 230, 300, 70, '#E98F55') + s('M1600,70 V300 M1700,70 V300', C.madera2, 8) + r(1490, 60, 320, 250, 'none', 6, { stroke: C.madera2, 'stroke-width': 16 });
      o += p('M1500,300 L1800,300 L1180,1080 L560,1080Z', '#FFD9A0', { opacity: .2 });
      o += piso(840, C.madera2, '#4E301A');
      const est = (x0, x1, lab, cols) => { let s2 = r(x0, 110, 16, 730, C.madera2) + r(x1 - 16, 110, 16, 730, C.madera2) + r(x0 - 10, 130, x1 - x0 + 20, 18, C.madera) + r(x0 - 10, 420, x1 - x0 + 20, 18, C.madera) + r(x0 - 10, 720, x1 - x0 + 20, 18, C.madera);
        s2 += tarjeta((x0 + x1) / 2 - 110, 40, 220, 64, C.crudo, 10) + t((x0 + x1) / 2, 74, 40, lab, C.tinta);
        const row1 = cols.slice(0, Math.ceil(cols.length / 2)), row2 = cols.slice(Math.ceil(cols.length / 2));
        [[row1, 160], [row2, 450]].forEach(([rw, y]) => rw.forEach((col, i) => { const x = x0 + (x1 - x0) * (i + 1) / (rw.length + 1); s2 += g(madeja(x, y, 1.25, col), top('a-sway', i * .6 + y / 300)); }));
        return s2; };
      o += est(100, 820, 'RAMA', [C.grana, C.grana2, C.madera3, C.cempa2, C.tinta3, C.azufre, C.anil2]);
      o += est(900, 1440, 'REDMET', [C.barro, C.anil3, C.crudo3, C.musgo2, C.campeche2, C.cempa3]);
      // madejas recién llegadas
      o += r(1530, 800, 330, 120, C.madera3, 6) + s('M1530,840 H1860 M1530,880 H1860', C.madera, 4) + ovillo(1580, 780, 34, C.grana3, undefined, false) + ovillo(1650, 772, 38, C.musgo3, undefined, false) + ovillo(1730, 778, 34, C.anil3, undefined, false) + ovillo(1805, 776, 36, C.cempa3, undefined, false) +
        g(ovillo(1700, 720, 30, C.campeche3, undefined, false), anim('a-bob')) + hand(1700, 960, 42, 'recién llegadas', C.crudo);
      return o + particulas(60, 13, 700, 300, 1100, 700, [C.cempa3, C.crudo], .55, [4, 10]); },

    // 06 · la mesa de inspección: lo que sigue (12 de enero)
    eda() { let o = r(0, 0, 1920, 1080, '#D9DFD5') + r(0, 0, 1920, 80, '#C2CABF');
      o += r(110, 100, 440, 380, C.madera2, 8) + r(128, 118, 404, 344, '#CFE0EA') + nube(200, 230, .7, C.blanco) + nube(370, 170, .55, C.blanco, 2) + s('M330,118 V462 M128,290 H532', C.madera2, 10);
      o += p('M128,462 L532,462 L900,1000 L300,1000Z', '#FFFFFF', { opacity: .18 });
      // calendario bordado: 2 semanas tejidas, descanso sin tejer
      o += tarjeta(1040, 70, 820, 280, C.crudo, 14) + r(1056, 86, 788, 248, 'none', 10, { stroke: C.grana2, 'stroke-width': 4, 'stroke-dasharray': '10 8' });
      o += cinta(1090, 150, 720, 100, [{ f: 2.2, col: C.cempa, col2: C.cempa3 }, { f: 3.2, tipo: 'hilos' }, { f: 2.6, col: C.musgo, col2: C.musgo3 }, { f: .9, col: C.grana, col2: C.grana3 }]);
      o += hand(1180, 128, 34, '15–19 dic', C.cempa) + hand(1400, 128, 34, '20 dic – 2 ene', C.tinta3) + hand(1625, 128, 34, '4–11 ene', C.musgo) + hand(1790, 128, 34, '12 ene', C.grana) + t(1790, 215, 46, '★', C.crudo, anim('a-blink'));
      o += hand(1450, 312, 50, 'solo 2 semanas de trabajo', C.grana);
      // mesa de luz inclinada con la tela inspeccionada
      o += r(560, 640, 1360, 30, C.madera2, 4) + r(580, 670, 26, 410, C.madera2) + r(1860, 670, 26, 410, C.madera2);
      o += p('M760,640 L1820,640 L1760,560 L820,560Z', C.madera3) + tela(840, 370, 900, 180, { nc: 24, nr: 8, warp: [C.anil, C.anil2, C.crudo, C.grana2], weft: [C.crudo, C.crudo2], hole: [5, 7, 2, 4], hueco: '#F6F2E2', marca: C.grana, marcaAnim: anim('a-flow') });
      // más huecos sobre la misma tela (celdas de 37.5 × 31.25)
      [[1402.5, 460, 75, 45], [1590, 392.5, 37.5, 67.5]].forEach(([x, y, w, h], i) => { o += r(x, y, w, h, '#F6F2E2') + r(x - 8, y - 8, w + 16, h + 16, 'none', 8, { stroke: C.grana, 'stroke-width': 5, 'stroke-dasharray': '12 10', ...anim('a-flow', .4 * (i + 1)) }); });
      o += r(820, 552, 940, 14, C.cempa2, 4) + [...Array(24)].map((_, i) => s(`M${830 + i * 39},552 v${i % 5 ? 6 : 12}`, C.tinta2, 2)).join('');
      o += g(lupa(1120, 460, 96, tela(1010, 360, 220, 200, { nc: 6, nr: 5, warp: [C.anil, C.anil2, C.crudo, C.grana2], weft: [C.crudo, C.crudo2], hole: [2, 3, 2, 3], hueco: '#F6F2E2' }), C.tinta), anim('a-glide', 0, '--gx:300px;--gy:30px'));
      o += hand(680, 520, 44, 'siguiente paso', C.tinta2);
      return o + particulas(20, 19, 0, 0, 1920, 700, [C.blanco, C.crudo3], .5, [5, 10]); },

    // 07 · la escuela de tejido, de noche
    apr() { let o = r(0, 0, 1920, 1080, '#2C2740') + r(0, 0, 1920, 60, '#221E33');
      o += r(110, 110, 340, 360, C.madera2, 8) + r(126, 126, 308, 328, '#18203A') + estrellas(26, 3, 300, 320, '#FFF3D6', 130, 130) + luna(360, 210, 36) + s('M280,126 V454 M126,290 H434', C.madera2, 10);
      o += pizarron(1080, 130, 740, 380);
      const G = C.gis, L = (d, w = 4, ex = {}) => s(d, G, w, { opacity: .85, ...ex });
      o += L('M1130,330 h110 v-80 h-110 Z') + L('M1240,290 C1300,250 1300,200 1240,215', 4) + hand(1185, 294, 34, 'GRU', G) + flecha(1100, 290, 1128, 290, G, 4) + flecha(1242, 290, 1290, 290, G, 4);
      o += [1340, 1370, 1400, 1430, 1460, 1490, 1520].map((x, i) => L(`M${x},420 V${420 - [90, 60, 40, 24, 50, 34, 18][i]}`, 8)).join('') + L('M1320,420 H1540', 3) + hand(1430, 450, 30, 'ACF', G);
      o += [[1640, 200], [1740, 240], [1660, 320], [1770, 360]].map(([x, y], i, a) => (i ? L(`M${a[0][0]},${a[0][1]} L${x},${y}`, 3) : '') + c(x, y, 12, 'none', { stroke: G, 'stroke-width': 4 })).join('') + L('M1740,240 L1770,360 M1660,320 L1770,360', 3);
      o += hand(1180, 440, 40, '50-250-1', C.cempa3);
      // librero
      o += r(510, 150, 400, 500, C.madera2, 6) + [270, 400, 530].map(y => r(526, y, 368, 12, C.madera)).join('');
      const q = rng(9); [[170, 270], [300, 400], [430, 530]].forEach(([y0, y1]) => { let x = 532; while (x < 880) { const w = 18 + q() * 16, h = (y1 - y0) * (.6 + q() * .35); o += r(x, y1 - h, w, h, [C.grana, C.cempa, C.anil2, C.musgo2, C.campeche2, C.crudo2][Math.floor(q() * 6)], 3); x += w + 3; } });
      o += r(530, 552, 340, 90, C.madera, 4) + ovillo(600, 600, 26, C.grana, undefined, false) + ovillo(680, 604, 22, C.cempa, undefined, false);
      o += lampara(960, 60, 200, 1);
      o += piso(820, '#3A2F2A', '#2A211C');
      o += r(780, 760, 460, 22, C.madera, 4) + r(800, 782, 18, 240, C.madera2) + r(1200, 782, 18, 240, C.madera2) + tela(860, 640, 300, 120, { nc: 12, nr: 5, warp: [C.grana, C.cempa, C.anil2], weft: [C.crudo, C.crudo2], hole: [5, 6, 1, 3], hueco: '#3A2F2A' }) + lanzadera(1010, 600, .8, C.cempa);
      o += espalda(1480, 900, 1.7, C.grana, C.tinta) + espalda(1720, 910, 1.6, C.musgo, '#3A2A22') + r(1380, 900, 460, 180, C.madera2);
      return o + particulas(22, 29, 700, 300, 600, 600, [C.cempa3], .4, [3, 7]); },
  };
  return { C, rng, A, D, r, c, e, p, s, g, tr, t, hand, anim, top, dientes, sol, luna, nube, estrellas, particulas, tela, celda, urdimbre, madeja, ovillo, lanzadera, aguja, nudo, hilo, tijeras, polilla, canasta, flecha, cinta,
    gente, espalda, papelPicado, maceta, arco, lampara, libro, pizarron, reloj, volcan, humo, satelite, coche, fabrica, tarjeta, serie, onda, lupa, grafo, piso, viga, svg, telarCintura, telarVertical,
    lugar: id => svg('0 0 1920 1080', lugares[id]()) };
})();
