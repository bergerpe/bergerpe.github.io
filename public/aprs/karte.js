// Animated map of recorded and simulated APRS traffic, embedded in the APRS page.
// Data and drawing method come from the aprs-sim project; no third-party requests.
const box = document.getElementById('aprs-karte');
const EN = document.documentElement.lang === 'en';
const T = EN ? { play: 'Play', pause: 'Pause', error: 'The map could not be loaded.' }
  : { play: 'Abspielen', pause: 'Anhalten', error: 'Die Karte konnte nicht geladen werden.' };
const SPEED = 4, GLOW = 1.2;
const OWN = '255,255,255', DIGI = '53,214,198', LOST = '255,77,116';
const canvas = box.querySelector('canvas'), button = box.querySelector('button'), clock = box.querySelector('output');
const g = canvas.getContext('2d');
let data, ground, t = 40, playing = false, visible = false, last = 0, frame = 0;

const place = k => k < 0 ? data.orte[-1 - k] : data.rx[k];

function dot(x, y, r, color, alpha) {
  g.fillStyle = `rgba(${color},${alpha})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}

function glow(x, y, r, color, alpha) {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, `rgba(${color},${.95 * alpha})`); f.addColorStop(.25, `rgba(${color},${.45 * alpha})`); f.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = f; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}

function draw() {
  const b = canvas.clientWidth, h = Math.round(b / data.seite), r = Math.min(devicePixelRatio || 1, 2);
  if (!b) return;
  if (canvas.width !== Math.round(b * r) || canvas.height !== Math.round(h * r)) { canvas.width = Math.round(b * r); canvas.height = Math.round(h * r); }
  g.setTransform(r, 0, 0, r, 0, 0); g.globalCompositeOperation = 'source-over'; g.drawImage(ground, 0, 0, b, h);
  for (const [x, y, digi] of data.rx) { const q = digi ? 2 : 1.2; g.fillStyle = `rgba(150,178,168,${digi ? .75 : .4})`; g.fillRect(x * b - q / 2, y * h - q / 2, q, q); }
  g.font = `600 ${b < 500 ? 11 : 13}px system-ui,sans-serif`; g.fillStyle = 'rgba(238,244,240,.75)';
  for (const [name, x, y] of data.staedte) g.fillText(name, Math.min(b - g.measureText(name).width - 4, x * b + 6), y * h - 6);
  g.globalCompositeOperation = 'lighter';
  for (const [start, length, from, depth, good, lost] of data.ereignisse) {
    if (start > t) break;                       // sorted by start time
    const after = t - start - length, k = after <= 0 ? 1 : 1 - after / GLOW;
    if (k <= 0) continue;
    const [px, py] = place(from), x = px * b, y = py * h, color = depth ? DIGI : OWN;
    g.strokeStyle = `rgba(${color},${(depth ? .3 : .4) * k})`; g.lineWidth = 1; g.beginPath();
    for (const q of good) { g.moveTo(x, y); g.lineTo(data.rx[q][0] * b, data.rx[q][1] * h); }
    g.stroke();
    if (after > 0) for (const q of lost) dot(data.rx[q][0] * b, data.rx[q][1] * h, b < 500 ? 2.5 : 3.5, LOST, .8 * k);
    glow(x, y, Math.max(9, b / 55) * (after <= 0 ? 1.25 : .5 + .75 * k), color, k); dot(x, y, 2.6, color, k);
  }
  const [hh, mm] = data.uhrzeit.split(':').map(Number), s = hh * 3600 + mm * 60 + Math.floor(t);
  clock.textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
}

function step(now) {
  frame = 0;
  if (!playing || !visible) { last = 0; return; }
  if (last) t += Math.min(.1, (now - last) / 1000) * SPEED;
  last = now; if (t >= data.dauer) t = 0;
  draw(); frame = requestAnimationFrame(step);
}
function run() { if (playing && visible && !frame) { last = 0; frame = requestAnimationFrame(step); } }
function setPlaying(on) { playing = on; button.textContent = on ? T.pause : T.play; run(); }

try {
  const answer = await fetch('/aprs/heute.json');
  if (!answer.ok) throw Error(answer.status);
  data = await answer.json();
  ground = await new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => fail(Error('gelaende.jpg')); i.src = '/aprs/gelaende.jpg'; });
  canvas.style.aspectRatio = data.seite;
  draw(); button.disabled = false;
  button.onclick = () => setPlaying(!playing);
  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
  setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
} catch (e) { console.error(e); clock.textContent = T.error; }
