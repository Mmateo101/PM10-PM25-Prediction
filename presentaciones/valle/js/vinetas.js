/* Una viñeta por concepto: un pequeño mundo de 600×400 que cuenta la idea sin palabras. */
window.VINETAS = (() => {
  const M = MUNDO, { C, r, c, e, p, s, g, tr, t, hand, anim, D, PIV } = M;
  const cielo = (a = C.cielo, b = '#EAD9BF', y = 290) => r(0, 0, 600, 400, a) + r(0, y, 600, 400 - y, b);
  const piso = (col = C.tinta2, y = 340) => r(0, y, 600, 400 - y, col);
  const papel = (col = C.crema) => r(0, 0, 600, 400, col) + [...Array(8)].map((_, i) => s(`M0,${i * 50 + 25} H600`, '#EFE1C6', 2)).join('');
  const ciudad = (seed = 3, y = 400, cols = [C.jacaranda2, C.talavera2, C.adobe, C.terracota2], hMin = 60, hMax = 150) => { const q = M.rng(seed); let o = '', x = -10; while (x < 610) { const w = 46 + q() * 56, h = hMin + q() * (hMax - hMin); o += M.edificio(x, y, w, h, cols[Math.floor(q() * cols.length)], C.maiz2, Math.floor(q() * 50), '#6A5B78'); x += w + 5; } return o; };
  const est = [[110, 120], [300, 70], [480, 140], [200, 280], [420, 300]], estE = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 3]];
  const S = (n, seed, amp) => M.onda(n, seed, amp);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const nota = (txt, w = 160, col = C.maiz2) => M.postit(600 - w / 2 - 14, 42, txt, col, 4, 26, w);
  const pin = (x, y, col = C.terracota, k = 1) => tr(x, y, k, p('M0,0 C-16,-22 -20,-34 -20,-44 A20,20 0 0 1 20,-44 C20,-34 16,-22 0,0Z', col) + c(0, -44, 8, C.crema));
  const lluvia = (x0, x1, y, n = 8, col = C.talavera) => [...Array(n)].map((_, i) => g(s(`M${x0 + (i * (x1 - x0)) / n},${y} l-6,18`, col, 4), anim('a-rain', (i % 4) * .4))).join('');
  const manga = (x, y, fuerte) => r(x - 4, y, 8, 200, C.tinta) + (fuerte ? p(`M${x + 4},${y + 6} L${x + 104},${y + 18} L${x + 100},${y + 44} L${x + 4},${y + 56}Z`, C.terracota) + s(`M${x + 38},${y + 10} L${x + 38},${y + 52} M${x + 72},${y + 14} L${x + 72},${y + 48}`, C.crema, 8)
    : p(`M${x + 4},${y + 6} L${x + 22},${y + 8} L${x + 26},${y + 92} L${x + 6},${y + 56}Z`, C.terracota));
  const tapa = (y = 170) => g(p(`M60,${y} Q300,${y - 80} 540,${y} Z`, C.terracota2) + r(48, y - 6, 504, 14, C.terracota, 7) + r(270, y - 64, 60, 18, C.tinta2, 9), anim('a-lid'));
  const libro = (col, L = '', R = '') => r(0, 0, 600, 400, '#F3DDBF') + M.toldo(-14, -44, 628, col) + r(0, 330, 600, 70, C.madera) + r(0, 330, 600, 10, C.madera2) +
    p('M300,96 C238,76 140,76 70,94 L70,326 C140,310 238,310 300,330 Z', C.crema) + p('M300,96 C362,76 460,76 530,94 L530,326 C460,310 362,310 300,330 Z', C.blanco) + s('M300,96 V330', C.gris2, 4) + L + R;
  const cajas = (col, list, extra = '') => r(0, 0, 600, 400, '#F3DDBF') + M.toldo(-14, -44, 628, col) + r(0, 330, 600, 70, C.madera) + r(0, 330, 600, 10, C.madera2) + extra + list.map(([x, y, txt, w, sz]) => M.caja(x, y, txt, w, C.madera, sz)).join('');
  const drift = (x, y, inner, dx, dy, dl = 0) => tr(x, y, 1, g(inner, { class: 'a-drift', style: `--dx:${dx}px;--dy:${dy}px;${D(dl)}` }));
  const no2 = (col = C.talavera) => c(0, 0, 9, col) + c(12, -8, 6, C.terracota2) + c(12, 8, 6, C.terracota2);
  const icoStats = (x, y) => [0, 1, 2, 3].map(i => r(x - 30 + i * 16, y + 20 - [14, 30, 44, 24][i], 12, [14, 30, 44, 24][i], C.jacaranda, 2)).join('');
  const icoGrafo = (x, y) => M.grafo([[x - 24, y + 14], [x, y - 20], [x + 24, y + 14]], [[0, 1], [1, 2], [0, 2]], C.tinta, 4) + [[x - 24, y + 14], [x, y - 20], [x + 24, y + 14]].map(([a, b]) => c(a, b, 9, C.talavera)).join('');
  const icoMem = (x, y) => r(x - 26, y - 14, 52, 38, C.nopal, 8) + s(`M${x - 12},${y - 14} C${x - 16},${y - 40} ${x + 16},${y - 40} ${x + 12},${y - 14}`, C.maiz, 5);
  const lolli = (x0, y0, n, hs, dx, col = C.talavera, hi = []) => hs.slice(0, n).map((h, i) => s(`M${x0 + i * dx},${y0} V${y0 - h}`, hi.includes(i) ? C.terracota : col, 4) + c(x0 + i * dx, y0 - h, 5, hi.includes(i) ? C.terracota : col)).join('');

  const V = {
    /* ===== 01 · ¿Qué hicimos? ===== */
    github: () => r(0, 0, 600, 400, '#E7D3B5') + M.tarjeta(36, 30, 528, 336, C.crema, 16) +
      [0, 1, 2].map(i => r(58 + i * 170, 52, 150, 14, [C.terracota, C.maiz, C.nopal][i], 7) + hand(133 + i * 170, 90, 28, ['por hacer', 'en curso', 'hecho'][i], C.tinta2)).join('') +
      [[58, 114], [58, 184], [228, 114], [398, 114], [398, 184]].map(([x, y]) => r(x, y, 150, 58, C.blanco, 8, { stroke: '#E3D4BC', 'stroke-width': 2 }) + r(x + 12, y + 14, 96, 9, C.gris2, 4) + r(x + 12, y + 32, 62, 9, C.gris2, 4)).join('') +
      g(r(58, 254, 150, 58, C.maiz2, 8) + r(70, 268, 96, 9, C.tinta2, 4) + r(70, 286, 60, 9, C.tinta2, 4) + c(186, 283, 11, C.talavera), anim('a-kanban', 0, '--kx:170px')),
    zotero: () => r(0, 0, 600, 400, '#EBD8BC') + r(30, 300, 540, 18, C.madera2) + M.libros(50, 300, 13, 4) + M.tarjeta(400, 140, 150, 150, C.terracota, 14) + t(475, 216, 96, 'Z', C.crema) +
      [0, 1, 2].map(i => tr(100 + i * 22, 80 + i * 10, 1, g(M.tarjeta(-34, -42, 68, 84, C.blanco, 6) + s('M-22,-22 h44 M-22,-6 h44 M-22,10 h30', C.gris2, 5), anim('a-file fb', i * 1.2, `--dx:${375 - i * 22}px;--dy:${136 - i * 10}px`)))).join('') + hand(110, 160, 30, 'papers'),
    juntas: () => r(0, 0, 600, 400, '#F1DCC0') + M.tarjeta(70, 26, 460, 150, C.crema, 14) + [0, 1, 2].map(w => [...Array(7)].map((_, i) => r(92 + i * 62, 40 + w * 44, 50, 36, C.papel, 6)).join('')).join('') +
      [0, 1, 2].map(w => g(c(117 + 2 * 62, 58 + w * 44, 16, 'none', { stroke: C.terracota, 'stroke-width': 5 }), anim('a-pop fb', w * .5))).join('') + hand(300, 212, 34, '1 por semana · 3 juntas', C.terracota) +
      [[150, C.talavera], [230, C.terracota], [310, C.nopal], [390, C.jacaranda], [470, C.maiz]].map(([x, col], i) => M.persona(x, 350, .62, col, i % 2 ? C.piel2 : C.piel)).join('') + r(110, 328, 380, 24, C.madera, 6) + r(130, 352, 12, 48, C.madera2) + r(458, 352, 12, 48, C.madera2),
    ramirez: () => r(0, 0, 600, 400, '#E9D8BD') + M.tarjeta(50, 34, 250, 320, C.crema, 10) + t(175, 66, 24, 'CDMX · 2021', C.tinta) + [0, 1, 2, 3].map(i => r(74, 92 + i * 18, 200 - (i % 2) * 40, 8, C.gris2, 4)).join('') +
      r(74, 176, 202, 150, '#F6EAD3', 6) + M.serie(84, 186, 182, 110, S(24, 3, .8), C.terracota, 4) + M.serie(84, 206, 182, 110, S(24, 5, .6), C.talavera, 4) + hand(120, 314, 22, 'PM10', C.terracota) + hand(200, 314, 22, 'PM2.5', C.talavera) +
      M.edificio(390, 320, 140, 140, C.talavera2, C.maiz2, 4) + M.torre(460, 180, .62) + s('M340,358 H570', C.tinta, 4) + s('M340,348 V368 M570,348 V368', C.tinta, 4) + hand(350, 386, 24, '2005') + hand(555, 386, 24, '2019'),
    rnn3: () => r(0, 0, 600, 400, C.crema) + r(60, 300, 150, 70, C.gris2, 6) + r(225, 240, 150, 130, C.maiz, 6) + r(390, 300, 150, 70, C.gris2, 6) +
      M.memoria(135, 238, .8, C.jacaranda2) + M.memoria(300, 178, .8, C.talavera, .4) + M.memoria(465, 238, .8, C.nopal2, .8) +
      hand(135, 338, 34, 'Elman') + hand(300, 312, 40, 'GRU') + hand(465, 338, 34, 'LSTM') + tr(300, 62, 1, g(p(M.dientes(5, 12, 28, -Math.PI / 2), C.terracota), anim('a-pulse fb'))),
    estad: () => papel() + M.tarjeta(26, 140, 140, 120, C.blanco, 10) + [0, 1, 2].map(i => s(`M40,${168 + i * 28} H152`, C.gris2, 4)).join('') + [0, 1].map(i => s(`M${74 + i * 40},152 V250`, C.gris2, 3)).join('') +
      M.flecha(176, 200, 210, 200, C.tinta, 5) + M.lupa(286, 190, 70, [0, 1, 2, 3, 4, 5].map(i => { const h = [18, 46, 74, 58, 32, 14][i]; return r(236 + i * 17, 236 - h, 14, h, C.talavera2, 2); }).join('') + c(262, 144, 5, C.terracota) + c(290, 134, 5, C.terracota) + c(318, 152, 5, C.terracota)) +
      M.flecha(410, 200, 448, 200, C.tinta, 5) + M.memoria(520, 214, .62, C.talavera) + hand(300, 360, 32, 'primero los datos, luego la técnica'),
    mty: () => r(0, 0, 600, 400, '#F2D3B3') + r(0, 0, 600, 170, '#E9B99A') + M.sol(520, 70, 32) +
      p('M0,300 L90,250 L170,150 L215,110 L250,175 L285,160 L320,95 L360,140 L430,210 L520,250 L600,270 L600,400 L0,400Z', '#9C86A8') + M.barrio(-10, 610, 400, 7, 30, 80, ['#7E6A8E', '#6E5A7E'], C.maiz2, '#4D3F5E', .2) +
      M.tarjeta(24, 24, 250, 130, C.crema, 10) + [...Array(9)].map((_, i) => { const h = [60, 72, 54, 80, 66, 58, 70, 50, 62][i]; return r(42 + i * 25, 130 - h, 18, h, C.terracota2, 3); }).join('') + hand(150, 46, 24, 'PM10 · Monterrey'),
    tda: () => { const q = M.rng(4), pts = [...Array(12)].map((_, i) => { const a = (i / 12) * Math.PI * 2; return [200 + Math.cos(a) * 112 + (q() - .5) * 18, 190 + Math.sin(a) * 92 + (q() - .5) * 18]; });
      return r(0, 0, 600, 400, C.crema) + pts.map(([x, y]) => g(c(x, y, 44, C.talavera2, { opacity: .4 }), anim('a-ball fb'))).join('') + pts.map(([x, y]) => c(x, y, 7, C.tinta)).join('') +
        [[60, 40], [80, 70], [70, 30], [140, 50], [90, 60]].map(([a, w], i) => r(420, 90 + i * 34, w, 14, C.gris, 7)).join('') + r(420, 90 + 5 * 34, 150, 14, C.terracota, 7) + hand(495, 60, 26, 'barcode') + hand(200, 360, 28, 'nace un hueco', C.talavera); },
    mcar: () => papel() + M.puntos(50, 120, 410, 190, S(16, 21, .8), [2, 7, 8, 12], C.tinta, 9) + M.dado(525, 110, 1) + hand(525, 180, 30, 'al azar', C.terracota),
    mar: () => { const ys = S(16, 5, .7), ll = [0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 0], miss = ll.map((v, i) => (v ? i : -1)).filter(i => i >= 0), X = i => 50 + (500 * i) / 15;
      return papel() + ll.map((v, i) => r(X(i) - 11, 134 - (v ? 76 : 18), 22, v ? 76 : 18, v ? C.talavera : C.talavera2, 4)).join('') + hand(120, 30, 28, 'otra variable', C.talavera) +
        miss.map(i => s(`M${X(i)},142 V${M.pos(50, 190, 500, 150, ys, i)[1] - 14}`, C.talavera, 3, { 'stroke-dasharray': '4 8', ...anim('a-flow') })).join('') + M.puntos(50, 190, 500, 150, ys, miss, C.tinta, 9) + hand(540, 376, 28, 'PM10'); },
    mnar: () => { const ys = [-.5, -.3, -.1, .2, .5, .8, .95, .9, .6, .2, -.1, -.3, 0, .4, .85, .95], miss = ys.map((v, i) => (v > .55 ? i : -1)).filter(i => i >= 0), ly = 235 - .55 * 115;
      return papel() + s(`M40,${ly} H560`, C.terracota, 4, { 'stroke-dasharray': '10 10' }) + hand(110, ly - 22, 28, 'el sensor se satura', C.terracota) + M.puntos(50, 120, 500, 230, ys, miss, C.tinta, 9) +
        r(440, 24, 120, 64, C.crema, 10, { stroke: C.tinta, 'stroke-width': 4 }) + r(456, 40, 60, 32, C.gris2, 4) + c(536, 56, 11, C.terracota, anim('a-blink')); },
    em: () => { const ys = S(14, 9, .7), miss = [6, 7];
      return papel() + M.puntos(60, 40, 480, 170, ys, miss, C.tinta, 9) + miss.map((i, k) => { const [px, py] = M.pos(60, 40, 480, 170, ys, i); return c(px, py + 50, 10, C.nopal, { class: 'a-snap', style: `--sy:-50px;${D(k * .3)}` }); }).join('') +
        s('M236,292 C260,250 340,250 364,292', C.terracota, 6, { 'stroke-dasharray': '10 10', ...anim('a-flow') }) + p('M356,282 L370,298 L350,302Z', C.terracota) + s('M364,320 C340,362 260,362 236,320', C.talavera, 6, { 'stroke-dasharray': '10 10', ...anim('a-flow') }) + p('M244,330 L230,314 L250,310Z', C.talavera) +
        c(200, 306, 34, C.terracota) + t(200, 308, 34, 'E', C.crema) + c(400, 306, 34, C.talavera) + t(400, 308, 34, 'M', C.crema); },
    mice: () => papel() + [2, 1, 0].map(k => { const x = 70 + k * 42, y = 60 + k * 32, fill = [C.terracota2, C.maiz2, C.nopal2][k];
        return M.tarjeta(x, y, 300, 220, C.blanco, 10) + [...Array(5)].map((_, i) => [...Array(4)].map((_, j) => { const hole = (i * 4 + j) % 5 === 2; return r(x + 18 + j * 68, y + 20 + i * 38, 60, 30, hole ? fill : C.papel, 5, hole && k === 0 ? anim('a-pop fb', (i + j) * .2) : {}); }).join('')).join(''); }).join('') +
      [0, 1, 2].map(i => e(500, 110 + i * 46, 28, 16, 'none', { stroke: C.tinta, 'stroke-width': 7 })).join('') + hand(500, 270, 30, 'encadenadas') + hand(500, 304, 30, 'varias veces'),
    grafo: () => M.mapa(30, 30, 540, 340, 6) + s('M40,226 C160,186 300,250 548,206', C.talavera, 5, { 'stroke-dasharray': '8 14', ...anim('a-flow') }) + p('M548,206 L530,196 L534,216Z', C.talavera) + hand(520, 250, 28, 'viento', C.talavera) +
      M.grafo(est, estE, C.tinta, 5) + est.map(([x, y], i) => M.nodo(x, y, 20, C.terracota2, i * .4)).join('') + hand(205, 175, 26, 'distancia', C.tinta, { transform: 'rotate(50 205 175)' }),
    grin: () => M.mapa(30, 30, 540, 340, 3) + M.grafo(est, estE, C.tinta, 5) + est.map(([x, y], i) => (i === 2 ? '' : M.nodo(x, y, 20, C.nopal2))).join('') +
      [[1, 0], [4, .6], [2, 1.2]].map(([a, dl]) => a === 2 ? '' : c(est[a][0], est[a][1], 9, C.terracota, { class: 'a-drift', style: `--dx:${est[2][0] - est[a][0]}px;--dy:${est[2][1] - est[a][1]}px;${D(dl)}` })).join('') +
      c(480, 140, 28, C.crema) + t(480, 142, 36, '?', C.terracota, anim('a-blink')) + g(c(480, 140, 44, 'none', { stroke: C.maiz, 'stroke-width': 6, 'stroke-dasharray': '14 10' }), anim('a-spin', 0, PIV(480, 140))) + hand(480, 214, 26, 'vecinas + tiempo', C.tinta),
    survey: () => r(0, 0, 600, 400, '#E9D8BD') + p('M300,66 C230,42 130,42 60,62 L60,330 C130,312 230,312 300,336 Z', C.crema) + p('M300,66 C370,42 470,42 540,62 L540,330 C470,312 370,312 300,336 Z', C.blanco) + s('M300,66 V336', C.gris2, 4) +
      r(86, 100, 190, 190, C.cielo, 8) + M.edificio(96, 290, 50, 110, C.jacaranda2, C.maiz2, 2) + M.edificio(150, 290, 46, 150, C.talavera2, C.maiz2, 3) + M.edificio(200, 290, 70, 90, C.adobe, C.maiz2, 4) + M.torre(173, 140, .42) +
      [0, 1, 2, 3, 4].map(i => r(326, 96 + i * 42, 180 - i * 18, 26, [C.talavera, C.maiz, C.terracota, C.nopal, C.jacaranda][i], 6, anim('a-pop fb', i * .3))).join('') + hand(300, 372, 28, 'Machine Learning for Urban Air Quality'),

    /* ===== 02 · Problemáticas ===== */
    p_modelos: () => papel() + M.serie(30, 130, 160, 110, S(14, 4, .8), C.terracota, 5) + hand(110, 110, 28, 'solo PM', C.terracota) + M.flecha(200, 190, 236, 190, C.tinta, 5) + M.memoria(310, 200, .8, C.talavera) +
      M.sol(80, 330, 24) + M.nube(150, 330, .34, C.gris2) + s('M270,322 q16,-10 32,0 t32,0 M270,342 q16,-10 32,0 t32,0', C.talavera, 5) + s('M40,290 L330,370 M330,290 L40,370', C.terracota, 7) +
      M.flecha(384, 200, 430, 200, C.tinta, 5) + c(500, 200, 52, C.crema, { stroke: C.tinta, 'stroke-width': 4 }) + hand(500, 204, 44, '¿? h', C.terracota, anim('a-blink')),
    p_analisis: () => papel() + M.tarjeta(30, 170, 130, 110, C.blanco, 10) + [0, 1, 2].map(i => s(`M44,${196 + i * 26} H146`, C.gris2, 4)).join('') +
      g(M.lupa(300, 250, 48, [0, 1, 2, 3].map(i => r(272 + i * 15, 276 - [16, 34, 26, 12][i], 12, [16, 34, 26, 12][i], C.gris, 2)).join('')), { opacity: .4 }) + s('M256,206 L344,294 M344,206 L256,294', C.terracota, 8) +
      s('M120,160 C200,30 400,30 470,150', C.tinta, 6, { 'stroke-dasharray': '12 12', ...anim('a-flow') }) + p('M470,150 L450,138 L482,128Z', C.tinta) + M.memoria(510, 232, .74, C.talavera),
    p_falt: () => { const ys = S(16, 13, .7), [cx, cy] = M.pos(50, 120, 500, 180, ys, 7);
      return papel() + M.puntos(50, 120, 500, 180, ys, [6, 7, 8], C.tinta, 9) + M.curita(cx, cy, 1.1, -12) + c(500, 66, 36, C.crema, { stroke: C.terracota, 'stroke-width': 5 }) + t(500, 69, 48, '?', C.terracota, anim('a-blink')) + hand(260, 360, 32, '¿MCAR, MAR o MNAR?'); },
    p_grafos: () => M.mapa(30, 30, 540, 340, 8) + M.grafo(est, estE, C.gris, 4, { 'stroke-dasharray': '6 12', opacity: .6 }) +
      estE.slice(0, 4).map(([a, b]) => { const mx = (est[a][0] + est[b][0]) / 2, my = (est[a][1] + est[b][1]) / 2; return s(`M${mx - 10},${my - 10} L${mx + 10},${my + 10} M${mx + 10},${my - 10} L${mx - 10},${my + 10}`, C.terracota, 5); }).join('') +
      est.map(([x, y], i) => M.nodo(x, y, 22, C.terracota2) + M.molecula(x + 30, y - 30, .5, C.terracota, C.talavera2, i * .4)).join(''),
    p_hueco: () => r(0, 0, 600, 400, '#E7D3B5') + M.tarjeta(60, 40, 480, 220, C.crema, 14) + hand(300, 76, 34, 'CDMX', C.tinta) +
      [120, 255, 390].map(x => r(x, 110, 90, 90, '#EADCC2', 12, { stroke: C.gris, 'stroke-width': 3, 'stroke-dasharray': '8 8' })).join('') +
      [[120, C.jacaranda2, icoStats(165, 145)], [255, C.talavera2, icoGrafo(300, 158)], [390, C.nopal2, icoMem(435, 160)]].map(([x, col, ico], i) => drift(0, 0, r(x, 290, 90, 90, col, 12) + tr(0, 145, 1, ico), 0, -180, i * .4)).join(''),

    /* ===== 03 · Pregunta ===== */
    q_cont: () => cielo('#DCEBEF', '#EAD9BF', 330) + [[120, 90, 'PM2.5', 14], [480, 90, 'SO₂', 4], [110, 300, 'NO₂', 8], [490, 300, 'CO', 6]].map(([x, y, n, w], i) => s(`M300,195 L${x},${y}`, C.terracota, w, anim('a-fade', i * .3)) + c(x, y, 44, C.terracota2) + t(x, y + 2, 26, n, C.tinta)).join('') +
      c(300, 195, 64, C.terracota) + t(300, 197, 34, 'PM10', C.crema),
    q_est: () => M.mapa(30, 30, 540, 340, 2) + est.map(([x, y], i) => (i === 2 ? '' : s(`M${x},${y} L480,140`, C.talavera, 6, { 'stroke-dasharray': '8 12', ...anim('a-flow', i * .3) }))).join('') +
      est.map(([x, y], i) => (i === 2 ? c(x, y, 32, C.crema, { stroke: C.talavera, 'stroke-width': 5 }) + t(x, y + 2, 40, '?', C.terracota, anim('a-blink')) : M.nodo(x, y, 20, C.talavera2))).join(''),
    q_tiempo: () => { const ys = S(17, 6, .8), miss = [8], [hx, hy] = M.pos(40, 100, 520, 170, ys, 8);
      return papel() + M.puntos(40, 100, 520, 170, ys, miss, C.tinta, 9) + c(hx, hy, 22, C.crema, { stroke: C.maizT, 'stroke-width': 4 }) + t(hx, hy + 2, 28, '?', C.terracota, anim('a-blink')) +
        s(`M60,330 Q170,300 ${hx - 30},${hy + 40}`, C.maizT, 6, { 'stroke-dasharray': '10 10', ...anim('a-flow') }) + s(`M540,330 Q430,300 ${hx + 30},${hy + 40}`, C.maizT, 6, { 'stroke-dasharray': '10 10', ...anim('a-flow') }) +
        hand(90, 360, 32, 'antes') + hand(510, 360, 32, 'después') + M.reloj(530, 54, 34); },
    q_metodo: () => { const ys = [.2, .4, .1, .5, .3, .6, .4, .5, .3, .6, .2, .4, .1, .3, .2];
      return papel() + s('M40,70 C160,90 230,200 296,252', C.terracota, 10, { 'stroke-dasharray': '14 12', ...anim('a-flow') }) + s('M300,40 C300,120 300,190 300,250', C.talavera, 10, { 'stroke-dasharray': '14 12', ...anim('a-flow', .3) }) + s('M560,70 C440,90 370,200 304,252', C.maizT, 10, { 'stroke-dasharray': '14 12', ...anim('a-flow', .6) }) +
        hand(110, 40, 28, 'contaminantes', C.terracota) + hand(400, 26, 28, 'estaciones', C.talavera) + hand(520, 110, 28, 'tiempo', C.maizT) + M.puntos(60, 240, 480, 100, ys, [7], C.tinta, 9) + c(300, 265, 13, C.nopal, anim('a-pop fb')) + hand(300, 372, 30, 'PM10', C.tinta); },

    /* ===== 04 · Objetivos ===== */
    o_general: () => { const ys = S(14, 3, .7), P = i => M.pos(40, 100, 340, 180, ys, i), [ax, ay] = P(4), [bx, by] = P(9), [zx, zy] = P(13);
      return papel() + M.puntos(40, 100, 340, 180, ys, [5, 6, 7, 8], C.tinta, 8) +
        [[-70, C.terracota2], [60, C.talavera2], [0, C.nopal]].map(([off, col], i) => s(`M${ax},${ay} C${ax + 40},${ay + off} ${bx - 40},${by + off} ${bx},${by}`, col, 6, { 'stroke-dasharray': '8 8', ...anim('a-fade', i * .8) })).join('') +
        s(`M${(ax + bx) / 2 - 16},${(ay + by) / 2 + 40} l12,14 l24,-30`, C.nopal, 7) + s(`M${zx + 16},${zy} C${zx + 80},${zy - 40} 500,140 548,120`, C.jacaranda, 6, { 'stroke-dasharray': '4 12', ...anim('a-flow') }) +
        M.tarjeta(440, 70, 140, 50, C.crema, 8) + t(510, 95, 20, 'PM10 · PM2.5', C.tinta) + hand(510, 150, 26, 'predecir después', C.jacaranda); },
    o_base: () => r(0, 0, 600, 400, '#EAD9BF') + r(20, 110, 100, 10, C.tinta2, 3) + M.torre(70, 110, .42) + M.veleta(70, 250, .42) + M.satelite(76, 320, .32) +
      [[120, 80], [110, 200], [120, 320]].map(([x, y], i) => s(`M${x},${y} C190,${y} 190,${150 + i * 50} 246,${150 + i * 50}`, [C.talavera, C.nopal, C.jacaranda][i], 6, { 'stroke-dasharray': '8 10', ...anim('a-flow', i * .3) })).join('') +
      M.tarjeta(250, 50, 320, 300, C.blanco, 12) + r(250, 50, 320, 44, C.talavera, 12) + r(250, 74, 320, 20, C.talavera) + t(410, 72, 22, 'estación × hora', C.crema) +
      [...Array(6)].map((_, i) => g([0, 1, 2, 3].map(j => r(266 + j * 74, 108 + i * 38, 66, 28, j === 0 ? C.papel : '#EDF2F7', 5)).join(''), anim('a-pop fb', i * .3))).join(''),
    o_eda: () => r(0, 0, 600, 400, '#C99A62') + [[40, 40, -3], [220, 70, 2], [400, 40, -2]].map(([x, y, rot]) => g(r(0, 0, 160, 130, C.crema, 6), { transform: `translate(${x},${y}) rotate(${rot})` })).join('') +
      [0, 1, 2, 3, 4].map(i => r(56 + i * 26, 150 - [40, 80, 30, 60, 20][i], 18, [40, 80, 30, 60, 20][i], C.terracota2, 3)).join('') +
      [...Array(3)].map((_, i) => [...Array(3)].map((_, j) => r(240 + j * 40, 90 + i * 36, 34, 30, mix(C.crema, C.talavera, ((i + j) % 3) / 2.4 + .1), 4)).join('')).join('') + lolli(420, 150, 7, [80, 56, 40, 28, 20, 14, 30], 20, C.nopal, [6]) +
      [70, 250, 430].map(x => c(x + 50, 44, 7, C.terracota)).join('') + g(M.lupa(300, 280, 66, M.particulas(10, 3, 250, 230, 100, 100, [C.talavera, C.terracota], .9, [5, 12])), anim('a-glide', 0, '--gx:120px;--gy:-10px')),
    o_tecnicas: () => papel() + [0, 1, 2, 3].map(i => r(50 + i * 126, 300 - i * 64, 132, 64 + i * 64, [C.talavera2, C.maiz2, C.nopal2, C.jacaranda2][i], 6) + hand(116 + i * 126, 280 - i * 64, i === 0 ? 26 : 30, ['interpolación', 'EM / MICE', 'recurrentes', 'GRIN'][i])).join('') +
      r(50, 364, 510, 8, C.tinta2, 4) + tr(368, 172, .52, g(M.persona(0, 0, 1, C.terracota), anim('a-bob'))) + r(536, 36, 6, 72, C.tinta) + p('M542,38 L580,52 L542,66Z', C.terracota) + hand(130, 60, 28, 'de lo simple a lo complejo', C.gris),
    o_evaluar: () => { const ys = S(20, 11, .8), P = i => M.pos(30, 110, 540, 190, ys, i), [ax, ay] = P(7), [bx, by] = P(13);
      return papel() + M.serie(30, 110, 540, 190, ys, C.tinta, 6) + s(`M${ax},${ay} C${ax + 60},${ay + 60} ${bx - 60},${by - 50} ${bx},${by}`, C.terracota, 6, { 'stroke-dasharray': '10 10' }) +
        [8, 9, 10, 11, 12].map(i => { const [x, y] = P(i), yi = ay + (by - ay) * ((i - 7) / 6) + 24 * Math.sin(((i - 7) / 6) * Math.PI); return s(`M${x},${y} L${x},${yi}`, C.terracota2, 4); }).join('') +
        g(r(ax + 6, 80, bx - ax - 12, 250, C.maiz2, 8) + [...Array(6)].map((_, i) => s(`M${ax + 10 + i * 40},84 l-30,240`, '#EAC25E', 8)).join(''), anim('a-reveal')) + hand((ax + bx) / 2, 64, 28, 'oculto a propósito', C.maizT) + hand(470, 364, 32, 'MAE · RMSE', C.terracota); },

    /* ===== 05 · Bases de datos y variables ===== */
    // RAMA
    v_pm10: () => cielo('#E6D3B0', '#D9B98E', 300) + ciudad(2, 400, [C.gris, C.tinta2, C.adobe]) + M.lupa(170, 150, 100, M.particulas(22, 5, 70, 50, 200, 200, [C.tinta2, C.terracota], .9, [10, 26])) +
      M.tarjeta(330, 40, 250, 160, C.crema, 10) + M.puntos(350, 64, 210, 110, [.1, .3, .2, .5, .4, .7, .6, .3, .4, .2], [4, 5, 6], C.tinta, 7) + t(455, 112, 36, '?', C.terracota, anim('a-blink')) + hand(455, 184, 24, 'a imputar', C.terracota),
    v_pm25: () => r(0, 0, 600, 400, C.crema) + c(170, 180, 124, C.terracota2, { opacity: .3 }) + c(170, 180, 124, 'none', { stroke: C.terracota, 'stroke-width': 5, 'stroke-dasharray': '10 8' }) + M.particulas(26, 8, 100, 110, 140, 140, [C.talavera], .95, [6, 12]) +
      hand(170, 340, 30, 'PM10 ⊃ PM2.5', C.terracota) + M.serie(330, 70, 240, 130, S(14, 6, .8), C.terracota, 6) + M.serie(330, 100, 240, 130, S(14, 6, .6), C.talavera, 6) + hand(450, 260, 28, 'PM10', C.terracota) + hand(450, 296, 28, 'PM2.5', C.talavera),
    v_pmco: () => cielo('#DCE6E6', '#D9C29C', 320) + s('M110,320 V50 M90,62 H340 M310,62 V150', C.maiz, 10) + r(296, 150, 28, 26, C.tinta2, 3) + r(380, 170, 180, 150, 'none', 0, { stroke: C.gris, 'stroke-width': 8 }) + s('M380,220 H560 M380,270 H560 M440,170 V320 M500,170 V320', C.gris, 5) +
      p('M150,320 L180,270 L260,270 L270,320Z', C.adobe) + tr(250, 330, .8, M.coche(0, 0, 1, C.maiz)) + M.humo(210, 300, .6, C.adobe) + M.particulas(24, 3, 150, 200, 260, 110, [C.adobe, C.madera], .8, [6, 16]) + hand(470, 360, 28, 'polvo', C.madera2),
    v_no2: () => cielo() + piso(C.tinta2, 320) + s('M0,354 H600', C.maiz, 4, { 'stroke-dasharray': '30 20' }) + M.coche(130, 330, .9, C.terracota) + M.coche(430, 330, .9, C.talavera) + M.humo(60, 320, .4) + M.humo(360, 320, .4, C.gris2, .6) +
      [[70, 270, 0], [120, 240, .5], [360, 270, 1], [420, 240, 1.4], [250, 260, .8]].map(([x, y, dl]) => drift(x, y, no2(), 300 - x, 120 - y, dl)).join('') + c(300, 120, 30, C.maiz2) + c(300, 120, 30, 'none', { stroke: C.maizT, 'stroke-width': 3 }) + hand(300, 64, 30, 'nitratos', C.maizT),
    v_co: () => { const h = i => 18 + 150 * Math.exp(-((i - 8) ** 2) / 3) + 120 * Math.exp(-((i - 19) ** 2) / 3);
      return papel() + [...Array(24)].map((_, i) => r(34 + i * 22, 300 - h(i), 16, h(i), h(i) > 60 ? C.terracota : C.gris2, 3)).join('') + s('M28,302 H566', C.tinta, 3) + hand(40, 330, 24, '0 h') + hand(556, 330, 24, '24 h') +
        hand(210, 110, 28, 'hora pico', C.terracota) + hand(450, 140, 28, 'hora pico', C.terracota) + tr(500, 64, .5, M.coche(0, 0, 1, C.gris)) + M.humo(452, 60, .3); },
    v_so2: () => cielo('#DCE8EA', '#E2CCA9', 300) + M.volcanes(420, 300, .42, '#B49FB8', '#A58CAE', C.crema, false) + M.humo(420, 154, .9, '#E8D98A') + piso(C.adobe, 300) + M.fabrica(160, 320, .8, '#E8D98A') +
      [[250, 90], [320, 130], [500, 70], [380, 60]].map(([x, y], i) => g(c(x, y, 10, C.maiz2, { stroke: C.maizT, 'stroke-width': 2 }), anim('a-float fb', i * .7))).join('') + hand(300, 370, 30, 'sulfatos', C.maizT),
    v_o3: () => r(0, 0, 600, 400, '#F6D9A8') + r(0, 0, 600, 140, '#F2C48A') + M.sol(480, 80, 54) + [[400, 130], [370, 100]].map(([x, y], i) => s(`M${x},${y} L${x - 120},${y + 90}`, C.maiz, 5, { 'stroke-dasharray': '8 10', ...anim('a-flow', i * .4) })).join('') +
      [[220, 200, 0], [320, 250, .6], [140, 150, 1.2]].map(([x, y, dl]) => tr(x, y, 1, g(c(0, 0, 13, C.talavera2) + c(22, -10, 13, C.talavera2) + c(44, 0, 13, C.talavera2), anim('a-bob', dl)))).join('') + hand(200, 100, 26, 'O₃', C.talavera) +
      [[420, 220], [460, 250], [400, 270]].map(([x, y], i) => g(c(x, y, 12, C.nopal2), anim('a-pulse fb', i * .5))).join('') + ciudad(5, 400, [C.terracota2, C.adobe, C.jacaranda2], 40, 100) + hand(90, 40, 30, 'tarde', C.terracota),
    // REDMET
    v_tmp: () => r(0, 0, 600, 400, '#D9E7EE') + r(0, 0, 600, 140, '#F2D2B4') + hand(110, 40, 28, 'aire tibio', C.terracota) + tapa(170) + M.particulas(34, 3, 70, 190, 460, 120, [C.smog, C.gris, C.terracota2], .95, [6, 14]) +
      ciudad(4, 400, [C.talavera2, C.jacaranda2, C.gris], 50, 110) + hand(90, 200, 28, 'aire frío', C.talavera) + M.termometro(560, 390, .5),
    v_rh: () => cielo('#D7E6EC', '#E3D3B8', 330) + c(170, 190, 84, C.talavera2, { ...anim('a-swell fb'), opacity: .45 }) + c(170, 190, 34, C.terracota) + [[110, 120], [240, 140], [120, 260]].map(([x, y], i) => g(p(`M${x},${y - 12} C${x + 8},${y} ${x + 8},${y + 8} ${x},${y + 8} C${x - 8},${y + 8} ${x - 8},${y} ${x},${y - 12}Z`, C.talavera), anim('a-bob', i * .4))).join('') +
      hand(170, 310, 30, 'crece', C.talavera) + s('M300,40 V330', C.blanco, 4, { 'stroke-dasharray': '6 10' }) + M.nube(370, 80, .9, C.gris2) + lluvia(360, 540, 140, 9) + M.particulas(10, 6, 370, 290, 170, 30, [C.terracota2], .8, [6, 10]) + hand(460, 370, 30, 'lluvia: limpia', C.talavera),
    v_wsp: () => cielo() + piso(C.adobe, 320) + s('M300,30 V320', C.blanco, 4, { 'stroke-dasharray': '6 10' }) + manga(160, 120, false) +
      [...Array(14)].map((_, i) => g(c(60 + (i % 7) * 26, 310 - Math.floor(i / 7) * 20, 11, i % 2 ? C.smog : C.gris), anim('a-pop fb', i * .15))).join('') + hand(150, 40, 28, 'débil: acumula') +
      manga(440, 120, true) + M.anemometro(360, 320, .55) + [0, 1, 2].map(i => s(`M320,${200 + i * 30} h120`, C.blanco, 4, { 'stroke-dasharray': '16 10', ...anim('a-flow', i * .3) })).join('') + M.particulas(14, 9, 420, 200, 160, 110, [C.adobe, C.madera], .85, [6, 12]) + hand(450, 40, 28, 'fuerte: levanta polvo'),
    v_wdr: () => { const arc = (a, b, dl) => { const [x1, y1] = est[a], [x2, y2] = est[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; return M.flecha(x1 + ux * 28, y1 + uy * 28, x2 - ux * 30, y2 - uy * 30, C.talavera, 7, { 'stroke-dasharray': '12 10', ...anim('a-flow', dl) }); };
      return M.mapa(30, 30, 540, 340, 5) + [[0, 1, 0], [1, 2, .3], [0, 3, .6], [3, 4, .9], [1, 3, 1.2]].map(([a, b, dl]) => arc(a, b, dl)).join('') + est.map(([x, y], i) => M.nodo(x, y, 20, C.talavera2, i * .3)).join('') + M.veleta(540, 380, .45) + hand(140, 210, 26, 'arista', C.talavera); },
    v_pba: () => cielo('#CFE3EC', '#E3D2B6', 320) + ciudad(7, 400, [C.jacaranda2, C.adobe, C.talavera2], 50, 110) + e(330, 100, 140, 64, C.talavera2, { opacity: .6 }) + t(330, 102, 66, 'A', C.talavera) +
      [250, 330, 410].map((x, i) => tr(x, 190, 1, g(M.flecha(0, 0, 0, 60, C.talavera, 6), anim('a-bob', i * .3)))).join('') +
      c(84, 110, 56, C.crema, { stroke: C.tinta, 'stroke-width': 6 }) + g(s('M84,110 L84,70', C.terracota, 6), anim('a-needle', 0, PIV(84, 110))) + c(84, 110, 7, C.tinta) + M.postit(110, 210, 'mayo 2019', C.maiz2, -5, 26, 150),
    v_uv: () => r(0, 0, 600, 400, '#F6E3BE') + M.sol(90, 80, 46) + [0, 1, 2].map(i => s(`M${140 + i * 10},${110 + i * 30} q16,-12 32,0 t32,0 t32,0 t32,0`, C.jacaranda, 4, anim('a-fade', i * .4))).join('') +
      g(r(0, 150, 600, 250, C.nopal2, 0, { opacity: .4 }), anim('a-grow fb')) + ciudad(9, 400, [C.terracota2, C.adobe, C.talavera2], 50, 110) + hand(470, 60, 30, 'UVA · UVB', C.jacaranda) + hand(470, 190, 28, 'capa de mezcla ↑', C.nopal),
    // bases nuevas
    n_meta: () => M.mapa(30, 30, 390, 340, 4) + s('M110,140 L330,290', C.tinta, 4, { 'stroke-dasharray': '8 8' }) + hand(250, 196, 30, 'd', C.tinta) + [[110, 140], [330, 290], [260, 110], [150, 300]].map(([x, y]) => pin(x, y)).join('') +
      M.tarjeta(440, 110, 140, 250, C.crema, 10) + p('M450,340 L490,250 L520,280 L560,190 L570,340Z', C.jacaranda2) + pin(490, 250, C.terracota, .6) + pin(560, 190, C.terracota, .6) + hand(510, 140, 26, 'altitud') + nota('12 ene'),
    n_cal: () => r(0, 0, 600, 400, '#EAD9BF') + M.tarjeta(40, 40, 360, 320, C.crema, 12) + r(40, 40, 360, 52, C.terracota, 12) + r(40, 72, 360, 20, C.terracota) +
      [...Array(4)].map((_, i) => [...Array(6)].map((_, j) => r(56 + j * 56, 110 + i * 60, 48, 50, i === 1 && j === 3 ? C.terracota2 : i === 2 && j === 1 ? C.maiz2 : C.papel, 6)).join('')).join('') +
      tr(500, 180, 1, [0, 45, 90, 135, 180, 225, 270, 315].map(a => g(s(`M0,0 L${Math.cos((a * Math.PI) / 180) * 44},${Math.sin((a * Math.PI) / 180) * 44}`, [C.rosa, C.maiz, C.talavera][a % 3], 5), anim('a-pop fb', (a / 45) * .1))).join('')) +
      tr(500, 320, .5, M.coche(0, 0, 1, C.gris)) + c(500, 312, 50, 'none', { stroke: C.terracota, 'stroke-width': 8 }) + s('M465,347 L535,277', C.terracota, 8) + nota('12 ene'),
    n_era5: () => r(0, 0, 600, 400, '#DCEBEF') + [...Array(7)].map((_, i) => s(`M${i * 100},0 V400`, C.talavera2, 2, { opacity: .6 })).join('') + [...Array(5)].map((_, i) => s(`M0,${i * 100} H600`, C.talavera2, 2, { opacity: .6 })).join('') +
      M.nube(300, 90, .8, C.gris2) + lluvia(300, 440, 150, 7) + s('M0,250 C150,210 300,270 600,220', C.terracota, 6, { 'stroke-dasharray': '12 10', ...anim('a-flow') }) + hand(130, 214, 28, 'capa límite', C.terracota) +
      ciudad(3, 400, [C.jacaranda2, C.talavera2, C.adobe], 40, 100) + nota('12 ene, si da tiempo', 230),
    n_firms: () => r(0, 0, 600, 400, '#F2D8B8') + r(0, 0, 600, 120, '#E8C3A0') + M.satelite(140, 70, .5) + s('M150,96 L340,230', C.maiz, 4, { 'stroke-dasharray': '6 10', ...anim('a-flow') }) +
      p('M180,300 C260,200 360,190 440,230 C480,250 540,280 600,300 L600,320 L180,320Z', '#B9A58E') + M.fuego(330, 236, .8) + M.fuego(380, 240, .6, .4) + M.fuego(430, 252, .5, .8) + M.humo(370, 220, .7, '#B8A9A2') +
      M.tarjeta(40, 320, 520, 70, C.crema, 10) + hand(300, 342, 26, 'mayo 2019: incendios + alta presión', C.terracota) + hand(300, 372, 26, '158 puntos en Nezahualcóyotl, 14 de mayo', C.tinta) + nota('12 ene, si da tiempo', 230),
    n_cenapred: () => cielo('#D9E5EA', '#D8C3A3', 300) + M.volcanes(330, 300, .62, '#A991AD', '#9A7FA0', C.crema, false) + M.humo(330, 90, 1.4, C.gris) +
      M.tarjeta(60, 314, 480, 70, C.crema, 8) + M.serie(80, 322, 440, 54, [0, .1, -.1, .2, -.2, .1, .8, -.9, .7, -.6, .3, -.2, .1, 0, .1, -.1, .5, -.6, .2, 0], C.terracota, 3) + nota('siguiente etapa', 200, C.jacaranda2),
    n_modis: () => r(0, 0, 600, 400, '#3B3158') + M.particulas(24, 2, 0, 0, 600, 200, [C.crema], .6, [2, 4]) + e(300, 560, 520, 250, C.talavera) +
      [...Array(6)].map((_, i) => [...Array(3)].map((_, j) => r(150 + i * 50, 330 + j * 24, 46, 20, [C.maiz2, C.terracota2, C.nopal2, C.maiz2, C.terracota2, C.rosa2][(i + j) % 6], 3, { opacity: .9 })).join('')).join('') +
      g(p('M300,140 L150,330 L450,330Z', C.maiz2, { opacity: .3 }), anim('a-fade')) + M.satelite(300, 110, .6) + nota('siguiente etapa', 200, C.jacaranda2),

    /* ===== 06 · Análisis exploratorio ===== */
    e_falt: () => { const ys = S(12, 4, .7);
      return papel() + [40, 90, 30, 140, 60, 110, 25, 70].map((h, i) => r(40 + i * 32, 280 - h, 24, h, C.terracota2, 4, anim('a-grow fb', i * .2))).join('') + s('M34,282 H300', C.tinta, 3) + hand(160, 320, 28, '% por estación') +
        M.puntos(340, 90, 230, 130, ys, [4, 5, 6, 7], C.tinta, 8) + s(`M${M.pos(340, 90, 230, 130, ys, 4)[0] - 8},260 H${M.pos(340, 90, 230, 130, ys, 7)[0] + 8}`, C.terracota, 5) + s(`M${M.pos(340, 90, 230, 130, ys, 4)[0] - 8},250 v20 M${M.pos(340, 90, 230, 130, ys, 7)[0] + 8},250 v20`, C.terracota, 5) + hand(455, 320, 28, 'tamaño de hueco'); },
    e_idx: () => { const m = [0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1];
      return papel() + m.map((v, i) => r(40 + i * 33, 300, 28, 40, v ? C.terracota : C.papel, 4, { stroke: C.gris2, 'stroke-width': 2 })).join('') + hand(110, 364, 26, 'faltó = 1', C.terracota) +
        s('M200,250 C340,250 380,90 560,90', C.talavera, 6) + [[220, 262, 0], [260, 252, 0], [330, 92, 1], [380, 262, 0], [420, 92, 1], [480, 92, 1], [540, 92, 1]].map(([x, y]) => c(x, y, 7, C.tinta)).join('') + hand(400, 40, 26, 'regresión logística', C.talavera) +
        g(c(110, 120, 58, C.crema, { stroke: C.jacaranda, 'stroke-width': 5, 'stroke-dasharray': '6 6' }) + hand(110, 112, 28, 'prueba de', C.jacaranda) + hand(110, 140, 30, 'Little', C.jacaranda), anim('a-rock fb')); },
    e_cont: () => { const L = ['PM10', 'PM2.5', 'SO₂', 'NO₂', 'CO'], Vv = [[1, .9, .4, .6, .5], [.9, 1, .4, .6, .5], [.4, .4, 1, .3, .3], [.6, .6, .3, 1, .7], [.5, .5, .3, .7, 1]];
      return r(0, 0, 600, 400, C.crema) + Vv.map((row, i) => row.map((v, j) => r(200 + j * 62, 70 + i * 62, 56, 56, mix('#F6ECDA', C.terracota, v), 6)).join('')).join('') +
        L.map((l, i) => hand(150, 99 + i * 62, 28, l) + hand(228 + i * 62, 44, 26, l)).join('') + g(r(262, 70, 56, 56, 'none', 6, { stroke: C.tinta, 'stroke-width': 5 }), anim('a-pulse fb')); },
    e_meteo: () => { const q = M.rng(7), sc = (x0, k) => [...Array(16)].map(() => { const u = q(); return c(x0 + 20 + u * 220, 300 - 40 - (k > 0 ? u : 1 - u) * 170 + (q() - .5) * 60, 6, C.tinta); }).join('');
      return papel() + r(30, 80, 260, 240, C.blanco, 10) + r(310, 80, 260, 240, C.blanco, 10) + sc(30, -1) + sc(310, -1) + s('M50,110 L270,290', C.terracota, 5) + s('M330,120 L550,280', C.terracota, 5) +
        M.termometro(60, 70, .3) + hand(160, 46, 28, 'temperatura') + manga(350, 16, true).replace(/stroke-width="8"/g, 'stroke-width="5"') + hand(470, 46, 28, 'viento') + hand(300, 360, 26, 'PM10 contra el clima'); },
    e_est: () => { const q = M.rng(3);
      return papel() + s('M60,60 V320 H560', C.tinta, 4) + hand(40, 190, 26, 'correlación', C.tinta, { transform: 'rotate(-90 40 190)' }) + hand(310, 360, 28, 'distancia') +
        [...Array(18)].map(() => { const d = q(); return c(80 + d * 460, 90 + d * 200 + (q() - .5) * 60, 7, C.talavera); }).join('') + s('M80,80 C200,180 360,270 540,300', C.terracota, 5) +
        tr(460, 60, .3, M.grafo(est, estE, C.tinta, 10) + est.map(([x, y]) => c(x, y, 24, C.nopal2)).join('')); },
    e_acf: () => { const hs = [...Array(26)].map((_, i) => Math.round(130 * Math.exp(-i / 5) + (i === 24 ? 90 : i === 23 || i === 25 ? 40 : 0)));
      return papel() + s('M40,220 H570', C.tinta, 3) + s('M40,190 H570 M40,250 H570', C.talavera2, 3, { 'stroke-dasharray': '6 8' }) + lolli(50, 220, 26, hs, 20, C.talavera, [24]) + hand(530, 60, 26, '24 h', C.terracota) +
        M.sol(90, 320, 20) + c(130, 320, 16, '#F3EBD6') + hand(110, 372, 24, 'diario') + [...Array(7)].map((_, i) => r(230 + i * 22, 308, 16, 24, i > 4 ? C.terracota2 : C.talavera2, 3)).join('') + hand(306, 372, 24, 'semanal') +
        [C.nopal2, C.maiz2, C.terracota2, C.talavera2].map((col, i) => p(`M490,320 L${490 + 30 * Math.cos((i * Math.PI) / 2)},${320 + 30 * Math.sin((i * Math.PI) / 2)} A30,30 0 0 1 ${490 + 30 * Math.cos(((i + 1) * Math.PI) / 2)},${320 + 30 * Math.sin(((i + 1) * Math.PI) / 2)}Z`, col)).join('') + hand(490, 372, 24, 'anual'); },

    /* ===== 07 · Cosas que aprender ===== */
    a_ann: () => { const cols = [[130, 3], [220, 4], [380, 4], [470, 2]], N = cols.map(([x, n]) => [...Array(n)].map((_, i) => [x, 210 + (i - (n - 1) / 2) * 52]));
      let o = ''; for (let k = 0; k < 3; k++) N[k].forEach(a => N[k + 1].forEach(b => { o += s(`M${a[0]},${a[1]} L${b[0]},${b[1]}`, C.gris2, 3); }));
      return libro(C.talavera, o + N.map((col, k) => col.map(([x, y]) => M.nodo(x, y, 15, C.maiz2, k * .5)).join('')).join('')); },
    a_rnn: () => { const c1 = [...Array(5)].map((_, i) => [140, 130 + i * 40]), c2 = [...Array(9)].map((_, i) => [250, 116 + i * 23]), c3 = [[440, 210]];
      let o = ''; c1.forEach(a => c2.forEach(b => { o += s(`M${a[0]},${a[1]} L${b[0]},${b[1]}`, C.gris2, 1.5); })); c2.forEach(a => { o += s(`M${a[0]},${a[1]} L${c3[0][0]},${c3[0][1]}`, C.gris2, 1.5); });
      return libro(C.talavera, o + c1.map(([x, y]) => M.nodo(x, y, 11, C.talavera2)).join('') + c2.map(([x, y], i) => c(x, y, 8, C.maiz2, anim('a-glowf', i * .15)) + c(x, y, 8, 'none', { stroke: C.tinta, 'stroke-width': 2 })).join('') + M.nodo(440, 210, 18, C.terracota2) +
        s('M262,104 C300,70 330,110 270,118', C.terracota, 4, { 'stroke-dasharray': '6 6', ...anim('a-flow') }) + hand(140, 316, 28, '50') + hand(250, 316, 28, '250') + hand(440, 316, 28, '1') + hand(440, 140, 26, 'Elman · LSTM · GRU', C.talavera)); },
    a_mice: () => libro(C.talavera, [...Array(4)].map((_, i) => [...Array(3)].map((_, j) => r(100 + j * 60, 120 + i * 44, 52, 34, (i + j) % 3 === 1 ? 'none' : C.papel, 5, (i + j) % 3 === 1 ? { stroke: C.terracota, 'stroke-width': 3, 'stroke-dasharray': '5 5' } : {})).join('')).join(''),
      [0, 1, 2].map(k => g(M.tarjeta(330 + k * 22, 120 + k * 26, 140, 110, C.blanco, 8) + [0, 1, 2].map(i => r(344 + k * 22, 134 + k * 26 + i * 30, 112, 20, [C.terracota2, C.maiz2, C.nopal2][k], 4)).join(''), {})).join('') + hand(420, 300, 26, 'imputación múltiple')),
    a_grin: () => libro(C.talavera, M.grafo([[130, 150], [250, 130], [160, 270], [250, 260]], [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3]], C.tinta, 4) + [[130, 150], [250, 130], [160, 270]].map(([x, y]) => M.nodo(x, y, 16, C.nopal2)).join('') + c(250, 260, 20, C.crema, { stroke: C.terracota, 'stroke-width': 4 }) + t(250, 262, 26, '?', C.terracota, anim('a-blink')),
      M.memoria(420, 230, .9, C.talavera) + hand(420, 120, 26, 'grafos + memoria', C.talavera)),
    a_multi: () => libro(C.jacaranda, [...Array(3)].map((_, i) => [...Array(3)].map((_, j) => { const x = 96 + j * 64, y = 116 + i * 64, q = M.rng(i * 3 + j + 2); return r(x, y, 56, 56, C.papel, 4) + (i === j ? r(x + 14, y + 20, 28, 30, C.jacaranda2, 3) : [...Array(6)].map(() => { const u = q(); return c(x + 8 + u * 40, y + 48 - u * 34 + (q() - .5) * 14, 3, C.tinta); }).join('')); }).join('')).join(''),
      e(420, 210, 80, 40, C.jacaranda2, { transform: 'rotate(-30 420 210)', opacity: .6 }) + e(420, 210, 40, 20, C.jacaranda, { transform: 'rotate(-30 420 210)', opacity: .7 }) + hand(420, 300, 26, 'muchas variables a la vez')),
    a_acf: () => libro(C.jacaranda, lolli(100, 280, 9, [150, 120, 96, 76, 60, 48, 40, 32, 26], 22, C.jacaranda) + hand(190, 126, 30, 'ACF', C.jacaranda), lolli(330, 280, 9, [150, 70, 14, 10, 8, 6, 10, 8, 6], 22, C.jacaranda) + hand(420, 126, 30, 'PACF', C.jacaranda)),
    a_pruebas: () => libro(C.jacaranda, M.dado(140, 180, .8) + hand(140, 250, 30, 'MCAR') + M.nube(200, 160, .4, C.gris2) + lluvia(214, 260, 182, 3) + hand(240, 250, 30, 'MAR'),
      r(350, 140, 120, 64, C.crema, 10, { stroke: C.tinta, 'stroke-width': 4 }) + r(364, 156, 60, 32, C.gris2, 4) + c(446, 172, 10, C.terracota, anim('a-blink')) + hand(410, 250, 30, 'MNAR') + s('M120,290 l10,12 l20,-24 M220,290 l10,12 l20,-24 M390,290 l10,12 l20,-24', C.nopal, 5)),
    a_datos: () => cajas(C.nopal, [[300, 330, 'pandas', 220, 30]], M.tarjeta(200, 110, 200, 150, C.crema, 8) + [0, 1, 2, 3].map(i => r(216, 126 + i * 32, 168, 22, i === 0 ? C.nopal2 : C.papel, 3)).join('') + [1, 2].map(k => s(`M${216 + k * 56},126 V246`, C.tinta2, 2)).join('')),
    a_dl: () => cajas(C.nopal, [[170, 330, 'PyTorch', 220, 30], [430, 330, 'PyPOTS', 200, 28], [300, 270, 'PyTorch Geometric', 300, 24], [300, 210, 'Torch Spatiotemporal', 320, 22]]),
    a_est: () => cajas(C.nopal, [[170, 330, 'statsmodels', 260, 28], [430, 330, 'scikit-learn', 240, 28]], M.tarjeta(220, 120, 160, 110, C.crema, 8) + [0, 1, 2, 3].map(i => r(240 + i * 32, 210 - [40, 70, 54, 30][i], 22, [40, 70, 54, 30][i], C.jacaranda2, 3)).join('') + s('M236,200 L370,140', C.terracota, 4)),
    a_tda: () => cajas(C.nopal, [[300, 330, 'giotto-tda', 240, 28]],
      tr(300, 160, 1, e(0, 6, 82, 44, C.madera2) + e(0, 0, 80, 42, C.adobe) + e(0, -4, 72, 34, C.rosa2) + e(0, -4, 22, 11, '#F3DDBF') + [[-40, -14, C.maiz], [30, -20, C.talavera], [44, 4, C.nopal], [-30, 10, C.crema], [8, 18, C.maiz]].map(([x, y, col]) => r(x, y, 10, 4, col, 2)).join('')) + hand(300, 96, 26, 'un hueco = topología', C.rosa)),
  };
  return id => V[id] ? M.svg('0 0 600 400', V[id]()) : null;
})();
