/* ¡Vamos al Perú! — app-logica. Geen build-stap nodig: gewoon index.html openen of via GitHub Pages. */
{
/* ---------- hulpjes ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, "0");
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
const addDays = (s, n) => { const d = parseDay(s); d.setDate(d.getDate() + n); return dayKey(d); };

/* ---------- opslag (per apparaat/browser) ---------- */
const KEY = "vamos-peru-v2";
const newProfile = name => ({ name, xp: 0, days: {}, boxes: {}, start: null, best: {}, missions: 0, stories: {} });
let S = { active: "a", profiles: { a: newProfile("Jeroen"), b: newProfile("Partner") }, voiceURI: null, rate: 0.9, sound: true, speakOn: true, depart: "2027-04-26" };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(S, JSON.parse(raw));
  else { const old = JSON.parse(localStorage.getItem("spaans-peru-v1") || "null"); if (old && old.names) { S.profiles.a.name = old.names.a; S.profiles.b.name = old.names.b; } }
} catch (e) {}
for (const k of ["a", "b"]) S.profiles[k] = Object.assign(newProfile(k === "a" ? "Jeroen" : "Partner"), S.profiles[k] || {});
const save = () => { try { storeTrip(); localStorage.setItem(KEY, JSON.stringify(S, stripAlias)); } catch (e) {} };
const P = () => S.profiles[S.active];

/* ---------- spraak ---------- */
let voices = [], voice = null, qTok = 0;
const vq = v => /natural|neural|online/i.test(v.name) ? 3 : /premium|enhanced|verbeterd|siri/i.test(v.name) ? 2 : /google/i.test(v.name) ? 1 : 0;
function loadVoices() {
  if (!window.speechSynthesis) return;
  const pref = ["es-pe","es-419","es-mx","es-us","es-co","es-cl","es-ar","es-bo","es-ec","es-es"];
  const li = v => { const i = pref.indexOf(v.lang.toLowerCase().replace("_", "-")); return i < 0 ? 50 : i; };
  voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith("es"));
  voices.sort((x, y) => (vq(y) - vq(x)) || (li(x) - li(y)));
  voice = voices.find(v => v.voiceURI === S.voiceURI) || voices[0] || null;
  if (cur === "me") render();
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices;
setTimeout(loadVoices, 60); setTimeout(loadVoices, 900);
function speak(text, opt = {}) {
  if (!window.speechSynthesis || !text) return;
  if (!opt.queue) qTok++;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : "es-MX"; if (voice) u.voice = voice;
    u.rate = opt.slow ? Math.max(0.5, S.rate - 0.3) : S.rate;
    if (opt.end) { u.onend = opt.end; u.onerror = opt.end; }
    speechSynthesis.speak(u);
  } catch (e) {}
}
function playAll(list) {
  const tok = ++qTok; let i = 0;
  const next = () => { if (tok !== qTok || i >= list.length) return; speak(list[i++], { queue: true, end: () => setTimeout(next, 600) }); };
  next();
}

/* ---------- geluidjes en confetti ---------- */
let actx = null;
function tone(freqs, dur = 0.12, type = "sine") {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * dur;
      o.type = type; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    });
  } catch (e) {}
}
const sGood = () => tone([660, 990], 0.09, "triangle");
const sBad = () => tone([240, 180], 0.14, "square");
const sWin = () => tone([523, 659, 784, 1047], 0.12, "triangle");
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = $("confetti"), cols = ["#ffc531","#ff6b57","#12a594","#7b3fe4","#22b35e","#2f7de1"];
  box.innerHTML = Array.from({ length: 70 }, () => `<i style="left:${rnd(100)}%;background:${pick(cols)};animation-delay:${Math.random() * .6}s;animation-duration:${1.4 + Math.random()}s"></i>`).join("");
  setTimeout(() => box.innerHTML = "", 2800);
}

/* ---------- iconen en mascotte ---------- */
const I = {
  play: `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>`,
  slow: `<svg viewBox="0 0 24 24"><path d="M12 6a6 6 0 0 0-6 6v2H3v2h13a5 5 0 0 0 5-5V9h-2v2a3 3 0 0 1-3 3v-2a6 6 0 0 0-4-5.6zM6 18h3v2H6zm7 0h3v2h-3z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24"><path fill="#ffc531" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/><path fill="#ff6b57" d="M12 22a3 3 0 0 1-3-3c0-2 3-5 3-5s3 3 3 5a3 3 0 0 1-3 3z"/></svg>`,
  star: `<svg viewBox="0 0 24 24"><path fill="#ffc531" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>`,
  plane: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>`
};
const BACKI = `<svg class="backi" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const PICON = {
  heart: `<path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 4.5 6.7 4.5c2.1 0 3.4 1.2 4.3 2.5.9-1.3 2.2-2.5 4.3-2.5 3.7 0 5.7 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/>`,
  mountain: `<path d="M1 21 8.5 8l3.6 5.6L15.5 9 23 21z"/><circle cx="18.5" cy="5" r="2.6"/>`,
  sun: `<circle cx="12" cy="12" r="4.6"/><path d="M12 1.5v3.4M12 19.1v3.4M1.5 12h3.4M19.1 12h3.4M4.6 4.6l2.4 2.4M17 17l2.4 2.4M4.6 19.4 7 17M17 7l2.4-2.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  condor: `<path d="M12 9.2c-.9 0-1.6.6-2 1.3L.8 6.6l3.4 4.3-2 .2 4.6 2.4 2.2.3-.6 2.4 3.6-1.7 3.6 1.7-.6-2.4 2.2-.3 4.6-2.4-2-.2 3.4-4.3-9.2 3.9c-.4-.7-1.1-1.3-2-1.3z"/><circle cx="12" cy="7.4" r="1.6"/>`,
  cactus: `<path d="M10 22V5.2a2 2 0 0 1 4 0V22zM14 13.5h2.6a1 1 0 0 0 1-1V8.6a1.5 1.5 0 0 1 3 0v3.9a4 4 0 0 1-4 4H14zM10 11.5H7.4a1 1 0 0 1-1-1V7.6a1.5 1.5 0 0 0-3 0v2.9a4 4 0 0 0 4 4H10z"/>`,
  chakana: `<path fill-rule="evenodd" d="M9 1.5h6v3.2h3.2v3.2h3.3v8.2h-3.3v3.2H15v3.2H9v-3.2H5.8v-3.2H2.5V7.9h3.3V4.7H9zM12 9.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4z"/>`,
  chullo: `<path d="M12 2.5c-.9 0-1.6.7-1.6 1.6 0 .3.1.6.2.8C6.5 6 3.8 9.6 3.8 14v1.5h16.4V14c0-4.4-2.7-8-6.8-9.1.1-.2.2-.5.2-.8 0-.9-.7-1.6-1.6-1.6zM3.8 16.8v2.6l1.6 2.1 1.6-2.1v-2.6zm13.2 0v2.6l1.6 2.1 1.6-2.1v-2.6zM8 16.8h8v1.6H8z"/>`,
  flute: `<path d="M3 4h2.6v12.5H3zM6.6 4h2.6v10.5H6.6zM10.2 4h2.6v8.5h-2.6zM13.8 4h2.6v6.8h-2.6zM17.4 4H20v5.3h-2.6zM2 18.2h19v2.2H2z"/>`,
  llama: `<path d="M15.4 3.6 15.9 1.4l1 1.9h.9l.6-1.9.5 2.2c1.4.3 2.7 1 2.7 2 0 .9-1 1.3-2.2 1.3h-1.2v5.7c0 1.6-.6 3-1.4 3.8V22h-1.6v-5h-1.6v5H12v-5H8.4v5H6.8v-5h-.5v5H4.7v-5.8c-1-.9-1.5-2.2-1.5-3.6 0-1 .4-1.7 1.1-2 .7-.3 1.6 0 2.3.4h8.6V4.6z"/><circle cx="18.6" cy="4.9" r=".7" fill="#fff"/>`
};
const pIcon = id => `<svg class="picon" viewBox="0 0 24 24" aria-hidden="true">${PICON[id] || ""}</svg>`;
const llama = (scarf = "#ff6b57") => `<svg class="llama" viewBox="0 0 124 150" aria-hidden="true">
  <g fill="#fff" stroke="#2a1700" stroke-width="3" stroke-linejoin="round">
    <rect x="28" y="116" width="11" height="30" rx="5"/><rect x="47" y="119" width="11" height="27" rx="5"/><rect x="70" y="119" width="11" height="27" rx="5"/><rect x="88" y="116" width="11" height="30" rx="5"/>
    <ellipse cx="62" cy="106" rx="44" ry="24"/>
    <path d="M78 104V52q0-12 12-12h6q10 0 10 12v48z"/>
    <ellipse cx="96" cy="40" rx="19" ry="16"/>
    <ellipse cx="85" cy="19" rx="5.5" ry="12" transform="rotate(-14 85 19)"/><ellipse cx="104" cy="18" rx="5.5" ry="12" transform="rotate(14 104 18)"/>
  </g>
  <rect x="30" y="86" width="50" height="22" rx="6" fill="${scarf}" stroke="#2a1700" stroke-width="3"/>
  <path d="M34 98l5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5" stroke="#ffc531" stroke-width="3" fill="none"/>
  <circle cx="82" cy="8" r="4.5" fill="#12a594"/><circle cx="108" cy="7" r="4.5" fill="#ffc531"/>
  <circle cx="101" cy="37" r="3.6" fill="#2a1700"/><circle cx="102.3" cy="35.8" r="1.2" fill="#fff"/>
  <ellipse cx="109" cy="47" rx="7" ry="5.5" fill="#f7dccb" stroke="#2a1700" stroke-width="2.5"/>
  <path d="M104 52q4 3 8 0" stroke="#2a1700" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="91" cy="46" r="3.5" fill="#ff9e8f" opacity=".8"/>
</svg>`;
const LITE = ["var(--coral)", "var(--teal)", "var(--orange)", "var(--green)", "var(--yellow)"];
const ink = c => LITE.includes(c) ? "#1d1030" : "#fff";
const sayBtn = (t, cls = "sayb") => `<button class="${cls}" data-say="${esc(t)}" aria-label="Luister">${I.play}</button>`;

/* ---------- taalhulpjes ---------- */
const U = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"];
const T = ["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
const H = ["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];
const lt100 = n => n < 30 ? U[n] : T[Math.floor(n / 10)] + (n % 10 ? " y " + U[n % 10] : "");
const lt1000 = n => n === 100 ? "cien" : (Math.floor(n / 100) ? H[Math.floor(n / 100)] + (n % 100 ? " " + lt100(n % 100) : "") : lt100(n));
const words = n => n < 1000 ? lt1000(n) : (Math.floor(n / 1000) === 1 ? "mil" : lt1000(Math.floor(n / 1000)) + " mil") + (n % 1000 ? " " + lt1000(n % 1000) : "");
const forms = inf => IRREGULAR[inf] ? IRREGULAR[inf][2] : ENDINGS[inf.slice(-2)].map(e => inf.slice(0, -2) + e);
const meaning = inf => IRREGULAR[inf] ? IRREGULAR[inf][0] : (REGULAR.find(r => r[0] === inf) || [, ""])[1];
const who = pi => PERSONS[pi][0].split(" / ")[0];
function colorForm(inf, pi) {
  const f = forms(inf)[pi], g = inf.slice(-2), e = ENDINGS[g] && ENDINGS[g][pi];
  if (e && f.endsWith(e) && f.length > e.length) return `${esc(f.slice(0, -e.length))}<span class="end bg${pi}">${esc(e)}</span>`;
  return `<span class="p${pi}">${esc(f)}</span>`;
}
const deckItems = k => DECKS[k].items.map((x, i) => ({ id: `d:${k}:${i}`, es: x[0], nl: x[1] }));
const topItems = k => TOP[k].items.map((x, i) => ({ id: `t:${k}:${i}`, es: x[0], nl: x[1] }));
const allItems = () => [...Object.keys(DECKS).flatMap(deckItems), ...Object.keys(TOP).flatMap(topItems), ...(S.own || []).map(o => ({ id: "o:" + o.id, es: o.es, nl: o.nl }))];

/* ---------- XP, levels, streak ---------- */
const need = n => 120 * (n - 1) * n; /* XP nodig voor level n: 0, 240, 720 ... 25.200 voor het hoogste level */
function levelOf(xp) { let n = 1; while (n < LEVELS.length && xp >= need(n + 1)) n++; return n; }
function streak(p) {
  let d = dayKey(), s = 0;
  if (!p.days[d]) d = addDays(d, -1);
  while (p.days[d]) { s++; d = addDays(d, -1); }
  return s;
}
/* het plan van 18 stappen wordt verdeeld over de tijd tussen je start en je vertrek */
function weekIndex(p) {
  if (!p.start) return 0;
  const total = Math.max(7, daysBetween(p.start, S.depart)), gone = daysBetween(p.start, dayKey());
  if (gone >= total) return PLAN.length;
  return Math.max(0, Math.min(PLAN.length - 1, Math.floor(gone / total * PLAN.length)));
}
const stepDays = p => Math.max(1, Math.round(Math.max(7, daysBetween(p.start || dayKey(), S.depart)) / PLAN.length));
function planFor(p) {
  const w = weekIndex(p);
  if (w < PLAN.length) return { ...PLAN[w], w };
  return { t: "Alles door elkaar", decks: Object.keys(DECKS), top: Object.keys(TOP), conj: "all", num: true, concepts: Object.keys(CONCEPTS), w };
}
function conceptToday(p) {
  const pl = planFor(p), n = p.start ? daysBetween(p.start, dayKey()) : 0;
  return CONCEPTS[pl.concepts[n % pl.concepts.length]];
}

/* ---------- vragen maken ---------- */
function weakest(pool, n) {
  const b = P().boxes;
  return pool.map(x => ({ x, s: (b[x.id] || 0) + Math.random() * 1.6 })).sort((a, c) => a.s - c.s).slice(0, n).map(o => o.x);
}
function choices(right, pool, key) {
  const others = shuffle(pool.filter(x => x[key] !== right[key])).slice(0, 3).map(x => x[key]);
  const opts = shuffle([right[key], ...others]);
  return { options: opts, correct: opts.indexOf(right[key]) };
}
function qItem(it, pool, mode) {
  const box = P().boxes[it.id] || 0;
  mode = mode || (box === 0 ? "read" : box === 1 ? "listen" : pick(["listen", "reverse", "read"]));
  if (mode === "reverse") {
    const c = choices(it, pool, "es");
    return { id: it.id, label: "Hoe zeg je dit in het Spaans?", prompt: `<div class="qbig">${esc(it.nl)}</div>`, ...c, after: it.es, explain: `${it.es} = ${it.nl}` };
  }
  const c = choices(it, pool, "nl");
  if (mode === "listen") return { id: it.id, label: "Wat hoor je?", prompt: `<button class="play huge" data-say="${esc(it.es)}" aria-label="Luister">${I.play}</button><div style="text-align:center"><button class="play slow" data-say="${esc(it.es)}" data-slow="1">${I.slow} Langzaam</button></div>`, say: it.es, ...c, explain: `${it.es} = ${it.nl}` };
  return { id: it.id, label: "Wat betekent dit?", prompt: `<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="qbig" style="flex:1">${esc(it.es)}</div>${sayBtn(it.es)}</div>`, say: it.es, ...c, explain: `${it.es} = ${it.nl}` };
}
function conjPool(kind) {
  if (kind === "reg") return REGULAR.map(r => r[0]);
  if (kind === "irr1") return IRR1;
  if (kind === "irr2") return IRR2;
  return [...REGULAR.map(r => r[0]), ...Object.keys(IRREGULAR)];
}
function qConj(inf, pi) {
  const f = forms(inf), right = f[pi];
  const set = new Set([right]);
  if (IRREGULAR[inf] && ENDINGS[inf.slice(-2)]) set.add(inf.slice(0, -2) + ENDINGS[inf.slice(-2)][pi]);
  shuffle(f).forEach(x => set.size < 4 && set.add(x));
  const opts = shuffle([...set].slice(0, 4));
  return { id: `c:${inf}:${pi}`, label: "Kies de juiste vorm",
    prompt: `<div class="qbig">${esc(inf)} <span class="muted small">(${esc(meaning(inf))})</span></div><div style="font-size:1.25rem;font-weight:800"><span class="p${pi}">${esc(PERSONS[pi][0])}</span> <span class="muted small">${esc(PERSONS[pi][1])}</span> …</div>`,
    options: opts, correct: opts.indexOf(right), after: `${who(pi)} ${right}`, explain: `${who(pi)} ${right}` };
}
function timeText(h, m) {
  if (m === 45) { const nh = h === 12 ? 1 : h + 1; return (nh === 1 ? "Es la una" : `Son las ${words(nh)}`) + " menos cuarto"; }
  return (h === 1 ? "Es la una" : `Son las ${words(h)}`) + (m === 0 ? " en punto" : m === 15 ? " y cuarto" : " y media");
}
function qNum(kind) {
  kind = kind || pick(["small", "small", "price", "time", "big"]);
  let say, right, opts = new Set();
  if (kind === "small" || kind === "big") {
    const n = kind === "small" ? 11 + rnd(89) : 100 + rnd(1901);
    say = String(n); right = String(n);
    const t = Math.floor(n / 10) % 10;
    [n + 10, n - 10, n + 1, n - 1, (t === 6 || t === 7) ? n + (t === 6 ? 10 : -10) : n + 20, n + 100].forEach(x => x > 0 && opts.size < 6 && opts.add(String(x)));
  } else if (kind === "price") {
    const s = 2 + rnd(98), c = pick([0, 10, 20, 50, 80, 90]);
    const fmt = (a, b) => `S/ ${a},${pad(b)}`;
    say = c ? `${s} soles con ${c}` : `${s} soles`; right = fmt(s, c);
    [fmt(s, (c + 30) % 100), fmt(s + 10, c), fmt(Math.max(1, s - 10), c), fmt(s + 1, c)].forEach(x => opts.add(x));
  } else {
    const h = 1 + rnd(12), m = pick([0, 15, 30, 45]);
    const tt = (a, b) => `${a}:${pad(b)}`;
    say = timeText(h, m); right = tt(h, m);
    const nh = h === 12 ? 1 : h + 1, ph = h === 1 ? 12 : h - 1;
    [tt(h, m === 30 ? 0 : 30), tt(nh, m), tt(ph, m), m === 45 ? tt(nh, 45) : tt(h, 45), tt(h, m === 15 ? 45 : 15)].forEach(x => opts.add(x));
  }
  opts.delete(right);
  const list = shuffle([right, ...shuffle([...opts]).slice(0, 3)]);
  return { id: null, label: kind === "time" ? "Hoe laat is het?" : kind === "price" ? "Welke prijs hoor je?" : "Welk getal hoor je?",
    prompt: `<button class="play huge" data-say="${esc(say)}" aria-label="Luister">${I.play}</button><div style="text-align:center"><button class="play slow" data-say="${esc(say)}" data-slow="1">${I.slow} Langzaam</button></div>`,
    say, options: list, correct: list.indexOf(right), explain: `${say} = ${right}` };
}
/* ---------- nieuwe oefenvormen ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,:;]/g, "").replace(/\s+/g, " ").trim();
const tokens = s => s.replace(/[¿?¡!.,:;]/g, "").split(/\s+/).filter(Boolean);
function buildable(pool) {
  const ok = pool.filter(x => { const n = tokens(x.es).length; return n >= 3 && n <= 8 && !/\d/.test(x.es); });
  return ok.length ? ok : Object.keys(DECKS).flatMap(deckItems).filter(x => { const n = tokens(x.es).length; return n >= 3 && n <= 8 && !/\d/.test(x.es); });
}
function qBuild(it) {
  const t = tokens(it.es);
  const extra = shuffle(Object.values(TOP).flatMap(g => g.items.map(i => i[0])).filter(w => !/[¿?]/.test(w) && !w.includes(" ") && !t.map(norm).includes(norm(w)))).slice(0, 2);
  return { type: "build", id: it.id, label: "Bouw de zin in het Spaans", prompt: `<div class="qbig">${esc(it.nl)}</div>`,
    answer: t.join(" "), bank: shuffle([...t, ...extra]), after: it.es, explain: it.es };
}
function qSpeak(it) {
  return { type: "speak", id: it.id, label: "Zeg het hardop in het Spaans", prompt: `<div class="qbig">${esc(it.nl)}</div>`,
    target: it.es, after: it.es, explain: it.es };
}
const speakable = pool => {
  const f = list => list.filter(x => { const n = tokens(x.es).length; return n >= 2 && n <= 6 && !/\d/.test(x.es); });
  const ok = f(pool); return ok.length ? ok : f(Object.keys(DECKS).flatMap(deckItems));
};
function storyQs(st) {
  const full = st.s.join(" ");
  return st.q.map((q, k) => {
    const order = shuffle(q[1].map((o, i) => ({ o, i })));
    return { id: null, story: st.id, label: `Luisterverhaal · ${esc(st.t)}`,
      prompt: `<div class="row" style="justify-content:center;margin:4px 0 10px"><button class="play" data-say="${esc(full)}">${I.play} Luister naar ${esc(st.who)}</button><button class="play slow" data-say="${esc(full)}" data-slow="1">${I.slow} Langzaam</button></div><div class="qbig" style="font-size:1.4rem">${esc(q[0])}</div>`,
      say: k === 0 ? full : null, options: order.map(x => x.o), correct: order.findIndex(x => x.i === q[2]), explain: q[1][q[2]], noRetry: true };
  });
}
function pickStory(p, w) {
  const open = STORIES.filter(s => s.w <= w + 1);
  if (!open.length) return null;
  const fresh = open.filter(s => !(p.stories || {})[s.id]);
  return pick(fresh.length ? fresh : open);
}
function toetsQs() {
  const all = Object.keys(DECKS).flatMap(deckItems), qs = [];
  weakest(all, 8).forEach(it => qs.push(qItem(it, all, "read")));
  shuffle(all).slice(0, 3).forEach(it => qs.push(qItem(it, all, "listen")));
  shuffle(all).slice(3, 6).forEach(it => qs.push(qItem(it, all, "reverse")));
  for (let i = 0; i < 4; i++) qs.push(qConj(pick(conjPool("all")), rnd(5)));
  ["small", "price", "time"].forEach(k => qs.push(qNum(k)));
  qs.push(...storyQs(pick(STORIES)).slice(0, 2));
  shuffle(buildable(all)).slice(0, 2).forEach(it => qs.push(qBuild(it)));
  return shuffle(qs.slice(0, -4)).concat(qs.slice(-4)).map(q => ({ ...q, noRetry: true }));
}
function buildMission(p) {
  const pl = planFor(p);
  const pool = [...(pl.decks || []).flatMap(deckItems), ...(pl.top || []).flatMap(topItems)];
  const base = pool.length >= 4 ? pool : allItems();
  const earlier = PLAN.slice(0, Math.min(pl.w, PLAN.length)).flatMap(x => [...(x.decks || []).flatMap(deckItems), ...(x.top || []).flatMap(topItems)]);
  const qs = [], focus = weakest(base, 8);
  let fi = 0;
  for (let i = 0; i < 7; i++) {
    if (pl.conj && i % 2 === 0) qs.push(qConj(pick(conjPool(pl.conj)), rnd(5)));
    else if (pl.num && i % 3 === 1) qs.push(qNum(pl.w === 9 ? pick(["small", "price", "big"]) : null));
    else qs.push(qItem(focus[fi++ % focus.length], base));
  }
  if (pl.w >= 2) qs[5] = qBuild(pick(buildable(base)));
  if (pl.w >= 1 && S.speakOn && SR) qs[3] = qSpeak(pick(speakable(base)));
  const revPool = earlier.length >= 4 ? earlier : allItems();
  const mine = (S.own || []).map(o => ({ id: "o:" + o.id, es: o.es, nl: o.nl }));
  weakest(revPool, mine.length ? 2 : 3).forEach(it => qs.push(qItem(it, revPool)));
  if (mine.length) qs.push(qItem(weakest(mine, 1)[0], [...mine, ...revPool]));
  if (pl.w >= 6 && !pl.conj) qs[qs.length - 1] = qConj(pick(conjPool("all")), rnd(5));
  const day = p.start ? daysBetween(p.start, dayKey()) : 0;
  if (pl.w >= 1 && day % 2 === 0) { const st = pickStory(p, pl.w); if (st) qs.splice(qs.length - 2, 2, ...storyQs(st).slice(0, 2)); }
  return qs;
}

/* ---------- oefenscherm (missie en spelletjes) ---------- */
let R = null; /* lopende sessie */
const stage = $("stage");
let popIgnore = false;
function openStage() { stage.hidden = false; document.body.style.overflow = "hidden"; try { if (!(history.state && history.state.st)) history.pushState({ st: 1 }, ""); } catch (e) {} }
function closeStage() { if (typeof rdStop === "function") rdStop(); stage.hidden = true; document.body.style.overflow = ""; try { if (history.state && history.state.st) { popIgnore = true; history.back(); } } catch (e) {} if (R && R.timer) clearInterval(R.timer); if (R && R.cd) clearTimeout(R.cd); R = null; qTok++; if (window.speechSynthesis) speechSynthesis.cancel(); render(); }

function startMission() {
  const p = P();
  if (!p.start) { p.start = dayKey(); save(); }
  const c = conceptToday(p);
  R = { kind: "mission", queue: buildMission(p), i: 0, ok: 0, n: 0, xp: 0, concept: c };
  openStage(); showConcept();
}
function showConcept() {
  const c = R.concept;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp"><span style="width:4%"></span></div></div>
  <div class="qwrap"><div class="concept pop"><span class="tag">Les van vandaag</span><h2>${c.t}</h2><p>${c.b}</p>
    ${c.ex.map(e => `<div class="exrow"><div><b>${esc(e[0])}</b><div class="muted">${esc(e[1])}</div></div>${sayBtn(e[0])}</div>`).join("")}
  </div><div style="margin-top:auto;padding-top:16px"><button class="big purple" data-act="go">Snap ik, aan de slag!</button></div></div>`;
}
function startGame(g) {
  const p = P();
  if (g === "match") return startMatch();
  const gen = {
    flits: () => { const pool = [...Object.keys(TOP).flatMap(topItems), ...Object.keys(DECKS).flatMap(deckItems).filter(x => x.es.length < 22), ...(S.own || []).map(o => ({ id: "o:" + o.id, es: o.es, nl: o.nl }))]; return qItem(pick(pool), pool, "read"); },
    vervoeg: () => qConj(pick(conjPool("all")), rnd(5)),
    getal: () => qNum(),
    luister: () => { const pool = Object.keys(DECKS).flatMap(deckItems); return qItem(pick(pool), pool, "listen"); },
    weetjes: () => { const q = drawQuiz(pick(["peru", "zam", "taal"]), 1)[0]; return { id: null, label: q.kind, prompt: `<div class="qbig" style="font-size:1.4rem">${esc(q.q)}</div>`, options: q.opts, correct: q.opts.indexOf(q.right), explain: q.right }; }
  }[g];
  R = { kind: "timed", game: g, gen, left: 60, ok: 0, n: 0, xp: 0, combo: 0, maxCombo: 0, q: gen() };
  openStage(); showQ();
  R.timer = setInterval(() => {
    if (!R) return;
    R.left--; const el = $("timer"); if (el) el.textContent = R.left;
    if (R.left <= 0) { clearInterval(R.timer); finish(); }
  }, 1000);
}
function startSet(kind, arg) {
  const p = P(); let queue, title, story = null;
  if (kind === "story") { story = STORIES.find(s => s.id === arg); queue = storyQs(story); title = story.t; }
  if (kind === "zinnen") { queue = shuffle(buildable(Object.keys(DECKS).flatMap(deckItems))).slice(0, 8).map(qBuild); title = "Zinnenbouwer"; }
  if (kind === "spreek") { queue = shuffle(speakable(Object.keys(DECKS).flatMap(deckItems))).slice(0, 6).map(qSpeak); title = "Spreek-studio"; }
  if (kind === "toets") { queue = toetsQs(); title = "Reisklaar-toets"; }
  R = { kind: "set", set: kind, story, title, queue, i: 0, ok: 0, n: 0, xp: 0 };
  openStage(); showQ();
}
function curQ() { return R.kind === "timed" ? R.q : R.queue[R.i]; }
function showQ() {
  const q = curQ();
  const top = R.kind === "timed"
    ? `<div class="combo">${R.combo >= 3 ? "Combo ×" + R.combo : ""}</div><div style="flex:1"></div><div class="small muted">${R.ok} goed</div><div class="timer" id="timer">${R.left}</div>`
    : `<div class="bar xp"><span style="width:${Math.round(R.i / R.queue.length * 100)}%"></span></div>`;
  let body;
  if (q.type === "build") {
    q.built = [];
    body = `<div class="buildans" id="ans"></div><div class="bank" id="bank">${q.bank.map((w, i) => `<button class="tok" data-tok="${i}">${esc(w)}</button>`).join("")}</div>
      <div style="margin-top:auto;padding-top:14px"><button class="big purple" data-act="check">Controleer</button></div>`;
  } else if (q.type === "speak") {
    body = `<div class="row" style="justify-content:center;margin:8px 0"><button class="play slow" data-say="${esc(q.target)}">${I.play} Hoor het voorbeeld</button></div>
      <button class="mic" data-act="mic" aria-label="Spreek in"><svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1a7 7 0 0 0 6-6.9z"/></svg></button>
      <div class="micstate" id="mic">Tik op de microfoon en zeg de zin in het Spaans</div>
      <div style="margin-top:auto;padding-top:14px;text-align:center"><button class="btn" data-act="skip">Kan nu niet praten, overslaan</button></div>`;
  } else body = `<div class="opts">${q.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join("")}</div>`;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button>${top}</div>
  <div class="qwrap"><div class="qlabel">${q.label}</div><div class="pop">${q.prompt}</div>${body}</div>`;
  if (q.say) speak(q.say);
}
function tapTok(b) {
  const q = curQ(); if (q.done) return;
  const ans = $("ans"), bank = $("bank");
  if (b.parentElement === bank) { ans.appendChild(b); speak(b.textContent); } else bank.appendChild(b);
}
function checkBuild() {
  const q = curQ(); if (q.done) return;
  const built = [...$("ans").children].map(b => b.textContent).join(" ");
  if (!built) return;
  const good = norm(built) === norm(q.answer);
  $("ans").classList.add(good ? "right" : "wrong");
  stage.querySelector('[data-act="check"]').remove();
  resolve(q, good);
}
let rec = null;
function listen() {
  const q = curQ(); if (q.done) return;
  const st = $("mic");
  if (!SR) { st.textContent = "Spreken werkt niet in deze browser. Probeer Safari op je iPhone of Chrome."; return; }
  try {
    if (window.speechSynthesis) speechSynthesis.cancel();
    rec = new SR(); rec.lang = voice && /^es/i.test(voice.lang) ? voice.lang : "es-MX"; rec.interimResults = false; rec.maxAlternatives = 3;
    stage.querySelector(".mic").classList.add("on"); st.textContent = "Ik luister…";
    rec.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript);
      const target = tokens(norm(q.target));
      const score = Math.max(...alts.map(a => { const h = tokens(norm(a)); return target.filter(w => h.includes(w)).length / target.length; }));
      st.innerHTML = `Ik hoorde: <b>${esc(alts[0])}</b>`;
      resolve(q, score >= 0.6);
    };
    rec.onerror = e => {
      stage.querySelector(".mic")?.classList.remove("on");
      if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) { st.textContent = "De microfoon mag hier niet gebruikt worden. In de GitHub-versie in Safari of Chrome werkt het wel. Ik sla spreken in de missie voortaan over (aan te zetten onder Ik)."; S.speakOn = false; save(); }
      else st.textContent = "Ik hoorde niets. Tik nog een keer op de microfoon.";
    };
    rec.onend = () => stage.querySelector(".mic")?.classList.remove("on");
    rec.start();
  } catch (err) { st.textContent = "De microfoon kon niet starten. Je kunt deze vraag overslaan."; }
}
function answer(i) {
  const q = curQ(); if (q.done) return;
  const good = i === q.correct;
  stage.querySelectorAll(".opt").forEach((b, j) => { if (j === q.correct) b.classList.add("right"); else if (j === i) b.classList.add("wrong", "shake"); });
  resolve(q, good);
}
function resolve(q, good) {
  q.done = true;
  const p = P();
  R.n++;
  if (q.id) p.boxes[q.id] = good ? Math.min(5, (p.boxes[q.id] || 0) + 1) : 0;
  if (good) { R.ok++; sGood(); } else sBad();
  if (q.after) setTimeout(() => speak(q.after), q.type === "speak" ? 300 : 0);
  if (R.kind === "timed") {
    R.combo = good ? R.combo + 1 : 0; R.maxCombo = Math.max(R.maxCombo, R.combo);
    if (good) R.xp += 5 * (R.combo >= 10 ? 3 : R.combo >= 5 ? 2 : 1);
    setTimeout(() => { if (!R || R.kind !== "timed" || R.left <= 0) return; R.q = R.gen(); showQ(); }, good ? 450 : 1100);
    return;
  }
  if (good) R.xp += q.type === "build" || q.type === "speak" ? 15 : 10;
  else if (!q.retry && !q.noRetry && R.kind === "mission") R.queue.push({ ...q, done: false, retry: true });
  const ch = pick(CHEERS);
  stage.querySelector(".qwrap").insertAdjacentHTML("afterend", `<div class="feedback ${good ? "good" : "bad"}">
    <div class="fbhead">${face(good)}<div><h3>${good ? esc(ch[0]) : "Bijna!"}</h3><p>${good ? esc(ch[1]) + " · " : "Goed is: "}<b>${esc(q.explain)}</b></p></div></div>
    <button class="big ${good ? "green" : "orange"}" data-act="next">Verder</button></div>`);
}
function skipQ() { const q = curQ(); if (q.done) return; q.done = true; if (rec) try { rec.abort(); } catch (e) {} next(); }
function next() {
  R.i++;
  if (R.i >= R.queue.length) return finish();
  showQ();
}
function finish() {
  const p = P(), today = dayKey();
  let title, extra = "";
  if (R.kind === "set") {
    const pct0 = R.n ? Math.round(R.ok / R.n * 100) : 0;
    R.xp += 20;
    if (R.set === "story") { p.stories = p.stories || {}; p.stories[R.story.id] = Math.max(p.stories[R.story.id] || 0, pct0); }
    if (R.set === "toets") { p.best.toets = Math.max(p.best.toets || 0, pct0); R.xp += 80; }
    title = R.set === "toets" ? (pct0 >= 80 ? "¡Listo para el Perú!" : "Bijna reisklaar!") : pct0 >= 80 ? "¡Excelente!" : "¡Buen trabajo!";
    extra = R.set === "toets" ? (pct0 >= 80 ? "Je hebt de reisklaar-toets gehaald. Je bent klaar voor Peru!" : "Bij 80% goed ben je reisklaar. Oefen nog wat en probeer het opnieuw.") : `${R.title} afgerond.`;
  } else if (R.kind === "mission") {
    const first = !p.days[today];
    R.xp += first ? 50 : 20; p.days[today] = true; p.missions++;
    title = first ? "¡Misión cumplida!" : "¡Otra vez, muy bien!";
    extra = first ? "Missie van vandaag gedaan. Morgen staat er een nieuwe klaar." : "Extra ronde gedaan: goed voor je geheugen.";
  } else {
    const best = p.best[R.game] || 0, rec = R.ok > best;
    if (rec) p.best[R.game] = R.ok;
    title = rec ? "¡Nuevo récord!" : "¡Se acabó el tiempo!";
    extra = rec ? `Nieuw record: ${R.ok} goed.` : `Je record is ${best}. Nog een keer?`;
    if (R.maxCombo >= 5) extra += ` Langste combo: ${R.maxCombo}.`;
  }
  const lvBefore = levelOf(p.xp); p.xp += R.xp; const lv = levelOf(p.xp); save();
  if (lv > lvBefore) extra += ` Je bent nu level ${lv}: ${LEVELS[lv - 1]}!`;
  const pct = R.n ? Math.round(R.ok / R.n * 100) : 0;
  if (R.timer) clearInterval(R.timer);
  stage.innerHTML = `<div class="qwrap endbox"><div class="${lv > lvBefore ? "dance" : ""}">${llama()}</div>
  ${lv > lvBefore ? `<div class="levelup"><div class="lvbadge">${lv}</div><div><b>Nieuw level!</b><span>${LEVELS[lv - 1]}</span></div></div>` : ""}
  <h2 class="display" style="font-size:2.3rem;margin-top:8px">${title}</h2><p class="muted">${esc(extra)}</p>
  <div class="endstats"><div><b data-count="${R.xp}">+0</b>XP</div><div><b>${pct}%</b>goed</div><div><b>${streak(p)}</b>${streak(p) === 1 ? "dag" : "dagen"} op rij</div></div>
  ${R.story ? `<div class="concept" style="text-align:left;margin-bottom:14px"><span class="tag">Wat ${esc(R.story.who)} zei</span>${R.story.s.map(x => `<div class="exrow"><b>${esc(x)}</b>${sayBtn(x)}</div>`).join("")}<p class="muted" style="margin:10px 0 0">${esc(R.story.nl)}</p></div>` : ""}
  <div style="margin-top:auto;display:grid;gap:10px">${R.kind === "timed" ? `<button class="big purple" data-act="again" data-game="${R.game}">Nog een keer</button>` : ""}${R.kind === "set" && R.set !== "story" ? `<button class="big purple" data-act="againset" data-set="${R.set}">Nog een keer</button>` : ""}<button class="big green" data-act="close">Klaar</button></div></div>`;
  sWin(); confetti(); countUp();
  R = { kind: "done", game: R.game };
}
function countUp() {
  const els = stage.querySelectorAll("[data-count]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  els.forEach(el => {
    const n = +el.dataset.count, t0 = performance.now();
    if (reduce) { el.textContent = "+" + n; return; }
    const step = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = "+" + Math.round(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
const face = happy => `<svg class="face" viewBox="0 0 60 60" aria-hidden="true"><g fill="#fff" stroke="#2a1700" stroke-width="2.5"><ellipse cx="21" cy="13" rx="4.5" ry="10" transform="rotate(-14 21 13)"/><ellipse cx="39" cy="13" rx="4.5" ry="10" transform="rotate(14 39 13)"/><ellipse cx="30" cy="35" rx="18" ry="16"/></g><ellipse cx="30" cy="43" rx="8" ry="6" fill="#f7dccb" stroke="#2a1700" stroke-width="2"/>${happy
  ? '<path d="M19 32q3.5-5 7 0M34 32q3.5-5 7 0" stroke="#2a1700" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M26 45q4 3.5 8 0" stroke="#2a1700" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="16" cy="39" r="3" fill="#ff9e8f"/><circle cx="44" cy="39" r="3" fill="#ff9e8f"/>'
  : '<circle cx="23" cy="32" r="2.6" fill="#2a1700"/><circle cx="37" cy="32" r="2.6" fill="#2a1700"/><path d="M26 47q4-3 8 0" stroke="#2a1700" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M41 35q2.5 4 0 6.5q-2.5-2.5 0-6.5z" fill="#5aa9e6"/>'}</svg>`;
/* koppelspel */
function startMatch() {
  const pool = shuffle(Object.keys(TOP).flatMap(topItems));
  R = { kind: "match", rounds: [pool.slice(0, 5), pool.slice(5, 10), pool.slice(10, 15)], r: 0, t0: Date.now(), ok: 0, n: 0, xp: 0, sel: null, left: 5 };
  openStage(); showMatch();
}
function showMatch() {
  const set = R.rounds[R.r];
  const es = shuffle(set.map(x => ({ id: x.id, t: x.es, s: "es" }))), nl = shuffle(set.map(x => ({ id: x.id, t: x.nl, s: "nl" })));
  R.left = 5; R.sel = null;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp"><span style="width:${R.r * 33}%"></span></div><div class="small muted">Ronde ${R.r + 1}/3</div></div>
  <div class="qwrap"><div class="qlabel">Tik de paren aan: Spaans en Nederlands</div><div class="match">
  ${es.map((a, i) => `<button class="opt" data-m="${a.id}" data-s="es" data-t="${esc(a.t)}">${esc(a.t)}</button><button class="opt" data-m="${nl[i].id}" data-s="nl">${esc(nl[i].t)}</button>`).join("")}
  </div></div>`;
}
function tapMatch(b) {
  if (b.classList.contains("gone")) return;
  if (b.dataset.s === "es") speak(b.dataset.t);
  if (!R.sel) { R.sel = b; b.classList.add("sel"); return; }
  if (R.sel === b) { b.classList.remove("sel"); R.sel = null; return; }
  if (R.sel.dataset.s === b.dataset.s) { R.sel.classList.remove("sel"); R.sel = b; b.classList.add("sel"); return; }
  const a = R.sel; R.sel = null; a.classList.remove("sel"); R.n++;
  if (a.dataset.m === b.dataset.m) {
    R.ok++; R.xp += 4; sGood(); a.classList.add("right"); b.classList.add("right");
    const p = P(); p.boxes[a.dataset.m] = Math.min(5, (p.boxes[a.dataset.m] || 0) + 1);
    setTimeout(() => { a.classList.add("gone"); b.classList.add("gone"); }, 250);
    if (--R.left === 0) setTimeout(() => { R.r++; if (R.r < 3) showMatch(); else finishMatch(); }, 450);
  } else { sBad(); a.classList.add("shake"); b.classList.add("shake"); setTimeout(() => { a.classList.remove("shake"); b.classList.remove("shake"); }, 400); }
}
function finishMatch() {
  const p = P(), sec = Math.round((Date.now() - R.t0) / 1000), best = p.best.match || 0, rec = !best || sec < best;
  if (rec) p.best.match = sec;
  R.xp += 20; p.xp += R.xp; save();
  stage.innerHTML = `<div class="qwrap endbox"><div>${llama("#12a594")}</div><h2 class="display" style="font-size:2.3rem;margin-top:8px">${rec ? "¡Nuevo récord!" : "¡Listo!"}</h2>
  <p class="muted">15 paren in ${sec} seconden.${rec ? "" : ` Je record is ${best} seconden.`}</p>
  <div class="endstats"><div><b>+${R.xp}</b>XP</div><div><b>${R.n ? Math.round(R.ok / R.n * 100) : 0}%</b>raak</div><div><b>${sec}s</b>tijd</div></div>
  <div style="margin-top:auto;display:grid;gap:10px"><button class="big purple" data-act="again" data-game="match">Nog een keer</button><button class="big green" data-act="close">Klaar</button></div></div>`;
  sWin(); confetti(); R = { kind: "done", game: "match" };
}

stage.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || !R) return;
  if (b.dataset.say !== undefined) return;
  const act = b.dataset.act;
  if (act === "close") return stageBack();
  if (b.dataset.wlhide) { const w = stage.querySelector(".wlwrap"); const on = w.classList.toggle("hidenl"); b.textContent = on ? "Toon vertaling" : "Verberg vertaling"; b.setAttribute("aria-pressed", on); return; }
  if (act === "go") return showQ();
  if (act === "next") { if (rec) try { rec.abort(); } catch (e) {} return next(); }
  if (act === "again") { const g = b.dataset.game; return startGame(g); }
  if (b.dataset.m) return tapMatch(b);
  if (b.dataset.tok !== undefined) return tapTok(b);
  if (act === "check") return checkBuild();
  if (act === "mic") return listen();
  if (act === "skip") return skipQ();
  if (act === "againset") return startSet(b.dataset.set);
  if (b.dataset.opt !== undefined) answer(+b.dataset.opt);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("show").hidden) { $("show").hidden = true; return; }
  if (stage.hidden || !R) return;
  if (["1","2","3","4"].includes(e.key) && stage.querySelector(".opt[data-opt]")) { const q = curQ(); if (q && !q.done) answer(+e.key - 1); }
  if (e.key === "Enter") { const n = stage.querySelector('[data-act="next"],[data-act="go"]'); if (n) n.click(); }
  if (e.key === "Escape") closeStage();
});

/* ---------- schermen ---------- */
let cur = "home", sub = null;
window.addEventListener("popstate", () => {
  if (popIgnore) { popIgnore = false; return; }
  if (!stage.hidden) { stageBack(); if (!stage.hidden) try { history.pushState({ st: 1 }, ""); } catch (e) {} return; }
  if (sub) { sub = null; render(); scrollTo(0, 0); return; }
  if (cur === "me") { cur = "home"; render(); scrollTo(0, 0); }
  else if (cur === "trips") { cur = "reis"; render(); scrollTo(0, 0); }
});
const pushView = () => { try { if (!(history.state && history.state.v)) history.pushState({ v: 1 }, ""); } catch (e) {} };
const GAMES = [
  { id: "flits", t: "Woordflits", d: "60 sec · kies de betekenis", c: "var(--coral)" },
  { id: "match", t: "Koppelen", d: "15 paren, zo snel mogelijk", c: "var(--teal)" },
  { id: "vervoeg", t: "Vervoeg-race", d: "60 sec · juiste vorm", c: "var(--purple2)" },
  { id: "getal", t: "Getallen-race", d: "60 sec · prijzen en tijden", c: "var(--orange)" },
  { id: "luister", t: "Luister-race", d: "60 sec · alleen je oren", c: "var(--blue)" },
  { id: "weetjes", t: "Weetjes-quiz", d: "60 sec · Peru, Zuid-Amerika en taal", c: "var(--purple)" }
];
const bestTxt = g => { const b = P().best[g]; return b ? (g === "match" ? `record ${b}s` : `record ${b}`) : "nog geen record"; };
const gameTiles = list => `<div class="tiles">${list.map(g => `<button class="tile" style="background:${g.c};color:${ink(g.c)}" data-game="${g.id}">${gIcon(g.id)}<div><h3>${g.t}</h3><small>${g.d}</small></div><span class="best">${bestTxt(g.id)}</span></button>`).join("")}</div>`;

function routeHtml(p) {
  const w = weekIndex(p);
  return `<div class="card span"><div class="row" style="justify-content:space-between"><b>Jouw route naar Peru</b><span class="small muted">${w >= PLAN.length ? "route voltooid" : `stap ${w + 1} van ${PLAN.length} · ±${stepDays(p)} dagen per stap`}</span></div>
  <div class="route" id="route" tabindex="0" aria-label="Route van ${PLAN.length} stappen naar Peru">${PLAN.map((x, i) => { const st = i < w ? "done" : i === w ? "cur" : "todo"; return `<div class="rnode ${st}">${st === "cur" ? `<div class="rme">${face(true)}</div>` : ""}<div class="rdot">${st === "done" ? "✓" : i + 1}</div><div class="rlabel">${esc(x.t)}</div></div>`; }).join("")}<div class="rnode goal"><div class="rdot">${I.plane}</div><div class="rlabel">Peru!</div></div></div></div>`;
}
function tripNowHtml() {
  const tk = tripToday(), dn = daysBetween(S.depart, tk) + 1, ph = phrasesFor(tk);
  return `<div class="card span tripnow"><span class="tag2">Reismodus${S.previewTrip && dayKey() < S.depart ? " · voorbeeld" : ""}</span>
  <h2>Dag ${dn} in ${esc(PK().land)}</h2><div class="muted small">${esc(fmtDate(tk, { weekday: "long", day: "numeric", month: "long" }))}</div>
  ${ph.day ? `<h3 style="margin:12px 0 2px">${esc(ph.day.title || ph.day.place)}</h3>${ph.day.place && ph.day.title ? `<div class="muted small">${esc(ph.day.place)}</div>` : ""}${(ph.day.items || []).length ? `<ul class="ditems">${ph.day.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${ph.day.stay ? `<div class="small" style="margin-top:6px">Slapen: <b>${esc(ph.day.stay)}</b></div>` : ""}` : `<p class="muted small">Voor deze dag staat nog niets in het schema.</p>`}
  ${ph.bk.map(bookMini).join("")}
  ${(() => { const f = ph.day ? factsFor(ph.day) : []; return f.length ? `<div class="fact"><b>Wist je dat?</b> ${esc(f[hashStr(tk) % f.length])}</div>` : ""; })()}
  ${PK().opdrachten.length ? `<h3 style="margin:16px 0 4px">Opdrachten van vandaag</h3>${tasksHtml(tk)}` : ""}
  ${PK().taal === "es" ? `<h3 style="margin:16px 0 4px">Handig vandaag</h3>${ph.rows.map(r => srow(r)).join("")}` : PK().zinnen.length ? `<h3 style="margin:16px 0 4px">Handig vandaag</h3>${(() => { const all = PK().zinnen.flatMap(c => c.rows); const st = hashStr(tk) % all.length; return [0, 1, 2, 3].map(i => all[(st + i) % all.length]).filter((r, i, a) => a.indexOf(r) === i).map(zrow).join(""); })()}` : ""}
  <div class="row" style="margin-top:12px"><button class="btn" data-view="spiek">Spiekbrief</button><button class="btn" data-view="reis">Reisschema</button><button class="btn" data-rz="nood">Noodkaart</button><button class="btn" data-duel="bingo">Bingo</button><button class="btn" data-duel="rit">Spot het</button></div></div>`;
}
function viewHome() {
  const p = P(), today = dayKey(), done = !!p.days[today], lv = levelOf(p.xp), pl = planFor(p);
  const toGo = daysBetween(today, S.depart), started = p.start || today;
  const total = Math.max(1, daysBetween(started, S.depart)), pctTrip = Math.min(100, Math.max(3, Math.round(daysBetween(started, today) / total * 100)));
  const lo = need(lv), hi = need(lv + 1), pctXp = lv >= LEVELS.length ? 100 : Math.round((p.xp - lo) / (hi - lo) * 100);
  const ch = CHEERS[daysBetween("2026-01-01", today) % CHEERS.length];
  const monday = addDays(today, -((parseDay(today).getDay() + 6) % 7));
  const wk = ["Ma","Di","Wo","Do","Vr","Za","Zo"].map((d, i) => { const k = addDays(monday, i); return `<div>${d}<b class="${p.days[k] ? "done" : ""} ${k === today ? "today" : ""}">${p.days[k] ? "✓" : parseDay(k).getDate()}</b></div>`; }).join("");
  const c = conceptToday(p), cs = checkStats(), es = isEs(), zs = PK().zinnen.flatMap(x => x.rows), zb = zs.length ? zs[daysBetween("2026-01-01", today) % zs.length] : null;
  const needBackup = (p.xp > 0 || S.trip.bookings.length || S.trip.days.length) && (!S.lastBackup || daysBetween(S.lastBackup, today) > 14);
  return `<section class="hero"><div class="herorow"><div>
      <div class="sub">${PK().taal === "es" ? "¡Hola" : "Hoi"}, ${esc(p.name)}!</div><h1>${esc(PK().titel)}</h1>
      ${es ? `<div class="bubble">${esc(ch[0])}<i>${esc(ch[1])}</i></div>` : zb ? `<div class="bubble">${esc(zb[0])}<i>${esc(zb[1] || "")}</i></div>` : ""}</div><div class="bob">${mascot()}</div></div>
    ${es ? `<div class="stats"><span class="pill">${I.flame}${streak(p)} ${streak(p) === 1 ? "dag" : "dagen"}</span><span class="pill">${I.star}${p.xp} XP</span><span class="pill">Level ${lv} · ${LEVELS[lv - 1]}</span>${p.best.toets >= 80 ? `<span class="pill">Reisklaar</span>` : ""}</div>` : `<div class="stats"><span class="pill">${I.plane}${esc(fmtDate(S.depart, { day: "numeric", month: "long", year: "numeric" }))}</span><span class="pill">${esc(curRec().naam)}</span></div>`}
  </section><div class="stripe"></div>${pinBanner()}
  <div class="homegrid">
  ${inTrip() ? tripNowHtml() : ""}
  ${es ? `<div class="card mission span ${done ? "done" : ""}">
    <span class="tag">${pl.w >= PLAN.length ? "Herhalen · alles door elkaar" : `Stap ${pl.w + 1} van ${PLAN.length} · ${esc(pl.t)}`}</span>
    <h2>${done ? "Missie gedaan!" : "Missie van vandaag"}</h2>
    <p style="margin:6px 0 14px;font-weight:700">${done ? "Je streak is veilig. Zin in meer? Een extra ronde geeft ook XP." : `Ongeveer 5 minuten: één mini-les (<i>${esc(c.t)}</i>) en 10 vragen${pl.w >= 1 ? ", met luisteren, zinnen bouwen en spreken" : ""}.`}</p>
    <button class="big ${done ? "white" : "dark"}" data-start="mission">${done ? "Extra ronde" : "Start missie"}</button>
  </div>
  ${routeHtml(p)}` : ""}
  ${inTrip() || !es ? "" : (() => { const q = qOfDay(); return `<div class="card span factday"><b>Vraag van de dag</b><p>${esc(q[0])}</p><details><summary class="btn" style="display:inline-block">Toon het antwoord</summary><p style="margin-top:10px"><b>${esc(q[1])}</b>${q[5] ? `. ${esc(q[5])}` : ""}</p></details><button class="btn" data-duel="quiz" style="margin-top:10px">Speel de quiz samen</button></div>`; })()}
  ${es && pl.final ? `<div class="card span" style="background:#2a1700;color:var(--yellow);border:0"><h2>Reisklaar-toets</h2><p style="margin:6px 0 12px">${p.best.toets >= 80 ? `Gehaald met ${p.best.toets}%. ¡Listo para el Perú!` : "Laatste stap! Haal 80% op de toets van 25 vragen en je bent reisklaar."}</p><button class="big" style="background:var(--yellow);color:#2a1700" data-set="toets">${p.best.toets ? "Opnieuw doen" : "Start de toets"}</button></div>` : ""}
  ${es ? `<div class="card"><div class="week">${wk}</div></div>` : ""}
  <div class="card countdown"><div class="num">${Math.max(0, toGo)}</div><div style="flex:1"><b>${toGo > 0 ? `dagen tot ${esc(PK().land)}` : PK().taal === "es" ? "¡Buen viaje!" : "Goede reis!"}</b><div class="bar" style="margin-top:8px"><span style="width:${pctTrip}%"></span></div><div class="small muted" style="margin-top:4px">Vertrek ${parseDay(S.depart).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })} · <button class="linkbtn" data-rz="trips">Mijn reizen</button></div></div></div>
  ${clockHtml()}
  <button class="card reiscard" data-view="reis"><div class="row" style="justify-content:space-between"><b>Reisvoorbereiding</b><span class="small muted">${cs.done}/${cs.all} geregeld</span></div><div class="bar" style="margin-top:8px"><span style="width:${Math.round(cs.done / Math.max(1, cs.all) * 100)}%"></span></div>${cs.next ? `<div class="small" style="margin-top:6px">Volgende: <b>${esc(cs.next.t)}</b> <span class="muted">(vóór ${esc(fmtDate(cs.next.due, { day: "numeric", month: "short" }))})</span></div>` : ""}</button>
  ${es ? `<div class="card"><div class="row" style="justify-content:space-between"><b>Level ${lv} · ${LEVELS[lv - 1]}</b><span class="small muted">${lv >= LEVELS.length ? "max level!" : `nog ${hi - p.xp} XP tot ${LEVELS[lv]}`}</span></div><div class="bar xp" style="margin-top:8px"><span style="width:${pctXp}%"></span></div></div>` : PK().zinnen.length ? `<button class="card reiscard" data-view="spiek"><b>${esc(PK().taalnaam || "Handige zinnen")}</b><div class="small" style="margin-top:4px">${PK().zinnen.reduce((n, c) => n + c.rows.length, 0)} zinnen om te horen en na te zeggen, in de spiekbrief.</div></button>` : ""}
  ${needBackup ? `<button class="card span reiscard nudge" data-view="me"><b>Maak even een back-up</b><div class="small">Je voortgang staat alleen op dit apparaat. Met een back-up raak je niets kwijt als je telefoon het wist of als je een nieuwe krijgt.</div></button>` : ""}
  ${!inTrip() && nextPlan() && toGo > 0 ? `<button class="card reiscard" data-rz="gplan"><b>Nu als eerste boeken</b><div class="small" style="margin-top:4px">${esc(nextPlan().t)}</div><div class="small muted" style="margin-top:4px">Bekijk het boekplan en vergelijk aanbieders</div></button>` : ""}
  <button class="autoentry span" data-rz="auto"><b>🚗 Automodus</b><span>Voor in de auto: alles voorgelezen, donker scherm</span></button>
  <div class="span"><div class="pad"><h3>Snel een spelletje</h3></div>${es ? gameTiles(GAMES.slice(0, 2)) : `<div class="tiles">${DUELS.filter(g => g.id === "rit" || g.id === "wjn").map(g => `<button class="tile" style="background:${g.c};color:${ink(g.c)}" data-duel="${g.id}">${gIcon(g.id)}<div><h3>${g.t}</h3><small>${g.d}</small></div><span class="best">samen</span></button>`).join("")}</div>`}</div>
  </div>`;
}
const SETS = [
  { id: "zinnen", t: "Zinnenbouwer", d: "8 zinnen in de goede volgorde", c: "var(--green)" },
  { id: "spreek", t: "Spreek-studio", d: "6 zinnen hardop zeggen", c: "var(--purple)" },
  { id: "toets", t: "Reisklaar-toets", d: "25 vragen · haal 80%", c: "#2a1700" }
];
function viewPlay() {
  const p = P(), st = p.stories || {};
  return `<section class="hero lite" style="background:var(--coral)"><div class="herodeco">${llama("#ffc531")}</div><h1>Spelen</h1><div class="sub">Spelletjes voor onderweg: samen als team, zonder haast. Alles werkt zonder internet.</div></section><div class="stripe"></div>
  <div class="jump"><button data-jump="sp-myst" style="background:#2b1540;color:#ffc531">Mysteriekamer</button><button data-jump="sp-samen" style="background:var(--purple2);color:#fff">Samen spelen</button><button data-jump="sp-lijst" style="background:var(--teal);color:#1d1030">Woordenlijsten</button><button data-jump="sp-klok" style="background:var(--coral);color:#1d1030">Alleen oefenen</button><button data-jump="sp-verhaal" style="background:var(--green);color:#1d1030">Verhaaltjes</button></div>
  ${mystBlock()}
  <div class="pad" id="sp-samen"><h3 class="sech">${pIcon("llama")} Samen spelen op één telefoon</h3><p class="small muted" style="margin-top:-4px">Jullie spelen als team en verdienen samen sterren. ${duelRecord()}</p></div>
  <div class="tiles">${DUELS.filter(g => g.id !== "reisq" || Object.keys(RQ()).length).map(g => `<button class="tile" style="background:${g.c};color:${ink(g.c)}" data-duel="${g.id}">${gIcon(g.id)}<div><h3>${g.t}</h3><small>${g.d}</small></div><span class="best">${g.id === "bingo" ? `${bingoLines()} ${bingoLines() === 1 ? "lijn" : "lijnen"}` : g.id === "rit" ? (S.rit ? `${ritLines()} ${ritLines() === 1 ? "rij" : "rijen"}` : "samen") : g.id === "wjn" ? "uit het dagboek" : tileRec(g.id)}</span></button>`).join("")}</div>
  <div class="pad" id="sp-lijst"><h3 class="sech">${pIcon("chullo")} Woordenlijsten om voor te bereiden</h3><p class="small muted" style="margin-top:-4px">Bekijk de woorden van de spellen alvast. Tik op een Spaans woord om het te horen.</p></div>
  <div class="wlchips">${WLISTS.map(l => `<button class="wlchip" data-wl="${l.id}" style="--c:${l.c}">${gIcon("lijst")}${esc(l.t)}</button>`).join("")}</div>
  <div class="pad" id="sp-klok"><h3 class="sech">${pIcon("condor")} Alleen oefenen</h3><p class="small muted" style="margin-top:-4px">Korte rondes voor jezelf, om je Spaans te trainen.</p></div>
  ${gameTiles(GAMES)}
  <div class="pad"><h3 class="sech">${pIcon("chakana")} Zelf maken en zeggen</h3></div>
  <div class="tiles">${SETS.map(g => `<button class="tile" style="background:${g.c};color:${ink(g.c)}" data-set="${g.id}">${gIcon(g.id)}<div><h3>${g.t}</h3><small>${g.d}</small></div><span class="best">${g.id === "toets" ? (p.best.toets ? `beste ${p.best.toets}%${p.best.toets >= 80 ? " · reisklaar" : ""}` : "nog niet gedaan") : g.id === "spreek" && !SR ? "niet in deze browser" : "+XP"}</span></button>`).join("")}</div>
  <div class="pad" id="sp-verhaal"><h3 class="sech">${pIcon("flute")} Luisterverhaaltjes</h3><p class="muted" style="margin-top:0">Een gids, chauffeur of verkoper vertelt iets. Luister en beantwoord drie vragen. Daarna zie je wat er gezegd werd.</p></div>
  <div class="card" style="padding:6px 16px">${STORIES.map(s => `<button class="storyrow" data-story="${s.id}"><span><b>${esc(s.t)}</b><small>${esc(s.who)}</small></span><span class="best2 ${st[s.id] >= 80 ? "ok" : ""}">${st[s.id] !== undefined ? st[s.id] + "%" : "nieuw"}</span></button>`).join("")}</div>`;
}

/* lijstjes om te stampen */
const LISTS = {}; let ln = 0;
function list(rows, opts = {}) {
  const id = "l" + (++ln); LISTS[id] = rows.map(r => r[0]);
  return `<div id="${id}"><div class="tools"><button class="btn" data-all="${id}">▶ Hoor alles</button><button class="btn" data-stop="1">■ Stop</button><button class="btn" data-hidecol="${id}" data-c="0">Verberg Spaans</button><button class="btn" data-hidecol="${id}" data-c="1">Verberg Nederlands</button></div>
  <table>${rows.map(r => `<tr><td data-c="0"><b>${esc(r[0])}</b></td><td data-c="1">${esc(r[1])}</td><td style="width:52px">${sayBtn(r[0])}</td></tr>`).join("")}</table></div>`;
}
function chips(items, id) {
  LISTS[id] = items.map(x => x[0]);
  return `<div class="tools"><button class="btn" data-all="${id}">▶ Hoor alles</button><button class="btn" data-stop="1">■ Stop</button><button class="btn" data-hidenl="${id}">Verberg vertaling</button></div>
  <div class="chips" id="${id}">${items.map(x => `<button class="chip" data-say="${esc(x[0])}" data-reveal="1"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></button>`).join("")}</div>`;
}
const exCard = c => `<div class="card"><h3 style="margin-top:0">${c.t}</h3><p>${c.b}</p>${c.ex.map(e => `<div class="exrow"><div><b>${esc(e[0])}</b><div class="muted">${esc(e[1])}</div></div>${sayBtn(e[0])}</div>`).join("")}</div>`;

const LEARN = [
  { id: "verbs", t: "Werkwoorden", d: "Zo werkt vervoegen", c: "var(--purple2)" },
  { id: "top", t: "Top-woorden", d: "Ruim 100 woorden die je overal hoort", c: "var(--coral)" },
  { id: "nums", t: "Getallen & tijd", d: "Tikken en luisteren", c: "var(--teal)" },
  { id: "gram", t: "Grammatica", d: "De logica in mini-lessen", c: "var(--orange)" },
  { id: "pron", t: "Uitspraak", d: "Klanken en klemtoon", c: "var(--blue)" },
  { id: "lists", t: "Woordenlijsten", d: "Per reissituatie", c: "var(--green)" }
];
function viewLearn() {
  if (!sub) return `<section class="hero lite" style="background:var(--teal)"><h1>Leren</h1><div class="sub">Eerst snappen en stampen, dan oefenen. Tik op een woord om het te horen.</div></section><div class="stripe"></div>
    <div class="tiles">${LEARN.map(l => `<button class="tile" style="background:${l.c};color:${ink(l.c)}" data-sub="${l.id}"><h3>${l.t}</h3><small>${l.d}</small></button>`).join("")}</div>`;
  const L = LEARN.find(l => l.id === sub);
  return `<section class="learnhead ${ink(L.c) === "#fff" ? "" : "lite"}" style="background:${L.c}"><button class="back" data-sub="">← Leren</button><h1 style="font-size:2rem">${L.t}</h1></section><div class="stripe"></div><div class="pad">${({ verbs: learnVerbs, top: learnTop, nums: learnNums, gram: learnGram, pron: learnPron, lists: learnLists })[sub]()}</div>`;
}
let verb = "hablar", hideForms = false, deckSel = "overleven";
function conjRows(inf) {
  const f = forms(inf), boot = IRREGULAR[inf] && IRREGULAR[inf][1] === "boot";
  LISTS.verb = f.map((x, i) => `${who(i)} ${x}`);
  return `<div class="conjgrid">${f.map((x, i) => `<div class="conjrow ${boot && i !== 3 ? "boot" : ""} ${hideForms ? "hid" : ""}" data-reveal-row="1"><div class="who p${i}">${esc(PERSONS[i][0])}<small>${esc(PERSONS[i][1])}</small></div><div class="form">${colorForm(inf, i)}</div>${sayBtn(`${who(i)} ${x}`)}</div>`).join("")}</div>`;
}
function learnVerbs() {
  const ex = ["hablar", "comer", "vivir"];
  const opts = `<optgroup label="Regelmatig">${REGULAR.map(r => `<option value="${r[0]}" ${r[0] === verb ? "selected" : ""}>${r[0]} · ${esc(r[1])}</option>`).join("")}</optgroup><optgroup label="Onregelmatig">${Object.keys(IRREGULAR).map(k => `<option value="${k}" ${k === verb ? "selected" : ""}>${k} · ${esc(IRREGULAR[k][0])}</option>`).join("")}</optgroup>`;
  const irr = Object.entries(IRREGULAR);
  LISTS.irr = irr.map(([k, v]) => `${k}: ${v[2].join(", ")}`);
  const kind = IRREGULAR[verb] ? { boot: "Laarswerkwoord: de klinker verandert, behalve bij nosotros.", go: "-go club: alleen de ik-vorm is raar.", eigen: "Helemaal eigen: uit je hoofd leren." }[IRREGULAR[verb][1]] : `Regelmatig: stam <b>${esc(verb.slice(0, -2))}-</b> + de uitgang van -${verb.slice(-2)}.`;
  return `<h3>1 · Het einde vertelt wie het doet</h3>
  <p>Elke persoon heeft een eigen kleur. Die kleur zie je overal in de app terug. Haal <b>-ar</b> van <i>hablar</i> af en plak de uitgang erachter.</p>
  <div class="card" style="margin:0"><div class="diagram"><span class="stem">habl</span><span>+</span><div class="ends">${ENDINGS.ar.map((e, i) => `<span class="bg${i}">-${e} &nbsp;<small style="font-family:Nunito;font-weight:700">${esc(PERSONS[i][0])}</small></span>`).join("")}</div></div></div>
  <h3>2 · Drie groepen naast elkaar</h3>
  <p>Bij <i>-ar</i> draait alles om de <b>a</b>, bij <i>-er</i> en <i>-ir</i> om de <b>e</b>. Alleen de wij-vorm verschilt: <i>comemos</i> tegenover <i>vivimos</i>.</p>
  <div class="three">${ex.map(v => `<div><div class="h">${v}</div><div class="f">${forms(v).map((_, i) => colorForm(v, i)).join("<br>")}</div></div>`).join("")}</div>
  <h3>3 · Stamp een werkwoord</h3>
  <div class="row"><select id="verbSel" aria-label="Kies een werkwoord">${opts}</select></div>
  <div class="explain">${kind}</div>
  <div class="tools"><button class="btn" data-all="verb">▶ Hoor het rijtje</button><button class="btn ${hideForms ? "on" : ""}" data-act2="hideforms">${hideForms ? "Toon vormen" : "Verberg vormen"}</button></div>
  ${conjRows(verb)}
  <h3>4 · Laarswerkwoorden</h3>
  <p>Bij <i>querer, poder, dormir, empezar, volver</i> en <i>pedir</i> verandert de klinker in de stam (e → <b>ie</b>, o → <b>ue</b>, e → <b>i</b>). De rijen met een gekleurde rand vormen samen een laars. Alleen <i>nosotros</i> valt erbuiten.</p>
  ${(() => { const keep = hideForms; hideForms = false; const h = conjRows("querer"); hideForms = keep; LISTS.verb = forms(verb).map((x, i) => `${who(i)} ${x}`); return h; })()}
  <h3>5 · De -go club</h3>
  <p>Bij deze werkwoorden eindigt alleen de ik-vorm op -go.</p>
  ${chips([["tengo","ik heb"],["hago","ik doe"],["vengo","ik kom"],["digo","ik zeg"],["salgo","ik vertrek"],["pongo","ik leg"]], "go")}
  <h3>6 · Alle onregelmatige in één overzicht</h3>
  <div class="tools"><button class="btn" data-all="irr">▶ Hoor alles</button><button class="btn" data-stop="1">■ Stop</button><button class="btn" data-hideirr="1">Verberg vormen</button></div>
  <div class="scroll" tabindex="0" aria-label="Tabel onregelmatige werkwoorden"><table id="irrT"><tr><th>werkwoord</th>${PERSONS.map((p, i) => `<th class="p${i}">${esc(p[0].split(" / ")[0])}</th>`).join("")}</tr>
  ${irr.map(([k, v]) => `<tr><td><b>${k}</b><br><span class="small muted">${esc(v[0])}</span></td>${v[2].map((f, i) => `<td class="frm">${esc(f)}</td>`).join("")}</tr>`).join("")}</table></div>
  <h3>7 · Twee trucs met één werkwoord</h3>
  ${exCard(CONCEPTS.iraa)}
  ${exCard(CONCEPTS.verleden)}`;
}
function learnTop() {
  return `<div class="explain">Dit zijn de woorden die steeds terugkomen. Leer per groep: luister eerst, verberg dan de vertaling en tik op een woord om jezelf te overhoren.</div>
  ${Object.entries(TOP).map(([k, g]) => `<h3>${g.name}</h3>${chips(g.items, "top-" + k)}`).join("")}`;
}
function learnNums() {
  const grid = arr => `<div class="numgrid">${arr.map(n => `<button data-say="${words(n)}"><span>${n}</span><small>${words(n)}</small></button>`).join("")}</div>`;
  return `<h3>0 tot 30: elk getal een eigen woord</h3><p>Deze moet je echt stampen. Tik erop en zeg ze na.</p>${grid(Array.from({ length: 31 }, (_, i) => i))}
  <h3>Tientallen</h3><p>Vanaf 31: tiental + <b>y</b> + eenheid. Pas op met <b>sesenta</b> (60) en <b>setenta</b> (70).</p>${grid([30, 35, 40, 47, 50, 60, 70, 80, 90, 99])}
  <h3>Honderden en duizend</h3><p>100 precies is <i>cien</i>, daarboven <i>ciento</i>. Onthoud de afwijkers 500, 700 en 900.</p>${grid([100, 120, 200, 300, 500, 700, 900, 1000, 1500, 2000])}
  ${exCard(CONCEPTS.prijzen)}${exCard(CONCEPTS.klok)}
  <h3>Dagen</h3>${chips([["lunes","maandag"],["martes","dinsdag"],["miércoles","woensdag"],["jueves","donderdag"],["viernes","vrijdag"],["sábado","zaterdag"],["domingo","zondag"],["hoy","vandaag"],["mañana","morgen"],["ayer","gisteren"]], "dagen")}`;
}
function learnGram() {
  LISTS.lid = ["el río, la montaña", "los ríos, las montañas", "un mono, una llama", "unos días, unas horas"];
  return `<div class="explain">Elke kaart is een mini-les. Dezelfde lessen komen ook voorbij in je dagelijkse missie.</div>
  <h3>Wie is wie</h3>${list([["yo","ik"],["tú","jij"],["usted","u (veel gebruikt in Peru)"],["él / ella","hij / zij"],["nosotros","wij"],["ustedes","jullie (in Peru nooit vosotros)"],["ellos / ellas","zij"]])}
  <h3>El, la, los, las</h3>
  <div class="scroll"><table><tr><th></th><th>mannelijk</th><th>vrouwelijk</th></tr><tr><td>de</td><td>el río</td><td>la montaña</td></tr><tr><td>de (meervoud)</td><td>los ríos</td><td>las montañas</td></tr><tr><td>een</td><td>un mono</td><td>una llama</td></tr><tr><td>een paar</td><td>unos días</td><td>unas horas</td></tr></table></div>
  <div class="tools" style="margin-top:8px"><button class="btn" data-all="lid">▶ Hoor alles</button></div>
  ${["serestar", "geslacht", "vragen", "gustar", "ontkennen", "usted", "verklein"].map(k => exCard(CONCEPTS[k])).join("")}`;
}
function learnPron() {
  return PRON.map(([t, d, ws]) => `<div class="card" style="margin:12px 0"><h3 style="margin:0 0 4px">${esc(t)}</h3><p class="muted" style="margin:0 0 10px">${esc(d)}</p><div class="chips">${ws.map(w => `<button class="chip" data-say="${esc(w)}"><b>${esc(w)}</b></button>`).join("")}</div></div>`).join("") + exCard(CONCEPTS.klemtoon);
}
function learnLists() {
  return `<div class="tools" style="margin-top:14px">${Object.entries(DECKS).map(([k, d]) => `<button class="btn ${k === deckSel ? "on" : ""}" data-deck="${k}">${d.name}</button>`).join("")}</div>
  <div class="explain">Leer 5 tot 8 regels tegelijk. Verberg daarna het Nederlands: begrijp je het? Verberg dan het Spaans en zeg het hardop. Tik op een grijs vakje om te spieken.</div>
  ${list(DECKS[deckSel].items)}`;
}

function viewMe() {
  const p = P(), lv = levelOf(p.xp), learned = Object.values(p.boxes).filter(b => b >= 3).length;
  const good = voices.some(v => vq(v) >= 2);
  return `<section class="hero" style="background:var(--purple2)"><button class="back" data-view="home">← Terug</button><h1>Ik</h1><div class="sub">Profiel, voortgang en instellingen. Alles wordt bewaard in deze browser op dit apparaat.</div></section><div class="stripe"></div>
  <div class="card"><b>Wie oefent er?</b><div class="avatars" style="margin-top:10px">${["a", "b"].map(k => `<button class="avatar ${S.active === k ? "on" : ""}" data-prof="${k}"><div class="circle" style="background:${k === "a" ? "var(--coral)" : "var(--teal)"}">${esc((S.profiles[k].name || "?")[0].toUpperCase())}</div>${esc(S.profiles[k].name)}<div class="small muted">${S.profiles[k].xp} XP</div></button>`).join("")}</div>
  <div class="row" style="margin-top:12px"><input id="nm" value="${esc(p.name)}" aria-label="Naam" style="flex:1"><button class="btn" data-act2="name">Naam opslaan</button></div></div>
  <div class="card"><b>Jouw voortgang</b><table style="margin-top:10px"><tr><td>Level</td><td><b>${lv} · ${LEVELS[lv - 1]}</b></td></tr><tr><td>XP</td><td><b>${p.xp}</b></td></tr><tr><td>Dagen op rij</td><td><b>${streak(p)}</b></td></tr><tr><td>Missies gedaan</td><td><b>${p.missions}</b></td></tr><tr><td>Luisterverhaaltjes gedaan</td><td><b>${Object.keys(p.stories || {}).length} van ${STORIES.length}</b></td></tr><tr><td>Reisklaar-toets</td><td><b>${p.best.toets ? p.best.toets + "%" : "nog niet gedaan"}</b></td></tr><tr><td>Woorden en zinnen goed in je hoofd</td><td><b>${learned}</b></td></tr><tr><td>Stap in het plan</td><td><b>${Math.min(planFor(p).w + 1, PLAN.length)} van ${PLAN.length} · ${esc(planFor(p).t)}</b></td></tr></table></div>
  <div class="card"><b>Reizen</b><p class="small muted" style="margin:6px 0 8px">Nu in beeld: ${esc(PK().vlag)} <b>${esc(curRec().naam)}</b>, vertrek ${esc(fmtDate(S.depart, { day: "numeric", month: "long", year: "numeric" }))}. Reizen toevoegen, data wijzigen, reispakketten importeren en het archief vind je bij Mijn reizen.</p>
    <button class="btn" data-rz="trips">Mijn reizen</button>
    <label class="row" style="margin-top:12px"><input type="checkbox" id="spa" ${S.spaansAltijd ? "checked" : ""}> Spaans oefenen (missie, route en level) ook tonen bij reizen zonder Spaans</label></div>
  <div class="card"><b>Stem</b>
    <div class="row" style="margin-top:8px"><select id="vs" aria-label="Spaanse stem" style="flex:1">${voices.map(v => `<option value="${esc(v.voiceURI)}" ${voice && v.voiceURI === voice.voiceURI ? "selected" : ""}>${vq(v) >= 2 ? "★ " : ""}${esc(v.name)} (${esc(v.lang)})</option>`).join("") || "<option>Geen Spaanse stem gevonden</option>"}</select><button class="btn" data-say="Hola, bienvenidos al Perú. Vamos a caminar a Machu Picchu.">Test</button></div>
    <label class="row" style="margin-top:10px">Tempo <input type="range" id="rt" min="0.6" max="1.2" step="0.05" value="${S.rate}" style="flex:1"> <span id="rtv">${S.rate.toFixed(2).replace(".", ",")}</span></label>
    <label class="row" style="margin-top:8px"><input type="checkbox" id="snd" ${S.sound ? "checked" : ""}> Geluidjes bij goed en fout</label>
    <label class="row" style="margin-top:8px"><input type="checkbox" id="spk" ${S.speakOn ? "checked" : ""} ${SR ? "" : "disabled"}> Spreekoefening in de dagelijkse missie${SR ? "" : " (werkt niet in deze browser)"}</label>
    <div class="tip" style="margin-top:12px">${good ? "Je gebruikt een natuurlijke stem (★)." : "<b>Klinkt de stem robotachtig?</b>"} Op een computer klinken de stemmen in <b>Microsoft Edge</b> het meest menselijk, en daar zitten ook Peruaanse bij: <i>Camila</i> en <i>Alex Online (Natural)</i>. Op een iPhone ga je naar Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen › Spaans en download je <i>Paulina</i> (Premium of Verbeterd). Zet je telefoon ook niet op stil.</div></div>
  <div class="card"><b>Reismodus</b><p class="small muted" style="margin:6px 0 8px">Vanaf de vertrekdatum toont het startscherm elke dag jullie programma, de boekingen en handige zinnen voor die dag. Hier kun je dat alvast bekijken.</p>
    <label class="row"><input type="checkbox" id="prev" ${S.previewTrip ? "checked" : ""}> Reismodus nu al tonen</label></div>
  <div class="card" id="pgcard"><b>Voortgang en reisgegevens overzetten</b><p class="small muted" style="margin:6px 0 10px">Spelen jullie op twee telefoons? Stuur deze code naar de andere telefoon (bijvoorbeeld via WhatsApp of AirDrop) en plak hem daar. De voortgang wordt <b>samengevoegd</b>: per spel blijft het beste resultaat en de verste stap bewaard, ook bij de grote moordzaken. Er gaat niets verloren.</p>
    <label class="row small" style="margin:0 0 10px"><input type="checkbox" id="pgtrip" checked> Ook reisgegevens: schema, boekingen, boekplan, dagboekteksten en paklijsten (foto's niet)</label>
    <div class="row"><button class="btn" data-act2="pgshare">Deel mijn code</button><button class="btn" data-act2="pgcopy">Kopieer code</button></div>
    <textarea id="pgtext" rows="3" placeholder="Plak hier de code van de andere telefoon" style="width:100%;margin-top:10px" aria-label="Voortgangscode"></textarea><button class="btn" data-act2="pgimp" style="margin-top:8px">Voeg samen</button>
    <div id="pgmsg" class="small" role="status" style="margin-top:8px">${esc(pgNote)}</div></div>
  <div class="card"><b>Back-up van alles</b><p class="small muted" style="margin:6px 0 10px">Je XP, voortgang, reisgegevens en eigen woorden staan alleen op dit apparaat. Maak af en toe een back-up, zeker voor je vertrekt. Dagboekfoto's zitten er niet in: die bewaar je met <b>Download dagboek</b> onder Reis. ${S.lastBackup ? `Laatste back-up: ${esc(fmtDate(S.lastBackup, { day: "numeric", month: "long" }))}.` : "Je hebt nog geen back-up gemaakt."}</p>
    <div class="row"><button class="btn" data-act2="bkcopy">Kopieer als tekst</button><button class="btn" data-act2="bkdl">Download bestand</button></div>
    <details style="margin-top:12px"><summary class="small"><b>Back-up terugzetten</b></summary><p class="small muted">Dit vervangt alles op dit apparaat door de back-up.</p>
    <label class="btn" style="display:inline-block">Kies bestand<input type="file" id="bkfile" accept=".json,application/json,text/plain" hidden></label>
    <textarea id="bktext" rows="3" placeholder="Of plak hier de back-up-tekst" style="width:100%;margin-top:10px" aria-label="Back-up-tekst"></textarea><button class="btn" data-act2="bkimp" style="margin-top:8px">Zet terug</button></details>
    <div id="bkmsg" class="small" style="margin-top:8px"></div></div>
  <div class="card"><button class="btn" data-act2="reset" id="rs">Voortgang van ${esc(p.name)} wissen</button></div>`;
}
const backupText = () => { storeTrip(); return JSON.stringify({ type: "vamos-peru-backup", version: 3, made: dayKey(), data: S }, stripAlias); };
function restoreBackup(txt) {
  let d; try { d = JSON.parse(txt); } catch (e) { return "Dit is geen geldige back-up."; }
  if (!d || d.type !== "vamos-peru-backup" || !d.data || typeof d.data !== "object") return "Dit bestand is geen back-up van deze app.";
  S = Object.assign({ active: "a", voiceURI: S.voiceURI, rate: 0.9, sound: true, speakOn: true, depart: "2027-04-26" }, d.data);
  normalize(); save(); return "";
}

/* ---------- spelvoortgang overzetten tussen telefoons (samenvoegen, nooit overschrijven) ---------- */
const PG_KEYS = ["myst", "coop", "seenW", "seenQ", "duel"];
let pgNote = "";
function pgMerge(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b].map(x => JSON.stringify(x)))].map(x => JSON.parse(x));
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "boolean" || typeof b === "boolean") return !!a || !!b;
  if (typeof a === "string" && typeof b === "string") return b.length > a.length ? b : a;
  if (a && b && typeof a === "object" && typeof b === "object") { const o = Object.assign({}, a); Object.keys(b).forEach(k => { if (k === "mdcur") return; o[k] = k in a ? pgMerge(a[k], b[k]) : b[k]; }); return o; }
  return a === undefined || a === null ? b : a;
}
async function pgPack(str) {
  try { if (window.CompressionStream) { const buf = await new Response(new Blob([str]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer(); let bin = ""; new Uint8Array(buf).forEach(c => bin += String.fromCharCode(c)); return "VAMOSZ:" + btoa(bin); } } catch (e) {}
  return "VAMOSJ:" + btoa(unescape(encodeURIComponent(str)));
}
async function pgUnpack(code) {
  code = String(code).trim().replace(/\s+/g, "");
  if (code.startsWith("VAMOSJ:")) return decodeURIComponent(escape(atob(code.slice(7))));
  if (code.startsWith("VAMOSZ:")) { const bin = atob(code.slice(7)), u = Uint8Array.from(bin, c => c.charCodeAt(0)); return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text(); }
  throw new Error("code");
}
async function pgExport() { const o = {}; PG_KEYS.forEach(k => { if (S[k] !== undefined) o[k] = S[k]; }); const withTrip = !$("pgtrip") || $("pgtrip").checked; return pgPack(JSON.stringify({ t: "vamos-voortgang", v: 2, d: dayKey(), g: o, r: withTrip ? tripExportObj() : null })); }
async function pgImport(code) {
  let d; try { d = JSON.parse(await pgUnpack(code)); } catch (e) { return "Dit is geen geldige voortgangscode. Kopieer de hele code, inclusief VAMOS aan het begin."; }
  if (!d || d.t !== "vamos-voortgang" || !d.g) return "Dit is geen voortgangscode van deze app.";
  PG_KEYS.forEach(k => { if (d.g[k] !== undefined) S[k] = S[k] === undefined ? d.g[k] : pgMerge(S[k], d.g[k]); });
  if (d.r) tripImportObj(d.r);
  normalize(); save(); return d.r ? "Samengevoegd! Spelvoortgang en reisgegevens (schema, boekingen, boekplan, dagboekteksten en paklijsten) van beide telefoons staan nu hier. Foto's gaan niet mee." : "Samengevoegd! Jullie voortgang van beide telefoons staat nu hier.";
}

/* ================= REIZEN: meerdere reizen, elk met een eigen reispakket ================= */
/* Per reis bewaard: schema, boekingen, vinkjes, paklijst, dagboek, proeflijst, bingo en spotkaart.
   Een reispakket (JSON) geeft de inhoud: land, thema, taal, plekken, weetjes, checklist, zinnen, bingo enz. */
const TRIP_KEYS = ["trip", "journal", "taste", "tasteOwn", "bingo", "tasks", "rit"];
const HOME_TZ = "Europe/Amsterdam";
function stripAlias(k, v) { return this === S && (TRIP_KEYS.includes(k) || k === "curTrip") ? undefined : v; }
const GEN_CHECK = [
  { cat: "Documenten", items: [
    { id: "g-pas", t: "Paspoort nog minstens 6 maanden geldig na terugkomst", w: 12 },
    { id: "g-visum", t: "Visum of reistoestemming geregeld", w: 8, info: "Kijk op de site van het land en op nederlandwereldwijd.nl wat er nodig is." },
    { id: "g-verz", t: "Reisverzekering en dekking gecheckt", w: 6 },
    { id: "g-kopie", t: "Kopie van paspoort en verzekering in de cloud en op papier", w: 2 } ] },
  { cat: "Gezondheid", items: [
    { id: "g-vacc", t: "Reisadvies en vaccinaties bij de GGD of een reizigerskliniek", w: 10 },
    { id: "g-med", t: "Medicijnen voor de hele reis, met recept of verklaring", w: 3 } ] },
  { cat: "Geld en telefoon", items: [
    { id: "g-bank", t: "Betaalpas voor buiten Europa aangezet en limiet gecheckt", w: 2 },
    { id: "g-sim", t: "eSIM of databundel voor onderweg geregeld", w: 2 },
    { id: "g-kaart", t: "Offline kaarten gedownload", w: 1 } ] },
  { cat: "Thuis en vertrek", items: [
    { id: "g-huis", t: "Post, planten en huis geregeld", w: 1 },
    { id: "g-nood", t: "Noodkaart in de app ingevuld", w: 1 },
    { id: "g-in", t: "Online ingecheckt voor de vlucht", w: 0 } ] }
];
const SPOT_GEN = ["Een rode auto", "Een camper", "Een tunnel", "Een brug over een rivier", "Een benzinestation", "Een koe", "Een paard", "Een schaap", "Een hond langs de weg", "Een vogel op een paal", "Een regenboog", "Een waterval", "Een meer", "Een berg met sneeuw", "Een vuurtoren", "Een kerk of tempel", "Een fietser", "Een motor", "Een vrachtwagen met dieren", "Een tractor", "Een wegwerker", "Een rotonde", "Een verkeersbord met een dier", "Een bord in een andere taal", "Een kenteken uit een ander land", "Iemand die zwaait", "Een picknicktafel", "Een uitkijkpunt", "Een veerboot", "Een trein", "Een vliegtuig in de lucht", "Een markt langs de weg", "Een kraam met fruit", "Een gele auto", "Een liftende reiziger", "Een standbeeld", "Een windmolen", "Een strand"];
const SPOT_PERU = ["Een lama langs de weg", "Een alpaca met oorkwastjes", "Een mototaxi", "Een combi-busje vol mensen", "Inca Kola-reclame", "Een vrouw in klederdracht", "Een kerk met twee torens", "Een cactus", "Een zandduin", "Een rivier vol keien", "Een bocht van 180 graden", "Een hond die meeloopt", "Een kraam met maïs", "Een ezel met bepakking", "Een sneeuwtop", "Een kolibrie", "Een condor", "Een politiecontrole", "Een kapotte vrachtwagen", "Muziek te hard aan", "Een verkoper stapt in de bus", "Een terrasveld op een berg", "Een rivier met een hangbrug", "Een markt langs de weg", "Een schoolklas in uniform", "Een gele taxi", "Een muurschildering", "Een vulkaan", "Een stal met cavia’s", "Een spandoek van een voetbalclub", "Een vrachtwagen met mensen in de laadbak", "Een regenboog boven de bergen"];
const TPL_DEFAULT = [
  { id: "basis", naam: "Basis", cats: [
    { cat: "Documenten en geld", items: ["Paspoort", "Kopie paspoort", "Betaalpas en creditcard", "Pasje reisverzekering", "Rijbewijs", "Wat contant geld"] },
    { cat: "Toilettas", items: ["Tandenborstel en tandpasta", "Deodorant", "Zonnebrand", "Medicijnen", "Pleisters en EHBO-setje", "Bril of lenzen"] },
    { cat: "Elektronica", items: ["Telefoon en oplader", "Powerbank", "Wereldstekker", "Oordopjes of koptelefoon"] },
    { cat: "Kleding", items: ["Ondergoed", "Sokken", "T-shirts", "Lange broek", "Trui of fleece", "Regenjas", "Slippers"] } ] },
  { id: "warm", naam: "Warm weer", cats: [{ cat: "Warm weer", items: ["Korte broeken", "Zwemkleding", "Pet of zonnehoed", "Zonnebril", "Aftersun", "Muggenspray"] }] },
  { id: "koud", naam: "Koud weer", cats: [{ cat: "Koud weer", items: ["Thermo-ondergoed", "Muts", "Handschoenen", "Warme jas", "Wollen sokken", "Lippenbalsem"] }] },
  { id: "trek", naam: "Trekking", cats: [{ cat: "Trekking", items: ["Ingelopen wandelschoenen", "Dagrugzak", "Waterfles", "Hoofdlamp", "Sneldrogende kleding", "Wandelstokken", "Blarenpleisters"] }] },
  { id: "road", naam: "Roadtrip of camper", cats: [{ cat: "Roadtrip", items: ["Telefoonhouder voor de auto", "Autolader", "Internationaal rijbewijs (als het nodig is)", "Koeltas", "Theedoek en afwasmiddel", "Waslijn en knijpers"] }] },
  { id: "stad", naam: "Stedentrip", cats: [{ cat: "Stad", items: ["Goede loopschoenen", "Iets nets voor een avond uit", "Klein tasje of heuptas"] }] }
];
const peruPk = () => ({ id: "peru", naam: "Peru", land: "Peru", vlag: "🇵🇪", titel: "¡Vamos al Perú!", taal: "es", taalcode: "es", taalnaam: "Spaans", thema: null, tijdzone: "America/Lima",
  valuta: { code: "PEN", teken: "S/", naam: "soles", koers: 3.9 }, alarm: (SPIEK.find(s => s.nums) || { nums: [] }).nums, ambassade: "",
  plekken: PLACES, kaart: PERU_MAP, opdrachten: TASKS, eten: FOODS, checklist: CHECKLIST, paklijst: PACKLIST, bingo: BINGO_ED, spot: SPOT_PERU, quiz: REIS_Q, zinnen: [], mascotte: "llama", builtin: true });
const algPk = () => ({ id: "algemeen", naam: "Algemene reis (zonder reisgids)", land: "het buitenland", vlag: "🌍", titel: "Op reis!", taal: null, taalcode: "", taalnaam: "", thema: null, tijdzone: "",
  valuta: null, alarm: [], ambassade: "", plekken: [], kaart: null, opdrachten: [], eten: [], checklist: GEN_CHECK, paklijst: [], bingo: { onderweg: { name: "Onderweg", items: SPOT_GEN } }, spot: SPOT_GEN, quiz: {}, zinnen: [], builtin: true });
/* ingebouwde reispakketten: kies je gewoon bij een nieuwe reis, zonder bestand */
const BUILTIN_PK = { "oostenrijk-ski": {"type":"vamos-reispakket","versie":"1.0","id":"oostenrijk-ski","naam":"Oostenrijk · skiën","land":"Oostenrijk","vlag":"🇦🇹","titel":"Servus, Flachau!","taal":"de","taalcode":"de-AT","taalnaam":"Oostenrijks Duits","thema":{"kleur":"#1d3f72","kleur2":"#2f62a8"},"tijdzone":"Europe/Vienna","paklijstCompleet":true,"alarm":[["Europees alarmnummer","112"],["Ambulance","144"],["Bergredding","140"],["Politie","133"],["Brandweer","122"]],"ambassade":"","plekken":[{"id":"flachau","n":"Flachau","lat":47.3447,"lon":13.3917,"zoek":"flachau","weetjes":["Flachau hoort bij Snow Space Salzburg, samen met Wagrain en St. Johann-Alpendorf, en dat weer bij de grote skipas Ski amadé.","Skilegende Hermann Maier, de 'Herminator', groeide op in Flachau.","Elk jaar in januari rijden de vrouwen hier een wereldbekerslalom onder flutlicht: de beroemde nachtslalom."]},{"id":"wagrain","n":"Wagrain","lat":47.3355,"lon":13.299,"zoek":"wagrain","weetjes":["Joseph Mohr, de tekstschrijver van 'Stille Nacht', was hier pastoor en ligt in Wagrain begraven."]},{"id":"altenmarkt","n":"Altenmarkt","lat":47.3786,"lon":13.4228,"zoek":"altenmarkt","weetjes":[]},{"id":"zauchensee","n":"Zauchensee","lat":47.299,"lon":13.4594,"zoek":"zauchensee","weetjes":["In Zauchensee worden wereldbekerwedstrijden afdaling voor vrouwen verreden."]},{"id":"salzburg","n":"Salzburg","lat":47.8095,"lon":13.055,"zoek":"salzburg","weetjes":["Mozart werd in 1756 in Salzburg geboren, in de Getreidegasse.","Red Bull heeft zijn hoofdkantoor vlak bij Salzburg, in Fuschl am See."]}],"zinnen":[{"cat":"Begroeten en beleefd","rows":[["Grüß Gott!","Goedendag (heel gewoon in Oostenrijk)","gruus got"],["Servus!","Hoi / doei (informeel)","zèrvoes"],["Danke schön!","Dankjewel","dangke sjeun"],["Bitte schön.","Alsjeblieft / graag gedaan",""],["Entschuldigung!","Sorry / pardon","ent-sjoel-dichoeng"],["Auf Wiederschauen!","Tot ziens (Oostenrijks)","auf vieder-sjauen"]]},{"cat":"Op de piste","rows":[["Wo ist die Talstation?","Waar is het dalstation?",""],["Ist die Piste offen?","Is de piste open?",""],["Eine Pistenkarte, bitte.","Een pistekaart, graag.",""],["Wo ist das Skidepot?","Waar is de skiberging?",""],["Achtung, Lawinengefahr!","Let op, lawinegevaar!",""],["Wie lange ist die Wartezeit?","Hoe lang is de wachttijd?",""]]},{"cat":"Op de hut en uit eten","rows":[["Einen Tisch für zwei, bitte.","Een tafel voor twee, graag.",""],["Zwei Glühwein, bitte.","Twee glühwein, graag.","gluu-vain"],["Einen Kaiserschmarrn zum Teilen, bitte.","Eén Kaiserschmarrn om te delen, graag.",""],["Zahlen, bitte!","Mogen we afrekenen?","tsaa-len"],["Kann ich mit Karte zahlen?","Kan ik met de pas betalen?",""],["Prost!","Proost!",""],["Das war sehr lecker!","Dat was heel lekker!",""]]},{"cat":"Nood en hulp","rows":[["Hilfe!","Help!",""],["Ich bin gestürzt.","Ik ben gevallen.",""],["Bitte rufen Sie die Bergrettung!","Bel alstublieft de bergredding!",""],["Ich habe Schmerzen im Knie.","Ik heb pijn in mijn knie.",""],["Wo ist die nächste Apotheke?","Waar is de dichtstbijzijnde apotheek?",""]]},{"cat":"Oostenrijkse woorden","rows":[["Jause","Tussendoortje of eenvoudige maaltijd",""],["Erdäpfel","Aardappelen",""],["Paradeiser","Tomaten",""],["Topfen","Kwark",""],["Hütte","Berghut met eten en drinken",""],["Schmankerl","Lekkernij",""]]}],"opdrachten":["Bestel vandaag alles in het Duits","Zeg tegen iemand in de lift Grüß Gott","Eet een Kaiserschmarrn op een berghut","Film samen een afdaling met de GoPro, achter elkaar aan","Maak een foto bij het hoogste punt van de dag","Probeer een piste die je nog niet kende","Drink een Skiwasser of Almdudler","Leer een Oostenrijks woord en gebruik het","Neem de eerste lift van de dag","Rodel of wandel een stuk in de avond","Speel 's avonds een escape-room- of Mysteriekamer-spel","Kies samen de mooiste GoPro-clip van de dag"],"eten":[{"cat":"Op de hut","items":[["kaiserschmarrn","Kaiserschmarrn","Gescheurde pannenkoek met poedersuiker en appelmoes of pruimencompote"],["germknoedel","Germknödel","Gestoomde gistknoedel met maanzaad, boter en pruimenjam"],["kasnocken","Kasnocken","Pasta-knoedeltjes met pittige kaas en gebakken ui"],["gulaschsuppe","Gulaschsuppe","Stevige soep met rundvlees en paprika"],["kaspress","Kaspressknödelsuppe","Bouillon met een geperste kaasknoedel"],["apfelstrudel","Apfelstrudel","Appelstrudel, vaak met vanillesaus"]]},{"cat":"In het dal","items":[["schnitzel","Wiener Schnitzel","Dun gepaneerd kalfsvlees met citroen"],["tafelspitz","Tafelspitz","Gekookt rundvlees met appel-mierikswortelsaus"],["kaesespaetzle","Käsespätzle","Spätzle met kaas en krokante ui"],["brettljause","Brettljause","Plank met worst, spek, kaas en brood"]]},{"cat":"Drinken","items":[["gluehwein","Glühwein","Warme gekruide wijn"],["jagertee","Jagertee","Thee met rum en kruiden (stevig!)"],["skiwasser","Skiwasser","Frambozensiroop met water en citroen"],["almdudler","Almdudler","Oostenrijkse kruidenlimonade"],["zirbe","Zirbenschnaps","Likeur van de alpenden"]]}],"checklist":[{"cat":"Auto","items":[{"id":"vignet","t":"Vignet voor Oostenrijk geregeld","w":0,"info":"Voor 2 t/m 10 januari past de 10-dagenvignet: die is ook bij online kopen in de ASFINAG-shop of -app meteen geldig. Let op: een online gekochte 2-maanden- of jaarvignet geldt pas na 18 dagen. Kentekenplaat goed invullen."},{"id":"winterbanden","t":"Winterbanden met voldoende profiel","w":0,"info":"In Oostenrijk (en Duitsland) verplicht bij winterse omstandigheden."},{"id":"kettingen","t":"Sneeuwkettingen in de auto en één keer thuis geoefend","w":0},{"id":"veiligheid","t":"Hesjes, gevarendriehoek en EHBO-doos in de auto","w":0,"info":"In Oostenrijk verplicht."},{"id":"antivries","t":"Ruitenvloeistof met antivries tot -20 °C","w":0}]},{"cat":"Skiën","items":[{"id":"skipas","t":"Skipassen geregeld (Snow Space Salzburg of Ski amadé)","w":0},{"id":"service","t":"Ski's geslepen en gewaxt","w":0},{"id":"verzekering","t":"Reisverzekering dekt wintersport en bergingskosten","w":0},{"id":"ehic","t":"Zorgpas met Europese zorgverzekeringskaart (EHIC) bij je","w":0}]},{"cat":"Thuis en vertrek","items":[{"id":"films","t":"Films en series op de iPad gedownload","w":0},{"id":"gopro","t":"GoPro-accu's geladen en geheugenkaarten leeg","w":0},{"id":"nood","t":"Noodkaart in de app ingevuld","w":0},{"id":"adres","t":"Adres en aankomsttijd van het verblijf bij de hand","w":0}]}],"paklijst":[{"cat":"Skispullen","items":["Ski's","Skistokken","Skischoenen (in de skischoentas)","Skitas of skibox","Helm","Skibril","Extra lens voor slecht zicht","Zonnebril","Skihandschoenen","Tweede paar handschoenen of wanten","Skisokken (4 paar)","Nekwarmer of buff (2)","Balaclava voor de koudste dagen","Skipas-houder","Klein rugzakje voor op de berg","Handwarmers (chemisch)","Zonnebrand SPF 50","Lippenbalsem met SPF"]},{"cat":"Laagjes voor de piste","items":["Skijas","Skibroek","Thermoshirt (2)","Thermobroek (2)","Fleece of midlayer (2)","Dunne bodywarmer of donsjasje"]},{"cat":"In het dal en 's avonds","items":["Winterlaarzen met goed profiel","Anti-slipspikes voor gladde paden","Warme muts","Ondergoed (9)","Gewone sokken","Broeken (2)","Truien (2)","Shirts","Outfit voor après-ski en uit eten","Pyjama","Pantoffels of sloffen","Zwemkleding voor zwembad of wellness","Badjas en saunahanddoek"]},{"cat":"Wandelen, rodelen en langlaufen","items":["Waterdichte overbroek of de skibroek","Kleine thermosfles","Hoofdlamp voor een avondrodel","Gamaschen (optioneel)"]},{"cat":"GoPro","items":["GoPro","Helm-mount (plak- of bandmount)","Borstharnas","Grip of selfiestick","Extra accu's (2 à 3)","Laadstation voor accu's","Reserve-microSD-kaart","Lensdoekje","Anti-condensstrips"]},{"cat":"Elektronica","items":["Telefoons en opladers","Powerbanks (2)","iPad en oplader","Koptelefoons","Koptelefoonsplitter of Bluetooth-adapter","USB-C-laadblok met meerdere poorten","Kort verlengsnoer of stekkerdoos","Bluetooth-speaker","Autolader en telefoonhouder"]},{"cat":"Spelletjes en avonden","items":["Escape-room- of Exit-spel","Coöperatief kaartspel","Spel kaarten","Dobbelstenen en scoreblok","Puzzelboekje","Leesboek of e-reader"]},{"cat":"Toilettas en EHBO","items":["Tandenborstel en tandpasta","Deodorant","Vette crème tegen de kou","Douchespullen","Ibuprofen of paracetamol","Pleisters en blarenpleisters","Elastisch verband of brace","Spierbalsem","Oordopjes (voor goed slapen)","Eigen medicijnen","Bril of lenzen"]},{"cat":"Documenten en geld","items":["Paspoort of ID-kaart","Rijbewijs","Kentekenbewijs","Zorgpas met EHIC","Pasje reisverzekering","Betaalpas","Wat contant geld voor hutten en fooi","Reservering verblijf en skipassen"]},{"cat":"Auto","items":["Vignet","Sneeuwkettingen","IJskrabber en sneeuwborstel","Antivries-ruitenvloeistof","Hesjes, gevarendriehoek en EHBO-doos","Deken voor als je stilstaat","Snacks en water voor onderweg","Klein schepje (optioneel)","Startkabels (optioneel)"]}],"spot":["Een Nederlands kenteken met ski's op het dak","Een dakkoffer","Een Duits kenteken","Een Oostenrijks kenteken","Een sneeuwschuiver","Een tunnel","Een kerk met uivormige toren","Een houten chalet","Een Gasthof","Een besneeuwde berg","Een skischans","Een hertenbord","Een bord voor sneeuwkettingen","Een gele wegenwachtauto","Een Red Bull-reclame","Een Mozart-reclame","Een bevroren waterval","Een Oostenrijkse vlag","Een paard met deken","Een tractor met sneeuwschuiver","Een skibus","Een kerstboom met lichtjes","Een pistenbully","Een stoeltjeslift"],"bingo":{"piste":{"name":"Op de piste","items":["Iemand valt uit de sleeplift","Een skileraar met een rij kinderen","Een pistenbully","Iemand verkleed op de piste","Een sneeuwkanon in actie","Een hond in de gondel","Iemand die belt tijdens het skiën","Ski's rechtop in de sneeuw bij een hut","Kaiserschmarrn op tafel","Een glühweinkraam","Iemand op ski's in een spijkerbroek","Een helikopter","Een snowboarder die midden op de piste zit","Een langlaufer","Een rodelaar","Een ijspegel van een meter","Een stoeltjeslift met kap","Iemand met een GoPro op de helm","Een paard met slee","Een gemzen- of steenbokbord","Après-ski-muziek op volle sterkte","Een zwarte piste","Iemand die zijn stok verliest in de lift","Een kerstboom bij een hut","Iemand die een selfie maakt op de top","Een skileraar die jodelt of zingt"]}},"quiz":{}} };
const TZ_LIST = [["Europe/Amsterdam", "Zelfde tijd als Nederland"], ["Europe/London", "Londen, Dublin"], ["Europe/Lisbon", "Lissabon"], ["Atlantic/Canary", "Canarische Eilanden"], ["Atlantic/Reykjavik", "IJsland"], ["Europe/Athens", "Griekenland, Finland"], ["Europe/Istanbul", "Turkije"], ["Africa/Cairo", "Egypte"], ["Africa/Nairobi", "Kenia, Tanzania"], ["Africa/Johannesburg", "Zuid-Afrika"], ["Asia/Dubai", "Dubai, Oman"], ["Asia/Kolkata", "India, Sri Lanka"], ["Asia/Kathmandu", "Nepal"], ["Asia/Bangkok", "Thailand, Vietnam, Laos"], ["Asia/Singapore", "Singapore, Maleisië, Bali"], ["Asia/Tokyo", "Japan, Korea"], ["Australia/Perth", "West-Australië"], ["Australia/Sydney", "Oost-Australië"], ["Pacific/Auckland", "Nieuw-Zeeland"], ["America/Halifax", "Canada (oost)"], ["America/New_York", "New York, Toronto"], ["America/Chicago", "Chicago"], ["America/Denver", "Denver, Rocky Mountains"], ["America/Los_Angeles", "Los Angeles, Vancouver"], ["America/Mexico_City", "Mexico"], ["America/Bogota", "Colombia"], ["America/Lima", "Peru, Ecuador"], ["America/Santiago", "Chili"], ["America/Sao_Paulo", "Brazilië"]];
const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const isHex = c => /^#[0-9a-f]{6}$/i.test(String(c || ""));
/* donkerder maken tot witte tekst goed leesbaar is (contrast 4,5 of meer) */
function darkEnough(hex) {
  let [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const lum = () => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  for (let k = 0; k < 30 && 1.05 / (lum() + 0.05) < 4.6; k++) [r, g, b] = [r, g, b].map(v => Math.round(v * 0.92));
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}
function fillPk(p) {
  const arr = x => Array.isArray(x) ? x : [], str = (x, n = 300) => typeof x === "string" ? x.slice(0, n) : "";
  const plekken = arr(p.plekken).filter(x => x && x.id && isFinite(x.lat) && isFinite(x.lon)).map(x => {
    let k; try { k = new RegExp(x.zoek || reEsc(x.n || x.id), "i"); } catch (e) { k = new RegExp(reEsc(x.n || x.id), "i"); }
    return { id: str(String(x.id), 60), n: str(x.n || String(x.id), 80), lat: +x.lat, lon: +x.lon, k, f: arr(x.weetjes || x.f).map(t => str(t, 600)).filter(Boolean) }; });
  const bingo = {};
  if (p.bingo && typeof p.bingo === "object" && !Array.isArray(p.bingo)) Object.entries(p.bingo).forEach(([k, v]) => { if (v && arr(v.items).length >= 24) bingo[k] = { name: str(v.name || k, 60), items: arr(v.items).map(t => str(t, 80)) }; });
  const spot = arr(p.spot).map(t => str(t, 80)).filter(Boolean);
  if (!Object.keys(bingo).length) bingo.onderweg = { name: "Onderweg", items: spot.length >= 24 ? spot : [...spot, ...SPOT_GEN] };
  const quiz = {}; if (p.quiz && typeof p.quiz === "object") Object.entries(p.quiz).forEach(([k, v]) => { const q = arr(v).filter(x => Array.isArray(x) && x.length >= 5).map(x => x.map(t => str(String(t), 400))); if (q.length && plekken.some(pl => pl.id === k)) quiz[k] = q; });
  const cats = (x, it) => arr(x).filter(c => c && c.cat).map(c => ({ cat: str(c.cat, 60), items: arr(c.items).map(it).filter(Boolean) })).filter(c => c.items.length);
  const th = p.thema || {};
  return { id: p.id, naam: str(p.naam, 60) || p.id, land: str(p.land, 60) || str(p.naam, 60) || p.id, vlag: str(p.vlag, 16) || "🌍", titel: str(p.titel, 60) || str(p.naam, 60), taal: str(p.taal, 10) || null,
    taalcode: str(p.taalcode || p.taal, 12), taalnaam: str(p.taalnaam, 40), thema: isHex(th.kleur) ? { kleur: darkEnough(th.kleur), kleur2: darkEnough(isHex(th.kleur2) ? th.kleur2 : th.kleur) } : null, tijdzone: str(p.tijdzone, 60),
    valuta: p.valuta && p.valuta.code ? { code: str(p.valuta.code, 6), teken: str(p.valuta.teken || p.valuta.code, 6), naam: str(p.valuta.naam, 30), koers: +p.valuta.koers > 0 ? +p.valuta.koers : 1 } : null,
    alarm: arr(p.alarm).filter(x => Array.isArray(x) && x[1]).map(x => [str(x[0], 60), str(String(x[1]), 30)]), ambassade: str(p.ambassade, 600),
    plekken, kaart: null, opdrachten: arr(p.opdrachten).map(t => str(t, 200)).filter(Boolean),
    eten: cats(p.eten, it => Array.isArray(it) && it[0] ? [str(String(it[0]), 60), str(it[1] || it[0], 80), str(it[2], 200)] : null),
    checklist: arr(p.checklist).length ? cats(p.checklist, it => it && it.t ? { id: "pk-" + str(String(it.id || it.t), 80), t: str(it.t, 200), w: Math.max(0, Math.min(52, +it.w || 0)), info: str(it.info, 300) } : null) : GEN_CHECK,
    paklijst: cats(p.paklijst, it => str(it, 80)), compleet: !!p.paklijstCompleet, bingo, spot: spot.length >= 16 ? spot : [...spot, ...SPOT_GEN], quiz,
    zinnen: arr(p.zinnen).filter(c => c && c.cat).map(c => ({ cat: str(c.cat, 60), rows: arr(c.rows).filter(r => Array.isArray(r) && r[0]).map(r => [str(r[0], 200), str(r[1], 200), str(r[2], 200)]) })).filter(c => c.rows.length),
    versie: str(String(p.versie || p.version || ""), 20) };
}
const PKC = {};
function pkOf(id) {
  if (PKC[id]) return PKC[id];
  const pk = id === "peru" ? peruPk() : S.pakketten && S.pakketten[id] ? fillPk(S.pakketten[id]) : BUILTIN_PK[id] ? Object.assign(fillPk(BUILTIN_PK[id]), { builtin: true }) : algPk();
  return (PKC[id] = pk);
}
const curRec = () => S.trips.find(t => t.id === S.curTrip) || S.trips[0];
/* bij een algemene reis vul je zelf land, vlag, tijdzone, alarmnummer en kleur in */
function pkFor(r) {
  const pk = pkOf(r.pk), e = r.eigen;
  if (r.pk !== "algemeen" || !e) return pk;
  const land = String(e.land || "").trim();
  return Object.assign({}, pk, { land: land || pk.land, naam: land || pk.naam, vlag: e.vlag || pk.vlag, titel: land ? "Op naar " + land + "!" : pk.titel,
    tijdzone: e.tz || "", alarm: e.alarm ? [["Alarmnummer", e.alarm]] : [], thema: isHex(e.kleur) ? { kleur: darkEnough(e.kleur), kleur2: darkEnough(e.kleur) } : null });
}
const PK = () => pkFor(curRec());
const TD = () => S.tripData[curRec().id];
const isEs = () => PK().taal === "es" || !!S.spaansAltijd;
const RQ = () => PK().quiz || {};
function recEnd(r) {
  if (r.end) return r.end;
  const td = S.tripData && S.tripData[r.id], ds = ((td && td.trip && td.trip.days) || []).map(d => d.date).sort();
  return ds.length ? ds[ds.length - 1] : addDays(r.depart, 20);
}
function autoTripId() {
  const today = dayKey(), s = [...S.trips].sort((a, b) => a.depart < b.depart ? -1 : 1);
  const c = s.find(t => recEnd(t) >= today); return (c || s[s.length - 1]).id;
}
const curTripId = () => S.pin && S.trips.some(t => t.id === S.pin) ? S.pin : autoTripId();
const fill24 = items => { let a = shuffle(items); while (a.length < 24) a = a.concat(shuffle(SPOT_GEN)); return [...new Set(a)].slice(0, 24); };
function normTD(td, rec) {
  const pk = pkFor(rec);
  td.trip = Object.assign({ done: {}, custom: [], packs: { a: {}, b: {} }, extraPack: [], bookings: [], days: [] }, td.trip || {});
  td.trip.packs = td.trip.packs || {}; td.trip.packs.a = td.trip.packs.a || {}; td.trip.packs.b = td.trip.packs.b || {};
  td.journal = td.journal || {}; td.taste = td.taste || {}; td.tasteOwn = Array.isArray(td.tasteOwn) ? td.tasteOwn : []; td.tasks = td.tasks || {};
  td.bingo = td.bingo && td.bingo.cells ? td.bingo : { cells: {} };
  if (!pk.bingo[td.bingo.ed] || !Array.isArray(td.bingo.items) || td.bingo.items.length !== 24) { const k = Object.keys(pk.bingo)[0]; td.bingo = { ed: k, items: k === "peru" && typeof BINGO !== "undefined" ? BINGO.slice(0, 24) : fill24(pk.bingo[k].items), cells: {} }; }
  td.rit = td.rit && Array.isArray(td.rit.items) && td.rit.items.length === 16 ? td.rit : null;
  td.nood = td.nood || {};
  if (!Array.isArray(td.trip.plan)) td.trip.plan = pk.id === "peru" ? PERU_PLAN.map(p => Object.assign({}, p, { status: "open", opts: [] })) : [];
  td.trip.plan.forEach(p => { p.opts = Array.isArray(p.opts) ? p.opts : []; if (!PLAN_STATUS[p.status]) p.status = "open"; });
  if (!Array.isArray(td.packSel)) td.packSel = pk.compleet && pk.paklijst.length ? ["pk"] : ["basis", ...(pk.paklijst.length ? ["pk"] : [])];
  td.koers = +td.koers > 0 ? +td.koers : 0;
  return td;
}
function storeTrip() {
  if (!S.curTrip || !S.tripData || !S.tripData[S.curTrip] || S.trip === undefined) return;
  const td = S.tripData[S.curTrip]; TRIP_KEYS.forEach(k => { td[k] = S[k]; });
  const r = S.trips.find(t => t.id === S.curTrip); if (r && /^\d{4}-\d{2}-\d{2}$/.test(S.depart || "")) r.depart = S.depart;
}
function syncTrip(force) {
  const id = curTripId();
  if (!force && id === S.curTrip) return false;
  storeTrip();
  S.curTrip = id; const td = S.tripData[id]; TRIP_KEYS.forEach(k => { S[k] = td[k]; }); S.depart = curRec().depart;
  applyTheme(); return true;
}
function normTrips() {
  storeTrip(); Object.keys(PKC).forEach(k => delete PKC[k]);
  S.pakketten = S.pakketten && typeof S.pakketten === "object" ? S.pakketten : {};
  let mig = false;
  if (!Array.isArray(S.trips) || !S.trips.length) {
    mig = true;
    S.trips = [{ id: "peru-2027", pk: "peru", naam: "Peru", depart: S.depart || "2027-04-26", end: "" }];
    S.tripData = { "peru-2027": { trip: S.trip, journal: S.journal, taste: S.taste, tasteOwn: S.tasteOwn, bingo: S.bingo, tasks: S.tasks, packSel: ["pk"] } };
  }
  S.tripData = S.tripData || {};
  S.trips = S.trips.filter(t => t && t.id && /^\d{4}-\d{2}-\d{2}$/.test(t.depart));
  S.trips.forEach(t => { if (t.pk !== "peru" && t.pk !== "algemeen" && !BUILTIN_PK[t.pk] && !S.pakketten[t.pk]) t.pk = "algemeen"; S.tripData[t.id] = normTD(S.tripData[t.id] || {}, t); });
  S.packTpl = S.packTpl && Array.isArray(S.packTpl.tpls) ? S.packTpl : { tpls: JSON.parse(JSON.stringify(TPL_DEFAULT)), vast: [] };
  S.packTpl.vast = Array.isArray(S.packTpl.vast) ? S.packTpl.vast : [];
  S.noodMe = Object.assign({ verz: "", polis: "", verzTel: "", iceNaam: "", iceTel: "", med: { a: "", b: "" } }, S.noodMe || {});
  S.noodMe.med = S.noodMe.med || { a: "", b: "" };
  if (S.pin && !S.trips.some(t => t.id === S.pin)) S.pin = null;
  S.drempel = Object.assign({}, DREMPEL_DEF, S.drempel || {});
  S.curTrip = null; syncTrip(true); applyAuto();
  if (mig) save();
}
function applyTheme() {
  const pk = PK(), th = pk.thema, st = document.documentElement.style;
  if (th) { st.setProperty("--purple", th.kleur); st.setProperty("--purple2", th.kleur2); } else { st.removeProperty("--purple"); st.removeProperty("--purple2"); }
  document.title = pk.titel || "Op reis";
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th ? th.kleur : "#4a1a7a";
}
const mascot = () => PK().mascotte === "llama" ? llama() : `<div class="flagmascot" aria-hidden="true">${esc(PK().vlag || "🌍")}</div>`;
const pinBanner = () => S.pin ? `<div class="pinbar" role="status"><span>${esc(PK().vlag)} Je bekijkt <b>${esc(curRec().naam)}</b></span><button class="btn" data-rz="unpin">Terug naar de huidige reis</button></div>` : "";

/* ---------- spreken in de taal van het reispakket ---------- */
function sayLang(text, lang) {
  if (!window.speechSynthesis || !text) return;
  qTok++;
  try {
    speechSynthesis.cancel();
    const L = String(lang || "en").toLowerCase(), base = L.split("-")[0];
    const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith(base));
    vs.sort((x, y) => ((y.lang.toLowerCase().replace("_", "-") === L) - (x.lang.toLowerCase().replace("_", "-") === L)) || (vq(y) - vq(x)));
    const u = new SpeechSynthesisUtterance(text); u.lang = vs[0] ? vs[0].lang : L; if (vs[0]) u.voice = vs[0]; u.rate = 0.95;
    speechSynthesis.speak(u);
  } catch (e) {}
}
const zrow = r => `<div class="srow"><div class="stext"><b>${esc(r[0])}</b><span>${esc(r[1] || "")}${r[2] ? ` <i class="muted">· ${esc(r[2])}</i>` : ""}</span></div><button class="play" data-sayl="${esc(r[0])}" aria-label="Laat horen: ${esc(r[0])}">${I.play}</button></div>`;

/* ---------- twee klokken ---------- */
const tzTime = (tz, opt = { hour: "2-digit", minute: "2-digit" }) => { try { return new Intl.DateTimeFormat("nl-NL", Object.assign({ timeZone: tz }, opt)).format(new Date()); } catch (e) { return "–"; } };
function tzDiff(tz) {
  try {
    const d = new Date(), f = t => { const p = new Intl.DateTimeFormat("en-US", { timeZone: t, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(d), g = k => +p.find(x => x.type === k).value; return Date.UTC(g("year"), g("month") - 1, g("day"), g("hour") % 24, g("minute")); };
    return Math.round((f(tz) - f(HOME_TZ)) / 60000) / 60;
  } catch (e) { return null; }
}
function clockNote(tz) {
  const diff = tzDiff(tz), hh = +tzTime(HOME_TZ, { hour: "2-digit", hourCycle: "h23" });
  const nd = diff === null ? "" : diff === 0 ? "Geen tijdsverschil met thuis." : `${esc(PK().land)} loopt ${String(Math.abs(diff)).replace(".", ",")} uur ${diff > 0 ? "voor" : "achter"} op Nederland.`;
  return `${nd} ${hh >= 8 && hh < 22 ? "Thuis is het nu een prima moment om te bellen." : "Thuis slapen ze nu waarschijnlijk."}`;
}
function clockHtml(cls = "") {
  const tz = PK().tijdzone; if (!tz || tzDiff(tz) === null) return "";
  const day = t => tzTime(t, { weekday: "short" });
  return `<div class="card clocks ${cls}"><div class="clk"><small>Thuis</small><b id="clk-h">${tzTime(HOME_TZ)}</b><span id="clk-hd">${esc(day(HOME_TZ))}</span></div><div class="clk"><small>${esc(PK().land)}</small><b id="clk-t">${tzTime(tz)}</b><span id="clk-td">${esc(day(tz))}</span></div>
    <p class="small muted" id="clk-n">${clockNote(tz)}</p></div>`;
}
setInterval(() => {
  if (!$("clk-h")) return; const tz = PK().tijdzone; if (!tz) return;
  $("clk-h").textContent = tzTime(HOME_TZ); $("clk-t").textContent = tzTime(tz);
  $("clk-hd").textContent = tzTime(HOME_TZ, { weekday: "short" }); $("clk-td").textContent = tzTime(tz, { weekday: "short" }); $("clk-n").innerHTML = clockNote(tz);
}, 15000);

/* ---------- Mijn reizen ---------- */
let tEdit = null, rzArm = null, rzNote = "";
const tripStatus = r => { const t = dayKey(); return t < r.depart ? "gepland" : t <= recEnd(r) ? "nu" : "geweest"; };
function tripStats(r) {
  const td = S.tripData[r.id] || {}, js = Object.values(td.journal || {}).filter(j => j && (j.hl || j.txt || j.eten || j.stars || (j.ph || []).length));
  return { days: daysBetween(r.depart, recEnd(r)) + 1, dj: js.length, ph: js.reduce((n, j) => n + (j.ph || []).length, 0), tasted: Object.values(td.taste || {}).filter(t => t && (t.a || t.b)).length };
}
const pkOptions = sel => [["peru", "Peru (ingebouwd)"], ...Object.entries(BUILTIN_PK).filter(([k]) => !S.pakketten[k]).map(([k, v]) => [k, `${v.naam} (ingebouwd)`]), ...Object.values(S.pakketten).map(p => [p.id, `${p.naam || p.id}${p.versie ? " · versie " + p.versie : ""}`]), ["algemeen", "Algemene reis (zonder reisgids)"]].map(([v, n]) => `<option value="${esc(v)}" ${v === sel ? "selected" : ""}>${esc(n)}</option>`).join("");
function eigenFields(pre, r) {
  const e = (r && r.eigen) || {}, tz = e.tz || "";
  return `<details class="eigen" ${r && r.pk === "algemeen" ? "open" : ""}><summary class="small"><b>Eigen bestemming</b> (voor een Algemene reis)</summary>
    <div class="two"><label>Land of streek<input id="${pre}_land" value="${esc(e.land || "")}" placeholder="Bijv. IJsland"></label><label>Vlag (emoji)<input id="${pre}_vlag" value="${esc(e.vlag || "")}" placeholder="🇮🇸" maxlength="16"></label></div>
    <label>Tijdzone<select id="${pre}_tz"><option value="">Geen klok tonen</option>${TZ_LIST.map(([v, n]) => `<option value="${v}" ${v === tz ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
    <div class="two"><label>Alarmnummer<input id="${pre}_alarm" value="${esc(e.alarm || "")}" placeholder="112" inputmode="tel"></label><label>Kleur van het thema<input type="color" id="${pre}_kleur" value="${isHex(e.kleur) ? e.kleur : "#1d3f72"}"></label></div></details>`;
}
const readEigen = pre => { const g = x => ($(pre + "_" + x) ? $(pre + "_" + x).value : "").trim(); const o = { land: g("land").slice(0, 40), vlag: g("vlag").slice(0, 16), tz: TZ_LIST.some(t => t[0] === g("tz")) ? g("tz") : "", alarm: g("alarm").replace(/[^\d+ ]/g, "").slice(0, 20), kleur: isHex(g("kleur")) ? g("kleur") : "" }; return o.land || o.vlag || o.tz || o.alarm ? o : null; };
function viewTrips() {
  storeTrip();
  const cid = S.curTrip, sorted = [...S.trips].sort((a, b) => a.depart < b.depart ? -1 : 1);
  const groups = [["nu", "Nu onderweg"], ["gepland", "Gepland"], ["geweest", "Archief"]];
  const all = S.trips.map(tripStats), tot = all.reduce((o, s) => ({ d: o.d + s.days, dj: o.dj + s.dj, ph: o.ph + s.ph }), { d: 0, dj: 0, ph: 0 });
  const card = r => { const pk = pkFor(r), st = tripStatus(r), s = tripStats(r), f = { day: "numeric", month: "short", year: "numeric" };
    return `<div class="card tripcard ${r.id === cid ? "on" : ""}"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px"><span class="tflag" aria-hidden="true">${esc(pk.vlag)}</span><div style="flex:1"><b class="tname">${esc(r.naam)}</b>
      <div class="small muted">${esc(fmtDate(r.depart, f))} – ${esc(fmtDate(recEnd(r), f))} · ${s.days} dagen</div>
      <div class="small">${st === "gepland" ? `Nog ${daysBetween(dayKey(), r.depart)} dagen` : st === "nu" ? "Nu onderweg" : `${s.dj} ${s.dj === 1 ? "dag" : "dagen"} in het dagboek · ${s.ph} foto's${s.tasted ? ` · ${s.tasted} gerechten geproefd` : ""}`}</div>
      <div class="small muted">Reisgids: ${esc(pk.naam)}</div></div>${r.id === cid ? `<span class="tag3">in beeld</span>` : ""}</div>
      <div class="row" style="margin-top:10px">${r.id !== cid ? `<button class="btn" data-rz="pin|${esc(r.id)}">Bekijk deze reis</button>` : ""}${st !== "gepland" && s.dj ? `<button class="btn" data-rz="tb|${esc(r.id)}">▶ Terugblik</button>` : ""}<button class="btn" data-rz="edit|${esc(r.id)}" aria-expanded="${tEdit === r.id}">${tEdit === r.id ? "Sluit" : "Wijzig"}</button></div>
      ${tEdit === r.id ? `<form id="tform-${esc(r.id)}" class="form tedit" data-tid="${esc(r.id)}"><label>Naam<input id="te_n" required value="${esc(r.naam)}"></label>
        <div class="two"><label>Vertrek<input type="date" id="te_d" required value="${esc(r.depart)}"></label><label>Terug<input type="date" id="te_e" value="${esc(r.end || "")}"></label></div>
        <label>Reisgids<select id="te_p">${pkOptions(r.pk)}</select></label>${eigenFields("te", r)}<p class="small muted" style="margin:0">Laat Terug leeg, dan rekent de app met de laatste dag van het reisschema.</p>
        <div class="row"><button class="big green" type="submit" style="flex:1">Opslaan</button>${S.trips.length > 1 ? `<button class="btn" type="button" data-rz="del|${esc(r.id)}">Reis verwijderen</button>` : ""}</div></form>` : ""}</div>`; };
  const imported = Object.values(S.pakketten);
  return `<section class="hero lite" style="background:var(--teal)"><button class="back" data-view="reis">← Reis</button><h1>Mijn reizen</h1><div class="sub">Elke reis heeft een eigen schema, dagboek, paklijst en bingo. Na de terugkeer gaat een reis vanzelf naar het archief en telt de app af naar de volgende.</div></section><div class="stripe"></div>
  <div class="pad">${rzNote ? `<div class="card tip" role="status">${esc(rzNote)}</div>` : ""}
  <div class="card"><div class="tstats"><div><b>${S.trips.length}</b><span>${S.trips.length === 1 ? "reis" : "reizen"}</span></div><div><b>${tot.d}</b><span>reisdagen</span></div><div><b>${tot.dj}</b><span>dagboekdagen</span></div><div><b>${tot.ph}</b><span>foto's</span></div></div></div>
  ${groups.map(([g, t]) => { const l = sorted.filter(r => tripStatus(r) === g); if (g === "geweest") l.reverse(); return l.length ? `<h3>${t}</h3>${l.map(card).join("")}` : ""; }).join("")}
  <details class="card" style="margin-top:18px"><summary><b>+ Nieuwe reis toevoegen</b></summary>
    <form id="ntrip" class="form"><label>Naam<input id="nt_n" required placeholder="Bijv. Nieuw-Zeeland 2028"></label>
    <div class="two"><label>Vertrek<input type="date" id="nt_d" required></label><label>Terug<input type="date" id="nt_e"></label></div>
    <label>Reisgids<select id="nt_p">${pkOptions(imported.length ? imported[imported.length - 1].id : "algemeen")}</select></label>
    <p class="small muted" style="margin:0">Staat je bestemming er niet tussen? Kies Algemene reis en vul hieronder land, vlag, tijdzone en kleur in. Dan krijg je ook de algemene checklist, de paklijst-sjablonen, het dagboek, de noodkaart en de spellen.</p>
    ${eigenFields("nt", { pk: "algemeen" })}
    <button class="big green" type="submit">Reis toevoegen</button></form></details>
  <details class="card"><summary><b>Reispakket importeren</b></summary>
    <p class="small muted">Een reispakket is een bestand met de reisgids voor één land: thema en kleuren, taal en zinnen, plekken met weetjes, checklist, paklijst, bingo, noodnummers en tijdzone. Persoonlijke gegevens horen er niet in: die importeer je per reis onder Reis › Delen.</p>
    <label class="btn" style="display:inline-block">Kies bestand<input type="file" id="pkfile" accept=".json,application/json,text/plain" hidden></label>
    <textarea id="pktext" rows="3" placeholder="Of plak hier de inhoud van het reispakket" style="width:100%;margin-top:10px" aria-label="Reispakket als tekst"></textarea><button class="btn" data-rz="pkimp" style="margin-top:8px">Importeer pakket</button>
    <p class="small" style="margin:10px 0 0"><a href="reispakket-voorbeeld.json" download>Download een voorbeeldpakket</a> om te zien hoe het werkt.</p>
    ${imported.length ? `<h4 style="margin:14px 0 6px">Geïmporteerd</h4>${imported.map(p => { const used = S.trips.some(t => t.pk === p.id); return `<div class="row small" style="justify-content:space-between;margin:4px 0"><span>${esc(p.vlag || "")} ${esc(p.naam || p.id)}${p.versie ? ` · versie ${esc(String(p.versie))}` : ""}</span>${used ? `<span class="muted">in gebruik</span>` : `<button class="mini" data-rz="pkdel|${esc(p.id)}">verwijder</button>`}</div>`; }).join("")}` : ""}
  </details></div>`;
}
function addTripRec(naam, depart, end, pk) {
  const id = "r-" + uid(), rec = { id, pk, naam, depart, end: end && end >= depart ? end : "" };
  S.trips.push(rec); S.tripData[id] = normTD({}, rec); return rec;
}
function importPakket(txt) {
  let p; try { p = JSON.parse(txt); } catch (e) { return "Dit is geen geldig bestand."; }
  if (!p || p.type !== "vamos-reispakket") return "Dit is geen reispakket voor deze app (type moet vamos-reispakket zijn).";
  if (!/^[a-z0-9-]{2,40}$/.test(String(p.id || "")) || ["peru", "algemeen"].includes(p.id)) return "Het pakket heeft geen geldige id (kleine letters, cijfers en streepjes).";
  if (!p.naam) return "Het pakket heeft geen naam.";
  const was = !!S.pakketten[p.id]; S.pakketten[p.id] = p; delete PKC[p.id];
  S.trips.filter(t => t.pk === p.id).forEach(t => normTD(S.tripData[t.id], t));
  storeTrip(); S.curTrip = null; syncTrip(true); save();
  const pk = pkOf(p.id);
  return `${was ? "Bijgewerkt" : "Geïmporteerd"}: ${pk.naam}. ${pk.plekken.length} plekken, ${pk.zinnen.reduce((n, c) => n + c.rows.length, 0)} zinnen, ${Object.keys(pk.bingo).length} bingokaart(en).${S.trips.some(t => t.pk === p.id) ? "" : " Koppel het aan een reis via Wijzig, of voeg een nieuwe reis toe."}`;
}
function delTrip(id) {
  const td = S.tripData[id];
  Object.values((td && td.journal) || {}).forEach(j => (j.ph || []).forEach(key => idbDo("readwrite", st => st.delete(key)).catch(() => {})));
  if (S.curTrip === id) S.curTrip = null;
  S.trips = S.trips.filter(t => t.id !== id); delete S.tripData[id]; if (S.pin === id) S.pin = null;
  syncTrip(true); save();
}

/* ---------- noodkaart ---------- */
function tripNood() {
  const pk = PK(), td = TD(), me = S.noodMe, ps = PLAYERS(), day = S.trip.days.find(d => d.date === tripToday());
  const tel = (n, l) => `<a class="numbtn ${String(n).length > 6 ? "long" : ""}" href="tel:${esc(String(n).replace(/[^\d+]/g, ""))}"><b>${esc(n)}</b><span>${esc(l)}</span></a>`;
  const has = x => String(x || "").trim();
  return `<div class="explain">Alles op deze kaart staat alleen op deze telefoon (en in je back-up). Vul het vóór vertrek in, en laat je partner het op de eigen telefoon ook doen.</div>
  <div class="card nood"><h3 style="margin-top:0">Alarmnummers ${esc(pk.land === "het buitenland" ? "" : "in " + pk.land)}</h3>
    ${pk.alarm.length ? `<div class="nums">${pk.alarm.map(a => tel(a[1], a[0])).join("")}</div>` : `<p class="small muted">Dit staat niet in de reisgids. Zet het nummer hieronder bij Ambassade en extra nummers.</p>`}
    <h3>Hulp vanuit Nederland</h3><div class="nums">${tel("+31 247 247 247", "BZ Contactcenter, dag en nacht")}${has(me.verzTel) ? tel(me.verzTel, "Alarmcentrale verzekering") : ""}</div>
    ${has(td.nood.amb) ? `<p class="nline"><b>Ambassade en extra nummers</b><span>${esc(td.nood.amb)}</span></p>` : ""}
    ${day && day.stay ? `<p class="nline"><b>Slapen vandaag</b><span>${esc(day.stay)}${day.place ? `, ${esc(day.place)}` : ""}</span></p>` : ""}
    ${has(me.verz) || has(me.polis) ? `<p class="nline"><b>Reisverzekering</b><span>${esc(me.verz)}${me.polis ? ` · polis <b>${esc(me.polis)}</b>` : ""}</span></p>` : ""}
    ${has(me.iceNaam) || has(me.iceTel) ? `<p class="nline"><b>Contact thuis</b><span>${esc(me.iceNaam)} ${me.iceTel ? `· <a href="tel:${esc(me.iceTel.replace(/[^\d+]/g, ""))}">${esc(me.iceTel)}</a>` : ""}</span></p>` : ""}
    ${ps.filter(p => has(me.med[p.k])).map(p => `<p class="nline"><b>Medisch · ${esc(p.name)}</b><span style="white-space:pre-wrap">${esc(me.med[p.k])}</span></p>`).join("")}
  </div>
  <details class="card" ${has(me.verz) || has(me.iceTel) ? "" : "open"}><summary><b>Gegevens invullen of aanpassen</b></summary>
    <form id="noodform" class="form"><p class="small muted" style="margin:0">Verzekering, contact thuis en medische info blijven voor al jullie reizen bewaard. Ambassade en extra nummers horen bij deze reis.</p>
    <div class="two"><label>Reisverzekering<input id="nd_v" value="${esc(me.verz)}" placeholder="Naam verzekeraar"></label><label>Polisnummer<input id="nd_p" value="${esc(me.polis)}"></label></div>
    <label>Alarmcentrale verzekering (telefoon)<input id="nd_vt" type="tel" value="${esc(me.verzTel)}" placeholder="+31 …"></label>
    <div class="two"><label>Contact thuis<input id="nd_in" value="${esc(me.iceNaam)}" placeholder="Naam"></label><label>Telefoon<input id="nd_it" type="tel" value="${esc(me.iceTel)}"></label></div>
    ${ps.map(p => `<label>Medisch · ${esc(p.name)}<textarea id="nd_m${p.k}" rows="2" placeholder="Medicijnen, allergieën, bloedgroep">${esc(me.med[p.k] || "")}</textarea></label>`).join("")}
    <label>Ambassade en extra nummers (deze reis)<textarea id="nd_a" rows="2" placeholder="Adres en telefoon van de ambassade of het consulaat">${esc(td.nood.amb || "")}</textarea></label>
    <button class="big green" type="submit">Opslaan</button></form></details>`;
}

/* ---------- paklijst met sjablonen ---------- */
let pakEdit = false;
const enc = s => encodeURIComponent(s);
function packCats() {
  const pk = PK(), td = TD(), out = [], seen = new Set();
  const add = (cat, items) => { const its = items.filter(x => x && !seen.has(x)); its.forEach(x => seen.add(x)); if (!its.length) return; const c = out.find(o => o.cat === cat); if (c) c.items.push(...its); else out.push({ cat, items: its }); };
  add("Altijd mee", S.packTpl.vast);
  td.packSel.forEach(id => { if (id === "pk") pk.paklijst.forEach(c => add(c.cat, c.items)); else { const t = S.packTpl.tpls.find(x => x.id === id); if (t) t.cats.forEach(c => add(c.cat, c.items)); } });
  return { cats: out, extra: S.trip.extraPack.filter(x => !seen.has(x)) };
}
function tripPak() {
  const pk = PK(), td = TD(), sel = new Set(td.packSel), pc = packCats(), pkd = S.trip.packs[S.active];
  const all = [...pc.cats.flatMap(c => c.items), ...pc.extra], n = all.filter(x => pkd[x]).length;
  const tpls = [...(pk.paklijst.length ? [{ id: "pk", naam: `Uit de reisgids (${pk.naam})` }] : []), ...S.packTpl.tpls];
  const pbtn = x => `<button class="pack ${pkd[x] ? "on" : ""}" data-pack="${esc(x)}">${pkd[x] ? "✓ " : ""}${esc(x)}</button>`;
  const edit = pakEdit ? `<div class="card"><h3 style="margin-top:0">Altijd mee</h3><p class="small muted" style="margin-top:0">Dit komt op de paklijst van élke reis, zoals je GoPro en accessoires.</p>
      <div class="packs">${S.packTpl.vast.map(x => `<span class="pack edit">${esc(x)}<button class="mini" data-rz="vrm|${enc(x)}" aria-label="${esc(x)} verwijderen">✕</button></span>`).join("") || `<span class="small muted">Nog leeg.</span>`}</div>
      <form id="pvform" class="row" style="margin-top:10px"><input id="pv_t" required placeholder="Bijv. GoPro + houder" style="flex:1" aria-label="Altijd mee: nieuw item"><button class="btn" type="submit">Toevoegen</button></form></div>
    ${S.packTpl.tpls.map(t => `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Sjabloon: ${esc(t.naam)}</h3><button class="mini" data-rz="trm|${esc(t.id)}">${rzArm === "trm" + t.id ? "zeker?" : "sjabloon weg"}</button></div>
      ${t.cats.map((c, ci) => `<div class="small muted" style="margin:10px 0 4px"><b>${esc(c.cat)}</b></div><div class="packs">${c.items.map(x => `<span class="pack edit">${esc(x)}<button class="mini" data-rz="irm|${esc(t.id)}|${ci}|${enc(x)}" aria-label="${esc(x)} verwijderen">✕</button></span>`).join("")}</div>`).join("")}
      <form id="tf-${esc(t.id)}" class="form" style="margin-top:10px"><div class="two"><label>Groep<input id="tfc-${esc(t.id)}" list="dl-${esc(t.id)}" value="${esc((t.cats[0] || {}).cat || t.naam)}"><datalist id="dl-${esc(t.id)}">${t.cats.map(c => `<option value="${esc(c.cat)}">`).join("")}</datalist></label><label>Item<input id="tfi-${esc(t.id)}" required placeholder="Nieuw item"></label></div><button class="btn" type="submit">Toevoegen aan ${esc(t.naam)}</button></form></div>`).join("")}
    <div class="card"><form id="tnew" class="row"><input id="tn_n" required placeholder="Naam nieuw sjabloon, bijv. Duiken" style="flex:1" aria-label="Naam nieuw sjabloon"><button class="btn" type="submit">Sjabloon maken</button></form></div>` : "";
  return `<div class="card" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>Paklijst van ${esc(P().name)}</b><span class="small muted">${n} van ${all.length} ingepakt</span></div><div class="bar" style="margin-top:8px"><span style="width:${Math.round(n / Math.max(1, all.length) * 100)}%"></span></div>
    <p class="small muted" style="margin:8px 0 0">Iedereen heeft een eigen lijst. Wissel van persoon onder <b>Ik</b>.</p></div>
  <div class="card"><b>Sjablonen voor deze reis</b><div class="packs" style="margin-top:8px">${tpls.map(t => `<button class="pack tplchip ${sel.has(t.id) ? "on" : ""}" data-rz="tsel|${esc(t.id)}" aria-pressed="${sel.has(t.id)}">${sel.has(t.id) ? "✓ " : ""}${esc(t.naam)}</button>`).join("")}</div>
    <button class="btn" data-rz="pedit" style="margin-top:10px">${pakEdit ? "Klaar met aanpassen" : "Sjablonen en vaste spullen aanpassen"}</button></div>
  ${edit}
  ${pc.cats.map(c => `<div class="card"><h3 style="margin-top:0">${esc(c.cat)}</h3><div class="packs">${c.items.map(pbtn).join("")}</div></div>`).join("")}
  <div class="card"><h3 style="margin-top:0">Alleen voor deze reis</h3><div class="packs">${pc.extra.map(pbtn).join("")}</div>
    <form id="pform" class="row" style="margin-top:10px"><input id="p_t" required placeholder="Iets toevoegen" style="flex:1" aria-label="Iets toevoegen aan deze reis"><button class="btn" type="submit">Toevoegen</button></form></div>
  <div class="card"><button class="btn" data-act2="unpack">Alles uitvinken (voor de terugreis)</button></div>`;
}

/* ---------- spiekbrief voor een reis zonder Spaans ---------- */
function viewSpiekPk() {
  const pk = PK(), td = TD(), v = pk.valuta, koers = td.koers || (v && v.koers) || 1;
  return `<section class="hero lite" style="background:var(--orange)"><h1>Spiekbrief</h1><div class="sub">Voor onderweg in ${esc(pk.land)}.${pk.zinnen.length ? ` Tik op ${I.play.replace("<svg", '<svg style="width:1em;height:1em;vertical-align:-2px"')} om een zin te horen.` : ""}</div></section><div class="stripe"></div>
  ${pinBanner()}<div class="spgrid">
  ${clockHtml()}
  <div class="card nood"><h3 style="margin-top:0"><span class="dot" style="background:var(--coral)"></span>Nood</h3>${pk.alarm.length ? `<div class="nums">${pk.alarm.map(a => `<a class="numbtn" href="tel:${esc(a[1].replace(/[^\d+]/g, ""))}"><b>${esc(a[1])}</b><span>${esc(a[0])}</span></a>`).join("")}</div>` : ""}<button class="btn" data-rz="nood" style="margin-top:10px">Open de noodkaart</button></div>
  ${v ? `<div class="card" id="vcalc"><h3 style="margin-top:0"><span class="dot" style="background:var(--yellow)"></span>Rekenhulp ${esc(v.code)} en euro</h3>
    <div class="two"><label>${esc(v.teken)} ${esc(v.naam || v.code)}<input id="vc1" inputmode="decimal" placeholder="Bijv. 25" autocomplete="off"></label><label>Euro (€)<input id="vc2" inputmode="decimal" placeholder="Bijv. 10" autocomplete="off"></label></div>
    <label class="small muted" style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">Koers: 1 euro = <input id="vck" inputmode="decimal" value="${String(koers).replace(".", ",")}" style="width:90px" aria-label="Koers"> ${esc(v.code)}</label></div>` : ""}
  ${pk.zinnen.map(c => `<div class="card spsec"><h3 style="margin-top:0"><span class="dot" style="background:var(--teal)"></span>${esc(c.cat)}</h3>${c.rows.map(zrow).join("")}</div>`).join("") || `<div class="card"><p class="small muted" style="margin:0">Er staan nog geen zinnen in de reisgids van deze reis. Ze komen hier zodra je een reispakket met zinnen importeert.</p></div>`}
  </div>`;
}

/* ---------- spel: Weet je nog? (quiz uit jullie eigen dagboek) ---------- */
function daysOfRec(r) {
  const td = S.tripData[r.id] || {}, ds = (((td.trip || {}).days) || []).filter(d => d.date).sort((a, b) => a.date < b.date ? -1 : 1);
  if (ds.length) return ds;
  const n = Math.min(60, Math.max(1, daysBetween(r.depart, recEnd(r)) + 1));
  return Array.from({ length: n }, (_, i) => ({ date: addDays(r.depart, i), place: "", title: "" }));
}
function wjnPool() {
  storeTrip(); const multi = S.trips.length > 1, E = [];
  S.trips.forEach(r => { const jr = (S.tripData[r.id] || {}).journal || {};
    daysOfRec(r).forEach((d, i) => { const j = jr[d.date]; if (!j || !(j.hl || j.eten || j.stars || (j.ph || []).length)) return;
      const pl = (d.place || d.title || "").trim(), tag = multi ? ` (${r.naam})` : "";
      E.push({ r, i, d, j, pl: pl ? pl + tag : `Dag ${i + 1}${tag}`, dl: `dag ${i + 1}${tag}` }); }); });
  return E;
}
function wjnQs(E) {
  const labels = [...new Set(E.map(e => e.pl))], Q = [];
  const opts = right => shuffle([right, ...shuffle(labels.filter(l => l !== right)).slice(0, 3)]);
  E.forEach(e => {
    if (labels.length >= 3) {
      if (e.j.hl) Q.push({ q: "Waar was dit jullie mooiste moment?", quote: e.j.hl, right: e.pl, opts: opts(e.pl), e });
      if (e.j.eten) Q.push({ q: "Waar aten jullie dit?", quote: e.j.eten, right: e.pl, opts: opts(e.pl), e });
      (e.j.ph || []).slice(0, 2).forEach(key => Q.push({ q: "Waar is deze foto gemaakt?", ph: key, right: e.pl, opts: opts(e.pl), e }));
    }
    if (e.j.stars) { const s = e.j.stars, o = shuffle([1, 2, 3, 4, 5].filter(x => x !== s)).slice(0, 3); Q.push({ q: `Hoeveel sterren gaven jullie ${e.dl}?`, quote: e.d.title || e.d.place || "", right: "★".repeat(s), opts: shuffle([s, ...o]).sort((a, b) => a - b).map(n => "★".repeat(n)), e }); }
  });
  const H = E.filter(e => e.j.hl);
  for (let k = 0; k < Math.min(4, Math.floor(H.length / 2)); k++) { const [a, b] = shuffle(H); if (a.d.date === b.d.date) continue; const f = a.d.date < b.d.date ? a : b; Q.push({ q: "Wat gebeurde er eerder?", right: f.j.hl, opts: shuffle([a.j.hl, b.j.hl]), e: f }); }
  return shuffle(Q).slice(0, 10);
}
function openWjn() { const E = wjnPool(), qs = E.length >= 3 ? wjnQs(E) : []; R = { kind: "wjn", qs, i: 0, ok: 0, pick: null, n: E.length }; openStage(); wjnShow(); }
function wjnShow() {
  const top = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">Weet je nog?</b>${R.qs.length ? `<span class="small muted">${pIcon("heart")} ${R.ok} goed</span>` : ""}</div>`;
  if (R.qs.length < 3) { stage.innerHTML = `${top}<div class="qwrap"><div class="mycard"><h2 class="display">Nog even geduld</h2><p>Dit spel maakt vragen uit jullie eigen reisdagboek: mooiste momenten, wat jullie aten, cijfers en foto's. Er ${R.n === 1 ? "is" : "zijn"} nu ${R.n} ${R.n === 1 ? "dag" : "dagen"} ingevuld. Vul minstens drie dagen in (met een plek in het schema), dan kunnen jullie spelen.</p><p class="small muted">Het leukste is het een paar weken of maanden na de reis, of op de terugvlucht.</p></div><div style="margin-top:auto;padding-top:14px"><button class="big purple" data-rz="wdag">Naar het dagboek</button></div></div>`; return; }
  if (R.i >= R.qs.length) { const pct = Math.round(R.ok / R.qs.length * 100); if (pct >= 70) { sWin(); confetti(); }
    stage.innerHTML = `${top}<div class="qwrap"><div class="mycard" style="text-align:center"><h2 class="display">${R.ok} van ${R.qs.length}</h2><p>${pct >= 90 ? "Jullie weten het nog allemaal!" : pct >= 60 ? "Mooi, het meeste zit er nog in." : "Tijd om het dagboek weer eens door te lezen."}</p></div><div style="margin-top:auto;padding-top:14px;display:grid;gap:10px"><button class="big purple" data-rz="wagain">Nieuwe ronde</button><button class="big green" data-act="close">Klaar</button></div></div>`; return; }
  const q = R.qs[R.i], done = R.pick !== null, e = q.e;
  stage.innerHTML = `${top}<div class="qwrap"><div class="small muted" style="text-align:center">Vraag ${R.i + 1} van ${R.qs.length} · samen overleggen</div>
    <div class="mycard"><h2 class="display" style="font-size:1.4rem">${esc(q.q)}</h2>${q.quote ? `<p class="wquote">“${esc(q.quote)}”</p>` : ""}${q.ph ? `<div class="ph wph" data-key="${esc(q.ph)}"><img alt="Foto uit het dagboek"></div>` : ""}</div>
    <div class="wopts">${q.opts.map((o, k) => `<button class="wopt ${done ? (o === q.right ? "ok" : k === R.pick ? "no" : "") : ""}" data-rz="wpick|${k}" ${done ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
    ${done ? `<div class="mysolve ${q.opts[R.pick] === q.right ? "ok" : ""}"><b>${q.opts[R.pick] === q.right ? "Goed onthouden!" : "Bijna…"}</b><p>${esc(e.r.naam)} · dag ${e.i + 1} · ${esc(fmtDate(e.d.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}${e.d.place ? ` · ${esc(e.d.place)}` : ""}</p>${e.j.hl ? `<p><b>Mooiste moment:</b> ${esc(e.j.hl)}</p>` : ""}${e.j.eten ? `<p><b>Gegeten:</b> ${esc(e.j.eten)}</p>` : ""}${e.j.stars ? `<p>${"★".repeat(e.j.stars)}</p>` : ""}</div>` : ""}
    ${done ? `<div style="margin-top:auto;padding-top:14px"><button class="big purple" data-rz="wnext">${R.i + 1 < R.qs.length ? "Volgende vraag" : "Bekijk de score"}</button></div>` : ""}</div>`;
  if (q.ph) loadPhotos();
}

/* ---------- spel: Spot het onderweg (bingo voor in de auto, per land) ---------- */
const RLINES = (() => { const L = []; for (let r = 0; r < 4; r++) L.push([0, 1, 2, 3].map(c => r * 4 + c)); for (let c = 0; c < 4; c++) L.push([0, 1, 2, 3].map(r => r * 4 + c)); L.push([0, 5, 10, 15], [3, 6, 9, 12]); return L; })();
const ritLines = () => RLINES.filter(l => l.every(i => S.rit.on[i])).length;
function newRit() { S.rit = { items: shuffle(PK().spot).slice(0, 16), on: {} }; save(); }
function openRit() { if (!S.rit) newRit(); R = { kind: "rit" }; openStage(); ritShow(); }
function ritShow(msg) {
  const lines = ritLines(), n = Object.values(S.rit.on).filter(Boolean).length;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">Spot het onderweg · ${esc(PK().vlag)}</b><span class="small muted">${lines} ${lines === 1 ? "rij" : "rijen"}</span></div>
  <div class="qwrap">${msg ? `<div class="bingomsg pop">${esc(msg)}</div>` : ""}
    <div class="ritgrid">${S.rit.items.map((it, i) => `<button class="rc ${S.rit.on[i] ? "on" : ""}" data-rz="rtap|${i}" aria-pressed="${!!S.rit.on[i]}">${esc(it)}</button>`).join("")}</div>
    <p class="small muted" style="text-align:center">Samen spotten: wie iets ziet, roept het en tikt het aan. Een hele rij, kolom of diagonaal is bingo. ${n} van 16 gezien.</p>
    <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px"><button class="big purple" data-rz="rnew">Nieuwe kaart voor de volgende rit</button></div></div>`;
}

/* ---------- klikken, formulieren en invoer van dit deel ---------- */
function rzAct(a, x, y, z, el) {
  const P = () => (S.trip.plan || []).find(q => q.id === x);
  if (a === "auto") return openAuto();
  if (a === "tb") return openTb(x);
  if (a === "gplan") { cur = "reis"; sub = null; tripSub = "plan"; planOpen = (nextPlan() || {}).id || null; render(); scrollTo(0, 0); return; }
  if (a === "popen") { planOpen = planOpen === x ? null : x; planArm = null; if (cur !== "reis" || tripSub !== "plan") { cur = "reis"; tripSub = "plan"; } render(); const c = document.querySelector(`[data-rz="popen|${x}"]`); if (c && planOpen) c.closest(".planitem").scrollIntoView({ block: "start" }); return; }
  if (a === "pdone") { const it = P(); if (it) { it.status = "geboekt"; save(); render(); } return; }
  if (a === "preopen") { const it = P(); if (it) { it.status = it.opts.length ? "vergelijk" : "open"; save(); render(); } return; }
  if (a === "pup" || a === "pdown") { const pl = S.trip.plan, i = pl.findIndex(q => q.id === x), j = a === "pup" ? i - 1 : i + 1; if (i < 0 || j < 0 || j >= pl.length) return; [pl[i], pl[j]] = [pl[j], pl[i]]; save(); render(); const b = document.querySelector(`[data-rz="${a}|${x}"]`); if (b && !b.disabled) b.focus(); return; }
  if (a === "pdel") { if (planArm !== x) { planArm = x; render(); return; } S.trip.plan = S.trip.plan.filter(q => q.id !== x); planArm = null; planOpen = null; save(); render(); return; }
  if (a === "odel") { const it = P(); if (it) { it.opts = it.opts.filter(o => o.id !== y); if (it.keuze === y) it.keuze = null; if (!it.opts.length && it.status === "vergelijk") it.status = "open"; save(); render(); } return; }
  if (a === "okies") { const it = P(), o = it && it.opts.find(q => q.id === y); if (!o) return;
    const b = { id: uid(), type: TYPES[it.type] ? it.type : "overig", title: `${it.t} · ${o.naam}`, date: "", time: "", place: "", ref: "", link: o.link || "", notes: `Gekozen via het boekplan.${o.prijs ? ` Totaalprijs € ${money(+o.prijs)}.` : ""}${o.notitie ? " " + o.notitie : ""}` };
    S.trip.bookings.push(b); it.status = "geboekt"; it.keuze = o.id; it.bid = b.id; save(); sGood(); render(); toast(`Bij Geboekt gezet. Vul daar de datum en het boekingsnummer aan.`); return; }
  if (a === "pin") { S.pin = x === autoTripIdNoPin() ? null : x; tEdit = null; rzNote = ""; syncTrip(); save(); cur = "home"; sub = null; tripSub = null; render(); scrollTo(0, 0); return; }
  if (a === "unpin") { S.pin = null; syncTrip(); save(); tripSub = null; render(); scrollTo(0, 0); return; }
  if (a === "edit") { tEdit = tEdit === x ? null : x; rzArm = null; render(); return; }
  if (a === "del") { if (rzArm !== "del" + x) { rzArm = "del" + x; el.textContent = "Zeker? Tik nog een keer: schema, dagboek en foto's van deze reis gaan weg"; setTimeout(() => { if (rzArm === "del" + x) rzArm = null; }, 5000); return; } rzArm = null; tEdit = null; delTrip(x); rzNote = "Reis verwijderd."; render(); return; }
  if (a === "pkimp") { rzNote = importPakket($("pktext").value); render(); scrollTo(0, 0); return; }
  if (a === "pkdel") { if (S.trips.some(t => t.pk === x)) return; delete S.pakketten[x]; delete PKC[x]; save(); rzNote = "Reispakket verwijderd."; render(); return; }
  if (a === "nood") { cur = "reis"; sub = null; tripSub = "nood"; render(); scrollTo(0, 0); return; }
  if (a === "trips") { cur = "trips"; pushView(); render(); scrollTo(0, 0); return; }
  if (a === "tsel") { const s = TD().packSel, i = s.indexOf(x); if (i >= 0) s.splice(i, 1); else s.push(x); save(); render(); return; }
  if (a === "pedit") { pakEdit = !pakEdit; rzArm = null; render(); return; }
  if (a === "vrm") { const v = decodeURIComponent(x); S.packTpl.vast = S.packTpl.vast.filter(i => i !== v); save(); render(); return; }
  if (a === "irm") { const t = S.packTpl.tpls.find(q => q.id === x), c = t && t.cats[+y]; if (c) { const v = decodeURIComponent(z); c.items = c.items.filter(i => i !== v); t.cats = t.cats.filter(q => q.items.length); save(); render(); } return; }
  if (a === "trm") { if (rzArm !== "trm" + x) { rzArm = "trm" + x; render(); setTimeout(() => { if (rzArm === "trm" + x) { rzArm = null; } }, 4000); return; } rzArm = null; S.packTpl.tpls = S.packTpl.tpls.filter(t => t.id !== x); S.trips.forEach(t => { const td = S.tripData[t.id]; td.packSel = td.packSel.filter(i => i !== x); }); save(); render(); return; }
}
const autoTripIdNoPin = () => autoTripId();
document.addEventListener("click", e => {
  const t = e.target.closest("[data-rz],[data-sayl]"); if (!t || t.closest("#stage")) return;
  if (t.dataset.sayl !== undefined) { sayLang(t.dataset.sayl, PK().taalcode || PK().taal || "en"); return; }
  const [a, x, y, z] = t.dataset.rz.split("|"); rzAct(a, x, y, z, t);
});
stage.addEventListener("click", e => {
  const b = e.target.closest("[data-rz]"); if (!b || !R) return;
  e.stopPropagation();
  const [a, x] = b.dataset.rz.split("|");
  if (a === "wpick" && R.kind === "wjn" && R.pick === null) { R.pick = +x; const q = R.qs[R.i]; if (q.opts[R.pick] === q.right) { R.ok++; sGood(); } else sBad(); return wjnShow(); }
  if (a === "wnext") { R.i++; R.pick = null; wjnShow(); stage.scrollTop = 0; return; }
  if (a === "wagain") return openWjn();
  if (a === "wdag") { closeStage(); cur = "reis"; sub = null; tripSub = "dagboek"; render(); scrollTo(0, 0); return; }
  if (a === "rtap") { const before = ritLines(), i = +x; S.rit.on[i] = !S.rit.on[i]; save(); const after = ritLines(), full = Object.values(S.rit.on).filter(Boolean).length === 16;
    if (after > before) { sWin(); confetti(); return ritShow(full ? "Volle kaart! Jullie hebben alles gespot." : "Bingo! Een hele rij."); }
    if (S.rit.on[i]) sGood(); return ritShow(); }
  if (a === "rnew") { newRit(); return ritShow("Nieuwe kaart. Goede rit!"); }
  if (a === "atog") { S.auto = !S.auto; applyAuto(); save(); return autoShow(); }
  if (a === "amyst") return mystOpen(x);
  if (a === "arit") return openRit();
  if (R.kind === "tb") { if (a === "tbprev") R.k = Math.max(0, R.k - 1); if (a === "tbnext") R.k = Math.min(R.slides.length, R.k + 1); if (a === "tbplay") { R.play = !R.play; if (R.play && R.k >= R.slides.length) R.k = 0; tbRun(); } if (a === "tbagain") { R.k = 0; R.play = true; tbRun(); } if (a === "tbprev" || a === "tbnext") R.play = false; return tbShow(); }
}, true);
document.addEventListener("submit", e => {
  const id = e.target.id, v = x => ($(x) ? $(x).value : "").trim();
  if (id === "ntrip") { e.preventDefault(); if (!v("nt_n") || !v("nt_d")) return; const r = addTripRec(v("nt_n").slice(0, 60), v("nt_d"), v("nt_e"), v("nt_p") || "algemeen"); r.eigen = readEigen("nt"); normTD(S.tripData[r.id], r); syncTrip(); if (S.curTrip === r.id) applyTheme(); save(); rzNote = `${r.naam} is toegevoegd.${S.curTrip === r.id ? "" : " De app telt eerst af naar de reis die het eerst komt."}`; render(); scrollTo(0, 0); }
  if (id.startsWith("tform-")) { e.preventDefault(); const r = S.trips.find(t => t.id === e.target.dataset.tid); if (!r || !v("te_d")) return;
    r.naam = v("te_n").slice(0, 60) || r.naam; r.depart = v("te_d"); r.end = v("te_e") && v("te_e") >= r.depart ? v("te_e") : ""; const np = v("te_p") || r.pk;
    r.eigen = readEigen("te");
    if (np !== r.pk) { r.pk = np; delete S.tripData[r.id].packSel; normTD(S.tripData[r.id], r); }
    if (S.curTrip === r.id) { S.depart = r.depart; } storeTrip(); S.curTrip = null; syncTrip(true); tEdit = null; save(); rzNote = "Opgeslagen."; render(); scrollTo(0, 0); }
  if (id === "noodform") { e.preventDefault(); const me = S.noodMe; me.verz = v("nd_v"); me.polis = v("nd_p"); me.verzTel = v("nd_vt"); me.iceNaam = v("nd_in"); me.iceTel = v("nd_it"); me.med.a = v("nd_ma").slice(0, 1000); me.med.b = v("nd_mb").slice(0, 1000); TD().nood.amb = v("nd_a").slice(0, 1000); save(); render(); scrollTo(0, 0); }
  if (id === "drform") { e.preventDefault(); const sc = num(v("dr_s")), rv = parseInt(v("dr_r"), 10); S.drempel = { score: sc !== null ? Math.max(0, Math.min(5, sc)) : 4.5, reviews: isFinite(rv) ? Math.max(0, rv) : 100, recent: $("dr_rc").checked, cc: $("dr_cc").checked, ann: $("dr_an").checked }; save(); render(); }
  if (id === "pnew") { e.preventDefault(); const t = v("pn_t").slice(0, 120); if (!t) return; S.trip.plan.push({ id: "p-" + uid(), t, type: v("pn_type") || "overig", lic: $("pn_l").checked, status: "open", opts: [] }); save(); render(); }
  if (id.startsWith("of-")) { e.preventDefault(); const it = (S.trip.plan || []).find(q => q.id === e.target.dataset.pid); if (!it) return; const f = e.target, g = x => f.querySelector("#" + x);
    const n = (g("o_n").value || "").trim().slice(0, 80); if (!n) return; const pr = num(g("o_p").value), sc = num(g("o_s").value), rv = parseInt(g("o_r").value, 10), link = (g("o_link").value || "").trim();
    it.opts.push({ id: "o-" + uid(), naam: n, prijs: pr !== null ? Math.max(0, pr) : 0, score: sc !== null ? Math.max(0, Math.min(5, sc)) : 0, reviews: isFinite(rv) ? Math.max(0, rv) : 0, ann: g("o_a").value, recent: g("o_rc").checked, cc: g("o_cc").checked, lic: g("o_l") ? g("o_l").checked : false, link: /^https?:\/\//.test(link) ? link.slice(0, 400) : "", notitie: (g("o_note").value || "").trim().slice(0, 300) });
    if (it.status === "open") it.status = "vergelijk"; save(); render(); }
  if (id === "pvform") { e.preventDefault(); const x = v("pv_t").slice(0, 80); if (x && !S.packTpl.vast.includes(x)) S.packTpl.vast.push(x); save(); render(); }
  if (id === "tnew") { e.preventDefault(); const n = v("tn_n").slice(0, 40); if (!n) return; const t = { id: "t-" + uid(), naam: n, cats: [] }; S.packTpl.tpls.push(t); save(); render(); }
  if (id.startsWith("tf-")) { e.preventDefault(); const tid = id.slice(3), t = S.packTpl.tpls.find(q => q.id === tid); if (!t) return; const cat = v("tfc-" + tid).slice(0, 60) || t.naam, it = v("tfi-" + tid).slice(0, 80); if (!it) return;
    let c = t.cats.find(q => q.cat === cat); if (!c) t.cats.push(c = { cat, items: [] }); if (!c.items.includes(it)) c.items.push(it); save(); render(); const f = $("tfi-" + tid); if (f) f.focus(); }
});
document.addEventListener("change", e => {
  if (e.target.id === "pkfile" && e.target.files[0]) { const r = new FileReader(); r.onload = () => { rzNote = importPakket(String(r.result)); render(); scrollTo(0, 0); }; r.readAsText(e.target.files[0]); }
});
document.addEventListener("input", e => {
  const id = e.target.id; if (!["vc1", "vc2", "vck"].includes(id)) return;
  const k = num($("vck").value); if (id === "vck") { if (k) { TD().koers = k; save(); } return; }
  const val = num(e.target.value), o = $(id === "vc1" ? "vc2" : "vc1"); if (!k || val === null) { o.value = ""; return; }
  o.value = money(id === "vc1" ? val / k : val * k);
});

/* ================= v15: automodus, boekplan met vergelijken, reisgegevens overzetten, terugblik ================= */
/* ---------- boekplan: volgorde van boeken, met per onderdeel aanbieders vergelijken ---------- */
const PLAN_STATUS = { open: "Nog doen", vergelijk: "Aan het vergelijken", geboekt: "Geboekt" };
const PERU_PLAN = [
  { id: "p-salkantay", t: "Salkantay-trek (5 dagen) met Machu Picchu", type: "tour", lic: false,
    uitleg: "Eerst, want de trek bepaalt jullie Machu Picchu-dag. Vraag per aanbieder: zijn het Machu Picchu-kaartje, de trein terug en de bus naar de ingang inbegrepen? Welk circuit krijgen jullie? Kunnen ze Route 1-A (Machu Picchu-berg) of 3-A (Huayna Picchu) erbij boeken? Geef paspoortnaam en -nummer precies door: de kaartjes staan op naam." },
  { id: "p-mpberg", t: "Machu Picchu: bergroute (1-A Machu Picchu-berg of 3-A Huayna Picchu)", type: "ticket", off: true,
    uitleg: "Zit de bergroute niet in het trekpakket? Koop hem zelf op tuboleto.cultura.pe, de officiële site van het ministerie van Cultuur, zodra de trekdatum vastligt. Route 1-A gaat naar het hoogste punt (3.082 m) en heeft ingangen om 7:00 en 9:00. Let op: elke route is een apart kaartje op naam." },
  { id: "p-manu", t: "Manu-tour", type: "tour", uitleg: "Manu-tours vertrekken op vaste dagen in kleine groepen. Leg de data vast zodra de trek rond is, want die twee moeten op elkaar aansluiten." },
  { id: "p-vervoer", t: "Vervoer tussen de steden (bussen, eventueel een binnenlandse vlucht)", type: "bus", uitleg: "Boek zodra het schema vastligt. Vergelijk vooral veiligheid en comfort (ligstoelen bij nachtbussen), niet alleen de prijs." },
  { id: "p-special", t: "Bijzondere overnachtingen", type: "hotel", uitleg: "De paar echt speciale nachten (bijvoorbeeld een lodge of de oase van Huacachina) raken het eerst vol. Kies bij voorkeur gratis annuleren." },
  { id: "p-tours", t: "Dagtours: Colca, Humantay, mountainbike Moray–Maras", type: "tour", uitleg: "Kan vaak ook ter plekke, maar vergelijk vooraf, dan weet je wat een eerlijke prijs is." },
  { id: "p-hotels", t: "Overige hotels", type: "hotel", uitleg: "Als laatste, met gratis annuleren. Dan kun je nog schuiven als het schema verandert." }
];
const DREMPEL_DEF = { score: 4.5, reviews: 100, recent: true, cc: true, ann: true };
const ANN = { gratis: "Gratis annuleren", deels: "Deels terug", geen: "Geen geld terug" };
let planOpen = null, planEdit = null, planArm = null;
function optCheck(it, o) {
  const d = S.drempel, why = [];
  if (!(+o.score >= d.score)) why.push(`score onder ${String(d.score).replace(".", ",")}`);
  if (!(+o.reviews >= d.reviews)) why.push(`minder dan ${d.reviews} reviews`);
  if (d.recent && !o.recent) why.push("geen recente reviews");
  if (d.cc && !o.cc) why.push("geen creditcard");
  if (d.ann && o.ann === "geen") why.push("geen geld terug bij annuleren");
  if (it.lic && !o.lic) why.push("geen vergunning");
  return why;
}
function bestOpt(it) {
  const ok = (it.opts || []).filter(o => !optCheck(it, o).length && +o.prijs > 0);
  return ok.sort((a, b) => +a.prijs - +b.prijs)[0] || null;
}
const nextPlan = () => (S.trip.plan || []).find(p => p.status !== "geboekt");
function tripPlan() {
  const plan = S.trip.plan, d = S.drempel, nx = nextPlan(), nDone = plan.filter(p => p.status === "geboekt").length;
  const optCard = (it, o, best) => { const why = optCheck(it, o), isBest = best && best.id === o.id, chosen = it.keuze === o.id;
    return `<div class="optcard ${isBest ? "best" : ""} ${why.length ? "weak" : ""}"><div class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><div><b>${esc(o.naam)}</b>${isBest ? ` <span class="tag3">beste keus</span>` : ""}${chosen ? ` <span class="tag3">gekozen</span>` : ""}
      <div class="small muted">${o.prijs ? `€ ${money(+o.prijs)}` : "geen prijs"} · ${o.score ? String(o.score).replace(".", ",") + " ★" : "geen score"} · ${o.reviews || 0} reviews · ${ANN[o.ann] || "annuleren onbekend"}</div></div>
      <button class="mini" data-rz="odel|${esc(it.id)}|${esc(o.id)}" aria-label="${esc(o.naam)} verwijderen">✕</button></div>
      <div class="small ${why.length ? "" : "okline"}">${why.length ? "Valt af: " + esc(why.join(", ")) : "Betrouwbaar genoeg ✓"}</div>
      ${o.notitie ? `<div class="small">${esc(o.notitie)}</div>` : ""}
      <div class="row" style="margin-top:8px">${o.link && /^https?:\/\//.test(o.link) ? `<a class="btn" href="${esc(o.link)}" target="_blank" rel="noopener">Open site</a>` : ""}${it.status !== "geboekt" ? `<button class="btn" data-rz="okies|${esc(it.id)}|${esc(o.id)}">Deze boeken we</button>` : ""}</div></div>`; };
  const item = (it, i) => { const open = planOpen === it.id, best = bestOpt(it), n = (it.opts || []).length;
    return `<div class="card planitem ${it.status}"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:10px"><span class="pnum" aria-hidden="true">${it.status === "geboekt" ? "✓" : i + 1}</span>
      <div style="flex:1"><b>${esc(it.t)}</b><div class="small muted">${PLAN_STATUS[it.status]}${n ? ` · ${n} ${n === 1 ? "aanbieder" : "aanbieders"}` : ""}${best && it.status !== "geboekt" ? ` · beste keus: ${esc(best.naam)} (€ ${money(+best.prijs)})` : ""}${it.status === "geboekt" && it.keuze ? ` · ${esc(((it.opts || []).find(o => o.id === it.keuze) || {}).naam || "")}` : ""}</div></div>
      <div class="pmove"><button class="mini" data-rz="pup|${esc(it.id)}" aria-label="Eerder boeken" ${i ? "" : "disabled"}>↑</button><button class="mini" data-rz="pdown|${esc(it.id)}" aria-label="Later boeken" ${i < plan.length - 1 ? "" : "disabled"}>↓</button></div></div>
      ${it.uitleg ? `<p class="small" style="margin:8px 0 0">${esc(it.uitleg)}</p>` : ""}
      ${it.off ? `<p class="small" style="margin:6px 0 0"><b>Officieel kanaal:</b> <a href="https://tuboleto.cultura.pe" target="_blank" rel="noopener">tuboleto.cultura.pe</a></p>` : ""}
      <div class="row" style="margin-top:10px"><button class="btn" data-rz="popen|${esc(it.id)}" aria-expanded="${open}">${open ? "Sluit vergelijking" : n ? "Vergelijken" : "Aanbieders vergelijken"}</button>${it.status === "geboekt" ? `<button class="btn" data-rz="preopen|${esc(it.id)}">Toch weer open</button>` : `<button class="btn" data-rz="pdone|${esc(it.id)}">Al geboekt</button>`}</div>
      ${open ? `<div class="optlist">${(it.opts || []).map(o => optCard(it, o, best)).join("") || `<p class="small muted">Nog geen aanbieders. Voeg er minstens drie toe.</p>`}
        <details class="optform" ${n < 3 ? "open" : ""}><summary class="small"><b>+ Aanbieder toevoegen</b></summary><form id="of-${esc(it.id)}" class="form" data-pid="${esc(it.id)}">
          <label>Naam<input id="o_n" required placeholder="Naam van de organisatie"></label>
          <div class="two"><label>Totaalprijs (€, voor jullie samen)<input id="o_p" inputmode="decimal" placeholder="Bijv. 1240"></label><label>Reviewscore (0–5)<input id="o_s" inputmode="decimal" placeholder="Bijv. 4,8"></label></div>
          <div class="two"><label>Aantal reviews<input id="o_r" inputmode="numeric" placeholder="Bijv. 850"></label><label>Annuleren<select id="o_a"><option value="gratis">Gratis annuleren</option><option value="deels">Deels terug</option><option value="geen">Geen geld terug</option></select></label></div>
          <label class="row"><input type="checkbox" id="o_rc" checked> Recente reviews (afgelopen half jaar)</label>
          <label class="row"><input type="checkbox" id="o_cc" checked> Betalen met creditcard kan</label>
          ${it.lic ? `<label class="row"><input type="checkbox" id="o_l"> Heeft een officiële vergunning</label>` : ""}
          <label>Link<input id="o_link" type="url" placeholder="https://"></label>
          <label>Notitie<input id="o_note" placeholder="Wat zit erin, hoe snel reageerden ze?"></label>
          <button class="big green" type="submit">Toevoegen</button></form></details>
        <button class="mini" data-rz="pdel|${esc(it.id)}" style="margin-top:10px">${planArm === it.id ? "Zeker? Tik nog eens" : "Onderdeel verwijderen"}</button></div>` : ""}</div>`; };
  return `<div class="explain">Boek van boven naar beneden: wat het eerst uitverkoopt staat bovenaan. Vergelijk per onderdeel minstens drie aanbieders. De app streept weg wat niet betrouwbaar genoeg is en wijst van de rest de goedkoopste aan.</div>
  ${nx ? `<div class="card nextplan"><small>Nu als eerste boeken</small><b>${esc(nx.t)}</b><button class="btn" data-rz="popen|${esc(nx.id)}">Vergelijken</button></div>` : plan.length ? `<div class="card tip">Alles uit het boekplan is geboekt. 🎉</div>` : ""}
  <details class="card"><summary><b>Wanneer is een aanbieder betrouwbaar genoeg?</b> <span class="small muted">(${String(d.score).replace(".", ",")}★, ${d.reviews}+ reviews${d.recent ? ", recent" : ""}${d.cc ? ", creditcard" : ""}${d.ann ? ", annuleren mogelijk" : ""})</span></summary>
    <form id="drform" class="form" style="margin-top:10px"><div class="two"><label>Minimale score<input id="dr_s" inputmode="decimal" value="${String(d.score).replace(".", ",")}"></label><label>Minimaal aantal reviews<input id="dr_r" inputmode="numeric" value="${d.reviews}"></label></div>
    <label class="row"><input type="checkbox" id="dr_rc" ${d.recent ? "checked" : ""}> Recente reviews verplicht</label>
    <label class="row"><input type="checkbox" id="dr_cc" ${d.cc ? "checked" : ""}> Creditcard verplicht (geld terug bij problemen)</label>
    <label class="row"><input type="checkbox" id="dr_an" ${d.ann ? "checked" : ""}> Afvallen als je bij annuleren niets terugkrijgt</label>
    <button class="btn" type="submit">Opslaan</button></form>
    <p class="small muted">Vaste regels: nooit vooruitbetalen per bankoverschrijving aan een onbekende partij. Kaartjes en treinen bij voorkeur via de officiële site. Een prijs ver onder de rest is een waarschuwing, geen koopje.</p></details>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Boekplan</b><span class="small muted">${nDone} van ${plan.length} geboekt</span></div><div class="bar" style="margin-top:8px"><span style="width:${Math.round(nDone / Math.max(1, plan.length) * 100)}%"></span></div></div>
  ${plan.map(item).join("")}
  <details class="card"><summary><b>+ Onderdeel toevoegen</b></summary><form id="pnew" class="form"><label>Wat moet er geboekt worden?<input id="pn_t" required placeholder="Bijv. Ballonvaart"></label>
    <label>Soort<select id="pn_type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
    <label class="row"><input type="checkbox" id="pn_l"> Aanbieder moet een officiële vergunning hebben</label><button class="btn" type="submit">Toevoegen</button></form></details>`;
}

/* ---------- automodus ---------- */
function applyAuto() { const h = document.documentElement; if (S.auto) h.dataset.theme = "dark"; else if (h.dataset.theme === "dark") delete h.dataset.theme; h.classList.toggle("auto", !!S.auto); }
const AUTO_GAMES = [["lm", "🎧", "Luistermoorden", "De telefoon leest de zaak voor, jullie denken na"], ["wb", "❓", "Wat ben ik?", "Vijf hints, wie raadt het eerst"], ["av", "🧭", "Kies je eigen avontuur", "Een moordverhaal waarin jullie kiezen"], ["hk", "🧠", "Hersenkrakers", "Raadsels en logica, voorgelezen"]];
function openAuto() { R = { kind: "auto" }; openStage(); autoShow(); }
function autoShow() {
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">Automodus</b></div><div class="qwrap">
    <button class="autotoggle ${S.auto ? "on" : ""}" data-rz="atog" aria-pressed="${!!S.auto}">${S.auto ? "Automodus staat aan: donker scherm, grote tekst" : "Zet automodus aan: donker scherm, grote tekst"}</button>
    <p class="small muted" style="margin:0">Alles wordt voorgelezen. Kijk tussendoor naar buiten, niet naar het scherm. Wie rijdt, raakt de telefoon niet aan.</p>
    <div class="autogrid">${AUTO_GAMES.map(([id, ic, t, d]) => `<button class="autotile" data-rz="amyst|${id}"><span aria-hidden="true">${ic}</span><b>${t}</b><small>${d}</small></button>`).join("")}
      <button class="autotile" data-rz="arit"><span aria-hidden="true">🚗</span><b>Spot het onderweg</b><small>Bingo met wat je buiten ziet</small></button></div>
    <details class="card"><summary><b>Tips tegen wagenziek worden</b></summary><ul class="small" style="padding-left:18px;margin:8px 0 0">
      <li>Zit voorin en kijk zoveel mogelijk naar de horizon. Laat de telefoon voorlezen in plaats van zelf te lezen.</li>
      <li>Frisse lucht, licht eten en elke 1,5 à 2 uur een korte pauze.</li>
      <li>iPhone: zet <b>bewegingssignalen voor voertuigen</b> (Vehicle Motion Cues) aan via Instellingen › Toegankelijkheid › Beweging, of via het bedieningspaneel. Bewegende stipjes aan de rand van het scherm laten je ogen zien wat je lichaam voelt. Werkt boven elke app, ook deze.</li>
      <li>Een middel tegen reisziekte van de drogist of apotheek werkt het best als je het ruim voor vertrek inneemt. Veel maken suf: nooit voor wie rijdt.</li></ul></details></div>`;
}

/* ---------- terugblik: diavoorstelling uit het dagboek ---------- */
let tbTimer = null;
function openTb(id) {
  const r = S.trips.find(t => t.id === id) || curRec(); storeTrip();
  const jr = (S.tripData[r.id] || {}).journal || {}, slides = [];
  daysOfRec(r).forEach((d, i) => { const j = jr[d.date]; if (j && (j.hl || j.txt || j.eten || j.stars || (j.ph || []).length)) slides.push({ d, i, j }); });
  R = { kind: "tb", r, slides, k: 0, play: true }; openStage(); tbShow(); tbRun();
}
function tbRun() { clearInterval(tbTimer); tbTimer = setInterval(() => { if (!R || R.kind !== "tb" || stage.hidden) { clearInterval(tbTimer); return; } if (!R.play) return; if (R.k < R.slides.length) { R.k++; tbShow(); } else { R.play = false; tbShow(); } }, 7000); }
function tbShow() {
  const r = R.r, pk = pkFor(r), n = R.slides.length, top = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">${esc(pk.vlag)} ${esc(r.naam)}</b>${n ? `<span class="small muted">${Math.min(R.k + 1, n + 1)} / ${n + 1}</span>` : ""}</div>`;
  if (!n) { stage.innerHTML = `${top}<div class="qwrap"><div class="mycard"><h2 class="display">Nog geen herinneringen</h2><p>De terugblik maakt een diavoorstelling van het dagboek: per dag een foto, het mooiste moment en wat jullie aten. Vul onderweg elke avond even het dagboek in.</p></div></div>`; return; }
  const ctl = `<div class="tbctl"><button class="btn" data-rz="tbprev" aria-label="Vorige" ${R.k ? "" : "disabled"}>◀</button><button class="btn" data-rz="tbplay">${R.play ? "⏸ Pauze" : "▶ Afspelen"}</button><button class="btn" data-rz="tbnext" aria-label="Volgende" ${R.k < n ? "" : "disabled"}>▶</button></div>`;
  if (R.k >= n) { const js = R.slides.map(s => s.j), st = js.filter(j => j.stars), best = R.slides.filter(s => s.j.stars).sort((a, b) => b.j.stars - a.j.stars)[0], ph = js.reduce((x, j) => x + (j.ph || []).length, 0);
    stage.innerHTML = `${top}<div class="qwrap"><div class="mycard tbend"><h2 class="display">Wat een reis!</h2><p><b>${n}</b> dagen in het dagboek · <b>${ph}</b> foto's${st.length ? ` · gemiddeld <b>${String(Math.round(st.reduce((x, j) => x + j.stars, 0) / st.length * 10) / 10).replace(".", ",")}</b> ★` : ""}</p>${best ? `<p>Hoogst gewaardeerde dag: <b>dag ${best.i + 1}${best.d.place ? `, ${esc(best.d.place)}` : ""}</b>${best.j.hl ? `: ${esc(best.j.hl)}` : ""}</p>` : ""}</div>${ctl}<button class="big purple" data-rz="tbagain">Nog een keer</button></div>`; return; }
  const s = R.slides[R.k], j = s.j, phs = j.ph || [];
  stage.innerHTML = `${top}<div class="qwrap tbslide">${phs.length ? `<div class="ph tbph" data-key="${esc(phs[0])}"><img alt="Foto van dag ${s.i + 1}"></div>` : ""}
    <div class="mycard"><small class="muted">Dag ${s.i + 1} · ${esc(fmtDate(s.d.date, { weekday: "long", day: "numeric", month: "long" }))}${s.d.place ? ` · ${esc(s.d.place)}` : ""}</small>
    ${j.hl ? `<h2 class="display tbhl">${esc(j.hl)}</h2>` : ""}${j.stars ? `<div class="tbstars" aria-label="${j.stars} sterren">${"★".repeat(j.stars)}</div>` : ""}${j.eten ? `<p><b>Gegeten:</b> ${esc(j.eten)}</p>` : ""}${j.txt ? `<p class="tbtxt">${esc(j.txt.length > 320 ? j.txt.slice(0, 317) + "…" : j.txt)}</p>` : ""}</div>
    ${phs.length > 1 ? `<div class="tbthumbs">${phs.slice(1, 4).map(k => `<div class="ph" data-key="${esc(k)}"><img alt=""></div>`).join("")}</div>` : ""}${ctl}</div>`;
  loadPhotos();
}

/* ---------- reisgegevens samenvoegen (zonder foto's) ---------- */
const byId = (a, b, fn) => { const m = new Map((a || []).map(x => [x.id, x])); (b || []).forEach(x => { if (!x || !x.id) return; m.set(x.id, m.has(x.id) ? fn(m.get(x.id), x) : x); }); return [...m.values()]; };
function mergeTD(a, b) {
  const t = JSON.parse(JSON.stringify(a)), u = b || {}, ta = t.trip, tb = u.trip || {};
  const dm = new Map((ta.days || []).map(d => [d.date, d])); (tb.days || []).forEach(d => { if (d && d.date) dm.set(d.date, dm.has(d.date) ? pgMerge(dm.get(d.date), d) : d); });
  ta.days = [...dm.values()].sort((x, y) => x.date < y.date ? -1 : 1);
  ta.bookings = byId(ta.bookings, tb.bookings, (x, y) => pgMerge(x, y));
  ta.custom = byId(ta.custom, tb.custom, x => x);
  ta.done = pgMerge(ta.done || {}, tb.done || {}); ta.packs = pgMerge(ta.packs || {}, tb.packs || {});
  ta.extraPack = [...new Set([...(ta.extraPack || []), ...(tb.extraPack || [])])];
  const rank = { open: 0, vergelijk: 1, geboekt: 2 };
  ta.plan = byId(ta.plan, tb.plan, (x, y) => Object.assign({}, x, { status: rank[y.status] > rank[x.status] ? y.status : x.status, keuze: x.keuze || y.keuze, opts: byId(x.opts, y.opts, (p, q) => pgMerge(p, q)) }));
  Object.entries(u.journal || {}).forEach(([k, j]) => { const jb = Object.assign({}, j); delete jb.ph; t.journal[k] = t.journal[k] ? Object.assign(pgMerge(t.journal[k], jb), { ph: t.journal[k].ph || [] }) : Object.assign(jb, { ph: [] }); });
  t.taste = pgMerge(t.taste || {}, u.taste || {}); t.tasteOwn = pgMerge(t.tasteOwn || [], u.tasteOwn || []); t.tasks = pgMerge(t.tasks || {}, u.tasks || {}); t.nood = pgMerge(t.nood || {}, u.nood || {});
  t.packSel = [...new Set([...(t.packSel || []), ...(u.packSel || [])])];
  return t;
}
function tripExportObj() {
  storeTrip(); const td = {};
  Object.entries(S.tripData).forEach(([id, d]) => { const c = JSON.parse(JSON.stringify(d)); Object.values(c.journal || {}).forEach(j => { delete j.ph; }); delete c.bingo; delete c.rit; td[id] = c; });
  return { trips: S.trips, tripData: td, pakketten: S.pakketten, packTpl: S.packTpl };
}
function tripImportObj(r) {
  if (!r || !Array.isArray(r.trips)) return;
  storeTrip();
  Object.entries(r.pakketten || {}).forEach(([k, p]) => { if (!S.pakketten[k]) S.pakketten[k] = p; });
  r.trips.forEach(t => { if (!t || !t.id || !/^\d{4}-\d{2}-\d{2}$/.test(t.depart)) return; const mine = S.trips.find(x => x.id === t.id); if (!mine) S.trips.push(t); else if (!mine.eigen && t.eigen) mine.eigen = t.eigen; });
  Object.entries(r.tripData || {}).forEach(([id, d]) => { if (!d || !d.trip) return; S.tripData[id] = S.tripData[id] ? mergeTD(S.tripData[id], d) : Object.assign(d, { journal: Object.fromEntries(Object.entries(d.journal || {}).map(([k, j]) => [k, Object.assign(j, { ph: [] })])) }); });
  if (r.packTpl) { S.packTpl.vast = [...new Set([...S.packTpl.vast, ...(r.packTpl.vast || [])])]; S.packTpl.tpls = byId(S.packTpl.tpls, r.packTpl.tpls, (x, y) => { const o = JSON.parse(JSON.stringify(x)); (y.cats || []).forEach(c => { const m = o.cats.find(q => q.cat === c.cat); if (m) m.items = [...new Set([...m.items, ...c.items])]; else o.cats.push(c); }); return o; }); }
  S.curTrip = null;
}

/* ---------- REIS: spiekbrief, schema, boekingen, checklist, paklijst ---------- */
function normalize() {
  S.profiles = S.profiles || {};
  for (const k of ["a", "b"]) S.profiles[k] = Object.assign(newProfile(k === "a" ? "Jeroen" : "Partner"), S.profiles[k] || {});
  S.coop = S.coop || {}; S.duel = S.duel || {};
  S.fav = S.fav || {}; S.own = Array.isArray(S.own) ? S.own : []; S.pen = +S.pen > 0 ? +S.pen : 3.9;
  S.seenQ = S.seenQ || {}; S.duel = S.duel || { games: 0, a: 0, b: 0, draw: 0 };
  if (!["a", "b"].includes(S.active)) S.active = "a";
  normTrips();
}
normalize();
const fmtDate = (k, opt = { weekday: "short", day: "numeric", month: "short" }) => k ? parseDay(k).toLocaleDateString("nl-NL", opt) : "";
const dueOf = w => addDays(S.depart, -7 * w);
const uid = () => Date.now().toString(36) + rnd(1e6).toString(36);
/* één zin met groot-tonen, ster en luisterknop */
const srow = (r, o = {}) => `<div class="srow"><button class="stext" data-bes="${esc(r[0])}" data-bnl="${esc(r[1])}"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></button>${o.del ? `<button class="mini" data-owndel="${esc(o.del)}" aria-label="Verwijderen">✕</button>` : `<button class="star ${S.fav[r[0]] !== undefined ? "on" : ""}" data-fav="${esc(r[0])}" data-favnl="${esc(r[1])}" aria-label="Favoriet">★</button>`}${sayBtn(r[0])}</div>`;
/* reismodus */
const tripEnd = () => recEnd(curRec());
const inTrip = () => !!S.previewTrip || (dayKey() >= S.depart && dayKey() <= tripEnd());
const tripToday = () => dayKey() < S.depart ? (S.trip.days.map(d => d.date).sort()[0] || S.depart) : dayKey();
function phrasesFor(k) {
  const day = S.trip.days.find(d => d.date === k), bk = S.trip.bookings.filter(b => b.date === k);
  const txt = [day && day.title, day && day.place, ...(day ? day.items || [] : []), ...bk.map(b => `${b.title} ${b.place}`)].join(" ").toLowerCase();
  const map = [
    [/trek|salkantay|inca trail|lares|ausangate|abra|wandel|hike|camino|berg/, ["sp:trek", "sp:apotheek"]],
    [/manu|selva|jungle|amazon|lodge|boot/, ["d:trek"]],
    [/machu|cusco|ruïne|ruine|tempel|ollantay|sacsay|vallei|valle|pisac/, ["d:cusco"]],
    [/huacachina|duin|buggy|\bica\b|woestijn|sandboard|paracas/, ["d:woestijn"]],
    [/bus|trein|tren|vlucht|vliegveld|luchthaven|aeropuerto|transfer|reisdag|aankomst|vertrek/, ["sp:bus", "sp:taxi"]],
    [/hotel|hostal|hostel|inchecken|check-in/, ["sp:hotel"]],
    [/markt|mercado|winkel|souvenir/, ["sp:markt"]],
    [/restaurant|eten|diner|lunch|ceviche|kookles/, ["sp:eten"]]
  ];
  const keys = [];
  map.forEach(([re, ks]) => { if (re.test(txt)) keys.push(...ks); });
  bk.forEach(b => { if (b.type === "vlucht" || b.type === "bus") keys.push("sp:bus", "sp:taxi"); if (b.type === "hotel") keys.push("sp:hotel"); });
  if (!keys.length) keys.push("sp:verstaan", "sp:eten", "sp:markt");
  const rows = [];
  [...new Set(keys)].forEach(key => { const [src, id] = key.split(":"); const list = src === "sp" ? (SPIEK.find(x => x.id === id) || { rows: [] }).rows : (DECKS[id] || { items: [] }).items; list.slice(0, 3).forEach(r => rows.push(r)); });
  return { day, bk, rows: rows.slice(0, 8) };
}
const ownItems = () => S.own.map(o => ({ id: "o:" + o.id, es: o.es, nl: o.nl }));
/* rekenhulp: bedrag in soles uitgesproken */
function solesWords(v) {
  const s = Math.floor(v + 1e-9), c = Math.round((v - s) * 100);
  if (s > 99999) return "";
  return `${s === 0 ? "cero" : words(s)} ${s === 1 ? "sol" : "soles"}${c ? " con " + words(c) : ""}`;
}
const num = x => { const n = parseFloat(String(x).replace(/\s/g, "").replace(",", ".")); return isFinite(n) && n >= 0 ? n : null; };
const money = n => n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function calcSay(sol) {
  const el = $("csay"); if (!el) return;
  if (sol === null) { el.textContent = "Typ een bedrag: je ziet direct de omrekening en hoort hoe je het in het Spaans zegt."; return; }
  const w = solesWords(sol);
  el.innerHTML = `S/ ${money(sol)} ≈ <b>€ ${money(sol / S.pen)}</b>${w ? `<div class="row" style="margin-top:6px;flex-wrap:nowrap"><b style="color:var(--ink);font-size:1.05rem;flex:1">${esc(w)}</b>${sayBtn(w)}</div>` : ""}`;
}

/* groot tonen: een zin op volle schermgrootte, om aan iemand te laten zien */
function showBig(es, nl) {
  const o = $("show");
  o.innerHTML = `<div class="showbox"><div class="showes">${esc(es)}</div><div class="shownl">${esc(nl)}</div>
    <div class="row" style="justify-content:center;gap:12px;margin-top:26px"><button class="play" data-say="${esc(es)}">${I.play} Laat horen</button><button class="play slow" data-say="${esc(es)}" data-slow="1">${I.slow} Langzaam</button></div>
    <button class="btn" data-act3="closeshow" style="margin-top:30px">Sluiten</button></div>`;
  o.hidden = false;
}

function viewSpiek() {
  if (PK().taal !== "es") return viewSpiekPk();
  const favs = Object.entries(S.fav), today = inTrip() ? phrasesFor(tripToday()) : null;
  const calc = `<div class="card" id="calc"><h3 style="margin-top:0"><span class="dot" style="background:var(--yellow)"></span>Rekenhulp soles en euro</h3>
    <div class="two"><label>Soles (S/)<input id="cs" inputmode="decimal" placeholder="Bijv. 35,50" autocomplete="off"></label><label>Euro (€)<input id="ce" inputmode="decimal" placeholder="Bijv. 9" autocomplete="off"></label></div>
    <div id="csay" class="calcsay muted small">Typ een bedrag: je ziet direct de omrekening en hoort hoe je het in het Spaans zegt.</div>
    <label class="small muted" style="display:flex;gap:8px;align-items:center;margin-top:10px">Koers: 1 euro = <input id="crate" inputmode="decimal" value="${String(S.pen).replace(".", ",")}" style="width:90px" aria-label="Koers soles per euro"> soles</label></div>`;
  const fav = `<div class="card" id="sp-fav"><h3 style="margin-top:0"><span class="dot" style="background:var(--purple2)"></span>Favorieten en mijn woorden</h3>
    ${favs.length || S.own.length ? "" : `<p class="small muted" style="margin-top:0">Tik op de ster bij een zin om hem hier te bewaren, of voeg hieronder zelf iets toe wat je onderweg hoort.</p>`}
    ${favs.map(([es, nl]) => srow([es, nl])).join("")}${S.own.map(o => srow([o.es, o.nl], { del: o.id })).join("")}
    <form id="oform" class="form"><div class="two"><label>Spaans<input id="o_es" required placeholder="Bijv. ¿Hay descuento?"></label><label>Nederlands<input id="o_nl" required placeholder="Is er korting?"></label></div><button class="btn" type="submit">Woord toevoegen</button></form>
    <p class="small muted" style="margin:8px 0 0">Je eigen woorden komen ook terug in je missies en in Woordflits.</p></div>`;
  return `<section class="hero lite" style="background:var(--orange)"><h1>Spiekbrief</h1><div class="sub">Voor onderweg. Tik op een zin om hem groot te tonen, bijvoorbeeld aan een chauffeur of in een winkel.</div></section><div class="stripe"></div>
  <div class="jump">${today ? `<button data-jump="sp-today" style="background:var(--green);color:${ink("var(--green)")}">Vandaag</button>` : ""}<button data-jump="sp-fav" style="background:var(--purple2);color:#fff">Favorieten</button><button data-jump="calc" style="background:var(--yellow);color:${ink("var(--yellow)")}">Rekenhulp</button>${SPIEK.map(s => `<button data-jump="sp-${s.id}" style="background:${s.c};color:${ink(s.c)}">${esc(s.t)}</button>`).join("")}<button data-jump="sp-gram" style="background:var(--purple);color:#fff">Grammatica</button></div>
  <div class="spgrid">
  ${clockHtml()}${today ? `<div class="card" id="sp-today"><h3 style="margin-top:0"><span class="dot" style="background:var(--green)"></span>Handig vandaag</h3>${today.rows.map(r => srow(r)).join("")}</div>` : ""}
  ${fav}${calc}
  ${SPIEK.map(s => `<div class="card spsec" id="sp-${s.id}"><h3 style="margin-top:0"><span class="dot" style="background:${s.c}"></span>${esc(s.t)}</h3>
    ${s.nums ? `<div class="nums">${s.nums.map(n => `<a class="numbtn" href="tel:${n[1]}"><b>${n[1]}</b><span>${esc(n[0])}</span></a>`).join("")}</div><p class="small muted" style="margin:6px 0 10px">Bel bij problemen ook je reisverzekering.</p><button class="btn" data-rz="nood" style="margin-bottom:10px">Open onze noodkaart</button>` : ""}
    ${s.rows.map(r => srow(r)).join("")}</div>`).join("")}
  <div class="card spsec" id="sp-gram"><h3 style="margin-top:0"><span class="dot" style="background:var(--purple)"></span>Mini-grammatica</h3>
    <b>Vraagwoorden</b><div class="chips" style="margin:8px 0 14px">${SPIEK_GRAM.vragen.map(v => `<button class="chip" data-say="${esc(v[0])}"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></button>`).join("")}</div>
    <b>De handigste vormen</b>${SPIEK_GRAM.vormen.map(r => srow(r)).join("")}
    <b style="display:block;margin-top:14px">Trucs om zelf zinnen te maken</b>${SPIEK_GRAM.trucs.map(t => `<div class="srow"><div class="stext"><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div></div>`).join("")}
    <div class="explain" style="margin-top:12px"><b>Ser of estar?</b> <i>Ser</i> zeg je bij wie of wat iets is: <i>soy holandés</i>. <i>Estar</i> zeg je bij hoe of waar iets is: <i>estoy cansado</i>, <i>¿dónde está…?</i></div>
  </div></div>`;
}


let tripSub = null;
function checkStats() {
  const all = [...PK().checklist.flatMap(c => c.items.map(i => i.id)), ...S.trip.custom.map(c => c.id)];
  const done = all.filter(id => S.trip.done[id]).length;
  const open = [...PK().checklist.flatMap(c => c.items.map(i => ({ ...i, due: dueOf(i.w) }))), ...S.trip.custom.map(c => ({ ...c, due: c.due || S.depart }))].filter(i => !S.trip.done[i.id]).sort((a, b) => a.due < b.due ? -1 : 1);
  return { all: all.length, done, next: open[0] };
}
function viewReis() {
  const today = dayKey(), toGo = daysBetween(today, S.depart), during = toGo <= 0 && S.trip.days.length && today <= S.trip.days[S.trip.days.length - 1].date;
  const tabs = [["schema", "Schema"], ...(PK().plekken.length ? [["kaart", "Kaart"]] : []), ["dagboek", "Dagboek"], ["proef", "Proeflijst"], ["plan", "Boekplan"], ["boek", "Geboekt"], ["check", "Checklist"], ["pak", "Paklijst"], ["nood", "Nood"], ["delen", "Delen"]];
  if (!tabs.some(t => t[0] === tripSub)) tripSub = null;
  tripSub = tripSub || (during ? "schema" : "check");
  const cs = checkStats(), past = dayKey() > tripEnd();
  const body = { schema: tripSchema, kaart: tripKaart, dagboek: tripDagboek, proef: tripProef, plan: tripPlan, boek: tripBoek, check: tripCheck, pak: tripPak, nood: tripNood, delen: tripDelen }[tripSub]();
  return `<section class="hero lite" style="background:var(--teal)"><div class="herorow"><div><div class="sub">${past ? "Reis van " + esc(fmtDate(S.depart, { month: "long", year: "numeric" })) : toGo > 0 ? `Nog ${toGo} dagen` : PK().taal === "es" ? "¡Buen viaje!" : "Goede reis!"}</div><h1>${esc(PK().vlag)} ${esc(curRec().naam)}</h1>
    <div class="stats"><span class="pill">${I.plane}${fmtDate(S.depart, { day: "numeric", month: "long" })}</span><span class="pill">${cs.done}/${cs.all} geregeld</span><span class="pill">${S.trip.bookings.length} geboekt</span><button class="pill pillbtn" data-rz="trips">Mijn reizen ›</button></div></div></div></section><div class="stripe"></div>${pinBanner()}
  <div class="subtabs">${tabs.map(t => `<button class="${tripSub === t[0] ? "on" : ""}" data-tsub="${t[0]}">${t[1]}</button>`).join("")}</div>
  <div class="pad">${body}</div>`;
}
const TYPES = { vlucht: "Vlucht", bus: "Bus of trein", hotel: "Overnachting", tour: "Tour of trek", ticket: "Ticket", overig: "Overig" };
const TYPECOL = { vlucht: "var(--blue)", bus: "var(--orange)", hotel: "var(--purple2)", tour: "var(--green)", ticket: "var(--coral)", overig: "var(--purple)" };
const bookCard = b => `<div class="bcard" style="border-left-color:${TYPECOL[b.type] || "var(--line)"}">
  <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><div><span class="btype" style="background:${TYPECOL[b.type]};color:${ink(TYPECOL[b.type])}">${TYPES[b.type] || "Overig"}</span><div class="btitle">${esc(b.title)}</div>
  <div class="muted small">${b.date ? esc(fmtDate(b.date, { weekday: "short", day: "numeric", month: "long" })) : "Geen datum"}${b.time ? " · " + esc(b.time) : ""}${b.place ? " · " + esc(b.place) : ""}</div></div>
  <div class="row" style="flex-wrap:nowrap;gap:4px"><button class="mini" data-bedit="${esc(b.id)}" aria-label="Bewerken">✎</button><button class="mini" data-bdel="${esc(b.id)}" aria-label="Verwijderen">✕</button></div></div>
  ${b.ref ? `<div class="small" style="margin-top:6px">Boekingsnummer: <b>${esc(b.ref)}</b> <button class="mini" data-copy="${esc(b.ref)}">kopieer</button></div>` : ""}
  ${b.notes ? `<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${esc(b.notes)}</div>` : ""}
  ${b.link && /^https?:\/\//i.test(b.link) ? `<a class="small" href="${esc(b.link)}" target="_blank" rel="noopener">Open link</a>` : ""}</div>`;
const bookMini = b => `<div class="bcard" style="border-left-color:${TYPECOL[b.type] || "var(--line)"}"><span class="btype" style="background:${TYPECOL[b.type]};color:${ink(TYPECOL[b.type])}">${TYPES[b.type] || "Overig"}</span><div class="btitle">${esc(b.title)}</div><div class="muted small">${b.time ? esc(b.time) + " · " : ""}${esc(b.place || "")}${b.ref ? ` · nr. <b>${esc(b.ref)}</b>` : ""}</div></div>`;
let editId = null, delArm = null;
function tripBoek() {
  const list = [...S.trip.bookings].sort((a, b) => ((a.date || "9") + (a.time || "")) < ((b.date || "9") + (b.time || "")) ? -1 : 1);
  const e = S.trip.bookings.find(b => b.id === editId) || {};
  return `<div class="explain">Zet hier alles wat jullie geboekt hebben, zoals vluchten, overnachtingen, tours en tickets. Ze verschijnen ook bij de juiste dag in het schema. Alles wordt alleen op dit apparaat bewaard. Via <b>Delen</b> zet je het over naar je partner.</div>
  <details class="card" style="margin:12px 0" ${editId ? "open" : ""}><summary><b>${editId ? "Boeking bewerken" : "+ Geboekte trip toevoegen"}</b></summary>
  <form id="bform" class="form">
    <label>Soort<select id="b_type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${e.type === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <label>Wat<input id="b_title" required placeholder="Bijv. Salkantay trek, 5 dagen" value="${esc(e.title || "")}"></label>
    <div class="two"><label>Datum<input type="date" id="b_date" value="${esc(e.date || "")}"></label><label>Tijd<input type="time" id="b_time" value="${esc(e.time || "")}"></label></div>
    <label>Plaats<input id="b_place" placeholder="Bijv. Cusco" value="${esc(e.place || "")}"></label>
    <label>Boekingsnummer<input id="b_ref" value="${esc(e.ref || "")}"></label>
    <label>Link (optioneel)<input id="b_link" type="url" placeholder="https://" value="${esc(e.link || "")}"></label>
    <label>Notities<textarea id="b_notes" rows="3" placeholder="Ophaaltijd, contactpersoon, wat mee te nemen">${esc(e.notes || "")}</textarea></label>
    <div class="row"><button class="big green" type="submit" style="flex:1">${editId ? "Opslaan" : "Toevoegen"}</button>${editId ? `<button class="btn" type="button" data-bcancel="1">Annuleer</button>` : ""}</div>
  </form></details>
  ${list.length ? list.map(bookCard).join("") : `<div class="card tip">Nog niets toegevoegd. Begin bijvoorbeeld met jullie KLM-vlucht naar Lima.</div>`}`;
}
function tripSchema() {
  const days = [...S.trip.days].sort((a, b) => a.date < b.date ? -1 : 1), today = dayKey();
  const byDate = {}; S.trip.bookings.forEach(b => { if (b.date) (byDate[b.date] = byDate[b.date] || []).push(b); });
  if (!days.length) return `<div class="card" style="margin:14px 0"><h3 style="margin-top:0">Nog geen reisschema</h3><p>Importeer het bestand met jullie dagschema onder <b>Delen</b>, of voeg hieronder zelf dagen toe.</p>${dayForm()}</div>
    ${Object.keys(byDate).length ? `<h3>Geboekt</h3>${S.trip.bookings.filter(b => b.date).sort((a, b) => a.date < b.date ? -1 : 1).map(bookCard).join("")}` : ""}`;
  return `${days.map((d, i) => `<div class="card dcard ${d.date === today ? "today" : ""}" id="day-${esc(d.date)}">
    <div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><div class="dnum">Dag ${i + 1} · ${esc(fmtDate(d.date))}</div><h3 style="margin:2px 0 0">${esc(d.title || d.place || "")}</h3>${d.place && d.title ? `<div class="muted small">${esc(d.place)}</div>` : ""}</div><button class="mini" data-ddel="${esc(d.date)}" aria-label="Dag verwijderen">✕</button></div>
    ${(d.items || []).length ? `<ul class="ditems">${d.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${d.stay ? `<div class="small" style="margin-top:6px">Slapen: <b>${esc(d.stay)}</b></div>` : ""}
    ${d.notes ? `<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${esc(d.notes)}</div>` : ""}
    ${(byDate[d.date] || []).map(b => bookCard(b)).join("")}${factsHtml(d)}</div>`).join("")}
    <details class="card"><summary><b>+ Dag toevoegen</b></summary>${dayForm()}</details>`;
}
const dayForm = () => `<form id="dform" class="form"><div class="two"><label>Datum<input type="date" id="d_date" required></label><label>Plaats<input id="d_place" placeholder="Bijv. Cusco"></label></div>
  <label>Wat doen jullie<input id="d_title" placeholder="Bijv. Acclimatiseren en stad bekijken"></label><label>Programma (één punt per regel)<textarea id="d_items" rows="3"></textarea></label>
  <label>Slapen<input id="d_stay"></label><button class="big green" type="submit">Dag opslaan</button></form>`;
function tripCheck() {
  const cs = checkStats(), today = dayKey();
  const item = (i, due) => { const done = !!S.trip.done[i.id], late = !done && due < today, soon = !done && !late && daysBetween(today, due) <= 14;
    return `<div class="citem ${done ? "done" : ""}"><input type="checkbox" id="c-${esc(i.id)}" data-check="${esc(i.id)}" ${done ? "checked" : ""}><div class="cbody"><div class="ctop"><label for="c-${esc(i.id)}"><b>${esc(i.t)}</b></label><span class="due ${late ? "late" : soon ? "soon" : ""}">${done ? "gedaan" : late ? "nu doen" : "vóór " + esc(fmtDate(due, { day: "numeric", month: "short" }))}</span>${i.own ? `<button class="mini" data-cdel="${esc(i.id)}" aria-label="Verwijderen">✕</button>` : ""}</div>${i.info ? `<span class="muted small">${esc(i.info)}</span>` : ""}</div></div>`; };
  return `<div class="card" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>${cs.done} van ${cs.all} geregeld</b>${cs.next ? `<span class="small muted">Volgende: ${esc(cs.next.t)}</span>` : "<span class='small'>Alles geregeld!</span>"}</div><div class="bar" style="margin-top:8px"><span style="width:${Math.round(cs.done / Math.max(1, cs.all) * 100)}%"></span></div></div>
  <div class="small muted" style="margin:0 2px 8px">De datums zijn gerekend vanaf jullie vertrek op ${esc(fmtDate(S.depart, { day: "numeric", month: "long" }))}. Gezondheidsadvies is algemeen: vraag een persoonlijk advies bij de GGD of een reizigerskliniek.</div>
  ${PK().checklist.map(c => `<div class="card"><h3 style="margin-top:0">${esc(c.cat)}</h3>${c.items.map(i => item(i, dueOf(i.w))).join("")}</div>`).join("")}
  <div class="card"><h3 style="margin-top:0">Eigen punten</h3>${S.trip.custom.map(i => item({ ...i, own: true }, i.due || S.depart)).join("") || `<p class="muted small">Nog geen eigen punten.</p>`}
  <form id="cform" class="form"><div class="two"><label>Nieuw punt<input id="c_t" required placeholder="Bijv. Huurauto Ica regelen"></label><label>Vóór<input type="date" id="c_due"></label></div><button class="btn" type="submit">Toevoegen</button></form></div>`;
}
function tripDelen() {
  return `${iosTip()}<div class="explain">Alles van de reis (schema, boekingen, checklist en eigen spullen) staat alleen op dit apparaat. Zo zet je het over naar je partner of een ander apparaat: kopieer of download het hier, en importeer het daar.</div>
  <div class="card"><h3 style="margin-top:0">Delen of back-up maken</h3><div class="row"><button class="btn" data-act2="copyexp">Kopieer als tekst</button><button class="btn" data-act2="dlexp">Download bestand</button></div><div id="expmsg" class="small muted" style="margin-top:8px"></div></div>
  <div class="card"><h3 style="margin-top:0">Importeren</h3><p class="small muted" style="margin-top:0">Gebruik dit voor een bestand dat je van mij of van je partner krijgt. Het schema wordt vervangen. Boekingen en vinkjes worden samengevoegd.</p>
  <label class="btn" style="display:inline-block">Kies bestand<input type="file" id="impfile" accept=".json,application/json,text/plain" hidden></label>
  <textarea id="imptext" rows="4" placeholder="Of plak hier de gekopieerde tekst" style="width:100%;margin-top:10px"></textarea><button class="btn" data-act2="imptext" style="margin-top:8px">Importeer tekst</button><div id="impmsg" class="small" style="margin-top:8px"></div></div>`;
}
function exportData() { return JSON.stringify({ type: "vamos-peru-reis", version: 1, depart: S.depart, days: S.trip.days, bookings: S.trip.bookings, done: S.trip.done, custom: S.trip.custom, extraPack: S.trip.extraPack }, null, 1); }
function importData(txt) {
  let d; try { d = JSON.parse(txt); } catch (e) { return "Dit is geen geldig bestand."; }
  if (!d || d.type !== "vamos-peru-reis") return "Dit bestand is niet van deze app.";
  const clean = s => typeof s === "string" ? s.slice(0, 2000) : "";
  if (Array.isArray(d.days) && d.days.length) S.trip.days = d.days.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date)).map(x => ({ date: x.date, place: clean(x.place), title: clean(x.title), items: (Array.isArray(x.items) ? x.items : []).map(clean), stay: clean(x.stay), notes: clean(x.notes), alt: +x.alt > 0 && +x.alt < 7000 ? Math.round(+x.alt) : null, sleep: +x.sleep > 0 && +x.sleep < 7000 ? Math.round(+x.sleep) : null }));
  if (Array.isArray(d.bookings)) d.bookings.forEach(b => { if (!b || !b.title) return; const nb = { id: clean(b.id) || uid(), type: TYPES[b.type] ? b.type : "overig", title: clean(b.title), date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : "", time: clean(b.time), place: clean(b.place), ref: clean(b.ref), link: clean(b.link), notes: clean(b.notes) }; const i = S.trip.bookings.findIndex(x => x.id === nb.id); if (i >= 0) S.trip.bookings[i] = nb; else S.trip.bookings.push(nb); });
  if (d.done && typeof d.done === "object") Object.keys(d.done).forEach(k => { if (d.done[k]) S.trip.done[k] = true; });
  if (Array.isArray(d.custom)) d.custom.forEach(c => { if (c && c.id && !S.trip.custom.some(x => x.id === c.id)) S.trip.custom.push({ id: clean(c.id), t: clean(c.t), due: clean(c.due) }); });
  if (Array.isArray(d.extraPack)) d.extraPack.forEach(x => { x = clean(x); if (x && !S.trip.extraPack.includes(x)) S.trip.extraPack.push(x); });
  if (d.depart && /^\d{4}-\d{2}-\d{2}$/.test(d.depart)) S.depart = d.depart;
  save(); return "";
}

/* formulieren en knoppen van het reisgedeelte */
document.addEventListener("submit", e => {
  e.preventDefault();
  const id = e.target.id, v = x => ($(x).value || "").trim();
  if (id === "bform") {
    const b = { id: editId || uid(), type: v("b_type"), title: v("b_title"), date: v("b_date"), time: v("b_time"), place: v("b_place"), ref: v("b_ref"), link: v("b_link"), notes: v("b_notes") };
    if (!b.title) return;
    const i = S.trip.bookings.findIndex(x => x.id === b.id); if (i >= 0) S.trip.bookings[i] = b; else S.trip.bookings.push(b);
    editId = null; save(); render();
  }
  if (id === "dform") {
    if (!v("d_date")) return;
    const d = { date: v("d_date"), place: v("d_place"), title: v("d_title"), items: v("d_items").split("\n").map(x => x.trim()).filter(Boolean), stay: v("d_stay"), notes: "" };
    S.trip.days = S.trip.days.filter(x => x.date !== d.date).concat(d); save(); render();
  }
  if (id === "cform") { if (!v("c_t")) return; S.trip.custom.push({ id: "own-" + uid(), t: v("c_t"), due: v("c_due") }); save(); render(); }
  if (id === "tform") { const n = v("t_n"); if (n) { S.tasteOwn.push({ id: "own-" + uid(), n, d: v("t_d"), own: true }); save(); render(); } }
  if (id === "oform") { const es = v("o_es"), nl = v("o_nl"); if (es && nl) { S.own.push({ id: uid(), es, nl }); save(); render(); $("sp-fav") && $("sp-fav").scrollIntoView({ block: "start" }); } }
  if (id === "pform") { const t = v("p_t"); if (t && !S.trip.extraPack.includes(t)) S.trip.extraPack.push(t); save(); render(); }
});
document.addEventListener("change", e => {
  if (e.target.dataset.check) { S.trip.done[e.target.dataset.check] = e.target.checked; save(); render(); }
  if (e.target.dataset && e.target.dataset.jphoto && e.target.files && e.target.files.length) { addPhotos(e.target.dataset.jphoto, e.target.files); return; }
  if (e.target.id === "prev") { S.previewTrip = e.target.checked; save(); }
  if (e.target.id === "spa") { S.spaansAltijd = e.target.checked; save(); }
  if (e.target.id === "bkfile" && e.target.files[0]) { const r = new FileReader(); r.onload = () => { const err = restoreBackup(String(r.result)); render(); const m = $("bkmsg"); if (m) m.textContent = err || "Back-up teruggezet."; }; r.readAsText(e.target.files[0]); }
  if (e.target.id === "impfile" && e.target.files[0]) {
    const r = new FileReader(); r.onload = () => { const err = importData(String(r.result)); render(); const m = $("impmsg"); if (m) m.textContent = err || "Geïmporteerd! Kijk bij Schema en Geboekt."; }; r.readAsText(e.target.files[0]);
  }
});
document.addEventListener("click", e => {
  const t = e.target.closest("[data-wl],[data-duel],[data-task],[data-place],[data-taste],[data-tdel],[data-jstar],[data-jpdel],[data-act4],[data-bes],[data-fav],[data-owndel],[data-jump],[data-act3],[data-tsub],[data-bedit],[data-bdel],[data-bcancel],[data-ddel],[data-cdel],[data-pack],[data-copy],[data-act2]"); if (!t) return;
  const d = t.dataset;
  if (t.closest("#stage")) return;
  if (d.duel) return startDuel(d.duel);
  if (d.wl) return showWordList(d.wl);
  if (d.task) { const [k, i] = d.task.split("|"); return toggleTask(k, i); }
  if (d.place) { mapSel = mapSel === d.place ? null : d.place; render(); const pi = document.querySelector(".placeinfo"); if (pi) pi.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
  if (d.taste) { const [id, k, n] = d.taste.split("|"); const t0 = S.taste[id] = S.taste[id] || {}; t0[k] = t0[k] === +n ? 0 : +n; if (t0[k]) sGood(); save(); render(); return; }
  if (d.tdel) { S.tasteOwn = S.tasteOwn.filter(x => x.id !== d.tdel); delete S.taste[d.tdel]; save(); render(); return; }
  if (d.jstar) { const [k, n] = d.jstar.split("|"); const j = jEntry(k); j.stars = j.stars === +n ? 0 : +n; save(); const card = $("j-" + k); if (card) { card.querySelectorAll("[data-jstar]").forEach((b, i) => b.classList.toggle("on", i < j.stars)); card.querySelector(".jstars-mini").textContent = "★".repeat(j.stars); } return; }
  if (d.jpdel) { const [k, key] = d.jpdel.split("|"); const j = jEntry(k); j.ph = j.ph.filter(x => x !== key); save(); idbDo("readwrite", st => st.delete(key)).catch(() => {}); if (photoUrls[key]) { URL.revokeObjectURL(photoUrls[key]); delete photoUrls[key]; } render(); return; }
  if (d.act4 === "jexport") { exportJournal(); return; }
  if (d.act4 === "jcopy") { const m = $("jmsg"), txt = journalText(); if (!txt) { m.textContent = "Er staat nog niets in het dagboek."; return; } try { navigator.clipboard.writeText(txt).then(() => m.textContent = "Tekst gekopieerd.", () => m.textContent = "Kopiëren lukte niet."); } catch (err) { m.textContent = "Kopiëren lukte niet."; } return; }
  if (d.bes !== undefined) { showBig(d.bes, d.bnl); return; }
  if (d.fav !== undefined) { if (S.fav[d.fav] !== undefined) delete S.fav[d.fav]; else S.fav[d.fav] = d.favnl; save(); document.querySelectorAll(".star").forEach(x => { if (x.dataset.fav === d.fav) x.classList.toggle("on", S.fav[d.fav] !== undefined); }); return; }
  if (d.owndel) { S.own = S.own.filter(o => o.id !== d.owndel); save(); render(); return; }
  if (d.jump) { $(d.jump).scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (d.act3 === "closeshow") { $("show").hidden = true; return; }
  if (d.tsub) { tripSub = d.tsub; editId = null; render(); return; }
  if (d.bedit) { editId = d.bedit; render(); return; }
  if (d.bcancel) { editId = null; render(); return; }
  if (d.bdel) { if (delArm !== d.bdel) { delArm = d.bdel; t.textContent = "zeker?"; setTimeout(() => { delArm = null; }, 3000); return; } S.trip.bookings = S.trip.bookings.filter(b => b.id !== d.bdel); delArm = null; save(); render(); return; }
  if (d.ddel) { if (delArm !== d.ddel) { delArm = d.ddel; t.textContent = "zeker?"; setTimeout(() => { delArm = null; }, 3000); return; } S.trip.days = S.trip.days.filter(x => x.date !== d.ddel); delArm = null; save(); render(); return; }
  if (d.cdel) { S.trip.custom = S.trip.custom.filter(c => c.id !== d.cdel); save(); render(); return; }
  if (d.pack) { const pk = S.trip.packs[S.active]; pk[d.pack] = !pk[d.pack]; save(); t.classList.toggle("on", !!pk[d.pack]); t.textContent = (pk[d.pack] ? "✓ " : "") + d.pack; return; }
  if (d.copy) { try { navigator.clipboard.writeText(d.copy).then(() => t.textContent = "gekopieerd", () => {}); } catch (err) {} return; }
  if (d.act2 === "bkcopy") { const m = $("bkmsg"); try { navigator.clipboard.writeText(backupText()).then(() => { S.lastBackup = dayKey(); save(); m.textContent = "Gekopieerd. Bewaar het bijvoorbeeld in je notities of mail het naar jezelf."; }, () => m.textContent = "Kopiëren lukte niet. Probeer Download bestand."); } catch (err) { m.textContent = "Kopiëren lukte niet. Probeer Download bestand."; } return; }
  if (d.act2 === "bkdl") { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([backupText()], { type: "application/json" })); a.download = `vamos-peru-backup-${dayKey()}.json`; document.body.appendChild(a); a.click(); a.remove(); S.lastBackup = dayKey(); save(); $("bkmsg").textContent = "Back-up gedownload."; } catch (err) { $("bkmsg").textContent = "Downloaden lukte niet. Gebruik Kopieer als tekst."; } return; }
  if (d.act2 === "pgcopy" || d.act2 === "pgshare") { const m = $("pgmsg"); pgExport().then(code => { if (d.act2 === "pgshare" && navigator.share) navigator.share({ title: "Vamos Perú voortgang", text: code }).then(() => { m.textContent = "Gedeeld. Plak de code op de andere telefoon bij Ik › Spelvoortgang overzetten."; }, () => {}); else navigator.clipboard.writeText(code).then(() => { m.textContent = "Gekopieerd. Plak de code op de andere telefoon bij Ik › Spelvoortgang overzetten."; }, () => { $("pgtext").value = code; m.textContent = "Kopiëren lukte niet: de code staat in het tekstvak. Selecteer en kopieer hem zelf."; }); }); return; }
  if (d.act2 === "pgimp") { const v = $("pgtext").value; if (!v.trim()) { pgNote = "Plak eerst de code van de andere telefoon."; $("pgmsg").textContent = pgNote; return; } pgImport(v).then(msg => { pgNote = msg; render(); const c = $("pgcard"); if (c) c.scrollIntoView({ block: "center" }); }).catch(e => { const m = $("pgmsg"); if (m) m.textContent = "Samenvoegen mislukt: " + e.message; }); return; }
  if (d.act2 === "bkimp") { const err = restoreBackup($("bktext").value); render(); const m = $("bkmsg"); if (m) m.textContent = err || "Back-up teruggezet."; return; }
  if (d.act2 === "unpack") { S.trip.packs[S.active] = {}; save(); render(); return; }
  if (d.act2 === "copyexp") { const m = $("expmsg"); try { navigator.clipboard.writeText(exportData()).then(() => m.textContent = "Gekopieerd. Plak het in een bericht aan je partner.", () => m.textContent = "Kopiëren lukte niet. Probeer Download bestand."); } catch (err) { m.textContent = "Kopiëren lukte niet. Probeer Download bestand."; } return; }
  if (d.act2 === "dlexp") { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportData()], { type: "application/json" })); a.download = slugName() + "-reis.json"; document.body.appendChild(a); a.click(); a.remove(); $("expmsg").textContent = `Bestand ${slugName()}-reis.json gedownload.`; } catch (err) { $("expmsg").textContent = "Downloaden lukte niet. Gebruik Kopieer als tekst."; } return; }
  if (d.act2 === "imptext") { const err = importData($("imptext").value); const msg = err || "Geïmporteerd! Kijk bij Schema en Geboekt."; render(); const m = $("impmsg"); if (m) m.textContent = msg; return; }
});
$("show").addEventListener("click", e => { if (e.target.id === "show") $("show").hidden = true; });

/* offline gebruik: alleen op een gewone website (zoals GitHub Pages) */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  try {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) toast("Er is een nieuwe versie. Tik hier om te verversen.", () => location.reload()); });
  } catch (e) {}
}
function toast(msg, onTap) {
  const t = $("toast"); if (!t) return;
  t.textContent = msg; t.hidden = false; t.onclick = () => { t.hidden = true; if (onTap) onTap(); };
}
/* vraag de browser de opslag niet zomaar te wissen */
document.addEventListener("click", () => { try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} }, { once: true });

/* ================= ONDERWEG: weetjes, kaart, hoogte, dagboek, proeflijst, bingo, opdrachten, spelletjes voor twee ================= */
const PLAYERS = () => [{ k: "a", name: S.profiles.a.name || "Speler 1", c: "var(--coral)" }, { k: "b", name: S.profiles.b.name || "Speler 2", c: "var(--teal)" }];
const hashStr = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const standalone = () => !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches));
const iosTip = () => isIOS && !standalone() ? `<div class="card tip" style="border:2px solid var(--yellow)"><b>Belangrijk op de iPhone:</b> zet de app eerst op je beginscherm (Deel › Zet op beginscherm) en gebruik hem daarna alleen via dat icoon. De app op je beginscherm heeft namelijk een eigen opslag, los van Safari. Importeer je reisschema dus ook daar.</div>` : "";

/* ---------- plekken en weetjes ---------- */
function placesIn(txt) {
  const out = [];
  String(txt || "").split(/→|->/).forEach(part => { const pl = PK().plekken.find(p => p.k.test(part)); if (pl && out[out.length - 1] !== pl) out.push(pl); });
  return out;
}
const dayPlaces = d => { const a = placesIn(d.place); return a.length ? a : placesIn(`${d.title || ""} ${(d.items || []).join(" ")}`).slice(0, 1); };
const tripDays = () => S.trip.days.length ? [...S.trip.days].sort((a, b) => a.date < b.date ? -1 : 1) : Array.from({ length: Math.min(60, Math.max(1, daysBetween(S.depart, tripEnd()) + 1)) }, (_, i) => ({ date: addDays(S.depart, i), place: "", title: "" }));
const factsFor = d => [...new Set(dayPlaces(d).flatMap(p => p.f))];
const factsHtml = d => { const f = factsFor(d); return f.length ? `<details class="facts"><summary>Wist je dat?</summary>${f.map(x => `<p>${esc(x)}</p>`).join("")}</details>` : ""; };

/* ---------- dagopdrachten ---------- */
function tasksFor(k) { const h = hashStr(k), n = PK().opdrachten.length; if (!n) return []; if (n === 1) return [0]; const i = h % n; let j = (h >>> 8) % n; if (j === i) j = (i + 1) % n; return [i, j]; }
function tasksHtml(k) {
  const st = S.tasks[k] || {};
  return `<div class="tasks">${tasksFor(k).map(i => { const who = st[i]; return `<button class="task ${who ? "on" : ""}" data-task="${k}|${i}"><span class="tick">${who ? "✓" : ""}</span><span>${esc(PK().opdrachten[i])}${who ? `<small>Gedaan door ${esc(S.profiles[who].name)} · +25 XP</small>` : `<small>+25 XP voor ${esc(P().name)}</small>`}</span></button>`; }).join("")}</div>`;
}
function toggleTask(k, i) {
  S.tasks[k] = S.tasks[k] || {};
  if (S.tasks[k][i]) { if (S.tasks[k][i] === S.active) { delete S.tasks[k][i]; P().xp = Math.max(0, P().xp - 25); } }
  else { S.tasks[k][i] = S.active; P().xp += 25; sGood(); }
  save(); render();
}

/* ---------- reiskaart ---------- */
const merc = (lat, lon) => { const l = lon * Math.PI / 180, p = lat * Math.PI / 180; return [PERU_MAP.scale * l + PERU_MAP.tx, -PERU_MAP.scale * Math.log(Math.tan(Math.PI / 4 + p / 2)) + PERU_MAP.ty]; };
const INSET = { lon0: -72.82, lon1: -71.12, lat0: -12.72, lat1: -13.98, w: 400, h: 300, pad: 26 };
const inInset = p => p.lon > INSET.lon0 && p.lon < INSET.lon1 && p.lat < INSET.lat0 && p.lat > INSET.lat1;
const insetXY = p => { const kx = (INSET.w - 2 * INSET.pad) / ((INSET.lon1 - INSET.lon0) * 0.973), ky = (INSET.h - 2 * INSET.pad) / (INSET.lat0 - INSET.lat1), k = Math.min(kx, ky); return [INSET.pad + (p.lon - INSET.lon0) * 0.973 * k, INSET.pad + (INSET.lat0 - p.lat) * k]; };
const LABSIDE = { laplaya: "l", salkantay: "l", maras: "b", machupicchu: "r", rainbow: "l" };
let mapSel = null;
function routeSeq() {
  const seq = [];
  tripDays().forEach((d, i) => dayPlaces(d).forEach(p => { const last = seq[seq.length - 1]; if (!last || last.p !== p) seq.push({ p, day: i }); }));
  return seq;
}
function placeNow() { if (!inTrip()) return null; const d = tripDays().find(x => x.date === tripToday()); const ps = d ? dayPlaces(d) : []; return ps[ps.length - 1] || null; }
function tripKaart() {
  if (!PK().kaart) return tripKaartGen();
  const seq = routeSeq(), now = placeNow(), today = tripToday();
  const todayIdx = tripDays().findIndex(d => d.date === today);
  if (!seq.length) return `<div class="card" style="margin:14px 0"><h3 style="margin-top:0">Nog geen route</h3><p>Importeer jullie reisschema onder <b>Delen</b>, dan tekent de app hier jullie route en het hoogteprofiel.</p></div>`;
  const main = seq.filter(s => !inInset(s.p)), cl = seq.some(s => inInset(s.p));
  const pts = seq.map(s => merc(s.p.lat, s.p.lon));
  const [cx0, cy0] = merc(INSET.lat0, INSET.lon0), [cx1, cy1] = merc(INSET.lat1, INSET.lon1);
  const uniq = [...new Map(seq.map(s => [s.p.id, s.p])).values()];
  const passed = s => inTrip() && s.day <= todayIdx;
  const line = (arr, xy) => arr.map((s, i) => i ? `<line x1="${xy(arr[i - 1].p)[0].toFixed(1)}" y1="${xy(arr[i - 1].p)[1].toFixed(1)}" x2="${xy(s.p)[0].toFixed(1)}" y2="${xy(s.p)[1].toFixed(1)}" class="rt ${passed(s) ? "past" : ""}"/>` : "").join("");
  const mainXY = p => merc(p.lat, p.lon);
  const marker = (p, xy, side) => { const [x, y] = xy(p), here = now === p, sel = mapSel === p.id, sd = side || LABSIDE[p.id] || "r";
    const tx = sd === "l" ? x - 10 : sd === "r" ? x + 10 : x, ty = sd === "b" ? y + 19 : y + 4, an = sd === "l" ? "end" : sd === "r" ? "start" : "middle";
    return `<g class="mk ${here ? "here" : ""} ${sel ? "sel" : ""}" data-place="${p.id}" tabindex="0" role="button" aria-label="${esc(p.n)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" class="hit"/>${here ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" class="pulse"/>` : ""}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sel || here ? 7 : 5.5}" class="dot"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${an}">${esc(p.n)}</text></g>`; };
  const sel = PK().plekken.find(p => p.id === mapSel);
  const selDays = sel ? tripDays().map((d, i) => ({ d, i })).filter(x => dayPlaces(x.d).includes(sel)) : [];
  return `<div class="card mapcard" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>Jullie route</b><span class="small muted">${now ? `Nu: ${esc(now.n)}` : `${uniq.length} plekken in ${tripDays().length} dagen`}</span></div>
    <svg class="map" viewBox="0 0 ${PERU_MAP.w} ${PERU_MAP.h}" role="group" aria-label="Kaart van Peru met jullie route">
      <path d="${PERU_MAP.nb}" class="nb"/><path d="${PERU_MAP.peru}" class="pe"/>
      <text x="40" y="250" class="sea">Grote Oceaan</text>
      ${line(seq, mainXY)}
      ${cl ? `<rect x="${Math.min(cx0, cx1).toFixed(1)}" y="${Math.min(cy0, cy1).toFixed(1)}" width="${Math.abs(cx1 - cx0).toFixed(1)}" height="${Math.abs(cy1 - cy0).toFixed(1)}" class="zoombox" rx="4"/><text x="${((cx0 + cx1) / 2).toFixed(1)}" y="${(Math.max(cy0, cy1) + 14).toFixed(1)}" text-anchor="middle" class="zl">Rondom Cusco ↓</text>` : ""}
      ${[...new Map(main.map(s => [s.p.id, s.p])).values()].map(p => marker(p, mainXY, p.id === "lima" || p.id === "huacachina" ? "l" : "r")).join("")}
    </svg>
    ${cl ? `<div class="small muted" style="margin:6px 0 4px"><b>Rondom Cusco</b> (uitvergroot)</div><svg class="map inset" viewBox="0 0 ${INSET.w} ${INSET.h}" role="group" aria-label="Uitvergrote kaart rondom Cusco">
      <rect x="0" y="0" width="${INSET.w}" height="${INSET.h}" rx="14" class="insetbg"/>
      ${line(seq.filter(s => inInset(s.p)), insetXY)}
      ${uniq.filter(inInset).map(p => marker(p, insetXY)).join("")}</svg>` : ""}
    <div class="small muted" style="margin-top:6px">Tik op een plek voor de dagen en weetjes.</div>
    ${sel ? `<div class="placeinfo"><h3>${esc(sel.n)}</h3>${selDays.map(x => `<div class="small"><b>Dag ${x.i + 1}</b> · ${esc(fmtDate(x.d.date))} · ${esc(x.d.title || "")}</div>`).join("")}${sel.f.map(t => `<p>${esc(t)}</p>`).join("")}</div>` : ""}
  </div>
  <div class="card" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>Hoogteprofiel</b><span class="small muted">Klim hoog, slaap laag</span></div>
    <div class="legend"><span><i class="lg-max"></i>Hoogste punt van de dag</span><span><i class="lg-sleep"></i>Hoogte waar jullie slapen</span></div>
    <div id="altchart" class="altchart"></div><div id="alttip" class="alttip small">Tik op een dag voor de hoogtes.</div>
    <details style="margin-top:8px"><summary class="small"><b>Toon als tabel</b></summary><div class="scroll" tabindex="0" aria-label="Hoogtes per dag"><table><tr><th>Dag</th><th>Plek</th><th>Hoogste punt</th><th>Slapen</th></tr>${tripDays().map((d, i) => `<tr><td>${i + 1}</td><td>${esc(d.place || "")}</td><td>${d.alt ? "± " + d.alt.toLocaleString("nl-NL") + " m" : "–"}</td><td>${d.sleep ? "± " + d.sleep.toLocaleString("nl-NL") + " m" : "–"}</td></tr>`).join("")}</table></div></details>
    <p class="small muted" style="margin:8px 0 0">Hoogtes zijn afgerond. Boven de 2.500 meter kun je last krijgen van hoogteziekte: rustig aan, veel drinken, en bij erger worden afdalen.</p></div>`;
}
/* routekaart zonder landkaart: de plekken uit het reispakket, passend geschaald */
function tripKaartGen() {
  const seq = routeSeq(), now = placeNow(), today = tripToday(), todayIdx = tripDays().findIndex(d => d.date === today);
  if (!seq.length) return `<div class="card" style="margin:14px 0"><h3 style="margin-top:0">Nog geen route</h3><p>Zet plaatsnamen uit de reisgids in jullie schema (bij Schema of via Delen), dan tekent de app hier jullie route.</p></div>`;
  const uniq = [...new Map(seq.map(s => [s.p.id, s.p])).values()], W = 400, H = 440, pad = 40;
  const lat0 = Math.min(...uniq.map(p => p.lat)), lat1 = Math.max(...uniq.map(p => p.lat)), lon0 = Math.min(...uniq.map(p => p.lon)), lon1 = Math.max(...uniq.map(p => p.lon));
  const cs = Math.cos((lat0 + lat1) / 2 * Math.PI / 180), k = Math.min((W - 2 * pad) / Math.max(0.05, (lon1 - lon0) * cs), (H - 2 * pad) / Math.max(0.05, lat1 - lat0));
  const ox = (W - (lon1 - lon0) * cs * k) / 2, oy = (H - (lat1 - lat0) * k) / 2;
  const xy = p => [ox + (p.lon - lon0) * cs * k, oy + (lat1 - p.lat) * k];
  const passed = s => inTrip() && s.day <= todayIdx, sel = PK().plekken.find(p => p.id === mapSel);
  const selDays = sel ? tripDays().map((d, i) => ({ d, i })).filter(x => dayPlaces(x.d).includes(sel)) : [];
  return `<div class="card mapcard" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>Jullie route</b><span class="small muted">${now ? `Nu: ${esc(now.n)}` : `${uniq.length} plekken in ${tripDays().length} dagen`}</span></div>
    <svg class="map" viewBox="0 0 ${W} ${H}" role="group" aria-label="Routekaart van ${esc(PK().land)}"><rect x="0" y="0" width="${W}" height="${H}" rx="14" class="insetbg"/>
    ${seq.map((s, i) => { if (!i) return ""; const [a, b] = xy(seq[i - 1].p), [c, d] = xy(s.p); return `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" class="rt ${passed(s) ? "past" : ""}"/>`; }).join("")}
    ${uniq.map(p => { const [x, y] = xy(p), here = now === p, sl = mapSel === p.id, left = x > W * 0.62;
      return `<g class="mk ${here ? "here" : ""} ${sl ? "sel" : ""}" data-place="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.n)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" class="hit"/>${here ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" class="pulse"/>` : ""}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sl || here ? 7 : 5.5}" class="dot"/><text x="${(left ? x - 10 : x + 10).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${left ? "end" : "start"}">${esc(p.n)}</text></g>`; }).join("")}</svg>
    <div class="small muted" style="margin-top:6px">Tik op een plek voor de dagen en weetjes. De kaart is schematisch: alleen jullie plekken, op schaal.</div>
    ${sel ? `<div class="placeinfo"><h3>${esc(sel.n)}</h3>${selDays.map(x => `<div class="small"><b>Dag ${x.i + 1}</b> · ${esc(fmtDate(x.d.date))} · ${esc(x.d.title || "")}</div>`).join("")}${sel.f.map(t => `<p>${esc(t)}</p>`).join("")}</div>` : ""}</div>
  ${tripDays().some(d => d.alt || d.sleep) ? `<div class="card" style="margin:14px 0"><b>Hoogteprofiel</b><div class="legend"><span><i class="lg-max"></i>Hoogste punt van de dag</span><span><i class="lg-sleep"></i>Hoogte waar jullie slapen</span></div><div id="altchart" class="altchart"></div><div id="alttip" class="alttip small">Tik op een dag voor de hoogtes.</div></div>` : ""}`;
}
let altObs = null, altBox = null;
function drawAlt(fromResize) {
  const box = $("altchart"); if (!box) return;
  const days = tripDays(), W = Math.max(280, Math.floor(box.clientWidth)), H = 220, L = 44, R = 8, T = 10, B = 26, max = 5400;
  if (fromResize && +box.dataset.w === W) return;
  box.dataset.w = W;
  const has = days.some(d => d.alt || d.sleep);
  if (!has) { box.innerHTML = `<p class="small muted">Er staan nog geen hoogtes in jullie schema.</p>`; return; }
  const x = i => L + (days.length === 1 ? 0 : i * (W - L - R) / (days.length - 1)), y = v => T + (1 - v / max) * (H - T - B);
  const today = days.findIndex(d => d.date === tripToday());
  let sleepPath = "", pen = false;
  days.forEach((d, i) => { if (d.sleep) { sleepPath += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(d.sleep).toFixed(1)}`; pen = true; } else pen = false; });
  box.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hoogteprofiel per dag">
    <rect x="${L}" y="${y(max)}" width="${W - L - R}" height="${(y(3500) - y(max)).toFixed(1)}" class="zone2"/><rect x="${L}" y="${y(3500).toFixed(1)}" width="${W - L - R}" height="${(y(2500) - y(3500)).toFixed(1)}" class="zone1"/>
    ${[0, 1000, 2000, 3000, 4000, 5000].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="grid"/><text x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" class="ax">${v ? (v / 1000) + "k" : "0"}</text>`).join("")}
    ${today >= 0 && inTrip() ? `<line x1="${x(today).toFixed(1)}" x2="${x(today).toFixed(1)}" y1="${T}" y2="${H - B}" class="todayline"/>` : ""}
    ${days.map((d, i) => d.alt && d.sleep && d.alt > d.sleep ? `<line x1="${x(i).toFixed(1)}" x2="${x(i).toFixed(1)}" y1="${y(d.sleep).toFixed(1)}" y2="${y(d.alt).toFixed(1)}" class="stalk"/>` : "").join("")}
    <path d="${sleepPath}" class="sleepline"/>
    ${days.map((d, i) => d.sleep ? `<circle cx="${x(i).toFixed(1)}" cy="${y(d.sleep).toFixed(1)}" r="3.5" class="sleepdot"/>` : "").join("")}
    ${days.map((d, i) => d.alt ? `<circle cx="${x(i).toFixed(1)}" cy="${y(d.alt).toFixed(1)}" r="5" class="maxdot"/>` : "").join("")}
    ${days.map((d, i) => (i % (days.length > 14 ? 2 : 1) === 0 || i === days.length - 1) ? `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="ax">${i + 1}</text>` : "").join("")}
    <g class="hov" id="althov"></g>
    <rect x="${L - 10}" y="0" width="${W - L - R + 20}" height="${H}" fill="transparent" id="althit"/></svg>`;
  const hit = $("althit"), tip = $("alttip"), hov = $("althov");
  const show = e => {
    const r = hit.getBoundingClientRect(), px = (e.clientX - r.left) * (W / r.width);
    const i = Math.max(0, Math.min(days.length - 1, Math.round((px - L) / ((W - L - R) / Math.max(1, days.length - 1)))));
    const d = days[i];
    hov.innerHTML = `<line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}" class="cross"/>`;
    tip.innerHTML = `<b>Dag ${i + 1} · ${esc(fmtDate(d.date))} · ${esc(d.place || "")}</b><br>Hoogste punt ${d.alt ? "± " + d.alt.toLocaleString("nl-NL") + " m" : "–"} · slapen ${d.sleep ? "± " + d.sleep.toLocaleString("nl-NL") + " m" : "onderweg"}`;
  };
  hit.addEventListener("pointermove", show); hit.addEventListener("pointerdown", show);
  if (!altObs && window.ResizeObserver) altObs = new ResizeObserver(() => { if ($("altchart")) drawAlt(true); });
  if (altObs && altBox !== box) { altObs.disconnect(); altObs.observe(box); altBox = box; }
}

/* ---------- dagboek (tekst in de opslag, foto's in IndexedDB) ---------- */
let dbp = null;
const db = () => dbp || (dbp = new Promise((res, rej) => { try { const r = indexedDB.open("vamos-peru", 1); r.onupgradeneeded = () => r.result.createObjectStore("photos"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
const idbDo = (mode, fn) => db().then(d => new Promise((res, rej) => { const tx = d.transaction("photos", mode), st = tx.objectStore("photos"), rq = fn(st); tx.oncomplete = () => res(rq ? rq.result : undefined); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }));
const photoUrls = {};
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const sc = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, "image/jpeg", 0.8));
  } finally { URL.revokeObjectURL(url); }
}
const JPROMPT = ["Wat deden jullie, en wie kwamen jullie tegen?", "Waar moesten jullie vandaag om lachen?", "Wat zag je vandaag voor het eerst?", "Wat ging er anders dan gepland?", "Wat wil je hier nooit vergeten?", "Welk geluid, welke geur of welk gesprek bleef hangen?", "Wat zou je een vriend aanraden die hier ook heen gaat?"];
const jEntry = k => (S.journal[k] = S.journal[k] || { hl: "", txt: "", stars: 0, ph: [] });
function tripDagboek() {
  const days = tripDays(), today = tripToday();
  const filled = days.filter(d => { const j = S.journal[d.date]; return j && (j.hl || j.txt || j.eten || j.stars || (j.ph || []).length); }).length;
  return `${iosTip()}<div class="explain">Schrijf elke avond een paar regels: het mooiste moment, wat jullie aten, een cijfer en wat foto's. Later maakt het spel <b>Weet je nog?</b> hier vragen van. Alles blijft op deze telefoon en wordt automatisch bewaard. ${filled ? `Al ${filled} ${filled === 1 ? "dag" : "dagen"} beschreven.` : ""}</div>
  <div class="row" style="margin:10px 0"><button class="btn" data-rz="tb|${esc(curRec().id)}">▶ Terugblik afspelen</button><button class="btn" data-act4="jexport">Download dagboek met foto's</button><button class="btn" data-act4="jcopy">Kopieer de tekst</button></div><div id="jmsg" class="small muted"></div>
  ${days.map((d, i) => { const j = S.journal[d.date] || {}; const open = d.date === today || j.hl || j.txt || j.eten;
    return `<details class="card jcard" ${open ? "open" : ""} id="j-${d.date}"><summary><div><div class="dnum">Dag ${i + 1} · ${esc(fmtDate(d.date))}</div><b>${esc(d.title || d.place || "Reisdag")}</b></div><span class="jstars-mini">${"★".repeat(j.stars || 0)}</span></summary>
      <div class="jstars" role="group" aria-label="Cijfer voor deze dag">${[1, 2, 3, 4, 5].map(n => `<button class="${(j.stars || 0) >= n ? "on" : ""}" data-jstar="${d.date}|${n}" aria-label="${n} sterren">★</button>`).join("")}</div>
      <label class="small"><b>Mooiste moment</b><input data-jf="${d.date}|hl" value="${esc(j.hl || "")}" placeholder="${PK().id === "peru" ? "Bijv. de condors bij Cruz del Cóndor" : "Wat was het mooiste van vandaag?"}"></label>
      <label class="small"><b>Wat aten we?</b><input data-jf="${d.date}|eten" value="${esc(j.eten || "")}" placeholder="Het lekkerste (of vreemdste) van vandaag"></label>
      <label class="small"><b>Dagboek</b><textarea data-jf="${d.date}|txt" rows="4" placeholder="${esc(JPROMPT[i % JPROMPT.length])}">${esc(j.txt || "")}</textarea></label>
      <div class="photos" id="ph-${d.date}">${(j.ph || []).map(key => `<div class="ph" data-key="${esc(key)}"><img alt="Foto van dag ${i + 1}"><button class="mini" data-jpdel="${d.date}|${esc(key)}" aria-label="Foto verwijderen">✕</button></div>`).join("")}
      ${(j.ph || []).length < 6 ? `<label class="addph">+ Foto<input type="file" accept="image/*" multiple hidden data-jphoto="${d.date}"></label>` : ""}</div>
    </details>`; }).join("")}`;
}
function loadPhotos() {
  document.querySelectorAll(".ph[data-key]").forEach(el => {
    const key = el.dataset.key, img = el.querySelector("img");
    if (photoUrls[key]) { img.src = photoUrls[key]; return; }
    idbDo("readonly", st => st.get(key)).then(b => { if (b) { photoUrls[key] = URL.createObjectURL(b); img.src = photoUrls[key]; } else el.classList.add("missing"); }).catch(() => el.classList.add("missing"));
  });
}
let jTimer = null;
async function addPhotos(k, files) {
  const j = jEntry(k), msg = $("jmsg");
  for (const f of [...files].slice(0, 6 - j.ph.length)) {
    try { const b = await shrink(f); const key = `${k}#${uid()}`; await idbDo("readwrite", st => st.put(b, key)); j.ph.push(key); }
    catch (e) { if (msg) msg.textContent = "Een foto kon niet worden opgeslagen. Probeer een andere foto."; }
  }
  save(); render(); const c = $("j-" + k); if (c) c.scrollIntoView({ block: "start" });
}
const blobToData = b => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(""); fr.readAsDataURL(b); });
async function exportJournal() {
  const msg = $("jmsg"); if (msg) msg.textContent = "Dagboek wordt gemaakt…";
  const days = tripDays(); let body = "";
  for (const [i, d] of days.entries()) {
    const j = S.journal[d.date]; if (!j || !(j.hl || j.txt || j.eten || j.stars || (j.ph || []).length)) continue;
    let imgs = "";
    for (const key of j.ph || []) { try { const b = await idbDo("readonly", st => st.get(key)); if (b) imgs += `<img src="${await blobToData(b)}">`; } catch (e) {} }
    body += `<section><h2>Dag ${i + 1} · ${esc(fmtDate(d.date, { weekday: "long", day: "numeric", month: "long" }))}</h2><h3>${esc(d.title || d.place || "")}</h3>${j.stars ? `<p class="st">${"★".repeat(j.stars)}</p>` : ""}${j.hl ? `<p><b>Mooiste moment:</b> ${esc(j.hl)}</p>` : ""}${j.eten ? `<p><b>Gegeten:</b> ${esc(j.eten)}</p>` : ""}${j.txt ? `<p>${esc(j.txt).replace(/\n/g, "<br>")}</p>` : ""}<div class="g">${imgs}</div></section>`;
  }
  const html = `<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ons ${esc(PK().land)}-dagboek</title><style>body{font:17px/1.55 Georgia,serif;max-width:760px;margin:0 auto;padding:24px;color:#21153a}h1{color:#4a1a7a}h2{color:#4a1a7a;margin-bottom:0}h3{margin-top:4px;color:#555}.st{color:#e0a400}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.g img{width:100%;border-radius:8px}section{border-top:2px solid #eee;padding-top:12px;margin-top:24px}</style></head><body><h1>${esc(PK().vlag)} ${esc(curRec().naam)}</h1>${body || "<p>Nog leeg.</p>"}</body></html>`;
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([html], { type: "text/html" })); a.download = slugName() + "-dagboek.html"; document.body.appendChild(a); a.click(); a.remove(); if (msg) msg.textContent = `Dagboek gedownload als ${slugName()}-dagboek.html.`; }
  catch (e) { if (msg) msg.textContent = "Downloaden lukte niet in deze omgeving. Gebruik Kopieer de tekst."; }
}
const slugName = () => (curRec().naam || "reis").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "reis";
function journalText() {
  return tripDays().map((d, i) => { const j = S.journal[d.date]; if (!j || !(j.hl || j.txt || j.eten || j.stars)) return ""; return `Dag ${i + 1} · ${fmtDate(d.date, { weekday: "long", day: "numeric", month: "long" })} · ${d.title || d.place || ""}\n${j.stars ? "★".repeat(j.stars) + "\n" : ""}${j.hl ? "Mooiste moment: " + j.hl + "\n" : ""}${j.eten ? "Gegeten: " + j.eten + "\n" : ""}${j.txt || ""}`; }).filter(Boolean).join("\n\n");
}

/* ---------- proeflijst ---------- */
function tripProef() {
  const ps = PLAYERS(), all = [...PK().eten.flatMap(c => c.items.map(it => ({ id: it[0], n: it[1], d: it[2] }))), ...S.tasteOwn];
  const tasted = all.filter(x => S.taste[x.id] && (S.taste[x.id].a || S.taste[x.id].b)).length;
  const avg = x => { const t = S.taste[x.id] || {}, v = [t.a, t.b].filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
  const top = all.filter(x => avg(x) > 0).sort((a, b) => avg(b) - avg(a)).slice(0, 3);
  const row = x => { const t = S.taste[x.id] || {};
    return `<div class="food ${t.a || t.b ? "done" : ""}"><div class="fname"><b>${esc(x.n)}</b><span>${esc(x.d || "")}</span></div>
    <div class="frate">${ps.map(p => `<div class="fr"><span style="color:${p.c === "var(--coral)" ? "var(--p1)" : "var(--p2)"}">${esc(p.name)}</span>${[1, 2, 3, 4, 5].map(n => `<button class="${(t[p.k] || 0) >= n ? "on" : ""}" data-taste="${esc(x.id)}|${p.k}|${n}" aria-label="${esc(p.name)} geeft ${n} sterren">★</button>`).join("")}</div>`).join("")}</div>${x.own ? `<button class="mini" data-tdel="${esc(x.id)}" aria-label="Verwijderen">✕</button>` : ""}</div>`; };
  return `<div class="card" style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>${tasted} van ${all.length} geproefd</b>${top.length ? `<span class="small muted">Favoriet: ${esc(top[0].n)}</span>` : ""}</div><div class="bar" style="margin-top:8px"><span style="width:${Math.round(tasted / all.length * 100)}%"></span></div>
    <p class="small muted" style="margin:8px 0 0">Geef allebei een cijfer met de sterren. Tik nog een keer op dezelfde ster om het cijfer te wissen.</p></div>
  ${top.length ? `<div class="card"><h3 style="margin-top:0">Jullie top 3</h3>${top.map((x, i) => `<div class="small"><b>${i + 1}. ${esc(x.n)}</b> · gemiddeld ${avg(x).toFixed(1).replace(".", ",")} ★</div>`).join("")}</div>` : ""}
  ${PK().eten.map(c => `<div class="card"><h3 style="margin-top:0">${esc(c.cat)}</h3>${c.items.map(it => row({ id: it[0], n: it[1], d: it[2] })).join("")}</div>`).join("")}
  <div class="card"><h3 style="margin-top:0">Zelf ontdekt</h3>${S.tasteOwn.map(x => row({ ...x, own: true })).join("") || `<p class="small muted">Iets lekkers gevonden dat hier niet staat? Zet het erbij.</p>`}
    <form id="tform" class="form"><div class="two"><label>Wat<input id="t_n" required placeholder="Bijv. Rocoto-ijs"></label><label>Waar of wat is het<input id="t_d" placeholder="Bijv. markt van Arequipa"></label></div><button class="btn" type="submit">Toevoegen</button></form></div>`;
}

/* ---------- Peru-bingo ---------- */
const LINES = (() => { const L = []; for (let r = 0; r < 5; r++) L.push([0, 1, 2, 3, 4].map(c => r * 5 + c)); for (let c = 0; c < 5; c++) L.push([0, 1, 2, 3, 4].map(r => r * 5 + c)); L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]); return L; })();
const bingoCell = i => i === 12 ? "free" : S.bingo.cells[i < 12 ? i : i - 1];
let bingoPick = false;
function newBingo(ed) { S.bingo = { ed, items: fill24(PK().bingo[ed].items), cells: {} }; save(); }
const bingoLines = () => LINES.filter(l => l.every(i => i === 12 || bingoCell(i))).length;
let bingoAsk = null;
function openBingo() { bingoAsk = null; bingoPick = false; R = { kind: "bingo" }; openStage(); showBingo(); }
function showBingo(msg) {
  const ps = PLAYERS(), cells = Array.from({ length: 25 }, (_, i) => i), lines = bingoLines();
  const pts = k => Object.values(S.bingo.cells).filter(v => v && v.includes(k)).length;
  const k = tripToday();
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">Bingo · ${esc((PK().bingo[S.bingo.ed] || Object.values(PK().bingo)[0]).name)}</b><span class="small muted">${lines} ${lines === 1 ? "lijn" : "lijnen"}</span></div>
  <div class="qwrap">
    <div class="row" style="justify-content:center;gap:16px;margin-bottom:10px">${ps.map(p => `<span class="pscore"><i style="background:${p.c}"></i>${esc(p.name)} <b>${pts(p.k)}</b></span>`).join("")}</div>
    ${msg ? `<div class="bingomsg pop">${msg}</div>` : ""}
    <div class="bingo">${cells.map(i => { if (i === 12) return `<div class="bc free"><b>${PK().taal === "es" ? "¡Llegamos!" : "We zijn er!"}</b></div>`; const it = S.bingo.items[i < 12 ? i : i - 1], v = bingoCell(i);
      return `<button class="bc ${v ? "on " + v : ""}" data-bingo="${i < 12 ? i : i - 1}">${esc(it)}${v ? `<span class="who">${v === "ab" ? "samen" : esc(S.profiles[v].name)}</span>` : ""}</button>`; }).join("")}</div>
    <p class="small muted" style="text-align:center">Gezien? Tik op het vakje en kies wie het als eerste zag. Een hele rij, kolom of diagonaal is bingo.</p>
    ${PK().opdrachten.length ? `<h3>Opdrachten van vandaag</h3>${tasksHtml(k)}` : ""}
    <div style="margin-top:14px;text-align:center"><button class="btn" data-bact="pick">Nieuwe kaart kiezen</button></div>
  </div>
  ${bingoPick ? `<div class="sheet"><div class="sheetbox"><b>Kies een nieuwe kaart</b><p class="small muted" style="margin:4px 0 12px">Je huidige kaart wordt gewist. Elke kaart krijgt 24 willekeurige vakjes.</p><div style="display:grid;gap:8px">${Object.entries(PK().bingo).map(([k, v]) => `<button class="big ${k === S.bingo.ed ? "purple" : ""}" style="${k === S.bingo.ed ? "" : "background:var(--soft);color:var(--ink)"}" data-bact="ed:${k}">${esc(v.name)}</button>`).join("")}</div><button class="btn" style="margin-top:10px;width:100%" data-bact="cancel">Annuleren</button></div></div>` : ""}
  ${bingoAsk !== null ? `<div class="sheet"><div class="sheetbox"><b>${esc(S.bingo.items[bingoAsk])}</b><p class="small muted" style="margin:4px 0 12px">Wie zag het als eerste?</p><div class="row" style="justify-content:center">${ps.map(p => `<button class="big" style="background:${p.c};color:${ink(p.c)};width:auto;flex:1" data-bwho="${p.k}">${esc(p.name)}</button>`).join("")}</div><button class="big purple" style="margin-top:10px" data-bwho="ab">Samen</button>${S.bingo.cells[bingoAsk] ? `<button class="btn" style="margin-top:10px;width:100%" data-bwho="clear">Vakje leegmaken</button>` : ""}<button class="btn" style="margin-top:8px;width:100%" data-bwho="cancel">Annuleren</button></div></div>` : ""}`;
}
function bingoTap(d) {
  if (d.bingo !== undefined) { bingoAsk = +d.bingo; return showBingo(); }
  if (d.bwho !== undefined) {
    const before = bingoLines();
    if (d.bwho === "clear") delete S.bingo.cells[bingoAsk]; else if (d.bwho !== "cancel") S.bingo.cells[bingoAsk] = d.bwho;
    bingoAsk = null; save();
    const after = bingoLines(), full = Object.keys(S.bingo.cells).length >= 24;
    if (after > before) { sWin(); confetti(); return showBingo(full ? "¡GRAN BINGO! De hele kaart is vol." : "¡BINGO! Een hele lijn."); }
    if (d.bwho !== "cancel" && d.bwho !== "clear") sGood();
    return showBingo();
  }
  if (d.bact === "pick") { bingoPick = true; return showBingo(); }
  if (d.bact === "cancel") { bingoPick = false; return showBingo(); }
  if (d.bact && d.bact.startsWith("ed:")) { newBingo(d.bact.slice(3)); bingoPick = false; return showBingo("Nieuwe kaart. Veel spotplezier!"); }
}

/* ---------- spelletjes voor twee op één telefoon ---------- */
/* quizvragen uit de edities, zonder herhaling tot alles gehad is */
const QUIZ_EDS = [["mix", "Alles door elkaar"], ["peru", "Peru"], ["zam", "Zuid-Amerika"], ["taal", "Spaans & taal"], ["woord", "Woordjes"], ["hl", "Hoogtes & jaartallen"]];
function hlQuizQ() {
  const yr = Math.random() < .5, items = yr ? HL_ED.jaar.items : HL_ED.hoogte.items.filter(x => x[1] > 50);
  let four = [];
  for (let t = 0; t < 80; t++) { four = shuffle(items).slice(0, 4); const v = four.map(x => x[1]).sort((a, b) => a - b); if (new Set(four.map(x => x[0])).size === 4 && v.every((x, i) => i === 0 || (yr ? x - v[i - 1] >= 5 : x / v[i - 1] >= 1.1))) break; }
  const best = four.reduce((a, b) => yr ? (b[1] < a[1] ? b : a) : (b[1] > a[1] ? b : a));
  const sorted = four.slice().sort((a, b) => yr ? a[1] - b[1] : b[1] - a[1]);
  return { q: yr ? "Wat gebeurde het eerst?" : "Wat is het hoogst?", opts: four.map(x => x[0]), right: best[0], fact: sorted.map(x => `${x[0]}: ${yr ? x[1] : "± " + fmtN(x[1]) + " m"}`).join(" · "), kind: yr ? "Tijdlijn" : "Hoogtes" };
}
const quizCount = () => Object.values(QUIZ_ED).reduce((a, e) => a + e.q.length, 0);
function vocabQ() {
  const deck = Math.random() < .7 ? LEX.filter(x => lexPlain(x.es) && lexPlain(x.nl)) : Object.keys(DECKS).flatMap(deckItems).filter(x => tokens(x.es).length <= 5), it = pick(deck);
  return { q: `Wat betekent: “${it.es}”?`, say: it.es, opts: [it.nl, ...shuffle(deck.filter(x => x.nl !== it.nl)).slice(0, 3).map(x => x.nl)], right: it.nl, kind: "Woordjes" };
}
function drawQuiz(ed, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    let e = ed === "mix" ? pick(["peru", "zam", "taal", "woord", "hl"]) : ed;
    if (e === "woord") { out.push(vocabQ()); continue; }
    if (e === "hl") { out.push(hlQuizQ()); continue; }
    const list = QUIZ_ED[e].q, seen = new Set(S.seenQ[e] || []);
    let free = list.map((_, j) => j).filter(j => !seen.has(j) && !out.some(o => o.ed === e && o.j === j));
    if (!free.length) { S.seenQ[e] = []; free = list.map((_, j) => j).filter(j => !out.some(o => o.ed === e && o.j === j)); }
    const j = pick(free), x = list[j];
    S.seenQ[e] = [...(S.seenQ[e] || []), j];
    out.push({ ed: e, j, q: x[0], opts: [x[1], x[2], x[3], x[4]], right: x[1], fact: x[5] || "", kind: QUIZ_ED[e].name });
  }
  save();
  return out.map(q => ({ ...q, opts: shuffle(q.opts) }));
}
function qOfDay() {
  const all = Object.values(QUIZ_ED).flatMap(e => e.q);
  return all[hashStr(dayKey() + "w") % all.length];
}
/* woordenbank */
const WCATS = () => [["alles", "Alles"], ...Object.entries(WORDS_ED).map(([k, v]) => [k, v.name])];
function wordPool(cat) {
  if (cat && WORDS_ED[cat]) return WORDS_ED[cat].w.map(x => ({ es: x[0], nl: x[1] }));
  const extra = [...Object.keys(TOP).flatMap(topItems).filter(x => !/[¿?]/.test(x.es)), ...HANG.map(h => ({ es: h[0], nl: h[1] })), ...Object.keys(DECKS).flatMap(deckItems).filter(x => tokens(x.es).length <= 2)];
  const seen = new Set(), all = [...Object.values(WORDS_ED).flatMap(c => c.w.map(x => ({ es: x[0], nl: x[1] }))), ...extra];
  return all.filter(x => { const k = norm(x.es); if (seen.has(k)) return false; seen.add(k); return true; });
}
/* nieuwe woorden en vragen eerst: pas als alles een keer langs is geweest, begint het opnieuw */
function freshOrder(key, arr, idf) {
  S.seenW = S.seenW || {}; let seen = new Set(S.seenW[key] || []);
  let fresh = arr.filter(x => !seen.has(idf(x)));
  if (!fresh.length) { S.seenW[key] = []; seen = new Set(); fresh = arr; }
  return [...shuffle(fresh), ...shuffle(arr.filter(x => seen.has(idf(x))))];
}
function markSeen(key, id) { if (!key) return; S.seenW = S.seenW || {}; const a = S.seenW[key] = S.seenW[key] || []; if (!a.includes(id)) { a.push(id); save(); } }
const hangable = cat => wordPool(cat).map(x => ({ es: lexArt(x.es), nl: x.nl })).filter(x => /^[a-záéíóúüñ]{4,12}$/i.test(x.es));
const DUELS = [
  { id: "reisq", t: "Reisquiz", d: "Vragen over de plek van vandaag", c: "var(--green)" },
  { id: "teken", t: "Tekenen en raden", d: "Teken met je vinger, de ander raadt", c: "var(--orange)" },
  { id: "ken", t: "Hoe goed ken je elkaar?", d: "Raad wat de ander kiest", c: "var(--coral)" },
  { id: "schat", t: "Samen schatten", d: "Hoe hoog, hoe ver, hoeveel?", c: "var(--teal)" },
  { id: "hang", t: "Galgje samen", d: "Nederlands of makkelijk Spaans, met hulp", c: "var(--blue)" },
  { id: "who", t: "Wie ben ik?", d: "Telefoon op je voorhoofd, vragen in het Spaans", c: "var(--purple2)" },
  { id: "pasalo", t: "Woorden uitleggen", d: "Leg uit, de ander raadt", c: "var(--yellow)" },
  { id: "quiz", t: "Weetjesquiz", d: "Peru, Zuid-Amerika of Spaans", c: "var(--purple2)" },
  { id: "flag", t: "Vlaggen & hoofdsteden", d: "Raad het land of de hoofdstad", c: "var(--coral)" },
  { id: "kaart", t: "Kaartquiz", d: "Peru, Zuid-Amerika, Europa of de wereld", c: "var(--green)" },
  { id: "hl", t: "Hoger of lager", d: "Samen een zo lang mogelijke reeks", c: "var(--blue)" },
  { id: "bingo", t: "Bingo", d: "Een kaart voor de hele reis", c: "var(--orange)" },
  { id: "rit", t: "Spot het onderweg", d: "Korte bingo per autorit of busrit", c: "var(--yellow)" },
  { id: "wjn", t: "Weet je nog?", d: "Quiz uit jullie eigen reisdagboek", c: "var(--teal)" }
];
function duelRecord() { const n = (S.duel || {}).games || 0; return n ? `Al ${n} ${n === 1 ? "potje" : "potjes"} samen gespeeld.` : "Nog niets samen gespeeld."; }
const tileRec = id => { const r = coopRec(id); return r ? `<span class="tstars">${"★".repeat(r.stars) || "☆"}</span> record ${r.best}` : "samen"; };
function startDuel(g) {
  if (g === "bingo") return openBingo();
  if (g === "rit") return openRit();
  if (g === "wjn") return openWjn();
  clearInterval(R && R.timer);
  R = { kind: "duel", g, phase: "intro", sc: { a: 0, b: 0 }, ok: { a: 0, b: 0 } };
  if (g === "flag") needWorld(() => { if (R && R.g === "flag" && R.phase === "intro") duelShow(); });
  openStage(); duelShow();
}
const curP = () => PLAYERS().find(p => p.k === R.turn);
function duelTurn(next) {
  clearInterval(R.timer); R.phase = "turn";
  const p = curP();
  stage.innerHTML = `<div class="turnscreen" style="background:${p.c};color:${ink(p.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button>
    <div class="score2"><span>${pIcon("heart")} Samen <b>${teamSc()}</b></span></div>
    <div>${face(true)}</div><h1>Beurt van ${esc(p.name)}</h1><p style="font-weight:700">${esc(next)}</p>
    <button class="big dark" style="max-width:340px;margin:18px auto 0" data-d="go">Ik ben er klaar voor</button></div>`;
}
/* ---------- spelicoontjes en uitleg (zelfde opbouw voor elk spel) ---------- */
const GICON = {
  rit: `<path d="M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11v7a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zm2.2 0h9.6l-1.1-3.4a1 1 0 0 0-1-.6H9.3a1 1 0 0 0-1 .6zM7.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>`,
  wjn: `<path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 4.5 6.7 4.5c2.1 0 3.4 1.2 4.3 2.5.9-1.3 2.2-2.5 4.3-2.5 3.7 0 5.7 3.9 4.3 7.2C19.5 16.4 12 21 12 21zm-1-12v4.4l3.4 2 .8-1.3-2.7-1.6V9z"/>`,
  quiz: `<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm.1 15.6a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm1.6-5.4c-.8.5-1 .8-1 1.5v.3h-2v-.4c0-1.4.6-2.1 1.5-2.7.8-.5 1.1-.8 1.1-1.4 0-.7-.6-1.2-1.4-1.2-.9 0-1.5.6-1.6 1.5H8.3c.1-2 1.6-3.4 3.8-3.4 2.1 0 3.5 1.2 3.5 3 0 1.2-.6 2-1.9 2.8z"/>`,
  pasalo: `<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>`,
  hang: `<path d="M3 5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm10 0a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM3 15a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm12-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM6 5.5v3h2v-3zm11 0-1.5 3h1L17 7l.5 1.5h1L17 5.5z"/>`,
  who: `<path d="M12 2a8 8 0 0 0-8 8c0 2.6 1.3 4.9 3.2 6.4V20a2 2 0 0 0 2 2h5.6a2 2 0 0 0 2-2v-3.6A8 8 0 0 0 12 2zm.1 14.5a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm1.4-4.8c-.6.4-.8.7-.8 1.2v.3H11v-.4c0-1.1.5-1.7 1.2-2.2.6-.4.9-.7.9-1.2 0-.6-.5-1-1.1-1-.8 0-1.2.5-1.3 1.2H9c.1-1.7 1.3-2.8 3.1-2.8 1.7 0 2.9 1 2.9 2.4 0 1-.5 1.6-1.5 2.5z"/>`,
  hl: `<path d="M7 2 2 8h3.5v7h3V8H12zm10 20 5-6h-3.5V9h-3v7H12z"/>`,
  flag: `<path d="M5 2h2v20H5zm3 1h11l-2.5 4.5L19 12H8z"/>`,
  reisq: PICON.mountain, schat: `<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.2a6.8 6.8 0 1 1 0 13.6 6.8 6.8 0 0 1 0-13.6zm0 3.2a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"/>`,
  ken: `<path d="M8.5 20S2 16 2 10.9C2 8.2 4 6.5 6.1 6.5c1.2 0 2 .6 2.4 1.3.4-.7 1.2-1.3 2.4-1.3 2.1 0 4.1 1.7 4.1 4.4C15 16 8.5 20 8.5 20zM16 4.2c.9 0 1.6.5 1.9 1 .3-.5 1-1 1.9-1 1.6 0 3.2 1.3 3.2 3.4 0 3.9-5.1 7-5.1 7l-1-.7c.6-1.2 1.1-2.6 1.1-4.1 0-2.3-1-4.1-2.5-5.1z"/>`,
  teken: `<path d="M3 17.3V21h3.7L18 9.7 14.3 6zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8L18.9 8.8z"/>`,
  lijst: `<path d="M4 3h13a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3zm3 4v2h9V7zm0 4v2h9v-2zm0 4v2h6v-2z"/>`,
  kaart: `<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>`,
  bingo: `<path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v4h4V5zm5 0v4h4V5zm5 0v4h4V5zM5 10v4h4v-4zm5 0v4h4v-4zm5 0v4h4v-4zM5 15v4h4v-4zm5 0v4h4v-4zm5 0v4h4v-4z"/>`,
  flits: `<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>`, match: `<path d="M3 4h8v7H3zm10 0h8v7h-8zM3 13h8v7H3zm10 0h8v7h-8z"/>`, vervoeg: `<path d="M4 4h16v3H4zm0 6.5h10v3H4zM4 17h13v3H4z"/>`,
  getal: `<path d="M5 3h3l-1 6h3l1-6h3l-1 6h3v3h-3.5l-.6 3H17v3h-3.6l-1 6h-3l1-6h-3l-1 6h-3l1-6H2v-3h3.9l.6-3H3V9h4z"/>`, luister: `<path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/>`,
  weetjes: `<path d="M9 21h6v-1H9zm3-19a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2z"/>`,
  zinnen: `<path d="M3 5h7v5H3zm11 0h7v5h-7zM3 14h11v5H3zm14 0h4v5h-4z"/>`, spreek: `<path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1a7 7 0 0 0 6-6.9z"/>`,
  toets: `<path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4z"/>`
};
const gIcon = id => GICON[id] ? `<svg class="gicon" viewBox="0 0 24 24" aria-hidden="true">${GICON[id]}</svg>` : "";
const GAMEINFO = {
  reisq: { t: "Reisquiz", c: "var(--green)", steps: ["Vragen over jullie bestemmingen, of over jullie eigen reisschema", "Lees voor en overleg samen", "Na elk antwoord krijg je een weetje"], list: null },
  teken: { t: "Tekenen en raden", c: "var(--orange)", steps: ["Om de beurt teken je een woord met je vinger", "De ander raadt wat het is", "Geraden? Een punt voor jullie samen"], list: "nl" },
  ken: { t: "Hoe goed ken je elkaar?", c: "var(--coral)", steps: ["Eén van jullie kiest stiekem een antwoord over zichzelf", "De ander raadt wat er gekozen is", "Hetzelfde? Een punt. Vertel elkaar daarna waarom!"] },
  schat: { t: "Samen schatten", c: "var(--teal)", steps: ["Jullie krijgen een vraag met een getal als antwoord", "Schat allebei stiekem, of overleg samen", "Hoe dichter jullie samen zitten, hoe meer punten"] },
  hang: { t: "Galgje samen", c: "var(--teal)", steps: ["Raad samen letters, zonder beurten", "Vast? Gebruik een hulpknop (kost een punt)", "Weet je het woord? Tik op ‘Ik weet het woord!’"], list: "nl" },
  who: { t: "Wie ben ik?", c: "var(--coral)", steps: ["Houd de telefoon tegen je voorhoofd", "Stel ja/nee-vragen in het Spaans (spiekbriefje erbij)", "De ander antwoordt en tikt op ‘Geraden!’"], list: "who" },
  pasalo: { t: "Woorden uitleggen", c: "var(--orange)", steps: ["Jij ziet een woord, de ander niet", "Leg het uit zonder het woord te zeggen", "Rustig aan: vijf woorden per beurt"], list: "uitleg" },
  quiz: { t: "Weetjesquiz", c: "var(--purple2)", steps: ["Jullie beantwoorden samen de vragen", "Overleggen mag: twee weten meer dan één", "Na elk antwoord lees je een weetje"] },
  flag: { t: "Vlaggen & hoofdsteden", c: "var(--purple2)", steps: ["Je ziet een vlag: zeg hardop het land of de hoofdstad", "Tik op ‘Toon antwoord’ (ook in het Spaans)", "Wist je het? Tik eerlijk op ‘Wist ik!’ De ander mag helpen"], list: "cap" },
  kaart: { t: "Kaartquiz", c: "var(--green)", steps: ["Kies een kaart: Peru, Zuid-Amerika, Europa of de wereld", "Om de beurt tik je een land of plek aan, de ander mag helpen", "Hoe dichterbij, hoe meer punten voor jullie samen"] },
  hl: { t: "Hoger of lager", c: "var(--blue)", steps: ["Je ziet een bekende waarde", "Is de volgende hoger of lager? Kies samen", "Hoe lang houden jullie het vol met jullie levens?"] }
};
function optRow(label, list, key, cur) {
  return `<div class="optgroup"><b>${label}</b><div class="chipsel">${list.map(m => `<button class="${String(cur) === String(m[0]) ? "on" : ""}" data-d="${key}:${m[0]}">${m[1]}</button>`).join("")}</div></div>`;
}
function duelOptions() {
  const clock = optRow("Tempo", [[0, "Rustig, zonder klok"], [1, "Met klok"]], "clock", R.clock || 0);
  if (R.g === "reisq") { const tp = todayPlaces(); return optRow("Bestemming", [...(tp.length ? [["vandaag", "Vandaag: " + tp.map(p => p.n).join(" & ")]] : []), ["alles", "Alle plekken"], ...(hasSchema() ? [["schema", "Ons reisschema"]] : []), ...PK().plekken.filter(p => RQ()[p.id]).map(p => [p.id, p.n])], "place", R.place || (tp.length ? "vandaag" : "alles")) + optRow("Vragen", [[6, "6"], [10, "10"], [15, "15"]], "cnt", R.count || 6); }
  if (R.g === "teken") return optRow("Woorden", [["nl", "Nederlands"], ["es", "Spaans met vertaling"]], "lang", R.lang || "nl") + optRow("Tekeningen", [[4, "4"], [6, "6"], [8, "8"]], "cnt", R.count || 6) + optRow("Tempo", [[0, "Rustig, zonder klok"], [1, "60 seconden"]], "clock", R.clock || 0);
  if (R.g === "ken") return optRow("Vragen", [[6, "6"], [10, "10"], [16, "16"]], "len", R.rounds || 10);
  if (R.g === "schat") return optRow("Hoe schatten jullie?", [["apart", "Allebei apart (gemiddelde telt)"], ["samen", "Samen overleggen"]], "mode", R.mode || "apart") + optRow("Vragen", [[5, "5"], [8, "8"], [12, "12"]], "len", R.rounds || 5);
  if (R.g === "quiz") return optRow("Editie", QUIZ_EDS.map(m => [m[0], m[1] + (QUIZ_ED[m[0]] ? ` <small>${QUIZ_ED[m[0]].q.length}</small>` : "")]), "mode", R.mode || "mix") + optRow("Vragen", [[2, "6"], [4, "12"], [6, "18"]], "len", R.rounds || 4) + clock;
  if (R.g === "pasalo") return optRow("Categorie", WCATS(), "cat", R.cat || "alles") + optRow("Beurten", [[4, "4"], [6, "6"], [8, "8"]], "cnt", R.count || 4) + optRow("Tempo", [[0, "Rustig: 5 woorden per beurt"], [1, "Met klok: 45 sec"]], "clock", R.clock || 0);
  if (R.g === "hang") { const lang = R.lang || "nl"; return optRow("Taal", [["nl", "Nederlands"], ["es", "Spaans voor beginners"], ["alles", "Spaans: alle woorden"]], "lang", lang) + (lang === "nl" ? optRow("Categorie", [["alles", "Alles"], ...Object.entries(NL_WORDS).map(([k, v]) => [k, v.name])], "cat", R.cat || "alles") : lang === "es" ? optRow("Niveau", [["makkelijk", "Makkelijk"], ["normaal", "Normaal"], ["moeilijk", "Moeilijk"]], "lvl", R.lvl || "makkelijk") : optRow("Categorie", WCATS(), "cat", R.cat || "alles")) + optRow("Woorden", [[3, "3"], [5, "5"], [8, "8"]], "cnt", R.count || 3); }
  if (R.g === "who") return optRow("Categorie", [["alles", "Alles"], ...Object.entries(WHO_ED).map(([k, v]) => [k, v.name])], "cat", R.cat || "alles") + optRow("Tempo", [[0, "Rustig: 3 woorden per beurt"], [1, "Met klok"]], "clock", R.clock || 0) + (R.clock ? optRow("Tijd per beurt", [[60, "60 sec"], [90, "90 sec"], [120, "2 min"]], "sec", R.sec || 90) : "") + optRow("Beurten", [[2, "2"], [4, "4"], [6, "6"]], "cnt", R.count || 4);
  if (R.g === "hl") return optRow("Onderwerp", [["hoogte", "Hoogtes"], ["jaar", "Jaartallen"], ["getal", "Spaanse getallen"], ["mix", "Mix"]], "mode", R.mode || "hoogte") + optRow("Levens", [[3, "3"], [5, "5"]], "lives", R.lives || 3);
  if (R.g === "flag") { const ask = R.ask || "land"; return optRow("Wat raden jullie?", [["land", "Het land bij de vlag"], ["cap", "De hoofdstad"]], "ask", ask) + optRow("Editie", FLAG_EDS.filter(m => ask === "land" || m[0] !== "alles").map(m => [m[0], m[1] + (m[0] === "alles" || typeof FLAG_ED === "undefined" ? "" : ` <small>${FLAG_ED[m[0]].filter(c => ask === "land" || CAPITALS[c]).length}</small>`)]), "mode", R.mode || "bekend") + optRow("Per speler", [[5, "5"], [10, "10"], [15, "15"]], "cnt", R.count || 5); }
  if (R.g === "kaart") return optRow("Kaart", [["landen", "Zuid-Amerika: landen"], ["zam", "Zuid-Amerika: plekken"], ["peru", "Peru: plekken"], ["europa", "Europa: landen"], ["wereld", "Wereld: landen"]], "mode", R.mode || "landen") + optRow("Lengte", [[1, "Kort · 5 elk"], [2, "Lang · 10 elk"]], "len", R.rounds || 1);
  return "";
}
function duelShow() {
  const ps = PLAYERS(), info = GAMEINFO[R.g], rec = coopRec(R.g); R.phase = "intro";
  const solo = ["quiz", "reisq", "hang", "hl", "schat"].includes(R.g);
  stage.innerHTML = `<div class="gamehead" style="background:${info.c};color:${ink(info.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit">${BACKI}</button>${gIcon(R.g)}<h2>${info.t}</h2><span class="coopbadge">${pIcon("heart")} Samen spelen</span></div>
  <div class="qwrap"><ol class="steps">${info.steps.map(s => `<li>${s}</li>`).join("")}</ol>
    ${duelOptions()}
    <div class="introfoot">${rec ? `<span>Jullie record: <b>${rec.best}</b> ${"★".repeat(rec.stars)}</span>` : `<span>Nog niet gespeeld</span>`}${info.list ? `<button class="linkbtn" data-d="list">📖 Bekijk de woorden</button>` : ""}</div>
    <div style="margin-top:auto;display:grid;gap:10px">${solo ? `<button class="big purple" data-d="start:a">Start</button>` : `<b class="small muted">Wie begint?</b><div class="row">${ps.map(p => `<button class="big" style="background:${p.c};color:${ink(p.c)};flex:1;width:auto" data-d="start:${p.k}">${esc(p.name)}</button>`).join("")}</div>`}</div></div>`;
}

/* ---------- Wie ben ik? ---------- */
function whoPool() { const c = R.cat && WHO_ED[R.cat] ? [WHO_ED[R.cat]] : Object.values(WHO_ED); return shuffle(c.flatMap(x => x.w.map(w => ({ es: w[0], nl: w[1] })))); }
function whoIntro() {
  R.phase = "whointro"; const p = curP(), other = PLAYERS().find(q => q.k !== p.k);
  stage.innerHTML = `<div class="turnscreen" style="background:${p.c};color:${ink(p.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button>
    <div class="score2"><span>${pIcon("heart")} Samen <b>${teamSc()}</b></span></div>
    <h1 style="margin-top:0">${esc(p.name)} raadt</h1><p style="font-weight:700;margin:0 0 12px">Houd de telefoon tegen je voorhoofd, met het scherm naar ${esc(other.name)}.</p>
    <div class="cheat"><b>Handige vragen</b>${WHO_Q.slice(0, 8).map(q => `<div><span>${esc(q[0])}</span><small>${esc(q[1])}</small></div>`).join("")}</div>
    <button class="big dark" style="max-width:340px;margin:16px auto 0" data-d="wgo">Start (3, 2, 1…)</button><p class="small" style="margin:8px 0 0;font-weight:700">Beurt ${R.round + 1} van ${R.count || 4}</p></div>`;
}
function whoCount(n) {
  if (!R || R.g !== "who") return;
  if (n === 0) return whoRun();
  stage.innerHTML = `<div class="turnscreen" style="background:var(--yellow);color:#2a1700"><div class="countdown3 pop">${n}</div><p style="font-weight:800">Telefoon tegen je voorhoofd!</p></div>`;
  tone([520 + (3 - n) * 120], 0.1, "triangle");
  R.cd = setTimeout(() => whoCount(n - 1), 900);
}
function whoRun() {
  R.phase = "whorun"; R.t0 = Date.now(); R.got = 0; R.shown = 0; R.lock = false; const dur = (R.sec || 90) * 1000;
  whoWord();
  if (!R.clock) return;
  R.timer = setInterval(() => { const left = Math.max(0, dur - (Date.now() - R.t0)); const t = $("wt"), b = $("wbar"); if (t) t.textContent = Math.ceil(left / 1000); if (b) b.style.width = (left / dur * 100) + "%"; if (left <= 0) whoStop(); }, 100);
}
function whoWord() {
  const w = R.words[R.wi % R.words.length], p = curP(), dur = (R.sec || 90) * 1000, left = Math.max(0, dur - (Date.now() - R.t0)); markSeen(R.seenKey, w.es);
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)} raadt</span>${R.clock ? `<div class="bar xp" style="flex:1"><span id="wbar" style="width:${left / dur * 100}%;transition:none"></span></div><div class="timer" id="wt">${Math.ceil(left / 1000)}</div>` : `<div style="flex:1"></div><span class="small muted">Woord ${R.shown + 1} van ${WHO_N}</span>`}</div>
  <div class="qwrap" style="text-align:center"><div class="small muted">Lees dit niet voor! Antwoord alleen met ja of nee. Geraden: <b>${R.got}</b></div>
    <div class="wordcard pop"><div class="w">${esc(w.es)}</div><div class="muted">${esc(w.nl)}</div></div>
    <div class="answers">${WHO_A.map(a => `<button class="achip" data-say="${esc(a[0])}">${esc(a[0])} <small>${esc(a[1])}</small></button>`).join("")}</div>
    <div style="margin-top:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:10px"><button class="big" style="background:var(--soft);color:var(--ink)" data-d="wskip">${R.clock ? "Overslaan" : "Opgeven"}</button><button class="big green" data-d="wgot">Geraden!</button></div></div>`;
}
function whoTap(got) {
  if (R.lock) return; R.lock = true; setTimeout(() => { if (R) R.lock = false; }, 250);
  const w = R.words[R.wi % R.words.length]; R.log.push({ p: R.turn, w, got });
  if (got) { R.got++; R.sc[R.turn]++; sGood(); } else tone([330], 0.06);
  R.wi++; R.shown++;
  if (!R.clock && R.shown >= WHO_N) return whoStop();
  whoWord();
}
function whoStop() {
  clearInterval(R.timer); R.phase = "pause"; tone([880, 660, 440], 0.14, "triangle");
  const p = curP(); R.round++;
  const words = R.log.filter(l => l.p === p.k).slice(-12);
  stage.innerHTML = `<div class="qwrap" style="text-align:center"><h2 class="display" style="font-size:2.4rem;margin-top:24px">${R.clock ? "¡Tiempo!" : "¡Bien hecho!"}</h2><p><b>${esc(p.name)}</b> raadde ${R.got} ${R.got === 1 ? "woord" : "woorden"}. Kijk maar wat het waren:</p>
    <div class="concept" style="text-align:left">${words.map(l => `<div class="exrow"><span><b>${esc(l.w.es)}</b> <span class="muted">${esc(l.w.nl)}</span></span><span>${l.got ? "✓" : "–"}</span></div>`).join("") || "<p class='muted'>Geen woorden.</p>"}</div>
    <div style="margin-top:auto;padding-top:16px"><button class="big purple" data-d="${R.round >= (R.count || 4) ? "end" : "wnext"}">${R.round >= (R.count || 4) ? "Naar de uitslag" : "Volgende beurt"}</button></div></div>`;
}

/* ---------- Hoger of lager ---------- */
const fmtN = n => n.toLocaleString("nl-NL");
function hlItem(mode, avoid) {
  const m = mode === "mix" ? pick(["hoogte", "jaar", "getal"]) : mode;
  if (m === "getal") { let v; do { v = 1 + rnd(1999); } while (avoid && v === avoid.v); return { m, n: words(v), v, say: words(v) }; }
  const ed = HL_ED[m], pool = ed.items.filter(x => !avoid || (x[1] !== avoid.v && x[0] !== avoid.n));
  const x = pick(pool); return { m, n: x[0], v: x[1] };
}
function hlNextPair() {
  const mode = R.mode || "hoogte";
  const m = mode === "mix" ? pick(["hoogte", "jaar", "getal"]) : mode;
  if (!R.a || R.a.m !== m) R.a = hlItem(m);
  R.b = hlItem(m, R.a);
}
const hlUnit = m => m === "hoogte" ? " m" : "";
const hlVal = it => it.m === "jaar" ? String(it.v) : (it.m === "hoogte" ? "± " : "") + fmtN(it.v) + hlUnit(it.m);
function hlNext() { R.a = R.b; hlNextPair(); hlShow(); }
/* ---------- wereldkaarten en vlaggen: pas laden als je ze nodig hebt ---------- */
let worldWait = null;
function needWorld(cb) {
  if (typeof WORLD_MAPS !== "undefined") return cb();
  if (!worldWait) {
    worldWait = [];
    const sc = document.createElement("script"); sc.src = "js/data-wereld.js";
    sc.onload = () => { const w = worldWait; worldWait = null; w.forEach(f => f()); };
    sc.onerror = () => { worldWait = null; sc.remove(); toast("Kaarten en vlaggen konden niet laden. Probeer het opnieuw."); };
    document.head.appendChild(sc);
  }
  worldWait.push(cb);
}
const WORLD_MODES = ["europa", "wereld"];

/* ---------- Vlaggenquiz ---------- */
const FLAG_EDS = [["bekend", "Bekende landen"], ["amerika", "Amerika"], ["europa", "Europa"], ["alles", "Alle 193"]];
function flagQs() {
  if (R.ask === "cap" && R.mode === "alles") R.mode = "bekend";
  const pool = (R.mode === "alles" ? Object.keys(FLAGS) : FLAG_ED[R.mode || "bekend"]).filter(c => R.ask !== "cap" || CAPITALS[c]);
  const n = (R.count || 5) * 2, out = [];
  while (out.length < n) out.push(...shuffle(pool).filter(k => !out.slice(-pool.length + 1).includes(k)));
  return out.slice(0, n);
}
function flagQ(stage2) {
  R.phase = "flag"; const k = R.qs[R.i], f = FLAGS[k], p = curP(), per = R.count || 5, at = R.i % per;
  const reveal = stage2 === "reveal", tip = R.tip, cap = R.ask === "cap", ans = cap ? CAPITALS[k] : f[0];
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)}</span><div class="bar xp" style="flex:1"><span style="width:${(at + (reveal ? 1 : 0)) / per * 100}%"></span></div><span class="small muted">${at + 1}/${per}</span>${teamChip()}</div>
  <div class="qwrap"><div class="small muted" style="text-align:center;margin-bottom:8px">${reveal ? "Wist je het?" : cap ? `Wat is de hoofdstad van <b>${esc(f[0])}</b>?` : "Welk land is dit? Zeg het hardop."}</div>
    <div class="flagbig pop" role="img" aria-label="Vlag${cap ? " van " + esc(f[0]) : ""}">${f[2]}</div>
    ${reveal ? (cap ? `<div class="flagans"><b>${esc(CAPITALS[k])}</b><span>hoofdstad van ${esc(f[0])}</span></div>` : `<div class="flagans"><b>${esc(f[0])}</b><span>${esc(f[1])} ${sayBtn(f[1])}</span></div>`)
      : tip ? `<div class="flagtip">Begint met <b>${esc(ans[0])}</b> · ${ans.replace(/ \(.*\)/, "").length} tekens${/[ -]/.test(ans.replace(/ \(.*\)/, "")) ? " (meerdere woorden)" : ""}</div>` : ""}
    <div style="margin-top:auto;display:grid;gap:10px;padding-top:14px">
    ${reveal ? `<div class="hlbtns" style="padding:0"><button class="big" style="background:var(--soft);color:var(--ink)" data-d="fl:0">Wist ik niet</button><button class="big green" data-d="fl:1">Wist ik! +${tip ? 1 : 2}</button></div>`
      : `<button class="big purple" data-d="flshow">Toon antwoord</button>${tip ? "" : `<button class="linkbtn" data-d="fltip">Hint: eerste letter (dan 1 punt)</button>`}`}</div></div>`;
  if (reveal && !cap) speak(f[1]);
}
function flagMark(ok) {
  if (R.phase !== "flag" || R.lock) return; R.lock = true; setTimeout(() => { if (R) R.lock = false; }, 250);
  const p = curP(); if (ok) { R.sc.a += R.tip ? 1 : 2; R.ok[p.k]++; sGood(); } else tone([330], 0.06);
  R.log.push({ p: p.k, k: R.qs[R.i], ok });
  R.i++; R.tip = false;
  if (R.i >= R.qs.length) return duelEnd();
  const per = R.count || 5;
  if (R.i % per === 0) { R.turn = R.turn === "a" ? "b" : "a"; return duelTurn(`Jij krijgt ${per} vlaggen.`); }
  flagQ();
}

/* ---------- Kaartquiz ---------- */
const saXY = (lat, lon) => { const l = lon * Math.PI / 180, p = lat * Math.PI / 180; return [SA_MAP.scale * l + SA_MAP.tx, -SA_MAP.scale * Math.log(Math.tan(Math.PI / 4 + p / 2)) + SA_MAP.ty]; };
const invMerc = (M, x, y) => ({ lon: (x - M.tx) / M.scale * 180 / Math.PI, lat: (2 * Math.atan(Math.exp(-(y - M.ty) / M.scale)) - Math.PI / 2) * 180 / Math.PI });
const kmBetween = (a, b) => { const r = Math.PI / 180, d1 = (b.lat - a.lat) * r, d2 = (b.lon - a.lon) * r, h = Math.sin(d1 / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(d2 / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const kMap = m => m === "peru" ? PERU_MAP : WORLD_MODES.includes(m) ? WORLD_MAPS[m] : SA_MAP;
function kaartQs() {
  const n = 5 * (R.rounds || 1) * 2, mode = R.mode || "landen";
  if (mode === "landen" || WORLD_MODES.includes(mode)) { const M = kMap(mode), out = []; while (out.length < n) out.push(...shuffle(M.c)); return out.slice(0, n).map(c => ({ t: "land", m: mode, id: c.id, n: c.n })); }
  const out = []; while (out.length < n) out.push(...shuffle(MAPQ[mode])); return out.slice(0, n).map(x => ({ t: mode, n: x[0], lat: x[1], lon: x[2] }));
}
function kaartQ(res) {
  R.phase = "kq"; const q = R.qs[R.i], p = curP(), peru = q.t === "peru";
  const M = q.t === "land" ? kMap(q.m) : peru ? PERU_MAP : SA_MAP;
  let shapes;
  if (peru) shapes = `<path d="${PERU_MAP.nb}" class="nb"/><path d="${PERU_MAP.peru}" class="pe kq-land"/>`;
  else shapes = `<path d="${M.bg}" class="nb"/>${M.c.map(c => `<path d="${c.d}" class="pe kq-land ${res && q.t === "land" ? (c.id === q.id ? "kq-right" : c.id === res.tap ? "kq-wrong" : "") : ""}" data-c="${c.id}"/>`).join("")}`;
  let marks = "";
  if (res && q.t !== "land") {
    const xy = peru ? merc(q.lat, q.lon) : saXY(q.lat, q.lon);
    marks = `<line x1="${res.x}" y1="${res.y}" x2="${xy[0].toFixed(1)}" y2="${xy[1].toFixed(1)}" class="kq-line"/><circle cx="${res.x}" cy="${res.y}" r="7" class="kq-tap"/><circle cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="8" class="kq-goal"/>`;
  }
  const blk = 5;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)}</span><div class="bar xp" style="flex:1"><span style="width:${((R.i % blk) + (res ? 1 : 0)) / blk * 100}%"></span></div><span class="small muted">${R.i % blk + 1}/${blk}</span>${teamChip()}</div>
  <div class="qwrap"><div class="kq-ask">${q.t === "land" ? "Tik op" : "Waar ligt"} <b>${esc(q.n)}</b>${q.t === "land" ? "" : "?"}</div>
    <svg class="map kqmap ${q.m === "wereld" ? "wide" : ""}" id="kqmap" viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="Kaart: tik op ${esc(q.n)}">${shapes}${marks}</svg>
    ${res ? `<div class="hlmsg ${res.pts >= 60 ? "good" : "bad"}">${q.t === "land" ? (res.pts ? "Goed! +100" : `Mis! ${res.tap ? `Dat was ${esc((M.c.find(c => c.id === res.tap) || {}).n)}.` : ""} Het goede land is groen.`) : `${fmtN(Math.round(res.km))} km ernaast · +${res.pts}`}</div><button class="big ${res.pts >= 60 ? "green" : "orange"}" data-d="kqnext">Verder</button>`
      : q.m === "wereld" ? `<div class="kqzoom"><span class="small muted" id="kqhint">Tik eerst in de buurt: dan zoomt de kaart in.</span><button class="chipbtn" id="kqout" hidden>Uitzoomen</button></div>` : `<p class="small muted" style="text-align:center;margin:6px 0 0">Tik op de kaart.</p>`}</div>`;
  if (!res) {
    const svg = $("kqmap");
    let zoomed = false;
    svg.addEventListener("pointerup", e => {
      if (q.m === "wereld" && !zoomed) {
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const c = pt.matrixTransform(svg.getScreenCTM().inverse()), w = M.w / 3, h = M.h / 3;
        const x = Math.max(0, Math.min(M.w - w, c.x - w / 2)), y = Math.max(0, Math.min(M.h - h, c.y - h / 2));
        svg.setAttribute("viewBox", `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`); svg.classList.add("zoomed"); zoomed = true;
        $("kqhint").textContent = `Tik nu op ${q.n}.`; $("kqout").hidden = false; return;
      }
      kaartTap(e, svg, q, M);
    });
    const out = $("kqout");
    if (out) out.onclick = () => { svg.setAttribute("viewBox", `0 0 ${M.w} ${M.h}`); svg.classList.remove("zoomed"); zoomed = false; out.hidden = true; $("kqhint").textContent = "Tik eerst in de buurt: dan zoomt de kaart in."; };
  }
}
function kaartTap(e, svg, q, M) {
  if (R.phase !== "kq") return; R.phase = "kres";
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  const sp = pt.matrixTransform(svg.getScreenCTM().inverse()), p = curP();
  let res;
  if (q.t === "land") {
    const tap = e.target.dataset && e.target.dataset.c, goal = M.c.find(c => c.id === q.id);
    // kleine landen: een tik er vlak naast telt ook
    const near = goal && goal.x !== undefined && Math.hypot(sp.x - goal.x, sp.y - goal.y) < (goal.s ? 16 : 8);
    res = { tap: tap === q.id || near ? q.id : tap, pts: tap === q.id || near ? 100 : 0 };
  }
  else { const ll = invMerc(M, sp.x, sp.y), km = kmBetween(ll, q), max = q.t === "peru" ? 300 : 1200; res = { x: sp.x.toFixed(1), y: sp.y.toFixed(1), km, pts: Math.max(0, Math.round(100 * (1 - km / max))) }; }
  R.sc[p.k] += res.pts; if (res.pts >= 60) sGood(); else sBad();
  kaartQ(res);
  if (q.m === "wereld") { const s2 = $("kqmap"), vb = svg.getAttribute("viewBox"), g = M.c.find(c => c.id === q.id), v = vb.split(" ").map(Number);
    if (g && g.x >= v[0] && g.x <= v[0] + v[2] && g.y >= v[1] && g.y <= v[1] + v[3]) { s2.setAttribute("viewBox", vb); s2.classList.add("zoomed"); } }
}
function kaartNext() {
  R.i++;
  if (R.i >= R.qs.length) return duelEnd();
  if (R.i % 5 === 0) { R.turn = R.turn === "a" ? "b" : "a"; return duelTurn(`Jij krijgt 5 plekken. Ronde ${R.i / 5 + 1} van ${R.qs.length / 5}.`); }
  kaartQ();
}

function duelStart(first) {
  R.turn = first; R.first = first;
  if (R.g === "quiz") { R.qs = drawQuiz(R.mode || "mix", (R.rounds || 4) * 3); R.i = 0; return coopGo(`${R.qs.length} vragen. Lees om de beurt voor en kies samen het antwoord.${R.clock ? " Je hebt 15 seconden per vraag." : " Neem de tijd."}`); }
  if (R.g === "reisq") { R.qs = reisQs(); R.i = 0; return coopGo(`${R.qs.length} vragen over ${esc(R.qs[0] ? [...new Set(R.qs.map(q => q.kind))].slice(0, 3).join(", ") : "Peru")}${new Set(R.qs.map(q => q.kind)).size > 3 ? " en meer" : ""}. Overleg samen.`, "Reisquiz"); }
  if (R.g === "pasalo") { R.seenKey = "pasalo:" + (R.cat || "alles"); R.words = freshOrder(R.seenKey, wordPool(R.cat === "alles" ? null : R.cat), x => x.es); R.wi = 0; R.round = 0; R.log = []; return duelTurn(R.clock ? "Jij legt uit, de ander raadt. Je hebt 45 seconden." : "Jij legt uit, de ander raadt. Vijf woorden, zonder haast."); }
  if (R.g === "who") { R.seenKey = "who:" + (R.cat || "alles"); R.words = freshOrder(R.seenKey, whoPool(), x => x.es); R.wi = 0; R.round = 0; R.log = []; return whoIntro(); }
  if (R.g === "hl") { R.lives = R.lives || 3; R.bestStreak = 0; return coopGo(`Kies samen: hoger of lager? Jullie hebben ${R.lives} levens.`); }
  if (R.g === "kaart") { if (WORLD_MODES.includes(R.mode) && typeof WORLD_MAPS === "undefined") return needWorld(() => duelStart(first)); R.qs = kaartQs(); R.i = 0; return duelTurn("Jij krijgt 5 plekken. De ander mag helpen."); }
  if (R.g === "flag") { if (typeof FLAGS === "undefined") return needWorld(() => duelStart(first)); R.qs = flagQs(); R.i = 0; R.log = []; R.tip = false; return duelTurn(`Jij krijgt ${R.count || 5} vlaggen. De ander mag helpen.`); }
  if (R.g === "hang") { R.seenKey = "hang:" + (R.lang || "nl") + ":" + (R.lang === "es" ? R.lvl || "makkelijk" : R.cat || "alles"); R.words = freshOrder(R.seenKey, hangSource(), x => x.w).slice(0, R.count || 3); R.wi = 0; return hangNew(); }
  if (R.g === "schat") { R.seenKey = "schat"; R.qs = freshOrder("schat", schatPool(), q => q[0]).slice(0, R.rounds || 5); R.i = 0; R.est = {}; R.buf = ""; return schatInput(R.mode === "samen" ? "a" : first); }
  if (R.g === "ken") { R.seenKey = "ken"; R.qs = freshOrder("ken", KEN, q => q[0]).slice(0, R.rounds || 10); R.i = 0; return kenPick(); }
  if (R.g === "teken") { R.seenKey = "teken:" + (R.lang || "nl"); R.words = freshOrder(R.seenKey, tekenPool(), x => x.w); R.wi = 0; R.round = 0; R.count = R.count || 6; return tekenTurn(); }
}
/* quiz */
function quizQ() {
  R.phase = "q"; const q = R.qs[R.i]; if (R.g === "reisq" && q.kind !== "Ons reisschema") markSeen("reisq", q.gid || q.q); const reader = PLAYERS()[R.i % 2], dur = 15000; R.t0 = Date.now(); R.done = false;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${reader.c};color:${ink(reader.c)}">${esc(reader.name)} leest voor</span>${R.clock ? `<div class="bar xp" style="flex:1"><span id="qbar" style="width:100%;transition:none"></span></div><div class="timer" id="qt">15</div>` : `<div style="flex:1"></div>`}${teamChip()}</div>
  <div class="qwrap"><div class="qlabel">${esc(q.kind)} · vraag ${R.i + 1} van ${R.qs.length}</div><div class="qbig pop">${esc(q.q)}</div>${q.say ? `<div>${sayBtn(q.say)}</div>` : ""}
  <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-d="ans:${i}">${esc(o)}</button>`).join("")}</div></div>`;
  if (q.say) speak(q.say);
  if (R.clock) R.timer = setInterval(() => { const left = Math.max(0, dur - (Date.now() - R.t0)); const b = $("qbar"), t = $("qt"); if (b) b.style.width = (left / dur * 100) + "%"; if (t) t.textContent = Math.ceil(left / 1000); if (left <= 0) quizAnswer(-1); }, 100);
}
function quizAnswer(i) {
  if (R.done) return; R.done = true; clearInterval(R.timer);
  const q = R.qs[R.i], p = curP(), btns = stage.querySelectorAll(".opt"), ri = q.opts.indexOf(q.right), good = i === ri;
  btns.forEach((b, j) => { b.disabled = true; if (j === ri) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
  const left = Math.max(0, 15000 - (Date.now() - R.t0)), pts = good ? 100 + (R.clock ? Math.round(50 * left / 15000) : 0) : 0;
  R.sc.a += pts; if (good) { R.ok[p.k]++; sGood(); } else sBad();
  stage.querySelector(".qwrap").insertAdjacentHTML("afterend", `<div class="feedback ${good ? "good" : "bad"}"><div class="fbhead">${face(good)}<div><h3>${good ? `Goed! +${pts} samen` : i < 0 ? "Tijd is om!" : "Helaas!"}</h3><p>Goed is: <b>${esc(q.right)}</b></p>${q.fact ? `<p class="fbfact">${esc(q.fact)}</p>` : ""}</div></div><button class="big ${good ? "green" : "orange"}" data-d="next">Verder</button></div>`);
}
function quizNext() {
  R.i++;
  if (R.i >= R.qs.length) return duelEnd();
  quizQ();
}
/* woorden uitleggen */
function pasaloRun() {
  R.phase = "run"; const dur = 45000; R.t0 = Date.now(); R.lock = false; R.shown = 0;
  pasaloWord();
  if (!R.clock) return;
  R.timer = setInterval(() => { const left = Math.max(0, dur - (Date.now() - R.t0)); const t = $("pt"), b = $("pbar"); if (t) t.textContent = Math.ceil(left / 1000); if (b) b.style.width = (left / dur * 100) + "%"; if (left <= 0) pasaloStop(); }, 100);
}
function pasaloWord() {
  const w = R.words[R.wi % R.words.length], p = curP(); markSeen(R.seenKey, w.es);
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)} legt uit</span>${R.clock ? `<div class="bar xp" style="flex:1"><span id="pbar" style="width:${Math.max(0, 100 - (Date.now() - R.t0) / 450)}%;transition:none"></span></div><div class="timer" id="pt">${Math.ceil(Math.max(0, 45000 - (Date.now() - R.t0)) / 1000)}</div>` : `<div style="flex:1"></div><span class="small muted">Woord ${R.shown + 1} van ${PASALO_N}</span>`}</div>
  <div class="qwrap" style="text-align:center"><div class="small muted">Geraden deze beurt: <b>${R.got || 0}</b></div>
    <div class="wordcard pop"><div class="w">${esc(w.es)}</div><div class="muted">${esc(w.nl)}</div></div>
    <div style="margin-top:auto;display:grid;grid-template-columns:1fr 2fr;gap:10px"><button class="big" style="background:var(--soft);color:var(--ink)" data-d="skip">Overslaan</button><button class="big green" data-d="got">Geraden!</button></div></div>`;
}
function pasaloTap(got) {
  if (R.lock) return; R.lock = true; setTimeout(() => { if (R) R.lock = false; }, 220);
  const w = R.words[R.wi % R.words.length]; R.log.push({ p: R.turn, w, got });
  if (got) { R.got = (R.got || 0) + 1; R.sc[R.turn]++; sGood(); } else tone([330], 0.06);
  R.wi++; R.shown++;
  if (!R.clock && R.shown >= PASALO_N) return pasaloStop();
  pasaloWord();
}
function pasaloStop() {
  clearInterval(R.timer); R.phase = "pause"; tone([880, 660, 440], 0.14, "triangle");
  const p = curP(), got = R.got || 0; R.round++; R.got = 0;
  const words = R.log.filter(l => l.p === p.k).slice(-12);
  stage.innerHTML = `<div class="qwrap" style="text-align:center"><h2 class="display" style="font-size:2.4rem;margin-top:24px">${R.clock ? "¡Tiempo!" : "¡Bien hecho!"}</h2><p><b>${esc(p.name)}</b> legde ${got} ${got === 1 ? "woord" : "woorden"} uit.</p>
    <div class="concept" style="text-align:left">${words.map(l => `<div class="exrow"><span><b>${esc(l.w.es)}</b> <span class="muted">${esc(l.w.nl)}</span></span><span>${l.got ? "✓" : "–"}</span></div>`).join("") || "<p class='muted'>Geen woorden.</p>"}</div>
    <div style="margin-top:auto;padding-top:16px"><button class="big purple" data-d="${R.round >= (R.count || 4) ? "end" : "nextturn"}">${R.round >= (R.count || 4) ? "Naar de uitslag" : "Volgende beurt"}</button></div></div>`;
}
/* galgje */
const LETTERS = "abcdefghijklmnñopqrstuvwxyz".split("");
const baseL = ch => ch === "ñ" ? "ñ" : ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/* ---------- samen spelen: gedeelde score, sterren, rustig tempo ---------- */
const PASALO_N = 5, WHO_N = 3;
const teamSc = () => (R.sc.a || 0) + (R.sc.b || 0);
const teamChip = () => `<span class="teamchip" aria-label="Samen ${teamSc()} punten">${pIcon("heart")}<b>${teamSc()}</b></span>`;
const other = k => k === "a" ? "b" : "a";
const pName = k => esc(PLAYERS().find(p => p.k === k).name);
const coopRec = g => (S.coop || {})[g];
function coopGo(text, title = "Samen spelen") {
  R.phase = "ready";
  stage.innerHTML = `<div class="turnscreen" style="background:var(--purple2);color:#fff"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button>
    <div class="mini-llama">${llama("#ffc531")}</div><h1>${title}</h1><p style="font-weight:700">${text}</p>
    <button class="big" style="background:#fff;color:#3b1a7a;max-width:340px;margin:18px auto 0" data-d="go">We zijn er klaar voor</button></div>`;
}
function coopMax() {
  const g = R.g;
  if (g === "quiz" || g === "reisq") return R.qs.length * (R.clock ? 150 : 100);
  if (g === "pasalo") return (R.count || 4) * (R.clock ? 8 : PASALO_N);
  if (g === "who") return (R.count || 4) * (R.clock ? Math.round((R.sec || 90) / 20) : WHO_N);
  if (g === "hl") return (R.lives || 3) * 5;
  if (g === "kaart" || g === "schat") return R.qs.length * 100;
  if (g === "flag") return R.qs.length * 2;
  if (g === "hang") return R.words.length * 3;
  if (g === "ken") return R.qs.length;
  if (g === "teken") return R.count || 6;
  return 1;
}
function duelKeep() { const k = {}; ["mode", "rounds", "cat", "count", "sec", "clock", "lang", "lvl", "place", "ask", "lives"].forEach(x => { if (R[x] !== undefined) k[x] = R[x]; }); return k; }
function duelEnd() {
  clearInterval(R.timer); clearTimeout(R.cd); R.phase = "end";
  const ps = PLAYERS(), pts = teamSc(), max = Math.max(1, coopMax()), ratio = pts / max;
  const stars = pts <= 0 ? 0 : ratio >= .8 ? 3 : ratio >= .5 ? 2 : 1;
  S.coop = S.coop || {};
  const rec = S.coop[R.g] || { best: 0, stars: 0, games: 0 }, newRec = rec.games > 0 && pts > rec.best;
  rec.games++; rec.best = Math.max(rec.best, pts); rec.stars = Math.max(rec.stars, stars); S.coop[R.g] = rec;
  S.duel.games = (S.duel.games || 0) + 1;
  const xp = 15 + stars * 15;
  ps.forEach(p => { S.profiles[p.k].xp += xp; });
  save(); sWin(); if (stars >= 2) confetti();
  const msg = ["Volgende keer beter!", "Goed gedaan samen!", "¡Muy bien, equipo!", "¡Increíble! Topteam!"][stars];
  const extra = R.g === "ken" ? `<p style="margin:0">Jullie zaten ${pts} van de ${R.qs.length} keer op één lijn.</p>` : R.g === "hl" ? `<p style="margin:0">Langste reeks: <b>${R.bestStreak || 0}</b></p>` : "";
  stage.innerHTML = `<div class="qwrap endbox"><div class="dance">${llama(["#9b7cf5", "#12a594", "#ffc531", "#ff6b57"][stars])}</div>
    <div class="stars" role="img" aria-label="${stars} van 3 sterren">${[1, 2, 3].map(i => `<span class="${i <= stars ? "on" : ""}">★</span>`).join("")}</div>
    <h2 class="display" style="font-size:2.1rem;margin:4px 0">${msg}</h2>${extra}
    <div class="endstats" style="grid-template-columns:1fr 1fr"><div><b>${pts}</b>samen gescoord</div><div><b>${rec.best}</b>${newRec ? "nieuw record!" : "jullie record"}</div></div>
    <p class="muted small">+${xp} XP voor ${esc(ps[0].name)} én ${esc(ps[1].name)}</p>
    <div style="margin-top:auto;display:grid;gap:10px"><button class="big purple" data-d="again">Nog een potje</button><button class="big green" data-act="close">Klaar</button></div></div>`;
}
function stageBack() {
  if (R && R.kind === "myst") return myBack();
  if (R && R.kind === "duel" && R.phase === "list") return duelShow();
  if (R && R.kind === "duel" && !["intro", "end"].includes(R.phase)) {
    clearInterval(R.timer); clearTimeout(R.cd); if (window.speechSynthesis) speechSynthesis.cancel();
    const keep = duelKeep(), g = R.g; startDuel(g); Object.assign(R, keep); return duelShow();
  }
  closeStage();
}

/* ---------- galgje: samen raden, met hulp ---------- */
const isL = c => LETTERS.includes(baseL(c));
function hangSource() {
  const lang = R.lang || "nl";
  if (lang === "nl") { const cats = R.cat && NL_WORDS[R.cat] ? [R.cat] : Object.keys(NL_WORDS); return cats.flatMap(c => NL_WORDS[c].w.map(w => ({ w: w[0], nl: "", em: w[1], cat: NL_WORDS[c].name }))); }
  if (lang === "es") { const lv = R.lvl || "makkelijk"; return ES_BASIC[lv].map(x => ({ w: x[0], nl: x[1], em: x[2], cat: "Spaans · " + lv })); }
  return hangable(R.cat === "alles" ? null : R.cat).map(x => ({ w: x.es.toLowerCase(), nl: x.nl, em: "", cat: "Spaans" }));
}
const hangLives = () => (R.lang || "nl") === "nl" ? 8 : R.lang === "es" ? ({ makkelijk: 10, normaal: 9, moeilijk: 8 })[R.lvl || "makkelijk"] : 7;
function hangNew() {
  const it = R.words[R.wi]; markSeen(R.seenKey, it.w); R.word = it.w.toLowerCase(); R.it = it; R.guessed = new Set(); R.miss = 0; R.phase = "hang"; R.over = false; R.won = false; R.helps = 0; R.help = {}; R.know = null;
  hangShow();
}
function hangShow(note) {
  const it = R.it, lives = hangLives(), es = (R.lang || "nl") !== "nl";
  const letters = [...R.word].map(ch => ({ ch, b: baseL(ch), l: isL(ch) }));
  const open = l => !l.l || R.guessed.has(l.b) || R.over;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1;white-space:nowrap">Woord ${R.wi + 1} van ${R.words.length}</b>${teamChip()}</div>
  <div class="qwrap"><div class="hcat">${esc(it.cat)}${R.over ? "" : " · samen raden"}</div>
    ${R.over ? "" : `<div class="helps">${es && it.nl ? `<button class="helpbtn ${R.help.tr ? "used" : ""}" data-d="help:tr" ${R.help.tr ? "disabled" : ""}>💡 Vertaling</button>` : ""}${it.em ? `<button class="helpbtn ${R.help.pic ? "used" : ""}" data-d="help:pic" ${R.help.pic ? "disabled" : ""}>🖼️ Plaatje</button>` : ""}<button class="helpbtn" data-d="help:letter">🎁 Letter cadeau</button></div>`}
    ${R.help.tr || R.help.pic || R.over ? `<div class="hintbox">${R.help.pic || R.over ? `<span class="hemoji">${it.em || ""}</span>` : ""}${(R.help.tr || R.over) && it.nl ? `<span>${esc(it.nl)}</span>` : ""}</div>` : ""}
    <div class="hword">${letters.map(l => `<span class="${open(l) ? "s" : ""} ${l.l ? "" : "gap"}">${open(l) ? esc(l.ch.toUpperCase()) : ""}</span>`).join("")}</div>
    <div class="lives" aria-label="${lives - R.miss} kansen over">${Array.from({ length: lives }, (_, i) => `<i class="${i < R.miss ? "lost" : ""}"></i>`).join("")}<span class="small muted">${lives - R.miss} kansen</span></div>
    ${note ? `<div class="hnote">${note}</div>` : ""}
    ${R.over ? `${es ? `<div style="text-align:center">${sayBtn(R.word)}</div>` : ""}<div style="margin-top:auto;padding-top:14px"><button class="big purple" data-d="${R.wi >= R.words.length - 1 ? "end" : "hnext"}">${R.wi >= R.words.length - 1 ? "Naar de uitslag" : "Volgend woord"}</button></div>`
      : `<div class="keys">${LETTERS.map(L => `<button class="key ${R.guessed.has(L) ? ([...R.word].some(c => baseL(c) === L) ? "hit" : "miss") : ""}" data-d="key:${L}" ${R.guessed.has(L) ? "disabled" : ""} aria-label="Letter ${L.toUpperCase()}">${L.toUpperCase()}</button>`).join("")}</div>
      <button class="big dark" style="margin-top:10px" data-d="know">Ik weet het woord!</button>`}
  </div>
  ${R.know ? `<div class="sheet"><div class="sheetbox"><b>Welk woord is het?</b><div class="opts" style="padding-top:10px">${R.know.map((o, i) => `<button class="opt" data-d="kans:${i}">${esc(o)}</button>`).join("")}</div><button class="btn" style="margin-top:10px;width:100%" data-d="kcancel">Toch niet</button></div></div>` : ""}`;
}
const hangSolved = () => [...R.word].every(c => !isL(c) || R.guessed.has(baseL(c)));
function hangWin(msg) { const pts = Math.max(1, 3 - R.helps); R.sc.a += pts; R.over = true; R.won = true; sWin(); hangShow(`${msg} +${pts} ${pts === 1 ? "punt" : "punten"} voor jullie samen.`); }
function hangKey(L) {
  if (R.over || R.guessed.has(L)) return;
  R.guessed.add(L); const n = [...R.word].filter(c => baseL(c) === L).length;
  if (n) { sGood(); if (hangSolved()) return hangWin("Geraden!"); return hangShow(`Goed! De ${L.toUpperCase()} zit er ${n === 1 ? "één keer" : n + " keer"} in.`); }
  R.miss++; sBad();
  if (R.miss >= hangLives()) { R.over = true; return hangShow("Op! Hier is het woord. Volgende keer beter."); }
  hangShow(`Helaas, geen ${L.toUpperCase()}.`);
}
function hangHelp(k) {
  if (R.over) return;
  if (k === "letter") {
    const left = [...new Set([...R.word].filter(c => isL(c) && !R.guessed.has(baseL(c))).map(baseL))];
    if (!left.length) return;
    const L = pick(left); R.guessed.add(L); R.helps++; tone([660, 880], 0.08, "triangle");
    if (hangSolved()) return hangWin("De laatste letter was een cadeautje!");
    return hangShow(`Cadeautje: de ${L.toUpperCase()}.`);
  }
  if (!R.help[k]) { R.help[k] = true; R.helps++; }
  hangShow();
}
function hangKnow() {
  const len = R.word.length, src = hangSource().map(x => x.w.toLowerCase()).filter(w => w !== R.word);
  const others = shuffle([...new Set(src)]).sort((a, b) => Math.abs(a.length - len) - Math.abs(b.length - len)).slice(0, 3);
  R.know = shuffle([R.word, ...others]); hangShow();
}
function hangAnswer(i) {
  const pick0 = R.know[i]; R.know = null;
  if (pick0 === R.word) { [...R.word].forEach(c => R.guessed.add(baseL(c))); return hangWin("Goed geraden!"); }
  R.miss++; sBad();
  if (R.miss >= hangLives()) { R.over = true; return hangShow("Dat was het niet, en de kansen zijn op."); }
  hangShow("Dat was het niet. Dat kost een kans.");
}

/* ---------- hoger of lager: samen een reeks ---------- */
function hlStart() { R.streak = 0; R.a = null; R.left = R.lives || 3; hlNextPair(); hlShow(); }
function hlShow(res) {
  R.phase = "hl"; const a = R.a, b = R.b, yr = a.m === "jaar";
  const up = yr ? "Later" : "Hoger", down = yr ? "Eerder" : "Lager", lives = R.lives || 3;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="hearts" role="img" aria-label="${R.left} levens">${Array.from({ length: lives }, (_, i) => `<i class="${i < R.left ? "" : "lost"}">${pIcon("heart")}</i>`).join("")}</span><div style="flex:1"></div><span class="streak">Reeks <b>${R.streak}</b></span></div>
  <div class="qwrap"><div class="hlcard known"><small>${a.m === "getal" ? "Getal" : a.m === "jaar" ? "Jaartal" : "Hoogte"}</small><b>${esc(a.n)}</b><span class="val">${a.m === "getal" ? fmtN(a.v) : hlVal(a)}</span></div>
    <div class="vs">${yr ? "Eerder of later? Overleg maar!" : "Hoger of lager? Overleg maar!"}</div>
    <div class="hlcard ${res ? (res.good ? "good" : "bad") : "unknown"}"><small>${b.m === "getal" ? "Getal in het Spaans" : b.m === "jaar" ? "Jaartal" : "Hoogte"}</small><b>${esc(b.n)}</b>${b.say ? sayBtn(b.say) : ""}<span class="val" id="hlv">${res ? (b.m === "getal" ? fmtN(b.v) : hlVal(b)) : "?"}</span></div>
    ${res ? `<div class="hlmsg ${res.good ? "good" : "bad"}">${res.good ? `Goed! Reeks: ${R.streak}` : R.left ? `Mis! Nog ${R.left} ${R.left === 1 ? "leven" : "levens"}.` : "Mis! De levens zijn op."}</div>
      <button class="big ${res.good ? "green" : "orange"}" data-d="${R.left ? "hlgo" : "end"}" style="margin-top:auto">${R.left ? "Verder" : "Naar de uitslag"}</button>`
      : `<div class="hlbtns"><button class="big hlup" data-d="hl:up">▲ ${up}</button><button class="big hldown" data-d="hl:down">▼ ${down}</button></div>`}</div>`;
  if (!res && b.say) speak(b.say);
  if (res && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const el = $("hlv"), end = b.v, from = b.m === "jaar" ? Math.round(end * .97) : 0, t0 = performance.now(), txt = el.textContent;
    const step = t => { if (!el.isConnected) return; const k = Math.min(1, (t - t0) / 600), v = Math.round(from + (end - from) * (1 - (1 - k) ** 3));
      el.textContent = k < 1 ? (b.m === "jaar" ? String(v) : (b.m === "hoogte" ? "± " : "") + fmtN(v) + hlUnit(b.m)) : txt; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
}
function hlAnswer(dir) {
  if (R.phase !== "hl" || R.done) return; R.done = true;
  const good = dir === "up" ? R.b.v > R.a.v : R.b.v < R.a.v;
  if (good) { R.streak++; R.sc.a++; R.bestStreak = Math.max(R.bestStreak || 0, R.streak); sGood(); }
  else { R.streak = 0; R.left--; sBad(); }
  hlShow({ good });
  setTimeout(() => { if (R) R.done = false; }, 200);
}

/* ---------- Samen schatten ---------- */
function schatPool() {
  const fix = n => n.replace(/ \((.*)\)$/, ", $1");
  const h = HL_ED.hoogte.items.filter(x => x[1] > 0).map(x => [`Hoe hoog in meters: ${fix(x[0])}?`, x[1], "meter", `${x[0]}: ongeveer ${fmtN(x[1])} meter.`, ""]);
  const j = HL_ED.jaar.items.map(x => [`In welk jaar? ${x[0]}`, x[1], "", `${x[0]}: ${x[1]}.`, "j"]);
  return [...SCHAT, ...h, ...j];
}
function schatPts(v, q) { if (q[4] === "j") return Math.max(0, Math.round(100 - Math.abs(v - q[1]))); if (v <= 0) return 0; const e = Math.abs(Math.log(v / q[1])); return Math.max(0, Math.round(100 * (1 - e / Math.log(2)))); }
function schatInput(who) {
  R.phase = "schat"; R.who = who; const q = R.qs[R.i]; markSeen("schat", q[0]); const samen = R.mode === "samen";
  const p = PLAYERS().find(x => x.k === who), c = samen ? "var(--purple2)" : p.c;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp" style="flex:1"><span style="width:${R.i / R.qs.length * 100}%"></span></div><span class="small muted">${R.i + 1}/${R.qs.length}</span>${teamChip()}</div>
  <div class="qwrap"><div class="whobar" style="background:${c};color:${ink(c)}">${samen ? "Overleg en kies samen één getal" : `${esc(p.name)} schat. ${pName(other(who))}, even niet kijken!`}</div>
    <div class="qbig" style="font-size:1.35rem;margin:10px 0 4px">${esc(q[0])}</div>
    <div class="numshow" aria-live="polite">${R.buf ? fmtN(+R.buf) : "<span class='muted'>0</span>"} <small>${esc(q[2])}</small></div>
    <div class="numpad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "del"].map(k => `<button class="key" data-d="n:${k}" aria-label="${k === "del" ? "Wissen" : k}">${k === "del" ? "⌫" : k}</button>`).join("")}</div>
    <button class="big green" style="margin-top:12px" data-d="sok" ${R.buf ? "" : "disabled"}>${samen || who !== R.first ? "Klaar, laat zien!" : `Klaar, nu ${pName(other(who))}`}</button></div>`;
}
function schatKey(k) {
  if (k === "del") R.buf = R.buf.slice(0, -1); else if ((R.buf + k).length <= 8 && !(R.buf === "" && k[0] === "0")) R.buf += k;
  schatInput(R.who);
}
function schatOk() {
  if (!R.buf) return; R.est[R.who] = +R.buf; R.buf = "";
  if (R.mode !== "samen" && R.who === R.first) {
    R.phase = "pass"; const nx = other(R.first), p = PLAYERS().find(x => x.k === nx);
    stage.innerHTML = `<div class="turnscreen" style="background:${p.c};color:${ink(p.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button><h1>Geef de telefoon aan ${esc(p.name)}</h1><p style="font-weight:700">Niet zeggen wat je hebt geschat!</p><button class="big dark" style="max-width:340px;margin:18px auto 0" data-d="snext">Ik ben ${esc(p.name)}</button></div>`;
    return;
  }
  schatReveal();
}
function schatReveal() {
  R.phase = "sres"; const q = R.qs[R.i], samen = R.mode === "samen", ps = PLAYERS();
  const v = samen ? R.est.a : Math.round((R.est.a + R.est.b) / 2), pts = schatPts(v, q), unit = q[2] ? " " + esc(q[2]) : "", yr = q[4] === "j";
  const f = n => yr ? String(n) : fmtN(n);
  R.sc.a += pts; if (pts >= 60) sGood(); else if (pts === 0) sBad();
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp" style="flex:1"><span style="width:${(R.i + 1) / R.qs.length * 100}%"></span></div><span class="small muted">${R.i + 1}/${R.qs.length}</span>${teamChip()}</div>
  <div class="qwrap"><div class="qbig" style="font-size:1.2rem;margin-bottom:10px">${esc(q[0])}</div>
    <div class="schatgrid">${samen ? `<div><small>Jullie schatting</small><b>${f(v)}</b></div>` : `${ps.map(p => `<div><small style="color:${p.c === "var(--coral)" ? "var(--p1)" : "var(--p2)"}">${esc(p.name)}</small><b>${f(R.est[p.k])}</b></div>`).join("")}<div class="avg"><small>Samen gemiddeld</small><b>${f(v)}</b></div>`}
      <div class="ans"><small>Het antwoord</small><b>${yr ? "" : "±"}${f(q[1])}${unit}</b></div></div>
    <div class="hlmsg ${pts >= 60 ? "good" : "bad"}">${pts >= 90 ? "Wauw, bijna precies!" : pts >= 60 ? "Dichtbij!" : pts > 0 ? "Een beetje in de buurt." : "Dat zat er flink naast."} +${pts}</div>
    <p class="fbfact" style="margin:0">${esc(q[3])}</p>
    <button class="big purple" style="margin-top:auto" data-d="${R.i >= R.qs.length - 1 ? "end" : "snext2"}">${R.i >= R.qs.length - 1 ? "Naar de uitslag" : "Volgende vraag"}</button></div>`;
}

/* ---------- Hoe goed ken je elkaar? ---------- */
const kenSubj = () => R.i % 2 === 0 ? R.first : other(R.first);
const kenText = q => esc(q[0]).replace("{X}", pName(kenSubj()));
function kenPick() {
  R.phase = "kenpick"; const q = R.qs[R.i]; markSeen("ken", q[0]); const s = kenSubj(), p = PLAYERS().find(x => x.k === s);
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp" style="flex:1"><span style="width:${R.i / R.qs.length * 100}%"></span></div><span class="small muted">${R.i + 1}/${R.qs.length}</span>${teamChip()}</div>
  <div class="qwrap"><div class="whobar" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)}, kies stiekem je eigen antwoord</div>
    <div class="qbig" style="font-size:1.3rem;margin:12px 0">${kenText(q)}</div>
    <div class="opts">${q[1].map((o, i) => `<button class="opt" data-d="kp:${i}">${esc(o)}</button>`).join("")}</div></div>`;
}
function kenPass() {
  R.phase = "kenpass"; const g = other(kenSubj()), p = PLAYERS().find(x => x.k === g);
  stage.innerHTML = `<div class="turnscreen" style="background:${p.c};color:${ink(p.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button><h1>Geef de telefoon aan ${esc(p.name)}</h1><p style="font-weight:700">Raad wat ${pName(kenSubj())} heeft gekozen.</p><button class="big dark" style="max-width:340px;margin:18px auto 0" data-d="kgo">Ik ben ${esc(p.name)}</button></div>`;
}
function kenGuess(res) {
  R.phase = "kenguess"; const q = R.qs[R.i], g = other(kenSubj()), p = PLAYERS().find(x => x.k === g);
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="bar xp" style="flex:1"><span style="width:${(R.i + (res ? 1 : 0)) / R.qs.length * 100}%"></span></div><span class="small muted">${R.i + 1}/${R.qs.length}</span>${teamChip()}</div>
  <div class="qwrap"><div class="whobar" style="background:${p.c};color:${ink(p.c)}">${res ? (res.ok ? "Op één lijn!" : "Net niet!") : `${esc(p.name)}, wat koos ${pName(kenSubj())}?`}</div>
    <div class="qbig" style="font-size:1.3rem;margin:12px 0">${kenText(q)}</div>
    <div class="opts">${q[1].map((o, i) => `<button class="opt ${res ? (i === R.kpick ? "right" : i === res.g ? "wrong" : "") : ""}" data-d="kg:${i}" ${res ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
    ${res ? `<p class="small muted" style="text-align:center">${res.ok ? "+1 voor jullie samen. Vertel elkaar waarom!" : `${pName(kenSubj())} koos het groene antwoord. Vertel elkaar waarom!`}</p><button class="big purple" style="margin-top:auto" data-d="${R.i >= R.qs.length - 1 ? "end" : "knext"}">${R.i >= R.qs.length - 1 ? "Naar de uitslag" : "Volgende vraag"}</button>` : ""}</div>`;
}

/* ---------- Tekenen en raden ---------- */
const TCOLORS = [["#1d1030", "Zwart"], ["#2f6fdb", "Blauw"], ["#14995a", "Groen"], ["#f08c00", "Oranje"], ["#ffffff", "Gum"]];
function tekenPool() {
  if (R.lang === "es") return LEX.filter(x => x.draw && /^(el|la|los|las)\s/.test(x.es) && lexPlain(x.es)).map(x => ({ w: x.es, nl: x.nl, em: x.em }));
  return Object.values(NL_WORDS).flatMap(c => c.w.map(x => ({ w: x[0], nl: "", em: x[1] || "" })));
}

function tekenTurn() {
  R.phase = "tturn"; const p = curP();
  stage.innerHTML = `<div class="turnscreen" style="background:${p.c};color:${ink(p.c)}"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button>
    <div class="score2"><span>Samen <b>${teamSc()}</b></span><span>Tekening ${R.round + 1} van ${R.count || 6}</span></div>
    <h1>${esc(p.name)} tekent</h1><p style="font-weight:700">${pName(other(p.k))}, kijk even weg. Daarna raad je${R.lang === "es" ? ", het liefst in het Spaans" : ""}.</p>
    <button class="big dark" style="max-width:340px;margin:18px auto 0" data-d="tword">Laat mijn woord zien</button></div>`;
}
function tekenWord() {
  R.phase = "tword"; const w = R.words[R.wi % R.words.length]; markSeen(R.seenKey, w.w);
  stage.innerHTML = `<div class="qwrap" style="text-align:center;justify-content:center"><div class="small muted">Jouw woord</div>
    <div class="wordcard pop"><div class="hemoji">${w.em}</div><div class="w">${esc(w.w)}</div>${w.nl ? `<div class="muted">${esc(w.nl)}</div>` : ""}</div>
    <p class="small muted">Geen letters of cijfers tekenen. Wijzen en knikken mag wel.</p>
    <button class="big purple" style="margin-top:auto" data-d="tdraw">Ik ga tekenen</button></div>`;
}
function tekenDraw() {
  R.phase = "tdraw"; const p = curP(), w = R.words[R.wi % R.words.length]; R.color = R.color || TCOLORS[0][0]; R.strokes = [];
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><span class="pchip" style="background:${p.c};color:${ink(p.c)}">${esc(p.name)} tekent</span><div style="flex:1"></div>${R.clock ? `<div class="timer" id="tt">60</div>` : ""}<button class="peek" data-d="tpeek" aria-label="Woord even bekijken">👁</button></div>
  <div class="qwrap" style="padding-top:6px"><div class="peekbox" id="peekbox" hidden>${w.em} ${esc(w.w)}</div>
    <canvas id="tcv" class="tcv" aria-label="Tekenvel"></canvas>
    <div class="tools2">${TCOLORS.map(c => `<button class="sw ${R.color === c[0] ? "on" : ""}" style="background:${c[0]}" data-d="tc:${c[0]}" aria-label="${c[1]}">${c[1] === "Gum" ? "🧽" : ""}</button>`).join("")}<button class="sw txt" data-d="tundo" aria-label="Ongedaan maken">↶</button><button class="sw txt" data-d="tclear" aria-label="Alles wissen">🗑</button></div>
    <div class="hlbtns" style="padding-top:10px"><button class="big" style="background:var(--soft);color:var(--ink)" data-d="tres:0">Opgeven</button><button class="big green" data-d="tres:1">Geraden!</button></div></div>`;
  const cv = $("tcv"), ctx = cv.getContext("2d"), dpr = window.devicePixelRatio || 1;
  const size = () => { const r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw(); };
  const seg = (s, a, b) => { ctx.strokeStyle = s.c; ctx.lineWidth = s.w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const redraw = () => { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); R.strokes.forEach(s => { if (s.p.length === 1) seg(s, s.p[0], [s.p[0][0] + .1, s.p[0][1]]); for (let i = 1; i < s.p.length; i++) seg(s, s.p[i - 1], s.p[i]); }); };
  R.redraw = redraw;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  let cur = null;
  cv.addEventListener("pointerdown", e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} cur = { c: R.color, w: R.color === "#ffffff" ? 22 : 5, p: [pos(e)] }; R.strokes.push(cur); seg(cur, cur.p[0], [cur.p[0][0] + .1, cur.p[0][1]]); });
  cv.addEventListener("pointermove", e => { if (!cur) return; const q = pos(e), l = cur.p[cur.p.length - 1]; cur.p.push(q); seg(cur, l, q); });
  const up = () => { cur = null; }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  size();
  if (R.clock) { const t0 = Date.now(); R.timer = setInterval(() => { const left = Math.max(0, 60 - Math.floor((Date.now() - t0) / 1000)), t = $("tt"); if (t) t.textContent = left; if (!left) { clearInterval(R.timer); tekenRes(false, true); } }, 250); }
}
function tekenRes(ok, time) {
  if (R.phase !== "tdraw") return; clearInterval(R.timer); R.phase = "tres";
  const w = R.words[R.wi % R.words.length]; if (ok) { R.sc[R.turn]++; sWin(); } else tone([330], 0.08);
  R.round++; R.wi++;
  stage.innerHTML = `<div class="qwrap" style="text-align:center"><h2 class="display" style="font-size:2.2rem;margin-top:24px">${ok ? "¡Bravo!" : time ? "¡Tiempo!" : "Volgende keer!"}</h2>
    <div class="wordcard"><div class="hemoji">${w.em}</div><div class="w">${esc(w.w)}</div>${w.nl ? `<div class="muted">${esc(w.nl)}</div>` : ""}${R.lang === "es" ? sayBtn(w.w) : ""}</div>
    <p>${ok ? "+1 voor jullie samen." : "Geen punt, wel lol gehad hoop ik."}</p>
    <button class="big purple" style="margin-top:auto" data-d="${R.round >= (R.count || 6) ? "end" : "tnext"}">${R.round >= (R.count || 6) ? "Naar de uitslag" : "Volgende tekening"}</button></div>`;
  if (ok && R.lang === "es") speak(w.w);
}

/* ---------- Reisquiz per bestemming ---------- */
function todayPlaces() { if (!inTrip()) return []; const d = S.trip.days.find(x => x.date === tripToday()); return d ? dayPlaces(d).filter(p => RQ()[p.id]) : []; }
/* vragen over jullie eigen schema: alleen op dit apparaat gemaakt uit het geïmporteerde reisschema */
const fmtDay = d => new Date(d + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
const hasSchema = () => ((S.trip && S.trip.days) || []).filter(d => d.date && d.title).length >= 4;
function schemaQs() {
  const clean = t => (t || "").replace(/\s*\([^)]*\)/g, "").trim();
  const D = ((S.trip && S.trip.days) || []).filter(d => d.date && d.title).sort((a, b) => a.date < b.date ? -1 : 1).map(d => Object.assign({}, d, { stay: clean(d.stay) }));
  if (D.length < 4) return [];
  const out = [], uniq = a => [...new Set(a.filter(Boolean))];
  const mk = (q, right, pool, fact) => { const wrong = shuffle(uniq(pool).filter(x => x !== right)).slice(0, 3); if (wrong.length === 3) out.push({ q, opts: shuffle([right, ...wrong]), right, fact, kind: "Ons reisschema" }); };
  const titles = D.map(d => d.title), stays = D.map(d => d.stay), cnt = {};
  D.forEach(d => { if (d.place) cnt[d.place] = (cnt[d.place] || 0) + 1; });
  D.forEach((d, i) => {
    const nr = i + 1, dag = fmtDay(d.date);
    mk(`Wat staat er op dag ${nr} (${dag}) op het programma?`, d.title, titles, `Dag ${nr}: ${d.title}${d.place ? " (" + d.place + ")" : ""}.`);
    if (d.stay) mk(`Waar slapen jullie op ${dag}?`, d.stay, stays, `Na ‘${d.title}’ slapen jullie in: ${d.stay}.`);
    if (d.place && cnt[d.place] === 1 && !/→/.test(d.place)) mk(`Op welke dag zijn jullie in ${d.place}?`, dag, D.filter(x => x.place !== d.place).map(x => fmtDay(x.date)), `${d.place}: dag ${nr}, ${dag}. ${d.title}.`);
    if (i < D.length - 1 && D[i + 1].title !== d.title) mk(`Wat staat er op het programma na ‘${d.title}’?`, D[i + 1].title, titles.filter(t => t !== d.title), `Dag ${nr + 1}: ${D[i + 1].title}.`);
  });
  const alt = D.filter(d => +d.alt > 0);
  if (alt.length >= 4) { const top = alt.reduce((a, b) => +b.alt > +a.alt ? b : a); mk("Op welke dag komen jullie het hoogst?", top.title, alt.map(d => d.title), `${top.title}: ongeveer ${fmtN(+top.alt)} meter. Rustig aan en veel drinken!`); }
  const sl = D.filter(d => +d.sleep > 0 && d.stay);
  if (sl.length >= 4) { const top = sl.reduce((a, b) => +b.sleep > +a.sleep ? b : a); mk("Waar slapen jullie het hoogst?", top.stay, sl.map(d => d.stay), `In ${top.stay} slapen jullie op zo'n ${fmtN(+top.sleep)} meter.`); }
  const n = D.length; mk("Hoeveel dagen duurt jullie reis?", String(n), [String(n - 2), String(n - 1), String(n + 1), String(n + 3)], `${n} dagen: van ${fmtDay(D[0].date)} tot ${fmtDay(D[n - 1].date)}.`);
  return out;
}
/* extra reisvragen: raad bij welke plek een weetje hoort, en hoe hoog een plek ligt */
const REIS_FACTS = { lima: [1, 6, 8, 13], huacachina: [1, 2, 3, 4, 6, 9, 11], arequipa: [1, 2, 4, 5, 6, 7, 8, 9], colca: [8, 9, 10, 11], cusco: [1, 2, 6, 8, 9, 10, 11, 12, 14], "manu-nevel": [0, 1, 4], manu: [1, 2, 5, 7, 9, 12], pisac: [3, 6, 9, 10], maras: [3, 4, 6, 8, 10], rainbow: [0, 1, 2, 6, 7], salkantay: [1, 4, 6, 7, 8], laplaya: [1, 2, 3, 4, 10], machupicchu: [6, 7, 12, 13, 14], urubamba: [1, 2, 4, 5, 7, 9] };
const REIS_ALT = { lima: "Lima", arequipa: "Arequipa", cusco: "Cusco", machupicchu: "Machu Picchu", pisac: "Pisac", urubamba: "Urubamba", maras: "Moray", rainbow: "Rainbow Mountain", salkantay: "Salkantay-pas", colca: "Pas van Patapampa", huacachina: "Huacachina" };
function reisGenQs(ids) {
  const out = [], names = PK().plekken.filter(p => RQ()[p.id]);
  ids.forEach(id => {
    const pl = PK().plekken.find(p => p.id === id); if (!pl) return;
    const facts = [...(pl.f || []), ...(RQ()[id] || []).map(x => x[5])];
    (REIS_FACTS[id] || []).forEach(i => { const f = facts[i]; if (!f) return; out.push({ q: `Bij welke bestemming hoort dit weetje? “${f}”`, opts: shuffle([pl.n, ...shuffle(names.filter(p => p.id !== id)).slice(0, 3).map(p => p.n)]), right: pl.n, fact: `Dit gaat over ${pl.n}.`, kind: "Raad de plek", gid: "f:" + id + ":" + i }); });
    const alt = REIS_ALT[id] && HL_ED.hoogte.items.find(x => x[0] === REIS_ALT[id]);
    if (alt) { const v = alt[1], r = n => "± " + fmtN(Math.round(n / 50) * 50) + " m", right = r(v), wrong = [...new Set([v * .55, v * .75, v * 1.3, v * 1.6].map(r))].filter(x => x !== right).slice(0, 3); out.push({ q: `Hoe hoog ligt ${alt[0]} ongeveer?`, opts: shuffle([right, ...wrong]), right, fact: `${alt[0]} ligt op zo'n ${fmtN(v)} meter.`, kind: pl.n, gid: "h:" + id }); }
  });
  return out;
}
function reisQs() {
  const pl = R.place || (todayPlaces().length ? "vandaag" : "alles"), n = R.count || 6;
  if (pl === "schema") return shuffle(schemaQs()).slice(0, n);
  const ids = pl === "alles" ? Object.keys(RQ()) : pl === "vandaag" ? todayPlaces().map(p => p.id) : [pl];
  const pool = [...ids.flatMap(id => (RQ()[id] || []).map(x => ({ q: x[0], opts: shuffle([x[1], x[2], x[3], x[4]]), right: x[1], fact: x[5], kind: (PK().plekken.find(p => p.id === id) || {}).n || PK().land }))), ...reisGenQs(ids)];
  const qs = freshOrder("reisq", pool, o => o.gid || o.q).slice(0, n);
  if ((pl === "alles" || pl === "vandaag") && hasSchema()) { const extra = shuffle(schemaQs()).slice(0, Math.max(1, Math.round(n / 5))); qs.splice(qs.length - extra.length, extra.length, ...extra); return shuffle(qs); }
  return qs;
}

/* ---------- woordenlijsten om voor te bereiden ---------- */
const WLISTS = [
  { id: "nl", t: "Galgje en tekenen · Nederlands", c: "var(--teal)" },
  { id: "es-makkelijk", t: "Spaans beginners · makkelijk", c: "var(--green)" },
  { id: "es-normaal", t: "Spaans beginners · normaal", c: "var(--orange)" },
  { id: "es-moeilijk", t: "Spaans beginners · moeilijk", c: "var(--coral)" },
  { id: "who", t: "Wie ben ik?", c: "var(--purple2)" },
  { id: "uitleg", t: "Woorden uitleggen", c: "var(--blue)" },
  { id: "cap", t: "Hoofdsteden", c: "var(--yellow)" }
];
function wordListHtml(id) {
  const row = (es, nl, em, say) => `<div class="wl"><span class="wlem">${em || ""}</span><span class="wlt"><b>${esc(es)}</b><span class="wlnl">${esc(nl || "")}</span></span>${say ? sayBtn(es) : ""}</div>`;
  const grp = (t, rows) => `<h3 class="wlh">${esc(t)}</h3><div class="card wlcard">${rows}</div>`;
  if (id === "nl") return Object.values(NL_WORDS).map(c => grp(c.name, c.w.map(w => row(w[0], "", w[1], false)).join(""))).join("");
  if (id.startsWith("es-")) { const lv = id.slice(3); return grp(`Niveau ${lv} · ${ES_BASIC[lv].length} woorden`, ES_BASIC[lv].map(x => row(x[0], x[1], x[2], true)).join("")); }
  if (id === "who") return Object.values(WHO_ED).map(c => grp(c.name, c.w.map(w => row(w[0], w[1], "", true)).join(""))).join("");
  if (id === "uitleg") return Object.values(WORDS_ED).map(c => grp(c.name, c.w.map(w => row(w[0], w[1], "", true)).join(""))).join("");
  if (id === "cap") { if (typeof FLAGS === "undefined") return `<p class="muted">Even laden…</p>`; return [["amerika", "Amerika"], ["europa", "Europa"], ["bekend", "Rest van de wereld"]].map(([k, n]) => grp(n, FLAG_ED[k].filter(c => CAPITALS[c] && (k !== "bekend" || (!FLAG_ED.amerika.includes(c) && !FLAG_ED.europa.includes(c)))).map(c => row(FLAGS[c][0], CAPITALS[c], `<span class="miniflag" aria-hidden="true">${FLAGS[c][2]}</span>`, false)).join(""))).join(""); }
  return "";
}
function showWordList(id, inDuel) {
  const L = WLISTS.find(x => x.id === id);
  if (id === "cap" && typeof FLAGS === "undefined") needWorld(() => { if (R && R.listId === "cap" && !stage.hidden) showWordList(id, inDuel); });
  if (inDuel) R.phase = "list"; else R = { kind: "list" };
  R.listId = id;
  stage.innerHTML = `<div class="stagetop"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><b style="flex:1">${esc(L.t)}</b><button class="btn" data-wlhide="1" aria-pressed="false">Verberg vertaling</button></div>
  <div class="qwrap wlwrap">${wordListHtml(id)}</div>`;
  openStage();
}

function duelAct(v) {
  if (!R || R.kind !== "duel") return;
  if (v === "list") return showWordList(R.g === "hang" ? ((R.lang || "nl") === "nl" ? "nl" : R.lang === "es" ? "es-" + (R.lvl || "makkelijk") : "uitleg") : R.g === "teken" ? (R.lang === "es" ? "es-makkelijk" : "nl") : GAMEINFO[R.g].list, true);
  if (v.startsWith("mode:")) { R.mode = v.slice(5); if (WORLD_MODES.includes(R.mode)) needWorld(() => {}); return duelShow(); }
  for (const [pre, key, num] of [["len:", "rounds", 1], ["cat:", "cat", 0], ["cnt:", "count", 1], ["sec:", "sec", 1], ["clock:", "clock", 1], ["lang:", "lang", 0], ["lvl:", "lvl", 0], ["place:", "place", 0], ["ask:", "ask", 0], ["lives:", "lives", 1]])
    if (v.startsWith(pre)) { R[key] = num ? +v.slice(pre.length) : v.slice(pre.length); if (key === "lang") R.cat = "alles"; if (key === "ask" && R.ask === "cap" && R.mode === "alles") R.mode = "bekend"; return duelShow(); }
  if (v.startsWith("start:")) return duelStart(v.slice(6));
  if (v === "again") { const keep = duelKeep(); startDuel(R.g); Object.assign(R, keep); return duelShow(); }
  if (v === "end") return duelEnd();
  if (R.g === "quiz" || R.g === "reisq") { if (v === "go") return quizQ(); if (v.startsWith("ans:")) return quizAnswer(+v.slice(4)); if (v === "next") return quizNext(); }
  if (R.g === "pasalo") { if (v === "go") return pasaloRun(); if (v === "got") return pasaloTap(true); if (v === "skip") return pasaloTap(false); if (v === "nextturn") { R.turn = other(R.turn); return duelTurn(`Beurt ${R.round + 1} van ${R.count || 4}: jij legt uit.`); } }
  if (R.g === "who") { if (v === "wgo") return whoCount(3); if (v === "wgot") return whoTap(true); if (v === "wskip") return whoTap(false); if (v === "wnext") { R.turn = other(R.turn); return whoIntro(); } }
  if (R.g === "hl") { if (v === "go") return hlStart(); if (v.startsWith("hl:")) return hlAnswer(v.slice(3)); if (v === "hlgo") return hlNext(); }
  if (R.g === "flag") { if (v === "go") return flagQ(); if (v === "flshow") return flagQ("reveal"); if (v === "fltip") { R.tip = true; return flagQ(); } if (v.startsWith("fl:")) return flagMark(v === "fl:1"); }
  if (R.g === "kaart") { if (v === "go") return kaartQ(); if (v === "kqnext") return kaartNext(); }
  if (R.g === "hang") { if (v.startsWith("key:")) return hangKey(v.slice(4)); if (v.startsWith("help:")) return hangHelp(v.slice(5)); if (v === "know") return hangKnow(); if (v.startsWith("kans:")) return hangAnswer(+v.slice(5)); if (v === "kcancel") { R.know = null; return hangShow(); } if (v === "hnext") { R.wi++; return hangNew(); } }
  if (R.g === "schat") { if (v.startsWith("n:")) return schatKey(v.slice(2)); if (v === "sok") return schatOk(); if (v === "snext") return schatInput(other(R.first)); if (v === "snext2") { R.i++; R.est = {}; return schatInput(R.mode === "samen" ? "a" : R.first); } }
  if (R.g === "ken") { if (v.startsWith("kp:")) { R.kpick = +v.slice(3); return kenPass(); } if (v === "kgo") return kenGuess(); if (v.startsWith("kg:")) { if (R.phase !== "kenguess" || R.kres) return; const g = +v.slice(3), ok = g === R.kpick; if (ok) { R.sc.a++; sWin(); } else tone([330], 0.08); R.kres = true; kenGuess({ ok, g }); return; } if (v === "knext") { R.i++; R.kres = false; return kenPick(); } }
  if (R.g === "teken") { if (v === "tword") return tekenWord(); if (v === "tdraw") return tekenDraw(); if (v.startsWith("tc:")) { R.color = v.slice(3); stage.querySelectorAll(".sw[data-d^='tc:']").forEach(b => b.classList.toggle("on", b.dataset.d === v)); return; } if (v === "tundo") { R.strokes.pop(); return R.redraw && R.redraw(); } if (v === "tclear") { R.strokes = []; return R.redraw && R.redraw(); } if (v === "tpeek") { const pb = $("peekbox"); pb.hidden = !pb.hidden; return; } if (v.startsWith("tres:")) return tekenRes(v === "tres:1"); if (v === "tnext") { R.turn = other(R.turn); return tekenTurn(); } }
}
stage.addEventListener("click", e => {
  const b = e.target.closest("[data-d],[data-bingo],[data-bwho],[data-bact],[data-task]"); if (!b || !R) return;
  e.stopPropagation();
  const d = b.dataset;
  if (d.task) { const [k, i] = d.task.split("|"); S.tasks[k] = S.tasks[k] || {}; if (S.tasks[k][i]) { if (S.tasks[k][i] === S.active) { delete S.tasks[k][i]; P().xp = Math.max(0, P().xp - 25); } } else { S.tasks[k][i] = S.active; P().xp += 25; sGood(); } save(); return showBingo(); }
  if (R.kind === "bingo") return bingoTap(d);
  if (d.d) duelAct(d.d);
}, true);

const VIEWS = { home: viewHome, play: viewPlay, learn: viewLearn, spiek: viewSpiek, reis: viewReis, me: viewMe, trips: viewTrips };
function render() {
  ln = 0;
  syncTrip();
  $("view").innerHTML = VIEWS[cur]();
  document.querySelectorAll("#tabbar button").forEach(b => b.classList.toggle("on", b.dataset.view === cur));
  const vs = $("verbSel"); if (vs) vs.onchange = () => { verb = vs.value; render(); };
  const av = $("avatar"); if (av) { av.textContent = (P().name || "?")[0].toUpperCase(); av.classList.toggle("on", cur === "me"); av.style.background = S.active === "a" ? "var(--coral)" : "var(--teal)"; }
  if ($("altchart")) drawAlt();
  if (document.querySelector(".ph[data-key]")) loadPhotos();
  const rt = $("route"); if (rt) { const c = rt.querySelector(".cur") || rt.querySelector(".goal"); if (c) rt.scrollLeft = c.offsetLeft - rt.clientWidth / 2 + c.clientWidth / 2; }
}

/* ---------- klikken ---------- */
let resetArmed = false;
document.addEventListener("click", e => {
  const t = e.target.closest("button,[data-say]"); if (!t) return;
  const d = t.dataset;
  if (d.say !== undefined) { speak(d.say, { slow: d.slow !== undefined }); if (d.reveal) t.classList.toggle("show"); return; }
  if (t.closest("#stage")) return;
  if (d.view) { cur = d.view; sub = null; if (cur === "me" || cur === "trips") pushView(); render(); scrollTo(0, 0); if (d.jumpme) { const el = $(d.jumpme); if (el) el.scrollIntoView({ block: "start" }); } return; }
  if (d.start === "mission") return startMission();
  if (d.game) return startGame(d.game);
  if (d.set) return startSet(d.set);
  if (d.story) return startSet("story", d.story);
  if (d.sub !== undefined) { sub = d.sub || null; if (sub) pushView(); render(); scrollTo(0, 0); return; }
  if (d.deck) { deckSel = d.deck; render(); return; }
  if (d.all) return playAll(LISTS[d.all] || []);
  if (d.stop) { qTok++; if (window.speechSynthesis) speechSynthesis.cancel(); return; }
  if (d.hidecol) { const on = !t.classList.contains("on"); t.classList.toggle("on", on); $(d.hidecol).querySelectorAll(`td[data-c="${d.c}"]`).forEach(td => td.classList.toggle("hid", on)); return; }
  if (d.hidenl) { const on = !t.classList.contains("on"); t.classList.toggle("on", on); $(d.hidenl).classList.toggle("hideNL", on); $(d.hidenl).querySelectorAll(".chip").forEach(c => c.classList.remove("show")); return; }
  if (d.hideirr) { const on = !t.classList.contains("on"); t.classList.toggle("on", on); $("irrT").querySelectorAll("td.frm").forEach(td => td.classList.toggle("hid", on)); return; }
  if (d.prof) { S.active = d.prof; save(); render(); return; }
  if (d.act2 === "hideforms") { hideForms = !hideForms; render(); return; }
  if (d.act2 === "name") { P().name = $("nm").value.trim() || P().name; save(); render(); return; }
  if (d.act2 === "dep") { if ($("dep").value) { S.depart = $("dep").value; save(); render(); } return; }
  if (d.act2 === "reset") {
    if (!resetArmed) { resetArmed = true; t.textContent = "Zeker weten? Klik nogmaals om te wissen"; setTimeout(() => { resetArmed = false; if (cur === "me") render(); }, 4000); return; }
    resetArmed = false; S.profiles[S.active] = newProfile(P().name); save(); render(); return;
  }
});
document.addEventListener("click", e => {
  const td = e.target.closest("td.hid"); if (td) td.classList.remove("hid");
  const row = e.target.closest(".conjrow.hid"); if (row && !e.target.closest("button")) row.classList.remove("hid");
});
document.addEventListener("change", e => {
  if (e.target.id === "vs") { voice = voices.find(v => v.voiceURI === e.target.value) || voice; S.voiceURI = voice && voice.voiceURI; save(); }
  if (e.target.id === "snd") { S.sound = e.target.checked; save(); }
  if (e.target.id === "spk") { S.speakOn = e.target.checked; save(); }
});
document.addEventListener("input", e => {
  const id = e.target.id;
  if (e.target.dataset && e.target.dataset.jf) { const [k, f] = e.target.dataset.jf.split("|"); jEntry(k)[f] = e.target.value.slice(0, 5000); clearTimeout(jTimer); jTimer = setTimeout(save, 400); return; }
  if (id === "cs") { const n = num(e.target.value); $("ce").value = n === null ? "" : money(n / S.pen); calcSay(n); }
  if (id === "ce") { const n = num(e.target.value); const sol = n === null ? null : Math.round(n * S.pen * 10) / 10; $("cs").value = sol === null ? "" : money(sol); calcSay(sol); }
  if (id === "crate") { const n = num(e.target.value); if (n && n > 0.5 && n < 20) { S.pen = n; save(); const sv = num($("cs").value); if (sv !== null) { $("ce").value = money(sv / S.pen); calcSay(sv); } } }
  if (e.target.id === "rt") { S.rate = +e.target.value; $("rtv").textContent = S.rate.toFixed(2).replace(".", ","); save(); }
});


/* =====================================================================
   MYSTERIEKAMER: zwarte verhalen, Moordoku, Verhoor, Luistermoorden en grote zaken
   De verhalen staan in js/data-mysterie.js en worden pas geladen als je de Mysteriekamer opent.
   ===================================================================== */
const MYGAMES = [
  { id: "zk", t: "Grote zaken", d: "Vier moordzaken van ± 2 uur, in tien hoofdstukken", ic: "📜" },
  { id: "rt", t: "Raadseltocht door Peru", d: "Per plek raadsels ter plekke en in het Spaans, met een doorlopend mysterie", ic: "🗺️" },
  { id: "lm", t: "Luistermoorden", d: "100 korte, 30 zware en 40 Spaanse zaken", ic: "🎧" },
  { id: "ck", t: "Codekraker", d: "Twee escape rooms: kraak de sloten", ic: "🔐" },
  { id: "zv", t: "Zwarte verhalen", d: "198 duistere raadsels: stel ja/nee-vragen", ic: "🕯️" },
  { id: "md", t: "Moordoku", d: "50 logische moordpuzzels, van 4×4 tot 6×6", ic: "🔎" },
  { id: "vh", t: "Verhoor", d: "30 zaken: één verdachte, één rechercheur", ic: "🗣️" }
];
const MYAUTO = [
  { id: "av", t: "Kies je eigen avontuur", d: "Jullie kiezen waar je gaat zoeken", ic: "🧭" },
  { id: "wb", t: "Wat ben ik?", d: "In 5 hints, steeds makkelijker", ic: "❓" },
  { id: "hk", t: "Hersenkrakers", d: "Logica en strikvragen uit je hoofd", ic: "🧠" }
];
const MYINFO = {
  zv: { t: "Zwarte verhalen", c: "#2b1540", steps: ["Eén van jullie leest het korte, duistere verhaal voor", "De ander stelt vragen die je met ja of nee kunt beantwoorden", "Raad samen wat er écht gebeurd is. Vast? Vraag een hint"] },
  md: { t: "Moordoku", c: "#2b1540", steps: ["Zet iedereen op het bord: precies één persoon per rij en per kolom", "Gebruik de aanwijzingen. Op een geblokkeerd vak kan niemand staan", "De moordenaar is de énige verdachte in dezelfde kamer als het slachtoffer"] },
  vh: { t: "Verhoor", c: "#2b1540", steps: ["Lees de zaak voor. Kies wie de verdachte speelt", "De verdachte ziet stiekem of hij schuldig is, en zijn alibi", "De rechercheur verhoort en beslist: schuldig of onschuldig?"] },
  lm: { t: "Luistermoorden", c: "#2b1540", steps: ["Eén leest voor, of laat de telefoon voorlezen", "Luister goed: in elk verhaal zit één ding dat niet klopt", "Raad samen wie het gedaan heeft. Hints kosten een ster"] },
  rt: { t: "Raadseltocht", c: "#2b1540", steps: ["Per plek op jullie reis drie opdrachten: één ter plekke, één raadsel in het Spaans en één weetraadsel", "Elke opgeloste plek geeft een stukje van het verhaal", "Na zes plekken lossen jullie het mysterie van de verdwenen quipu op"] },
  ck: { t: "Codekraker", c: "#2b1540", steps: ["Lees het verhaal en bekijk de puzzel", "Typ de code of het woord dat het slot opent", "Vast? Een hint helpt, maar kost sterren"] },
  av: { t: "Kies je eigen avontuur", c: "#2b1540", steps: ["De voorlezer leest, de bestuurder kiest hardop waar jullie gaan zoeken", "Jullie hebben maar een paar bezoeken: kies slim", "Beschuldig de dader. Elke keuze geeft een ander einde"] },
  wb: { t: "Wat ben ik?", c: "#2b1540", steps: ["De voorlezer leest de eerste, moeilijkste hint voor", "Geraden? Dan krijg je veel punten. Zo niet: volgende hint", "Na vijf hints is het bijna niet meer mis te raden"] },
  hk: { t: "Hersenkrakers", c: "#2b1540", steps: ["De voorlezer leest een raadsel voor", "Denk hardop samen na, zonder pen en papier", "Toon het antwoord en de uitleg"] },
  zk: { t: "Grote zaken", c: "#2b1540", steps: ["Kies een zaak en lees de hoofdstukken voor, of laat ze voorlezen", "Onderzoek plekken, verzamel sporen in jullie notitieboek en beantwoord de tussenvragen", "Aan het eind beschuldigen jullie samen: wie, hoe en waarom?"] }
};
const MYCOL = ["#ffd6a5", "#caffbf", "#9bf6ff", "#d4c8ff", "#ffc6ff", "#fdffb6"];
const MDOBJ = { stoel: "🪑", bed: "🛏️", plant: "🪴", tapijt: "" };
const MY = () => {
  S.myst = S.myst || {}; const m = S.myst;
  m.md = m.md || {}; m.lm = m.lm || {}; m.zk = m.zk || {}; m.zv = m.zv || { ok: 0, n: 0 }; m.vh = m.vh || { n: 0, goed: 0, done: {} };
  return m;
};
function myProg(id) {
  const m = MY();
  if (id === "zv") return m.zv.ok ? `${m.zv.ok} opgelost` : "nog niet gespeeld";
  if (id === "md") { const k = Object.keys(m.md).length; return k ? `${k} van 50 opgelost` : "nog niet gespeeld"; }
  if (id === "vh") return m.vh.n ? `${m.vh.goed} van ${m.vh.n} goed beslist` : "nog niet gespeeld";
  if (id === "lm") { const k = Object.keys(m.lm).length + Object.keys(m.zw || {}).length + Object.keys(m.lmes || {}).length; return k ? `${k} van 170 gespeeld` : "nog niet gespeeld"; }
  if (id === "zk") { const z = Object.values(m.zk), d = z.filter(x => x.done).length, b = z.filter(x => !x.done && x.max > 0).length; return d ? `${d} van 4 opgelost` : b ? "zaak bezig" : "nog niet begonnen"; }
  if (id === "rt") { const p = (m.rt || {}).p || {}, k = Object.keys(p).filter(x => Object.keys(p[x]).length >= 3).length; return m.rt && m.rt.fin !== undefined ? "mysterie opgelost" : k ? `${k} plekken opgelost` : "begin in Lima"; }
  if (id === "ck") { const c = Object.values(m.ck || {}); return c.filter(x => x.done).length ? `${c.filter(x => x.done).length} van 2 ontsnapt` : c.some(x => x.s) ? "bezig" : "nog niet gespeeld"; }
  if (id === "av") { const k = Object.values(m.av || {}).filter(x => x === "goed").length; return k ? `${k} van 2 opgelost` : "nog niet gespeeld"; }
  if (id === "wb") return m.wb ? `record ${m.wb.best}` : "nog niet gespeeld";
  if (id === "hk") return m.hk ? `${m.hk.ok} opgelost` : "nog niet gespeeld";
  return "";
}
const myTile = (g, wide) => `<button class="mytile ${wide ? "wide" : ""}" data-myst="${g.id}"><span class="myti" aria-hidden="true">${g.ic}</span><span class="mytt"><b>${g.t}</b><small>${g.d}</small></span><span class="mypr">${myProg(g.id)}</span></button>`;
function mystBlock() {
  return `<section class="mykamer" id="sp-myst" aria-labelledby="myh"><div class="myhead"><span class="myicon" aria-hidden="true">🕵️</span><div><h2 id="myh">Mysteriekamer</h2><p>Duistere raadsels en moordzaken om samen op te lossen. Ideaal voor lange autoritten: één leest voor, samen raden jullie.</p></div></div>
  <div class="mytiles">${MYGAMES.map((g, i) => myTile(g, i === 0)).join("")}</div>
  <h3 class="mysub">🚗 Voor in de auto: één rijdt, één leest voor</h3>
  <button class="autoentry" data-rz="auto"><b>Automodus</b><span>Alles voorgelezen, donker scherm en tips tegen wagenziekte</span></button>
  <div class="mytiles">${MYAUTO.map((g, i) => myTile(g, i === 0)).join("")}</div>
  <button class="mysync" data-view="me" data-jumpme="pgcard">📱 Spelen jullie op twee telefoons? Zet je voortgang over</button></section>`;
}

/* ---------- laden ---------- */
let mystWait = null;
function needMyst(cb) {
  if (typeof MYST !== "undefined") return cb();
  if (!mystWait) {
    mystWait = [];
    const sc = document.createElement("script"); sc.src = "js/data-mysterie.js";
    sc.onload = () => { const w = mystWait; mystWait = null; w.forEach(f => f()); };
    sc.onerror = () => { mystWait = null; sc.remove(); toast("De Mysteriekamer kon niet laden. Probeer het opnieuw."); };
    document.head.appendChild(sc);
  }
  mystWait.push(cb);
}
function mystOpen(g) {
  /* de eerste tik moet de stem wekken (iPhone), dus geen await vóór openStage */
  const go = () => { R = { kind: "myst", g, v: "menu", stack: [] }; openStage(); myRender(); stage.scrollTop = 0; };
  if (typeof MYST !== "undefined") return go();
  toast("Mysteriekamer laden…"); needMyst(() => { const t = $("toast"); if (t && t.textContent === "Mysteriekamer laden…") t.hidden = true; go(); });
}
function myGo(v) { rdStop(); R.stack.push(R.v); R.v = v; myRender(); stage.scrollTop = 0; }
function myBack() {
  rdStop();
  if (R.stack.length) { R.v = R.stack.pop(); myRender(); stage.scrollTop = 0; return; }
  closeStage();
}
function myHead(title, sub, extra = "") {
  return `<div class="myhd"><button class="x" data-act="close" aria-label="Terug">${BACKI}</button><div class="myhdt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</div>${extra}</div>`;
}
function myIntro(id, body, foot) {
  const info = MYINFO[id], g = [...MYGAMES, ...MYAUTO].find(x => x.id === id);
  return `<div class="gamehead myghead"><button class="x" data-act="close" aria-label="Terug" style="color:inherit">${BACKI}</button><span class="mygi" aria-hidden="true">${g.ic}</span><h2>${info.t}</h2><span class="coopbadge">${pIcon("heart")} Samen spelen</span></div>
  <div class="qwrap"><ol class="steps">${info.steps.map(s => `<li>${s}</li>`).join("")}</ol>${body}${foot ? `<div style="margin-top:auto;padding-top:12px;display:grid;gap:10px">${foot}</div>` : ""}</div>`;
}
const myChips = (label, list, key, cur) => `<div class="optgroup"><b>${label}</b><div class="chipsel">${list.map(m => `<button class="${String(cur) === String(m[0]) ? "on" : ""}" aria-pressed="${String(cur) === String(m[0])}" data-my="opt:${key}:${m[0]}">${m[1]}</button>`).join("")}</div></div>`;
const myStars = n => `<span class="mystars" aria-label="${n} van 3 sterren">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}">★</i>`).join("")}</span>`;

/* ---------- Nederlandse voorleesstem ---------- */
function nlVoiceList() {
  if (!window.speechSynthesis) return [];
  const nlnl = v => /nl[-_]nl/i.test(v.lang) ? 1 : 0;
  return speechSynthesis.getVoices().filter(v => v.lang && /^nl/i.test(v.lang)).sort((a, b) => (vq(b) - vq(a)) || (nlnl(b) - nlnl(a)));
}
const nlVoice = () => { const l = nlVoiceList(); return l.find(v => v.voiceURI === S.nlVoice) || l[0] || null; };
function myVoiceRow() {
  if (!window.speechSynthesis) return `<p class="small muted">Voorlezen werkt niet in deze browser.</p>`;
  const l = nlVoiceList(), v = nlVoice();
  const tip = `<details class="mytip"><summary>Tip: een mooiere stem</summary><p class="small">De stem komt van je telefoon en werkt ook zonder internet. Op een iPhone klinkt een <b>Verbeterde</b> of <b>Premium</b> stem veel menselijker: Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen › Nederlands. Download bijvoorbeeld <b>Xander (Verbeterd)</b> of <b>Claire (Verbeterd)</b>. Op Android: Instellingen › Toegankelijkheid › Tekst-naar-spraak › Google › Nederlands › stem downloaden. Kies daarna hier de stem.</p></details>`;
  if (!l.length) return `<div class="optgroup"><b>Voorleesstem</b><p class="small muted" style="margin:0">Nog geen Nederlandse stem gevonden. Tik zo nodig nog eens op Voorlezen.</p>${tip}</div>`;
  return `<div class="optgroup"><label for="nlvs"><b>Voorleesstem</b></label><select id="nlvs" style="width:100%">${l.map(x => `<option value="${esc(x.voiceURI)}" ${v && x.voiceURI === v.voiceURI ? "selected" : ""}>${esc(x.name)}${vq(x) >= 2 ? " ★" : ""}</option>`).join("")}</select>${tip}</div>`;
}
const RD = { sents: [], i: 0, playing: false, tok: 0, done: null, key: null, nomark: false, lang: "nl" };
let wakeL = null;
async function rdWake(on) {
  try {
    if (on && !wakeL && navigator.wakeLock) { wakeL = await navigator.wakeLock.request("screen"); wakeL.addEventListener("release", () => { wakeL = null; }); }
    else if (!on && wakeL) { const w = wakeL; wakeL = null; await w.release(); }
  } catch (e) {}
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && RD.playing) rdWake(true); });
/* tekst in zinnen knippen, zonder te knippen bij Dr. of 14.05 uur */
function rdParts(text) {
  return String(text).split(/\n+/).map(p => {
    const prot = p.replace(/\b(Dr|Mr|Mevr|St|nr|ca|Inspektor)\./g, "$1\u2024").replace(/(\d)\.(\d)/g, "$1\u2024$2");
    return (prot.match(/[^.!?…]+(?:[.!?…]+['’”)]*|$)\s*/g) || []).map(s => s.replace(/\u2024/g, ".").trim()).filter(Boolean);
  }).filter(p => p.length);
}
const rdSay = s => s.replace(/(\d{1,2})\.(\d{2}) uur/g, "$1:$2 uur").replace(/(\d)\.(\d{3})/g, "$1$2").replace(/ƒ\s?/g, "").replace(/°C/g, " graden").replace(/±\s?/g, "ongeveer ").replace(/\bDr\./g, "dokter").replace(/[🕯️📜🎧🔎🗣️]/gu, "");
/* html met losse zinnen, zodat de zin die je hoort oplicht */
function rdHtml(text, start = 0) {
  let i = start;
  return rdParts(text).map(p => `<p>${p.map(s => `<span class="rds" data-si="${i++}">${esc(s)}</span>`).join(" ")}</p>`).join("");
}
function rdLoad(text, done, key = null, lang = "nl") { rdStop(); RD.sents = rdParts(text).flat(); RD.i = 0; RD.done = done || null; RD.key = key; RD.nomark = key === "once"; RD.lang = lang; }
/* zorgt dat de voorleesknop bij de tekst in beeld hoort */
function rdEnsure(key, text, lang = "nl") { if (RD.key !== key) rdLoad(text, null, key, lang); }
function rdBar(label = "Voorlezen") {
  return `<div class="rdbar" role="group" aria-label="Voorlezen"><button class="rdbtn" data-my="rd:back" aria-label="Zin terug">⏮</button><button class="rdplay" data-my="rd:toggle" id="rdplay">${RD.playing ? "⏸ Pauze" : `▶ ${label}`}</button><button class="rdbtn" data-my="rd:rate" aria-label="Voorleessnelheid" id="rdrate">${(S.nlRate || 1).toFixed(1).replace(".", ",")}×</button></div>`;
}
function rdUI() {
  const b = $("rdplay"); if (b) b.textContent = RD.playing ? "⏸ Pauze" : (RD.i > 0 && RD.i < RD.sents.length ? "▶ Verder" : "▶ Voorlezen");
  const r = $("rdrate"); if (r) r.textContent = (S.nlRate || 1).toFixed(1).replace(".", ",") + "×";
  stage.querySelectorAll(".rds.on").forEach(x => x.classList.remove("on"));
  if (RD.playing && !RD.nomark) { const s = stage.querySelector(`.rds[data-si="${RD.i}"]`); if (s) { s.classList.add("on"); const rc = s.getBoundingClientRect(); if (rc.top < 80 || rc.bottom > innerHeight - 40) s.scrollIntoView({ block: "center", behavior: "smooth" }); } }
}
function rdSpeak() {
  const tok = ++RD.tok;
  try { speechSynthesis.cancel(); } catch (e) {}
  if (RD.i >= RD.sents.length) { RD.playing = false; RD.i = 0; rdWake(false); rdUI(); if (RD.done) RD.done(); return; }
  const es = RD.lang === "es", u = new SpeechSynthesisUtterance(es ? RD.sents[RD.i] : rdSay(RD.sents[RD.i])), v = es ? voice : nlVoice();
  u.lang = v ? v.lang : es ? "es-MX" : "nl-NL"; if (v) u.voice = v; u.rate = es ? Math.min(1, S.rate) * (S.nlRate || 1) : S.nlRate || 1;
  const nx = () => { if (tok !== RD.tok || !RD.playing) return; RD.i++; setTimeout(() => { if (tok === RD.tok && RD.playing) rdSpeak(); }, 220); };
  u.onend = nx; u.onerror = nx;
  rdUI(); speechSynthesis.speak(u);
}
function rdPlay() {
  if (!window.speechSynthesis) { toast("Voorlezen werkt niet in deze browser."); return; }
  if (!RD.sents.length) return;
  qTok++; RD.playing = true; rdWake(true); rdSpeak();
}
function rdStop() { RD.playing = false; RD.tok++; try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} rdWake(false); }
function rdPause() { rdStop(); rdUI(); }
function rdAct(a) {
  if (a === "toggle") return RD.playing ? rdPause() : rdPlay();
  if (a === "back") { RD.i = Math.max(0, RD.i - (RD.playing ? 1 : 1)); if (RD.playing) rdSpeak(); else rdUI(); return; }
  if (a === "rate") { const opts = [0.8, 0.9, 1, 1.1, 1.2], c = S.nlRate || 1; S.nlRate = opts[(opts.indexOf(c) + 1) % opts.length] || 1; save(); if (RD.playing) rdSpeak(); else rdUI(); }
}
/* even iets voorlezen, zonder zinnen in beeld (oplossingen) */
function rdOnce(text, lang = "nl") { rdLoad(text, null, "once", lang); rdPlay(); }

/* ---------- weergave ---------- */
function myRender() {
  const g = R.g, v = R.v;
  let h = "";
  if (g === "zv") h = v === "menu" ? zvMenu() : zvCard();
  else if (g === "md") h = v === "menu" ? mdMenu() : mdPlay();
  else if (g === "vh") h = vhView();
  else if (g === "lm") h = v === "menu" ? lmMenu() : lmCase();
  else if (g === "zk") h = zkView();
  else if (g === "rt") h = rtView();
  else if (g === "ck") h = ckView();
  else if (g === "av") h = avView();
  else if (g === "wb") h = wbView();
  else if (g === "hk") h = hkView();
  stage.innerHTML = `<div class="myst">${h}</div>`;
  rdUI();
}
function myAct(a, b) {
  const [k, x, y, z] = a.split(":");
  if (k === "rd") return rdAct(x);
  if (k === "opt") { R[x] = isNaN(+y) || y === "" ? y : +y; return myRender(); }
  if (R.g === "zv") return zvAct(k, x, y);
  if (R.g === "md") return mdAct(k, x, y, z);
  if (R.g === "vh") return vhAct(k, x, y);
  if (R.g === "lm") return lmAct(k, x, y);
  if (R.g === "zk") return zkAct(k, x, y, z, b);
  if (R.g === "rt") return rtAct(k, x, y, z);
  if (R.g === "ck") return ckAct(k, x, y);
  if (R.g === "av") return avAct(k, x, y);
  if (R.g === "wb") return wbAct(k, x, y);
  if (R.g === "hk") return hkAct(k, x, y);
}

/* ---------- Zwarte verhalen ---------- */
function zvPool() { return MYST.zv.filter(z => (!R.reeks || R.reeks === "alles" || z[1] === R.reeks) && (!R.niv || z[2] === R.niv)); }
function zvMenu() {
  R.mode = R.mode || "lees"; R.reeks = R.reeks || "alles"; R.niv = R.niv || 0;
  const n = zvPool().length;
  return myIntro("zv", myChips("Hoe spelen jullie?", [["lees", "Voorlezer en rader"], ["samen", "Samen raden"]], "mode", R.mode)
    + myChips("Reeks", [["alles", "Alle reeksen"], ...Object.entries(MYST.reeks).map(([k, v]) => [k, `${esc(v)} <small>${MYST.zv.filter(z => z[1] === k).length}</small>`])], "reeks", R.reeks)
    + myChips("Moeilijkheid", [[0, "Alles"], [1, "Makkelijk"], [2, "Gemiddeld"], [3, "Pittig"]], "niv", R.niv)
    + `<p class="small muted">${n} verhalen in deze selectie. Jullie zien eerst de verhalen die nog niet langs zijn geweest. Al opgelost: <b>${MY().zv.ok}</b>.</p>`,
    `<button class="big purple" data-my="zv:start" ${n ? "" : "disabled"}>Start</button>`);
}
function zvAct(k, x, y) {
  if (k === "zv" && x === "start") { R.list = freshOrder(`zv:${R.reeks}:${R.niv}`, zvPool(), z => z[0]); R.i = 0; zvReset(); return myGo("card"); }
  if (k === "zv" && x === "hint") { R.h = Math.min(3, R.h + 1); tone([520], 0.06); return myRender(); }
  if (k === "zv" && x === "q") { R.q[y] = (R.q[y] || 0) + 1; tone([y === "ja" ? 700 : y === "nee" ? 300 : 500], 0.05); return myRender(); }
  if (k === "zv" && x === "sol") { R.sol = !R.sol; return myRender(); }
  if (k === "zv" && x === "say") { if (RD.playing && RD.key === "once") { rdStop(); return myRender(); } RD.done = null; rdOnce(R.list[R.i][3]); RD.done = () => myRender(); return myRender(); }
  if (k === "zv" && x === "saysol") return rdOnce(R.list[R.i][4]);
  if (k === "zv" && (x === "ok" || x === "no")) {
    const z = R.list[R.i], m = MY(); m.zv.n++; if (x === "ok") { m.zv.ok++; sGood(); if (!R.h) confetti(); } else tone([330, 260], 0.1);
    markSeen(`zv:${R.reeks}:${R.niv}`, z[0]); ["a", "b"].forEach(p => { S.profiles[p].xp += x === "ok" ? 10 : 3; }); save();
    R.res = x; R.sol = true; return myRender();
  }
  if (k === "zv" && x === "next") { R.i++; if (R.i >= R.list.length) { R.list = freshOrder(`zv:${R.reeks}:${R.niv}`, zvPool(), z => z[0]); R.i = 0; } zvReset(); rdStop(); myRender(); stage.scrollTop = 0; }
}
function zvSolBar(z) { rdEnsure("zvs:" + z[0], z[4]); return rdBar("Lees de oplossing voor"); }
function zvReset() { R.h = 0; R.q = {}; R.sol = false; R.res = null; }
function zvCard() {
  const z = R.list[R.i], lees = R.mode === "lees", nq = (R.q.ja || 0) + (R.q.nee || 0) + (R.q.nvt || 0);
  const hints = [z[5], z[6], z[7]].slice(0, R.h);
  return `${myHead("Zwarte verhalen", `${esc(MYST.reeks[z[1]])} · ${["", "makkelijk", "gemiddeld", "pittig"][z[2]]}`)}
  <div class="qwrap">
    <div class="mycard"><h2 class="display">${esc(z[0])}</h2><p class="mystory">${esc(z[3])}</p><button class="btn mysay" data-my="zv:say">${RD.playing && RD.key === "once" ? "⏹ Stop het voorlezen" : "🔊 Lees de zin voor"}</button></div>
    ${R.res ? "" : `<div class="myqbox"><b>${lees ? "Voorlezer: beantwoord elke vraag en tel mee" : "Stel elkaar ja/nee-vragen"}</b>
      <div class="myq3"><button data-my="zv:q:ja">Ja <small>${R.q.ja || 0}</small></button><button data-my="zv:q:nee">Nee <small>${R.q.nee || 0}</small></button><button data-my="zv:q:nvt">Doet er niet toe <small>${R.q.nvt || 0}</small></button></div>
      <p class="small muted" style="margin:6px 0 0">${nq} ${nq === 1 ? "vraag" : "vragen"} gesteld</p></div>`}
    ${hints.length ? `<div class="myhints">${hints.map((t, i) => `<p><b>Hint ${i + 1}</b> ${esc(t)}</p>`).join("")}</div>` : ""}
    ${!R.res && R.h < 3 ? `<button class="btn" data-my="zv:hint" style="margin-top:10px">💡 Geef een hint (${R.h}/3)</button>` : ""}
    ${lees && !R.res ? `<div class="mysecret"><b>Alleen voor de voorlezer</b><button class="btn" data-my="zv:sol" aria-expanded="${R.sol}">${R.sol ? "Verberg de oplossing" : "Toon de oplossing (niet meekijken!)"}</button>${R.sol ? `${zvSolBar(z)}<div class="mytext">${rdHtml(z[4])}</div>` : ""}</div>` : ""}
    ${R.res ? `<div class="mysolve ${R.res === "ok" ? "ok" : ""}"><b>${R.res === "ok" ? `Opgelost met ${nq} ${nq === 1 ? "vraag" : "vragen"}${R.h ? ` en ${R.h} ${R.h === 1 ? "hint" : "hints"}` : ", zonder hints"}!` : "Dit is wat er gebeurde:"}</b>${zvSolBar(z)}<div class="mytext">${rdHtml(z[4])}</div></div>` : ""}
    <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px">${R.res ? `<button class="big purple" data-my="zv:next">Volgend verhaal</button>` : `<div class="row" style="gap:10px"><button class="big green" style="flex:1.4" data-my="zv:ok">Geraden!</button><button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="zv:no">Opgeven</button></div>`}</div>
  </div>`;
}

/* ---------- Moordoku ---------- */
function mdMenu() {
  R.size = R.size || 4; const m = MY();
  const list = MYST.md.map((p, i) => ({ p, i })).filter(o => o.p.n === R.size);
  return myIntro("md", `<details class="mytip"><summary>Precies uitgelegd</summary><ul class="small">
    <li>Het bord is verdeeld in kamers. Elke kamer heeft een eigen kleur.</li>
    <li>In elke rij en in elke kolom staat precies één persoon (ook het slachtoffer).</li>
    <li>Op een geblokkeerd vak (bijvoorbeeld een kachel of piano) kan niemand staan.</li>
    <li><i>Zat op een stoel, lag op een bed, stond op een tapijt, stond bij een plant</i>: die persoon staat in het vak met dat voorwerp.</li>
    <li><i>Naast</i> betekent direct links, rechts, boven of onder. <i>Vlak bij elkaar</i> mag ook schuin.</li>
    <li><i>Ergens boven</i> betekent: in een hogere rij, in welke kolom dan ook. Hetzelfde voor <i>ergens links</i>.</li>
    <li>De moordenaar is de enige verdachte die in dezelfde kamer was als het slachtoffer.</li></ul></details>
    ${myChips("Formaat", [[4, "4×4 makkelijk"], [5, "5×5 gemiddeld"], [6, "6×6 pittig"]], "size", R.size)}
    <div class="mdlist">${list.map((o, j) => `<button data-my="md:open:${o.i}" class="${m.md[o.i] ? "done" : ""}"><b>${j + 1}</b><small>${esc(o.p.th)}</small>${m.md[o.i] ? myStars(m.md[o.i]) : ""}</button>`).join("")}</div>`, "");
}
function mdOpen(i) {
  const st = MY().mdcur && MY().mdcur.i === i ? MY().mdcur : null;
  R.pz = i; R.place = st ? st.place : {}; R.marks = st ? st.marks : {}; R.hints = st ? st.hints : 0; R.fails = st ? st.fails : 0; R.cl = st ? st.cl || {} : {};
  R.sel = MYST.md[i].p[0]; R.msg = ""; R.wrong = {}; R.phase = "place"; myGo("play");
}
function mdSave() { MY().mdcur = { i: R.pz, place: R.place, marks: R.marks, hints: R.hints, fails: R.fails, cl: R.cl }; save(); }
const mdAt = (r, c) => Object.keys(R.place).find(p => R.place[p][0] === r && R.place[p][1] === c);
function mdAct(k, x, y, z) {
  const pz = MYST.md[R.pz];
  if (k === "md" && x === "open") return mdOpen(+y);
  if (k === "md" && x === "sel") { R.sel = y; return myRender(); }
  if (k === "md" && x === "clue") { R.cl[y] = !R.cl[y]; mdSave(); return myRender(); }
  if (k === "md" && x === "cell") {
    if (R.phase !== "place") return;
    const r = +y, c = +z, who = mdAt(r, c), key = r + "," + c; R.msg = ""; R.wrong = {};
    if (R.sel === "x") { if (who) return; R.marks[key] = !R.marks[key]; mdSave(); return myRender(); }
    if (pz.b[r][c]) { R.msg = `Op een ${pz.bn} kan niemand staan.`; return myRender(); }
    if (who && who === R.sel) { delete R.place[who]; mdSave(); return myRender(); }
    if (!R.sel && who) { R.sel = who; return myRender(); }
    if (!R.sel) return;
    if (who) delete R.place[who];
    R.place[R.sel] = [r, c]; delete R.marks[key]; tone([600], 0.04);
    const next = pz.p.find(p => !R.place[p]); R.sel = next || R.sel; mdSave(); return myRender();
  }
  if (k === "md" && x === "clear") { R.place = {}; R.marks = {}; R.wrong = {}; R.msg = ""; R.sel = pz.p[0]; mdSave(); return myRender(); }
  if (k === "md" && x === "check") {
    const miss = pz.p.filter(p => !R.place[p]);
    if (miss.length) { R.msg = `Zet eerst iedereen op het bord. Nog ${miss.length} te gaan.`; return myRender(); }
    const bad = pz.p.filter(p => R.place[p][0] !== pz.s[p][0] || R.place[p][1] !== pz.s[p][1]);
    if (bad.length) { R.fails++; R.msg = `Nog niet goed: ${bad.length} van de ${pz.n} ${bad.length === 1 ? "staat" : "staan"} op een verkeerde plek.`; sBad(); mdSave(); return myRender(); }
    R.phase = "who"; R.msg = ""; sGood(); return myRender();
  }
  if (k === "md" && x === "showbad") { R.hints++; pz.p.forEach(p => { if (R.place[p] && (R.place[p][0] !== pz.s[p][0] || R.place[p][1] !== pz.s[p][1])) R.wrong[p] = 1; }); R.msg = "De omcirkelde personen staan verkeerd."; mdSave(); return myRender(); }
  if (k === "md" && x === "hint") {
    const wrongP = pz.p.find(p => R.place[p] && (R.place[p][0] !== pz.s[p][0] || R.place[p][1] !== pz.s[p][1]));
    const p = wrongP || pz.p.find(q => !R.place[q]); if (!p) { R.msg = "Alles staat al goed. Tik op Controleer."; return myRender(); }
    const [r, c] = pz.s[p], who = mdAt(r, c); if (who && who !== p) delete R.place[who];
    R.place[p] = [r, c]; delete R.marks[r + "," + c]; R.hints++; R.wrong = {}; R.msg = `Hint: ${p === "Slachtoffer" ? "het slachtoffer" : p} staat nu op de goede plek.`; mdSave(); return myRender();
  }
  if (k === "md" && x === "who") {
    if (y !== pz.m) { R.fails++; R.msg = "Nee, kijk nog eens: wie staat er in dezelfde kamer als het slachtoffer?"; sBad(); return myRender(); }
    const stars = R.hints === 0 && R.fails === 0 ? 3 : R.hints + R.fails <= 2 ? 2 : 1, m = MY();
    m.md[R.pz] = Math.max(m.md[R.pz] || 0, stars); delete m.mdcur; ["a", "b"].forEach(p => { S.profiles[p].xp += 10 + stars * 5; }); save();
    R.phase = "done"; R.stars = stars; sWin(); if (stars >= 2) confetti(); return myRender();
  }
  if (k === "md" && x === "next") { const list = MYST.md.map((p, i) => ({ p, i })).filter(o => o.p.n === pz.n), j = list.findIndex(o => o.i === R.pz), nx = list[j + 1] || MYST.md.map((p, i) => ({ p, i })).find(o => o.p.n === pz.n + 1); R.stack.pop(); R.v = "menu"; if (nx) { R.size = nx.p.n; return mdOpen(nx.i); } return myRender(); }
}
const mdTok = p => p === "Slachtoffer" ? "☠" : p[0];
const mdName = p => p === "Slachtoffer" ? "het slachtoffer" : p;
function mdPlay() {
  const pz = MYST.md[R.pz], n = pz.n, rc = [];
  /* dubbele rij/kolom laten oplichten */
  const rows = {}, cols = {}; Object.values(R.place).forEach(([r, c]) => { rows[r] = (rows[r] || 0) + 1; cols[c] = (cols[c] || 0) + 1; });
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const room = pz.r[r][c], bt = r === 0 || pz.r[r - 1][c] !== room, bb = r === n - 1 || pz.r[r + 1][c] !== room, bl = c === 0 || pz.r[r][c - 1] !== room, br = c === n - 1 || pz.r[r][c + 1] !== room;
    const who = mdAt(r, c), obj = pz.o[r][c], key = r + "," + c, clash = who && (rows[r] > 1 || cols[c] > 1);
    const lbl = `Rij ${r + 1}, kolom ${c + 1}, ${pz.rn[room]}${pz.b[r][c] ? ", " + pz.bn : ""}${obj ? ", " + obj : ""}${who ? ", hier staat " + mdName(who) : ""}${R.marks[key] ? ", weggestreept" : ""}`;
    rc.push(`<button class="mdc ${bt ? "bt" : ""} ${bb ? "bb" : ""} ${bl ? "bl" : ""} ${br ? "br" : ""} ${obj === "tapijt" ? "rug" : ""} ${pz.b[r][c] ? "blk" : ""}" style="background-color:${MYCOL[room]}" data-my="md:cell:${r}:${c}" aria-label="${esc(lbl)}">${pz.b[r][c] ? `<span class="mdb" aria-hidden="true">${pz.bi}</span>` : ""}${obj && MDOBJ[obj] ? `<span class="mdo" aria-hidden="true">${MDOBJ[obj]}</span>` : ""}${who ? `<span class="mdp ${who === "Slachtoffer" ? "vic" : ""} ${clash ? "clash" : ""} ${R.wrong[who] ? "wrong" : ""}" aria-hidden="true">${mdTok(who)}</span>` : R.marks[key] ? `<span class="mdx" aria-hidden="true">✕</span>` : ""}</button>`);
  }
  const done = R.phase === "done";
  return `${myHead("Moordoku", `${esc(pz.th)} · ${n}×${n}`)}
  <div class="qwrap mdwrap">
    <p class="mdintro">${esc(pz.in)}</p>
    <div class="mdgrid" style="--n:${n}">${rc.join("")}</div>
    <div class="mdleg">${pz.rn.map((nm, i) => `<span><i style="background:${MYCOL[i]}"></i>${esc(nm)}</span>`).join("")}<span><b aria-hidden="true">${pz.bi}</b>${esc(pz.bn)} (geblokkeerd)</span><span><i class="rugi"></i>tapijt</span></div>
    ${R.phase === "place" ? `<div class="mdpeople" role="group" aria-label="Kies wie je neerzet">${pz.p.map(p => `<button class="${R.sel === p ? "on" : ""} ${R.place[p] ? "placed" : ""}" aria-pressed="${R.sel === p}" data-my="md:sel:${p}"><span class="mdp ${p === "Slachtoffer" ? "vic" : ""}" aria-hidden="true">${mdTok(p)}</span>${p === "Slachtoffer" ? "Slachtoffer" : esc(p)}</button>`).join("")}<button class="${R.sel === "x" ? "on" : ""}" aria-pressed="${R.sel === "x"}" data-my="md:sel:x"><span class="mdx" aria-hidden="true">✕</span>Wegstrepen</button></div>
    <p class="small muted" style="margin:4px 0 0">Kies een persoon en tik op een vak. Nog een keer tikken haalt hem weg. Met <b>Wegstrepen</b> zet je een kruisje in vakken waar niemand kan staan.</p>` : ""}
    <div class="mdclues"><b>Aanwijzingen</b> <small class="muted">tik om af te strepen</small><ol>${pz.c.map((t, i) => `<li><button class="${R.cl[i] ? "struck" : ""}" data-my="md:clue:${i}">${esc(t)}</button></li>`).join("")}</ol></div>
    ${R.msg ? `<p class="mymsg" role="status">${esc(R.msg)}</p>` : ""}
    ${R.phase === "who" ? `<div class="mysolve ok"><b>Alles staat goed!</b><p>Wie is de moordenaar? Precies één verdachte stond in dezelfde kamer als het slachtoffer.</p><div class="chipsel">${pz.p.slice(1).map(p => `<button data-my="md:who:${p}">${esc(p)}</button>`).join("")}</div></div>` : ""}
    ${done ? `<div class="mysolve ok">${myStars(R.stars)}<b>Opgelost! Het was ${esc(pz.m)}.</b><p>${esc(pz.m)} was als enige in ${(r => (/^(depot|museumcafé|zwembad)$/.test(r) ? "het " : "de ") + esc(r))(pz.rn[pz.r[pz.s.Slachtoffer[0]][pz.s.Slachtoffer[1]]].toLowerCase())}, bij het slachtoffer.${R.hints ? ` Jullie gebruikten ${R.hints} ${R.hints === 1 ? "hint" : "hints"}.` : ""}</p></div>` : ""}
    <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px">${done ? `<button class="big purple" data-my="md:next">Volgende puzzel</button>` : R.phase === "place" ? `<button class="big purple" data-my="md:check">Controleer</button><div class="row" style="gap:8px"><button class="btn" style="flex:1" data-my="md:hint">💡 Hint</button>${R.fails ? `<button class="btn" style="flex:1" data-my="md:showbad">Toon fouten</button>` : ""}<button class="btn" style="flex:1" data-my="md:clear">Wis alles</button></div>` : ""}</div>
  </div>`;
}

/* ---------- Verhoor ---------- */
const VH_Q = ["Waar was je precies op het genoemde tijdstip?", "Wie kan dat bevestigen?", "Wat deed je vlak daarvoor, en vlak daarna?", "Heb je iets gehoord of gezien wat je vreemd vond?", "Waarom zou iemand jou verdenken?", "Vertel het nog eens, maar nu andersom: van het eind naar het begin.", "Wat had je aan? Wat had je bij je?", "Hoe kwam je daar, en hoe ging je weg?"];
function vhView() {
  const v = R.v, m = MY();
  if (v === "menu") {
    R.timer0 = R.timer0 === undefined ? 5 : R.timer0;
    return myIntro("vh", myChips("Bedenktijd voor de rechercheur", [[0, "Geen klok"], [3, "3 minuten"], [5, "5 minuten"], [8, "8 minuten"]], "timer0", R.timer0)
      + `<p class="small muted">Gespeeld: ${m.vh.n} · goed beslist: ${m.vh.goed}. Tip: wissel na elke zaak van rol.</p>
      <details class="mytip"><summary>Kies zelf een zaak (${MYST.vh.length})</summary><div class="mylist">${MYST.vh.map((c, i) => `<button data-my="vh:pick:${i}"><span>${esc(c.t)}</span>${m.vh.done[i] ? "<small>✓ gespeeld</small>" : ""}</button>`).join("")}</div></details>`,
      `<button class="big purple" data-my="vh:rand">Willekeurige nieuwe zaak</button>`);
  }
  const c = MYST.vh[R.ci], ps = PLAYERS(), sus = ps.find(p => p.k === R.sus), inv = sus ? ps.find(p => p.k !== R.sus) : null;
  if (v === "case") rdEnsure("vh" + R.ci, c.zaak);
  if (v === "case") return `${myHead("Verhoor", esc(c.t))}<div class="qwrap"><div class="mycard"><h2 class="display">${esc(c.t)}</h2>${rdHtml(c.zaak)}${rdBar()}</div>
    <p style="font-weight:800;margin:16px 0 8px">Wie speelt de verdachte?</p><div class="row" style="gap:10px">${ps.map(p => `<button class="big" style="flex:1;background:${p.c};color:${ink(p.c)}" data-my="vh:sus:${p.k}">${esc(p.name)}</button>`).join("")}</div></div>`;
  if (v === "pass") return `<div class="turnscreen" style="background:#2b1540;color:#fff"><button class="x" data-act="close" aria-label="Terug" style="color:inherit;position:absolute;top:14px;left:12px">${BACKI}</button><div style="font-size:3rem" aria-hidden="true">🤫</div><h1>Geef de telefoon aan ${esc(sus.name)}</h1><p style="font-weight:700">Alleen ${esc(sus.name)} mag kijken. ${esc(inv.name)} kijkt even weg.</p><button class="big" style="background:#ffc531;color:#2a1700;max-width:340px;margin:16px auto 0" data-my="vh:role">Ik ben ${esc(sus.name)}: toon mijn rol</button></div>`;
  if (v === "role") return `${myHead("Geheime rol", "alleen voor " + esc(sus.name))}<div class="qwrap"><div class="myrole ${R.guilty ? "g" : "i"}"><span>${R.guilty ? "Je bent SCHULDIG" : "Je bent ONSCHULDIG"}</span></div>
    <div class="mycard"><b>Je alibi (dit vertel je)</b><p>${esc(c.alibi)}</p><b>${R.guilty ? "De waarheid (verberg dit!)" : "Let op"}</b><p>${esc(R.guilty ? c.schuldig : c.onschuldig)}</p>
    <p class="small muted">${R.guilty ? "Blijf rustig, houd je verhaal kloppend en verzin er gerust details bij. Ontkennen mag, liegen ook." : "Vertel eerlijk wat je deed, ook het rare detail. Je mag zenuwachtig doen: dat maakt het moeilijker!"}</p></div>
    <div style="margin-top:auto;padding-top:14px"><button class="big purple" data-my="vh:inv">Verberg en geef terug aan ${esc(inv.name)}</button></div></div>`;
  if (v === "inv") {
    const sec = R.timer0 * 60, left = R.t0 ? Math.max(0, sec - Math.floor((Date.now() - R.t0) / 1000)) : sec;
    return `${myHead("Verhoor", "rechercheur " + esc(inv.name))}<div class="qwrap"><div class="mycard"><b>De zaak</b><p>${esc(c.zaak)}</p><b>Het dossier</b><ul>${c.dossier.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
    ${R.timer0 ? `<div class="vhclock"><span id="vhc">${Math.floor(left / 60)}:${pad(left % 60)}</span>${R.t0 ? "" : `<button class="btn" data-my="vh:clock">Start de klok</button>`}</div>` : ""}
    <details class="mytip" open><summary>Vragen die je kunt stellen</summary><ul class="small">${VH_Q.map(q => `<li>${esc(q)}</li>`).join("")}</ul></details>
    <p style="font-weight:800;margin:14px 0 8px">Jouw oordeel over ${esc(sus.name)}:</p><div class="row" style="gap:10px"><button class="big" style="flex:1;background:#b3261e;color:#fff" data-my="vh:verdict:1">Schuldig</button><button class="big green" style="flex:1" data-my="vh:verdict:0">Onschuldig</button></div></div>`;
  }
  if (v === "end") {
    const ok = R.verdict === R.guilty;
    return `${myHead("Verhoor", "de onthulling")}<div class="qwrap endbox"><div style="font-size:3.4rem" aria-hidden="true">${ok ? "🕵️" : "🎭"}</div><h2 class="display" style="font-size:2rem;margin:6px 0">${ok ? `Goed gezien, ${esc(inv.name)}!` : `${esc(sus.name)} heeft je om de tuin geleid!`}</h2>
    <p>${esc(sus.name)} was <b>${R.guilty ? "schuldig" : "onschuldig"}</b>.</p><div class="mycard" style="text-align:left"><p>${esc(R.guilty ? c.schuldig : c.onschuldig)}</p></div>
    <div style="margin-top:auto;display:grid;gap:10px;padding-top:14px"><button class="big purple" data-my="vh:rand">Nog een zaak (wissel van rol!)</button><button class="big green" data-act="close">Klaar</button></div></div>`;
  }
  return "";
}
function vhAct(k, x, y) {
  const m = MY();
  if (k !== "vh") return;
  if (x === "rand" || x === "pick") {
    if (x === "rand") { const order = freshOrder("vh", MYST.vh.map((c, i) => i), i => i); R.ci = order[0]; } else R.ci = +y;
    markSeen("vh", R.ci); R.sus = null; R.t0 = 0; clearInterval(R.timer); R.stack = ["menu"]; R.v = "case"; myRender(); stage.scrollTop = 0; return;
  }
  if (x === "sus") { R.sus = y; R.guilty = Math.random() < 0.5; return myGo("pass"); }
  if (x === "role") return myGo("role");
  if (x === "inv") { R.stack = ["menu"]; R.v = "inv"; myRender(); stage.scrollTop = 0; return; }
  if (x === "clock") {
    R.t0 = Date.now(); myRender();
    R.timer = setInterval(() => { const el = $("vhc"); if (!R || R.v !== "inv") return clearInterval(R && R.timer); const left = Math.max(0, R.timer0 * 60 - Math.floor((Date.now() - R.t0) / 1000)); if (el) el.textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`; if (left <= 0) { clearInterval(R.timer); tone([880, 660, 440], 0.14, "triangle"); if (el) el.textContent = "Tijd! Beslis maar."; } }, 500);
    return;
  }
  if (x === "verdict") {
    clearInterval(R.timer); R.verdict = y === "1"; const ok = R.verdict === R.guilty;
    m.vh.n++; if (ok) m.vh.goed++; m.vh.done[R.ci] = 1; ["a", "b"].forEach(p => { S.profiles[p].xp += 10; }); save();
    if (ok) { sWin(); confetti(); } else tone([400, 300, 200], 0.12);
    R.stack = ["menu"]; R.v = "end"; myRender(); stage.scrollTop = 0;
  }
}

/* ---------- Luistermoorden: kort, zwaar en in het Spaans ---------- */
const LMR = {
  kort: { n: "Kort", d: "100 zaken van ± 1 minuut" },
  zwaar: { n: "Zwaar", d: "30 zaken van ± 3 minuten, 4 à 5 verdachten" },
  es: { n: "Español", d: "40 korte zaken in eenvoudig Spaans" }
};
const lmList = () => R.reeks === "zwaar" ? MYST.zw : R.reeks === "es" ? MYST.lm.filter(c => c.es) : MYST.lm;
const lmRec = () => { const m = MY(); return R.reeks === "zwaar" ? (m.zw = m.zw || {}) : R.reeks === "es" ? (m.lmes = m.lmes || {}) : m.lm; };
const lmKey = () => "lm" + (R.reeks === "kort" ? "" : ":" + R.reeks);
function lmMenu() {
  R.mode = R.mode || "samen"; R.reeks = R.reeks || "kort";
  const L = lmList(), rec = lmRec(), n = L.filter(c => rec[c.t] !== undefined).length;
  return myIntro("lm", myChips("Welke reeks?", Object.entries(LMR).map(([k, v]) => [k, `${v.n} <small>${k === "zwaar" ? 30 : k === "es" ? 40 : 100}</small>`]), "reeks", R.reeks)
    + `<p class="small muted" style="margin-top:-6px">${LMR[R.reeks].d}.${R.reeks === "zwaar" ? " Combineer de aanwijzingen en neem echt de tijd: pas op voor valse sporen." : R.reeks === "es" ? " De telefoon leest in het Spaans voor; de Nederlandse tekst staat eronder." : ""}</p>`
    + myChips("Hoe spelen jullie?", [["samen", "De telefoon leest voor, samen raden"], ["lees", "Eén leest voor, de ander raadt"]], "mode", R.mode)
    + (R.reeks === "es" ? "" : myVoiceRow())
    + `<p class="small muted">${n} van de ${L.length} zaken gespeeld.</p>
    <details class="mytip"><summary>Kies zelf een zaak</summary><div class="mylist">${L.map((c, i) => `<button data-my="lm:open:${i}"><span>${i + 1}. ${esc(R.reeks === "es" ? c.es.t : c.t)}</span>${rec[c.t] !== undefined ? myStars(rec[c.t]) : ""}</button>`).join("")}</div></details>`,
    `<button class="big purple" data-my="lm:next">${n ? "Volgende nieuwe zaak" : "Start de eerste zaak"}</button>`);
}
const lmText = c => R.reeks === "es" ? c.es.tekst + "\n" + c.es.vraag : c.tekst + "\n" + c.vraag;
function lmOpen(i) {
  const L = lmList();
  R.ci = i; R.h = 0; R.pick = null; R.show = false; R.think = 0; clearInterval(R.timer); markSeen(lmKey(), L[i].t);
  rdStop(); R.stack = ["menu"]; R.v = "case"; myRender(); stage.scrollTop = 0;
  if (R.mode === "samen") rdPlay();
}
function lmAct(k, x, y) {
  if (k !== "lm") return;
  const L = lmList();
  if (x === "next") { const o = freshOrder(lmKey(), L.map((c, i) => i), i => L[i].t); return lmOpen(o[0]); }
  if (x === "open") return lmOpen(+y);
  if (x === "hint") { R.h = Math.min(L[R.ci].hints.length, R.h + 1); tone([520], 0.06); return myRender(); }
  if (x === "think") {
    R.think = Date.now(); clearInterval(R.timer); myRender();
    R.timer = setInterval(() => { const el = $("lmt"); if (!R || R.v !== "case" || !R.think) return clearInterval(R && R.timer); const left = Math.max(0, 180 - Math.floor((Date.now() - R.think) / 1000)); if (el) el.textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`; if (left <= 0) { clearInterval(R.timer); tone([880, 660, 440], 0.14, "triangle"); if (el) el.textContent = "Tijd! Wie was het?"; } }, 500);
    return;
  }
  if (x === "pick" || x === "show") {
    const c = L[R.ci], rec = lmRec(); R.pick = x === "pick" ? +y : null; R.show = true; rdStop(); clearInterval(R.timer);
    const ok = c.d === null ? null : R.pick === c.d, stars = ok === false ? 0 : Math.max(1, 3 - R.h);
    rec[c.t] = Math.max(rec[c.t] || 0, ok === null ? Math.max(1, 3 - R.h) : stars); ["a", "b"].forEach(p => { S.profiles[p].xp += ok ? (R.reeks === "zwaar" ? 20 : 10) + stars * 3 : 4; }); save();
    if (ok) { sWin(); if (stars === 3) confetti(); } else if (ok === false) sBad();
    R.stars = ok === null ? null : stars; R.ok = ok; myRender();
    const sol = stage.querySelector(".mysolve"); if (sol) sol.scrollIntoView({ block: "start", behavior: "smooth" });
    return;
  }
  if (x === "saysol") { const c = L[R.ci]; return R.reeks === "es" ? rdOnce(c.es.oplossing, "es") : rdOnce(c.oplossing); }
}
function lmCase() {
  const L = lmList(), c = L[R.ci], lees = R.mode === "lees", es = R.reeks === "es", zw = R.reeks === "zwaar";
  rdEnsure(lmKey() + R.ci, lmText(c), es ? "es" : "nl");
  const sol = es ? c.es.oplossing : c.oplossing;
  return `${myHead(zw ? "Zware luistermoord" : es ? "Luistermoord en español" : "Luistermoord", `zaak ${R.ci + 1} van ${L.length}`)}
  <div class="qwrap">
    <div class="mycard"><h2 class="display">${esc(es ? c.es.t : c.t)}</h2>
      ${rdBar(es ? "Leer en voz alta" : lees ? "Laat voorlezen" : "Voorlezen")}
      <div class="mytext ${lees ? "" : "big"}" ${es ? 'lang="es"' : ""}>${rdHtml(lmText(c))}</div>
      ${es ? `<details class="mytip"><summary>Toon de Nederlandse tekst</summary><p class="small">${esc(c.tekst)}</p><p class="small"><b>${esc(c.vraag)}</b></p></details>` : ""}
      ${lees && !es ? `<p class="small muted" style="margin:6px 0 0">Lees zelf voor, of laat de telefoon het doen.</p>` : ""}
    </div>
    <div class="mysus"><b>${es ? "Los sospechosos · de verdachten" : "De verdachten"}</b>${c.verdachten.map(v => `<span><b>${esc(v.n)}</b>${v.d ? ` <small>${esc(v.d)}</small>` : ""}</span>`).join("")}</div>
    ${R.h ? `<div class="myhints">${c.hints.slice(0, R.h).map((t, i) => `<p><b>Hint ${i + 1}</b> ${esc(t)}</p>`).join("")}</div>` : ""}
    ${R.show ? `<div class="mysolve ${R.ok ? "ok" : ""}">${R.stars !== null && R.stars !== undefined ? myStars(R.stars) : ""}<b>${R.ok === null ? "De oplossing" : R.ok ? "Goed geraden!" : `Helaas, het was niet ${esc(c.verdachten[R.pick].n)}.`}</b><p ${es ? 'lang="es"' : ""}>${esc(sol)}</p>${es ? `<p class="small muted">${esc(c.oplossing)}</p>` : ""}<button class="btn" data-my="lm:saysol">🔊 Lees de oplossing voor</button></div>` : `
      ${zw ? `<div class="lmthink">${R.think ? `<span id="lmt" aria-live="polite">3:00</span>` : `<button class="btn" data-my="lm:think">⏳ Start 3 minuten denktijd</button>`}</div>` : ""}
      ${R.h < c.hints.length ? `<button class="btn" data-my="lm:hint" style="margin-top:10px">💡 Hint (${R.h}/${c.hints.length})${zw ? " · kost een ster" : ""}</button>` : ""}
      <p style="font-weight:800;margin:14px 0 8px">${c.d === null ? "Overleg samen en kijk dan naar de oplossing." : "Wie was het? Kies samen."}</p>
      ${c.d === null ? `<button class="big purple" data-my="lm:show">Toon de oplossing</button>` : `<div class="lmpick">${c.verdachten.map((v, i) => `<button data-my="lm:pick:${i}">${esc(v.n)}</button>`).join("")}</div>`}`}
    <div style="margin-top:auto;padding-top:14px">${R.show ? `<button class="big purple" data-my="lm:next">Volgende zaak</button>` : ""}</div>
  </div>`;
}

/* ---------- gedeeld: antwoorden vergelijken ---------- */
const myNorm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
const seeded = (arr, seed) => { const a = arr.map((x, i) => [x, i]); let h = 0; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Raadseltocht door Peru ---------- */
function rtOrder() {
  const ids = Object.keys(MYST.rt.plekken), seen = [];
  try { tripDays().forEach(d => dayPlaces(d).forEach(p => { if (ids.includes(p.id) && !seen.includes(p.id)) seen.push(p.id); })); } catch (e) {}
  return [...seen, ...ids.filter(i => !seen.includes(i))];
}
const rtSt = () => { const m = MY(); m.rt = m.rt || { p: {} }; m.rt.p = m.rt.p || {}; return m.rt; };
const rtPlaceDone = id => { const s = rtSt().p[id] || {}; return MYST.rt.plekken[id].opdrachten.every((o, j) => s[j] !== undefined); };
const plName = id => (PLACES.find(p => p.id === id) || { n: id }).n;
function rtView() {
  const rt = MYST.rt, st = rtSt(), v = R.v;
  if (v === "menu") {
    rdEnsure("rti", rt.intro);
    const order = rtOrder(), done = order.filter(rtPlaceDone).length, today = (() => { try { return todayPlaces().map(p => p.id); } catch (e) { return []; } })();
    return myIntro("rt", `<div class="mycard"><h2 class="display">${esc(rt.titel)}</h2>${rdBar()}<div class="mytext">${rdHtml(rt.intro)}</div></div>
      <p class="small muted">${done} van de ${order.length} plekken opgelost. ${hasSchema() ? "De plekken staan in de volgorde van jullie reisschema." : "Zet jullie reisschema in de app, dan staan de plekken in jullie volgorde."}</p>
      <div class="rtlist">${order.map(id => `<button data-my="rt:open:${id}" class="${rtPlaceDone(id) ? "done" : ""} ${today.includes(id) ? "today" : ""}"><b>${esc(plName(id))}</b><small>${rtPlaceDone(id) ? "✓ opgelost" : today.includes(id) ? "vandaag!" : Object.keys(st.p[id] || {}).length ? "bezig" : "nog te doen"}</small></button>`).join("")}</div>
      ${done >= 6 ? `<button class="big dark" data-my="rt:fin" style="margin-top:14px">${st.fin !== undefined ? "Bekijk de ontknoping" : "Los het mysterie op"}</button>` : `<p class="small muted">Na zes opgeloste plekken kunnen jullie het mysterie oplossen.</p>`}`, "");
  }
  if (v === "place") {
    const id = R.pid, pl = rt.plekken[id], s = st.p[id] = st.p[id] || {}, done = rtPlaceDone(id);
    if (done) rdEnsure("rtv" + id, pl.verhaal);
    return `${myHead("Raadseltocht", esc(plName(id)))}<div class="qwrap">${pl.opdrachten.map((o, j) => {
      const opts = o.opties ? seeded(o.opties, id + j) : null, ans = s[j];
      return `<div class="mycard rtq"><span class="rttag">${o.type === "ter" ? "📍 Ter plekke" : o.type === "es" ? "🇵🇪 Adivinanza" : "💡 Raadsel"}</span><h3>${esc(o.t)}</h3><p ${o.type === "es" ? 'lang="es"' : ""}>${esc(o.v)}</p>
        ${o.type === "es" ? `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-my="rt:sayes:${j}">🔊 Escuchar</button></div><details class="mytip"><summary>Nederlandse vertaling</summary><p class="small">${esc(o.nl)}</p></details>` : ""}
        ${o.type === "ter" ? (ans !== undefined ? `<p class="rtok">✓ ${o.antwoord ? `Goed: ${esc(o.antwoord)}!` : "Gedaan!"}</p>` : `${o.tip ? `<details class="mytip"><summary>Tip</summary><p class="small">${esc(o.tip)}</p></details>` : ""}${o.antwoord ? `<div class="row ckrow"><input id="rtin${j}" inputmode="numeric" aria-label="Jullie antwoord" placeholder="Antwoord"><button class="btn" data-my="rt:ter:${j}">Controleer</button></div>` : `<button class="btn" data-my="rt:ter:${j}">✓ Gedaan</button>`}`)
          : ans === undefined ? `<div class="zkopts">${opts.map(([t, oi]) => `<button data-my="rt:ans:${j}:${oi}">${esc(t)}</button>`).join("")}</div>`
          : `<div class="zkopts">${opts.map(([t, oi]) => `<button disabled class="${oi === o.juist ? "ok" : oi === ans ? "no" : ""}">${oi === o.juist ? "✓ " : oi === ans ? "✗ " : ""}${esc(t)}</button>`).join("")}</div><p class="small">${esc(o.uitleg)}</p>`}
      </div>`; }).join("")}
      ${done ? `<div class="mycard rtstory"><b>📜 Een nieuw stukje van het verhaal</b>${rdBar()}<div class="mytext">${rdHtml(pl.verhaal)}</div></div>` : `<p class="small muted">Los alle drie de opdrachten op voor een nieuw stukje van het verhaal.</p>`}
      ${R.msg ? `<p class="mymsg" role="status">${esc(R.msg)}</p>` : ""}</div>`;
  }
  if (v === "fin") {
    const f = rt.finale, chosen = st.fin;
    const frag = rtOrder().filter(rtPlaceDone).map(id => `<li><b>${esc(plName(id))}</b> ${esc(rt.plekken[id].verhaal)}</li>`).join("");
    if (chosen !== undefined) rdEnsure("rtf", f.uitleg);
    return `${myHead("De verdwenen quipu", "de ontknoping")}<div class="qwrap"><details class="mytip"><summary>Alle stukjes van het verhaal</summary><ol class="small rtfrag">${frag}</ol></details>
      <p style="font-weight:800">${esc(f.vraag)}</p><div class="zkopts">${rt.verdachten.map((n, i) => chosen === undefined ? `<button data-my="rt:pick:${i}">${esc(n)}</button>` : `<button disabled class="${i === f.juist ? "ok" : i === chosen ? "no" : ""}">${i === f.juist ? "✓ " : i === chosen ? "✗ " : ""}${esc(n)}</button>`).join("")}</div>
      ${chosen !== undefined ? `<div class="mysolve ${chosen === f.juist ? "ok" : ""}"><b>${chosen === f.juist ? "Opgelost!" : "Niet helemaal…"}</b>${rdBar()}<div class="mytext">${rdHtml(f.uitleg)}</div></div>` : ""}</div>`;
  }
  return "";
}
function rtAct(k, x, y, z) {
  if (k !== "rt") return;
  const st = rtSt();
  if (x === "open") { R.pid = y; R.msg = ""; return myGo("place"); }
  if (x === "fin") return myGo("fin");
  const pl = R.pid ? MYST.rt.plekken[R.pid] : null, s = R.pid ? (st.p[R.pid] = st.p[R.pid] || {}) : null;
  if (x === "sayes") return rdOnce(pl.opdrachten[+y].v, "es");
  if (x === "ter") {
    const o = pl.opdrachten[+y];
    if (o.antwoord) { const v = ($("rtin" + y) || {}).value || ""; if (myNorm(v) !== myNorm(o.antwoord)) { R.msg = v.trim() ? "Nog niet goed. Tel nog eens!" : "Vul eerst een antwoord in."; sBad(); return myRender(); } }
    s[y] = 1; R.msg = ""; sGood(); save(); return rtAfter();
  }
  if (x === "ans") { if (s[y] !== undefined) return; s[y] = +z; save(); if (+z === pl.opdrachten[+y].juist) sGood(); else sBad(); return rtAfter(); }
  if (x === "pick") { st.fin = +y; save(); if (+y === MYST.rt.finale.juist) { sWin(); confetti(); ["a", "b"].forEach(p => { S.profiles[p].xp += 60; }); save(); } else sBad(); return myRender(); }
}
function rtAfter() {
  const done = rtPlaceDone(R.pid); myRender();
  if (done) { ["a", "b"].forEach(p => { S.profiles[p].xp += 15; }); save(); const el = stage.querySelector(".rtstory"); if (el) { confetti(); el.scrollIntoView({ block: "start", behavior: "smooth" }); } }
}

/* ---------- Codekraker ---------- */
const ckSt = i => { const m = MY(); m.ck = m.ck || {}; return m.ck[i] = m.ck[i] || { s: 0, h: {}, done: false, stars: 0 }; };
function ckView() {
  const v = R.v;
  if (v === "menu") return myIntro("ck", `<div class="zklist">${MYST.ck.map((k, i) => { const s = ckSt(i); return `<button class="zkcase" data-my="ck:open:${i}"><span class="zki" aria-hidden="true">${i ? "🚂" : "🗝️"}</span><span><b>${esc(k.t)}</b><small>${k.stappen.length} sloten</small><em>${s.done ? `Ontsnapt ${myStars(s.stars)}` : s.s ? `Slot ${s.s + 1} van ${k.stappen.length}` : "Nog niet begonnen"}</em></span></button>`; }).join("")}</div>`, "");
  const k = MYST.ck[R.ki], s = ckSt(R.ki);
  if (v === "intro") { rdEnsure("cki" + R.ki, k.intro); return `${myHead("Codekraker", esc(k.t))}<div class="qwrap"><div class="mycard"><h2 class="display">${esc(k.t)}</h2>${rdBar()}<div class="mytext">${rdHtml(k.intro)}</div></div><div style="margin-top:auto;padding-top:14px;display:grid;gap:10px"><button class="big purple" data-my="ck:go">${s.done ? "Bekijk de sloten" : s.s ? `Verder bij slot ${s.s + 1}` : "Begin"}</button>${s.s || s.done ? `<button class="btn" data-my="ck:reset">Opnieuw beginnen</button>` : ""}</div></div>`; }
  if (v === "step") {
    const i = R.si, st = k.stappen[i], hn = s.h[i] || 0, solved = i < s.s || s.done;
    rdEnsure("cks" + R.ki + ":" + i, st.tekst + "\n" + st.vraag);
    return `${myHead(esc(k.t), `Slot ${i + 1} van ${k.stappen.length}`)}<div class="qwrap"><div class="zkprog" aria-hidden="true">${k.stappen.map((_, j) => `<i class="${j < s.s || s.done ? "d" : j === i ? "c" : ""}"></i>`).join("")}</div>
      <div class="mycard"><h2 class="display">🔒 ${esc(st.t)}</h2>${rdBar()}<div class="mytext">${rdHtml(st.tekst)}</div><pre class="ckpuz">${esc(st.puzzel)}</pre><p style="font-weight:800">${esc(st.vraag)}</p>
      ${solved ? `<div class="mysolve ok"><b>🔓 Open! Code: ${esc(st.antwoord[0].toUpperCase())}</b><p>${esc(st.uitleg)}</p></div>` : `<div class="row ckrow"><input id="ckin" autocomplete="off" autocapitalize="characters" aria-label="Jullie code" placeholder="Code"><button class="btn" data-my="ck:try">Probeer</button></div>`}
      ${hn ? `<div class="myhints">${st.hints.slice(0, hn).map((t, j) => `<p><b>Hint ${j + 1}</b> ${esc(t)}</p>`).join("")}</div>` : ""}
      ${!solved && hn < st.hints.length ? `<button class="btn" data-my="ck:hint" style="margin-top:10px">💡 Hint (${hn}/${st.hints.length})</button>` : ""}
      ${R.msg ? `<p class="mymsg" role="status">${esc(R.msg)}</p>` : ""}</div>
      <div class="row" style="gap:10px;margin-top:auto;padding-top:14px">${i > 0 ? `<button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="ck:step:${i - 1}">← Vorige</button>` : ""}${solved ? (i < k.stappen.length - 1 ? `<button class="big purple" style="flex:2" data-my="ck:step:${i + 1}">Volgend slot →</button>` : `<button class="big green" style="flex:2" data-my="ck:end">Naar buiten!</button>`) : ""}</div></div>`;
  }
  if (v === "end") return `${myHead("Codekraker", esc(k.t))}<div class="qwrap endbox"><div style="font-size:3.4rem" aria-hidden="true">🔓</div>${myStars(s.stars)}<h2 class="display" style="font-size:2rem;margin:6px 0">Ontsnapt!</h2><p>Jullie gebruikten ${Object.values(s.h).reduce((a, b) => a + b, 0)} hints.</p><div class="mycard" style="text-align:left"><p>${esc(k.stappen[k.stappen.length - 1].uitleg)}</p></div><div style="margin-top:auto;display:grid;gap:10px;padding-top:14px"><button class="big purple" data-my="ck:menu">Naar alle kamers</button></div></div>`;
  return "";
}
function ckAct(k, x, y) {
  if (k !== "ck") return;
  if (x === "open") { R.ki = +y; R.msg = ""; return myGo("intro"); }
  const room = MYST.ck[R.ki], s = ckSt(R.ki);
  if (x === "go") { R.si = s.done ? 0 : s.s; R.msg = ""; return myGo("step"); }
  if (x === "reset") { MY().ck[R.ki] = { s: 0, h: {}, done: false, stars: 0 }; save(); return myRender(); }
  if (x === "step") { R.si = +y; R.msg = ""; rdStop(); myRender(); stage.scrollTop = 0; return; }
  if (x === "hint") { s.h[R.si] = Math.min(3, (s.h[R.si] || 0) + 1); save(); tone([520], 0.06); return myRender(); }
  if (x === "try") {
    const v = ($("ckin") || {}).value || "", st = room.stappen[R.si];
    if (!v.trim()) { R.msg = "Vul eerst een code in."; return myRender(); }
    if (st.antwoord.some(a => myNorm(a) === myNorm(v))) {
      R.msg = ""; s.s = Math.max(s.s, R.si + 1); sGood();
      if (s.s >= room.stappen.length) { const h = Object.values(s.h).reduce((a, b) => a + b, 0); s.done = true; s.stars = Math.max(s.stars, h === 0 ? 3 : h <= 4 ? 2 : 1); ["a", "b"].forEach(p => { S.profiles[p].xp += 40; }); }
      save(); myRender(); return;
    }
    R.msg = "Het slot blijft dicht. Probeer het nog eens."; sBad(); return myRender();
  }
  if (x === "end") { sWin(); confetti(); return myGo("end"); }
  if (x === "menu") { rdStop(); R.stack = []; R.v = "menu"; myRender(); stage.scrollTop = 0; }
}

/* ---------- Kies je eigen avontuur ---------- */
function avView() {
  const v = R.v, m = MY(); m.av = m.av || {};
  if (v === "menu") return myIntro("av", myChips("Wie leest voor?", [["samen", "De telefoon leest voor"], ["lees", "Eén van ons leest voor"]], "mode", R.mode = R.mode || "samen") + `<div class="zklist">${MYST.av.map((a, i) => `<button class="zkcase" data-my="av:open:${i}"><span class="zki" aria-hidden="true">${i ? "⛵" : "🏨"}</span><span><b>${esc(a.t)}</b><small>${esc(a.sub)} · ${a.bezoeken} bezoeken</small><em>${m.av[a.id] ? { goed: "Opgelost ★★★", half: "Half opgelost ★", fout: "De dader ontsnapte" }[m.av[a.id]] : "Nog niet gespeeld"}</em></span></button>`).join("")}</div>${myVoiceRow()}`, "");
  const a = MYST.av[R.ai];
  if (v === "intro") { rdEnsure("avi" + R.ai, a.intro); return `${myHead("Kies je eigen avontuur", esc(a.t))}<div class="qwrap"><div class="mycard"><h2 class="display">${esc(a.t)}</h2>${rdBar()}<div class="mytext big">${rdHtml(a.intro)}</div></div><div style="margin-top:auto;padding-top:14px"><button class="big purple" data-my="av:hub">Begin het onderzoek</button></div></div>`; }
  if (v === "hub") {
    const left = a.bezoeken - R.vis.length, hub = left > 0 ? `Jullie kunnen nog ${left} ${left === 1 ? "plek" : "plekken"} bezoeken. Waar gaan jullie heen?` : "De tijd is op. Jullie moeten nu iemand beschuldigen.";
    rdEnsure("avh" + R.ai + R.vis.length, hub);
    return `${myHead(esc(a.t), `${R.vis.length} van ${a.bezoeken} bezoeken`)}<div class="qwrap"><div class="mycard">${rdBar()}<div class="mytext big">${rdHtml(hub)}</div></div>
      ${left > 0 ? `<div class="zkopts">${a.plekken.map((p, i) => R.vis.includes(i) ? "" : `<button data-my="av:go:${i}">${String.fromCharCode(65 + a.plekken.filter((_, j) => !R.vis.includes(j) && j < i).length)}. ${esc(p.n)}</button>`).join("")}</div>` : ""}
      ${R.vis.length ? `<details class="mytip"><summary>Wat jullie al weten</summary>${R.vis.map(i => `<p class="small"><b>${esc(a.plekken[i].n)}:</b> ${esc(a.plekken[i].tekst)}</p>`).join("")}</details>` : ""}
      <div style="margin-top:auto;padding-top:14px"><button class="big dark" data-my="av:acc">${left > 0 ? "Wij weten het al: beschuldigen!" : "Beschuldigen"}</button></div></div>`;
  }
  if (v === "place") { const p = a.plekken[R.pi]; rdEnsure("avp" + R.ai + R.pi, p.tekst); return `${myHead(esc(a.t), esc(p.n))}<div class="qwrap"><div class="mycard"><h2 class="display">${esc(p.n)}</h2>${rdBar()}<div class="mytext big">${rdHtml(p.tekst)}</div></div><div style="margin-top:auto;padding-top:14px"><button class="big purple" data-my="av:hub">Verder</button></div></div>`; }
  if (v === "acc") { const q = "Wie beschuldigen jullie?"; return `${myHead(esc(a.t), "de beschuldiging")}<div class="qwrap"><p style="font-weight:800">${q}</p><div class="zkopts">${a.beschuldig.map((b, i) => `<button data-my="av:pick:${i}">${String.fromCharCode(65 + i)}. ${esc(b.k)}</button>`).join("")}</div></div>`; }
  if (v === "end") { const b = a.beschuldig[R.bi]; rdEnsure("ave" + R.ai + R.bi, b.tekst); return `${myHead(esc(a.t), "het einde")}<div class="qwrap endbox"><div style="font-size:3.4rem" aria-hidden="true">${{ goed: "🏆", half: "🤏", fout: "🏃" }[b.einde]}</div><h2 class="display" style="font-size:2rem;margin:6px 0">${{ goed: "Opgelost!", half: "Half opgelost", fout: "De dader ontsnapt!" }[b.einde]}</h2><div class="mycard" style="text-align:left">${rdBar()}<div class="mytext">${rdHtml(b.tekst)}</div></div><div style="margin-top:auto;display:grid;gap:10px;padding-top:14px"><button class="big purple" data-my="av:again">Speel opnieuw, met andere keuzes</button><button class="btn" data-my="av:menu">Naar alle avonturen</button></div></div>`; }
  return "";
}
function avAct(k, x, y) {
  if (k !== "av") return;
  const m = MY(); m.av = m.av || {};
  if (x === "open") { R.ai = +y; R.vis = []; return myGo("intro"); }
  if (x === "hub") { rdStop(); R.stack = ["menu"]; R.v = "hub"; myRender(); stage.scrollTop = 0; if (R.mode !== "lees") rdPlay(); return; }
  if (x === "go") { R.pi = +y; if (!R.vis.includes(R.pi)) R.vis.push(R.pi); rdStop(); R.stack = ["menu", "hub"]; R.v = "place"; myRender(); stage.scrollTop = 0; rdPlay(); return; }
  if (x === "acc") return myGo("acc");
  if (x === "pick") {
    const a = MYST.av[R.ai]; R.bi = +y; const e = a.beschuldig[R.bi].einde, rank = { goed: 3, half: 2, fout: 1 };
    if (!m.av[a.id] || rank[e] > rank[m.av[a.id]]) m.av[a.id] = e; ["a", "b"].forEach(p => { S.profiles[p].xp += e === "goed" ? 40 : e === "half" ? 20 : 5; }); save();
    if (e === "goed") { sWin(); confetti(); } else if (e === "fout") tone([400, 300, 200], 0.12);
    rdStop(); R.stack = ["menu"]; R.v = "end"; myRender(); stage.scrollTop = 0; rdPlay(); return;
  }
  if (x === "again") { R.vis = []; rdStop(); R.stack = ["menu"]; R.v = "intro"; myRender(); stage.scrollTop = 0; return; }
  if (x === "menu") { rdStop(); R.stack = []; R.v = "menu"; myRender(); }
}

/* ---------- Wat ben ik? in 5 hints ---------- */
const WB_CATS = [["alles", "Alles"], ["Peru", "Peru"], ["Natuur", "Natuur"], ["Eten", "Eten en drinken"], ["Nederland", "Nederland"], ["Wereld", "De wereld"], ["overig", "Dingen en spelletjes"]];
const wbPool = () => MYST.wb.filter(w => !R.cat || R.cat === "alles" || (R.cat === "overig" ? ["Ding", "Spel", "Taal"].includes(w[1]) : w[1] === R.cat));
function wbView() {
  if (R.v === "menu") { R.cat = R.cat || "alles"; R.len = R.len || 10; return myIntro("wb", myChips("Wie leest voor?", [["samen", "De telefoon leest voor"], ["lees", "Eén van ons leest voor"]], "mode", R.mode = R.mode || "samen") + myChips("Onderwerp", WB_CATS.map(c => [c[0], `${c[1]} <small>${c[0] === "alles" ? MYST.wb.length : MYST.wb.filter(w => c[0] === "overig" ? ["Ding", "Spel", "Taal"].includes(w[1]) : w[1] === c[0]).length}</small>`]), "cat", R.cat) + myChips("Aantal", [[5, "5"], [10, "10"], [20, "20"]], "len", R.len) + `<p class="small muted">Jullie record: <b>${(MY().wb || {}).best || 0}</b> punten.</p>`, `<button class="big purple" data-my="wb:start">Start</button>`); }
  if (R.v === "card") {
    const w = R.list[R.i], shown = w.slice(2, 2 + R.h), pts = 6 - R.h;
    return `${myHead("Wat ben ik?", `${R.i + 1} van ${R.list.length} · samen ${R.sc} punten`)}<div class="qwrap"><p class="small muted" style="margin:0 0 8px">Lees de hints één voor één voor. Hoe eerder geraden, hoe meer punten.</p>
      <ol class="wbhints">${shown.map((h, i) => `<li class="${i === shown.length - 1 && !R.rev ? "new" : ""}"><span>${esc(h)}</span><button class="linkbtn" data-my="wb:say:${i}" aria-label="Lees hint ${i + 1} voor">🔊</button></li>`).join("")}</ol>
      ${R.rev ? `<div class="mysolve ${R.got ? "ok" : ""}"><b>${R.got ? `Geraden! +${R.got} punten` : "Het antwoord"}</b><p class="wbans">${esc(w[0])}</p></div>` : `<details class="mytip"><summary>Antwoord (alleen voor de voorlezer)</summary><p><b>${esc(w[0])}</b></p></details>`}
      <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px">${R.rev ? `<button class="big purple" data-my="wb:next">${R.i + 1 >= R.list.length ? "Naar de uitslag" : "Volgende"}</button>` : `<button class="big green" data-my="wb:got">Geraden! (${pts} ${pts === 1 ? "punt" : "punten"})</button><div class="row" style="gap:10px">${R.h < 5 ? `<button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="wb:more">Volgende hint</button>` : ""}<button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="wb:give">Opgeven</button></div>`}</div></div>`;
  }
  if (R.v === "end") { const max = R.list.length * 5, st = R.sc >= max * .6 ? 3 : R.sc >= max * .35 ? 2 : R.sc > 0 ? 1 : 0; return `${myHead("Wat ben ik?", "de uitslag")}<div class="qwrap endbox">${myStars(st)}<h2 class="display" style="font-size:2.2rem;margin:6px 0">${R.sc} punten</h2><p>van de ${max} die er te halen waren.${R.newRec ? " Nieuw record!" : ""}</p><div style="margin-top:auto;display:grid;gap:10px;padding-top:14px"><button class="big purple" data-my="wb:start">Nog een ronde</button><button class="big green" data-act="close">Klaar</button></div></div>`; }
  return "";
}
function wbAct(k, x, y) {
  if (k !== "wb") return;
  if (x === "start") { R.list = freshOrder("wb:" + R.cat, wbPool(), w => w[0]).slice(0, R.len || 10); R.i = 0; R.sc = 0; wbReset(); R.stack = ["menu"]; R.v = "card"; myRender(); stage.scrollTop = 0; return wbSay(); }
  if (x === "say") return rdOnce(R.list[R.i][2 + +y]);
  if (x === "more") { R.h = Math.min(5, R.h + 1); myRender(); return wbSay(); }
  if (x === "got") { R.got = 6 - R.h; R.sc += R.got; R.rev = true; markSeen("wb:" + R.cat, R.list[R.i][0]); sGood(); return myRender(); }
  if (x === "give") { R.got = 0; R.rev = true; markSeen("wb:" + R.cat, R.list[R.i][0]); tone([330], 0.08); return myRender(); }
  if (x === "next") {
    R.i++; if (R.i >= R.list.length) { const m = MY(); m.wb = m.wb || { best: 0 }; R.newRec = R.sc > m.wb.best && m.wb.best > 0; m.wb.best = Math.max(m.wb.best, R.sc); ["a", "b"].forEach(p => { S.profiles[p].xp += 10 + R.sc; }); save(); sWin(); if (R.sc >= R.list.length * 3) confetti(); R.v = "end"; return myRender(); }
    wbReset(); myRender(); return wbSay();
  }
}
function wbReset() { R.h = 1; R.rev = false; R.got = 0; }
function wbSay() { if (R.mode !== "lees") rdOnce(`Hint ${R.h}. ${R.list[R.i][1 + R.h]}`); }

/* ---------- Hersenkrakers ---------- */
function hkView() {
  if (R.v === "menu") { R.cat = R.cat || "alles"; return myIntro("hk", myChips("Wie leest voor?", [["samen", "De telefoon leest voor"], ["lees", "Eén van ons leest voor"]], "mode", R.mode = R.mode || "samen") + myChips("Soort", [["alles", `Alles <small>${MYST.hk.length}</small>`], ["Logica", `Logica en strikvragen <small>${MYST.hk.filter(h => h[0] === "Logica").length}</small>`], ["Rekenen", `Rekenen <small>${MYST.hk.filter(h => h[0] === "Rekenen").length}</small>`]], "cat", R.cat) + `<p class="small muted">Opgelost tot nu toe: <b>${(MY().hk || {}).ok || 0}</b>.</p>`, `<button class="big purple" data-my="hk:start">Start</button>`); }
  const h = R.list[R.i];
  rdEnsure("hk" + h[1].slice(0, 20), h[1]);
  return `${myHead("Hersenkrakers", `${esc(h[0])} · ${R.n} gedaan, ${R.ok} goed`)}<div class="qwrap"><div class="mycard"><p class="mystory">${esc(h[1])}</p>${rdBar("Lees voor")}</div>
    ${R.rev ? `<div class="mysolve ok"><b>${esc(h[2])}</b><p>${esc(h[3])}</p><button class="btn" data-my="hk:say">🔊 Lees het antwoord voor</button></div>` : `<p class="small muted">Denk rustig na. Overleggen mag!</p>`}
    <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px">${R.rev ? `${R.scored ? "" : `<div class="row" style="gap:10px"><button class="big green" style="flex:1" data-my="hk:score:1">We hadden het goed!</button><button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="hk:score:0">Niet goed</button></div>`}<button class="big purple" data-my="hk:next">Volgende</button>` : `<button class="big purple" data-my="hk:rev">Toon het antwoord</button>`}</div></div>`;
}
function hkAct(k, x, y) {
  if (k !== "hk") return;
  if (x === "start") { R.list = freshOrder("hk:" + R.cat, MYST.hk.filter(h => R.cat === "alles" || h[0] === R.cat), h => h[1]); R.i = 0; R.n = 0; R.ok = 0; R.rev = false; R.scored = false; R.stack = ["menu"]; R.v = "card"; myRender(); stage.scrollTop = 0; if (R.mode !== "lees") rdPlay(); return; }
  if (x === "rev") { R.rev = true; rdStop(); myRender(); return rdOnce(`${R.list[R.i][2]}. ${R.list[R.i][3]}`); }
  if (x === "say") return rdOnce(`${R.list[R.i][2]}. ${R.list[R.i][3]}`);
  if (x === "score") { R.scored = true; R.n++; markSeen("hk:" + R.cat, R.list[R.i][1]); if (y === "1") { R.ok++; const m = MY(); m.hk = m.hk || { ok: 0 }; m.hk.ok++; ["a", "b"].forEach(p => { S.profiles[p].xp += 5; }); save(); sGood(); } return myRender(); }
  if (x === "next") { if (!R.scored) markSeen("hk:" + R.cat, R.list[R.i][1]); R.i = (R.i + 1) % R.list.length; R.rev = false; R.scored = false; rdStop(); myRender(); stage.scrollTop = 0; if (R.mode !== "lees") rdPlay(); }
}

/* ---------- Grote zaken ---------- */
const zkSt = id => { const m = MY(); return m.zk[id] = m.zk[id] || { ch: 0, max: -1, ans: {}, ok: {}, f: [], notes: "", done: null }; };
const zkCase = () => MYST.zaken.find(z => z.id === R.zid);
function zkView() {
  const v = R.v;
  if (v === "menu") {
    return myIntro("zk", `<div class="zklist">${MYST.zaken.map(z => { const s = zkSt(z.id); return `<button class="zkcase" data-my="zk:open:${z.id}"><span class="zki" aria-hidden="true">${z.icoon}</span><span><b>${esc(z.t)}</b><small>${esc(z.sub)} · ${z.duur}</small><em>${s.done ? `Opgelost ${myStars(s.done.stars)}` : s.max >= 0 ? `Bezig: hoofdstuk ${s.ch + 1} van ${z.hfd.length}` : "Nog niet begonnen"}</em></span></button>`; }).join("")}</div>${myVoiceRow()}
      <p class="small muted">Jullie voortgang en notities blijven bewaard. Jullie kunnen dus stoppen en later verder.</p>`, "");
  }
  const z = zkCase(), s = zkSt(z.id);
  const nb = `<button class="btn zknb" data-my="zk:nb" aria-label="Notitieboek">📓 Notities</button>`;
  if (v === "intro") rdEnsure("zki" + z.id, z.intro);
  if (v === "ch") rdEnsure("zkc" + z.id + s.ch, z.hfd[s.ch].tekst);
  if (v === "fin") rdEnsure("zkf" + z.id, z.finale.onthulling);
  if (v === "intro") return `${myHead(esc(z.t), esc(z.sub), nb)}<div class="qwrap"><div class="mycard"><div class="zkbig" aria-hidden="true">${z.icoon}</div><h2 class="display">${esc(z.t)}</h2>${rdBar()}<div class="mytext">${rdHtml(z.intro)}</div></div>
    <div class="mycard"><b>Wie is wie</b><ul class="zkppl">${z.personen.map(p => `<li><b>${esc(p.n)}</b><span>${esc(p.r)}</span></li>`).join("")}</ul></div>
    <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px">${s.max >= 0 && !s.done ? `<button class="big purple" data-my="zk:ch:${s.ch}">Verder met hoofdstuk ${s.ch + 1}</button><button class="btn" data-my="zk:reset">Opnieuw beginnen</button>` : s.done ? `<button class="big purple" data-my="zk:fin">Bekijk de ontknoping</button><button class="btn" data-my="zk:reset">Speel opnieuw</button>` : `<button class="big purple" data-my="zk:ch:0">Begin hoofdstuk 1</button>`}</div></div>`;
  if (v === "ch") {
    const i = s.ch, h = z.hfd[i], q = h.vraag, ans = s.ans[i], last = i === z.hfd.length - 1;
    return `${myHead(esc(z.t), `Hoofdstuk ${i + 1} van ${z.hfd.length}`, nb)}<div class="qwrap">
      <div class="zkprog" aria-hidden="true">${z.hfd.map((_, j) => `<i class="${j < i ? "d" : j === i ? "c" : ""}"></i>`).join("")}</div>
      <div class="mycard"><h2 class="display">${i + 1}. ${esc(h.t)}</h2>${rdBar()}<div class="mytext">${rdHtml(h.tekst)}</div></div>
      ${(h.onderzoek || []).length ? `<div class="zkonder"><b>🔍 Onderzoek</b><p class="small muted" style="margin:2px 0 8px">Kies samen wat jullie bekijken. Nieuwe sporen gaan vanzelf in jullie notitieboek.</p>${h.onderzoek.map((o, j) => { const key = i + ":" + j, open = s.f.includes(key); return `<div class="zko ${open ? "open" : ""}">${open ? `<b>${esc(o.k)}</b><p>${esc(o.tekst)}</p>${o.spoor ? `<p class="small zkspoor">📓 Genoteerd: ${esc(o.spoor)}</p>` : ""}<button class="linkbtn" data-my="zk:say:${i}:${j}">🔊 Lees voor</button>` : `<button class="btn" data-my="zk:look:${i}:${j}">${esc(o.k)}</button>`}</div>`; }).join("")}</div>` : ""}
      <div class="zkq"><b>${q.opties.length ? "Vraag" : "Bespreek"}</b><p>${esc(q.q)}</p>
        ${q.opties.length ? (ans === undefined ? `<div class="zkopts">${q.opties.map((o, j) => `<button data-my="zk:ans:${i}:${j}">${esc(o)}</button>`).join("")}</div>` : `<div class="zkopts">${q.opties.map((o, j) => `<button disabled class="${j === q.juist ? "ok" : j === ans ? "no" : ""}">${j === q.juist ? "✓ " : j === ans ? "✗ " : ""}${esc(o)}</button>`).join("")}</div><p class="small">${ans === q.juist ? "<b>Goed!</b> " : "<b>Niet helemaal.</b> "}${esc(q.uitleg)}</p>`)
        : (q.uitleg ? `<details class="mytip"><summary>Na het bespreken</summary><p class="small">${esc(q.uitleg)}</p></details>` : "")}
      </div>
      <div class="row" style="gap:10px;margin-top:auto;padding-top:14px">${i > 0 ? `<button class="big" style="flex:1;background:var(--soft);color:var(--ink)" data-my="zk:ch:${i - 1}">← Vorige</button>` : ""}<button class="big purple" style="flex:2" data-my="${last ? "zk:acc" : "zk:ch:" + (i + 1)}">${last ? "Naar de beschuldiging" : "Volgend hoofdstuk →"}</button></div>
    </div>`;
  }
  if (v === "nb") {
    const upto = Math.max(s.max, 0), clues = [];
    for (let i = 0; i <= upto && i < z.hfd.length; i++) {
      const extra = (z.hfd[i].onderzoek || []).map((o, j) => s.f.includes(i + ":" + j) && o.spoor ? o.spoor : null).filter(Boolean);
      clues.push(`<div class="nbch"><b>${i + 1}. ${esc(z.hfd[i].t)}</b><ul>${[...z.hfd[i].sporen, ...extra].map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`);
    }
    return `${myHead("Notitieboek", esc(z.t))}<div class="qwrap"><div class="mycard"><b>Wie is wie</b><ul class="zkppl">${z.personen.map(p => `<li><b>${esc(p.n)}</b><span>${esc(p.r)}</span></li>`).join("")}</ul></div>
      <div class="mycard"><label for="zknotes"><b>Onze eigen notities</b></label><textarea id="zknotes" rows="6" placeholder="Wie verdenken jullie? Wat klopt er niet?">${esc(s.notes || "")}</textarea></div>
      <div class="mycard nbclues"><b>Sporen tot nu toe</b>${clues.join("") || "<p class='muted'>Nog geen sporen.</p>"}</div></div>`;
  }
  if (v === "acc") {
    R.acc = R.acc || {};
    const part = (key, lbl) => `<div class="optgroup"><b>${lbl}</b><div class="zkopts">${z.finale[key].opties.map((o, j) => `<button class="${R.acc[key] === j ? "on" : ""}" aria-pressed="${R.acc[key] === j}" data-my="zk:pickf:${key}:${j}">${esc(o)}</button>`).join("")}</div></div>`;
    const ready = ["wie", "hoe", "waarom"].every(k => R.acc[k] !== undefined);
    return `${myHead("De beschuldiging", esc(z.t), nb)}<div class="qwrap"><p>Overleg goed. Jullie hebben maar één kans.</p>${part("wie", "Wie is de dader?")}${part("hoe", "Hoe is het gebeurd?")}${part("waarom", "Waarom?")}
      <div style="margin-top:auto;padding-top:14px"><button class="big dark" data-my="zk:accuse" ${ready ? "" : "disabled"}>Wij beschuldigen!</button></div></div>`;
  }
  if (v === "fin") {
    const d = s.done, f = z.finale, mark = k => d.acc[k] === f[k].juist;
    return `${myHead("De ontknoping", esc(z.t))}<div class="qwrap"><div class="endbox" style="padding:6px 0">${myStars(d.stars)}<h2 class="display" style="font-size:2rem;margin:4px 0">${["Helaas, de dader ontsnapt…", "Bijna!", "Knap speurwerk!", "Meesterspeurders!"][d.stars]}</h2>
      <p class="small">Tussenvragen in één keer goed: <b>${d.vr}</b> van ${d.vn}</p></div>
      <div class="mycard">${["wie", "hoe", "waarom"].map(k => `<p class="zkres ${mark(k) ? "ok" : "no"}"><b>${{ wie: "Wie", hoe: "Hoe", waarom: "Waarom" }[k]}: ${mark(k) ? "✓" : "✗"}</b> ${esc(f[k].opties[f[k].juist])}${mark(k) ? "" : `<br><small>Jullie kozen: ${esc(f[k].opties[d.acc[k]])}</small>`}</p>`).join("")}</div>
      <div class="mycard">${rdBar("Lees de ontknoping voor")}<div class="mytext">${rdHtml(f.onthulling)}</div></div>
      <div style="margin-top:auto;padding-top:14px;display:grid;gap:10px"><button class="big purple" data-my="zk:menu">Naar alle zaken</button></div></div>`;
  }
  return "";
}
function zkAct(k, x, y, w) {
  if (k !== "zk") return;
  const z = R.zid ? zkCase() : null, s = z ? zkSt(z.id) : null;
  if (x === "open") { R.zid = y; return myGo("intro"); }
  if (x === "ch") {
    const i = +y; s.ch = i; s.max = Math.max(s.max, i); save();
    if (R.v === "ch") { rdStop(); myRender(); stage.scrollTop = 0; return; }
    return myGo("ch");
  }
  if (x === "look") { const key = y + ":" + w; if (!s.f.includes(key)) s.f.push(key); save(); tone([660], 0.05); return myRender(); }
  if (x === "say") return rdOnce(z.hfd[+y].onderzoek[+w].tekst);
  if (x === "ans") { const i = +y, j = +w; if (s.ans[i] !== undefined) return; s.ans[i] = j; s.ok[i] = j === z.hfd[i].vraag.juist; save(); if (s.ok[i]) sGood(); else sBad(); return myRender(); }
  if (x === "nb") { return myGo("nb"); }
  if (x === "acc") { R.acc = {}; return myGo("acc"); }
  if (x === "pickf") { R.acc[y] = +w; return myRender(); }
  if (x === "accuse") {
    const f = z.finale, good = ["wie", "hoe", "waarom"].filter(q => R.acc[q] === f[q].juist).length;
    const vq2 = z.hfd.filter(h => h.vraag.opties.length).length, vr = z.hfd.filter((h, i) => h.vraag.opties.length && s.ok[i]).length;
    const stars = good === 3 ? (vr >= Math.ceil(vq2 * 0.7) ? 3 : 2) : good === 2 ? 1 : 0;
    s.done = { acc: Object.assign({}, R.acc), stars: Math.max(stars, s.done ? s.done.stars : 0), vr, vn: vq2 };
    ["a", "b"].forEach(p => { S.profiles[p].xp += 30 + stars * 20; }); save();
    if (stars >= 2) { sWin(); confetti(); } else tone([400, 300, 200], 0.12);
    rdStop(); R.stack = ["menu", "intro"]; R.v = "fin"; myRender(); stage.scrollTop = 0; return;
  }
  if (x === "fin") return myGo("fin");
  if (x === "reset") { const m = MY(); delete m.zk[z.id]; save(); return myRender(); }
  if (x === "menu") { rdStop(); R.stack = []; R.v = "menu"; myRender(); stage.scrollTop = 0; }
}

/* ---------- klikken en typen in de Mysteriekamer ---------- */
stage.addEventListener("click", e => {
  const b = e.target.closest("[data-my]"); if (!b || !R || R.kind !== "myst") return;
  e.stopPropagation(); myAct(b.dataset.my, b);
}, true);
document.addEventListener("click", e => {
  const t = e.target.closest("[data-myst]"); if (!t || t.closest("#stage")) return;
  mystOpen(t.dataset.myst);
});
document.addEventListener("input", e => {
  if (e.target.id === "zknotes" && R && R.kind === "myst" && R.zid) { zkSt(R.zid).notes = e.target.value.slice(0, 8000); clearTimeout(jTimer); jTimer = setTimeout(save, 400); }
});
document.addEventListener("change", e => {
  if (e.target.id === "nlvs") { S.nlVoice = e.target.value; save(); }
});
if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", () => { if (R && R.kind === "myst" && R.v === "menu" && !stage.hidden) myRender(); });

render();
}
