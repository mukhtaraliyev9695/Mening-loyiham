// Ikkala sahifa uchun umumiy yordamchilar
const COLORS = ['#e21b3c', '#1368ce', '#c98a00', '#26890c'];
const SHAPES = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 22 12 12 22 2 12z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18"/></svg>'
];
const LETTERS = ['A', 'B', 'C', 'D'];

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const $ = id => document.getElementById(id);

let db = null, timeOff = 0;
function initFB() {
  const c = window.FIREBASE_CONFIG;
  if (!c || !c.databaseURL || !window.firebase) return false;
  try {
    firebase.initializeApp(c);
    db = firebase.database();
    db.ref('.info/serverTimeOffset').on('value', s => { timeOff = s.val() || 0; });
    return true;
  } catch (e) { console.error(e); return false; }
}
const now = () => Date.now() + timeOff;
const TS = () => firebase.database.ServerValue.TIMESTAMP;

// Kahoot uslubida: darhol javob 1000 ball, vaqt oxirida 500 ball
function points(elapsedMs, limitS) {
  const f = Math.min(Math.max(elapsedMs / (limitS * 1000), 0), 1);
  return Math.round(1000 * (1 - f / 2));
}
function rankList(players) {
  return Object.entries(players || {})
    .filter(([, p]) => p && p.name)
    .map(([id, p]) => ({ id, ...p }))
    .sort((a, b) => (b.score || 0) - (a.score || 0) || String(a.name).localeCompare(String(b.name)));
}
function showView(id) {
  document.querySelectorAll('.view').forEach(v => { v.hidden = v.id !== id; });
  window.scrollTo(0, 0);
}
