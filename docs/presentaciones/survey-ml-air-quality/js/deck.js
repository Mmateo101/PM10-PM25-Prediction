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

/* film grain */
(() => { const c = document.getElementById('grain'), x = c.getContext('2d'), im = x.createImageData(480, 270);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (Math.random() - .5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); })();

/* =====================================================================
   1 · COVER — smog particles (Three.js) over a city at dusk
   ===================================================================== */
scene({ id: 'cover', wipe: '#2a0f18', build(r) {
  const e = this.e = {};
  r.style.background = 'radial-gradient(1400px 900px at 70% 110%,#7a3324 0%,#3d1621 45%,#14070d 100%)';
  // Three.js particles
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false); r.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px';
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 16 / 9, .1, 400); cam.position.set(0, 0, 60);
  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const N = 2400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), vel = new Float32Array(N * 3), R = rng(5);
  const tones = ['#ffb36b', '#ff8a5c', '#e3a982', '#b98a96', '#fff0d6', '#ffcf8a'].map(h => new THREE.Color(h));
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (R() - .5) * 150; pos[i * 3 + 1] = (R() - .5) * 90; pos[i * 3 + 2] = -R() * 120 + 20;
    vel[i * 3] = (R() - .3) * .025; vel[i * 3 + 1] = R() * .02 + .004; vel[i * 3 + 2] = (R() - .5) * .01;
    const c = tones[Math.floor(R() * tones.length)]; col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 1.6, map: tex, vertexColors: true, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  sc.add(new THREE.Points(geo, mat));
  let running = false, t0 = performance.now();
  const loop = () => { if (!running) return; const t = (performance.now() - t0) / 1000;
    for (let i = 0; i < N; i++) { const k = i * 3; pos[k] += vel[k] + Math.sin(t * .3 + i) * .006; pos[k + 1] += vel[k + 1]; pos[k + 2] += vel[k + 2];
      if (pos[k + 1] > 46) pos[k + 1] = -46; if (pos[k] > 76) pos[k] = -76; if (pos[k] < -76) pos[k] = 76; }
    geo.attributes.position.needsUpdate = true; cam.position.x = Math.sin(t * .07) * 4; cam.position.y = Math.cos(t * .05) * 2; cam.lookAt(0, 0, -20);
    renderer.render(sc, cam); requestAnimationFrame(loop); };
  this.play = () => { if (!running) { running = true; loop(); } }; this.pause = () => { running = false; };
  // skyline (two layers)
  const sky = H('div', 'abs', r); sky.style.cssText += 'width:1920px;height:1080px;pointer-events:none';
  const city = (seed, base, minH, maxH, fill, lit) => { const q = rng(seed); let s = '', x = -10;
    while (x < 1930) { const w = 50 + q() * 110, h = minH + q() * (maxH - minH); s += `<rect x="${x}" y="${1080 - h}" width="${w}" height="${h}" fill="${fill}"/>`;
      if (lit) for (let wy = 1080 - h + 18; wy < 1060; wy += 22) for (let wx = x + 10; wx < x + w - 12; wx += 18) if (q() > .82) s += `<rect x="${wx}" y="${wy}" width="7" height="9" fill="#ffcf8a" opacity="${.25 + q() * .5}"/>`;
      x += w + 4 + q() * 8; }
    return s; };
  sky.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${city(3, 0, 120, 330, '#2a111b', false)}${city(9, 0, 60, 230, '#13070c', true)}<rect y="1040" width="1920" height="40" fill="#0b0407"/></svg>`;
  e.sky = sky;
  e.eb = H('div', 'abs cv-eb', r, 'Survey · arXiv 2310.09620');
  e.t = H('div', 'abs cv-t', r, 'Machine Learning<br>for Urban <em>Air Quality</em><br>Analytics');
  e.s = H('div', 'abs cv-s', r, 'Del dato crudo al pronóstico: el mapa completo de un survey');
  e.chips = H('div', 'abs', r, `<div style="display:flex;gap:16px">${['Han', 'Zhang', 'Liu', 'Xiong'].map(n => `<span class="cv-chip">${n}</span>`).join('')}<span class="cv-chip" style="border-color:rgba(255,207,138,.7);color:#ffcf8a">HKUST · 2023</span></div>`);
  e.split = new SplitText(e.t, { type: 'chars,words' });
}, reset() { const e = this.e; this.play();
  gsap.set(e.eb, { x: 130, y: 210, autoAlpha: 0 }); gsap.set(e.t, { x: 124, y: 270 }); gsap.set(e.split.chars, { autoAlpha: 0, yPercent: 60, rotateX: -50 });
  gsap.set(e.s, { x: 130, y: 690, autoAlpha: 0 }); gsap.set(e.chips, { x: 130, y: 780, autoAlpha: 0 }); gsap.set(e.sky, { y: 80 }); },
leave() { this.pause(); }, steps: 1,
go(k, tl) { const e = this.e;
  tl.to(e.sky, { y: 0, duration: 2.2, ease: 'power2.out' }, 0)
    .to(e.eb, { autoAlpha: 1, duration: .8 }, .3)
    .to(e.split.chars, { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: .9, stagger: .022, ease: 'power3.out' }, .45)
    .to(e.s, { autoAlpha: 1, y: 670, duration: .9, ease: 'power3.out' }, 1.4)
    .to(e.chips, { autoAlpha: 1, y: 760, duration: .9, ease: 'power3.out' }, 1.6); } });

/* =====================================================================
   2 · THE PAPER — each fact enters big, then the rest reflows around it
   ===================================================================== */
scene({ id: 'about', wipe: '#f4ecdd', build(r) {
  const e = this.e = {};
  r.style.background = 'radial-gradient(1500px 1000px at 20% 0%,#fffaf0,#f1e7d4)';
  e.eb = H('div', 'abs ab-k', r, 'Antes de empezar'); e.h = H('div', 'abs', r, '<div style="font:700 56px var(--head);color:#1c1a22;letter-spacing:-.01em">¿Qué es este paper?</div>');
  const AV = [['JH', 'Jindong Han', '#c2541c'], ['WZ', 'Weijia Zhang', '#2a8f87'], ['HL', 'Hao Liu', '#6b4bb8'], ['HX', 'Hui Xiong', '#b8323f']];
  const items = [
    `<div class="ab-k">Qué es</div><div class="ab-v">Un <em>survey</em></div><div class="ab-sub">Revisión de literatura: organiza lo que existe,<br>no entrena modelos propios</div><div style="margin-top:34px;display:inline-block;padding:12px 22px;border-radius:999px;background:#1c1a22;color:#fffaf0;font:700 22px var(--head)">arXiv 2310.09620 · cs.LG</div>`,
    `<div class="ab-k">Quién</div><div style="display:flex;justify-content:space-between;margin-top:36px">${AV.map(([i, n, c]) => `<div class="av"><i style="background:${c}">${i}</i><b>${n}</b></div>`).join('')}</div><div class="ab-sub" style="margin-top:34px">HKUST · HKUST (Guangzhou) · grupo USAIL</div>`,
    `<div class="ab-k">Cuándo</div><div class="ab-v">14 oct <em>2023</em></div><div class="ab-sub">Preprint en arXiv con plantilla ACM.<br>El “J. ACM 2018” del encabezado es de la plantilla:<br>no hay revista confirmada</div>`,
    `<div class="ab-k">Cómo se hizo</div><div style="display:flex;gap:18px;margin-top:40px"><div class="stat"><b>100+</b><span>papers revisados</span></div><div class="stat"><b>5</b><span>años de foco<br>(2018–2023)</span></div><div class="stat"><b>1</b><span>taxonomía<br>por problema</span></div></div><div class="ab-sub" style="margin-top:28px">Revisión narrativa, sin protocolo PRISMA</div>`,
    `<div class="ab-k">Qué aporta</div><div style="display:flex;gap:18px;margin-top:40px"><div class="stat"><b>5</b><span>etapas en<br>un marco</span></div><div class="stat"><b>13</b><span>datasets<br>públicos</span></div><div class="stat"><b>2,028</b><span>estaciones en<br>AirNet (nuevo)</span></div></div><div class="ab-sub" style="margin-top:28px">+ 5 retos abiertos</div>`,
    `<div class="ab-k">Por qué es difícil</div><div style="display:flex;flex-direction:column;gap:20px;margin-top:34px;font:700 38px var(--head)"><div><span style="color:#c2541c">①</span> Heterogeneous inputs</div><div><span style="color:#c2541c">②</span> Sparse data <span style="font:500 26px var(--body);color:#6b6272">· 0.2 % observado en Beijing</span></div><div><span style="color:#c2541c">③</span> Spatio-temporal dependencies</div></div>`,
  ];
  e.items = items.map(h => H('div', 'ab-item', r, h));
}, reset() { const e = this.e; gsap.set(e.eb, { x: 90, y: 64, autoAlpha: 0 }); gsap.set(e.h, { x: 88, y: 96, autoAlpha: 0 }); gsap.set(e.items, { autoAlpha: 0, x: 600, y: 400, scale: .5 }); },
steps: 7,
go(k, tl) { const e = this.e, n = e.items.length, R = { x: 90, y: 200, w: 1740, h: 830 };
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  const rects = [];
  if (k < n) {
    if (k === 0) rects[0] = R;
    else { rects[k] = { x: R.x, y: R.y, w: 1080, h: R.h }; const others = [...Array(k).keys()], gh = 18, hh = (R.h - gh * (others.length - 1)) / others.length;
      others.forEach((i, j) => rects[i] = { x: R.x + 1110, y: R.y + j * (hh + gh), w: R.w - 1110, h: hh }); }
  } else { const cw = (R.w - 2 * 26) / 3, ch = (R.h - 26) / 2; for (let i = 0; i < n; i++) rects[i] = { x: R.x + (i % 3) * (cw + 26), y: R.y + Math.floor(i / 3) * (ch + 26), w: cw, h: ch }; }
  e.items.forEach((el, i) => { if (!rects[i]) { tl.to(el, { autoAlpha: 0, scale: .4, duration: .5 }, 0); return; }
    const f = fitIn(760, 460, rects[i]); const isNew = i === k && gsap.getProperty(el, 'autoAlpha') < .5;
    if (isNew) tl.fromTo(el, { autoAlpha: 0, x: f.x + 40, y: f.y + 60, scale: f.s * .92 }, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: 1, ease: 'power3.out' }, .25);
    else tl.to(el, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: .9, ease: EASE }, 0); }); } });

/* =====================================================================
   3 · INDEX — three parts, then "the map" opens into its seven sections
   ===================================================================== */
scene({ id: 'index', wipe: '#0b0d18', build(r) {
  const e = this.e = {};
  r.style.background = 'radial-gradient(1300px 900px at 85% 20%,#1c2140,#090b14)';
  e.h = H('div', 'abs', r, '<div style="font:700 22px var(--head);letter-spacing:.32em;color:#8f97c9;text-transform:uppercase">Índice</div>');
  e.parts = [['01', 'El paper', '#f0e3c8'], ['02', 'El mapa del survey', '#ffffff'], ['03', '¿Dónde está hoy?', '#a9dcc4']].map(([n, t, c]) =>
    H('div', 'abs', r, `<div style="display:flex;align-items:baseline;gap:34px;white-space:nowrap"><span style="font:700 60px var(--head);color:${c};opacity:.5">${n}</span><span class="pt" style="font:700 120px var(--head);letter-spacing:-.025em;color:${c}">${t}</span></div>`));
  e.parts.forEach(p => { p.style.transformOrigin = '0 50%'; });
  e.rows = TREE.map((s, i) => { const P = PAL[s.pal];
    return H('div', 'ix-row', r, `<span class="ix-n" style="color:${P.ac}">${String(i + 1).padStart(2, '0')}</span><span class="ix-bar" style="background:${P.ac}"></span><span class="ix-l" style="color:#fff">${s.label}</span>`); });
  e.brk = H('div', 'abs', r); e.brk.style.cssText += 'width:4px;height:760px;border-radius:2px;background:linear-gradient(#e8c07d,#c9a27a,#f0a875,#c4744a,#f0d29a,#ecd2a2,#ffe0b0);transform-origin:50% 0';
}, reset() { const e = this.e; gsap.set(e.h, { x: 120, y: 90, autoAlpha: 0 }); gsap.set(e.parts, { autoAlpha: 0, x: 120, y: i => 240 + i * 230, scale: 1 }); gsap.set(e.rows, { autoAlpha: 0, x: 900, y: i => 150 + i * 112 }); gsap.set(e.brk, { x: 830, y: 160, scaleY: 0 }); },
steps: 2,
go(k, tl) { const e = this.e;
  tl.to(e.h, { autoAlpha: 1, duration: .5 }, 0);
  if (k === 0) { tl.to(e.parts, { autoAlpha: 1, x: 120, y: i => 240 + i * 230, scale: 1, opacity: 1, duration: .9, stagger: .15, ease: 'power3.out' }, .1)
      .to(e.rows, { autoAlpha: 0, x: 960, duration: .4 }, 0).to(e.brk, { scaleY: 0, duration: .4 }, 0); }
  else { tl.to(e.parts, { x: 120, y: i => [250, 480, 710][i], scale: .42, opacity: i => (i === 1 ? 1 : .45), duration: 1, ease: EASE }, 0)
      .to(e.brk, { scaleY: 1, duration: .9, ease: 'power3.out' }, .5)
      .fromTo(e.rows, { autoAlpha: 0, x: 960 }, { autoAlpha: 1, x: 900, duration: .7, stagger: .09, ease: 'power3.out' }, .7); } } });

/* =====================================================================
   4 · THE MAP — a city that breathes air. Each section is a place in it.
   A subsection opens as a card over the place and its methods enter as
   illustrated vignettes. When it is done the vignettes shrink to thumbnails
   inside the card, which slides to the rail, and the next one opens.
   With every subsection done the section is shown whole; then the place
   shrinks to a postcard in the overview (sections and subsections only).
   ===================================================================== */
scene({ id: 'map', wipe: '#BFE0EA', build(r) {
  const e = this.e = {}, Wc = MUNDO.C;
  this.ACC = { data: Wc.azul, pre: Wc.mostaza, pat: Wc.coral, inf: Wc.menta, fc: Wc.ciruela, ds: Wc.ciruela2, ch: Wc.coral2 };
  e.ovbg = H('div', 'abs wov', r);
  e.layer = H('div', 'abs', r); e.layer.style.cssText += 'width:1920px;height:1080px';
  e.road = H('div', 'abs', e.layer); e.road.style.cssText += 'width:1920px;height:1080px;pointer-events:none;z-index:2';
  e.veil = H('div', 'abs wveil', e.layer);
  e.rings = [Wc.mostaza, Wc.coral, Wc.azul, Wc.menta, Wc.crema].map(col => { const d = H('div', 'wring', r); d.style.background = col; return d; });
  this.subsOf = sec => (sec.kids[0].kids ? sec.kids : [{ id: sec.id + '_all', label: sec.label, icon: sec.icon, kids: sec.kids, pseudo: true }]);
  this.places = []; this.titles = []; this.cards = {}; this.tiles = {};
  TREE.forEach((sec, si) => { const ac = this.ACC[sec.id], num = String(si + 1).padStart(2, '0');
    const w = H('div', 'wplace', e.layer, MUNDO.lugar(sec.id)); this.places.push({ el: w, sec, si });
    const subs = this.subsOf(sec);
    const tt = H('div', 'wtitle', e.layer, `<div class="badge" style="background:${ac}">${num}</div><div class="nm">${sec.label}</div><div class="sb">${subs.filter(x => !x.pseudo).map(x => x.label).join(' · ')}</div>`);
    this.titles.push({ el: tt, sec, si, badge: tt.children[0], nm: tt.children[1], sb: tt.children[2], split: null });
    subs.forEach((sub, j) => {
      const cd = H('div', 'wcard', e.layer, `<div class="bar" style="background:${ac}"></div><div class="kk" style="color:${ac}">${sub.pseudo ? num : num + '.' + (j + 1)}</div><div class="nm">${sub.label}</div>`);
      this.cards[sub.id] = { el: cd, sub, sec, si, j, ac, kk: cd.children[1], nm: cd.children[2] };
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
  if (mode === 'intro') { const fs = this.fitTxt(T.sec.label, 118, 1180);
    this.box(tl, t, d, T.el, { x: 90, y: 690, w: 1320, h: 300 }); this.part(tl, t, d, T.badge, { x: 44, y: 44, width: 96, height: 96, fontSize: 44 });
    this.part(tl, t, d, T.nm, { x: 164, y: 48, fontSize: fs }); this.part(tl, t, d, T.sb, { x: 50, y: 190, fontSize: 40, o: 1, width: 1220 }); }
  else if (mode === 'header') { const fs = this.fitTxt(T.sec.label, 40, 560);
    this.box(tl, t, d, T.el, { x: 60, y: 40, w: 720, h: 84 }); this.part(tl, t, d, T.badge, { x: 16, y: 14, width: 56, height: 56, fontSize: 26 });
    this.part(tl, t, d, T.nm, { x: 88, y: 20, fontSize: fs }); this.part(tl, t, d, T.sb, { x: 88, y: 84, fontSize: 18, o: 0, width: 600 }); }
  else { const k = q.s; this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.badge, { x: 0, y: 4 * k, width: 40 * k, height: 40 * k, fontSize: 19 * k });
    this.part(tl, t, d, T.nm, { x: 50 * k, y: 6 * k, fontSize: this.fitTxt(T.sec.label, 28 * k, q.w - 54 * k) }); this.part(tl, t, d, T.sb, { x: 0, y: 60 * k, fontSize: 12 * k, o: 0, width: q.w }); }
  tl.call(() => T.el.classList.toggle('ovm', mode === 'ov'), null, t + d * .3);
},
placeCard(K, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(K.el, { autoAlpha: 0, duration: .4 }, t); return; }
  if (mode === 'panel' && K.empty) { const fs = this.fitTxt(K.sub.label, 120, q.w - 200), tw = measure(K.sub.label, fs, 800, 'Bricolage Grotesque');
    this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: (q.w - 90) / 2, y: q.h / 2 - fs * .9 - 30, fontSize: 40, o: 1 });
    this.part(tl, t, d, K.nm, { x: (q.w - tw) / 2, y: q.h / 2 - fs * .55, fontSize: fs }); tl.call(() => K.el.classList.remove('ovm'), null, t); return; }
  const big = mode === 'panel', grid = mode === 'grid', ov = mode === 'ov';
  const fs = big ? 64 : grid ? 44 : ov ? 22 * q.s : 30, kfs = big ? 26 : grid ? 22 : ov ? 0 : 18, pad = big ? 44 : grid ? 32 : ov ? 14 * q.s : 22;
  this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: pad, y: big ? 36 : grid ? 26 : 14, fontSize: kfs || 1, o: ov ? 0 : 1 });
  this.part(tl, t, d, K.nm, { x: ov ? 16 * q.s : pad, y: ov ? (q.h - fs * 1.15) / 2 : big ? 68 : grid ? 54 : 36, fontSize: this.fitTxt(K.sub.label, fs, q.w - pad * 2 - (ov ? 10 * q.s : 0)) });
  if (ov && K.sub.pseudo) tl.to(K.nm, { opacity: 0, duration: .3 }, t); else tl.to(K.nm, { opacity: 1, duration: .3 }, t);
  tl.call(() => K.el.classList.toggle('ovm', ov), null, t + d * .3);
},
placeTile(T, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(T.el, { autoAlpha: 0, duration: .35 }, t); tl.call(() => T.el.classList.remove('live'), null, t); return; }
  tl.call(() => T.el.classList.toggle('live', mode === 'big'), null, t);
  const L = T.leaf.label;
  if (mode === 'big') { const lh = 120, ah = q.h - lh - 18, aw = Math.min(q.w - 36, ah * 1.5), ax = (q.w - aw) / 2, fs = this.fitTxt(L, 58, q.w - 56);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: ax, y: 18, width: aw, height: ah, borderRadius: 18 });
    this.part(tl, t, d, T.nm, { x: 30, y: q.h - lh + 8, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: 32, y: q.h - lh + 8 + fs * 1.08, fontSize: 32, o: .9, width: q.w - 64 }); }
  else if (mode === 'small') { const ah = q.h - 20, aw = Math.min(ah * 1.5, q.w * .5), fs = this.fitTxt(L, Math.min(32, q.h * .26), q.w - aw - 44);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 10, y: 10, width: aw, height: ah, borderRadius: 12 });
    this.part(tl, t, d, T.nm, { x: aw + 26, y: (q.h - fs * 1.15) / 2, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: aw + 26, y: q.h, fontSize: 18, o: 0 }); }
  else if (mode === 'thumb' || mode === 'gthumb') { const lab = mode === 'gthumb', lh = lab ? Math.min(44, q.h * .26) : 0, fs = lab ? this.fitTxt(L, lh * .62, q.w - 16) : 10;
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 6, y: 6, width: q.w - 12, height: q.h - 12 - lh, borderRadius: 8 });
    this.part(tl, t, d, T.nm, { x: 10, y: q.h - lh - 2, fontSize: fs, o: lab ? 1 : 0 }); this.part(tl, t, d, T.tg, { x: 10, y: q.h, fontSize: 12, o: 0 }); }
  else if (mode === 'mini') { const fs = this.fitTxt(L, 30, q.w - 30);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.nm, { x: (q.w - measure(L, fs, 800, 'Bricolage Grotesque')) / 2, y: (q.h - fs * 1.15) / 2, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { o: 0 }); }
},
/* tiles inside a card: thumbnails in a grid under the card title */
thumbs(q, n, mode, mini) { const top = mode === 'grid' ? 112 : mode === 'ov' ? 14 * q.s : 74, pad = mode === 'grid' ? 26 : mode === 'ov' ? 10 * q.s : 16, g = mode === 'grid' ? 16 : 8;
  const W = q.w - pad * 2, Hh = q.h - top - pad, cols = mini ? (mode === 'grid' ? 4 : 6) : Math.max(1, Math.min(n, mode === 'grid' ? (n <= 2 ? n : n <= 4 ? 2 : 3) : 3)), rows = Math.ceil(n / cols);
  let tw = (W - g * (cols - 1)) / cols, th = (Hh - g * (rows - 1)) / rows; if (!mini) { const k = mode === 'grid' ? 1.32 : 1.5; if (tw / th > k) tw = th * k; else th = tw / k; }
  const x0 = q.x + pad + (W - (tw * cols + g * (cols - 1))) / 2;
  return i => ({ x: x0 + (i % cols) * (tw + g), y: q.y + top + Math.floor(i / cols) * (th + g), w: tw, h: th }); },
overviewLayout(upto) {
  const U = { cw: 300, postH: 169, gap: 14, headH: 60, subH: 50, sg: 10, colGap: 34, bandGap: 34 };
  const cols = TREE.filter((s, i) => i <= upto && !s.band), bands = TREE.filter((s, i) => i <= upto && s.band);
  const R = { places: {}, titles: {}, cards: {} }; let x = 0, colH = 0;
  cols.forEach(sec => { R.places[sec.id] = { x, y: 0, w: U.cw, h: U.postH }; R.titles[sec.id] = { x, y: U.postH + U.gap, w: U.cw, h: U.headH }; let y = U.postH + U.gap + U.headH;
    this.subsOf(sec).forEach(sub => { R.cards[sub.id] = { x, y, w: U.cw, h: U.subH }; y += U.subH + U.sg; }); colH = Math.max(colH, y); x += U.cw + U.colGap; });
  const colsW = Math.max(0, x - U.colGap), bw = 700, bandsW = bands.length * bw + Math.max(0, bands.length - 1) * U.colGap, Wt = Math.max(colsW, bandsW, 1), by = cols.length ? colH + U.bandGap : 0; let bx = (Wt - bandsW) / 2;
  bands.forEach(sec => { R.places[sec.id] = { x: bx, y: by, w: 210, h: 118 }; R.titles[sec.id] = { x: bx + 226, y: by, w: bw - 226, h: U.headH }; R.cards[this.subsOf(sec)[0].id] = { x: bx + 226, y: by + 52, w: bw - 226, h: 120 }; bx += bw + U.colGap; });
  const Ht = by + (bands.length ? 172 : 0), reg = { x: 70, y: 70, w: 1780, h: 960 }, s = Math.min(reg.w / Wt, reg.h / Ht, 1.8);
  const ox = reg.x + (reg.w - Wt * s) / 2, oy = reg.y + (reg.h - Ht * s) / 2, T = q => ({ x: ox + q.x * s, y: oy + q.y * s, w: q.w * s, h: q.h * s, s });
  ['places', 'titles', 'cards'].forEach(k => Object.keys(R[k]).forEach(id => R[k][id] = T(R[k][id]))); R.s = s; return R;
},
go(k, tl) {
  const e = this.e, S = this.states[k], prev = this.last, D = 1;
  const OV = S.ph === 'ov' ? this.overviewLayout(S.si) : null, cur = TREE[S.si], subs = this.subsOf(cur);
  // rings: a burst of colour when a new place opens (only coming forward from an overview)
  const burst = S.ph === 'intro' && (!prev || prev.ph === 'ov') && (!prev || prev.si < S.si);
  if (burst) e.rings.forEach((rg, i) => { tl.fromTo(rg, { autoAlpha: 1, width: 0, height: 0 }, { width: 4400, height: 4400, duration: .9, ease: 'power3.in' }, i * .11); tl.to(rg, { autoAlpha: 0, duration: .01 }, 1.25); });
  const T0 = burst ? 1.05 : 0;
  tl.to(e.ovbg, { autoAlpha: OV ? 1 : 0, duration: .7 }, OV ? 0 : T0);
  tl.to(e.veil, { autoAlpha: !OV && S.ph !== 'intro' ? 1 : 0, duration: .7 }, T0);
  // places
  this.places.forEach(P => { let mode = 'hidden', q = null;
    if (OV && OV.places[P.sec.id]) { mode = 'post'; q = OV.places[P.sec.id]; } else if (!OV && P.si === S.si) { mode = 'full'; q = { x: 0, y: 0, w: 1920, h: 1080 }; }
    const vis = gsap.getProperty(P.el, 'autoAlpha') > .05;
    tl.call(() => { P.el.classList.toggle('live', mode === 'full'); P.el.classList.toggle('post', mode === 'post'); P.el.style.zIndex = mode === 'full' ? 1 : 3; }, null, mode === 'full' ? T0 : D * .3);
    if (mode === 'hidden') { if (vis) tl.to(P.el, { autoAlpha: 0, duration: .5 }, 0); return; }
    if (!vis) tl.set(P.el, { x: q.x, y: q.y, width: q.w, height: q.h }, T0);
    this.box(tl, vis ? 0 : T0, vis ? D : .01, P.el, q); });
  // titles
  this.titles.forEach(T => { let mode = 'hidden', q = null;
    if (OV && OV.titles[T.sec.id]) { mode = 'ov'; q = OV.titles[T.sec.id]; } else if (!OV && T.si === S.si) mode = S.ph === 'intro' ? 'intro' : 'header';
    const vis = gsap.getProperty(T.el, 'autoAlpha') > .05;
    if (mode !== 'hidden' && !vis) { if (mode === 'intro') tl.set(T.el, { x: 90, y: 760, width: 1320, height: 300 }, 0); else if (q) tl.set(T.el, { x: q.x, y: q.y + 20, width: q.w, height: q.h }, 0); }
    this.placeTitle(T, mode, q, tl, vis ? 0 : T0 + .15, D);
    if (mode === 'intro' && !vis) { T.split = T.split || new SplitText(T.nm, { type: 'chars' }); tl.fromTo(T.split.chars, { opacity: 0, y: 50, rotation: 8 }, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(2)', stagger: .03 }, T0 + .35); } });
  // where each card goes
  const target = {};
  if (!OV) { if (S.ph === 'sub') { const n = S.j, gap = 18, rh = Math.min(300, (870 - gap * (n - 1)) / Math.max(1, n));
      subs.forEach((sub, j) => { if (j < S.j) target[sub.id] = ['rail', { x: 60, y: 150 + j * (rh + gap), w: 420, h: rh }]; else if (j === S.j) target[sub.id] = ['panel', S.j > 0 ? { x: 520, y: 150, w: 1340, h: 870 } : { x: 80, y: 150, w: 1760, h: 870 }]; }); }
    else if (S.ph === 'complete') { const n = subs.length, cols = n <= 3 ? n : 2, rows = Math.ceil(n / cols), g = 26, cw = (1760 - g * (cols - 1)) / cols, ch = (870 - g * (rows - 1)) / rows;
      subs.forEach((sub, j) => target[sub.id] = ['grid', { x: 80 + (j % cols) * (cw + g), y: 150 + Math.floor(j / cols) * (ch + g), w: cw, h: ch }]); } }
  else Object.keys(OV.cards).forEach(id => target[id] = ['ov', OV.cards[id]]);
  Object.values(this.cards).forEach(K => { const tg = target[K.sub.id], mode = tg ? tg[0] : 'hidden', q = tg ? tg[1] : null;
    K.empty = mode === 'panel' && S.n === 0;
    const vis = gsap.getProperty(K.el, 'autoAlpha') > .05;
    if (mode !== 'hidden' && !vis) tl.set(K.el, mode === 'panel' ? { x: q.x + 60, y: q.y + 90, width: q.w - 120, height: q.h - 120 } : { x: q.x, y: q.y + 30, width: q.w, height: q.h }, T0);
    this.placeCard(K, mode, q, tl, vis ? 0 : T0 + .2, D);
    // its methods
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
  // overview road through the postcards
  if (OV) { const pts = Object.values(OV.places).slice(0, 5).map(q => [q.x + q.w / 2, q.y + q.h / 2]);
    if (pts.length > 1) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], mx = (a[0] + b[0]) / 2; d += ` C${mx} ${a[1] - 70},${mx} ${b[1] + 70},${b[0]} ${b[1]}`; }
      e.road.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path d="${d}" fill="none" stroke="#E2CFA8" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FBF5EA" stroke-width="4" stroke-dasharray="14 16" stroke-linecap="round"/></svg>`;
      tl.fromTo(e.road, { opacity: 0 }, { opacity: 1, duration: .8 }, .5); } else e.road.innerHTML = ''; }
  else tl.to(e.road, { opacity: 0, duration: .3 }, 0);
  this.last = S;
} });

/* =====================================================================
   5 · WHERE IS THE RESEARCH NOW
   ===================================================================== */
scene({ id: 'where', wipe: '#031018', build(r) {
  const e = this.e = {};
  r.style.background = '#030c14';
  e.glow = H('div', 'abs', r); e.glow.style.cssText += `width:1920px;height:1080px;background:url(${PAINT('aurora')}) center/cover`;
  e.eb = H('div', 'abs', r, '<div style="font:700 22px var(--head);letter-spacing:.32em;color:#a9dcc4;text-transform:uppercase">Después del survey · 2023 → 2026</div>');
  e.h = H('div', 'abs', r, '<div style="font:700 64px var(--head);color:#fff;letter-spacing:-.015em">¿Dónde está la investigación hoy?</div>');
  e.rows = WHERE.map(w => { const el = H('div', 'wh-row', r, `<span class="y">${w.y}</span><a href="${w.url}" target="_blank" rel="noopener"><div class="n">${w.n}${w.star ? ' <span style="color:#a9dcc4">★</span>' : ''}</div><div class="d">${w.d}</div></a>`);
    if (w.star) { el.style.borderColor = 'rgba(169,220,196,.75)'; el.style.background = 'rgba(169,220,196,.12)'; } return el; });
  e.cards = WHERE.map(w => H('div', 'wh-card live', r, `<div style="display:flex;gap:44px;align-items:flex-start"><div class="ic">${ICONS(w.icon)}</div><div style="padding-top:30px"><div class="y">${w.y}</div><div class="n">${w.n}</div></div></div><div class="d">${w.d}</div><a class="go" href="${w.url}" target="_blank" rel="noopener">${new URL(w.url).hostname.replace('www.', '')} ↗</a>`));
}, reset() { const e = this.e; gsap.set(e.eb, { x: 80, y: 60, autoAlpha: 0 }); gsap.set(e.h, { x: 78, y: 92, autoAlpha: 0 }); gsap.set(e.rows, { autoAlpha: 0, x: 80, y: 600, scale: .7 }); gsap.set(e.cards, { autoAlpha: 0, x: 800, y: 210 }); if (!this.breath) this.breath = gsap.to(e.glow, { opacity: .82, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' }); },
steps: WHERE.length + 1,
go(k, tl) { const e = this.e, n = WHERE.length;
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  if (k < n) { const L = { x: 80, y: 200, w: 690, h: 840 }, gap = 10, rh = Math.min(120 * .76, (L.h - gap * (n - 1)) / n), s = Math.min(L.w / 900, rh / 120);
    e.rows.forEach((el, i) => { if (i > k) { tl.to(el, { autoAlpha: 0, duration: .3 }, 0); return; } const y = L.y + i * (120 * s + gap);
      if (i === k && gsap.getProperty(el, 'autoAlpha') < .5) tl.fromTo(el, { autoAlpha: 0, x: 900, y: 420, scale: s * 1.2 }, { autoAlpha: 1, x: L.x, y, scale: s, duration: 1, ease: EASE }, .45);
      else tl.to(el, { autoAlpha: i === k ? 1 : .55, x: L.x, y, scale: s, duration: .9, ease: EASE }, 0); });
    e.cards.forEach((c, i) => { if (i === k) tl.fromTo(c, { autoAlpha: 0, y: 260 }, { autoAlpha: 1, y: 210, x: 810, duration: .9, ease: 'power3.out' }, .15);
      else tl.to(c, { autoAlpha: 0, y: 170, duration: .45, ease: 'power2.in' }, 0); }); }
  else { tl.to(e.cards, { autoAlpha: 0, duration: .4 }, 0); const s = .96, per = 5;
    e.rows.forEach((el, i) => tl.to(el, { autoAlpha: 1, x: 80 + Math.floor(i / per) * 900, y: 220 + (i % per) * 150, scale: s * .95, duration: 1, ease: EASE }, .1 + i * .03)); } } });

/* =====================================================================
   NAVIGATION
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
