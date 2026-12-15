/* Una viñeta por concepto: un pedacito del taller de 600×400 que cuenta la idea sin palabras. */
window.VINETAS = (() => {
  const M = MUNDO, { C, r, c, e, p, s, g, tr, t, hand, anim, top, D } = M;
  /* fondos */
  const manta = (col = C.crudo, l = C.crudo2) => r(0, 0, 600, 400, col) + [...Array(20)].map((_, i) => s(`M${i * 30 + 15},0 V400`, l, 1.5, { opacity: .55 })).join('') + [...Array(14)].map((_, i) => s(`M0,${i * 30 + 15} H600`, l, 1.5, { opacity: .55 })).join('');
  const pared = (a = '#EADFC8', b = C.madera, y = 330) => r(0, 0, 600, 400, a) + r(0, y, 600, 400 - y, b) + s(`M0,${y + 26} H600`, C.madera2, 2, { opacity: .4 });
  const noche = (col = '#2C2740') => r(0, 0, 600, 400, col) + M.estrellas(22, 5, 600, 160);
  const pizarra = () => r(0, 0, 600, 400, C.madera2) + r(14, 14, 572, 372, C.pizarra, 6) + e(170, 310, 150, 40, '#37443B', { opacity: .7 }) + r(80, 380, 160, 8, C.gis, 3, { opacity: .5 });
  const G = C.gis, L = (d, w = 4, ex = {}) => s(d, G, w, { opacity: .92, ...ex });
  const gt = (x, y, size, txt, ex = {}) => hand(x, y, size, txt, G, ex);
  const almacen = () => r(0, 0, 600, 400, '#C98A5C') + r(0, 0, 600, 30, '#A86B42') + r(0, 340, 600, 60, C.madera2) + p('M600,30 L600,170 L300,400 L170,400Z', '#FFE2B0', { opacity: .2 });
  // variable de RAMA/REDMET: su madeja a la izquierda, la razón a la derecha
  const varV = (col, escena) => almacen() + r(28, 40, 124, 16, C.madera, 5) + M.madeja(90, 76, 1.32, col) + escena;
  // base nueva: ovillo recién llegado en su caja
  const nuevaV = (col, escena) => almacen() + r(24, 262, 150, 90, C.madera3, 6) + s('M24,292 H174 M24,322 H174', C.madera, 3) + M.ovillo(100, 238, 44, col, undefined, false) + g(r(118, 170, 70, 30, C.crudo, 5) + hand(153, 186, 22, 'nueva', C.grana), top('a-swing')) + escena;
  const bloque = (x, y, w, h) => r(x, y, w, h, C.blanco, 14, { opacity: .55 });

  const V = {
    /* ===== 01 · Qué hicimos: organización ===== */
    github: () => manta() + M.tarjeta(50, 34, 500, 316, C.blanco, 16) + [0, 1, 2].map(i => r(70 + i * 160, 54, 140, 276, C.crudo2, 10) + hand(140 + i * 160, 78, 26, ['por hacer', 'haciendo', 'hecho'][i], C.tinta2) + r(70 + i * 160, 96, 140, 5, [C.grana2, C.cempa2, C.musgo2][i])).join('') +
      [[0, 0], [0, 1], [1, 0], [2, 0], [2, 1], [2, 2]].map(([i, j]) => M.tarjeta(82 + i * 160, 112 + j * 54, 116, 40, C.blanco, 8) + r(92 + i * 160, 126 + j * 54, 60, 8, C.crudo3, 4) + c(184 + i * 160, 130 + j * 54, 6, [C.grana2, C.cempa2, C.musgo2][i])).join('') +
      g(M.tarjeta(82, 270, 116, 40, C.cempa3, 8) + r(92, 284, 60, 8, C.cempa, 4) + c(184, 288, 6, C.grana), anim('a-hop', 0, '--hx:160px')),
    zotero: () => manta() + M.canasta(170, 250, 260, 110) + r(250, 292, 100, 36, C.crudo, 6) + t(300, 311, 24, '.bib', C.grana) +
      [[190, 40, -8], [250, 0, 6], [320, 50, -4], [380, 10, 9]].map(([x, y, rot], i) => g(g(M.tarjeta(x, y, 90, 110, C.blanco, 6) + s(`M${x + 14},${y + 30} h60 M${x + 14},${y + 48} h48 M${x + 14},${y + 66} h56 M${x + 14},${y + 84} h40`, C.crudo3, 4) + r(x + 14, y + 14, 30, 7, [C.grana2, C.anil2, C.musgo2, C.cempa2][i], 3), { transform: `rotate(${rot} ${x + 45} ${y + 55})` }), anim('a-drop', i * .8))).join(''),
    juntas: () => pared('#E9D2AC', C.barro, 300) + [[170, 1, C.anil, C.grana], [300, 1, C.grana, C.cempa], [430, 1, C.musgo, null]].map(([x, k, ropa, tz]) => M.gente(x, 250, .95, { ropa, trenza: tz, banda: C.cempa3 })).join('') +
      e(300, 262, 230, 56, C.madera2) + e(300, 252, 230, 56, C.madera) + e(300, 250, 170, 38, C.crudo) + M.ovillo(260, 246, 16, C.grana, undefined, false) + M.ovillo(330, 244, 14, C.anil, undefined, false) +
      M.espalda(200, 400, 1, C.campeche2, C.tinta) + M.espalda(400, 400, 1, C.cempa, '#3A2A22') +
      [0, 1, 2, 3, 4].map(i => r(30 + i * 40, 26, 32, 34, C.crudo, 5) + ([0, 2, 4].includes(i) ? g(s(`M${36 + i * 40},32 L${56 + i * 40},54 M${56 + i * 40},32 L${36 + i * 40},54`, C.grana, 5), anim('a-pop fb', i * .4)) : '')).join('') + hand(120, 82, 26, '× 3 por semana', C.tinta2),

    /* ===== Miguel ===== */
    ramirez: () => manta(C.crudo2) + r(22, 96, 26, 200, C.madera2, 10) + M.tela(40, 110, 420, 170, { nc: 24, nr: 7, warp: [C.grana, C.grana2, C.grana, C.crudo], weft: [C.crudo, C.grana3] }) +
      hand(70, 80, 32, '2005', C.tinta2) + hand(440, 80, 32, '2019', C.tinta2) + s('M100,70 H410', C.tinta3, 3, { 'stroke-dasharray': '4 10' }) +
      M.serie(40, 300, 420, 70, M.onda(30, 4, .8), C.grana, 4) + M.serie(460, 300, 120, 70, M.onda(8, 9, .6), C.grana, 4, { 'stroke-dasharray': '8 10', ...anim('a-flow') }) + hand(520, 160, 32, 'RAMA', C.grana),
    rnn: () => manta() + [['Elman', 100, C.anil2, .8], ['LSTM', 200, C.musgo2, .85], ['GRU', 300, C.cempa, 1.05]].map(([n, y, col, k], i) =>
      M.tela(40, y - 26, 440, 52, { nc: 22, nr: 2, warp: [C.crudo3, C.crudo], weft: [col, C.crudo] }) + g(M.lanzadera(120, y, k, col), anim('a-scan', i * .5, '--sx:240px')) + t(530, y, 28, n, i === 2 ? C.grana : C.tinta2)).join('') +
      tr(560, 330, 1, g(c(0, 0, 22, C.grana) + p('M-12,16 L-18,48 L0,36 L18,48 L12,16Z', C.grana2) + t(0, 2, 22, '★', C.crudo), anim('a-rock fb'))) + hand(470, 370, 26, 'con memoria', C.grana),

    /* ===== Ian ===== */
    estad: () => manta() + [30, 60, 104, 150, 184, 150, 104, 60, 30].map((h, i) => g(r(70 + i * 40, 330 - h, 32, h, C.campeche3, 6) + s(`M${76 + i * 40},${336 - h} V324`, C.campeche, 3, { 'stroke-dasharray': '6 6' }), anim('a-grow fb', i * .12))).join('') +
      s('M60,330 H460', C.tinta2, 4) + s('M70,312 C140,300 180,140 246,140 C312,140 352,300 430,312', C.grana, 5) +
      M.lupa(500, 120, 66, M.madeja(500, 70, .6, C.campeche2)) + hand(250, 372, 28, 'antes del modelo', C.tinta2),
    tda: () => { const pts = [...Array(12)].map((_, i) => [230 + Math.cos(i * Math.PI / 6) * 110, 200 + Math.sin(i * Math.PI / 6) * 100]);
      return manta() + c(230, 200, 46, C.grana3, anim('a-fade')) + hand(230, 202, 26, 'episodio', C.grana) + pts.map(([x, y], i) => g(c(x, y, 40, C.campeche3, { opacity: .5 }), anim('a-swell fb', i * .05))).join('') + pts.map(([x, y]) => M.nudo(x, y, 9, C.campeche)).join('') +
        [[10, 60], [60, 40], [130, 46], [24, 30]].map(([w, y], i) => s(`M430,${100 + i * 36} h${w}`, C.campeche2, 10)).join('') + s('M430,256 h140', C.grana, 12) + s('M420,80 V280', C.tinta3, 3) + hand(505, 300, 24, 'barcode', C.tinta3); },

    /* ===== Biniza ===== */
    tipos: () => { const W = [C.anil, C.anil2, C.crudo], F = [C.crudo, C.crudo2];
      const mcar = M.tela(25, 70, 170, 220, { nc: 6, nr: 8, warp: W, weft: F, hole: [3, 4, 2, 3], hueco: C.crudo3 }) + tr(80, 160, 1, g(M.polilla(0, 0, .8), anim('a-glide', 0, '--gx:40px;--gy:-60px')));
      const mar = M.tela(215, 70, 170, 220, { nc: 6, nr: 8, warp: W, weft: F, hole: [2, 3, 4, 5], hueco: C.crudo3 }) + g(s('M243,290 C243,200 236,140 236,30', C.cempa, 6) + c(236, 26, 9, C.madera2), anim('a-bob'));
      const mnar = M.tela(405, 70, 170, 220, { nc: 6, nr: 8, wcol: (i, j) => [C.grana3, C.grana2, C.grana, C.grana, C.grana2, C.grana3][i], fcol: (i, j) => j < 3 ? C.grana : j < 5 ? C.grana2 : C.grana3, hole: [2, 3, 0, 1], hueco: C.crudo3 }) +
        tr(490, 40, 1, p('M-40,0 A40,40 0 0 1 40,0Z', C.crudo) + p('M20,-34 A40,40 0 0 1 40,0 L0,0Z', C.grana2) + g(s('M0,0 L30,-20', C.tinta, 4), anim('a-rock', 0, 'transform-box:view-box;transform-origin:490px 40px')));
      return manta(C.crudo2) + mcar + mar + mnar + [['MCAR', 110, 'al azar'], ['MAR', 300, 'depende de otro hilo'], ['MNAR', 490, 'depende de su valor']].map(([n, x, d]) => t(x, 320, 30, n, C.tinta) + hand(x, 356, 24, d, C.grana)).join(''); },
    em: () => manta() + M.tela(160, 90, 280, 220, { nc: 10, nr: 8, warp: [C.grana, C.grana2], weft: [C.crudo, C.crudo2], hole: [4, 5, 3, 5], hueco: C.crudo3, relleno: C.grana2, rellenoAnim: anim('a-fade') }) +
      g(s('M110,230 A200,160 0 0 1 300,40', C.cempa, 7) + p('M300,28 L322,40 L300,52Z', C.cempa) + s('M490,170 A200,160 0 0 1 300,360', C.musgo, 7) + p('M300,348 L278,360 L300,372Z', C.musgo) +
        c(150, 110, 26, C.cempa) + t(150, 112, 28, 'E', C.crudo) + c(450, 290, 26, C.musgo) + t(450, 292, 28, 'M', C.crudo), anim('a-spin fb')),
    mice: () => { const x0 = 130, y0 = 70, cw = 34, rh = 32.5, hx = x0 + 3 * cw, hy = y0 + 2 * rh, hw = 4 * cw, hh = 4 * rh;
      return manta() + M.tela(x0, y0, 340, 260, { nc: 10, nr: 8, warp: [C.musgo, C.musgo2], weft: [C.crudo, C.crudo2], hole: [3, 6, 2, 5], hueco: C.crudo3 }) +
        g(s(`M${hx + 6},${hy + 10} L${hx + hw - 6},${hy + 40} L${hx + 6},${hy + 70} L${hx + hw - 6},${hy + 100} L${hx + 6},${hy + hh - 6}`, C.tinta3, 8), anim('a-seq1')) +
        g([...Array(8)].map((_, i) => s(`M${hx + 4},${hy + 8 + i * 16} H${hx + hw - 4}`, C.cempa, 5)).join(''), anim('a-seq2')) +
        g(M.tela(hx, hy, hw, hh, { nc: 4, nr: 4, warp: [C.musgo, C.musgo2], weft: [C.crudo, C.crudo2], fondo: C.crudo3 }), anim('a-seq3')) +
        [['1ª pasada', 130, 'a-seq1', C.tinta3], ['2ª', 200, 'a-seq2', C.cempa], ['3ª', 270, 'a-seq3', C.musgo]].map(([n, y, cl, col]) => g(hand(535, y, 30, n, col), anim(cl))).join(''); },

    /* ===== Mateo ===== */
    grafo: () => { const P = [[110, 120], [260, 80], [430, 130], [170, 290], [330, 250], [500, 310]], E = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [2, 4], [4, 5], [2, 5]];
      return manta() + [0, 1, 2].map(i => s(`M${-20 + i * 60},${40 + i * 30} l140,40`, C.anil3, 6, { 'stroke-dasharray': '14 12', ...anim('a-flow', i * .3) }) + p(`M${120 + i * 60},${80 + i * 30} l-18,-14 l2,20Z`, C.anil3)).join('') + hand(120, 30, 28, 'viento', C.anil2) +
        E.map(([a, b]) => { const d = Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]); return s(`M${P[a][0]},${P[a][1]} L${P[b][0]},${P[b][1]}`, C.madera, Math.max(3, 2400 / d)); }).join('') +
        s(`M${P[1][0]},${P[1][1]} L${P[4][0]},${P[4][1]} L${P[5][0]},${P[5][1]}`, C.grana, 5, { 'stroke-dasharray': '10 12', ...anim('a-flow') }) +
        P.map(([x, y], i) => M.nudo(x, y, 20, [C.grana, C.cempa, C.anil, C.musgo2, C.campeche2, C.cempa2][i])).join('') + hand(395, 210, 26, 'distancia', C.madera2); },
    grin: () => { const x0 = 40, y0 = 60, cw = 40, rh = 40;
      return manta(C.crudo2) + M.tela(x0, y0, 360, 280, { nc: 9, nr: 7, warp: [C.grana, C.cempa, C.anil, C.musgo2, C.campeche2, C.cempa2, C.anil2, C.grana2, C.musgo], weft: [C.crudo, C.crudo2], hole: [4, 4, 2, 4], hueco: C.tinta2, relleno: C.musgo2, rellenoAnim: anim('a-fade') }) +
        g(M.flecha(150, 200, 196, 200, C.cempa, 6) + M.flecha(290, 200, 244, 200, C.cempa, 6), anim('a-blink')) + g(M.flecha(220, 96, 220, 136, C.grana, 6) + M.flecha(220, 304, 220, 264, C.grana, 6), anim('a-blink', .6)) +
        hand(220, 34, 26, 'filas antes y después', C.grana) + hand(220, 372, 26, 'hilos vecinos', C.cempa) + M.gente(510, 380, 1.45, { ropa: C.anil, trenza: C.grana, banda: C.cempa2, brazo: 'M-14,-60 L-62,-96' }); },
    survey: () => pared('#E9D2AC', C.madera, 330) + p('M80,330 L300,300 L520,330 L300,346Z', C.madera2) + p('M90,80 Q200,60 296,90 L296,320 Q200,292 90,312Z', C.crudo) + p('M304,90 Q400,60 510,80 L510,312 Q400,292 304,320Z', C.blanco) +
      [C.anil, C.cempa, C.grana, C.musgo2, C.campeche2].map((col, i) => r(116, 110 + i * 38, 140 - i * 12, 22, col, 6)).join('') +
      M.serie(324, 120, 164, 70, M.onda(14, 3, .8), C.anil, 4) + [[350, 240], [420, 220], [460, 270]].map(([x, y], i) => M.nudo(x, y, 12, [C.grana, C.cempa, C.anil][i])).join('') + c(400, 280, 16, C.crudo2) + t(400, 282, 20, '?', C.grana, anim('a-blink')) + hand(300, 40, 32, 'survey', C.tinta2),

    /* ===== 02 · Problemáticas ===== */
    pmod: () => manta() + M.tela(50, 60, 300, 260, { nc: 10, nr: 8, warp: [C.grana, C.grana2], weft: [C.grana3, C.grana] }) + hand(200, 350, 28, 'solo PM', C.grana) +
      M.madeja(430, 40, .8, C.anil) + M.madeja(510, 40, .8, C.cempa) + s('M392,60 L548,180 M548,60 L392,180', C.grana, 6, { 'stroke-dasharray': '10 8' }) + hand(470, 210, 26, 'clima', C.tinta2) +
      M.reloj(470, 300, 46) + t(530, 260, 34, '?', C.grana, anim('a-blink')),
    pdat: () => pared('#EADFC8', C.madera, 320) + M.madeja(80, 60, 1, C.grana) + r(210, 250, 170, 14, C.madera2, 4) + r(222, 264, 12, 60, C.madera2) + r(356, 264, 12, 60, C.madera2) + M.lupa(300, 200, 40, '', C.tinta3) +
      s('M240,140 L360,250 M360,140 L240,250', C.grana, 7) + s('M90,220 C180,20 420,20 480,170', C.grana, 6, { 'stroke-dasharray': '12 12', ...anim('a-flow') }) +
      r(450, 150, 16, 180, C.madera2) + r(560, 150, 16, 180, C.madera2) + r(440, 150, 146, 14, C.madera) + M.urdimbre(470, 164, 320, 7, 14, [C.grana, C.grana2], 3) + hand(300, 46, 28, 'directo al modelo', C.grana),
    pfal: () => manta() + M.tela(80, 70, 440, 280, { nc: 12, nr: 8, warp: [C.anil, C.anil2], weft: [C.crudo, C.crudo2], hole: [4, 7, 2, 5], hueco: C.tinta2 }) +
      g(r(240, 150, 120, 110, C.cempa2, 6, { opacity: .95 }) + s('M250,160 L350,250 M350,160 L250,250', C.cempa, 4) + M.aguja(370, 150, 420, 110, C.tinta2), anim('a-bob')) + g(hand(300, 36, 32, '¿MCAR? ¿MAR? ¿MNAR?', C.grana), anim('a-fade')),
    pgra: () => manta(C.crudo2) + [[70, [C.grana, C.grana2]], [240, [C.anil, C.anil2]], [410, [C.cempa, C.cempa2]]].map(([x, w]) => M.tela(x, 60, 120, 260, { nc: 4, nr: 9, warp: w, weft: [C.crudo, C.crudo2] })).join('') +
      [205, 375].map(x => s(`M${x},90 V290`, C.grana, 4, { 'stroke-dasharray': '6 12' }) + g(s(`M${x - 12},178 l24,24 M${x + 12},178 l-24,24`, C.grana, 6), anim('a-blink'))).join('') + hand(300, 360, 30, 'cada hilo por su lado', C.tinta2),
    paporte: () => manta() + [[70, C.musgo, 'estadística'], [160, C.anil, 'grafos'], [250, C.cempa, 'recurrentes']].map(([x, col, n]) => M.madeja(x, 40, .75, col) + hand(x, 172, 22, n, col)).join('') +
      M.tela(320, 90, 250, 250, { nc: 8, nr: 8, warp: [C.crudo3, C.crudo], weft: [C.crudo2, C.crudo], hole: [3, 5, 3, 5], hueco: C.tinta2, relleno: C.musgo2, relleno2: C.cempa2, rellenoAnim: anim('a-fade') }) +
      [[C.musgo, 0], [C.anil, 2.1], [C.cempa, 4.2]].map(([col, ph]) => { let d = ''; for (let i = 0; i <= 30; i++) { const x = 70 + i * 12.5, y = 220 + i * .6 + Math.sin(i * .55 + ph) * 16; d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return s(d, col, 7); }).join('') + hand(445, 370, 28, 'nuestro aporte', C.grana),

    /* ===== 03 · Pregunta ===== */
    cont: () => { const b = M.onda(24, 6, .9); return manta() + [[C.grana, 0, 'PM10'], [C.grana2, 22, 'PM2.5'], [C.cempa, 44, 'NO₂'], [C.campeche2, 66, 'CO'], [C.azufre, 88, 'SO₂']].map(([col, dy, n], i) => g(M.serie(40, 50 + dy, 440, 110, b.map((v, k) => v * (1 - i * .08)), col, 6), anim('a-bob', 0)) + hand(530, 100 + dy * .9, 22, n, col)).join('') +
      M.tela(40, 270, 520, 90, { nc: 26, nr: 3, wcol: i => b[Math.floor(i * 23 / 25)] > .2 ? (i % 2 ? C.grana : C.grana2) : C.crudo3, fcol: () => C.crudo }) + hand(300, 380, 26, 'siempre aparecen juntos', C.grana); },
    estac: () => { const P = [[90, 100, 0], [200, 70, .15], [320, 110, .3], [470, 80, .6], [120, 270, .1], [260, 300, .35], [420, 280, .7], [540, 230, .9]], q = [330, 200];
      const col = v => v < .2 ? C.anil : v < .4 ? C.anil2 : v < .65 ? C.campeche2 : C.grana2;
      return manta(C.crudo2) + [[1, 2], [2, 5], [5, 4], [0, 1], [3, 6], [6, 7], [2, 3]].map(([a, b2]) => s(`M${P[a][0]},${P[a][1]} L${P[b2][0]},${P[b2][1]}`, C.madera3, 3)).join('') +
        [2, 5, 1].map((i, k) => s(`M${P[i][0]},${P[i][1]} L${q[0]},${q[1]}`, C.anil2, 5, { 'stroke-dasharray': '10 10', ...anim('a-flow', k * .3) })).join('') +
        P.map(([x, y, v]) => M.nudo(x, y, 20, col(v))).join('') + c(q[0], q[1], 26, C.crudo) + g(c(q[0], q[1], 22, C.anil2), anim('a-fade')) + t(q[0], q[1] + 2, 26, '?', C.tinta) + hand(300, 370, 28, 'los vecinos se parecen', C.anil); },
    tiempo: () => { const pat = [[0, 1, 1, 0, 0, 1, 1, 0, 0, 1], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1], [1, 0, 0, 1, 1, 0, 0, 1, 1, 0], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0]];
      return manta() + M.tela(110, 26, 300, 348, { nc: 10, nr: 12, wcol: (i, j) => pat[j % 4][i] ? C.cempa : C.crudo, fcol: (i, j) => pat[j % 4][i] ? C.cempa2 : C.crudo2, hole: [3, 6, 9, 9], hueco: C.tinta2, relleno: C.cempa2, rellenoAnim: anim('a-fade') }) +
        [0, 1].map(k => s(`M420,${26 + 29 * (1 + k * 4) + 14} C500,${26 + 29 * (1 + k * 4) + 14} 500,${26 + 29 * (5 + k * 4) + 14} 420,${26 + 29 * (5 + k * 4) + 14}`, C.cempa, 5, { 'stroke-dasharray': '8 10', ...anim('a-flow', k * .4) })).join('') + hand(520, 200, 28, 'se repite', C.cempa) + hand(60, 200, 26, 'tiempo ↓', C.tinta3, { transform: 'rotate(-90 60 200)' }); },
    mejor: () => manta(C.crudo2) + [[100, C.grana], [300, C.anil], [500, C.cempa]].map(([x, col], i) => M.madeja(x, 30, .7, col) + s(`M${x},140 C${x},220 300,190 ${280 + i * 20},270`, col, 6)).join('') +
      M.tela(170, 230, 260, 150, { nc: 8, nr: 5, warp: [C.grana, C.grana2], weft: [C.crudo, C.crudo2], hole: [3, 4, 1, 3], hueco: C.tinta2 }) + t(300, 307, 48, '?', C.cempa3, anim('a-blink')) + hand(500, 300, 32, 'PM10', C.grana) + M.flecha(470, 300, 340, 300, C.grana, 4),

    /* ===== 04 · Objetivos ===== */
    ogen: () => manta() + M.tela(40, 90, 230, 220, { nc: 7, nr: 7, warp: [C.grana, C.grana2], weft: [C.crudo, C.crudo2], hole: [2, 4, 2, 4], hueco: C.tinta2, relleno: C.grana2, relleno2: C.crudo, rellenoAnim: anim('a-fade') }) + hand(155, 350, 30, 'imputar', C.grana) +
      M.flecha(290, 200, 350, 200, C.tinta2, 6) + r(370, 100, 200, 200, C.blanco, 12) + M.serie(380, 120, 120, 80, M.onda(10, 2, .8), C.grana, 4) + M.serie(500, 120, 60, 80, M.onda(5, 8, .6), C.grana, 4, { 'stroke-dasharray': '6 8', ...anim('a-flow') }) +
      M.serie(380, 200, 120, 80, M.onda(10, 5, .7), C.grana2, 4) + M.serie(500, 200, 60, 80, M.onda(5, 3, .6), C.grana2, 4, { 'stroke-dasharray': '6 8', ...anim('a-flow') }) + hand(470, 350, 30, 'predecir', C.grana) + hand(470, 80, 24, 'PM10 · PM2.5', C.tinta2),
    o1: () => manta() + [[60, C.grana, 'RAMA'], [150, C.anil, 'REDMET'], [240, C.musgo2, 'externas']].map(([y, col, n]) => M.ovillo(60, y, 30, col, undefined, false) + hand(60, y + 48, 20, n, col) + s(`M90,${y} C150,${y} 140,${170} 190,${170}`, col, 4)).join('') +
      r(190, 60, 290, 250, C.blanco, 10) + r(190, 60, 290, 36, C.grana3, 10) + r(190, 60, 60, 250, C.anil3, 10) + [...Array(6)].map((_, i) => s(`M190,${96 + i * 36} H480`, C.crudo3, 2)).join('') + [...Array(5)].map((_, i) => s(`M${250 + i * 46},60 V310`, C.crudo3, 2)).join('') +
      [...Array(5)].map((_, j) => [...Array(5)].map((_, i) => g(r(258 + i * 46, 104 + j * 36, 30, 20, [C.grana2, C.anil2, C.musgo3][(i + j) % 3], 4), anim('a-pop fb', (i + j) * .12))).join('')).join('') +
      hand(335, 340, 26, 'estación × hora', C.tinta2) + M.libro(510, 190, 60, 130, C.campeche2) + hand(540, 350, 22, 'diccionario', C.campeche),
    o2: () => manta() + M.tela(40, 160, 300, 200, { nc: 10, nr: 6, warp: [C.anil, C.anil2, C.crudo], weft: [C.crudo, C.crudo2], hole: [2, 3, 1, 3], hueco: C.crudo3, marca: C.grana, marcaAnim: anim('a-flow') }) +
      g(M.lupa(240, 110, 70, M.tela(170, 40, 140, 140, { nc: 4, nr: 4, warp: [C.anil, C.anil2], weft: [C.crudo, C.crudo2], hole: [1, 2, 1, 2], hueco: C.crudo3 })), anim('a-glide', 0, '--gx:-80px;--gy:30px')) +
      [40, 80, 20, 60, 30].map((h, i) => r(380 + i * 34, 170 - h, 24, h, C.grana2, 4)).join('') + s('M372,170 H560', C.tinta2, 3) + hand(468, 196, 22, '% huecos', C.tinta2) +
      [80, 50, 30, 18, 44, 22].map((h, i) => s(`M${388 + i * 30},330 V${330 - h}`, C.cempa, 5) + c(388 + i * 30, 330 - h, 7, C.cempa)).join('') + s('M372,330 H560', C.tinta2, 3) + hand(468, 360, 22, 'ACF', C.tinta2),
    o3: () => manta() + [[40, 70, 'interpolación'], [170, 140, 'EM / MICE'], [300, 210, 'recurrentes'], [430, 280, 'GRIN']].map(([x, h, n], i) =>
      r(x, 370 - h, 130, h, [C.musgo3, C.musgo2, C.musgo, '#45531F'][i], 8) + hand(x + 65, 350 - h - 70, 26, n, C.tinta2) +
      [M.aguja(x + 40, 300 - h + 40, x + 100, 300 - h + 20, C.tinta2), M.aguja(x + 30, 300 - h + 40, x + 90, 300 - h + 20, C.tinta2) + M.aguja(x + 46, 300 - h + 54, x + 106, 300 - h + 34, C.grana), M.lanzadera(x + 66, 300 - h + 40, .6, C.cempa), M.grafo([[x + 30, 300 - h + 50], [x + 66, 300 - h + 20], [x + 102, 300 - h + 50]], [[0, 1], [1, 2], [0, 2]], C.crudo, 4) + [[x + 30, 300 - h + 50], [x + 66, 300 - h + 20], [x + 102, 300 - h + 50]].map(([a, b]) => M.nudo(a, b, 10, C.grana)).join('')][i]).join('') +
      s('M70,290 Q230,220 300,180 T520,40', C.grana, 4, { 'stroke-dasharray': '8 10', ...anim('a-flow') }),
    o4: () => manta() + M.tela(30, 90, 160, 200, { nc: 6, nr: 8, warp: [C.campeche, C.campeche2], weft: [C.crudo, C.crudo2] }) + M.tijeras(210, 70, .8, 30) +
      M.tela(220, 90, 160, 200, { nc: 6, nr: 8, warp: [C.campeche, C.campeche2], weft: [C.crudo, C.crudo2], hole: [2, 3, 3, 5], hueco: C.crudo3, marca: C.grana, marcaAnim: anim('a-flow') }) +
      M.tela(410, 90, 160, 200, { nc: 6, nr: 8, warp: [C.campeche, C.campeche2], weft: [C.crudo, C.crudo2], hole: [2, 3, 3, 5], hueco: C.crudo3, relleno: C.campeche3, relleno2: C.crudo2, rellenoAnim: anim('a-fade') }) +
      hand(110, 320, 24, 'real', C.tinta2) + hand(300, 320, 24, 'oculto', C.tinta2) + hand(490, 320, 24, 'reconstruido', C.tinta2) + s('M110,342 Q300,326 490,342', C.grana, 4, { 'stroke-dasharray': '6 8' }) + hand(300, 372, 30, 'MAE · RMSE', C.grana),

    /* ===== 05 · Variables · RAMA ===== */
    v_pm10: () => varV(C.grana, M.tela(220, 70, 340, 240, { nc: 10, nr: 8, warp: [C.grana, C.grana2], weft: [C.crudo, C.crudo2], hole: [4, 6, 3, 5], hueco: C.tinta2, vivo: true, marca: C.crudo, marcaAnim: anim('a-flow') }) + g(M.aguja(470, 120, 540, 60, C.tinta, C.grana), anim('a-bob'))),
    v_pm25: () => varV(C.grana2, M.lupa(380, 190, 140, s('M210,280 C300,240 420,160 560,100', C.grana, 70) + s('M210,280 C300,240 420,160 560,100', C.grana2, 16, { 'stroke-dasharray': '30 14', ...anim('a-flow') }) + s('M210,300 C300,260 420,180 560,120', 'rgba(0,0,0,.12)', 6)) + hand(380, 372, 26, 'fina dentro de la gruesa', C.grana)),
    v_pmco: () => varV(C.madera3, r(200, 340, 400, 60, C.madera2) + [[260, 300], [300, 300], [340, 300], [280, 270], [320, 270], [300, 240]].map(([x, y]) => r(x, y, 38, 28, C.barro, 3)).join('') +
      M.particulas(26, 5, 360, 120, 200, 200, [C.madera3, C.crudo3, C.madera], .9, [10, 22]) + g(s('M470,330 L540,180', C.madera2, 8) + p('M528,170 L560,160 L556,196Z', C.tinta3), anim('a-rock fb')) + hand(460, 70, 28, 'polvo · construcción', C.madera2)),
    v_no: () => varV(C.cempa2, r(200, 330, 400, 70, C.tinta2) + s('M200,364 H600', C.cempa2, 4, { 'stroke-dasharray': '24 20' }) + M.coche(470, 320, 1, C.anil) + M.humo(390, 320, .7, C.crudo3) +
      [[330, 220], [370, 170], [420, 130], [480, 110]].map(([x, y], i) => g(M.nudo(x, y, 14, C.cempa2), anim('a-pop fb', i * .4))).join('') + s('M330,220 L370,170 L420,130 L480,110', C.cempa, 3, { 'stroke-dasharray': '4 6' }) + hand(500, 160, 26, 'nitratos', C.cempa)),
    v_co: () => varV(C.tinta3, M.reloj(270, 130, 60) + [10, 14, 30, 64, 40, 22, 20, 24, 30, 58, 44, 20].map((h, i) => g(r(220 + i * 28, 330 - h * 1.6, 20, h * 1.6, [3, 9].includes(i) ? C.grana2 : C.tinta3, 4), anim('a-grow fb', i * .08))).join('') + s('M210,332 H560', C.tinta, 3) +
      hand(310, 360, 22, 'mañana', C.grana) + hand(480, 360, 22, 'tarde', C.grana) + M.humo(470, 130, .6, C.tinta3)),
    v_so2: () => varV(C.azufre, r(180, 0, 420, 340, '#E9B98A', 0, { opacity: .35 }) + M.volcan(440, 340, 300, 190) + M.humo(440, 140, .9, C.crudo3) + M.fabrica(270, 340, .55) +
      [[350, 90], [420, 60], [500, 80]].map(([x, y], i) => g(M.nudo(x, y, 13, C.azufre), anim('a-pop fb', i * .5))).join('') + hand(520, 30, 26, 'sulfatos', C.campeche) + hand(440, 380, 24, 'Popocatépetl', C.crudo)),
    v_o3: () => varV(C.anil2, r(180, 0, 420, 340, '#F3C98E', 0, { opacity: .45 }) + M.sol(490, 90, 50) + [0, 1, 2].map(i => s(`M${450 - i * 30},${130 + i * 10} L${330 - i * 40},${230 + i * 20}`, C.cempa, 5, { 'stroke-dasharray': '10 10', ...anim('a-flow', i * .3) })).join('') +
      [[300, 250], [250, 290], [350, 300]].map(([x, y], i) => g(M.nudo(x, y, 14, C.anil2), anim('a-pop fb', .3 + i * .4))).join('') + hand(300, 360, 26, 'fotoquímica de la tarde', C.anil)),

    /* ===== REDMET ===== */
    v_tmp: () => varV(C.barro, r(180, 0, 420, 340, '#BFD0DA') + p('M180,340 L260,210 L330,290 L420,240 L520,300 L600,190 L600,340Z', C.campeche2) + r(180, 150, 420, 26, C.cempa3, 0, { opacity: .9 }) + hand(300, 135, 24, 'capa caliente', C.cempa) +
      M.particulas(20, 3, 200, 190, 380, 110, [C.tinta3, C.madera], .85, [8, 14]) + tr(560, 60, 1, r(-8, 0, 16, 120, C.crudo, 8) + c(0, 126, 16, C.anil) + r(-4, 70, 8, 56, C.anil)) + hand(380, 372, 24, 'mañana fría', C.anil)),
    v_rh: () => varV(C.anil3, M.nube(390, 60, .9, C.crudo3) + [0, 1, 2, 3, 4].map(i => g(s(`M${380 + i * 26},${120} l-6,16`, C.anil2, 4), anim('a-drop', i * .3))).join('') +
      g(c(260, 230, 30, C.tinta3), anim('a-pulse fb')) + c(260, 230, 46, 'none', { stroke: C.anil2, 'stroke-width': 4, 'stroke-dasharray': '6 6' }) + hand(260, 300, 24, 'crece con agua', C.anil) + M.particulas(8, 7, 380, 240, 160, 80, [C.tinta3], .5, [6, 10]) + hand(470, 372, 24, 'la lluvia limpia', C.anil)),
    v_wsp: () => varV(C.crudo3, s('M390,30 V370', C.tinta3, 3, { 'stroke-dasharray': '8 8' }) + M.flecha(210, 120, 270, 120, C.anil2, 5) + [...Array(12)].map((_, i) => c(230 + (i % 6) * 22, 320 - Math.floor(i / 6) * 18, 9, C.tinta3)).join('') + hand(290, 70, 24, 'débil: acumula', C.tinta2) +
      M.flecha(410, 120, 570, 120, C.anil, 12) + M.particulas(14, 2, 430, 160, 150, 160, [C.madera3, C.madera], .9, [8, 16]) + hand(490, 70, 24, 'fuerte: levanta', C.tinta2) +
      tr(300, 210, 1, s('M0,0 V60', C.tinta, 4) + g([0, 120, 240].map(a => g(s('M0,0 L30,0', C.tinta, 4) + c(34, 0, 9, C.crudo), { transform: `rotate(${a})` })).join(''), anim('a-spinf fb')))),
    v_wdr: () => varV(C.musgo2, M.tela(200, 150, 380, 200, { nc: 12, nr: 6, warp: [C.crudo, C.crudo2], weft: [C.crudo2, C.crudo] }) + e(330, 260, 40, 20, C.grana2, { opacity: .7 }) + g(e(420, 240, 90, 14, C.grana2, { opacity: .45 }), anim('a-breathe fb')) +
      M.nudo(280, 270, 16, C.musgo) + M.nudo(510, 220, 16, C.musgo) + s('M280,270 L510,220', C.musgo, 4, { 'stroke-dasharray': '10 8', ...anim('a-flow') }) + p('M500,210 l-20,-2 l8,18Z', C.musgo) +
      tr(300, 110, 1, r(-3, -10, 6, 70, C.tinta) + g(s('M0,0 L60,0', C.tinta, 5) + p('M60,-12 L86,0 L60,12Z', C.grana) + p('M-36,-14 L0,0 L-36,14Z', C.tinta), anim('a-vane', 0, 'transform-box:view-box;transform-origin:300px 110px'))) + hand(470, 110, 26, 'el tinte se corre', C.grana)),
    v_pba: () => varV(C.campeche2, [0, 1, 2, 3].map(i => s(`M200,${220 + i * 26} H580`, C.campeche3, 6)).join('') + tr(390, 140, 1, c(0, 0, 90, C.crudo) + c(0, 0, 90, 'none', { stroke: C.tinta, 'stroke-width': 8 }) + p('M-70,-10 A72,72 0 0 1 70,-10 L56,-6 A58,58 0 0 0 -56,-6Z', C.campeche3) + p('M30,-64 A72,72 0 0 1 70,-10 L56,-6 A58,58 0 0 0 24,-50Z', C.grana2) +
      g(s('M0,0 L50,-44', C.tinta, 6), anim('a-rock', 0, 'transform-box:view-box;transform-origin:390px 140px')) + c(0, 0, 9, C.tinta) + hand(0, 40, 26, 'alta', C.grana)) + hand(390, 360, 26, 'episodio mayo 2019', C.campeche)),
    v_uv: () => varV(C.cempa3, r(180, 0, 420, 340, '#F6E1B6', 0, { opacity: .5 }) + M.sol(480, 80, 46) + [0, 1, 2, 3].map(i => s(`M${440 - i * 50},${120} L${380 - i * 50},${210}`, C.campeche2, 4, { 'stroke-dasharray': '6 8', ...anim('a-flow', i * .2) })).join('') +
      g(r(200, 210, 380, 130, C.cempa3, 6, { opacity: .7 }), anim('a-grow fb')) + r(180, 330, 420, 14, C.musgo) + hand(390, 300, 26, 'capa de mezcla', C.cempa) + hand(290, 70, 26, 'UVA · UVB', C.campeche)),

    /* ===== Bases nuevas ===== */
    b_meta: () => nuevaV(C.anil3, p('M200,340 L250,240 L330,280 L400,190 L470,250 L560,170 L600,200 L600,340Z', C.musgo3) + [[250, 240], [330, 280], [400, 190], [470, 250], [560, 170]].map(([x, y], i, a) => (i ? s(`M${a[i - 1][0]},${a[i - 1][1] - 40} L${x},${y - 40}`, C.grana2, 4, { 'stroke-dasharray': '8 8', ...anim('a-flow', i * .2) }) : '') +
      tr(x, y, .9, p('M0,0 C-20,-28 -26,-42 -26,-54 A26,26 0 0 1 26,-54 C26,-42 20,-28 0,0Z', C.grana) + c(0, -54, 9, C.crudo))).join('') + hand(400, 90, 26, 'coordenadas · altitud', C.anil) + hand(400, 372, 24, 'grafo por distancia', C.grana)),
    b_cal: () => nuevaV(C.grana3, M.tarjeta(210, 40, 370, 300, C.crudo, 12) + r(210, 40, 370, 44, C.grana, 12) + r(210, 70, 370, 14, C.grana) + [...Array(20)].map((_, i) => r(224 + (i % 5) * 70, 98 + Math.floor(i / 5) * 58, 60, 48, C.crudo2, 6)).join('') +
      g(t(254, 122, 30, '✦', C.cempa), anim('a-pop fb')) + g(t(394, 180, 30, '✸', C.grana2), anim('a-pop fb', .6)) + tr(324, 238, .4, M.coche(0, 0, 1, C.anil)) + s('M300,218 L348,256 M348,218 L300,256', C.grana, 5) + t(464, 238, 30, '⚠', C.cempa) + M.reloj(534, 296, 20) +
      hand(395, 372, 22, 'festivos · fuegos · contingencias · Hoy No Circula', C.grana)),
    b_era5: () => nuevaV(C.anil2, r(180, 0, 420, 340, '#CFE0EA') + [...Array(6)].map((_, i) => s(`M${200 + i * 70},10 V330`, C.anil3, 2)).join('') + [...Array(5)].map((_, i) => s(`M180,${20 + i * 70} H600`, C.anil3, 2)).join('') +
      p('M180,340 L260,260 L340,300 L430,230 L520,290 L600,250 L600,340Z', C.musgo2) + g(s('M190,170 C300,130 420,200 590,150', C.cempa, 6, { 'stroke-dasharray': '12 10' }), anim('a-bob')) + hand(300, 115, 24, 'capa límite', C.cempa) +
      M.nube(450, 40, .6, C.crudo3) + [0, 1, 2, 3].map(i => g(s(`M${450 + i * 20},${80} l-5,14`, C.anil, 4), anim('a-drop', i * .3))).join('') + hand(520, 130, 24, 'lluvia', C.anil)),
    b_firms: () => nuevaV(C.cempa2, r(180, 0, 420, 340, '#E8D2B4') + M.satelite(420, 60, .55) + p('M420,90 L300,300 L540,300Z', C.cempa3, { opacity: .35, ...anim('a-fade') }) +
      [[330, 280], [410, 300], [480, 270]].map(([x, y], i) => g(p(`M${x},${y} q-16,-20 -4,-44 q4,14 12,10 q-2,-18 12,-30 q2,24 12,34 q8,18 -8,30Z`, C.grana2), anim('a-heat fb', i * .4))).join('') +
      hand(390, 372, 22, 'mayo 2019 · 158 puntos en Neza (14 may)', C.grana)),
    b_cen: () => nuevaV(C.campeche3, r(180, 0, 420, 340, '#DCCFC4') + M.volcan(420, 260, 340, 190) + M.humo(420, 60, .9, C.tinta3) + r(180, 260, 420, 80, C.crudo) +
      M.serie(190, 270, 400, 60, [0, .1, -.1, .05, .8, -.9, .6, -.4, .2, -.1, 0, .1, -.05, 0, .7, -.6, .3, -.1, 0], C.grana, 3, anim('a-fade')) + hand(390, 372, 24, 'actividad del Popocatépetl', C.campeche)),
    b_sat: () => nuevaV(C.anil, r(180, 0, 420, 340, '#1F2A44') + M.estrellas(16, 3, 400, 120, '#FFF3D6', 190, 0) + M.satelite(400, 60, .6) + p('M400,100 L250,260 L550,260Z', C.anil3, { opacity: .25, ...anim('a-fade') }) +
      e(400, 300, 260, 60, C.musgo2) + M.particulas(30, 4, 230, 200, 340, 70, [C.cempa3, C.crudo3], .85, [5, 10]) + hand(400, 372, 24, 'aerosoles desde órbita', C.anil3)),

    /* ===== 06 · Análisis exploratorio ===== */
    e_falt: () => manta() + [30, 70, 20, 50, 90, 40, 15, 60].map((h, i) => r(80 + i * 56, 130 - h, 40, h, C.grana2, 5)).join('') + s('M66,132 H534', C.tinta2, 3) + hand(300, 30, 24, '% faltante por estación', C.grana) +
      M.tela(66, 150, 468, 180, { nc: 8, nr: 6, warp: [C.anil, C.anil2, C.crudo], weft: [C.crudo, C.crudo2], hole: [4, 4, 1, 4], hueco: C.crudo3 }) + r(66 + 4 * 58.5, 180, 58.5, 30, C.crudo3) +
      s('M380,180 V300', C.cempa, 5) + s('M370,180 H390 M370,300 H390', C.cempa, 5) + hand(380, 364, 24, 'tamaño de hueco', C.cempa) + r(66 + 1 * 58.5, 270, 58.5, 30, C.crudo3) + r(66 + 6 * 58.5, 180, 58.5, 30, C.crudo3),
    e_mcar: () => { const ys = M.onda(16, 5, .9); return manta() + M.serie(50, 40, 340, 110, ys, C.anil, 5) + hand(220, 30, 22, 'otra variable', C.anil) +
      ys.map((v, i) => { const x = 50 + i * 340 / 15, miss = v > .35; return miss ? c(x, 190, 11, 'none', { stroke: C.grana, 'stroke-width': 4 }) : c(x, 190, 11, C.tinta2); }).join('') + hand(220, 226, 22, '¿falta? (indicador)', C.grana) +
      s('M430,320 C490,320 500,170 560,170', C.grana, 5) + s('M420,330 H570 M420,330 V150', C.tinta3, 3) + [[440, 320], [460, 320], [480, 318], [540, 172], [555, 170], [520, 176]].map(([x, y]) => c(x, y, 6, C.tinta2)).join('') + hand(495, 360, 22, 'regresión logística', C.grana) +
      tr(160, 320, 1, g(r(-90, -40, 180, 64, C.crudo, 10, { stroke: C.campeche, 'stroke-width': 4 }) + t(0, -8, 24, 'Little', C.campeche), anim('a-rock fb'))); },
    e_cont: () => { const N = ['PM10', 'PM2.5', 'SO₂', 'NO₂', 'CO'], x0 = 190, y0 = 70, sz = 56;
      return manta() + N.map((n, i) => t(x0 - 46, y0 + i * sz + sz / 2, 18, n, C.tinta2) + t(x0 + i * sz + sz / 2, y0 - 22, 18, n, C.tinta2)).join('') +
        [...Array(25)].map((_, k) => { const i = k % 5, j = Math.floor(k / 5), x = x0 + i * sz, y = y0 + j * sz; return r(x + 3, y + 3, sz - 6, sz - 6, C.blanco, 6) + (i === j ? s(`M${x + 12},${y + 12} L${x + sz - 12},${y + sz - 12} M${x + sz - 12},${y + 12} L${x + 12},${y + sz - 12}`, C.grana, 7) : g(t(x + sz / 2, y + sz / 2 + 2, 22, '?', C.crudo3), anim('a-blink', k * .07))); }).join('') +
        M.aguja(500, 120, 560, 60, C.tinta2, C.grana) + hand(520, 360, 24, 'por bordar', C.grana); },
    e_met: () => { const cx = 300, cy = 210, I = [[110, 90, 'temperatura', C.barro], [490, 90, 'humedad', C.anil2], [110, 330, 'viento', C.musgo2], [490, 330, 'presión', C.campeche2]];
      return manta() + I.map(([x, y, n, col], i) => s(`M${cx},${cy} L${x},${y}`, col, 5, { 'stroke-dasharray': '10 8', ...anim('a-flow', i * .25) }) + c(x, y, 40, col) + hand(x, y + 4, 22, n, C.crudo)).join('') + M.madeja(cx, cy - 80, .9, C.grana) + hand(cx, cy + 92, 28, 'PM', C.grana); },
    e_est: () => manta() + s('M80,320 H540 M80,320 V60', C.tinta2, 4) + hand(310, 356, 24, 'distancia', C.tinta2) + hand(46, 190, 24, 'correlación', C.tinta2, { transform: 'rotate(-90 46 190)' }) +
      [[110, 90], [150, 120], [180, 110], [230, 160], [260, 140], [300, 200], [340, 180], [380, 240], [430, 230], [480, 270], [510, 250], [200, 150], [320, 230]].map(([x, y], i) => g(c(x, y, 9, C.cempa), anim('a-pop fb', i * .1))).join('') +
      s('M100,90 C250,150 380,240 530,270', C.grana, 4, { 'stroke-dasharray': '8 10' }) + t(500, 200, 36, '?', C.grana, anim('a-blink')) + M.nudo(430, 80, 14, C.anil) + M.nudo(520, 120, 14, C.anil) + s('M430,80 L520,120', C.madera, 4),
    e_acf: () => manta() + s('M60,220 H560', C.tinta2, 3) + [1, .7, .45, .3, .2, .25, .35, .5, .35, .2, .1, .15, .3, .44, .3, .15].map((v, i) => s(`M${70 + i * 30},220 V${220 - v * 160}`, C.cempa, 5) + c(70 + i * 30, 220 - v * 160, 7, i === 7 || i === 13 ? C.grana : C.cempa)).join('') +
      hand(300, 36, 24, 'ACF', C.tinta2) + M.sol(130, 320, 26) + hand(130, 372, 22, 'diario', C.cempa) + [...Array(7)].map((_, i) => r(234 + i * 20, 304, 16, 30, i > 4 ? C.grana2 : C.crudo3, 3)).join('') + hand(300, 372, 22, 'semanal', C.cempa) +
      c(470, 320, 30, 'none', { stroke: C.musgo, 'stroke-width': 4 }) + [...Array(12)].map((_, i) => c(470 + Math.cos(i * Math.PI / 6) * 30, 320 + Math.sin(i * Math.PI / 6) * 30, 5, C.musgo)).join('') + hand(470, 372, 22, 'anual', C.cempa),

    /* ===== 07 · Aprender (escuela de noche: pizarrón y libros) ===== */
    a_ann: () => { const Ls = [[120, [110, 200, 290]], [300, [80, 160, 240, 320]], [480, [200]]]; let o = pizarra();
      Ls.forEach(([x, ys], li) => { if (li < 2) ys.forEach(y => Ls[li + 1][1].forEach(y2 => o += L(`M${x},${y} L${Ls[li + 1][0]},${y2}`, 2))); });
      Ls.forEach(([x, ys], li) => ys.forEach((y, i) => o += c(x, y, 20, C.pizarra) + c(x, y, 20, C.cempa3, { ...anim('a-glowf', li * .6 + i * .15), 'fill-opacity': .3 }) + c(x, y, 20, 'none', { stroke: G, 'stroke-width': 4 })));
      return o + gt(300, 370, 28, 'red neuronal'); },
    a_rnn: () => pizarra() + [[120, 5, '50'], [300, 9, '250'], [470, 1, '1']].map(([x, n, lab]) => [...Array(n)].map((_, i) => c(x, 200 + (i - (n - 1) / 2) * 30, 11, 'none', { stroke: G, 'stroke-width': 3 })).join('') + gt(x, 360, 34, lab)).join('') +
      L('M140,200 L270,200', 3) + L('M330,200 L450,200', 3) + p('M268,192 L282,200 L268,208Z', G) + p('M448,192 L462,200 L448,208Z', G) + L('M300,50 C360,20 380,60 330,64', 4) + p('M330,56 L318,66 L334,72Z', G) + gt(470, 60, 30, 'Elman · LSTM · GRU', { fill: C.cempa3 }),
    a_mice: () => pizarra() + [...Array(4)].map((_, j) => [...Array(5)].map((_, i) => { const x = 80 + i * 70, y = 70 + j * 60, miss = (i * 3 + j * 2) % 5 === 1; return L(`M${x},${y} h60 v50 h-60Z`, 3) + (miss ? g(gt(x + 30, y + 26, 30, '?'), anim('a-seq1')) + g(c(x + 30, y + 25, 12, C.cempa3, { opacity: .8 }), anim('a-seq3')) : c(x + 30, y + 25, 6, G, { opacity: .6 })); }).join('')).join('') +
      g(L('M470,140 A60,60 0 1 1 470,240') + p('M462,236 L478,246 L476,228Z', G), anim('a-spin fb')) + gt(500, 330, 30, 'm pasadas'),
    a_grin: () => { const P = [[140, 120], [300, 90], [460, 140], [200, 280], [400, 280]], E = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 4]];
      return pizarra() + E.map(([a, b]) => L(`M${P[a][0]},${P[a][1]} L${P[b][0]},${P[b][1]}`, 3) + s(`M${P[a][0]},${P[a][1]} L${P[b][0]},${P[b][1]}`, C.cempa3, 4, { 'stroke-dasharray': '6 14', ...anim('a-flow') })).join('') +
        P.map(([x, y]) => c(x, y, 18, C.pizarra) + c(x, y, 18, 'none', { stroke: G, 'stroke-width': 4 }) + L(`M${x + 12},${y - 14} C${x + 40},${y - 50} ${x - 10},${y - 56} ${x - 6},${y - 20}`, 3)).join('') + gt(300, 360, 30, 'grafo + memoria'); },
    a_multi: () => pizarra() + [...Array(9)].map((_, k) => { const i = k % 3, j = Math.floor(k / 3), x = 120 + i * 130, y = 40 + j * 110; const q = M.rng(k + 2); return L(`M${x},${y} h110 v96 h-110Z`, 3) + (i === j ? gt(x + 55, y + 50, 26, ['X₁', 'X₂', 'X₃'][i]) : [...Array(10)].map(() => c(x + 10 + q() * 90, y + 10 + q() * 76, 4, G)).join('')); }).join(''),
    a_acf: () => pizarra() + L(`M60,100 ${M.onda(30, 8, .8).map((v, i) => `L${60 + i * 16},${100 - v * 50}`).join(' ')}`, 3) + L('M60,280 H300 M330,280 H560', 3) +
      [1, .7, .5, .3, .2, .3, .45].map((v, i) => L(`M${80 + i * 32},280 V${280 - v * 110}`, 6)).join('') + [1, .6, -.2, .1, .05, -.08, .04].map((v, i) => L(`M${350 + i * 32},280 V${280 - v * 110}`, 6)).join('') + gt(180, 340, 30, 'ACF') + gt(440, 340, 30, 'PACF'),
    a_pru: () => pizarra() + [[120, 'MCAR'], [300, 'MAR'], [480, 'MNAR']].map(([x, n], i) => L(`M${x - 60},90 h120 v120 h-120Z`, 3) + s(`M${x - 24},${120 + i * 10} h48 v40 h-48Z`, C.cempa3, 4, { 'stroke-dasharray': '6 6', ...anim('a-flow', i * .3) }) + gt(x, 250, 30, n)).join('') + gt(300, 330, 30, 'prueba de Little · regresión logística', { fill: C.cempa3 }),
    a_dl: () => noche() + M.lampara(300, -20, 40, .8) + r(40, 350, 520, 20, C.madera) + [['Keras', C.grana, 280], ['PyTorch', C.cempa, 300], ['PyTorch Geometric', C.anil, 300], ['Torch Spatiotemporal', C.musgo, 310], ['PyPOTS', C.campeche2, 270]].map(([n, col, h], i) => M.libro(70 + i * 96, 350 - h, 80, h, col, n, 'rgba(255,255,255,.3)', 21)).join(''),
    a_est: () => noche() + M.lampara(300, -20, 40, .8) + r(40, 350, 520, 20, C.madera) + [['statsmodels', C.anil2, 290], ['scikit-learn', C.cempa, 270]].map(([n, col, h], i) => M.libro(160 + i * 120, 350 - h, 96, h, col, n, 'rgba(255,255,255,.3)', 26)).join('') + M.ovillo(460, 320, 30, C.grana, undefined, false),
    a_tda: () => noche() + M.lampara(300, -20, 40, .8) + r(40, 350, 520, 20, C.madera) + [['giotto-tda', C.campeche2, 280], ['persim', C.grana2, 240], ['mogutda', C.musgo2, 260], ['ripser.py', C.anil2, 290], ['gudhi', C.cempa, 250]].map(([n, col, h], i) => M.libro(70 + i * 96, 350 - h, 80, h, col, n, 'rgba(255,255,255,.3)', 22)).join(''),
  };
  return id => V[id] ? M.svg('0 0 600 400', V[id]()) : null;
})();
