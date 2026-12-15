/* Painted backgrounds. Each scene is drawn once on a 1920×1080 canvas:
   sky gradient, soft light, layered silhouettes with atmospheric perspective, fog, and a motif per section. */
window.PAINT = (() => {
  const W = 1920, Hh = 1080;
  const rng = (seed = 1) => { let v = seed >>> 0; return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = Hh; return [c, c.getContext('2d')]; };
  const sky = (x, stops, y0 = 0, y1 = Hh) => { const g = x.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); x.fillStyle = g; x.fillRect(0, 0, W, Hh); };
  const glow = (x, cx, cy, r, col, a = 1) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = a; x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); x.globalAlpha = 1; };
  const ridge = (x, y, amp, col, seed, rough = 1) => { const q = rng(seed), F = [...Array(5)].map((_, i) => [(.0015 + q() * .002) * (i + 1) * rough, q() * 6.28, amp / (i + 1.3)]);
    x.beginPath(); x.moveTo(0, Hh); for (let px = 0; px <= W; px += 6) { let yy = y; F.forEach(([f, p, a]) => yy += Math.sin(px * f + p) * a); x.lineTo(px, yy); } x.lineTo(W, Hh); x.closePath(); x.fillStyle = col; x.fill(); };
  const fog = (x, y, h, col) => { const g = x.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, y - h, W, 2 * h); };
  const stars = (x, n, seed, maxY, col = '255,248,235') => { const q = rng(seed); for (let i = 0; i < n; i++) { const r = Math.pow(q(), 3) * 1.8 + .3; x.fillStyle = `rgba(${col},${.25 + q() * .6})`; x.beginPath(); x.arc(q() * W, Math.pow(q(), 1.4) * maxY, r, 0, 7); x.fill(); } };
  const city = (x, seed, minH, maxH, col, lit, masts) => { const q = rng(seed); let px = -10;
    while (px < W + 10) { const w = 40 + q() * 110, h = minH + q() * (maxH - minH); x.fillStyle = col; x.fillRect(px, Hh - h, w, h);
      if (masts && q() > .7) { x.fillRect(px + w / 2 - 1.5, Hh - h - 60, 3, 60); x.fillStyle = 'rgba(255,120,90,.85)'; x.beginPath(); x.arc(px + w / 2, Hh - h - 62, 3, 0, 7); x.fill(); }
      if (lit) for (let wy = Hh - h + 16; wy < Hh - 20; wy += 20) for (let wx = px + 8; wx < px + w - 10; wx += 16) if (q() > .84) { x.fillStyle = `rgba(255,214,150,${.2 + q() * .5})`; x.fillRect(wx, wy, 6, 8); }
      px += w + 3 + q() * 6; } };
  const contours = (x, centers, col, step = 26, lw = 1.2) => { x.strokeStyle = col; x.lineWidth = lw;
    centers.forEach(([cx, cy, rmax, seed]) => { const q = rng(seed), p1 = q() * 6, p2 = q() * 6, p3 = q() * 6;
      for (let r = step; r < rmax; r += step) { x.beginPath(); for (let a = 0; a <= 6.30; a += .04) { const rr = r * (1 + .16 * Math.sin(3 * a + p1 + r * .004) + .08 * Math.sin(5 * a + p2) + .05 * Math.sin(2 * a + p3 + r * .01)); const px = cx + Math.cos(a) * rr * 1.35, py = cy + Math.sin(a) * rr; a ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.stroke(); } }); };
  const grainy = (x, a = .05) => { const im = x.getImageData(0, 0, W, Hh), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 255 * a; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0); };
  const vignette = (x, a = .55) => { const g = x.createRadialGradient(W / 2, Hh / 2, Hh * .35, W / 2, Hh / 2, Hh * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, Hh); };

  const scenes = {
    night(x) { sky(x, ['#070a16', '#131b33', '#2a3552', '#4a4f66']); stars(x, 520, 3, 760); glow(x, 1540, 210, 260, 'rgba(255,236,200,.35)'); x.fillStyle = '#f4ead6'; x.beginPath(); x.arc(1540, 210, 34, 0, 7); x.fill();
      x.strokeStyle = 'rgba(232,192,125,.35)'; x.lineWidth = 1.5; x.setLineDash([3, 9]); x.beginPath(); x.ellipse(960, 980, 1250, 760, -.08, Math.PI * 1.08, Math.PI * 1.92); x.stroke(); x.setLineDash([]);
      ridge(x, 820, 50, '#252d45', 11); fog(x, 840, 70, 'rgba(120,130,160,.18)'); ridge(x, 900, 28, '#171d30', 12, 1.6); city(x, 9, 40, 210, '#0b0e18', true, true); vignette(x, .5); },
    fog(x) { sky(x, ['#56625f', '#8f9b92', '#c4c8b8', '#d9d4c0']); glow(x, 1380, 300, 520, 'rgba(255,240,215,.55)');
      [[560, 70, '#8a968d', 21], [640, 60, '#76837b', 22], [720, 54, '#5f6b65', 23], [810, 46, '#47524d', 24], [900, 40, '#323a37', 25], [990, 30, '#222826', 26]].forEach(([y, a, c, s], i) => { ridge(x, y, a, c, s, 1.2); fog(x, y + 40, 60, `rgba(215,215,200,${.32 - i * .03})`); });
      vignette(x, .35); },
    embers(x) { sky(x, ['#120c16', '#2b1c2c', '#5a3a42', '#8c5a4e']); stars(x, 140, 8, 420, '255,225,205'); glow(x, 960, 1020, 900, 'rgba(240,150,100,.28)');
      ridge(x, 780, 30, '#2a1b26', 31); city(x, 21, 120, 330, '#1d121b', false, false); city(x, 27, 50, 220, '#120a10', true, false);
      const q = rng(4); const hs = [...Array(7)].map(() => [120 + q() * 1680, 820 + q() * 200]);
      x.strokeStyle = 'rgba(240,168,117,.28)'; x.lineWidth = 1.4; x.setLineDash([4, 8]); for (let i = 0; i < hs.length - 1; i++) { const [a, b] = [hs[i], hs[i + 1]]; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 220, b[0], b[1]); x.stroke(); } x.setLineDash([]);
      x.globalCompositeOperation = 'lighter'; hs.forEach(([hx, hy], i) => glow(x, hx, hy, 70 + (i % 3) * 40, 'rgba(255,140,80,.55)')); x.globalCompositeOperation = 'source-over'; vignette(x, .55); },
    topo(x) { sky(x, ['#f4ecdb', '#ece0c8', '#e2d2b2']);
      x.strokeStyle = 'rgba(120,90,50,.10)'; x.lineWidth = 1; for (let gx = 0; gx < W; gx += 120) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, Hh); x.stroke(); } for (let gy = 0; gy < Hh; gy += 120) { x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke(); }
      contours(x, [[420, 700, 520, 3], [1500, 360, 600, 7], [1100, 900, 380, 11], [200, 160, 300, 5]], 'rgba(140,90,45,.22)', 24, 1.3);
      const q = rng(9); for (let i = 0; i < 18; i++) { const px = q() * W, py = q() * Hh; x.strokeStyle = 'rgba(168,72,31,.45)'; x.lineWidth = 2; x.beginPath(); x.arc(px, py, 7, 0, 7); x.stroke(); x.fillStyle = 'rgba(168,72,31,.55)'; x.beginPath(); x.arc(px, py, 2.5, 0, 7); x.fill(); }
      const v = x.createRadialGradient(W / 2, Hh / 2, Hh * .3, W / 2, Hh / 2, Hh); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(90,60,25,.28)'); x.fillStyle = v; x.fillRect(0, 0, W, Hh); },
    storm(x) { sky(x, ['#101417', '#1f292d', '#37474b', '#5d6a66']); glow(x, 1650, 780, 520, 'rgba(240,210,154,.30)');
      const q = rng(13); for (let i = 0; i < 70; i++) glow(x, q() * W, 80 + q() * 420, 160 + q() * 220, `rgba(${10 + q() * 20},${14 + q() * 20},${18 + q() * 20},.55)`);
      x.strokeStyle = 'rgba(200,215,215,.12)'; x.lineWidth = 1.2; for (let i = 0; i < 420; i++) { const px = q() * W * 1.2 - 100, py = q() * 900; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 24, py + 70); x.stroke(); }
      ridge(x, 880, 34, '#263033', 41); fog(x, 900, 60, 'rgba(160,175,170,.16)'); ridge(x, 950, 22, '#151b1d', 42, 1.4); vignette(x, .5); },
    archive(x) { sky(x, ['#120d0b', '#24180f', '#3d2a1d', '#5a3f2a']); glow(x, 960, 540, 800, 'rgba(236,210,162,.12)');
      const q = rng(17), P = [...Array(160)].map(() => [q() * W, q() * Hh]);
      x.strokeStyle = 'rgba(236,210,162,.10)'; x.lineWidth = 1; P.forEach((a, i) => P.slice(i + 1).forEach(b => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 130) { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } }));
      P.forEach(([px, py]) => { x.fillStyle = `rgba(236,210,162,${.25 + q() * .5})`; x.beginPath(); x.arc(px, py, 1.5 + q() * 2, 0, 7); x.fill(); }); vignette(x, .6); },
    dawn(x) { sky(x, ['#251e33', '#54395a', '#a8606a', '#e8a070', '#f6cf98'], 0, 900); glow(x, 960, 760, 600, 'rgba(255,214,160,.55)'); x.fillStyle = 'rgba(255,236,200,.9)'; x.beginPath(); x.arc(960, 760, 60, 0, 7); x.fill();
      [[700, 120, '#8a5560', 51], [770, 90, '#6b4252', 52], [850, 70, '#4b3044', 53], [940, 48, '#2f1f30', 54], [1010, 30, '#1c1320', 55]].forEach(([y, a, c, s], i) => { ridge(x, y, a, c, s, .9); fog(x, y + 30, 50, `rgba(250,190,150,${.18 - i * .02})`); }); vignette(x, .4); },
    overview(x) { sky(x, ['#0d1014', '#161b21', '#20262d']); stars(x, 160, 21, 1080, '220,228,240');
      contours(x, [[300, 900, 560, 2], [1650, 240, 640, 6], [1000, 600, 420, 9]], 'rgba(220,210,190,.05)', 30, 1.1); vignette(x, .6); },
    aurora(x) { sky(x, ['#02060c', '#06121c', '#0c2230', '#173240']); stars(x, 600, 33, 800);
      x.globalCompositeOperation = 'lighter';
      [[300, '120,255,200', 250, 1], [380, '90,200,255', 200, 2], [260, '190,130,255', 160, 3]].forEach(([base, col, hgt, s]) => { const q = rng(s); const p1 = q() * 6, p2 = q() * 6;
        for (let px = -20; px < W + 20; px += 3) { const y = base + Math.sin(px * .0024 + p1) * 90 + Math.sin(px * .006 + p2) * 30, h = hgt * (.55 + .45 * Math.sin(px * .004 + p2));
          const g = x.createLinearGradient(0, y - h, 0, y + 30); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.75, `rgba(${col},.07)`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px, y - h, 3, h + 30); } });
      x.globalCompositeOperation = 'source-over';
      ridge(x, 860, 70, '#081118', 61); ridge(x, 930, 40, '#050b10', 62, 1.4); vignette(x, .5); },
  };
  const cache = {};
  return name => { if (cache[name]) return cache[name]; const [c, x] = make(); (scenes[name] || scenes.overview)(x); grainy(x, .035); return (cache[name] = c.toDataURL('image/jpeg', .9)); };
})();
