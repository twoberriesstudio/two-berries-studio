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
 '<img src="logo.svg" alt="" width="42" height="40"><span class="brand-name">Two Berries<small>Studio</small></span></a>' +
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
footer.innerHTML = '<div class="container"><div class="footer-top"><a class="marchio" href="index.html"><img src="logo.svg" alt=""><span>Two Berries<small>Studio</small></span></a>' +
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
  tit.style.setProperty('--w1', Math.round(r1.getBoundingClientRect().width) + 'px');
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

/* ---------- 5. Marchio 3D (home): il logo vero, estruso e lucido, con il gradiente del marchio ---------- */
var LOGO = [{"n":"crown","cx":520.8,"cy":307.0,"o":[527.3,376.7,523.0,376.6,517.3,374.5,513.0,370.3,510.7,365.0,510.0,364.4,499.7,367.6,497.3,368.0,493.0,369.6,484.0,371.6,480.7,371.9,478.7,372.7,458.0,374.7,436.3,374.7,424.7,373.7,415.0,371.9,412.3,371.8,398.3,368.2,394.7,367.7,387.3,365.2,385.0,364.8,368.0,358.0,365.3,357.4,357.7,354.0,351.3,350.2,349.3,349.8,346.9,347.3,342.3,345.6,336.8,341.7,334.3,340.6,330.0,336.2,328.3,335.8,323.8,332.7,311.3,321.6,308.5,318.0,306.4,316.7,304.7,313.8,301.7,311.7,299.6,308.7,297.6,307.3,295.9,304.3,293.4,301.7,292.5,299.7,286.8,293.0,285.2,289.0,285.7,279.4,288.5,274.0,290.7,271.9,294.0,269.6,298.0,268.1,301.7,265.8,303.7,265.3,321.7,257.4,331.7,255.3,336.7,253.6,340.0,253.4,347.3,251.5,351.7,251.4,364.7,249.6,382.3,249.4,393.3,250.6,407.0,252.5,427.7,257.7,434.0,259.9,450.0,266.6,462.0,273.0,475.7,281.9,490.0,292.9,495.4,297.7,500.7,303.2,502.0,303.9,502.5,303.0,501.6,300.0,497.5,289.0,493.5,280.0,490.9,275.3,489.7,272.2,483.4,261.3,474.8,249.3,471.8,242.0,471.8,237.7,472.9,234.0,474.0,231.9,477.3,228.3,480.7,225.7,484.7,224.7,489.7,224.7,495.2,226.7,498.5,229.7,509.5,245.0,517.6,259.0,524.7,273.7,527.7,282.0,534.7,304.0,537.0,316.7,537.7,318.1,538.3,318.3,549.0,304.1,559.3,292.4,573.1,280.0,583.7,271.8,598.0,262.9,614.3,254.9,621.7,252.5,625.3,250.8,642.3,245.8,645.0,245.6,647.3,244.7,650.0,244.6,652.3,243.7,655.3,243.6,657.3,242.8,663.3,242.6,670.7,241.7,697.0,241.7,707.7,242.8,715.3,244.5,719.3,244.9,729.3,247.5,732.0,247.8,739.0,249.8,743.0,251.5,745.0,251.8,755.0,255.9,759.7,261.0,760.9,263.7,761.6,268.0,760.9,273.0,759.8,275.3,754.2,284.0,751.8,288.3,741.7,302.6,730.8,315.3,714.7,330.5,703.7,339.2,687.7,349.5,676.7,355.4,664.3,360.9,663.3,361.6,646.3,367.6,643.7,367.8,628.3,371.6,610.7,373.7,599.0,374.0,579.0,372.7,563.0,369.6,549.3,365.6,541.7,362.5,541.0,363.1,539.5,367.7,536.2,372.7,531.7,375.5,527.3,376.7],"h":[[607.3,343.7,625.7,341.7,637.7,338.5,647.0,335.5,655.0,332.4,663.3,328.6,670.7,324.5,679.4,319.3,687.4,313.7,697.8,305.3,708.3,294.9,717.7,284.5,722.3,278.0,722.5,277.0,721.0,275.8,718.0,275.6,716.0,274.8,713.3,274.5,706.3,272.7,701.0,272.5,695.0,271.7,672.3,271.7,666.0,272.6,662.0,272.7,659.3,273.6,656.3,273.7,650.7,274.8,636.3,278.9,621.7,284.7,608.3,291.9,592.9,303.0,585.0,310.0,576.3,319.0,568.9,328.0,562.6,336.7,563.0,337.6,568.3,339.5,582.7,342.6,593.0,343.6,607.3,343.7],[464.2,343.3,472.7,342.4,474.6,341.7,487.0,339.2,489.4,338.3,489.9,337.7,486.6,333.3,478.4,324.0,465.7,313.1,459.0,308.0,453.3,303.9,439.3,295.9,425.3,290.0,404.9,284.0,394.5,282.0,382.7,281.1,367.0,281.1,356.0,282.2,341.0,285.9,338.0,286.2,334.7,287.8,331.0,288.1,327.3,290.6,328.0,292.4,333.5,298.0,335.3,299.1,342.0,305.1,349.7,310.3,352.2,313.0,354.0,313.5,355.6,315.3,359.7,317.4,361.3,319.0,367.3,322.3,368.3,323.4,370.0,323.7,376.3,327.2,390.9,333.3,400.7,336.6,409.0,338.5,415.0,340.4,420.0,341.4,423.0,341.5,432.7,343.4,462.3,343.6,464.2,343.3]]},{"n":"left","cx":406.4,"cy":640.1,"o":[428.3,866.0,408.7,866.0,399.0,865.0,394.0,865.0,390.3,864.1,384.0,864.0,381.0,863.1,378.0,863.0,375.3,862.1,372.7,862.0,366.0,860.2,362.7,859.9,361.0,859.1,358.7,858.9,357.3,858.1,355.0,857.9,350.3,856.1,348.3,856.0,343.7,854.1,341.7,853.9,338.3,852.2,336.3,851.8,321.7,845.8,319.0,844.2,307.3,838.9,295.0,831.9,288.0,827.7,281.0,822.4,274.0,817.7,259.0,805.8,254.7,801.2,243.7,791.3,231.8,777.7,224.0,767.7,210.6,747.3,199.7,727.3,199.4,725.7,197.8,722.7,197.5,721.0,193.8,713.3,191.7,707.7,191.4,705.7,188.8,699.0,187.5,694.3,185.7,690.0,185.5,687.0,184.8,685.3,184.5,683.0,183.7,681.7,183.5,678.7,181.7,673.0,181.5,669.0,179.7,660.7,179.6,656.7,178.9,654.3,178.6,648.7,177.6,643.3,177.1,632.3,177.0,615.0,177.6,610.0,177.7,603.0,178.5,598.3,178.7,594.0,179.5,591.0,179.7,587.0,181.5,579.3,181.8,575.3,183.5,569.7,183.8,567.0,185.5,561.3,185.8,558.7,187.5,554.7,187.8,552.7,189.5,548.3,189.8,546.3,191.4,542.7,191.8,540.3,196.4,530.3,197.9,526.0,208.7,505.1,214.0,496.5,215.1,495.3,218.6,489.0,223.9,481.3,237.7,464.1,242.9,458.3,258.7,443.0,267.7,436.0,272.0,432.1,273.7,431.3,281.0,425.6,293.7,417.6,308.0,409.7,313.8,407.3,325.0,401.6,334.7,398.3,341.3,395.5,349.7,393.3,352.7,391.8,356.0,391.3,361.7,389.4,370.0,388.2,376.7,386.4,384.3,385.4,388.3,385.5,401.0,383.6,431.0,383.6,451.7,385.6,463.3,387.8,477.3,390.9,495.0,396.1,512.6,403.0,521.0,407.1,522.1,408.3,514.7,412.5,511.1,414.0,492.4,425.0,481.4,432.3,467.3,443.1,462.7,447.5,459.3,449.2,451.7,447.9,448.3,447.7,439.0,445.9,425.3,445.2,416.3,445.0,398.3,446.0,388.3,447.7,384.3,447.9,382.3,448.8,367.7,452.1,351.0,458.0,345.7,460.8,336.0,464.9,320.2,474.0,313.0,479.3,311.3,480.1,304.3,485.4,292.4,496.0,282.7,506.3,276.8,513.3,271.7,520.1,264.0,531.7,256.0,546.3,249.8,560.3,243.9,578.0,241.7,587.0,241.5,590.0,239.7,597.3,239.6,602.7,238.7,608.3,238.2,615.7,237.8,624.7,237.9,633.0,238.6,638.0,238.7,643.0,239.6,648.7,239.7,652.7,241.5,660.0,241.7,663.3,242.7,667.3,243.5,669.0,243.7,671.3,244.5,672.7,244.7,674.7,245.5,676.3,245.8,679.0,246.5,680.3,247.8,684.7,253.9,699.7,261.8,715.3,272.0,731.1,281.7,743.3,288.8,751.0,298.0,759.8,310.0,769.7,314.3,772.3,320.3,776.8,336.3,786.0,353.7,793.8,356.0,794.2,357.3,794.9,359.0,795.1,360.3,795.9,362.3,796.1,366.0,797.9,372.0,799.1,373.7,799.9,376.3,800.0,378.0,800.9,380.3,801.1,382.0,801.9,391.3,803.0,394.3,803.9,399.3,804.0,407.7,805.0,426.3,805.0,440.7,804.0,444.0,803.0,447.7,802.9,450.7,802.1,453.7,801.9,459.3,800.1,462.7,799.9,464.3,799.0,469.7,797.9,486.7,791.8,503.3,783.7,513.7,777.7,528.3,767.7,542.5,755.7,554.6,742.7,563.3,731.6,571.6,719.3,575.6,712.3,583.7,695.9,584.0,694.3,587.7,686.0,587.9,684.3,589.7,680.0,590.0,677.4,591.7,673.0,592.0,670.6,593.8,665.7,593.9,662.3,595.8,655.7,596.0,651.7,596.8,649.0,596.9,644.0,597.9,639.0,597.9,608.7,597.0,604.7,596.8,600.7,595.9,596.7,595.8,593.0,593.9,586.7,593.8,583.0,592.0,578.3,591.8,576.0,589.9,571.0,589.7,569.0,583.6,553.0,579.7,545.0,578.0,542.4,575.5,536.7,565.6,521.0,559.3,512.3,556.2,509.0,555.0,506.7,555.8,505.3,557.7,504.0,574.8,496.0,579.7,494.7,586.3,491.9,588.3,491.7,593.7,489.9,596.3,489.7,602.3,487.8,605.3,487.7,608.3,486.9,614.3,486.3,615.3,486.6,617.4,489.0,627.7,505.2,635.7,520.3,638.1,526.0,639.7,528.7,640.0,530.7,643.7,538.3,645.8,544.0,646.0,546.0,649.8,556.3,650.0,558.3,651.8,564.0,652.1,566.7,652.8,568.3,653.0,570.3,653.8,572.0,654.0,575.0,654.9,576.7,655.0,579.3,655.9,582.0,656.0,585.7,656.8,588.0,657.0,591.3,657.9,594.0,658.1,600.7,658.9,606.0,659.4,617.0,659.4,631.7,658.9,643.7,658.0,649.3,657.9,655.3,655.9,664.3,655.9,667.7,654.8,673.3,654.0,675.3,653.8,677.7,649.8,693.7,646.2,704.0,645.7,706.3,644.1,709.7,643.7,711.7,642.1,714.7,637.7,725.5,631.6,737.7,623.7,751.6,616.9,762.0,607.7,774.7,602.7,780.7,599.0,784.3,593.4,791.0,582.7,801.7,567.2,814.7,556.4,822.7,545.7,829.8,533.3,836.9,523.7,841.9,520.3,843.1,511.0,847.9,504.0,850.2,495.3,853.9,493.7,854.2,489.0,855.9,486.3,856.2,485.0,856.9,479.7,858.1,478.0,858.9,476.0,859.1,474.3,859.9,471.0,860.1,468.7,861.0,460.7,862.1,458.7,862.9,456.0,863.1,452.7,864.0,446.0,864.1,442.3,865.0,428.3,866.0],"h":[]},{"n":"right","cx":644.7,"cy":629.1,"o":[652.0,886.0,613.7,886.0,609.7,885.1,605.0,885.0,601.7,884.1,596.3,884.0,588.7,882.1,585.3,882.0,583.3,881.1,580.7,881.0,578.7,880.1,575.3,879.9,570.3,878.2,568.3,878.0,567.0,877.2,565.0,876.9,563.7,876.2,561.3,875.9,555.3,874.0,551.3,872.1,544.7,869.9,541.3,868.1,540.0,867.9,531.3,863.9,529.5,862.7,529.2,861.7,533.3,859.2,540.3,856.0,560.3,843.9,575.3,833.6,591.0,821.0,594.7,821.1,596.7,821.9,599.3,822.0,602.3,822.9,607.0,823.1,608.7,824.0,614.3,824.0,621.0,825.0,643.7,825.0,651.3,824.0,655.7,824.0,659.3,823.1,663.3,822.9,666.0,822.1,668.7,821.9,678.3,819.1,681.0,818.8,687.3,816.8,688.3,816.1,690.3,815.8,694.3,814.1,696.3,813.8,704.3,810.1,706.0,809.8,714.3,805.7,727.7,798.1,741.5,788.7,752.0,779.9,757.3,775.3,768.6,763.3,776.6,752.7,778.8,750.3,783.6,743.3,789.7,733.3,797.7,717.7,803.7,703.0,804.1,700.3,807.9,688.7,811.8,667.7,812.0,660.3,813.0,655.0,813.0,636.0,812.0,631.0,812.0,624.3,811.1,620.3,810.9,616.7,810.1,614.7,809.9,610.7,808.1,603.7,808.0,600.7,807.1,599.3,803.9,588.0,800.2,579.3,799.8,577.3,791.9,560.3,788.6,554.3,778.8,539.3,770.7,529.0,762.6,520.0,755.7,513.1,753.0,511.4,748.7,507.1,743.3,502.8,738.3,499.4,735.3,496.8,729.5,493.0,717.3,486.0,700.0,477.9,694.7,475.9,693.0,475.7,689.7,474.0,685.0,472.7,683.7,471.9,680.7,471.7,675.3,469.9,672.7,469.8,671.0,468.9,668.3,468.7,666.3,467.9,661.3,467.7,658.7,466.9,652.3,465.9,645.7,465.8,636.0,464.8,628.7,464.8,619.3,465.8,613.3,465.8,610.2,466.7,606.3,466.9,603.3,467.7,598.7,467.9,593.0,469.6,590.0,469.9,584.7,471.6,581.7,471.9,565.2,478.0,548.0,486.1,537.7,492.0,529.9,497.0,520.2,504.0,511.0,512.2,495.4,528.3,488.1,537.7,478.1,552.7,474.2,559.7,468.0,571.8,462.0,587.0,458.7,599.0,457.9,600.7,453.9,621.3,453.7,627.3,452.8,633.0,452.8,655.0,453.7,661.0,453.8,667.3,455.7,676.3,455.8,679.3,457.7,686.0,457.9,688.7,459.7,693.5,459.9,695.7,461.7,700.7,461.9,702.7,463.6,706.0,463.9,707.7,467.7,716.3,468.0,718.0,476.8,735.3,486.0,749.7,494.9,760.7,496.2,763.7,495.9,764.7,494.7,765.8,487.0,769.8,485.3,770.1,477.7,773.8,470.0,776.1,466.0,777.8,464.3,778.0,463.0,778.9,461.0,779.1,459.3,779.9,456.7,780.1,451.0,782.0,447.7,782.1,445.0,782.9,441.0,783.0,439.0,783.9,437.0,784.0,435.8,783.7,434.0,781.7,422.9,763.7,419.6,756.7,415.9,750.7,405.9,726.7,405.6,724.7,400.9,711.0,400.6,708.7,399.8,706.7,399.7,704.7,398.8,703.0,398.7,700.7,397.9,699.0,397.7,696.7,395.9,690.3,395.6,686.0,393.8,676.3,392.0,655.0,392.0,633.0,393.9,612.3,395.9,600.0,400.0,582.7,406.9,560.3,407.6,559.3,415.9,540.0,424.0,524.7,434.0,508.7,438.4,502.3,449.7,488.0,459.3,477.3,472.0,465.2,481.4,457.3,488.3,451.9,495.3,447.5,496.7,446.2,502.7,442.1,520.3,431.8,539.3,423.0,555.0,417.0,571.3,411.9,590.7,407.8,613.7,404.8,634.0,404.1,653.7,404.8,657.4,405.7,662.7,405.8,665.7,406.7,669.7,406.9,673.0,407.7,676.3,407.8,678.3,408.6,681.0,408.9,683.0,409.7,686.7,409.9,690.7,410.9,692.3,411.7,694.7,411.9,705.3,415.6,708.0,415.9,717.3,419.6,719.3,419.9,722.7,421.6,726.7,422.9,747.3,432.9,767.3,444.8,777.7,452.0,792.7,464.0,807.3,478.3,822.9,496.3,831.7,508.2,833.2,511.3,842.8,526.0,850.9,541.3,858.9,560.0,866.0,581.3,866.1,583.7,866.9,585.3,867.1,587.7,868.0,589.3,868.1,591.7,870.0,598.3,870.1,602.3,871.0,604.7,871.1,608.0,872.0,611.3,872.1,615.3,873.0,619.5,873.1,626.3,874.0,633.0,874.0,658.0,873.1,664.0,873.0,671.0,872.1,675.0,872.0,679.3,871.2,681.0,871.0,685.0,870.1,688.3,870.0,692.3,869.2,694.3,869.0,696.7,868.2,698.3,867.9,701.3,866.2,706.7,864.9,713.0,857.0,735.3,854.1,741.3,851.9,747.7,845.8,759.3,831.8,782.7,818.7,799.5,807.5,812.3,799.3,820.4,783.7,833.9,781.4,835.3,778.7,837.8,761.6,849.7,743.7,859.8,721.7,869.9,717.3,871.1,708.3,874.8,702.7,876.2,697.7,878.0,695.3,878.1,690.7,880.0,687.7,880.1,685.4,881.0,682.7,881.2,680.7,882.0,677.7,882.1,675.3,883.0,672.7,883.1,671.0,883.9,664.7,884.1,661.3,884.9,656.7,885.1,652.0,886.0],"h":[]}];   // contorni del logo (in pixel dell'originale), tracciati dal file del marchio
var LB = { x0: 177, y0: 225, x1: 874, y1: 886 };
var STOPS = null;   // creato solo quando serve (three.js c'è solo in alcune pagine)
function gradAt(t) {
  if (!STOPS) STOPS = [[0, '#4458f7'], [.2, '#724ee3'], [.4, '#c43cbd'], [.55, '#f9389a'], [.72, '#fb5769'], [1, '#ff8040']].map(function (a) { return [a[0], new THREE.Color(a[1]).convertSRGBToLinear()]; });
  t = clamp(t, 0, 1);
  for (var i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) { var a = STOPS[i - 1], b = STOPS[i]; return a[1].clone().lerp(b[1], (t - a[0]) / (b[0] - a[0])); }
  return STOPS[STOPS.length - 1][1];
}
function logoMesh(d, mat, U) {
  var cx = (LB.x0 + LB.x1) / 2, cy = (LB.y0 + LB.y1) / 2;
  function pts(a) { var r = []; for (var i = 0; i < a.length; i += 2) r.push(new THREE.Vector2((a[i] - cx) * U, -(a[i + 1] - cy) * U)); return r; }
  var sh = new THREE.Shape(pts(d.o)); d.h.forEach(function (h) { sh.holes.push(new THREE.Path(pts(h))); });
  var g = new THREE.ExtrudeGeometry(sh, { depth: .2, bevelEnabled: true, bevelThickness: .04, bevelSize: .022, bevelOffset: -.022, bevelSegments: 3, curveSegments: 1 });
  g.translate(0, 0, -.1);
  var p = g.attributes.position, col = new Float32Array(p.count * 3), c, k;
  for (k = 0; k < p.count; k++) {
    var px = p.getX(k) / U + cx, py = -p.getY(k) / U + cy;
    c = gradAt(((px - LB.x0) + (py - LB.y0)) / ((LB.x1 - LB.x0) + (LB.y1 - LB.y0)));
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var cxu = (d.cx - cx) * U, cyu = -(d.cy - cy) * U;      // ogni pezzo ruota/si sposta attorno al proprio centro
  g.translate(-cxu, -cyu, 0);
  var m = new THREE.Mesh(g, mat); m.position.set(cxu, cyu, 0); m.userData.home = new THREE.Vector3(cxu, cyu, 0); return m;
}
var canvas = document.getElementById('hero3d');
if (canvas && window.THREE) {
  var T = setup(canvas, 30, 10), S = T.S;
  S.add(new THREE.AmbientLight(0xffffff, .8));
  var key = new THREE.DirectionalLight(0xffffff, .75); key.position.set(-4, 6, 6); S.add(key);
  var rimL = new THREE.DirectionalLight(0xff6fc0, .6); rimL.position.set(6, 1, -4); S.add(rimL);
  var fillL = new THREE.DirectionalLight(0x8fa0ff, .4); fillL.position.set(-6, -2, 3); S.add(fillL);
  var matLogo = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .38, metalness: 0, clearcoat: .7, clearcoatRoughness: .12, envMapIntensity: .45, toneMapped: false });
  var UNIT = 2.7 / (LB.y1 - LB.y0);                      // il marchio è alto 2,7 unità
  var parts = LOGO.map(function (d) { return logoMesh(d, matLogo, UNIT); });
  var crown = parts[0], leftR = parts[1], rightR = parts[2];
  var G = new THREE.Group(); parts.forEach(function (m) { G.add(m); }); S.add(G);

  var wrap = document.querySelector('.hero-wrap'), on = true, running = false, prog = 0, ps = 0, rx = 0, ry = 0, t0 = performance.now();
  function readScroll() { prog = clamp(scrollY / (wrap.offsetHeight - innerHeight), 0, 1); wrap.style.setProperty('--p', prog.toFixed(3)); }
  addEventListener('scroll', readScroll, { passive: true }); readScroll();
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && !running) loop(performance.now()); }).observe(wrap);
  function ease(x) { return x >= 1 ? 1 : Math.min(1.06, 1 - Math.pow(2, -10 * x) * Math.cos(x * 12)); }
  var HW = 2 * 10 * Math.tan(15 * Math.PI / 180), head = document.querySelector('.site-header'), riga1 = document.querySelector('.r1');
  var fitScale = .6, fitY = 1;
  function layoutLogo() {            // il marchio sta tra il menu e il titolo, senza finire sotto la barra
    var ch = canvas.clientHeight || innerHeight, upx = HW / ch;
    var top = (head ? head.getBoundingClientRect().bottom : 70) + 16, bot = (riga1 ? riga1.getBoundingClientRect().top : ch * .5) - 10;
    var avail = Math.max(bot - top, 80);
    fitScale = Math.min(innerWidth < 700 ? .5 : .66, avail * upx / 2.7 / 1.1);
    fitY = (ch / 2 - (top + bot) / 2) * upx;
  }
  function loop(now) {
    if (!on) { running = false; return; }
    running = true;
    layoutLogo();
    var t = (now - t0) / 1000, kk = reduced ? 1 : ease(Math.min(t / 2, 1));
    ps += (prog - ps) * .14;
    var s = ps * ps * (3 - 2 * ps);
    ry += (mouse.nx * .55 - ry) * .05; rx += (mouse.ny * .3 - rx) * .05;
    G.rotation.set(rx, ry + s * 2.2, Math.sin(t * .5) * .04);
    G.position.set(0, fitY * (1 - s) + Math.sin(t * 1.1) * .08, s * 3);
    G.scale.setScalar(kk * fitScale * (1 + s * .8));
    leftR.position.x = leftR.userData.home.x - s * 3.6; rightR.position.x = rightR.userData.home.x + s * 3.6;
    leftR.position.y = leftR.userData.home.y + Math.sin(t * 1.1 + 1.4) * .03; rightR.position.y = rightR.userData.home.y + Math.sin(t * 1.1) * .03;
    crown.position.y = crown.userData.home.y + s * .4; crown.scale.setScalar(clamp(1 - s * 2.4, .0001, 1)); crown.rotation.z = Math.sin(t * .9) * .03;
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
