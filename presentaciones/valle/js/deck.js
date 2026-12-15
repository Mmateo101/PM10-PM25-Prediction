(() => {
'use strict';
gsap.registerPlugin(SplitText);
const stage = document.getElementById('stage'), scenesEl = document.getElementById('scenes');
const H = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
const EASE = 'power3.inOut';
const SCN = [];
const scene = o => { o.el = H('section', 'scene', scenesEl); o.el.id = o.id || ''; o.build(o.el); SCN.push(o); return o; };
const rng = (seed = 7) => { let v = seed >>> 0; return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296); };
const measure = (() => { const cx = document.createElement('canvas').getContext('2d'); return (txt, px, w = 700, fam = 'Space Grotesk', style = '') => { cx.font = `${style} ${w} ${px}px "${fam}"`; return cx.measureText(txt).width; }; })();
const fitIn = (nw, nh, r) => { const s = Math.min(r.w / nw, r.h / nh); return { s, x: r.x + (r.w - nw * s) / 2, y: r.y + (r.h - nh * s) / 2 }; };
const W = MUNDO.C;
const SV = (inner, w = 1920, h = 1080) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const FLAGS = [W.terracota, W.maiz, W.talavera, W.nopal, W.jacaranda, W.rosa];

/* film grain */
(() => { const c = document.getElementById('grain'), x = c.getContext('2d'), im = x.createImageData(480, 270);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (Math.random() - .5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); })();

/* =====================================================================
   1 · PORTADA — partículas de smog (Three.js) sobre la ciudad y los volcanes
   ===================================================================== */
scene({ id: 'cover', wipe: '#F3E5C8', build(r) {
  const e = this.e = {}, M = MUNDO;
  r.classList.add('live');
  r.style.background = 'linear-gradient(180deg,#9EC6DB 0%,#C3DAE1 28%,#E9D6BA 56%,#E6B78C 100%)';
  const back = H('div', 'abs', r); back.style.cssText += 'width:1920px;height:1080px;pointer-events:none';
  back.innerHTML = SV(M.c(1460, 520, 260, '#F6DFB8', { opacity: .55 }) + M.volcanes(1460, 860, .82, '#A994B2', '#9883A6', '#F6EEE6') +
    M.barrio(-20, 1940, 930, 13, 70, 230, ['#9B88A4', '#A893AE', '#8F7C99'], '#C3B2C2', '#857390', .35));
  e.back = back;
  // Three.js: el smog
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false); r.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none';
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 16 / 9, .1, 400); cam.position.set(0, 0, 60);
  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const N = 2600, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), vel = new Float32Array(N * 3), R = rng(5);
  const tones = ['#A9805A', '#C29C72', '#8E705E', '#D4B48C', '#9C7F72', '#B98B66'].map(h => new THREE.Color(h));
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (R() - .5) * 150; pos[i * 3 + 1] = (R() - .5) * 90 - 8; pos[i * 3 + 2] = -R() * 120 + 20;
    vel[i * 3] = (R() - .2) * .03; vel[i * 3 + 1] = R() * .012 + .002; vel[i * 3 + 2] = (R() - .5) * .01;
    const c = tones[Math.floor(R() * tones.length)]; col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 1.7, map: tex, vertexColors: true, transparent: true, opacity: .62, depthWrite: false, blending: THREE.NormalBlending, sizeAttenuation: true });
  sc.add(new THREE.Points(geo, mat));
  let running = false; const t0 = performance.now();
  const loop = () => { if (!running) return; const t = (performance.now() - t0) / 1000;
    for (let i = 0; i < N; i++) { const k = i * 3; pos[k] += vel[k] + Math.sin(t * .3 + i) * .006; pos[k + 1] += vel[k + 1] + Math.cos(t * .2 + i) * .003; pos[k + 2] += vel[k + 2];
      if (pos[k + 1] > 40) pos[k + 1] = -50; if (pos[k] > 76) pos[k] = -76; if (pos[k] < -76) pos[k] = 76; }
    geo.attributes.position.needsUpdate = true; cam.position.x = Math.sin(t * .07) * 4; cam.position.y = Math.cos(t * .05) * 2; cam.lookAt(0, 0, -20);
    renderer.render(sc, cam); requestAnimationFrame(loop); };
  this.play = () => { if (!running) { running = true; loop(); } }; this.pause = () => { running = false; };
  // la ciudad cercana, en tinta
  const city = (seed, minH, maxH, fill, lit) => { const q = rng(seed); let s = '', x = -10;
    while (x < 1930) { const w = 50 + q() * 110, h = minH + q() * (maxH - minH); s += `<rect x="${x}" y="${1080 - h}" width="${w}" height="${h}" fill="${fill}"/>`;
      if (q() < .3) s += M.tinaco(x + 20 + q() * (w - 40), 1080 - h, .9);
      if (lit) for (let wy = 1080 - h + 18; wy < 1060; wy += 22) for (let wx = x + 10; wx < x + w - 12; wx += 18) if (q() > .8) s += `<rect x="${wx}" y="${wy}" width="7" height="9" fill="#F7D67E" opacity="${.2 + q() * .45}"/>`;
      x += w + 4 + q() * 8; }
    return s; };
  const front = H('div', 'abs', r); front.style.cssText += 'width:1920px;height:1080px;pointer-events:none';
  front.innerHTML = SV(city(9, 60, 190, '#3A3052', false) + M.torreLatino(1240, 1080, .62, '#3A3052') + M.edificio(300, 1080, 150, 230, '#2A2340', '#F7D67E', 4, '#2A2340') + M.torre(375, 850, .7) + city(3, 30, 120, '#2A2340', true) + '<rect y="1046" width="1920" height="34" fill="#211A33"/>');
  e.sky = front;
  e.eb = H('div', 'abs cv-eb', r, 'Data Science Club · proyecto de investigación');
  e.t = H('div', 'abs cv-t', r, 'Predicción de<br><em>PM10 y PM2.5</em><br>en la Ciudad de México');
  e.s = H('div', 'abs cv-s', r, 'Este es nuestro proyecto · 15 de diciembre de 2026');
  e.chips = H('div', 'abs', r, `<div style="display:flex;gap:14px;flex-wrap:wrap;width:1200px">${['Mateo', 'Biniza', 'Ian', 'Fernando', 'Miguel'].map(n => `<span class="cv-chip">${n}</span>`).join('')}<span class="cv-chip cv-ase">Asesores: Dra. Blanca · Dr. Raúl</span></div>`);
  e.split = new SplitText(e.t, { type: 'chars,words' });
}, reset() { const e = this.e; this.play();
  gsap.set(e.eb, { x: 128, y: 150, autoAlpha: 0 }); gsap.set(e.t, { x: 122, y: 200 }); gsap.set(e.split.chars, { autoAlpha: 0, yPercent: 60, rotateX: -50 });
  gsap.set(e.s, { x: 128, y: 570, autoAlpha: 0 }); gsap.set(e.chips, { x: 128, y: 660, autoAlpha: 0 }); gsap.set(e.sky, { y: 90 }); gsap.set(e.back, { y: 40 }); },
leave() { this.pause(); }, steps: 1,
go(k, tl) { const e = this.e;
  tl.to(e.sky, { y: 0, duration: 2.2, ease: 'power2.out' }, 0).to(e.back, { y: 0, duration: 2.6, ease: 'power2.out' }, 0)
    .to(e.eb, { autoAlpha: 1, duration: .8 }, .3)
    .to(e.split.chars, { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: .9, stagger: .022, ease: 'power3.out' }, .45)
    .to(e.s, { autoAlpha: 1, y: 552, duration: .9, ease: 'power3.out' }, 1.4)
    .to(e.chips, { autoAlpha: 1, y: 640, duration: .9, ease: 'power3.out' }, 1.6); } });

/* =====================================================================
   2 · NUESTRO PROYECTO — cada dato entra grande y los demás se reacomodan
   ===================================================================== */
scene({ id: 'about', wipe: '#F3E5C8', build(r) {
  const e = this.e = {};
  r.classList.add('live');
  r.style.background = '#F3E5C8';
  H('div', 'abs', r, SV(MUNDO.papelPicado(-20, 1940, -6, 22, FLAGS, 36), 1920, 200)).style.pointerEvents = 'none';
  e.eb = H('div', 'abs ab-k', r, 'Antes de empezar'); e.h = H('div', 'abs', r, '<div class="ab-h">Este es nuestro proyecto</div>');
  const av = (i, n, c) => `<div class="av"><i style="background:${c}">${i}</i><b>${n}</b></div>`;
  const items = [
    `<div class="ab-k">El proyecto</div><div class="ab-v">PM10 y <em>PM2.5</em></div><div class="ab-sub">Predicción en la Ciudad de México</div><div class="ab-pill">Data Science Club</div>`,
    `<div class="ab-k">El equipo</div><div style="display:flex;justify-content:space-between;margin-top:48px">${av('M', 'Mateo', W.terracota)}${av('B', 'Biniza', W.jacaranda)}${av('I', 'Ian', W.talavera)}${av('F', 'Fernando', W.nopal)}${av('Mi', 'Miguel', '#D9950F')}</div><div class="ab-sub" style="margin-top:40px">cinco personas · un tema cada quien</div>`,
    `<div class="ab-k">Asesores</div><div style="display:flex;gap:70px;margin-top:44px;justify-content:center"><div class="av big"><i style="background:${W.rosa}">B</i><b>Dra. Blanca</b></div><div class="av big"><i style="background:${W.tinta2}">R</i><b>Dr. Raúl</b></div></div>`,
    `<div class="ab-k">Hoy</div><div class="ab-v">15 dic <em>2026</em></div><div class="ab-road"><span>Qué hicimos</span><b>→</b><span>Toda nuestra idea</span><b>→</b><span class="end">12 ene</span></div>`,
  ];
  e.items = items.map(h => H('div', 'ab-item', r, h));
}, reset() { const e = this.e; gsap.set(e.eb, { x: 90, y: 150, autoAlpha: 0 }); gsap.set(e.h, { x: 88, y: 182, autoAlpha: 0 }); gsap.set(e.items, { autoAlpha: 0, x: 600, y: 400, scale: .5 }); },
steps: 5,
go(k, tl) { const e = this.e, n = e.items.length, R = { x: 90, y: 280, w: 1740, h: 760 };
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  const rects = [];
  if (k < n) {
    if (k === 0) rects[0] = R;
    else { rects[k] = { x: R.x, y: R.y, w: 1080, h: R.h }; const others = [...Array(k).keys()], gh = 18, hh = (R.h - gh * (others.length - 1)) / others.length;
      others.forEach((i, j) => rects[i] = { x: R.x + 1110, y: R.y + j * (hh + gh), w: R.w - 1110, h: hh }); }
  } else { const cw = (R.w - 26) / 2, ch = (R.h - 26) / 2; for (let i = 0; i < n; i++) rects[i] = { x: R.x + (i % 2) * (cw + 26), y: R.y + Math.floor(i / 2) * (ch + 26), w: cw, h: ch }; }
  e.items.forEach((el, i) => { if (!rects[i]) { tl.to(el, { autoAlpha: 0, scale: .4, duration: .5 }, 0); return; }
    const f = fitIn(760, 460, rects[i]); const isNew = i === k && gsap.getProperty(el, 'autoAlpha') < .5;
    if (isNew) tl.fromTo(el, { autoAlpha: 0, x: f.x + 40, y: f.y + 60, scale: f.s * .92 }, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: 1, ease: 'power3.out' }, .25);
    else tl.to(el, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: .9, ease: EASE }, 0); }); } });

/* =====================================================================
   3 · ÍNDICE — tres partes; luego "toda la idea" se abre en sus lugares
   ===================================================================== */
const ROWS = [...TREE.map(s => ({ label: s.label, ac: s.ac })), { label: 'Quién hace qué · 12 de enero', ac: W.terracota }];
scene({ id: 'index', wipe: '#FBF3E4', build(r) {
  const e = this.e = {};
  r.classList.add('live');
  r.style.background = '#FBF3E4';
  H('div', 'abs', r, SV(MUNDO.papelPicado(-20, 1940, -6, 22, FLAGS, 36), 1920, 200)).style.pointerEvents = 'none';
  e.h = H('div', 'abs', r, '<div class="ix-k">Índice</div>');
  e.parts = [['01', 'Nuestro proyecto', W.tinta], ['02', 'Qué hicimos', W.terracota], ['03', 'Toda nuestra idea', W.talavera]].map(([n, t, c]) =>
    H('div', 'abs', r, `<div style="display:flex;align-items:baseline;gap:34px;white-space:nowrap"><span style="font:800 60px 'Bricolage Grotesque';color:${c};opacity:.45">${n}</span><span style="font:800 124px 'Bricolage Grotesque';letter-spacing:-.025em;color:${c}">${t}</span></div>`));
  e.parts.forEach(p => { p.style.transformOrigin = '0 50%'; });
  e.rows = ROWS.map((s, i) => H('div', 'ix-row', r, `<span class="ix-n" style="color:${s.ac}">${String(i + 1).padStart(2, '0')}</span><span class="ix-bar" style="background:${s.ac}"></span><span class="ix-l">${s.label}</span>`));
  e.brk = H('div', 'abs', r); e.brk.style.cssText += `width:6px;height:880px;border-radius:3px;background:linear-gradient(${ROWS.map(s => s.ac).join(',')});transform-origin:50% 0`;
}, reset() { const e = this.e; gsap.set(e.h, { x: 120, y: 150, autoAlpha: 0 }); gsap.set(e.parts, { autoAlpha: 0, x: 120, y: i => 260 + i * 230, scale: 1 }); gsap.set(e.rows, { autoAlpha: 0, x: 900, y: i => 150 + i * 108 }); gsap.set(e.brk, { x: 850, y: 156, scaleY: 0 }); },
steps: 2,
go(k, tl) { const e = this.e;
  tl.to(e.h, { autoAlpha: 1, duration: .5 }, 0);
  if (k === 0) { tl.to(e.parts, { autoAlpha: 1, x: 120, y: i => 260 + i * 230, scale: 1, opacity: 1, duration: .9, stagger: .15, ease: 'power3.out' }, .1)
      .to(e.rows, { autoAlpha: 0, x: 960, duration: .4 }, 0).to(e.brk, { scaleY: 0, duration: .4 }, 0); }
  else { tl.to(e.parts, { x: 120, y: i => [260, 430, 650][i], scale: .42, opacity: i => (i === 0 ? .4 : 1), duration: 1, ease: EASE }, 0)
      .to(e.brk, { scaleY: 1, duration: .9, ease: 'power3.out' }, .5)
      .fromTo(e.rows, { autoAlpha: 0, x: 960 }, { autoAlpha: 1, x: 900, duration: .7, stagger: .09, ease: 'power3.out' }, .7); } } });

/* =====================================================================
   4 · EL MUNDO — el Valle de México. Cada sección es un lugar.
   Una subsección se abre como tarjeta sobre su lugar y sus conceptos entran
   como viñetas. Al terminar, las viñetas se encogen a miniaturas dentro de la
   tarjeta, que se va al riel, y se abre la siguiente. Con todas listas, la
   sección se ve completa; luego el lugar se encoge a postal en el mapa general.
   ===================================================================== */
scene({ id: 'map', wipe: '#BFDCEA', build(r) {
  const e = this.e = {};
  e.ovbg = H('div', 'abs wov', r);
  e.layer = H('div', 'abs', r); e.layer.style.cssText += 'width:1920px;height:1080px';
  e.road = H('div', 'abs', e.layer); e.road.style.cssText += 'width:1920px;height:1080px;pointer-events:none;z-index:2';
  e.veil = H('div', 'abs wveil', e.layer);
  e.rings = [W.maiz, W.terracota, W.talavera, W.nopal, W.crema].map(col => { const d = H('div', 'wring', r); d.style.background = col; return d; });
  this.subsOf = sec => (sec.kids[0].kids ? sec.kids : [{ id: sec.id + '_all', label: sec.label, kids: sec.kids, pseudo: true }]);
  this.places = []; this.titles = []; this.cards = {}; this.tiles = {};
  TREE.forEach((sec, si) => { const ac = sec.ac, num = String(si + 1).padStart(2, '0');
    const w = H('div', 'wplace', e.layer, MUNDO.lugar(sec.id)); this.places.push({ el: w, sec, si });
    const subs = this.subsOf(sec);
    const tt = H('div', 'wtitle', e.layer, `<div class="badge" style="background:${ac}">${num}</div><div class="nm">${sec.label}</div><div class="sb">${sec.sb || subs.filter(x => !x.pseudo).map(x => x.label).join(' · ')}</div>`);
    this.titles.push({ el: tt, sec, si, badge: tt.children[0], nm: tt.children[1], sb: tt.children[2], split: null });
    subs.forEach((sub, j) => {
      const cd = H('div', 'wcard', e.layer, `<div class="bar" style="background:${ac}"></div><div class="kk" style="color:${ac}">${sub.pseudo ? num : num + '.' + (j + 1)}</div><div class="nm">${sub.label}</div><div class="hn" style="color:${ac}">${sub.note || ''}</div>`);
      this.cards[sub.id] = { el: cd, sub, sec, si, j, ac, kk: cd.children[1], nm: cd.children[2], hn: cd.children[3] };
      sub.kids.forEach((l, i) => { const art = l.mini ? null : VINETAS(l.id);
        const te = H('div', 'wtile' + (l.mini ? ' mini' : ''), e.layer, `${art ? `<div class="art">${art}</div>` : ''}<div class="nm">${l.label}</div><div class="tg">${(l.tags || []).join('  ·  ')}</div>`);
        this.tiles[l.id] = { el: te, leaf: l, sub, i, art: te.querySelector('.art'), nm: te.querySelector('.nm'), tg: te.querySelector('.tg') }; }); }); });
  const st = this.states = [];
  TREE.forEach((sec, si) => { const subs = this.subsOf(sec); st.push({ si, ph: 'intro' });
    subs.forEach((sub, j) => { if (!sub.pseudo) st.push({ si, ph: 'sub', j, n: 0 });
      if (sec.batch) st.push({ si, ph: 'sub', j, n: sub.kids.length }); else sub.kids.forEach((_, i) => st.push({ si, ph: 'sub', j, n: i + 1 })); });
    if (subs.length > 1) st.push({ si, ph: 'complete' });
    st.push({ si, ph: 'ov' }); });
  this.steps = st.length;
}, reset() { const e = this.e;
  const all = [...this.places.map(q => q.el), ...this.titles.map(q => q.el), ...Object.values(this.cards).map(q => q.el), ...Object.values(this.tiles).map(q => q.el)];
  gsap.set(all, { autoAlpha: 0, x: 960, y: 540, width: 10, height: 10 }); all.forEach(el => el.classList.remove('live', 'post'));
  gsap.set(e.veil, { autoAlpha: 0 }); gsap.set(e.ovbg, { autoAlpha: 0 }); gsap.set(e.rings, { autoAlpha: 0 }); e.road.innerHTML = ''; this.last = null;
},
fitTxt(txt, fs, maxW, fam = 'Bricolage Grotesque', w = 800) { const m = measure(txt, fs, w, fam); return m > maxW ? fs * maxW / m : fs; },
box(tl, t, d, el, q, alpha = 1, ease = EASE) { tl.to(el, { x: q.x, y: q.y, width: q.w, height: q.h, autoAlpha: alpha, duration: d, ease }, t); },
part(tl, t, d, el, v) { if (!el) return; const { o, ...rest } = v; tl.to(el, { ...rest, ...(o != null ? { opacity: o } : {}), duration: d, ease: EASE }, t); },
placeTitle(T, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(T.el, { autoAlpha: 0, duration: .4 }, t); return; }
  if (mode === 'intro') { const fs = this.fitTxt(T.sec.label, 112, 1140);
    this.box(tl, t, d, T.el, { x: 90, y: 690, w: 1320, h: 300 }); this.part(tl, t, d, T.badge, { x: 44, y: 44, width: 96, height: 96, fontSize: 44 });
    this.part(tl, t, d, T.nm, { x: 164, y: 50, fontSize: fs }); this.part(tl, t, d, T.sb, { x: 50, y: 186, fontSize: 42, o: 1, width: 1230 }); }
  else if (mode === 'header') { const fs = this.fitTxt(T.sec.label, 40, 600);
    this.box(tl, t, d, T.el, { x: 60, y: 40, w: Math.min(1800, 120 + measure(T.sec.label, fs, 800, 'Bricolage Grotesque')), h: 84 }); this.part(tl, t, d, T.badge, { x: 16, y: 14, width: 56, height: 56, fontSize: 26 });
    this.part(tl, t, d, T.nm, { x: 88, y: 20, fontSize: fs }); this.part(tl, t, d, T.sb, { x: 88, y: 84, fontSize: 18, o: 0, width: 600 }); }
  else { const k = q.s; this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.badge, { x: 0, y: 4 * k, width: 40 * k, height: 40 * k, fontSize: 19 * k });
    this.part(tl, t, d, T.nm, { x: 50 * k, y: 9 * k, fontSize: this.fitTxt(T.sec.label, 26 * k, q.w - 54 * k) }); this.part(tl, t, d, T.sb, { x: 0, y: 60 * k, fontSize: 12 * k, o: 0, width: q.w }); }
  tl.call(() => T.el.classList.toggle('ovm', mode === 'ov'), null, t + d * .3);
},
placeCard(K, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(K.el, { autoAlpha: 0, duration: .4 }, t); return; }
  const note = K.sub.note || '';
  if (mode === 'panel' && K.empty) { const fs = this.fitTxt(K.sub.label, 120, q.w - 200), tw = measure(K.sub.label, fs, 800, 'Bricolage Grotesque'), nfs = note ? this.fitTxt(note, 48, q.w - 160, 'Caveat', 700) : 48;
    this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: (q.w - 90) / 2, y: q.h / 2 - fs * .9 - 40, fontSize: 40, o: 1 });
    this.part(tl, t, d, K.nm, { x: (q.w - tw) / 2, y: q.h / 2 - fs * .62 - (note ? 30 : 0), fontSize: fs });
    this.part(tl, t, d, K.hn, { x: (q.w - measure(note, nfs, 700, 'Caveat')) / 2, y: q.h / 2 + fs * .5 - 10, fontSize: nfs, o: note ? 1 : 0 });
    tl.call(() => K.el.classList.remove('ovm'), null, t); return; }
  const big = mode === 'panel', grid = mode === 'grid', ov = mode === 'ov';
  const fs = big ? 64 : grid ? 44 : ov ? 22 * q.s : 30, kfs = big ? 26 : grid ? 22 : ov ? 0 : 18, pad = big ? 44 : grid ? 32 : ov ? 14 * q.s : 22;
  this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: pad, y: big ? 36 : grid ? 26 : 14, fontSize: kfs || 1, o: ov ? 0 : 1 });
  const nfs = this.fitTxt(K.sub.label, fs, q.w - pad * 2 - (ov ? 10 * q.s : 0));
  this.part(tl, t, d, K.nm, { x: ov ? 16 * q.s : pad, y: ov ? (q.h - nfs * 1.15) / 2 : big ? 68 : grid ? 54 : 36, fontSize: nfs });
  if (big && note) { const nx = pad + measure(K.sub.label, nfs, 800, 'Bricolage Grotesque') + 30, room = q.w - nx - pad, hfs = Math.min(38, this.fitTxt(note, 38, room, 'Caveat', 700));
    this.part(tl, t, d, K.hn, { x: nx, y: 82, fontSize: hfs, o: hfs > 22 ? 1 : 0 }); }
  else this.part(tl, t, d, K.hn, { o: 0 });
  if (ov && K.sub.pseudo) tl.to(K.nm, { opacity: 0, duration: .3 }, t); else tl.to(K.nm, { opacity: 1, duration: .3 }, t);
  tl.call(() => K.el.classList.toggle('ovm', ov), null, t + d * .3);
},
placeTile(T, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(T.el, { autoAlpha: 0, duration: .35 }, t); tl.call(() => T.el.classList.remove('live'), null, t); return; }
  tl.call(() => T.el.classList.toggle('live', mode === 'big'), null, t);
  const L = T.leaf.label;
  tl.set(T.nm, { whiteSpace: 'nowrap', width: 'auto' }, t);
  if (mode === 'big') { const tg = (T.leaf.tags || []).join('  ·  '), tgw = q.w - 64, lines = tg ? Math.max(1, Math.ceil(measure(tg, 32, 700, 'Caveat') / (tgw * .97))) : 0;
    const lh = tg ? 116 + (lines - 1) * 36 : 92, ah = q.h - lh - 18, aw = Math.min(q.w - 36, ah * 1.5), ax = (q.w - aw) / 2, fs = this.fitTxt(L, 56, q.w - 56);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: ax, y: 18, width: aw, height: ah, borderRadius: 18 });
    this.part(tl, t, d, T.nm, { x: 30, y: q.h - lh + 8, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: 32, y: q.h - lh + 8 + fs * 1.1, fontSize: 32, o: 1, width: tgw }); }
  else if (mode === 'small' && q.h > q.w * .6) { const aw = q.w - 24, fs = this.fitTxt(L, 34, q.w - 32), ah = Math.min(aw / 1.5, q.h - fs * 1.3 - 50), y0 = (q.h - ah - fs * 1.3 - 18) / 2;
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 12, y: y0, width: aw, height: ah, borderRadius: 14 });
    this.part(tl, t, d, T.nm, { x: (q.w - measure(L, fs, 800, 'Bricolage Grotesque')) / 2, y: y0 + ah + 18, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: 16, y: q.h, fontSize: 18, o: 0 }); }
  else if (mode === 'small') { const ah = q.h - 20, aw = Math.min(ah * 1.5, q.w * .5), room = q.w - aw - 44, base = Math.min(32, q.h * .26);
    let fs = this.fitTxt(L, base, room); const wrap = fs < base * .8 && L.includes(' ') && q.h > 90;
    if (wrap) { const words = L.split(' '); let best = Infinity; for (let i = 1; i < words.length; i++) { const w = Math.max(measure(words.slice(0, i).join(' '), base, 800, 'Bricolage Grotesque'), measure(words.slice(i).join(' '), base, 800, 'Bricolage Grotesque')); best = Math.min(best, w); } fs = Math.min(base, base * room / best, (q.h - 24) / 2.3); }
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 10, y: 10, width: aw, height: ah, borderRadius: 12 });
    tl.set(T.nm, { whiteSpace: wrap ? 'normal' : 'nowrap', width: wrap ? room + 6 : 'auto' }, t);
    this.part(tl, t, d, T.nm, { x: aw + 26, y: (q.h - fs * (wrap ? 2.2 : 1.15)) / 2, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: aw + 26, y: q.h, fontSize: 18, o: 0 }); }
  else if (mode === 'thumb' || mode === 'gthumb') { const lab = mode === 'gthumb', lh = lab ? Math.min(44, q.h * .26) : 0, fs = lab ? this.fitTxt(L, lh * .62, q.w - 16) : 10;
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 6, y: 6, width: q.w - 12, height: q.h - 12 - lh, borderRadius: 8 });
    this.part(tl, t, d, T.nm, { x: 10, y: q.h - lh - 2, fontSize: fs, o: lab ? 1 : 0 }); this.part(tl, t, d, T.tg, { x: 10, y: q.h, fontSize: 12, o: 0 }); }
  else if (mode === 'mini') { const fs = this.fitTxt(L, 30, q.w - 30);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.nm, { x: (q.w - measure(L, fs, 800, 'Bricolage Grotesque')) / 2, y: (q.h - fs * 1.15) / 2, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { o: 0 }); }
},
/* miniaturas dentro de una tarjeta, bajo su título */
thumbs(q, n, mode, mini) { const top = mode === 'grid' ? 112 : mode === 'ov' ? 10 * q.s : 74, pad = mode === 'grid' ? 26 : mode === 'ov' ? 10 * q.s : 16, g = mode === 'grid' ? 16 : mode === 'ov' ? 6 * q.s : 8;
  const Wd = q.w - pad * 2, Hh = q.h - top - pad, k = mode === 'grid' ? 1.32 : 1.5;
  const size = c => { const r = Math.ceil(n / c); let tw = (Wd - g * (c - 1)) / c, th = (Hh - g * (r - 1)) / r; if (!mini) { if (tw / th > k) tw = th * k; else th = tw / k; } else th = Math.min(th, 110); return { c, r, tw, th }; };
  let best = mini ? size(mode === 'grid' ? 2 : 3) : size(1); if (!mini) for (let c = 2; c <= n; c++) { const s = size(c); if (s.tw > best.tw) best = s; }
  const { c: cols, r: rows, tw, th } = best, x0 = q.x + pad + (Wd - (tw * cols + g * (cols - 1))) / 2, y0 = q.y + top + (mode === 'grid' ? (Hh - (th * rows + g * (rows - 1))) / 2 : 0);
  return i => ({ x: x0 + (i % cols) * (tw + g), y: y0 + Math.floor(i / cols) * (th + g), w: tw, h: th }); },
overviewLayout(upto) {
  const U = { cw: 300, postH: 169, gap: 14, headH: 60, subH: 50, pseudoH: 150, sg: 10, colGap: 34 };
  const cols = TREE.filter((s, i) => i <= upto);
  const R = { places: {}, titles: {}, cards: {} }; let x = 0, colH = 0;
  cols.forEach(sec => { R.places[sec.id] = { x, y: 0, w: U.cw, h: U.postH }; R.titles[sec.id] = { x, y: U.postH + U.gap, w: U.cw, h: U.headH }; let y = U.postH + U.gap + U.headH;
    this.subsOf(sec).forEach(sub => { const h = sub.pseudo ? U.pseudoH : U.subH; R.cards[sub.id] = { x, y, w: U.cw, h }; y += h + U.sg; }); colH = Math.max(colH, y); x += U.cw + U.colGap; });
  const Wt = Math.max(1, x - U.colGap), Ht = colH, reg = { x: 60, y: 90, w: 1800, h: 900 }, s = Math.min(reg.w / Wt, reg.h / Ht, 1.8);
  const ox = reg.x + (reg.w - Wt * s) / 2, oy = reg.y + (reg.h - Ht * s) / 2, T = q => ({ x: ox + q.x * s, y: oy + q.y * s, w: q.w * s, h: q.h * s, s });
  ['places', 'titles', 'cards'].forEach(k => Object.keys(R[k]).forEach(id => R[k][id] = T(R[k][id]))); R.s = s; return R;
},
go(k, tl) {
  const e = this.e, S = this.states[k], prev = this.last, D = 1;
  const OV = S.ph === 'ov' ? this.overviewLayout(S.si) : null, cur = TREE[S.si], subs = this.subsOf(cur);
  // anillos: un estallido de color al llegar a un lugar nuevo (solo hacia adelante desde el mapa general)
  const burst = S.ph === 'intro' && (!prev || prev.ph === 'ov') && (!prev || prev.si < S.si);
  if (burst) e.rings.forEach((rg, i) => { tl.fromTo(rg, { autoAlpha: 1, width: 0, height: 0 }, { width: 4400, height: 4400, duration: .9, ease: 'power3.in' }, i * .11); tl.to(rg, { autoAlpha: 0, duration: .01 }, 1.25); });
  const T0 = burst ? 1.05 : 0;
  tl.to(e.ovbg, { autoAlpha: OV ? 1 : 0, duration: .7 }, OV ? 0 : T0);
  tl.to(e.veil, { autoAlpha: !OV && S.ph !== 'intro' ? 1 : 0, duration: .7 }, T0);
  // lugares
  this.places.forEach(P => { let mode = 'hidden', q = null;
    if (OV && OV.places[P.sec.id]) { mode = 'post'; q = OV.places[P.sec.id]; } else if (!OV && P.si === S.si) { mode = 'full'; q = { x: 0, y: 0, w: 1920, h: 1080 }; }
    const vis = gsap.getProperty(P.el, 'autoAlpha') > .05;
    tl.call(() => { P.el.classList.toggle('live', mode === 'full'); P.el.classList.toggle('post', mode === 'post'); P.el.style.zIndex = mode === 'full' ? 1 : 3; }, null, mode === 'full' ? T0 : D * .3);
    if (mode === 'hidden') { if (vis) tl.to(P.el, { autoAlpha: 0, duration: .5 }, 0); return; }
    if (!vis) tl.set(P.el, { x: q.x, y: q.y, width: q.w, height: q.h }, T0);
    this.box(tl, vis ? 0 : T0, vis ? D : .01, P.el, q); });
  // títulos
  this.titles.forEach(T => { let mode = 'hidden', q = null;
    if (OV && OV.titles[T.sec.id]) { mode = 'ov'; q = OV.titles[T.sec.id]; } else if (!OV && T.si === S.si) mode = S.ph === 'intro' ? 'intro' : 'header';
    const vis = gsap.getProperty(T.el, 'autoAlpha') > .05;
    if (mode !== 'hidden' && !vis) { if (mode === 'intro') tl.set(T.el, { x: 90, y: 760, width: 1320, height: 300 }, 0); else if (q) tl.set(T.el, { x: q.x, y: q.y + 20, width: q.w, height: q.h }, 0); }
    this.placeTitle(T, mode, q, tl, vis ? 0 : T0 + .15, D);
    if (mode === 'intro' && !vis) { T.split = T.split || new SplitText(T.nm, { type: 'chars' }); tl.fromTo(T.split.chars, { opacity: 0, y: 50, rotation: 8 }, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(2)', stagger: .03 }, T0 + .35); } });
  // a dónde va cada tarjeta
  const target = {};
  if (!OV) { if (S.ph === 'sub') { const n = S.j, gap = 18, rh = Math.min(300, (870 - gap * (n - 1)) / Math.max(1, n));
      subs.forEach((sub, j) => { if (j < S.j) target[sub.id] = ['rail', { x: 60, y: 150 + j * (rh + gap), w: 420, h: rh }]; else if (j === S.j) target[sub.id] = ['panel', S.j > 0 ? { x: 520, y: 150, w: 1340, h: 870 } : { x: 80, y: 150, w: 1760, h: 870 }]; }); }
    else if (S.ph === 'complete') { const n = subs.length, cols = n <= 3 ? n : n === 4 ? 2 : 3, rows = Math.ceil(n / cols), g = 26, cw = (1760 - g * (cols - 1)) / cols, ch = (870 - g * (rows - 1)) / rows;
      subs.forEach((sub, j) => target[sub.id] = ['grid', { x: 80 + (j % cols) * (cw + g), y: 150 + Math.floor(j / cols) * (ch + g), w: cw, h: ch }]); } }
  else Object.keys(OV.cards).forEach(id => target[id] = ['ov', OV.cards[id]]);
  Object.values(this.cards).forEach(K => { const tg = target[K.sub.id], mode = tg ? tg[0] : 'hidden', q = tg ? tg[1] : null;
    K.empty = mode === 'panel' && S.n === 0;
    const vis = gsap.getProperty(K.el, 'autoAlpha') > .05;
    if (mode !== 'hidden' && !vis) tl.set(K.el, mode === 'panel' ? { x: q.x + 60, y: q.y + 90, width: q.w - 120, height: q.h - 120 } : { x: q.x, y: q.y + 30, width: q.w, height: q.h }, T0);
    this.placeCard(K, mode, q, tl, vis ? 0 : T0 + .2, D);
    // sus conceptos
    const tiles = K.sub.kids.map(l => this.tiles[l.id]), mini = !!K.sub.kids[0].mini;
    if (mode === 'panel') { const A = { x: q.x + 30, y: q.y + 150, w: q.w - 60, h: q.h - 180 }, n = S.n;
      tiles.forEach((T, i) => { if (i >= n) { this.placeTile(T, 'hidden', null, tl, 0, D); return; }
        let tq, tm;
        if (mini) { const cols = 4, g = 18, w = (A.w - g * (cols - 1)) / cols, h = 110; tq = { x: A.x + (i % cols) * (w + g), y: A.y + 20 + Math.floor(i / cols) * (h + g), w, h }; tm = 'mini'; }
        else if (n === 1) { tq = A; tm = 'big'; }
        else if (i === n - 1) { tq = { x: A.x, y: A.y, w: A.w * .62, h: A.h }; tm = 'big'; }
        else { const g = 14, h = (A.h - g * (n - 2)) / (n - 1); tq = { x: A.x + A.w * .62 + 20, y: A.y + i * (h + g), w: A.w * .38 - 20, h }; tm = 'small'; }
        const tv = gsap.getProperty(T.el, 'autoAlpha') > .05;
        if (!tv) tl.set(T.el, { x: tq.x + 40, y: tq.y + 60, width: tq.w - 40, height: tq.h - 40 }, 0);
        this.placeTile(T, tm, tq, tl, tv ? 0 : .3, D); }); }
    else if (mode === 'rail' || mode === 'grid' || (mode === 'ov' && K.sub.pseudo)) { const at = this.thumbs(q, tiles.length, mode, mini);
      tiles.forEach((T, i) => { const tq = at(i), tv = gsap.getProperty(T.el, 'autoAlpha') > .05; if (!tv) tl.set(T.el, { x: tq.x, y: tq.y + 20, width: tq.w, height: tq.h }, 0);
        this.placeTile(T, mini ? 'mini' : (mode === 'grid' ? 'gthumb' : 'thumb'), tq, tl, 0, D); }); }
    else tiles.forEach(T => { if (gsap.getProperty(T.el, 'autoAlpha') > .05) { if (q) tl.to(T.el, { x: q.x + q.w / 2, y: q.y + q.h / 2, width: 0, height: 0, autoAlpha: 0, duration: D * .8, ease: EASE }, 0); else this.placeTile(T, 'hidden', null, tl, 0, D); } });
  });
  // el camino entre postales en el mapa general
  if (OV) { const pts = Object.values(OV.places).map(q => [q.x + q.w / 2, q.y + q.h / 2]);
    if (pts.length > 1) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], mx = (a[0] + b[0]) / 2; d += ` C${mx} ${a[1] - 70},${mx} ${b[1] + 70},${b[0]} ${b[1]}`; }
      e.road.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path d="${d}" fill="none" stroke="#E2C9A0" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FBF3E4" stroke-width="4" stroke-dasharray="14 16" stroke-linecap="round"/></svg>`;
      tl.fromTo(e.road, { opacity: 0 }, { opacity: 1, duration: .8 }, .5); } else e.road.innerHTML = ''; }
  else tl.to(e.road, { opacity: 0, duration: .3 }, 0);
  this.last = S;
} });

/* =====================================================================
   5 · QUIÉN HACE QUÉ — la línea del metro hasta el 12 de enero, y el reparto
   ===================================================================== */
scene({ id: 'plan', wipe: '#FBF3E4', build(r) {
  const e = this.e = {}, M = MUNDO;
  r.classList.add('live');
  r.style.background = '#FBF3E4';
  // pared de estación: friso de talavera arriba y andén abajo
  const tile = (x, y) => M.r(x, y, 60, 60, '#FBF3E4') + M.p(`M${x + 30},${y + 6} L${x + 54},${y + 30} L${x + 30},${y + 54} L${x + 6},${y + 30}Z`, W.talavera) + M.c(x + 30, y + 30, 9, '#FBF3E4') + M.c(x + 30, y + 30, 4, W.maiz) + [[0, 0], [60, 0], [0, 60], [60, 60]].map(([a, b]) => M.c(x + a, y + b, 10, W.talavera2)).join('');
  H('div', 'abs', r, SV([...Array(33)].map((_, i) => tile(i * 60 - 20, -36)).join('') + M.r(0, 24, 1920, 6, W.talavera) + M.r(0, 1060, 1920, 20, W.tinta) + M.r(0, 1054, 1920, 6, W.maiz))).style.pointerEvents = 'none';
  e.eb = H('div', 'abs pl-eb', r, 'Siguiente estación');
  e.h = H('div', 'abs pl-h', r, 'Quién hace qué');
  e.ent = H('div', 'abs pl-ent', r, '<b>12 ene</b> entregamos: base de datos + análisis exploratorio');
  // la línea del metro (1760 × 300)
  const Y = 150, st = [[60, '15 dic'], [400, '19 dic'], [760, '4 ene', 'notebooks 02–05'], [960, '6 ene', 'tabla maestra'], [1260, '9 ene', 'reporte del EDA'], [1440, '11 ene'], [1660, '12 ene', 'ENTREGA']];
  let m = M.s(`M60,${Y} H400`, W.terracota, 22) + M.s(`M400,${Y} H760`, W.gris2, 14, { 'stroke-dasharray': '4 22' }) + M.s(`M760,${Y} H1660`, W.terracota, 22);
  m += M.s('M60,72 V58 H400 V72', W.maizT, 4) + M.hand(230, 38, 34, 'semana 1 · 15–19 dic', W.maizT) + M.s('M760,72 V58 H1440 V72', W.nopal, 4) + M.hand(1100, 38, 34, 'semana 2 · 4–11 ene', W.nopal);
  m += M.hand(580, 98, 32, 'descanso · sin trabajo', W.gris) + M.hand(580, 210, 28, '20 dic – 2 ene', W.gris) + M.c(520, 52, 18, '#F3EBD6') + M.c(528, 46, 16, '#FBF3E4') + M.hand(560, 44, 30, 'z z', W.gris);
  st.forEach(([x, d, hito], i) => { const big = i === st.length - 1;
    m += big ? M.g(M.c(x, Y, 46, W.terracota, { opacity: .3 }), M.anim('a-pulse fb')) + M.c(x, Y, 34, W.terracota) + M.g(M.p(M.dientes(5, 9, 21, -Math.PI / 2), W.maiz2), { transform: `translate(${x},${Y})` })
      : M.c(x, Y, 20, '#FBF3E4') + M.c(x, Y, 20, 'none', { stroke: W.tinta, 'stroke-width': 7 });
    m += M.t(x, Y + (big ? 74 : 56), big ? 40 : 28, d, W.tinta) + (hito ? M.hand(x, Y + (big ? 118 : 96), big ? 36 : 30, hito, W.terracota) : ''); });
  m += M.tr(60, Y, 1, M.g(M.r(-44, -24, 88, 48, W.maiz, 12) + M.r(-34, -14, 22, 16, W.cielo, 3) + M.r(-6, -14, 22, 16, W.cielo, 3) + M.r(22, -14, 14, 16, W.cielo, 3) + M.r(-44, 12, 88, 6, W.tinta2, 3), M.anim('a-train', 0, '--rx:1600px')));
  e.metro = H('div', 'abs pl-metro', r, SV(m, 1760, 300));
  // encabezado de categorías
  const ico = {
    apr: '<path d="M20,8 C14,5 7,5 2,7 V32 C7,30 14,30 20,33 C26,30 33,30 38,32 V7 C33,5 26,5 20,8Z M20,8 V33" class="ik"/>',
    bd: '<rect x="3" y="6" width="34" height="28" rx="4" class="ik"/><path d="M3,15 H37 M3,24 H37 M14,6 V34 M26,6 V34" class="ik"/>',
    nb: '<rect x="8" y="4" width="28" height="32" rx="4" class="ik"/><path d="M4,10 h8 M4,18 h8 M4,26 h8 M16,13 h14 M16,20 h10" class="ik"/>',
    doc: '<path d="M8,3 H26 L34,11 V37 H8Z M26,3 V11 H34 M14,19 H28 M14,26 H28" class="ik"/>' };
  e.head = H('div', 'pl-row pl-head', r, `<div class="pl-who"></div>${PLAN.cats.map(c => `<div class="pl-hc" style="--cc:${c.col}"><svg viewBox="0 0 40 40">${ico[c.id]}</svg><b>${c.label}</b>${c.when ? `<span>${c.when}</span>` : ''}</div>`).join('')}`);
  const cell = (list, col) => `<div class="pl-cell" style="--cc:${col}">${list ? list.map(([txt, dt]) => `<div class="it">${txt}${dt ? ` <span class="dt">${dt}</span>` : ''}</div>`).join('') : '<div class="it none">—</div>'}</div>`;
  e.rows = PLAN.people.map(pp => H('div', 'pl-row', r, `<div class="pl-who"><i style="background:${pp.col}">${pp.n[0]}</i><b>${pp.n}</b></div>${PLAN.cats.map(c => cell(pp[c.id], c.col)).join('')}`));
}, reset() { const e = this.e;
  gsap.set(e.eb, { x: 80, y: 52, autoAlpha: 0 }); gsap.set(e.h, { x: 78, y: 84, autoAlpha: 0 });
  gsap.set(e.metro, { x: 80, y: 330, width: 1760, height: 300, autoAlpha: 0 }); gsap.set(e.ent, { x: 80, y: 760, fontSize: 40, autoAlpha: 0 });
  gsap.set(e.head, { x: 80, y: 250, autoAlpha: 0 }); gsap.set(e.rows, { x: 80, y: 600, height: 120, fontSize: 18, autoAlpha: 0 }); e.rows.forEach(el => el.classList.remove('focus')); },
steps: PLAN.people.length + 2,
go(k, tl) { const e = this.e, NP = PLAN.people.length, top0 = 322, bottom = 1036, avail = bottom - top0;
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  if (k === 0) {
    tl.to(e.metro, { x: 80, y: 300, width: 1760, height: 300, autoAlpha: 1, duration: 1, ease: EASE }, 0);
    tl.to(e.ent, { x: (1920 - measure('12 ene entregamos: base de datos + análisis exploratorio', 40, 700) - 100) / 2, y: 760, fontSize: 40, autoAlpha: 1, duration: 1, ease: EASE }, .3);
    tl.to(e.head, { autoAlpha: 0, duration: .4 }, 0); tl.to(e.rows, { autoAlpha: 0, duration: .4 }, 0); return; }
  tl.to(e.metro, { x: 760, y: 26, width: 1100, height: 187.5, autoAlpha: 1, duration: 1, ease: EASE }, 0);
  tl.to(e.ent, { x: 80, y: 170, fontSize: 22, autoAlpha: 1, duration: 1, ease: EASE }, 0);
  tl.to(e.head, { x: 80, y: 250, autoAlpha: 1, duration: .8, ease: EASE }, .2);
  const place = (el, y, h, fs, focus, dl = 0) => { const vis = gsap.getProperty(el, 'autoAlpha') > .05;
    tl.call(() => el.classList.toggle('focus', focus), null, 0);
    if (!vis) tl.fromTo(el, { autoAlpha: 0, x: 80, y: y + 60, height: h, fontSize: fs }, { autoAlpha: 1, y, duration: .9, ease: 'power3.out' }, .35 + dl);
    else tl.to(el, { autoAlpha: 1, x: 80, y, height: h, fontSize: fs, duration: 1, ease: EASE }, 0); };
  if (k <= NP) { const ce = 112, g = 8, E = Math.min(430, avail - (k - 1) * (ce + g));
    e.rows.forEach((el, j) => { if (j < k - 1) place(el, top0 + j * (ce + g), ce, 17, false); else if (j === k - 1) place(el, top0 + j * (ce + g), E, 27, true); else tl.to(el, { autoAlpha: 0, duration: .3 }, 0); }); }
  else { const g = 8, h = (avail - g * (NP - 1)) / NP; e.rows.forEach((el, j) => place(el, top0 + j * (h + g), h, 19, false, j * .05)); } } });

/* =====================================================================
   NAVEGACIÓN
   ===================================================================== */
const FLAT = []; SCN.forEach((s, i) => { for (let k = 0; k < s.steps; k++) FLAT.push([i, k]); });
let cur = -1, curScene = -1, active = null, busy = false;
const wipe = document.getElementById('wipe');
function show(si) { SCN.forEach((s, i) => { gsap.set(s.el, { visibility: i === si ? 'visible' : 'hidden' }); if (i !== si && s.leave) s.leave(); }); }
function enter(si, k, animate) { const s = SCN[si]; show(si); s.reset();
  if (k > 0) { for (let j = 0; j < k; j++) { const t = gsap.timeline(); s.go(j, t); t.progress(1).kill(); } }
  active = gsap.timeline(); s.go(k, active); if (!animate) active.progress(1); }
function go(n, animate = true) {
  n = Math.max(0, Math.min(FLAT.length - 1, n)); if (n === cur || busy) return; const [si, k] = FLAT[n];
  if (active) active.progress(1).kill();
  if (si !== curScene) {
    if (curScene >= 0 && animate) { busy = true; wipe.style.background = SCN[si].wipe;
      gsap.timeline({ onComplete: () => { busy = false; } })
        .fromTo(wipe, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .55, ease: 'power3.in' })
        .call(() => enter(si, k, true))
        .to(wipe, { clipPath: 'inset(0 0 0 100%)', duration: .65, ease: 'power3.out' }); }
    else enter(si, k, animate);
    curScene = si;
  } else { active = gsap.timeline(); SCN[si].go(k, active); if (!animate) active.progress(1); }
  cur = n; document.getElementById('bar').style.transform = `scaleX(${n / (FLAT.length - 1)})`; history.replaceState(null, '', '#' + (n + 1));
}
const fit = () => { const s = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(-50%,-50%) scale(${s})`; };
addEventListener('resize', fit); fit();
addEventListener('keydown', ev => { const k = ev.key; if (ev.repeat) { ev.preventDefault(); return; }
  if ([' ', 'ArrowRight', 'PageDown', 'Enter', 'ArrowDown'].includes(k)) { ev.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { ev.preventDefault(); go(cur - 1); }
  else if (k === 'Home') go(0); else if (k === 'End') go(FLAT.length - 1);
  else if ('fF'.includes(k)) { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  document.getElementById('hint').style.opacity = 0; });
window.__deck = { go: n => go(n, false), get cur() { return cur; }, steps: FLAT.length, scenes: SCN.map(s => s.id + ':' + s.steps) };
const start = parseInt(location.hash.slice(1), 10) - 1;
document.fonts.ready.then(() => go(!isNaN(start) && start > 0 ? start : 0, true));
})();
