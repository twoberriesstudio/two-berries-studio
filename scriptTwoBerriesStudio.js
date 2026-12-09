/* Two Berries Studio – interazioni
   1 Navbar e footer · 2 Vetro · 3 Titolo e testi · 4 Luce e materiali 3D · 5 Bacche (home) · 6 Felpa (prodotti) */
(function () {
'use strict';
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var page = document.body.dataset.page;
var IG = 'https://www.instagram.com/two_berries_studio/', TT = 'https://www.tiktok.com/@two_berries_studio?_r=1&_t=ZN-9BIfDu1Xidi', YT = 'https://www.youtube.com/@twoberriesstudio';
var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

/* ---------- 1. Navbar e footer ---------- */
var nav = [['home', 'index.html', 'Home'], ['about', 'about.html', 'About'], ['prodotti', 'prodotti.html', 'Prodotti']];
function cur(k) { return page === k ? ' aria-current="page"' : ''; }
var header = document.createElement('header');
header.className = 'site-header glass';
header.innerHTML = '<div class="header-inner"><a class="brand" href="index.html" aria-label="Two Berries Studio, home">' +
 '<img src="logo-bacche.png" alt="" width="42" height="39"><span class="brand-name">Two Berries Studio</span></a>' +
 '<button class="nav-toggle" aria-expanded="false" aria-controls="menu" aria-label="Apri il menu"><span></span><span></span><span></span></button>' +
 '<nav class="navbar" id="menu" aria-label="Navigazione principale">' +
 nav.map(function (n) { return '<a href="' + n[1] + '"' + cur(n[0]) + '>' + n[2] + '</a>'; }).join('') +
 '<div class="has-sub"><a href="socialMedia.html"' + cur('social') + '>Social Media</a>' +
 '<button class="sub-toggle" type="button" aria-expanded="false" aria-label="Mostra i social">▾</button>' +
 '<ul class="submenu glass"><li><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a></li>' +
 '<li><a href="' + TT + '" target="_blank" rel="noopener">TikTok</a></li>' +
 '<li><a href="' + YT + '" target="_blank" rel="noopener">YouTube</a></li></ul></div></nav></div>';
document.body.insertBefore(header, document.body.firstChild);
var footer = document.createElement('footer');
footer.className = 'footer';
footer.innerHTML = '<div class="container"><div class="footer-top"><a class="marchio" href="index.html"><img src="logo-bacche.png" alt="">Two Berries Studio</a>' +
 '<nav aria-label="Link del footer"><a href="privacy.html">Privacy</a><a href="contatti.html">Contatti</a><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a>' +
 '<a href="' + TT + '" target="_blank" rel="noopener">TikTok</a>' +
 '<a href="' + YT + '" target="_blank" rel="noopener">YouTube</a></nav></div>' +
 '<div class="footer-row"><p>&copy; ' + new Date().getFullYear() + ' Two Berries Studio</p><p>Gianluca \\ Vanessa</p></div></div>';
document.body.appendChild(footer);
var toggle = header.querySelector('.nav-toggle'), menu = header.querySelector('#menu'),
    sub = header.querySelector('.has-sub'), subBtn = header.querySelector('.sub-toggle');
function setMenu(o) { toggle.setAttribute('aria-expanded', o); menu.classList.toggle('open', o); }
function setSub(o) { sub.classList.toggle('open', o); subBtn.setAttribute('aria-expanded', o); }
toggle.onclick = function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); };
subBtn.onclick = function () { setSub(!sub.classList.contains('open')); };
menu.addEventListener('click', function (e) { if (e.target.closest('a')) { setMenu(false); setSub(false); } });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); setSub(false); } });

/* ---------- 2. Riflesso del vetro ---------- */
document.addEventListener('pointermove', function (e) {
  var g = e.target.closest && e.target.closest('.glass'); if (!g) return;
  var r = g.getBoundingClientRect();
  g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px');
}, { passive: true });

/* ---------- 3. Titolo reattivo e testo che si accende allo scroll ---------- */
var mouse = { x: -999, y: -999, nx: 0, ny: 0 };
addEventListener('pointermove', function (e) {
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = e.clientX / innerWidth * 2 - 1; mouse.ny = e.clientY / innerHeight * 2 - 1;
}, { passive: true });
var letters = [], idx = 0;
document.querySelectorAll('[data-split]').forEach(function (w) {
  var t = w.textContent; w.setAttribute('aria-hidden', 'true'); w.textContent = '';
  t.split('').forEach(function (ch) {
    var l = document.createElement('span'); l.className = 'l'; l.style.setProperty('--i', idx++);
    var i = document.createElement('i'); i.textContent = ch === ' ' ? '\u00a0' : ch; l.appendChild(i); w.appendChild(l);
    letters.push({ el: i, x: 0, y: 0 });
  });
});
function moveLetters(t) {
  for (var k = 0; k < letters.length; k++) {
    var L = letters[k], b = L.el.parentNode.getBoundingClientRect();
    var dx = b.left + b.width / 2 - mouse.x, dy = b.top + b.height / 2 - mouse.y, d = Math.hypot(dx, dy) || 1;
    var f = Math.max(0, 1 - d / 240), tx = dx / d * f * 26, ty = dy / d * f * 26 + Math.sin(t / 900 + k * .5) * 3;
    L.x += (tx - L.x) * .1; L.y += (ty - L.y) * .1;
    L.el.style.transform = 'translate(' + L.x.toFixed(1) + 'px,' + L.y.toFixed(1) + 'px)';
  }
}
var scrubs = [];
document.querySelectorAll('.scrub').forEach(function (el) {
  var words = el.textContent.trim().split(/\s+/); el.textContent = '';
  var spans = words.map(function (w) { var s = document.createElement('span'); s.className = 'wd'; s.textContent = w + ' '; el.appendChild(s); return s; });
  scrubs.push({ el: el, spans: spans });
});
function scrub() {
  scrubs.forEach(function (s) {
    var r = s.el.getBoundingClientRect(), p = clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .3), 0, 1);
    s.spans.forEach(function (sp, i) { sp.classList.toggle('on', i < p * (s.spans.length + 1)); });
  });
}
if (scrubs.length) { addEventListener('scroll', scrub, { passive: true }); scrub(); }

/* Titolo: il più grande possibile senza uscire dallo schermo */
var tit = document.querySelector('.titolo');
function fitTitle() {
  if (!tit) return;
  var fs = Math.min(innerWidth * .2, innerHeight * .34), r1 = tit.querySelector('.r1 [data-split]');
  tit.style.setProperty('--fs', fs + 'px');
  for (var i = 0; i < 25 && r1.getBoundingClientRect().width > innerWidth * .92; i++) { fs *= .95; tit.style.setProperty('--fs', fs + 'px'); }
}
if (tit) { fitTitle(); addEventListener('resize', fitTitle); if (document.fonts) document.fonts.ready.then(fitTitle); }

/* ---------- 4. Luce e materiali 3D ---------- */
function setup(canvas, fov, z) {
  var R = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.outputEncoding = THREE.sRGBEncoding;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  var S = new THREE.Scene(), C = new THREE.PerspectiveCamera(fov, 1, .1, 60); C.position.set(0, 0, z);
  function fit() { var p = canvas.parentNode, w = p.clientWidth, h = p.clientHeight; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); }
  fit(); addEventListener('resize', fit);
  S.environment = studioEnv(R);
  return { R: R, S: S, C: C, fit: fit };
}
/* "Studio fotografico" virtuale: pannelli luminosi che si riflettono su bacche e tessuto */
function studioEnv(R) {
  var es = new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b0b1c, side: THREE.BackSide })));
  function panel(w, h, x, y, z, c, k) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m);
  }
  panel(9, 5, -7, 8, 7, 0xffffff, 7); panel(3, 12, 11, 0, 3, 0xaab4ff, 5);
  panel(12, 2.5, 0, -9, 5, 0xff9aa8, 3); panel(8, 8, 0, 5, -12, 0xffffff, 4); panel(3, 10, -12, 0, -3, 0xc7a6ff, 3);
  var pm = new THREE.PMREMGenerator(R), tex = pm.fromScene(es, .02).texture; pm.dispose(); return tex;
}
function grain(w, h, n, rmin, rmax, light, a) {
  var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d');
  return { c: c, g: g, scatter: function (col, count) {
    for (var i = 0; i < count; i++) { g.fillStyle = col; g.globalAlpha = Math.random() * a; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, rmin + Math.random() * (rmax - rmin), 0, 7); g.fill(); }
    g.globalAlpha = 1; return this; } };
}

/* ---------- 5. Bacche in vetro liquido (home) ---------- */
function rimMat(hex, k) {   // bordo luminoso tipo vetro (Fresnel)
  return new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(hex) }, k: { value: k } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform vec3 c;uniform float k;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);gl_FragColor=vec4(c*f*k,f);}' });
}
function glassShell(group, tint, rim) {   // guscio trasparente intorno alla bacca: tinta + riflessi dello studio + bordo
  var sg = new THREE.SphereGeometry(1, 96, 64);
  var body = new THREE.Mesh(sg, new THREE.MeshPhysicalMaterial({ color: tint, transparent: true, opacity: .26, roughness: .08, clearcoat: 1, depthWrite: false })); body.renderOrder = 2;
  var spec = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x6a708c, metalness: 1, roughness: .03, envMapIntensity: 1.0, transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false })); spec.renderOrder = 3;
  var edge = new THREE.Mesh(sg, rimMat(rim, .55)); edge.scale.setScalar(1.02); edge.renderOrder = 4;
  group.add(body, spec, edge);
}
var canvas = document.getElementById('hero3d');
if (canvas && window.THREE) {
  var T = setup(canvas, 30, 10), S = T.S;
  S.add(new THREE.AmbientLight(0xffffff, .3));
  var key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(-4, 6, 6); S.add(key);
  var rimL = new THREE.DirectionalLight(0x8fa0ff, 1.2); rimL.position.set(6, 1, -4); S.add(rimL);

  // Le due bacche del logo: sfere lisce sovrapposte (blu dietro, rossa davanti), semitrasparenti, dentro un guscio di vetro
  function berry(color, emis, opacity, order) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshPhysicalMaterial({ color: color, emissive: emis, roughness: .34, clearcoat: 1, clearcoatRoughness: .1,
      envMapIntensity: .6, transparent: true, opacity: opacity }));
    m.renderOrder = order; return m;
  }
  function gloss(group, col) {   // il riflesso ad arco in alto a sinistra, come nel logo
    var th = .95, rr = Math.sin(th) * .985, zz = Math.cos(th) * .985, a0 = 1.9, len = 1.2;
    var mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .3, depthWrite: false });
    var arc = new THREE.Mesh(new THREE.TorusGeometry(rr, .05, 12, 48, len), mat); arc.position.z = zz; arc.rotation.z = a0; arc.renderOrder = 6; group.add(arc);
    [a0, a0 + len].forEach(function (an) {
      var cap = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), mat); cap.position.set(Math.cos(an) * rr, Math.sin(an) * rr, zz); cap.renderOrder = 6; group.add(cap);
    });
  }
  var bluIn = new THREE.Group(); bluIn.add(berry(0x1c2690, 0x04061f, .82, 0)); bluIn.scale.setScalar(.93);
  var blu = new THREE.Group(); blu.add(bluIn); glassShell(blu, 0x1f2a9a, 0x3948b8); gloss(blu, 0xdfe5ff);

  var rosIn = new THREE.Group(); rosIn.add(berry(0x7e1226, 0x110208, .74, 1)); rosIn.scale.setScalar(.93);
  var rosso = new THREE.Group(); rosso.add(rosIn); glassShell(rosso, 0x98172d, 0xb83048); gloss(rosso, 0xffd9df);
  blu.scale.setScalar(1); rosso.scale.setScalar(.96);

  // Gambo e due foglie sopra l'incontro delle bacche, come nel logo
  var crown = new THREE.Group();
  var stemCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -.02, 0), new THREE.Vector3(-.05, .26, 0), new THREE.Vector3(-.2, .6, 0)]);
  var mStem = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: .55 });
  crown.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 20, .045, 10), mStem));
  var stemTip = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), mStem); stemTip.position.set(-.2, .6, 0); crown.add(stemTip);
  var shape = new THREE.Shape(); shape.moveTo(0, 0); shape.bezierCurveTo(.15, .38, .7, .42, 1, 0); shape.bezierCurveTo(.7, -.34, .15, -.3, 0, 0);
  var lg = new THREE.ExtrudeGeometry(shape, { depth: .02, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, curveSegments: 20 });
  var lp = lg.attributes.position; for (var q = 0; q < lp.count; q++) { var lx = lp.getX(q); lp.setZ(q, lp.getZ(q) + .2 * lx * lx); } lg.computeVertexNormals();
  var mFoglia = new THREE.MeshPhysicalMaterial({ color: 0x2f7a35, emissive: 0x05180a, roughness: .4, clearcoat: .5, clearcoatRoughness: .25, envMapIntensity: .6, transparent: true, opacity: .78, side: THREE.DoubleSide });
  var mNerv = new THREE.MeshStandardMaterial({ color: 0x1f5a27, roughness: .5, transparent: true, opacity: .8 });
  var nerv = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.04, .015, .03), new THREE.Vector3(.4, .07, .06), new THREE.Vector3(.85, .02, .17)]), 20, .012, 6);
  var leaves = [1, -1].map(function (d) {
    var f = new THREE.Mesh(lg, mFoglia); f.scale.set(d * 1.5, .98, .9); f.position.set(0, .02, 0); f.rotation.set(-.3, d * -.2, d * .2);
    f.add(new THREE.Mesh(nerv, mNerv)); crown.add(f); return f;
  });
  crown.position.set(0, .98, .1);
  var G = new THREE.Group(); blu.position.set(-.56, .04, -.2); rosso.position.set(.56, -.06, .3); G.add(blu, rosso, crown); S.add(G);


  var wrap = document.querySelector('.hero-wrap'), on = true, running = false, prog = 0, ps = 0, rx = 0, ry = 0, t0 = performance.now();
  function readScroll() { prog = clamp(scrollY / (wrap.offsetHeight - innerHeight), 0, 1); wrap.style.setProperty('--p', prog.toFixed(3)); }
  addEventListener('scroll', readScroll, { passive: true }); readScroll();
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && !running) loop(performance.now()); }).observe(wrap);
  function ease(x) { return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x) * Math.cos(x * 12); }
  function loop(now) {
    if (!on) { running = false; return; }
    running = true;
    var t = (now - t0) / 1000, kk = reduced ? 1 : ease(Math.min(t / 2, 1)), narrow = innerWidth < 700 ? .485 : .635;
    ps += (prog - ps) * .14;
    var s = ps * ps * (3 - 2 * ps);
    ry += (mouse.nx * .5 - ry) * .05; rx += (mouse.ny * .25 - rx) * .05;
    G.rotation.set(rx, ry + s * 2.2, Math.sin(t * .5) * .05);
    G.position.set(0, Math.sin(t * 1.1) * .1, s * 3);
    G.scale.setScalar(kk * narrow * (1 + s * .8));
    blu.position.x = -.56 - s * 3.6; rosso.position.x = .56 + s * 3.6;
    blu.position.y = .04 + Math.sin(t * 1.1 + 1.4) * .03; rosso.position.y = -.06 + Math.sin(t * 1.1) * .03;
    blu.scale.setScalar(1 + Math.sin(t * 1.3) * .01); rosso.scale.setScalar(.96 + Math.sin(t * 1.3 + 1) * .01);
    crown.position.y = .98 + s * .4; crown.scale.setScalar(clamp(1 - s * 2.4, .0001, 1)); crown.rotation.z = Math.sin(t * .9) * .03;
    leaves[0].rotation.z = .2 + Math.sin(t * 1.4) * .035; leaves[1].rotation.z = -.2 - Math.sin(t * 1.4 + .6) * .035;
    bluIn.rotation.set(t * .25, t * .35, 0); rosIn.rotation.set(-t * .2, -t * .3, 0);
    canvas.style.opacity = 1 - clamp((ps - .8) * 5, 0, 1);
    T.R.render(S, T.C); moveLetters(now);
    if (!reduced) requestAnimationFrame(loop); else running = false;
  }
  loop(performance.now());
}

/* ---------- Riquadri About: inclinazione e parallasse degli oggetti ---------- */
document.querySelectorAll('.cartello, .gioco').forEach(function (c) {
  c.addEventListener('pointermove', function (e) {
    var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--px', x.toFixed(3)); c.style.setProperty('--py', y.toFixed(3));
    c.style.setProperty('--rx', (x * 7).toFixed(2)); c.style.setProperty('--ry', (-y * 7).toFixed(2));
  });
  c.addEventListener('pointerleave', function () { ['--px', '--py', '--rx', '--ry'].forEach(function (k) { c.style.removeProperty(k); }); });
});

/* ---------- Carosello dei giochi ---------- */
var trk = document.getElementById('carTrack');
if (trk) {
  var sl = [].slice.call(trk.children), dots = document.getElementById('cDots'), dragged = false;
  sl.forEach(function (el, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Vai al riquadro ' + (i + 1));
    b.onclick = function () { go(i); }; dots.appendChild(b);
  });
  function go(i) { trk.scrollTo({ left: sl[clamp(i, 0, sl.length - 1)].offsetLeft - trk.offsetLeft - (trk.clientWidth - sl[clamp(i, 0, sl.length - 1)].offsetWidth) / 2, behavior: 'smooth' }); }
  function cur2() { var c = trk.scrollLeft + trk.clientWidth / 2, best = 0, bd = 1e9; sl.forEach(function (el, i) { var d = Math.abs(el.offsetLeft - trk.offsetLeft + el.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } }); return best; }
  function mark() { var c = cur2(); sl.forEach(function (el, i) { el.classList.toggle('act', i === c); }); [].forEach.call(dots.children, function (d, i) { d.classList.toggle('act', i === c); }); }
  trk.addEventListener('scroll', mark, { passive: true }); mark();
  document.getElementById('cPrev').onclick = function () { go(cur2() - 1); };
  document.getElementById('cNext').onclick = function () { go(cur2() + 1); };
  trk.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(cur2() + 1); if (e.key === 'ArrowLeft') go(cur2() - 1); });
  var sx = 0, sl0 = 0, down = false;   // trascinamento col mouse (col dito è già nativo)
  trk.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; dragged = false; sx = e.clientX; sl0 = trk.scrollLeft; });
  addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 5) { dragged = true; trk.classList.add('drag'); trk.style.scrollSnapType = 'none'; trk.scrollLeft = sl0 - dx; } });
  addEventListener('pointerup', function () { if (!down) return; down = false; trk.classList.remove('drag'); trk.style.scrollSnapType = ''; if (dragged) go(cur2()); });
  trk.addEventListener('click', function (e) { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
}

/* ---------- 6. Felpa 3D (modello vero, con ricami e lacci) ---------- */
var box = document.getElementById('felpa3d');
function felpaFallback() {   // se il 3D non parte, mostra il disegno piatto con gli stessi pulsanti
  var im = document.createElement('img'); im.className = 'fb'; im.alt = 'Disegno della felpa nera'; im.src = (window.FELPA || {}).fronte || 'felpa-fronte.png'; box.appendChild(im);
  document.querySelectorAll('[data-vista]').forEach(function (b) { b.addEventListener('click', function () {
    im.src = (window.FELPA || {})[b.dataset.vista] || im.src; document.querySelectorAll('[data-vista]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }); });
}
if (box && !window.THREE) felpaFallback();
if (box && window.THREE) {
  var cv = document.createElement('canvas'); box.insertBefore(cv, box.firstChild);
  var H = setup(cv, 30, 12);
  H.S.add(new THREE.AmbientLight(0xffffff, .7));
  [[2, 4, 7, 1.5, 0xffffff], [-2, 3, -7, 1.5, 0xffffff], [-7, 0, 3, .8, 0x9aa8ff], [7, -1, 3, .7, 0xff9aa8]].forEach(function (l) {
    var d = new THREE.DirectionalLight(l[4], l[3]); d.position.set(l[0], l[1], l[2]); H.S.add(d);
  });
  var hood = new THREE.Group(); H.S.add(hood);
  var FM = window.FELPA3D;
  function toFallback(err) { if (err) console.error(err); if (cv.parentNode) cv.parentNode.removeChild(cv); felpaFallback(); }
  function img(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.onerror = function () { toFallback(new Error('immagine non caricata')); }; i.src = src; }

  /* Modello vero della felpa: posizioni, UV e triangoli sono salvati a piani di byte con differenze successive e compressi (zlib) */
  function decodeFelpa(u8, M) {
    var n = M.n, t = M.t, o = 0, k, i, cur;
    function plane(cnt) { var p = [u8.subarray(o, o + cnt), u8.subarray(o + cnt, o + 2 * cnt)]; o += 2 * cnt; return p; }
    var pp = plane(3 * n), pu = plane(2 * n), pi = plane(3 * t);
    var pos = new Float32Array(3 * n), uv = new Float32Array(2 * n), idx = new Uint16Array(3 * t);
    for (k = 0; k < 3; k++) { cur = 0; for (i = 0; i < n; i++) { cur = (cur + (pp[0][k * n + i] | pp[1][k * n + i] << 8)) & 65535; pos[3 * i + k] = M.c[k] + ((cur << 16) >> 16) / 32767 * M.h[k]; } }
    for (k = 0; k < 2; k++) { cur = 0; for (i = 0; i < n; i++) { cur = (cur + (pu[0][k * n + i] | pu[1][k * n + i] << 8)) & 65535; uv[2 * i + k] = cur / 65535 * M.uvs[k]; } }
    cur = 0; for (i = 0; i < 3 * t; i++) { cur = (cur + (pi[0][i] | pi[1][i] << 8)) & 65535; idx[i] = cur; }
    return { pos: pos, uv: uv, idx: idx };
  }
  /*END decodeFelpa*/

  if (!FM || !window.DecompressionStream) toFallback(new Error('modello 3D non disponibile'));
  else {
    var bin = atob(FM.m), raw = new Uint8Array(bin.length);
    for (var bi0 = 0; bi0 < bin.length; bi0++) raw[bi0] = bin.charCodeAt(bi0);
    new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer().then(function (ab) {
      img(FM.df, function (fi) { img(FM.db, function (bi) {
        try { build(decodeFelpa(new Uint8Array(ab), FM), fi, bi); } catch (err) { toFallback(err); }
      }); });
    }).catch(toFallback);
  }

  function build(D, fi, bi) {
    var n = FM.n, t = FM.t, pos = D.pos, idx = D.idx;
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(D.uv, 2));
    geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();

    // Tessuto nero con una leggera grana (rilievo), ripetuta sulle UV del modello
    var bc = document.createElement('canvas'); bc.width = bc.height = 128;
    var bg = bc.getContext('2d'), id = bg.createImageData(128, 128);
    for (var p = 0; p < id.data.length; p += 4) { var q = p / 4, xx = q % 128, yy = (q / 128) | 0;
      var v = 128 + Math.sin(xx * Math.PI / 8) * Math.sin(yy * Math.PI / 8) * 40 + (Math.random() - .5) * 50; id.data[p] = id.data[p + 1] = id.data[p + 2] = v; id.data[p + 3] = 255; }
    bg.putImageData(id, 0, 0);
    var bump = new THREE.CanvasTexture(bc); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(40, 40);
    var fabric = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x18181c, roughness: .9, metalness: 0, bumpMap: bump, bumpScale: .7, envMapIntensity: .6, side: THREE.DoubleSide }));

    // Ricami bianchi: proiettati dal davanti e dal dietro, solo sui triangoli rivolti verso chi guarda
    var DC = FM.dec, nr = geo.attributes.normal.array;
    function tex(i) { var tx = new THREE.Texture(i); tx.encoding = THREE.sRGBEncoding; tx.anisotropy = 8; tx.needsUpdate = true; return tx; }
    function decal(sgn, tx) {
      var du = new Float32Array(2 * n), sel = [], j;
      for (j = 0; j < n; j++) { du[2 * j] = (pos[3 * j] * sgn - DC[0]) / (DC[1] - DC[0]); du[2 * j + 1] = (pos[3 * j + 1] - DC[2]) / (DC[3] - DC[2]); }
      for (j = 0; j < t; j++) { var a = idx[3 * j], b = idx[3 * j + 1], c = idx[3 * j + 2];
        if ((nr[3 * a + 2] + nr[3 * b + 2] + nr[3 * c + 2]) * sgn > .45) sel.push(a, b, c); }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', geo.attributes.position); g.setAttribute('normal', geo.attributes.normal); g.setAttribute('uv', new THREE.BufferAttribute(du, 2)); g.setIndex(sel);
      var m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        color: 0xf2f2f5, roughness: .72, metalness: 0, envMapIntensity: .5, side: THREE.DoubleSide }));
      m.renderOrder = 2; return m;
    }
    var model = new THREE.Group(); model.add(fabric, decal(1, tex(fi)), decal(-1, tex(bi)));

    // Lacci bianchi con il puntale, appoggiati sul petto
    var cordMat = new THREE.MeshStandardMaterial({ color: 0xf1f1f4, roughness: .62, envMapIntensity: .5 });
    var tipMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd6, roughness: .35, metalness: .5, envMapIntensity: .8 });
    FM.laces.forEach(function (pts) {
      var vs = pts.map(function (pt) { return new THREE.Vector3(pt[0], pt[1], pt[2]); }), e = vs[vs.length - 1];
      model.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(vs), 30, .0075, 8, false), cordMat));
      var tip = new THREE.Mesh(new THREE.CylinderGeometry(.0095, .0095, .05, 10), tipMat); tip.position.set(e.x, e.y - .02, e.z); model.add(tip);
    });

    // Centrato sull'asse di rotazione e portato alla stessa altezza della vecchia felpa
    model.position.set(-FM.c[0], -FM.c[1], -FM.c[2]);
    var wrap = new THREE.Group(); wrap.add(model); wrap.scale.setScalar(4.25 / (2 * FM.h[1]));
    hood.add(wrap);
  }
  var dragging = false, lastX = 0, vel = 0, ang = -.4, hold = 0, vis = false;
  box.addEventListener('pointerdown', function (e) { dragging = true; hold = null; lastX = e.clientX; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', function (e) { if (dragging) { vel = (e.clientX - lastX) * .012; ang += vel; lastX = e.clientX; } });
  ['pointerup', 'pointercancel'].forEach(function (nm) { box.addEventListener(nm, function () { dragging = false; }); });
  document.querySelectorAll('[data-vista]').forEach(function (b) {
    b.addEventListener('click', function () {
      hold = b.dataset.vista === 'retro' ? Math.PI : 0;
      document.querySelectorAll('[data-vista]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    });
  });
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) { H.fit(); if (!ticking) tick(); } }).observe(box);
  var ticking = false;
  function tick() {
    if (!vis) { ticking = false; return; }
    ticking = true;
    var now = performance.now();
    if (!dragging) {
      var face = hold === null ? Math.round(ang / Math.PI) * Math.PI : hold + Math.round((ang - hold) / (2 * Math.PI)) * 2 * Math.PI;
      ang += (face + (reduced ? 0 : Math.sin(now / 1400) * .22) - ang) * .06 + vel; vel *= .9;
    }
    hood.rotation.y = ang; hood.position.y = reduced ? 0 : Math.sin(now / 1100) * .05;
    H.R.render(H.S, H.C); requestAnimationFrame(tick);
  }
}

/* ---------- Puntini bianchi sullo sfondo (About, Prodotti, Social) ---------- */
if (document.body.hasAttribute('data-polvere')) {
  var pv = document.createElement('canvas'); pv.id = 'polvere'; pv.setAttribute('aria-hidden', 'true'); document.body.insertBefore(pv, document.body.firstChild);
  if (page === 'home') {   /* nella home le particelle restano solo nell'hero: spariscono quando scorri più in basso */
    var hw = document.querySelector('.hero-wrap');
    var fadeDust = function () { var o = 1 - (scrollY - (hw.offsetHeight - innerHeight)) / (innerHeight * .6); pv.style.opacity = clamp(o, 0, 1); };
    addEventListener('scroll', fadeDust, { passive: true }); addEventListener('resize', fadeDust); fadeDust();
  }
  var pc = pv.getContext('2d'), dots = [], dpr = Math.min(devicePixelRatio || 1, 2), pw = 0, ph = 0;
  function rs() { pw = innerWidth; ph = innerHeight; pv.width = pw * dpr; pv.height = ph * dpr; pc.setTransform(dpr, 0, 0, dpr, 0, 0); }
  rs(); addEventListener('resize', rs);
  for (var di = 0; di < 130; di++) dots.push({ x: Math.random(), y: Math.random(), z: .25 + Math.random() * .75, s: .5 + Math.random() * 1.4, p: Math.random() * 6.28, v: .004 + Math.random() * .01 });
  (function pf(now) {
    pc.clearRect(0, 0, pw, ph); var t = now / 1000, sy = scrollY;
    dots.forEach(function (d) {
      d.y -= d.v * .016 * (reduced ? 0 : 1); if (d.y < -.02) { d.y = 1.02; d.x = Math.random(); }
      var px = d.x * pw + Math.sin(t * .4 + d.p) * 14 * d.z - mouse.nx * 26 * d.z, py = ((d.y * ph - sy * .12 * d.z) % ph + ph) % ph - mouse.ny * 16 * d.z;
      pc.globalAlpha = (.22 + .5 * d.z) * (.65 + .35 * Math.sin(t * 1.2 + d.p)); pc.fillStyle = '#fff'; pc.beginPath(); pc.arc(px, py, d.s * d.z * 1.5, 0, 6.2832); pc.fill();
    });
    pc.globalAlpha = 1; requestAnimationFrame(pf);
  })(performance.now());
}
})();
