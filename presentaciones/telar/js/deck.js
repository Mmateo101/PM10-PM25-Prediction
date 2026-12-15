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
const C = MUNDO.C;

/* grano de película */
(() => { const c = document.getElementById('grain'), x = c.getContext('2d'), im = x.createImageData(480, 270);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (Math.random() - .5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); })();

/* =====================================================================
   1 · PORTADA — fibras de polvo (PM) que flotan y se ordenan en una trama con un hueco
   ===================================================================== */
scene({ id: 'cover', wipe: '#141B30', build(r) {
  const e = this.e = {};
  r.style.background = 'radial-gradient(1500px 1000px at 72% 50%,#2A3A62 0%,#161E36 48%,#0B0E19 100%)';
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false); r.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px';
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 16 / 9, .1, 400); cam.position.set(0, 0, 60);
  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  // la trama: urdimbre (estaciones, de color) y trama (tiempo, algodón crudo); el hueco queda vacío
  const X0 = 8, X1 = 52, Y0 = -22, Y1 = 22, NW = 16, NF = 22, PW = 130, PF = 160, hole = (x, y) => x > 26 && x < 38 && y > -5 && y < 7;
  const warpC = ['#D46A72', '#F2B54A', '#7F9CC4', '#A9B56E', '#B58BB0', '#E8DCC6'].map(h => new THREE.Color(h)), weftC = ['#F3EBDD', '#E2D3B8'].map(h => new THREE.Color(h));
  const dustC = ['#F3EBDD', '#F8D99A', '#EFB3B0', '#C3A5BE', '#A9BFDD'].map(h => new THREE.Color(h));
  const homes = [];
  for (let i = 0; i < NW; i++) { const x = X0 + (X1 - X0) * i / (NW - 1); for (let k = 0; k < PW; k++) { const y = Y0 + (Y1 - Y0) * k / (PW - 1); homes.push([x, y, .7 * Math.sin(y * 1.3 + i * Math.PI), warpC[i % warpC.length]]); } }
  for (let j = 0; j < NF; j++) { const y = Y0 + (Y1 - Y0) * j / (NF - 1); for (let k = 0; k < PF; k++) { const x = X0 + (X1 - X0) * k / (PF - 1); homes.push([x, y, -.7 * Math.sin(x * 2 + j * Math.PI), weftC[j % 2]]); } }
  const ND = 1500, N = homes.length + ND, R = rng(5);
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), free = new Float32Array(N * 3), vel = new Float32Array(N * 3), home = new Float32Array(N * 3), has = new Uint8Array(N), dly = new Float32Array(N);
  for (let i = 0; i < N; i++) { const k = i * 3;
    free[k] = (R() - .5) * 150; free[k + 1] = (R() - .5) * 90; free[k + 2] = -R() * 90 + 20;
    vel[k] = (R() - .35) * .03; vel[k + 1] = R() * .02 + .004; vel[k + 2] = (R() - .5) * .01;
    let c3;
    if (i < homes.length) { const h = homes[i]; c3 = h[3];
      if (!hole(h[0], h[1])) { has[i] = 1; home[k] = h[0]; home[k + 1] = h[1]; home[k + 2] = h[2]; dly[i] = R() * 2.2 + (h[0] - X0) / (X1 - X0) * .8; }
      else { free[k] = 32 + (R() - .5) * 20; free[k + 1] = 1 + (R() - .5) * 18; free[k + 2] = (R() - .5) * 8; vel[k] *= .3; vel[k + 1] *= .3; } }
    else c3 = dustC[Math.floor(R() * dustC.length)];
    col[k] = c3.r; col[k + 1] = c3.g; col[k + 2] = c3.b; pos[k] = free[k]; pos[k + 1] = free[k + 1]; pos[k + 2] = free[k + 2]; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: .95, map: tex, vertexColors: true, transparent: true, opacity: .9, depthWrite: false, sizeAttenuation: true });
  sc.add(new THREE.Points(geo, mat));
  const sm = x => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  let running = false, t0 = performance.now();
  const loop = () => { if (!running) return; const t = (performance.now() - t0) / 1000;
    for (let i = 0; i < N; i++) { const k = i * 3;
      free[k] += vel[k] + Math.sin(t * .3 + i) * .006; free[k + 1] += vel[k + 1]; free[k + 2] += vel[k + 2];
      if (free[k + 1] > 46) free[k + 1] = -46; if (free[k] > 76) free[k] = -76; if (free[k] < -76) free[k] = 76;
      if (has[i]) { const u = sm((t - 1 - dly[i]) / 2.8), w = Math.sin(t * 1.2 + i * .7) * .05;
        pos[k] = free[k] + (home[k] - free[k]) * u; pos[k + 1] = free[k + 1] + (home[k + 1] + w - free[k + 1]) * u; pos[k + 2] = free[k + 2] + (home[k + 2] - free[k + 2]) * u; }
      else { pos[k] = free[k]; pos[k + 1] = free[k + 1]; pos[k + 2] = free[k + 2]; } }
    geo.attributes.position.needsUpdate = true; cam.position.x = Math.sin(t * .07) * 2.5; cam.position.y = Math.cos(t * .05) * 1.5; cam.lookAt(6, 0, -10);
    renderer.render(sc, cam); requestAnimationFrame(loop); };
  this.play = () => { if (!running) { running = true; t0 = performance.now(); for (let i = 0; i < N * 3; i++) pos[i] = free[i]; loop(); } }; this.pause = () => { running = false; };
  // primer plano: madejas colgadas arriba y la mesa del taller abajo, en siluetas
  const fg = H('div', 'abs', r); fg.style.cssText += 'width:1920px;height:1080px;pointer-events:none';
  const M = MUNDO; let sil = M.r(0, 0, 1920, 26, '#0A0D17') + [80, 190, 300, 1500, 1620, 1760, 1860].map((x, i) => M.madeja(x, 46, .9 + (i % 3) * .12, ['#1B2238', '#202944', '#171D31'][i % 3], 'rgba(255,255,255,.04)')).join('');
  sil += M.r(0, 990, 1920, 90, '#0A0D17') + M.r(0, 980, 1920, 16, '#121729') + M.ovillo(1460, 950, 34, '#1A2136', 'rgba(255,255,255,.05)', false) + M.ovillo(1530, 958, 26, '#161C30', 'rgba(255,255,255,.05)', false) + M.lanzadera(1700, 966, 1.2, '#2A3456');
  fg.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${sil}</svg>`; e.fg = fg;
  e.eb = H('div', 'abs cv-eb', r, 'Data Science Club · 15 de diciembre de 2026');
  e.t = H('div', 'abs cv-t', r, 'Predicción de<br><em>PM10 y PM2.5</em><br>en la Ciudad<br>de México');
  e.s = H('div', 'abs cv-s', r, 'Primero, reconstruir los huecos de los datos');
  e.chips = H('div', 'abs', r, `<div style="display:flex;gap:14px;flex-wrap:wrap;width:900px">${Object.entries(TEAM).map(([n, v]) => `<span class="cv-chip"><i style="background:${v.c}"></i>${n}</span>`).join('')}</div>
    <div class="cv-ase">Asesores · <b>Dra. Blanca</b> y <b>Dr. Raúl</b></div>`);
  e.split = new SplitText(e.t, { type: 'chars,words' });
}, reset() { const e = this.e; this.play();
  gsap.set(e.eb, { x: 120, y: 150, autoAlpha: 0 }); gsap.set(e.t, { x: 114, y: 206 }); gsap.set(e.split.chars, { autoAlpha: 0, yPercent: 60, rotateX: -50 });
  gsap.set(e.s, { x: 120, y: 690, autoAlpha: 0 }); gsap.set(e.chips, { x: 120, y: 790, autoAlpha: 0 }); gsap.set(e.fg, { y: 40, autoAlpha: 0 }); },
leave() { this.pause(); }, steps: 1,
go(k, tl) { const e = this.e;
  tl.to(e.fg, { y: 0, autoAlpha: 1, duration: 2, ease: 'power2.out' }, 0)
    .to(e.eb, { autoAlpha: 1, duration: .8 }, .3)
    .to(e.split.chars, { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: .9, stagger: .02, ease: 'power3.out' }, .45)
    .to(e.s, { autoAlpha: 1, y: 670, duration: .9, ease: 'power3.out' }, 1.5)
    .to(e.chips, { autoAlpha: 1, y: 760, duration: .9, ease: 'power3.out' }, 1.7); } });

/* =====================================================================
   2 · EL TALLER — quiénes tejemos, quién nos asesora, qué traemos hoy
   ===================================================================== */
scene({ id: 'about', wipe: '#F3EBDD', build(r) {
  const e = this.e = {};
  r.className += ' manta';
  e.eb = H('div', 'abs ab-k', r, 'Este es nuestro proyecto'); e.h = H('div', 'abs', r, '<div style="font:800 60px \'Bricolage Grotesque\';color:#2A2320;letter-spacing:-.01em">El taller</div>');
  const items = [
    `<div class="ab-k">Quiénes tejemos</div><div style="display:flex;justify-content:space-between;margin-top:40px">${Object.entries(TEAM).map(([n, v]) => `<div class="av"><i style="background:${v.c}">${n[0]}</i><b>${n}</b></div>`).join('')}</div><div class="ab-sub" style="margin-top:40px">Grupo de investigación del <b style="color:#2A2320">Data Science Club</b></div>`,
    `<div class="ab-k">Quiénes nos asesoran</div><div style="display:flex;gap:30px;margin-top:44px">${[['Dra. Blanca', '#A8323E'], ['Dr. Raúl', '#2B4C7E']].map(([n, c]) => `<div class="ase"><i style="background:${c}"></i><b>${n}</b></div>`).join('')}</div>`,
    `<div class="ab-k">Hoy · 15 de diciembre</div><div class="ab-flow"><span>Qué hicimos</span><em>→</em><span>Toda nuestra idea</span><em>→</em><span style="background:#A8323E;color:#FFFDF8">12 de enero</span></div><div class="ab-sub" style="margin-top:30px">problemáticas · pregunta · objetivos · variables ·<br>análisis exploratorio · qué aprender · quién hace qué</div>`,
  ];
  e.items = items.map(h => H('div', 'ab-item', r, h));
}, reset() { const e = this.e; gsap.set(e.eb, { x: 90, y: 64, autoAlpha: 0 }); gsap.set(e.h, { x: 88, y: 94, autoAlpha: 0 }); gsap.set(e.items, { autoAlpha: 0, x: 600, y: 400, scale: .5 }); },
steps: 4,
go(k, tl) { const e = this.e, n = e.items.length, R = { x: 90, y: 210, w: 1740, h: 820 };
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  const rects = [];
  if (k < n) {
    if (k === 0) rects[0] = R;
    else { rects[k] = { x: R.x, y: R.y, w: 1120, h: R.h }; const others = [...Array(k).keys()], gh = 24, hh = (R.h - gh * (others.length - 1)) / others.length;
      others.forEach((i, j) => rects[i] = { x: R.x + 1150, y: R.y + j * (hh + gh), w: R.w - 1150, h: Math.min(hh, 360) }); }
  } else { const cw = (R.w - 2 * 30) / 3; for (let i = 0; i < n; i++) rects[i] = { x: R.x + i * (cw + 30), y: R.y + 160, w: cw, h: 500 }; }
  e.items.forEach((el, i) => { if (!rects[i]) { tl.to(el, { autoAlpha: 0, scale: .4, duration: .5 }, 0); return; }
    const f = fitIn(820, 460, rects[i]); const isNew = i === k && gsap.getProperty(el, 'autoAlpha') < .5;
    if (isNew) tl.fromTo(el, { autoAlpha: 0, x: f.x + 40, y: f.y + 60, scale: f.s * .92 }, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: 1, ease: 'power3.out' }, .25);
    else tl.to(el, { autoAlpha: 1, x: f.x, y: f.y, scale: f.s, duration: .9, ease: EASE }, 0); }); } });

/* =====================================================================
   3 · ÍNDICE — tres partes; luego "toda nuestra idea" se abre en lugares del taller
   ===================================================================== */
scene({ id: 'index', wipe: '#1E3354', build(r) {
  const e = this.e = {};
  r.className += ' anil';
  e.h = H('div', 'abs', r, '<div style="font:700 22px var(--head);letter-spacing:.32em;color:#A9BFDD;text-transform:uppercase">Índice</div>');
  e.parts = [['01', 'Nuestro proyecto', '#F3EBDD'], ['02', 'Qué hicimos', '#F8D99A'], ['03', 'Toda nuestra idea', '#FFFFFF']].map(([n, t, c]) =>
    H('div', 'abs', r, `<div style="display:flex;align-items:baseline;gap:34px;white-space:nowrap"><span style="font:800 60px 'Bricolage Grotesque';color:${c};opacity:.5">${n}</span><span class="pt" style="font:800 116px 'Bricolage Grotesque';letter-spacing:-.025em;color:${c}">${t}</span></div>`));
  e.parts.forEach(p => { p.style.transformOrigin = '0 50%'; });
  const rows = TREE.map(s => [s.label, PAL[s.pal].ac]).concat([['¿Quién hace qué? · 12 de enero', '#A8323E']]);
  e.rows = rows.map(([l, ac], i) => H('div', 'ix-row', r, `<span class="ix-n" style="color:${ac === '#2B4C7E' || ac === '#553257' ? '#A9BFDD' : ac}">${String(i + 1).padStart(2, '0')}</span><span class="ix-bar" style="background:${ac}"></span><span class="ix-l">${l}</span>`));
  e.brk = H('div', 'abs', r); e.brk.style.cssText += 'width:6px;height:880px;border-radius:3px;background:repeating-linear-gradient(#F3EBDD 0 14px,transparent 14px 24px);transform-origin:50% 0';
}, reset() { const e = this.e; gsap.set(e.h, { x: 120, y: 90, autoAlpha: 0 }); gsap.set(e.parts, { autoAlpha: 0, x: 120, y: i => 240 + i * 230, scale: 1 }); gsap.set(e.rows, { autoAlpha: 0, x: 900, y: i => 120 + i * 110 }); gsap.set(e.brk, { x: 830, y: 130, scaleY: 0 }); },
steps: 2,
go(k, tl) { const e = this.e;
  tl.to(e.h, { autoAlpha: 1, duration: .5 }, 0);
  if (k === 0) { tl.to(e.parts, { autoAlpha: 1, x: 120, y: i => 240 + i * 230, scale: 1, opacity: 1, duration: .9, stagger: .15, ease: 'power3.out' }, .1)
      .to(e.rows, { autoAlpha: 0, x: 960, duration: .4 }, 0).to(e.brk, { scaleY: 0, duration: .4 }, 0); }
  else { tl.to(e.parts, { x: 120, y: i => [250, 480, 710][i], scale: .42, opacity: i => (i === 2 ? 1 : .45), duration: 1, ease: EASE }, 0)
      .to(e.brk, { scaleY: 1, duration: .9, ease: 'power3.out' }, .5)
      .fromTo(e.rows, { autoAlpha: 0, x: 960 }, { autoAlpha: 1, x: 900, duration: .7, stagger: .08, ease: 'power3.out' }, .7); } } });

/* =====================================================================
   4 · EL TALLER POR DENTRO — cada sección es un lugar del taller.
   Una subsección se abre como tarjeta sobre su lugar y sus conceptos entran como viñetas.
   Al completarla se encoge a miniaturas y pasa al riel; con todas listas, la sección se ve completa;
   después el lugar se vuelve postal en el mapa general (hasta subsecciones), cosido con un hilo.
   ===================================================================== */
scene({ id: 'map', wipe: '#E6D9C2', build(r) {
  const e = this.e = {};
  e.ovbg = H('div', 'abs wov', r);
  e.layer = H('div', 'abs', r); e.layer.style.cssText += 'width:1920px;height:1080px';
  e.road = H('div', 'abs', e.layer); e.road.style.cssText += 'width:1920px;height:1080px;pointer-events:none;z-index:2';
  e.veil = H('div', 'abs wveil', e.layer);
  e.rings = [C.cempa, C.grana, C.anil, C.musgo2, C.crudo].map(col => { const d = H('div', 'wring', r); d.style.background = col; return d; });
  this.subsOf = sec => (sec.kids[0].kids ? sec.kids : [{ id: sec.id + '_all', label: sec.plabel || sec.label, short: sec.short, kids: sec.kids, pseudo: true }]);
  const dual = (a, b) => `<span class="lg">${a}</span><span class="sh" style="display:none">${b || a}</span>`;
  this.places = []; this.titles = []; this.cards = {}; this.tiles = {};
  TREE.forEach((sec, si) => { const ac = PAL[sec.pal].ac, num = String(si + 1).padStart(2, '0');
    const w = H('div', 'wplace', e.layer, MUNDO.lugar(sec.id)); this.places.push({ el: w, sec, si });
    const subs = this.subsOf(sec);
    const sbTxt = sec.q || sec.sb || subs.filter(x => !x.pseudo).map(x => x.label).join(' · ');
    const tt = H('div', 'wtitle', e.layer, `<div class="badge" style="background:${ac}">${num}</div><div class="nm">${dual(sec.label, sec.short)}</div><div class="sb${sec.q ? ' q' : ''}">${sbTxt}</div>`);
    this.titles.push({ el: tt, sec, si, badge: tt.children[0], nm: tt.children[1], sb: tt.children[2], split: null });
    subs.forEach((sub, j) => {
      const cd = H('div', 'wcard', e.layer, `<div class="bar" style="background:${ac}"></div><div class="kk" style="color:${ac}">${sub.pseudo ? num : num + '.' + (j + 1)}</div><div class="nm">${dual(sub.label, sub.short)}</div>`);
      this.cards[sub.id] = { el: cd, sub, sec, si, j, ac, kk: cd.children[1], nm: cd.children[2] };
      sub.kids.forEach((l, i) => { const art = l.mini ? null : VINETAS(l.id);
        const te = H('div', 'wtile' + (l.mini ? ' mini' : ''), e.layer, `${art ? `<div class="art">${art}</div>` : ''}<div class="nm">${l.label}</div><div class="tg" style="color:${ac}">${(l.tags || []).join('  ·  ')}</div>`);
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
dualShow(tl, t, nm, short) { tl.call(() => { nm.children[0].style.display = short ? 'none' : ''; nm.children[1].style.display = short ? '' : 'none'; }, null, t); },
placeTitle(T, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(T.el, { autoAlpha: 0, duration: .4 }, t); return; }
  const L = T.sec.label, S = T.sec.short || L;
  this.dualShow(tl, mode === 'ov' ? t + d * .3 : t, T.nm, mode === 'ov');
  if (mode === 'intro') { const Q = !!T.sec.q, fs = this.fitTxt(L, Q ? 100 : 118, Q ? 1300 : 1180);
    this.box(tl, t, d, T.el, Q ? { x: 80, y: 560, w: 1500, h: 470 } : { x: 90, y: 690, w: 1320, h: 300 }); this.part(tl, t, d, T.badge, { x: 44, y: 44, width: 96, height: 96, fontSize: 44 });
    this.part(tl, t, d, T.nm, { x: 164, y: Q ? 40 : 48, fontSize: fs }); this.part(tl, t, d, T.sb, Q ? { x: 50, y: 170, fontSize: 37, o: 1, width: 1400 } : { x: 50, y: 190, fontSize: 40, o: 1, width: 1220 }); }
  else if (mode === 'header') { const fs = this.fitTxt(L, 40, 560);
    this.box(tl, t, d, T.el, { x: 60, y: 40, w: 720, h: 84 }); this.part(tl, t, d, T.badge, { x: 16, y: 14, width: 56, height: 56, fontSize: 26 });
    this.part(tl, t, d, T.nm, { x: 88, y: 20, fontSize: fs }); this.part(tl, t, d, T.sb, { x: 88, y: 84, fontSize: 18, o: 0, width: 600 }); }
  else { const k = q.s; this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.badge, { x: 0, y: 4 * k, width: 40 * k, height: 40 * k, fontSize: 19 * k });
    this.part(tl, t, d, T.nm, { x: 50 * k, y: 6 * k, fontSize: this.fitTxt(S, 28 * k, q.w - 54 * k) }); this.part(tl, t, d, T.sb, { x: 0, y: 60 * k, fontSize: 12 * k, o: 0, width: q.w }); }
  tl.call(() => T.el.classList.toggle('ovm', mode === 'ov'), null, t + d * .3);
},
placeCard(K, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(K.el, { autoAlpha: 0, duration: .4 }, t); return; }
  const ov = mode === 'ov', lab = ov ? (K.sub.short || K.sub.label) : K.sub.label;
  this.dualShow(tl, ov ? t + d * .3 : t, K.nm, ov);
  if (mode === 'panel' && K.empty) { const fs = this.fitTxt(lab, 120, q.w - 200), tw = measure(lab, fs, 800, 'Bricolage Grotesque');
    this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: (q.w - 90) / 2, y: q.h / 2 - fs * .9 - 30, fontSize: 40, o: 1 });
    this.part(tl, t, d, K.nm, { x: (q.w - tw) / 2, y: q.h / 2 - fs * .55, fontSize: fs }); tl.call(() => K.el.classList.remove('ovm'), null, t); return; }
  const big = mode === 'panel', grid = mode === 'grid';
  const fs = big ? 64 : grid ? 44 : ov ? 22 * q.s : 30, kfs = big ? 26 : grid ? 22 : ov ? 0 : 18, pad = big ? 44 : grid ? 32 : ov ? 14 * q.s : 22;
  this.box(tl, t, d, K.el, q); this.part(tl, t, d, K.kk, { x: pad, y: big ? 36 : grid ? 26 : 14, fontSize: kfs || 1, o: ov ? 0 : 1 });
  this.part(tl, t, d, K.nm, { x: ov ? 16 * q.s : pad, y: ov ? (q.h - fs * 1.15) / 2 : big ? 68 : grid ? 54 : 36, fontSize: this.fitTxt(lab, fs, q.w - pad * 2 - (ov ? 10 * q.s : 0)) });
  if (ov && K.sub.pseudo) tl.to(K.nm, { opacity: 0, duration: .3 }, t); else tl.to(K.nm, { opacity: 1, duration: .3 }, t);
  tl.call(() => K.el.classList.toggle('ovm', ov), null, t + d * .3);
},
placeTile(T, mode, q, tl, t, d) {
  if (mode === 'hidden') { tl.to(T.el, { autoAlpha: 0, duration: .35 }, t); tl.call(() => T.el.classList.remove('live'), null, t); return; }
  tl.call(() => T.el.classList.toggle('live', mode === 'big'), null, t);
  const L = T.leaf.label;
  if (mode === 'big') { const tags = (T.leaf.tags || []).join('  ·  '), tw = q.w - 64, lines = tags ? Math.ceil(measure(tags, 32, 700, 'Caveat') / (tw * .9)) : 0;
    const lh = 96 + Math.max(1, lines) * 34, ah = q.h - lh - 18, aw = Math.min(q.w - 36, ah * 1.5), ax = (q.w - aw) / 2, fs = this.fitTxt(L, 56, q.w - 56);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: ax, y: 18, width: aw, height: ah, borderRadius: 18 });
    this.part(tl, t, d, T.nm, { x: 30, y: q.h - lh + 8, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: 32, y: q.h - lh + 8 + fs * 1.1, fontSize: 32, o: .95, width: tw }); }
  else if (mode === 'small' && q.h > q.w * .75) { const fs = this.fitTxt(L, 32, q.w - 36), ah = Math.min(q.h - fs * 1.3 - 40, (q.w - 20) / 1.5), y0 = (q.h - ah - fs * 1.3 - 20) / 2;
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 10, y: y0, width: q.w - 20, height: ah, borderRadius: 12 });
    this.part(tl, t, d, T.nm, { x: 18, y: y0 + ah + 16, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: 18, y: q.h, fontSize: 18, o: 0 }); }
  else if (mode === 'small') { const ah = q.h - 20, aw = Math.min(ah * 1.5, q.w * .5), fs = this.fitTxt(L, Math.min(30, q.h * .26), q.w - aw - 44);
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 10, y: 10, width: aw, height: ah, borderRadius: 12 });
    this.part(tl, t, d, T.nm, { x: aw + 26, y: (q.h - fs * 1.15) / 2, fontSize: fs, o: 1 }); this.part(tl, t, d, T.tg, { x: aw + 26, y: q.h, fontSize: 18, o: 0 }); }
  else if (mode === 'thumb' || mode === 'gthumb') { const lab = mode === 'gthumb', lh = lab ? Math.min(44, q.h * .26) : 0, fs = lab ? this.fitTxt(L, lh * .62, q.w - 16) : 10;
    this.box(tl, t, d, T.el, q); this.part(tl, t, d, T.art, { x: 6, y: 6, width: q.w - 12, height: q.h - 12 - lh, borderRadius: 8 });
    this.part(tl, t, d, T.nm, { x: 10, y: q.h - lh - 2, fontSize: fs, o: lab ? 1 : 0 }); this.part(tl, t, d, T.tg, { x: 10, y: q.h, fontSize: 12, o: 0 }); }
},
/* miniaturas dentro de una tarjeta */
thumbs(q, n, mode) { const top = mode === 'grid' ? 112 : mode === 'ov' ? 10 * q.s : 74, pad = mode === 'grid' ? 26 : mode === 'ov' ? 10 * q.s : 16, g = mode === 'grid' ? 16 : mode === 'ov' ? 6 : 8;
  const W = q.w - pad * 2, Hh = q.h - top - pad, cols = Math.max(1, Math.min(n, mode === 'grid' ? (n <= 2 ? n : n <= 4 ? 2 : 3) : 3)), rows = Math.ceil(n / cols);
  let tw = (W - g * (cols - 1)) / cols, th = (Hh - g * (rows - 1)) / rows; const kk = mode === 'grid' ? 1.32 : 1.5; if (tw / th > kk) tw = th * kk; else th = tw / kk;
  const x0 = q.x + pad + (W - (tw * cols + g * (cols - 1))) / 2;
  return i => ({ x: x0 + (i % cols) * (tw + g), y: q.y + top + Math.floor(i / cols) * (th + g), w: tw, h: th }); },
overviewLayout(upto) {
  const U = { cw: 300, postH: 169, gap: 14, headH: 60, subH: 50, pseudoH: 150, sg: 10, colGap: 30 };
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
  const burst = S.ph === 'intro' && (!prev || prev.ph === 'ov') && (!prev || prev.si < S.si);
  if (burst) e.rings.forEach((rg, i) => { tl.fromTo(rg, { autoAlpha: 1, width: 0, height: 0 }, { width: 4400, height: 4400, duration: .9, ease: 'power3.in' }, i * .11); tl.to(rg, { autoAlpha: 0, duration: .01 }, 1.25); });
  const T0 = burst ? 1.05 : 0;
  tl.to(e.ovbg, { autoAlpha: OV ? 1 : 0, duration: .7 }, OV ? 0 : T0);
  tl.to(e.veil, { autoAlpha: !OV && S.ph !== 'intro' ? 1 : 0, duration: .7 }, T0);
  this.places.forEach(P => { let mode = 'hidden', q = null;
    if (OV && OV.places[P.sec.id]) { mode = 'post'; q = OV.places[P.sec.id]; } else if (!OV && P.si === S.si) { mode = 'full'; q = { x: 0, y: 0, w: 1920, h: 1080 }; }
    const vis = gsap.getProperty(P.el, 'autoAlpha') > .05;
    tl.call(() => { P.el.classList.toggle('live', mode === 'full'); P.el.classList.toggle('post', mode === 'post'); P.el.style.zIndex = mode === 'full' ? 1 : 3; }, null, mode === 'full' ? T0 : D * .3);
    if (mode === 'hidden') { if (vis) tl.to(P.el, { autoAlpha: 0, duration: .5 }, 0); return; }
    if (!vis) tl.set(P.el, { x: q.x, y: q.y, width: q.w, height: q.h }, T0);
    this.box(tl, vis ? 0 : T0, vis ? D : .01, P.el, q); });
  this.titles.forEach(T => { let mode = 'hidden', q = null;
    if (OV && OV.titles[T.sec.id]) { mode = 'ov'; q = OV.titles[T.sec.id]; } else if (!OV && T.si === S.si) mode = S.ph === 'intro' ? 'intro' : 'header';
    const vis = gsap.getProperty(T.el, 'autoAlpha') > .05;
    if (mode !== 'hidden' && !vis) { if (mode === 'intro') tl.set(T.el, T.sec.q ? { x: 80, y: 640, width: 1500, height: 470 } : { x: 90, y: 760, width: 1320, height: 300 }, 0); else if (q) tl.set(T.el, { x: q.x, y: q.y + 20, width: q.w, height: q.h }, 0); }
    this.placeTitle(T, mode, q, tl, vis ? 0 : T0 + .15, D);
    if (mode === 'intro' && !vis) { T.split = T.split || new SplitText(T.nm.children[0], { type: 'words,chars', wordsClass: 'sw' }); tl.fromTo(T.split.chars, { opacity: 0, y: 50, rotation: 8 }, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(2)', stagger: .03 }, T0 + .35); } });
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
    const tiles = K.sub.kids.map(l => this.tiles[l.id]);
    if (mode === 'panel') { const A = { x: q.x + 30, y: q.y + 150, w: q.w - 60, h: q.h - 180 }, n = S.n;
      tiles.forEach((T, i) => { if (i >= n) { this.placeTile(T, 'hidden', null, tl, 0, D); return; }
        let tq, tm;
        if (n === 1) { tq = A; tm = 'big'; }
        else if (i === n - 1) { tq = { x: A.x, y: A.y, w: A.w * .62, h: A.h }; tm = 'big'; }
        else { const g = 14, h = (A.h - g * (n - 2)) / (n - 1); tq = { x: A.x + A.w * .62 + 20, y: A.y + i * (h + g), w: A.w * .38 - 20, h }; tm = 'small'; }
        const tv = gsap.getProperty(T.el, 'autoAlpha') > .05;
        if (!tv) tl.set(T.el, { x: tq.x + 40, y: tq.y + 60, width: tq.w - 40, height: tq.h - 40 }, 0);
        this.placeTile(T, tm, tq, tl, tv ? 0 : .3, D); }); }
    else if (mode === 'rail' || mode === 'grid' || (mode === 'ov' && K.sub.pseudo)) { const at = this.thumbs(q, tiles.length, mode);
      tiles.forEach((T, i) => { const tq = at(i), tv = gsap.getProperty(T.el, 'autoAlpha') > .05; if (!tv) tl.set(T.el, { x: tq.x, y: tq.y + 20, width: tq.w, height: tq.h }, 0);
        this.placeTile(T, mode === 'grid' ? 'gthumb' : 'thumb', tq, tl, 0, D); }); }
    else tiles.forEach(T => { if (gsap.getProperty(T.el, 'autoAlpha') > .05) { if (q) tl.to(T.el, { x: q.x + q.w / 2, y: q.y + q.h / 2, width: 0, height: 0, autoAlpha: 0, duration: D * .8, ease: EASE }, 0); else this.placeTile(T, 'hidden', null, tl, 0, D); } });
  });
  // un hilo cose las postales en el mapa general
  if (OV) { const pts = Object.values(OV.places).map(q => [q.x + q.w / 2, q.y + q.h * .1]);
    if (pts.length > 1) { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], mx = (a[0] + b[0]) / 2; d += ` C${mx} ${a[1] - 80},${mx} ${b[1] - 80},${b[0]} ${b[1]}`; }
      const cols = [C.cempa, C.grana, C.anil, C.musgo, C.campeche, '#B0662C', C.anil2];
      e.road.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path d="${d}" fill="none" stroke="${cols[S.si % cols.length]}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-dasharray="12 14" stroke-linecap="round"/></svg>`;
      tl.fromTo(e.road, { opacity: 0 }, { opacity: 1, duration: .8 }, .5); } else e.road.innerHTML = ''; }
  else tl.to(e.road, { opacity: 0, duration: .3 }, 0);
  this.last = S;
} });

/* =====================================================================
   5 · EL TABLERO DE PEDIDOS — quién hace qué (Aprender · Base de datos · Notebooks · Documentos)
   ===================================================================== */
const ICO = {
  aprender: '<svg viewBox="0 0 40 40"><path d="M6 9 Q14 6 20 10 Q26 6 34 9 V32 Q26 29 20 33 Q14 29 6 32Z" fill="currentColor" opacity=".25"/><path d="M6 9 Q14 6 20 10 Q26 6 34 9 V32 Q26 29 20 33 Q14 29 6 32Z M20 10 V33" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
  base: '<svg viewBox="0 0 40 40"><path d="M20 4 C10 9 9 25 16 35 Q20 38 24 35 C31 25 30 9 20 4Z" fill="currentColor"/><path d="M12 14 Q20 17 28 14 M11 21 Q20 24 29 21 M13 28 Q20 31 27 28" stroke="#FFFDF8" stroke-width="2.4" fill="none" opacity=".7"/></svg>',
  nb: '<svg viewBox="0 0 40 40"><rect x="9" y="5" width="24" height="30" rx="3" fill="currentColor" opacity=".25"/><rect x="9" y="5" width="24" height="30" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M5 11 h7 M5 18 h7 M5 25 h7 M16 13 h12 M16 19 h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  doc: '<svg viewBox="0 0 40 40"><path d="M9 5 H25 L32 12 V35 H9Z" fill="currentColor" opacity=".25"/><path d="M9 5 H25 L32 12 V35 H9Z M25 5 V12 H32" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 20 h13 M14 26 h10" stroke="currentColor" stroke-width="3" stroke-dasharray="3 3"/></svg>',
};
scene({ id: 'tablero', wipe: '#A06B3F', build(r) {
  const e = this.e = {}, M = MUNDO;
  r.className += ' madera';
  e.board = H('div', 'abs tt-board', r);
  e.h = H('div', 'abs', r, `<div class="tt-h">¿Quién hace qué?</div>`);
  e.badge = H('div', 'abs tt-due', r, 'Entrega · <b>12 de enero</b>');
  // la cinta: semanas tejidas, descanso sin tejer
  const W = 1700, Hh = 90, day = W / 29;
  let svg = '', lab = '';
  VENTANAS.forEach(v => { const x = v.a * day, w = (v.b - v.a + 1) * day;
    svg += v.tipo === 'hilos' ? M.r(x, 0, w, Hh, 'rgba(42,35,32,.08)') + M.urdimbre(x + 10, -8, Hh + 8, Math.floor((w - 10) / 18) + 1, 18, [C.crudo3], 3) : M.tela(x, 0, w, Hh, { nc: Math.max(2, Math.round(w / 20)), nr: 5, warp: [v.col, v.col2], weft: [v.col2, v.col] });
    lab += w < 160 ? `<div class="tt-win" style="left:${x + w - 240}px;width:240px;text-align:right;align-items:flex-end;color:${v.col || '#7A6C63'}"><b>${v.n}</b><span>${v.d}</span></div>`
      : `<div class="tt-win" style="left:${x}px;width:${w}px;color:${v.col || '#7A6C63'}"><b>${v.n}</b><span>${v.d}</span></div>`; });
  e.cinta = H('div', 'abs tt-cinta', r, `<svg width="${W}" height="${Hh + 20}" viewBox="0 -10 ${W} ${Hh + 20}">${svg}</svg><div class="tt-wins">${lab}</div>`);
  e.cinta.style.width = W + 'px'; e.cinta.style.transformOrigin = '0 0';
  // encabezados de las cuatro categorías
  this.G = { x: 100, nameW: 240, y: 330, gap: 14, right: 1820 }; const G = this.G, cw = (G.right - G.x - G.nameW - 3 * G.gap) / 4; this.cw = cw;
  e.cats = CATS.map((c, i) => H('div', 'tt-cat', r, `<i style="color:${c.c}">${ICO[c.k]}</i><b>${c.n}</b>${c.w ? `<span>${c.w}</span>` : ''}`));
  e.cats.forEach((el, i) => { el.style.borderColor = CATS[i].c; });
  e.rows = PLAN.map(p => { const v = TEAM[p.p];
    const row = H('div', 'tt-row', r, `<div class="tt-name"><i style="background:${v.c}">${p.p[0]}</i><b>${p.p}</b></div>` + CATS.map(c => `<div class="tt-cell${p[c.k] === '—' ? ' vacio' : ''}" style="--cc:${c.c}"><span>${p[c.k]}</span></div>`).join(''));
    row.style.setProperty('--pc', v.c); return row; });
}, reset() { const e = this.e, G = this.G;
  gsap.set(e.board, { x: 40, y: 30, width: 1840, height: 1020, autoAlpha: 0 }); gsap.set(e.h, { x: 100, y: 66, autoAlpha: 0 }); gsap.set(e.badge, { x: 1440, y: 70, autoAlpha: 0 });
  gsap.set(e.cinta, { x: 110, y: 420, scale: 1, autoAlpha: 0 });
  gsap.set(e.cats, { autoAlpha: 0, x: (i) => G.x + G.nameW + i * (this.cw + G.gap), y: 290, width: this.cw, height: 64 });
  gsap.set(e.rows, { autoAlpha: 0, x: G.x, y: 900, width: G.right - G.x, height: 100, fontSize: 18 }); e.rows.forEach(r => r.classList.remove('foco')); },
steps: PLAN.length + 3,
go(k, tl) { const e = this.e, G = this.G, nP = PLAN.length;
  tl.to([e.board, e.h, e.badge], { autoAlpha: 1, duration: .6 }, 0);
  // la cinta: grande al principio, luego sube a la franja de arriba
  if (k === 0) tl.fromTo(e.cinta, { autoAlpha: 0, y: 470 }, { autoAlpha: 1, x: 110, y: 420, scale: 1, duration: 1, ease: 'power3.out' }, .2);
  else tl.to(e.cinta, { autoAlpha: 1, x: 1020, y: 150, scale: .47, duration: 1, ease: EASE }, 0);
  // categorías
  e.cats.forEach((el, i) => { const x = G.x + G.nameW + i * (this.cw + G.gap);
    if (k >= 1) tl.to(el, { autoAlpha: 1, x, y: 250, width: this.cw, height: 72, duration: .8, ease: 'power3.out' }, k === 1 ? .3 + i * .12 : 0);
    else tl.to(el, { autoAlpha: 0, y: 290, duration: .4 }, 0); });
  // filas: la nueva entra grande; las demás se compactan
  const top = 340, bottom = 1030, n = Math.min(nP, Math.max(0, k - 1)), fin = k === nP + 2, foc = fin ? -1 : n - 1, gap = 12, total = bottom - top;
  const hs = [];
  if (n > 0) { if (fin) for (let i = 0; i < n; i++) hs[i] = (total - gap * (n - 1)) / n;
    else { const hf = n === 1 ? 300 : 250, ho = n > 1 ? Math.min(150, (total - hf - gap * (n - 1)) / (n - 1)) : 0; for (let i = 0; i < n; i++) hs[i] = i === foc ? hf : ho; } }
  let y = top;
  e.rows.forEach((row, i) => { if (i >= n) { tl.to(row, { autoAlpha: 0, y: 1000, duration: .4 }, 0); tl.call(() => row.classList.remove('foco'), null, 0); return; }
    const h = hs[i], fs = i === foc ? 25 : fin ? 21 : Math.max(15, Math.min(19, h / 5.6)), isNew = i === foc && gsap.getProperty(row, 'autoAlpha') < .5;
    tl.call(() => row.classList.toggle('foco', i === foc), null, 0);
    if (isNew) tl.fromTo(row, { autoAlpha: 0, x: G.x + 60, y: y + 60, height: h, fontSize: fs }, { autoAlpha: 1, x: G.x, y, height: h, fontSize: fs, duration: .9, ease: 'power3.out' }, .35);
    else tl.to(row, { autoAlpha: 1, x: G.x, y, height: h, fontSize: fs, duration: .9, ease: EASE }, 0);
    y += h + gap; }); } });

/* =====================================================================
   6 · LA ENTREGA — la cinta del calendario hasta el 12 de enero
   ===================================================================== */
scene({ id: 'entrega', wipe: '#F3EBDD', build(r) {
  const e = this.e = {}, M = MUNDO;
  r.className += ' manta';
  e.eb = H('div', 'abs ab-k', r, 'Lo que sigue'); e.h = H('div', 'abs', r, '<div style="font:800 60px \'Bricolage Grotesque\';color:#2A2320;letter-spacing:-.01em">Hasta el 12 de enero</div>');
  const X0 = 140, W = 1640, day = W / 29, Y = 250, Hh = 110; this.geo = { X0, W, day, Y, Hh };
  let svg = '';
  VENTANAS.forEach(v => { const x = X0 + v.a * day, w = (v.b - v.a + 1) * day;
    svg += v.tipo === 'hilos' ? M.r(x, Y, w, Hh, 'rgba(42,35,32,.06)') + M.urdimbre(x + 12, Y - 14, Y + Hh + 14, Math.floor((w - 12) / 20) + 1, 20, [C.crudo3], 4) : M.tela(x, Y, w, Hh, { nc: Math.max(2, Math.round(w / 22)), nr: 6, warp: [v.col, v.col2], weft: [v.col2, v.col] }); });
  // fleco a los lados, como tela terminada
  svg += [...Array(6)].map((_, i) => M.s(`M${X0},${Y + 10 + i * 18} l-26,${(i % 2) * 6 - 3}`, C.cempa, 4)).join('') + [...Array(6)].map((_, i) => M.s(`M${X0 + W},${Y + 10 + i * 18} l26,${(i % 2) * 6 - 3}`, C.grana, 4)).join('');
  e.cinta = H('div', 'abs', r, `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${svg}</svg>`);
  e.wins = VENTANAS.map(v => { const x = X0 + v.a * day, w = (v.b - v.a + 1) * day;
    return H('div', 'abs en-win', r, `<b style="color:${v.col || '#7A6C63'}">${v.n}</b><span>${v.d}</span>`); });
  this.winX = VENTANAS.map(v => [X0 + v.a * day, (v.b - v.a + 1) * day]);
  e.desc = H('div', 'abs en-desc', r, 'dos semanas de trabajo');
  // carriles: cada hito es una tirita tejida en sus días
  e.lanes = HITOS.map((h, i) => { const x = X0 + h.a * day, w = (h.b - h.a + 1) * day, y = 420 + i * 92, right = h.a < 10;
    const el = H('div', 'abs en-lane', r, `<svg width="${w}" height="58" viewBox="${x} 0 ${w} 58">${M.tela(x, 0, w, 58, { nc: Math.max(2, Math.round(w / 20)), nr: 3, warp: [h.col, h.col2], weft: [h.col2, h.col] })}</svg><div class="en-l ${right ? 'r' : 'l'}"><b>${h.n}</b><span>${h.w}</span></div>`);
    el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.width = w + 'px'; return el; });
  e.stamp = H('div', 'abs en-stamp', r, `<div class="k">Entrega · 12 de enero</div><div class="v">Base de datos<br><em>+</em> análisis exploratorio</div>`);
  e.pin = H('div', 'abs en-pin', r, `<svg width="80" height="470" viewBox="0 0 80 470"><path d="M40 0 V400" stroke="#A8323E" stroke-width="5" stroke-dasharray="10 10"/><circle cx="40" cy="420" r="26" fill="#F8D99A" stroke="#A8323E" stroke-width="5"/><text x="40" y="430" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="28" fill="#A8323E">★</text></svg>`);
}, reset() { const e = this.e, G = this.geo;
  gsap.set(e.eb, { x: 90, y: 64, autoAlpha: 0 }); gsap.set(e.h, { x: 88, y: 94, autoAlpha: 0 });
  gsap.set(e.cinta, { autoAlpha: 0, y: 30 }); e.wins.forEach((w, i) => gsap.set(w, { x: this.winX[i][0], y: 196, width: this.winX[i][1], autoAlpha: 0 }));
  gsap.set(e.desc, { x: this.winX[1][0], y: 380, width: this.winX[1][1], autoAlpha: 0 });
  gsap.set(e.lanes, { autoAlpha: 0, y: 30 }); gsap.set(e.stamp, { autoAlpha: 0, x: 1000, y: 800, scale: .8 }); gsap.set(e.pin, { x: G.X0 + 28.5 * G.day - 40, y: 330, autoAlpha: 0, scaleY: 0, transformOrigin: '50% 0' }); },
steps: HITOS.length + 2,
go(k, tl) { const e = this.e, n = HITOS.length;
  tl.to([e.eb, e.h], { autoAlpha: 1, duration: .6 }, 0);
  tl.to(e.cinta, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' }, .1).to(e.wins, { autoAlpha: 1, duration: .6, stagger: .12 }, .5).to(e.desc, { autoAlpha: k === 0 ? 1 : .55, duration: .6 }, .9);
  const fin = k === n + 1;
  e.lanes.forEach((el, i) => { if (i < k) { const isNew = i === k - 1 && gsap.getProperty(el, 'autoAlpha') < .5; tl.to(el, { autoAlpha: 1, y: fin ? -i * 26 : 0, duration: isNew ? .8 : .5, ease: 'power3.out' }, isNew ? .25 : 0); }
    else tl.to(el, { autoAlpha: 0, y: 30, duration: .4 }, 0); });
  tl.to(e.pin, { autoAlpha: fin ? 1 : 0, scaleY: fin ? 1 : 0, duration: .8, ease: 'power3.out' }, fin ? .2 : 0);
  tl.to(e.stamp, { autoAlpha: fin ? 1 : 0, scale: fin ? 1 : .8, x: 1000, y: 752, duration: .9, ease: fin ? 'back.out(1.6)' : EASE }, fin ? .6 : 0);
  tl.to(e.lanes, { opacity: fin ? .5 : 1, duration: .6 }, fin ? .2 : 0); } });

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
