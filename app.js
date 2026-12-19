/* EasePath — Money & Support
   Pure JavaScript version: this file injects the styles and the page markup,
   then runs the app logic. Load it from any HTML page with:
   <script src="app.js" defer></script> */
(() => {
'use strict';

// ---------- 1. Page setup: title, meta, styles ----------
document.documentElement.lang = 'en';
document.title = 'EasePath — Money & Support';
if (!document.querySelector('meta[name="viewport"]')) {
  const m = document.createElement('meta');
  m.name = 'viewport';
  m.content = 'width=device-width,initial-scale=1';
  document.head.appendChild(m);
}

const CSS = `
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#142b35;background:#f4f8fb}*{box-sizing:border-box}body{margin:0}button,input,select{font:inherit}button{cursor:pointer;min-height:54px;border:0;border-radius:15px;padding:12px 20px;font-weight:750}button:focus-visible,input:focus-visible,select:focus-visible{outline:4px solid #fbbf24;outline-offset:3px}.primary{background:#075d72;color:white}.secondary{background:#e2f0f4;color:#104a5b}.danger{background:#fff1ef;color:#a32d27}.ghost{background:#fff;border:2px solid #d4e5eb;color:#143a47}.wrap{max-width:880px;margin:auto;padding:20px}header{background:#084f63;color:#fff}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px}header h1{font-size:1.4rem;margin:0}header p{margin:2px 0 0;color:#d5f2fa}.topactions{display:flex;gap:8px;flex-wrap:wrap}.topactions button{min-height:46px;padding:8px 12px;background:#ecf8fb;color:#06465b}.intro{padding:20px 0 6px}.intro h2{font-size:clamp(1.6rem,5vw,2.3rem);margin:0 0 6px}.intro p{color:#496370;line-height:1.5;margin:0}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;margin:20px 0}.tile{background:white;border-radius:22px;padding:24px;border:2px solid #dcecf1;box-shadow:0 5px 20px #0c49600a}.tile .emoji{font-size:2.1rem}.tile h3{font-size:1.35rem;margin:8px 0}.tile p{line-height:1.5;color:#4c626e;min-height:50px}.tile button{width:100%}.panel{background:white;border:2px solid #dfeaf0;border-radius:20px;padding:22px;margin:16px 0}.panel h3{margin-top:0;font-size:1.3rem}.stack{display:grid;gap:12px}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.row>*{flex:1}.field{display:grid;gap:7px;font-weight:700}input,select{min-height:54px;width:100%;border:2px solid #bdcfd6;border-radius:12px;padding:12px;background:white;color:#173b4b}.small{font-size:.95rem;color:#56717d}.statgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.stat{background:#edf8fa;border-radius:15px;padding:16px}.stat .number{font-size:1.65rem;font-weight:800;overflow-wrap:anywhere}.stat span{color:#536b77}.entry{display:flex;justify-content:space-between;gap:12px;padding:13px 0;border-bottom:1px solid #dce9ef;align-items:center}.entry:last-child{border-bottom:0}.entry .details{min-width:0}.entry .details strong{display:block;overflow-wrap:anywhere}.entry .details small{display:block;color:#516c78;margin-top:3px}.entry .amount{font-weight:850;white-space:nowrap}.income{color:#0d7050}.expense{color:#b13c32}.pill{border-radius:99px;background:#e7f3f6;padding:6px 10px;font-size:.85rem;color:#0d5062}.notice{background:#fff8e6;border-left:5px solid #d29a17;padding:13px;border-radius:10px}.back{margin:10px 0}.muted{color:#576f7b}.success{color:#17694e}.full{width:100%}footer{padding:24px;text-align:center;color:#56717d}.hidden{display:none!important}body.large{font-size:120%}body.high{background:#fff;color:#000}body.high .panel,body.high .tile{border-color:#000}body.high header{background:#000}body.high .primary{background:#000}body.high .small,body.high .muted,body.high .tile p{color:#222}body.high .stat{background:#eee}@media(max-width:560px){.wrap{padding:14px}.row>*{flex-basis:100%}header .wrap{align-items:flex-start;flex-direction:column}.panel{padding:17px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
`;
const style = document.createElement('style');
style.textContent = CSS;
document.head.appendChild(style);

// ---------- 2. Page markup ----------
document.body.innerHTML = `
<header><div class="wrap"><div><h1>🌱 EasePath</h1><p>Money made simple. Support made accessible.</p></div><div class="topactions"><button id="voice" aria-pressed="false">🔊 Voice: Off</button><button id="size" aria-pressed="false">A+ Large text</button><button id="contrast" aria-pressed="false">◐ Contrast</button></div></div></header>
<main class="wrap">
<div class="intro"><h2 id="pageTitle">What do you need today?</h2><p id="pageSub">Choose one big button. You can return here anytime.</p></div>
<button id="back" class="ghost back hidden">← Back to home</button>
<div id="home"><div class="tiles"><div class="tile"><div class="emoji">💰</div><h3>Manage my money</h3><p>Track income and spending, see what is left, and plan bills.</p><button class="primary" data-go="money">Open money tracker →</button></div><div class="tile"><div class="emoji">🤝</div><h3>Find help nearby</h3><p>Explore official support services and ways to locate local help.</p><button class="primary" data-go="help">Find assistance →</button></div></div><div class="panel"><h3>Designed for everyone</h3><p>✓ Large controls &nbsp; ✓ Clear labels &nbsp; ✓ Keyboard-friendly &nbsp; ✓ Optional spoken guidance</p><p class="small">Prototype only. Entries are kept on this device in this browser, not sent to a server.</p></div></div>
<section id="money" class="hidden" aria-label="Money tracking"><div class="statgrid"><div class="stat"><span>Income recorded</span><div class="number income" id="incomeTotal">₹0</div></div><div class="stat"><span>Expenses recorded</span><div class="number expense" id="expenseTotal">₹0</div></div><div class="stat"><span>Balance</span><div class="number" id="balance">₹0</div></div></div>
<div class="panel"><h3>Add money in or out</h3><form id="transactionForm" class="stack"><label class="field">Type<select id="txType"><option value="income">Money received (income)</option><option value="expense">Money spent (expense)</option></select></label><label class="field">Amount (₹)<input id="txAmount" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="Example: 500" required></label><label class="field">Description<input id="txNote" maxlength="90" placeholder="Example: daily wages or groceries" required></label><button class="primary full" type="submit">+ Save entry</button></form><p id="txFeedback" role="status" class="small"></p></div>
<div class="panel"><h3>Recent entries</h3><div id="transactionList" aria-live="polite"></div></div>
<div class="panel"><h3>Bill reminders</h3><p class="small">Shows bills due soon when you open the app. Device notifications are not used.</p><form id="billForm" class="stack"><label class="field">Bill name<input id="billName" placeholder="Example: electricity" required maxlength="80"></label><div class="row"><label class="field">Amount (₹)<input id="billAmount" type="number" min="0.01" step="0.01" required></label><label class="field">Due date<input id="billDate" type="date" required></label></div><button class="primary" type="submit">+ Add bill reminder</button></form><div id="billList" aria-live="polite"></div></div>
<div class="panel"><button id="clearData" class="danger">Delete all my saved money data</button></div></section>
<section id="help" class="hidden" aria-label="Assistance resources"><div class="panel"><h3>What kind of help do you need?</h3><label class="field">Choose a need<select id="helpType"><option value="all">All assistance</option><option value="food">Food and essential supplies</option><option value="financial">Financial support</option><option value="disability">Disability services</option><option value="work">Work and skills</option><option value="emergency">Urgent assistance</option></select></label><div class="row" style="margin-top:14px"><button class="secondary" id="useLocation">📍 Use my location</button><button class="ghost" id="chooseCity">Enter a city instead</button></div><div id="locationArea" class="hidden" style="margin-top:14px"><label class="field">City or area<input id="city" maxlength="80" placeholder="Example: Coimbatore"></label><button class="primary" id="citySearch" style="margin-top:12px">Find resources in this area</button></div><p id="locationMsg" class="small" role="status">Select a need, then look at the official resources below. Location is optional.</p></div><div id="resourceList" aria-live="polite"></div><div class="notice"><strong>Important:</strong> This demo provides links to official Indian public portals and local web searches; it does not verify eligibility, current availability, or the distance to a service. For an immediate emergency in India, dial <a href="tel:112">112</a>.</div></section>
</main>
<footer>EasePath • Accessible, mobile-friendly prototype • Works offline for money tracking once saved locally</footer>
`;

// ---------- 3. App logic ----------
const $ = id => document.getElementById(id);
const storeKey = 'easepath_v1';
const defaultData = { transactions: [], bills: [] };
let data;
try { data = { ...defaultData, ...JSON.parse(localStorage.getItem(storeKey) || '{}') }; }
catch { data = { ...defaultData }; }
if (!Array.isArray(data.transactions)) data.transactions = [];
if (!Array.isArray(data.bills)) data.bills = [];

const save = () => {
  try { localStorage.setItem(storeKey, JSON.stringify(data)); }
  catch { alert('Storage is unavailable in this browser. Your changes may not persist.'); }
};

let voice = false, city = '', coords = null;

const speak = t => {
  if (voice && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.rate = .9;
    speechSynthesis.speak(u);
  }
};

const titles = {
  home:  ['What do you need today?', 'Choose one big button. You can return here anytime.'],
  money: ['Manage my money', 'Record what comes in, what goes out, and upcoming bills.'],
  help:  ['Find assistance', 'Choose the support you need and explore options.']
};

function go(page) {
  for (const id of ['home', 'money', 'help']) $(id).classList.toggle('hidden', id !== page);
  $('back').classList.toggle('hidden', page === 'home');
  $('pageTitle').textContent = titles[page][0];
  $('pageSub').textContent = titles[page][1];
  if (page === 'money') renderMoney();
  if (page === 'help') renderResources();
  window.scrollTo({ top: 0, behavior: 'instant' });
  speak(titles[page].join('. '));
}

document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
$('back').addEventListener('click', () => go('home'));

$('voice').addEventListener('click', () => {
  voice = !voice;
  $('voice').textContent = voice ? '🔊 Voice: On' : '🔊 Voice: Off';
  $('voice').setAttribute('aria-pressed', voice);
  if (!voice && 'speechSynthesis' in window) speechSynthesis.cancel();
  if (voice) speak('Voice guidance on. Choose one big button to continue.');
});

for (const [btn, cls] of [['size', 'large'], ['contrast', 'high']]) {
  $(btn).addEventListener('click', () => {
    document.body.classList.toggle(cls);
    $(btn).setAttribute('aria-pressed', document.body.classList.contains(cls));
  });
}

const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);

const dateDisplay = s => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const el = (tag, cl, txt) => {
  const e = document.createElement(tag);
  if (cl) e.className = cl;
  if (txt !== undefined) e.textContent = txt;
  return e;
};

function renderMoney() {
  const inc = data.transactions.filter(x => x.type === 'income').reduce((a, x) => a + x.amount, 0);
  const exp = data.transactions.filter(x => x.type === 'expense').reduce((a, x) => a + x.amount, 0);
  $('incomeTotal').textContent = money(inc);
  $('expenseTotal').textContent = money(exp);
  $('balance').textContent = money(inc - exp);

  const list = $('transactionList');
  list.replaceChildren();
  if (!data.transactions.length) list.append(el('p', 'muted', 'No entries yet. Add your first amount above.'));

  data.transactions.slice().reverse().forEach(t => {
    const row = el('div', 'entry'), details = el('div', 'details');
    const strong = el('strong', '', t.note);
    const small = el('small', '', `${t.type === 'income' ? 'Income' : 'Expense'} • ${dateDisplay(t.date)}`);
    const amount = el('span', `amount ${t.type}`, `${t.type === 'income' ? '+' : '−'}${money(t.amount)}`);
    const del = el('button', 'ghost', 'Remove');
    del.setAttribute('aria-label', 'Remove entry ' + t.note);
    del.addEventListener('click', () => {
      data.transactions = data.transactions.filter(x => x.id !== t.id);
      save(); renderMoney();
    });
    details.append(strong, small);
    row.append(details, amount, del);
    list.append(row);
  });

  const bills = $('billList');
  bills.replaceChildren();
  if (!data.bills.length) bills.append(el('p', 'muted', 'No upcoming bills added.'));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  data.bills.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(b => {
    const due = new Date(b.date + 'T00:00:00');
    const days = Math.round((due - today) / 86400000);
    const row = el('div', 'entry'), details = el('div', 'details');
    const str = el('strong', '', b.name + ' • ' + money(b.amount));
    const status = days < 0 ? `Overdue by ${-days} day(s)`
      : days === 0 ? 'Due today'
      : days <= 7 ? `Due in ${days} day(s)`
      : `Due ${dateDisplay(b.date)}`;
    const small = el('small', days <= 7 ? 'expense' : 'muted', status);
    const btn = el('button', 'secondary', 'Mark paid');
    btn.setAttribute('aria-label', 'Mark ' + b.name + ' paid and remove reminder');
    btn.addEventListener('click', () => {
      data.bills = data.bills.filter(x => x.id !== b.id);
      save(); renderMoney();
    });
    details.append(str, small);
    row.append(details, btn);
    bills.append(row);
  });
}

const uniqueId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

$('transactionForm').addEventListener('submit', e => {
  e.preventDefault();
  const amount = Number($('txAmount').value), note = $('txNote').value.trim();
  if (!Number.isFinite(amount) || amount <= 0 || !note) return;
  const d = new Date();
  const date = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  data.transactions.push({ id: uniqueId(), type: $('txType').value, amount, note, date });
  save(); renderMoney();
  $('txFeedback').textContent = 'Entry saved successfully.';
  speak('Entry saved successfully');
  e.target.reset();
});

$('billForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('billName').value.trim(), amount = Number($('billAmount').value), date = $('billDate').value;
  if (!name || !Number.isFinite(amount) || amount <= 0 || !/^\d{4}-\d\d-\d\d$/.test(date)) return;
  data.bills.push({ id: uniqueId(), name, amount, date });
  save(); renderMoney();
  speak('Bill reminder added');
  e.target.reset();
});

$('clearData').addEventListener('click', () => {
  if (confirm('Delete ALL saved entries and bill reminders on this browser? This cannot be undone.')) {
    data = { transactions: [], bills: [] };
    save(); renderMoney();
  }
});

// ---------- 4. Help resources ----------
const resources = [
  { type: 'food', name: 'Public Distribution System / ration card', desc: 'Learn about food-grain support through your state food department.', url: 'https://nfsa.gov.in/', search: 'ration shop food support' },
  { type: 'financial', name: 'myScheme — Government benefits', desc: 'Explore central and state schemes and check their official eligibility details.', url: 'https://www.myscheme.gov.in/', search: 'government welfare office' },
  { type: 'disability', name: 'Department of Empowerment of Persons with Disabilities', desc: 'Information about disability programs and services.', url: 'https://depwd.gov.in/', search: 'district disability welfare office' },
  { type: 'disability', name: 'UDID — Disability ID services', desc: 'Disability certificate and UDID application information.', url: 'https://www.swavlambancard.gov.in/', search: 'UDID disability certificate center' },
  { type: 'work', name: 'National Career Service', desc: 'Government employment and career-support portal.', url: 'https://www.ncs.gov.in/', search: 'government employment exchange' },
  { type: 'financial', name: 'National Social Assistance Programme', desc: 'Information on selected social assistance programs.', url: 'https://nsap.nic.in/', search: 'social welfare assistance office' },
  { type: 'emergency', name: 'Emergency assistance — India', desc: 'Call 112 for police, fire, or emergency assistance in India.', url: 'https://112.gov.in/', search: 'nearest emergency assistance hospital' }
];
const typeNames = { food: 'Food', financial: 'Financial', disability: 'Disability', work: 'Work', emergency: 'Emergency' };
const linkStyle = 'padding:14px;border-radius:12px;font-weight:750;text-align:center;display:block;color:#104a5b';

function renderResources() {
  const wanted = $('helpType').value, root = $('resourceList');
  root.replaceChildren();
  for (const r of resources.filter(r => wanted === 'all' || r.type === wanted)) {
    const c = el('div', 'panel'), h = el('h3', '', r.name), p = el('p', 'muted', r.desc);
    const pill = el('span', 'pill', typeNames[r.type]);
    const actions = el('div', 'row');
    actions.style.marginTop = '16px';

    const official = el('a', 'secondary', 'Open official website ↗');
    official.href = r.url; official.target = '_blank'; official.rel = 'noopener noreferrer';
    official.style.cssText = linkStyle;

    const local = el('a', 'ghost', 'Search near me ↗');
    const query = r.search + (city ? ' in ' + city : '');
    local.href = coords
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.search)}&center=${encodeURIComponent(coords.lat + ',' + coords.lon)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    local.target = '_blank'; local.rel = 'noopener noreferrer';
    local.style.cssText = linkStyle;

    actions.append(official, local);
    c.append(pill, h, p, actions);
    root.append(c);
  }
}

$('helpType').addEventListener('change', () => { renderResources(); speak('Showing selected assistance options'); });

$('chooseCity').addEventListener('click', () => {
  $('locationArea').classList.remove('hidden');
  $('city').focus();
});

$('citySearch').addEventListener('click', () => {
  city = $('city').value.trim();
  coords = null;
  $('locationMsg').textContent = city
    ? `Showing local search links for ${city}. Results open in Google Maps; not verified inside this app.`
    : 'Please enter a city or use location.';
  renderResources();
});

$('useLocation').addEventListener('click', () => {
  if (!navigator.geolocation) {
    $('locationMsg').textContent = 'Location is not supported here. Enter a city instead.';
    return;
  }
  $('locationMsg').textContent = 'Requesting permission to use your location…';
  navigator.geolocation.getCurrentPosition(
    p => {
      coords = { lat: p.coords.latitude, lon: p.coords.longitude };
      city = '';
      $('locationMsg').textContent = 'Location received. Use “Search near me” to explore Google Maps. Location is not stored.';
      renderResources();
      speak('Location received. Nearby search links are available.');
    },
    () => {
      $('locationMsg').textContent = 'Location was unavailable or permission was denied. Enter a city instead.';
      $('locationArea').classList.remove('hidden');
    },
    { timeout: 10000, enableHighAccuracy: false }
  );
});

renderMoney();
})();
