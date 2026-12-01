/* Minimal animated icons. Every icon is drawn in a 100×100 box.
   Colors: currentColor (.k .kf) = the card's text color, var(--ac) (.as .af) = the section accent.
   Animations only run when an ancestor has the class "live" (the focused card). */
window.ICONS = (() => {
  const st = s => (s ? ` style="${s}"` : '');
  const c = (x, y, r, cl = 'k', s = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cl}"${st(s)}/>`;
  const p = (d, cl = 'k', s = '', extra = '') => `<path d="${d}" class="${cl}"${st(s)} ${extra}/>`;
  const l = (x1, y1, x2, y2, cl = 'k', s = '') => p(`M${x1} ${y1}L${x2} ${y2}`, cl, s);
  const r = (x, y, w, h, rx = 0, cl = 'k', s = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cl}"${st(s)}/>`;
  const g = (cl, inner, s = '') => `<g class="${cl}"${st(s)}>${inner}</g>`;
  const t = (x, y, size, txt, cl = 'tx') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" class="${cl}">${txt}</text>`;
  const D = s => `animation-delay:${s}s`;
  const drawn = (d, cl = 'as a-draw', s = '') => p(d, cl, s, 'pathLength="1"');
  const node = (x, y, rr, i, step = .45) => c(x, y, rr, 'af a-glow', D(i * step)) + c(x, y, rr, 'k');
  const edges = (pts, pairs, cl = 'kt') => pairs.map(([a, b]) => l(pts[a][0], pts[a][1], pts[b][0], pts[b][1], cl)).join('');
  const G5 = [[50, 18], [20, 42], [80, 42], [32, 80], [70, 80]];
  const G5E = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [1, 2]];

  const icons = {
    /* ---- sections ---- */
    antenna: () => l(50, 46, 50, 90) + l(34, 90, 66, 90) + l(50, 60, 38, 90, 'kt') + l(50, 60, 62, 90, 'kt') + c(50, 40, 6, 'af') +
      p('M38 28 Q30 40 38 52', 'as a-blink') + p('M62 28 Q70 40 62 52', 'as a-blink') +
      p('M28 18 Q14 40 28 62', 'as a-blink', D(.5)) + p('M72 18 Q86 40 72 62', 'as a-blink', D(.5)),
    gear: () => {
      let teeth = '';
      for (let i = 0; i < 8; i++) teeth += `<rect x="45" y="12" width="10" height="14" rx="2" class="k" transform="rotate(${i * 45} 50 50)"/>`;
      return g('a-spin fb', teeth + c(50, 50, 24) + c(50, 50, 9, 'af'));
    },
    magnifier: () => g('a-rock fb', c(42, 42, 24) + l(60, 60, 84, 84) + c(36, 38, 4, 'af') + c(48, 46, 3, 'af') + c(40, 50, 2.5, 'af')),
    infer: () => {
      let s = '';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const known = (i * 5 + j) % 7 === 0;
        s += known ? c(18 + j * 16, 18 + i * 16, 5, 'af') : c(18 + j * 16, 18 + i * 16, 3, 'kf a-fade', D(((i + j) % 5) * .3));
      }
      return s;
    },
    forecast: () => l(12, 88, 88, 88, 'kt') + l(12, 12, 12, 88, 'kt') + p('M14 70 L30 58 L44 64 L58 44') + p('M58 44 L72 36 L86 22', 'as dash a-flow') + c(58, 44, 5, 'af a-pulse fb'),
    db: () => g('a-bob', p('M24 26 v48 a26 9 0 0 0 52 0 v-48') + p('M24 26 a26 9 0 0 0 52 0 a26 9 0 0 0 -52 0') + p('M24 42 a26 9 0 0 0 52 0', 'kt') + p('M24 58 a26 9 0 0 0 52 0', 'kt')) + c(66, 74, 4, 'af a-blink'),
    flag: () => p('M10 88 L42 36 L56 56 L66 44 L92 88 Z') + l(66, 44, 66, 14) + g('a-rock', p('M66 14 L86 20 L66 28 Z', 'af'), 'transform-box:view-box;transform-origin:66px 21px'),

    /* ---- data acquisition ---- */
    pm: () => [[30, 34, 9, 0], [64, 26, 6, .4], [52, 58, 11, .8], [24, 70, 5, 1.2], [76, 62, 7, .2], [42, 82, 4, .6], [80, 84, 3.5, 1]].map(([x, y, rr, dl]) => c(x, y, rr, rr > 6 ? 'af a-bob' : 'kf a-bob', D(dl))).join(''),
    gas: () => g('a-rock fb', c(38, 52, 12) + c(66, 34, 8, 'af') + c(68, 70, 8, 'af') + l(48, 46, 59, 39) + l(48, 58, 61, 66)) + c(20, 24, 4, 'kf a-bob') + c(84, 86, 3, 'kf a-bob', D(.6)),
    aqi: () => p('M18 70 A32 32 0 0 1 34 42', '', 'stroke:#4bd17a;stroke-width:9;fill:none') + p('M38 39 A32 32 0 0 1 62 39', '', 'stroke:#ffd447;stroke-width:9;fill:none') +
      p('M66 42 A32 32 0 0 1 82 70', '', 'stroke:#ff5a5a;stroke-width:9;fill:none') + g('a-rock', l(50, 70, 36, 46), 'transform-box:view-box;transform-origin:50px 70px') + c(50, 70, 5, 'kf'),
    station: () => r(26, 54, 48, 36, 3) + p('M22 54 L50 38 L78 54') + l(50, 38, 50, 16) + c(50, 13, 4, 'af a-blink') + r(36, 66, 10, 10, 1, 'kt') + r(54, 66, 10, 24, 1, 'kt'),
    lowcost: () => l(30, 94, 30, 14) + r(36, 30, 32, 24, 5) + c(60, 42, 3.5, 'af a-blink') + l(42, 38, 52, 38, 'kt') + l(42, 46, 50, 46, 'kt') + p('M74 34 Q80 42 74 50', 'as a-blink', D(.3)) + p('M80 28 Q90 42 80 56', 'as a-blink', D(.6)),
    phone: () => r(32, 12, 36, 76, 8) + c(50, 24, 4) + l(44, 78, 56, 78, 'kt') + r(38, 34, 24, 34, 3, 'ab') + g('a-blink', l(74, 18, 84, 10, 'as') + l(76, 26, 88, 26, 'as') + l(74, 34, 84, 42, 'as')),
    bike: () => g('a-spin fb', c(26, 64, 16) + l(26, 48, 26, 80, 'kt') + l(10, 64, 42, 64, 'kt')) + g('a-spin fb', c(74, 64, 16) + l(74, 48, 74, 80, 'kt') + l(58, 64, 90, 64, 'kt')) +
      p('M26 64 L42 38 L64 38 L74 64 M42 38 L52 64 L64 38') + r(40, 22, 18, 12, 3, 'af') + c(54, 28, 2, 'kf a-blink'),
    social: () => p('M18 22 h64 a8 8 0 0 1 8 8 v30 a8 8 0 0 1 -8 8 h-36 l-16 14 v-14 h-12 a8 8 0 0 1 -8 -8 v-30 a8 8 0 0 1 8 -8z') +
      c(36, 45, 4.5, 'af a-blink') + c(50, 45, 4.5, 'af a-blink', D(.3)) + c(64, 45, 4.5, 'af a-blink', D(.6)),
    satellite: () => p('M50 64 L32 94 M50 64 L68 94', 'as dash a-flow') + g('a-rock fb', r(42, 34, 16, 26, 3) + r(10, 40, 26, 14, 2, 'as') + l(19, 40, 19, 54, 'as') + l(27, 40, 27, 54, 'as') +
      r(64, 40, 26, 14, 2, 'as') + l(73, 40, 73, 54, 'as') + l(81, 40, 81, 54, 'as') + l(36, 47, 42, 47) + l(58, 47, 64, 47) + l(50, 34, 50, 22) + c(50, 19, 3.5, 'af')),
    aod: () => c(80, 18, 8, 'af a-pulse fb') + r(26, 20, 34, 70, 6) + [[36, 34, 0], [50, 44, .5], [38, 58, 1], [50, 70, .3], [40, 80, .8]].map(([x, y, dl]) => c(x, y, 3.5, 'kf a-bob', D(dl))).join('') + p('M74 28 L44 94', 'as dash a-flow'),

    /* ---- pre-processing ---- */
    target: () => c(50, 50, 34) + c(50, 50, 20, 'kt') + l(50, 8, 50, 24) + l(50, 76, 50, 92) + l(8, 50, 24, 50) + l(76, 50, 92, 50) + c(50, 50, 7, 'af a-pulse fb'),
    regress: () => [[18, 76], [28, 66], [34, 72], [44, 56], [54, 50], [58, 58], [68, 40], [78, 34], [84, 26]].map(([x, y], i) => c(x, y, 3.5, 'kf a-bob', D(i * .15))).join('') + drawn('M12 80 L90 22'),
    seq2pt: () => [20, 34, 26, 44].map((h, i) => r(10 + i * 12, 70 - h, 8, h, 2, 'kt')).join('') + p('M60 50 H74', 'as dash a-flow') + p('M70 44 L76 50 L70 56', 'as') + c(86, 50, 7, 'af a-pulse fb'),
    puzzle: () => p('M8 62 Q20 40 32 52') + p('M68 44 Q80 30 92 40') + g('a-bob', p('M36 34 h10 a5 5 0 0 1 10 0 h10 v26 h-30z', 'af')),
    interp: () => p('M8 66 Q22 40 38 52') + p('M62 42 Q78 26 92 38') + p('M38 52 Q50 60 62 42', 'as dash a-blink') + c(38, 52, 4, 'kf') + c(62, 42, 4, 'kf'),
    multiview: () => r(12, 22, 46, 46, 8) + r(42, 34, 46, 46, 8, 'as a-pulse fb') + c(35, 45, 4, 'kf') + c(65, 57, 4, 'af'),
    birnn: () => [0, 1, 2, 3].map(i => r(10 + i * 21, 40, 16, 20, 4)).join('') + p('M10 28 H88', 'as dash a-flow') + p('M84 24 L90 28 L84 32', 'as') + p('M90 72 H12', 'as dash a-flowr') + p('M16 68 L10 72 L16 76', 'as'),
    gan: () => r(8, 30, 34, 40, 8) + t(25, 57, 22, 'G') + r(58, 30, 34, 40, 8, 'as') + t(75, 57, 22, 'D', 'tx') + p('M42 42 H58', 'as dash a-flow') + p('M58 58 H42', 'k dash a-flowr'),
    gnn: () => edges(G5, G5E) + G5.map((q, i) => node(q[0], q[1], 7, i)).join(''),
    attn: () => [[16, 22], [84, 22], [16, 78], [84, 78], [50, 12]].map(([x, y], i) => l(50, 56, x, y, 'as a-fade', D(i * .35)) + c(x, y, 6, 'kf')).join('') + c(50, 56, 10, 'af'),
    cube: () => g('a-rock fb', p('M50 14 L84 32 L84 70 L50 88 L16 70 L16 32 Z') + p('M16 32 L50 50 L84 32 M50 50 L50 88', 'kt') + p('M50 50 L84 32 L84 70 L50 88 Z', 'ab')),
    sequence: () => [0, 1, 2, 3, 4, 5].map(i => c(12 + i * 15.2, 50, 6, 'af a-glow', D(i * .3)) + c(12 + i * 15.2, 50, 6)).join('') + l(8, 66, 92, 66, 'kt'),
    matrix: () => { let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += r(14 + j * 19, 14 + i * 19, 15, 15, 3, (i + j) % 3 ? 'k' : 'af a-glow', (i + j) % 3 ? '' : D((i + j) * .3)); return s; },
    tensor: () => [2, 1, 0].map(k => { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += r(14 + k * 10 + j * 18, 30 - k * 10 + i * 18, 14, 14, 3, k === 0 && (i + j) % 2 === 0 ? 'af a-glow' : k === 0 ? 'k' : 'kt', D((i + j) * .3)); return s; }).join(''),
    graph: () => edges(G5, G5E, 'k') + G5.map((q, i) => c(q[0], q[1], 7, i === 0 ? 'af a-pulse fb' : 'kf')).join(''),

    /* ---- pattern mining ---- */
    hotspot: () => c(50, 56, 34, 'as a-pulse fb', D(.6)) + c(50, 56, 22, 'as a-pulse fb', D(.3)) + p('M50 30 C62 44 66 52 62 62 A12 12 0 0 1 38 62 C34 52 42 46 50 30 Z', 'af'),
    fsm: () => { const P = [[16, 30], [34, 14], [34, 46], [66, 54], [84, 38], [84, 70], [50, 84]]; return edges(P, [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5], [2, 3], [5, 6], [6, 3]]) + P.map((q, i) => c(q[0], q[1], 6, i < 6 ? 'af a-glow' : 'kf', i < 6 ? D(i < 3 ? 0 : 0) : '')).join('') + p('M10 8 L44 8 L44 54 L10 54Z', 'kt dash') + p('M60 30 L92 30 L92 78 L60 78Z', 'kt dash'); },
    meanshift: () => [[14, 20], [86, 18], [12, 80], [88, 84], [50, 10], [50, 92], [10, 50], [90, 50], [28, 34], [72, 70]].map(([x, y], i) => c(x, y, 4, 'kf a-drift', `--dx:${(50 - x) * .62}px;--dy:${(50 - y) * .62}px;${D(i * .1)}`)).join('') + c(50, 50, 9, 'af') + c(50, 50, 18, 'as dash'),
    rf: () => [[22, 0], [50, .5], [78, 1]].map(([x, dl]) => g('a-rock fb', p(`M${x} 18 L${x + 16} 58 L${x - 16} 58 Z`, x === 50 ? 'af' : 'k') + l(x, 58, x, 82), D(dl))).join('') + l(8, 84, 92, 84, 'kt'),
    wind: () => [24, 50, 76].map((y, i) => p(`M8 ${y} Q30 ${y - 14} 50 ${y} T92 ${y}`, i === 1 ? 'as dash a-flow' : 'k dash a-flow', D(i * .3))).join(''),
    causal: () => { const P = [[18, 24], [50, 50], [82, 24], [50, 86]]; return [[0, 1], [2, 1], [1, 3], [0, 3]].map(([a, b]) => p(`M${P[a][0]} ${P[a][1]} L${P[b][0]} ${P[b][1]}`, 'as dash a-flow')).join('') + P.map((q, i) => c(q[0], q[1], 8, i === 1 ? 'af' : 'kf')).join(''); },
    bayes: () => { const P = [[50, 16], [22, 50], [78, 50], [50, 84]]; return edges(P, [[0, 1], [0, 2], [1, 3], [2, 3]], 'k') + P.map((q, i) => c(q[0], q[1], 9, i === 3 ? 'af a-pulse fb' : 'kf')).join('') + t(50, 21, 12, 'P', 'tx'); },
    cascade: () => { const P = [[14, 16], [34, 36], [54, 56], [74, 76], [90, 92]]; return edges(P, [[0, 1], [1, 2], [2, 3], [3, 4]], 'k') + l(34, 36, 70, 26, 'kt') + l(54, 56, 22, 78, 'kt') + P.map((q, i) => node(q[0], q[1], 6.5, i, .5)).join('') + c(70, 26, 5, 'kf') + c(22, 78, 5, 'kf'); },
    sync: () => p('M6 36 Q20 16 34 36 T62 36 T90 36', 'as dash a-flow') + p('M6 64 Q20 44 34 64 T62 64 T90 64', 'k dash a-flow'),
    wavelet: () => l(6, 50, 94, 50, 'kt') + drawn('M6 50 C24 50 28 50 34 40 S42 20 50 50 S58 80 66 60 S76 50 94 50'),
    tsclust: () => p('M8 30 L28 22 L48 32 L68 18 L92 26', 'as') + p('M8 38 L28 30 L48 38 L68 28 L92 34', 'as a-fade') + p('M8 70 L28 78 L48 64 L68 76 L92 66') + p('M8 78 L28 84 L48 72 L68 84 L92 74', 'k a-fade', D(.6)),
    ptree: () => { const P = [[50, 14], [28, 48], [72, 48], [16, 84], [40, 84], [60, 84], [84, 84]]; return edges(P, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 'k') + P.map((q, i) => node(q[0], q[1], 6, i < 3 ? i : 3 + (i % 2), .4)).join(''); },

    /* ---- inference ---- */
    pin: () => c(50, 78, 18, 'as a-pulse fb') + p('M50 80 C36 60 28 48 28 36 A22 22 0 0 1 72 36 C72 48 64 60 50 80 Z') + c(50, 36, 8, 'af'),
    idw: () => [[14, 18, 2], [88, 30, 4], [20, 82, 5], [80, 84, 2.5]].map(([x, y, w]) => l(50, 50, x, y, '', `stroke:var(--ac);stroke-width:${w};stroke-linecap:round`) + c(x, y, 7, 'kf')).join('') + c(50, 50, 10, 'af a-pulse fb') + t(50, 55, 13, '?', 'tx'),
    kriging: () => [36, 26, 16].map((rr, i) => `<ellipse cx="50" cy="52" rx="${rr * 1.25}" ry="${rr}" class="as a-fade" style="${D(i * .4)}"/>`).join('') + c(50, 52, 6, 'af') + c(18, 20, 4, 'kf') + c(84, 80, 4, 'kf') + c(86, 22, 4, 'kf'),
    lur: () => r(8, 48, 16, 40, 2) + r(28, 34, 14, 54, 2) + c(56, 66, 10, 'kt') + l(56, 76, 56, 88, 'kt') + l(4, 90, 70, 90) + p('M72 50 H86', 'as dash a-flow') + c(90, 50, 6, 'af a-pulse fb'),
    gp: () => g('a-breathe fb', p('M8 56 C24 30 40 32 50 46 S76 72 92 44 L92 30 C76 58 62 30 50 28 S24 14 8 40 Z', 'ab')) + p('M8 48 C24 22 40 26 50 38 S76 66 92 38', 'as') + c(30, 30, 3.5, 'kf') + c(70, 54, 3.5, 'kf'),
    sparse: () => { let s = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) s += r(12 + j * 16, 12 + i * 16, 12, 12, 2.5, [1, 8, 17, 23].includes(i * 5 + j) ? 'af' : 'kt'); return s; },
    cs: () => [[16, 30], [40, 60], [64, 22], [84, 52]].map(([x, h]) => l(x, 88, x, 88 - h, 'k')).join('') + drawn('M6 70 C18 40 28 30 40 44 S58 76 70 52 S86 28 94 40'),
    mc: () => { let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += r(6 + j * 11, 28 + i * 11, 8, 8, 2, (i * 4 + j) % 5 ? 'kt' : 'kf'); return s + t(55, 56, 18, '≈', 'tx') + r(64, 28, 8, 42, 3, 'af a-pulse fb') + r(76, 28, 18, 8, 3, 'as'); },
    td: () => g('a-rock fb', p('M30 30 L52 20 L74 30 L74 56 L52 66 L30 56 Z', 'ab') + p('M30 30 L52 20 L74 30 L74 56 L52 66 L30 56 Z')) + r(8, 74, 26, 8, 3, 'af') + r(40, 80, 26, 8, 3, 'as') + r(72, 74, 20, 8, 3, 'af'),
    ssl: () => [[18, 22, 1], [50, 18, 0], [82, 26, 0], [26, 52, 0], [58, 48, 1], [84, 58, 0], [20, 82, 0], [52, 80, 0], [80, 86, 1]].map(([x, y, k], i) => k ? c(x, y, 7, 'af') : c(x, y, 7, 'af a-glow', D(.4 + i * .25)) + c(x, y, 7)).join(''),
    cotrain: () => c(26, 50, 16) + c(74, 50, 16, 'as') + t(26, 55, 13, 'A', 'tx') + t(74, 55, 13, 'B', 'tx') + p('M38 36 Q50 24 62 36', 'as dash a-flow') + p('M62 64 Q50 76 38 64', 'k dash a-flow'),
    labelprop: () => { const P = [[16, 50], [40, 24], [40, 76], [66, 32], [66, 70], [88, 50]]; return edges(P, [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 2]]) + P.map((q, i) => node(q[0], q[1], 7, [0, 1, 1, 2, 2, 3][i], .55)).join(''); },
    consreg: () => p('M8 44 C26 22 40 28 52 40 S78 62 92 40', 'as') + p('M8 56 C26 34 40 40 52 52 S78 74 92 52', 'k a-bob') + l(44, 84, 56, 84, 'kt') + l(44, 90, 56, 90, 'kt'),
    nn: () => { const L = [[18, [30, 50, 70]], [50, [20, 40, 60, 80]], [82, [40, 60]]]; let e = '', n = '', k = 0; for (let a = 0; a < 2; a++) for (const y1 of L[a][1]) for (const y2 of L[a + 1][1]) e += l(L[a][0], y1, L[a + 1][0], y2, 'kt'); L.forEach(([x, ys], li) => ys.forEach(y => { n += node(x, y, 6.5, li * 1.2 + (k++ % 2) * .3, .5); })); return e + n; },
    ae: () => [[10, 60], [26, 40], [42, 18], [58, 40], [74, 60]].map(([x, h], i) => r(x, 50 - h / 2, 12, h, 4, i === 2 ? 'af a-pulse fb' : 'k')).join('') + l(4, 92, 96, 92, 'kt'),
    gcn: () => { const P = [[50, 50], [16, 20], [84, 20], [16, 80], [84, 80]]; return P.slice(1).map(q => p(`M${q[0]} ${q[1]} L50 50`, 'as dash a-flow')).join('') + P.map((q, i) => c(q[0], q[1], i ? 7 : 11, i ? 'kf' : 'af a-pulse fb')).join(''); },

    /* ---- forecasting ---- */
    clock: () => c(50, 50, 38) + g('a-spin', l(50, 50, 50, 22), 'transform-box:view-box;transform-origin:50px 50px') + g('a-spinf', l(50, 50, 70, 50, 'as'), 'transform-box:view-box;transform-origin:50px 50px') + c(50, 50, 4, 'kf'),
    linreg: () => [[14, 74], [24, 66], [32, 70], [42, 56], [52, 52]].map(([x, y]) => c(x, y, 3.5, 'kf')).join('') + l(10, 76, 56, 48, 'k') + p('M56 48 L90 28', 'as dash a-flow'),
    tcn: () => { let s = ''; const ys = [84, 62, 40, 18]; for (let lv = 0; lv < 3; lv++) { const step = 2 ** lv; for (let i = 7; i >= 0; i -= step * 2) { const x = 10 + i * 11.4; s += l(x, ys[lv], x, ys[lv + 1], 'kt') + l(x - step * 11.4, ys[lv], x, ys[lv + 1], 'kt'); } } for (let i = 0; i < 8; i++) s += c(10 + i * 11.4, 84, 4, 'kf'); return s + c(89.8, 18, 6, 'af a-pulse fb') + c(89.8, 62, 4, 'kf') + c(67, 62, 4, 'kf') + c(89.8, 40, 4, 'kf'); },
    rnn: () => r(30, 36, 40, 30, 8) + l(50, 92, 50, 66) + l(50, 36, 50, 10, 'as') + g('a-spin', p('M70 44 A18 18 0 1 1 70 58', 'as dash'), 'transform-box:view-box;transform-origin:72px 51px') + c(50, 51, 5, 'af a-pulse fb'),
    tattn: () => [0, 1, 2, 3, 4, 5, 6].map(i => r(8 + i * 12.5, 60 - [10, 18, 14, 28, 22, 34, 20][i], 9, [10, 18, 14, 28, 22, 34, 20][i], 2, 'k')).join('') + l(6, 66, 94, 66, 'kt') + r(18, 18, 26, 54, 6, 'ab a-scan', '--sx:46px'),
    map: () => p('M10 24 L36 14 L64 24 L90 14 L90 78 L64 88 L36 78 L10 88 Z') + l(36, 14, 36, 78, 'kt') + l(64, 24, 64, 88, 'kt') + c(24, 48, 5, 'af a-blink') + c(52, 60, 5, 'af a-blink', D(.5)) + c(76, 40, 5, 'af a-blink', D(1)),
    feature: () => { let s = c(50, 50, 40) + c(50, 50, 26, 'kt') + c(50, 50, 12, 'kt'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; s += l(50 - 40 * Math.cos(a), 50 - 40 * Math.sin(a), 50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a), 'kt'); } return s + p('M50 50 L90 50 A40 40 0 0 0 78.3 21.7 Z', 'ab a-fade') + c(50, 50, 5, 'af'); },
    attnsp: () => [[16, 18, 6], [84, 22, 2], [14, 80, 3], [86, 78, 5], [50, 90, 1.5]].map(([x, y, w], i) => l(50, 48, x, y, 'a-fade', `stroke:var(--ac);stroke-width:${w};stroke-linecap:round;${D(i * .3)}`) + c(x, y, 6, 'kf')).join('') + c(50, 48, 10, 'af'),
    graphcons: () => G5E.map(([a, b], i) => p(`M${G5[a][0]} ${G5[a][1]} L${G5[b][0]} ${G5[b][1]}`, 'as a-draw', D(i * .4), 'pathLength="1"')).join('') + G5.map(q => c(q[0], q[1], 7, 'kf')).join(''),
    mp: () => edges(G5, G5E, 'k') + G5E.slice(0, 4).map(([a, b], i) => c(G5[a][0], G5[a][1], 4, 'af a-drift', `--dx:${G5[b][0] - G5[a][0]}px;--dy:${G5[b][1] - G5[a][1]}px;${D(i * .3)}`)).join('') + G5.map(q => c(q[0], q[1], 7.5, 'k')).join(''),
    merge: () => p('M8 20 C40 20 44 50 64 50', 'k dash a-flow') + p('M8 50 H64', 'as dash a-flow') + p('M8 80 C40 80 44 50 64 50', 'k dash a-flow') + p('M64 50 H90', 'as') + p('M82 42 L92 50 L82 58', 'as'),
    linens: () => [[14, 40, 'k'], [34, 56, 'af'], [54, 30, 'k']].map(([x, h, cl]) => r(x, 76 - h, 14, h, 3, cl)).join('') + t(84, 62, 34, 'Σ', 'tx') + l(8, 80, 70, 80, 'kt'),
    adaptive: () => p('M50 14 L26 46 M50 14 L74 46 M26 46 L14 80 M26 46 L38 80 M74 46 L62 80 M74 46 L86 80', 'kt') + c(50, 14, 7, 'kf') + c(26, 46, 6, 'kf') + c(74, 46, 6, 'kf') + [[14, 0], [38, .6], [62, 1.2], [86, 1.8]].map(([x, dl]) => c(x, 82, 7, 'af a-glow', D(dl)) + c(x, 82, 7)).join(''),

    /* ---- challenges ---- */
    multimodal: () => r(8, 10, 30, 24, 4) + p('M10 32 L20 22 L28 28 L36 20', 'kt') + p('M8 70 L18 60 L28 66 L38 54', 'k') + g('a-rock fb', r(66, 12, 14, 10, 2) + l(60, 17, 66, 17) + l(80, 17, 86, 17)) +
      p('M38 22 Q50 30 54 46', 'as dash a-flow') + p('M38 62 Q46 56 54 52', 'as dash a-flow') + p('M72 26 Q66 40 60 46', 'as dash a-flow') + c(56, 52, 10, 'af a-pulse fb'),
    physics: () => [26, 46, 66].map((y, i) => p(`M8 ${y} C30 ${y - 16} 50 ${y + 16} 92 ${y - 4}`, 'as dash a-flow', D(i * .25))).join('') + t(50, 94, 22, '∂c/∂t', 'tx'),
    uncert: () => g('a-breathe fb', p('M6 60 C24 40 44 30 60 40 S84 50 94 30 L94 50 C84 70 72 64 60 60 S24 70 6 70 Z', 'ab')) + p('M6 65 C24 45 44 40 60 50 S84 60 94 40', 'as') + l(6, 88, 94, 88, 'kt'),
    interpret: () => p('M36 62 C24 52 24 28 42 20 C60 12 78 26 74 44 C72 54 64 58 64 66 L40 66 C40 64 38 63 36 62 Z') + l(42, 74, 62, 74) + l(45, 82, 59, 82) + c(50, 42, 8, 'af a-pulse fb') + p('M84 18 L90 12 M88 32 L96 32 M14 18 L8 12', 'as a-blink'),
    decision: () => c(26, 50, 14, 'af') + r(60, 34, 30, 32, 6) + p('M40 40 Q52 22 60 40', 'as dash a-flow') + p('M60 60 Q52 78 40 60', 'k dash a-flow') + t(26, 55, 12, 'RL', 'tx') + l(75, 50, 75, 50),
    leaf: () => c(50, 50, 20, 'af a-pulse fb') + c(50, 50, 34, 'kt'),
  };
  return name => `<svg viewBox="0 0 100 100" aria-hidden="true">${(icons[name] || icons.leaf)()}</svg>`;
})();
