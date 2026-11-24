/* Sahel Sense – code commun aux pages (langues, Supabase, outils, file hors-ligne) */
const SB_URL = 'https://vjqhoqguwyfldfhkdlbb.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcWhvcWd1d3lmbGRmaGtkbGJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MjE0MDgsImV4cCI6MjExMTA5NzQwOH0.8TiCTJfyrsZUV3dIj5vRGkJweYVoOoythv63qRUvxBs'; // clé publique (anon) : sans danger, la sécurité est dans les règles RLS
const sb = window.supabase.createClient(SB_URL, SB_KEY);
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); kids.forEach(k => k != null && e.append(k)); return e; };

/* ---------- Langues (le bambara est partiel : à faire relire / compléter par un locuteur) ---------- */
const FR = {
  tag: 'Ensemble pour un Mali plus propre', navView: 'Signalements', navReport: 'Signaler', navInfo: 'Infos',
  search: 'Rechercher un signalement…', all: 'Tous', filters: 'Filtres', zones: 'Communes', mine: 'Les miens', nearMe: 'Près de moi',
  map: 'Carte', list: 'Liste', recent: 'Signalements récents', seeAll: 'Voir tout', empty: 'Aucun signalement ici pour le moment.',
  live: 'En direct', offline: 'Hors ligne', newOne: 'Nouveau : {c} – {z}',
  nouveau: 'Nouveau', en_cours: 'En cours', résolu: 'Résolu', urgentWord: 'Urgent',
  Eau: 'Eau', Forage: 'Forage', Routes: 'Route', 'Électricité': 'Électricité', 'Éclairage': 'Éclairage', 'Déchets': 'Déchets', Inondations: 'Inondation', Environnement: 'Environnement', Autre: 'Autre',
  status: 'Statut', sort: 'Trier par', sortRecent: 'Plus récents', sortVotes: 'Plus soutenus', sortNear: 'Plus proches', apply: 'Appliquer', reset: 'Réinitialiser',
  byCommune: 'Par commune et quartier', allCommunes: 'Toute la ville', quartiers: 'quartiers', reports: 'signalements', done: 'résolus', open: 'ouverts',
  zoneStats: '{n} signalements · {d} résolus', me2: '👍 Moi aussi', voted: 'Merci, vote pris en compte', already: 'Vous avez déjà voté',
  share: 'Partager sur WhatsApp', itinerary: 'Voir l’itinéraire', abuse: 'Signaler un abus', abuseWhy: 'Pourquoi ?', abuseFake: 'Faux signalement', abuseDup: 'Doublon', abuseBad: 'Contenu inapproprié', abuseOther: 'Autre', abuseSent: 'Merci, nous allons vérifier.',
  history: 'Suivi', created: 'Signalement reçu', locate: 'Ma position', located: 'Position trouvée',
  /* page Signaler */
  reportTitle: 'Signaler un problème', reportSub: 'En 1 minute, sans compte. Tout le monde le verra.',
  s1: '1. Quel problème ?', s2: '2. Une photo', s3: '3. Où est-ce ?', s4: '4. Quelques mots', s5: 'Danger',
  takePhoto: '📷 Prendre une photo', pickPhoto: '🖼️ Galerie', changePhoto: 'Changer', removePhoto: 'Retirer',
  photoTip: 'Évitez de photographier des visages ou des plaques.', gpsWait: 'Recherche de votre position…', gpsOk: 'Position trouvée (±{m} m)', gpsBad: 'Position impossible. Activez le GPS ou déplacez l’épingle sur la carte.',
  pinTip: 'Touchez la carte ou déplacez l’épingle pour corriger.', useMyPos: '📍 Ma position', outMali: 'Cette position est hors du Mali.',
  commune: 'Commune / ville', quartier: 'Quartier', zoneAuto: 'Proposé automatiquement, vous pouvez corriger.', descPh: 'Décrivez le problème…', mic: '🎤 Parler', micStop: '⏹ Stop',
  urgent: 'C’est dangereux ou très urgent', urgentSub: 'Câble tombé, trou profond, fuite importante…',
  send: 'Envoyer', sending: 'Envoi…', needCat: 'Choisissez un problème', needGps: 'Ajoutez la position', needDesc: 'Écrivez quelques mots (3 lettres minimum)',
  thanks: 'Merci !', thanksSub: 'Votre signalement est visible par tous.', queuedTitle: 'Enregistré', queuedSub: 'Pas de réseau : il sera envoyé tout seul dès que possible.',
  seeOnMap: 'Voir sur la carte', another: 'Faire un autre signalement', err: 'Erreur : ', limit: 'Trop de signalements aujourd’hui depuis ce téléphone. Réessayez demain.',
  similarTitle: 'Un problème semblable existe déjà', similarSub: 'Voter « moi aussi » aide à le faire traiter plus vite.', sameOne: 'C’est le même problème', differentOne: 'Non, c’est un autre problème',
  pending: '{n} signalement(s) en attente d’envoi', oops: 'Réseau indisponible',
  phrases_Eau: ['Pas d’eau depuis plusieurs jours', 'Eau sale ou trouble', 'Fuite sur la conduite'],
  phrases_Forage: ['Le forage est en panne', 'La pompe ne marche plus', 'Forage fermé'],
  phrases_Routes: ['Nid-de-poule dangereux', 'Route coupée', 'Caniveau cassé'],
  phrases_Électricité: ['Coupure de courant', 'Poteau ou câble dangereux', 'Transformateur en panne'],
  phrases_Éclairage: ['Lampadaire éteint', 'Rue sans lumière'],
  phrases_Déchets: ['Ordures non ramassées', 'Dépôt sauvage', 'Caniveau bouché'],
  phrases_Inondations: ['Rue inondée', 'Eau qui monte dans les maisons'],
  phrases_Environnement: ['Arbre tombé', 'Fumée ou pollution', 'Érosion'],
  phrases_Autre: [],
  /* Infos */
  infoTitle: 'À propos de Sahel Sense',
  info1: 'Sahel Sense est gratuit et ouvert à tous. Signalez un problème (eau, forage, route, électricité, déchets…) avec une photo et votre position. Tous les habitants voient les signalements de leur commune et de leur quartier.',
  info2: 'Aucun compte n’est demandé. Votre nom n’est pas publié. Évitez de photographier des visages.',
  info3: 'Pas de réseau ? Votre signalement est gardé sur le téléphone et envoyé plus tard.',
  info4: 'En cas d’urgence vitale, appelez les secours (police 17, pompiers 18, SAMU 15).',
  install: 'Ajoutez l’application à votre écran d’accueil depuis le menu du navigateur.'
};
const BM = { tag: 'I la dugu, i la kan', navReport: 'Ci', navView: 'Karti', Eau: 'Ji', Routes: 'Sira', 'Électricité': 'Kuran', 'Éclairage': 'Yeelen', 'Déchets': 'Nɔgɔ' };
let lang = localStorage.getItem('lang') || 'fr';
const t = (k, v) => { let s = (lang === 'bm' && BM[k]) || FR[k] || k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
function applyI18n(root = document){
  root.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  root.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  document.documentElement.lang = lang === 'bm' ? 'bm' : 'fr';
}
function setLang(l){ lang = l; localStorage.setItem('lang', l); document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l)); applyI18n(); if (window.onLang) window.onLang(); }

/* ---------- Données de base ---------- */
const CATS = [['Eau','💧','#1E88E5'],['Forage','🚰','#00897B'],['Routes','🛣️','#D32F2F'],['Électricité','⚡','#F2A900'],['Éclairage','💡','#EF6C00'],['Déchets','🗑️','#2E7D32'],['Inondations','🌊','#1565C0'],['Environnement','🌳','#43A047'],['Autre','❓','#607D8B']];
const CAT = Object.fromEntries(CATS.map(([k, e, c]) => [k, { e, c }]));
const ST_COLOR = { nouveau:'#CE1126', en_cours:'#E8890C', résolu:'#1E9E52' };
const COMMUNES = ['Commune I (Bamako)','Commune II (Bamako)','Commune III (Bamako)','Commune IV (Bamako)','Commune V (Bamako)','Commune VI (Bamako)','Kati','Kalaban Coro','Koulikoro','Kayes','Sikasso','Koutiala','Ségou','Mopti','Gao','Tombouctou','San','Bougouni','Kita','Dioïla','Nara','Kidal','Ménaka','Taoudéni','Douentza','Bandiagara','Djenné','Markala','Niono','Fana','Nioro du Sahel'];
const MALI_BOUNDS = { latMin: 10, latMax: 25.5, lngMin: -12.5, lngMax: 4.5 };
const inMali = (la, ln) => la >= MALI_BOUNDS.latMin && la <= MALI_BOUNDS.latMax && ln >= MALI_BOUNDS.lngMin && ln <= MALI_BOUNDS.lngMax;

const deviceId = (() => { let d = localStorage.getItem('device'); if (!d) { d = crypto.randomUUID(); localStorage.setItem('device', d); } return d; })();
const getMine = () => { try { return JSON.parse(localStorage.getItem('mine') || '[]'); } catch { return []; } };
const addMine = id => { const m = getMine(); if (!m.includes(id)) { m.push(id); localStorage.setItem('mine', JSON.stringify(m.slice(-200))); } };

function toast(msg){ const d = el('div', { className:'toast', textContent:msg }); document.body.append(d); setTimeout(() => d.remove(), 3800); }
function fmtAgo(iso){
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 60) return lang === 'bm' ? 'sisan' : 'à l’instant';
  if (s < 3600) return 'il y a ' + Math.floor(s / 60) + ' min';
  if (s < 86400) return 'il y a ' + Math.floor(s / 3600) + ' h';
  if (s < 86400 * 30) return 'il y a ' + Math.floor(s / 86400) + ' j';
  return new Date(iso).toLocaleDateString('fr', { day:'numeric', month:'short', year:'numeric' });
}
function km(a, b, c, d){ const R = 6371, r = x => x * Math.PI / 180, dl = r(c - a), dn = r(d - b); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
function zoneLabel(r){ return [r.quartier, r.commune].filter(Boolean).join(', ') || '—'; }
const PHOTO_PREFIX = SB_URL + '/storage/v1/object/public/photos/';
const safePhoto = u => (typeof u === 'string' && u.startsWith(PHOTO_PREFIX)) ? u : null;
function reportUrl(id){ return location.origin + location.pathname.replace(/[^/]*$/, '') + 'index.html#s=' + id; }
function shareWhatsApp(r){
  const txt = `${CAT[r.category]?.e || ''} ${t(r.category)} – ${zoneLabel(r)}\n${r.description.slice(0, 140)}\n${reportUrl(r.id)}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
}

/* ---------- Pin de carte ---------- */
function pinHtml(r){
  const c = CAT[r.category] || CAT.Autre;
  return `<div class="pin ${r.status === 'résolu' ? 'resolu' : ''}"><svg viewBox="0 0 38 46"><path d="M19 1C9 1 2 8 2 18c0 12 17 27 17 27s17-15 17-27C36 8 29 1 19 1z" fill="${c.c}" stroke="#fff" stroke-width="2"/><circle cx="19" cy="18" r="12" fill="#fff"/></svg><span>${c.e}</span><u style="background:${ST_COLOR[r.status] || '#999'}"></u></div>`;
}

/* ---------- En-tête + navigation ---------- */
const LOGO = `<svg class="logo" viewBox="0 0 60 72"><defs><clipPath id="pc"><path d="M30 3C15.5 3 5 13.5 5 27c0 18 25 42 25 42s25-24 25-42C55 13.5 44.500 3 30 3z"/></clipPath></defs><g clip-path="url(#pc)"><rect x="0" width="20" height="72" fill="#14B53A"/><rect x="20" width="20" height="72" fill="#FCD116"/><rect x="40" width="20" height="72" fill="#CE1126"/></g><circle cx="30" cy="27" r="15" fill="#fff"/><path d="M30 14c-6 8-9 12-9 17a9 9 0 0018 0c0-5-3-9-9-17z" fill="#12703A"/></svg>`;
function chrome(active){
  $('top').innerHTML = `<div class="row">${LOGO}<div class="brand"><b>Sahel <i>Sense</i></b><small data-i18n="tag"></small></div>
    <div class="lang"><button data-l="fr">FR</button><button data-l="bm">BM</button></div></div><div class="stripe"></div>`;
  $('top').querySelectorAll('.lang button').forEach(b => { b.onclick = () => setLang(b.dataset.l); b.classList.toggle('on', b.dataset.l === lang); });
  const ic = {
    view: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.500A2.500 2.500 0 1112 6.500a2.500 2.500 0 010 5z"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="#fff" width="30" height="30"><path d="M3 10v4h3l5 4V6L6 10H3zm13.500 2a4.500 4.500 0 00-2.500-4v8a4.500 4.500 0 002.500-4zM14 3.200v2.100a7 7 0 010 13.400v2.100a9 9 0 000-17.600z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>'
  };
  $('nav').className = 'nav';
  $('nav').innerHTML = `<a href="index.html" class="${active === 'view' ? 'on' : ''}">${ic.view}<b data-i18n="navView"></b></a>
    <a href="signaler.html" class="cta"><span>${ic.report}</span><em data-i18n="navReport"></em></a>
    <a href="#" id="infoBtn">${ic.info}<b data-i18n="navInfo"></b></a>`;
  $('infoBtn').onclick = e => { e.preventDefault(); openInfo(); };
  applyI18n();
}
function sheet(build){
  const bg = el('div', { className:'sheet-bg' }), s = el('div', { className:'sheet' });
  const close = () => bg.remove();
  const x = el('button', { className:'close', textContent:'✕', onclick:close });
  bg.onclick = e => { if (e.target === bg) close(); };
  s.append(x); build(s, close); bg.append(s); document.body.append(bg); return close;
}
function openInfo(){
  sheet(s => { s.append(el('h3', { textContent:t('infoTitle') }));
    ['info1','info2','info3','info4','install'].forEach(k => s.append(el('p', { textContent:t(k) }))); });
}

/* ---------- Photo : redimensionne et retire les données EXIF ---------- */
async function compress(file){
  const bmp = await createImageBitmap(file);
  let max = 1280, q = .75, blob;
  for (let i = 0; i < 4; i++) {
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = el('canvas', { width:Math.round(bmp.width * s), height:Math.round(bmp.height * s) });
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    blob = await new Promise(r => c.toBlob(r, 'image/jpeg', q));
    if (blob.size < 900000) break;
    max *= .8; q -= .1;
  }
  return blob;
}

/* ---------- Zones (communes / quartiers) ---------- */
async function loadZones(){ const { data } = await sb.rpc('zones_stats'); return data || []; }

/* ---------- Envoi + file d'attente hors-ligne ---------- */
class Fatal extends Error {}
const dbp = new Promise((res, rej) => { const r = indexedDB.open('sahel-sense', 1); r.onupgradeneeded = () => r.result.createObjectStore('queue', { keyPath:'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const idb = async (mode, fn) => { const d = await dbp; return new Promise((res, rej) => { const tx = d.transaction('queue', mode); const o = fn(tx.objectStore('queue')); tx.oncomplete = () => res(o.result); tx.onerror = () => rej(tx.error); }); };
const qAdd = i => idb('readwrite', s => s.put(i)), qDel = id => idb('readwrite', s => s.delete(id)), qAll = () => idb('readonly', s => s.getAll());
function classify(e){ const m = String(e.message || e); if (!navigator.onLine || /fetch|network|load failed|timeout/i.test(m)) return new Error('net'); return new Fatal(/limite_quotidienne/.test(m) ? t('limit') : m); }
async function sendReport(item){
  let photo_url = null;
  if (item.blob) {
    const path = new Date().getFullYear() + '/' + item.id + '.jpg';
    const { error } = await sb.storage.from('photos').upload(path, item.blob, { contentType:'image/jpeg', upsert:false });
    if (error && !/exist|duplicate/i.test(error.message)) throw classify(error);
    photo_url = sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
  }
  const { error } = await sb.from('signalements').insert({ ...item.data, photo_url });
  if (error && error.code !== '23505') throw classify(error);
}
let flushing = false;
async function flushQueue(cb){
  if (flushing || !navigator.onLine) return; flushing = true;
  try { for (const it of await qAll()) { try { await sendReport(it); await qDel(it.id); addMine(it.id); } catch (e) { if (e instanceof Fatal) await qDel(it.id); else break; } } }
  finally { flushing = false; if (cb) cb(); }
}

/* ---------- Application installable + hors-ligne ---------- */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
