/* Jamana Lakana – code commun aux pages (langues, Supabase, icônes, outils, file hors-ligne) */
const SB_URL = 'https://vjqhoqguwyfldfhkdlbb.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcWhvcWd1d3lmbGRmaGtkbGJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MjE0MDgsImV4cCI6MjExMTA5NzQwOH0.8TiCTJfyrsZUV3dIj5vRGkJweYVoOoythv63qRUvxBs'; // clé publique (anon) : sans danger, la sécurité est dans les règles RLS
const sb = window.supabase.createClient(SB_URL, SB_KEY);
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); kids.forEach(k => k != null && e.append(k)); return e; };

/* ---------- Icônes (SVG, une seule famille visuelle) ---------- */
const P = {
  Eau: 'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z',
  Forage: '<path d="M4 4h9v2.2H4z"/><path d="M7 6h3v10H7z"/><path d="M10 9.5h5.5a3.5 3.5 0 013.5 3.5v3h-2.2v-3a1.3 1.3 0 00-1.3-1.3H10z"/><path d="M5 19.5h9V22H5z"/><path d="M17.9 17.6c-1 1.1-1.5 1.9-1.5 2.5a1.5 1.5 0 003 0c0-.6-.5-1.4-1.5-2.5z"/>',
  Routes: '<path fill-rule="evenodd" d="M9.2 2h5.6l5.7 20H3.5zM11.2 4.2v3h1.6v-3zM11.2 9.2v3h1.6v-3zM11.2 14.2v3h1.6v-3z"/>',
  'Électricité': 'M7 2v11h3v9l7-12h-4l4-8z',
  'Éclairage': 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z',
  'Déchets': 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  Inondations: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></g>',
  Environnement: 'M12 2l-5.5 8h3L5 16.500h5.200V22h3.600v-5.500H19L14.500 10h3z',
  Autre: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 17h-2v-2h2v2zm2.070-7.750l-.9.920C13.450 12.900 13 13.500 13 15h-2v-.5c0-1.100.45-2.100 1.170-2.830l1.240-1.260c.37-.36.59-.86.59-1.410 0-1.100-.9-2-2-2s-2 .9-2 2H8a4 4 0 118 0c0 .88-.36 1.680-.93 2.250z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  locate: 'M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z',
  map: 'M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z',
  list: 'M3 14h4v-4H3v4zm0 5h4v-4H3v4zM3 9h4V5H3v4zm5 5h13v-4H8v4zm0 5h13v-4H8v4zM8 5v4h13V5H8z',
  filter: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  city: 'M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z',
  pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
  addpin: '<path fill-rule="evenodd" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM11 6h2v2.5h2.5v2H13V13h-2v-2.5H8.5v-2H11z"/>',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  like: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  route: 'M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9c.39.39 1.02.39 1.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z',
  flag: 'M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z',
  info: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  camera: 'M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  mic: 'M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  warn: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  check: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  cloudoff: 'M19.35 10.04A7.49 7.49 0 0012 4c-1.48 0-2.85.43-4.01 1.17l1.46 1.46a5.497 5.497 0 018.05 4.82v.5H19c1.66 0 3 1.34 3 3 0 1.13-.64 2.11-1.56 2.62l1.45 1.45C23.16 18.16 24 16.68 24 15c0-2.64-2.05-4.78-4.65-4.96zM3 5.27l2.75 2.74C2.56 8.15 0 10.77 0 14c0 3.31 2.69 6 6 6h11.73l2 2L21 20.73 4.27 4 3 5.27zM7.73 10l8 8H6c-2.21 0-4-1.79-4-4s1.79-4 4-4h1.73z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  whatsapp: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.12c-.25.69-1.44 1.32-1.99 1.37-.51.05-1.15.07-1.86-.12-.43-.12-.98-.31-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.05.92 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.31 2.39 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.41z'
};
function icon(n, s = 20){ const v = P[n] || P.Autre; return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${v.startsWith('<') ? v : '<path d="' + v + '"/>'}</svg>`; }
function ico(n, s){ return el('span', { className:'ic', innerHTML:icon(n, s) }); }
/* bouton ou ligne : icône + texte (le texte passe par textContent, donc sans risque) */
function withIcon(tag, n, text, props = {}, s = 18){ return el(tag, props, ico(n, s), el('span', { textContent:text })); }

/* ---------- Langues (le bambara est partiel : à faire relire / compléter par un locuteur) ---------- */
const FR = {
  tag: 'La voix des quartiers, l’action collective', navView: 'Signalements', navReport: 'Signaler', navInfo: 'Infos',
  search: 'Rechercher un signalement…', all: 'Tous', filters: 'Filtres', zones: 'Communes', mine: 'Mes signalements', nearMe: 'Près de moi',
  map: 'Carte', list: 'Les signalements', recent: 'Signalements récents', seeAll: 'Voir tout', empty: 'Aucun signalement ici pour le moment.',
  live: 'En direct', offline: 'Hors ligne', newOne: 'Nouveau : {c} – {z}',
  nouveau: 'Nouveau', en_cours: 'En cours', résolu: 'Résolu', urgentWord: 'Urgent',
  Eau: 'Eau', Forage: 'Forage', Routes: 'Route', 'Électricité': 'Électricité', 'Éclairage': 'Éclairage', 'Déchets': 'Déchets', Inondations: 'Inondation', Environnement: 'Environnement', Autre: 'Autre',
  status: 'Statut', sort: 'Trier par', sortRecent: 'Plus récents', sortVotes: 'Plus soutenus', sortNear: 'Plus proches', apply: 'Appliquer', reset: 'Réinitialiser', show: 'Afficher',
  byCommune: 'Par commune et quartier', reports: 'signalements', done: 'résolus', open: 'ouverts',
  zoneStats: '{n} signalements · {d} résolus', me2: 'Moi aussi', voted: 'Merci, vote pris en compte', already: 'Vous avez déjà voté',
  share: 'Partager', itinerary: 'Itinéraire', abuse: 'Signaler un abus', abuseWhy: 'Pourquoi ?', abuseFake: 'Faux signalement', abuseDup: 'Doublon', abuseBad: 'Contenu inapproprié', abuseOther: 'Autre', abuseSent: 'Merci, nous allons vérifier.',
  history: 'Suivi', created: 'Signalement reçu', located: 'Position trouvée',
  reportTitle: 'Signaler un problème', reportSub: 'En 1 minute, sans compte. Tout le monde le verra.',
  s1: '1. Quel problème ?', s2: '2. Une photo', s3: '3. Où est-ce ?', s4: '4. Quelques mots', s5: 'Danger',
  takePhoto: 'Prendre une photo', pickPhoto: 'Galerie', removePhoto: 'Retirer',
  photoTip: 'Évitez de photographier des visages ou des plaques.', gpsWait: 'Recherche de votre position…', gpsOk: 'Position trouvée (±{m} m)', gpsBad: 'Position impossible. Activez le GPS ou déplacez l’épingle sur la carte.',
  pinTip: 'Touchez la carte ou déplacez l’épingle pour corriger.', useMyPos: 'Ma position', outMali: 'Cette position est hors du Mali.',
  commune: 'Commune / ville', quartier: 'Quartier', zoneAuto: 'Proposé automatiquement, vous pouvez corriger.', descPh: 'Décrivez le problème…', mic: 'Dicter', micStop: 'Arrêter',
  urgent: 'C’est dangereux ou très urgent', urgentSub: 'Câble tombé, trou profond, fuite importante…',
  send: 'Envoyer le signalement', sending: 'Envoi…', needCat: 'Choisissez un problème', needGps: 'Ajoutez la position', needDesc: 'Écrivez quelques mots (3 lettres minimum)',
  thanks: 'Merci !', thanksSub: 'Votre signalement est visible par tous.', queuedTitle: 'Enregistré', queuedSub: 'Pas de réseau : il sera envoyé tout seul dès que possible.',
  seeOnMap: 'Voir sur la carte', another: 'Faire un autre signalement', err: 'Erreur : ', limit: 'Trop de signalements aujourd’hui depuis ce téléphone. Réessayez demain.',
  similarTitle: 'Un problème semblable existe déjà', similarSub: 'Voter « moi aussi » aide à le faire traiter plus vite.', sameOne: 'Même problème', differentOne: 'Non, c’est un autre problème',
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
  infoTitle: 'À propos de Jamana Lakana',
  info1: 'Jamana Lakana est une plateforme citoyenne gratuite : signalez un problème (eau, forage, route, électricité, déchets…) avec une photo et votre position. Les habitants peuvent suivre les signalements de leur commune et de leur quartier.',
  info2: 'Aucun compte n’est demandé et votre nom n’est jamais publié. Un identifiant aléatoire mesure les ouvertures de l’application, sans collecter votre nom, votre numéro ni votre position précise pour ces statistiques. Évitez de photographier des visages.',
  info3: 'Pas de réseau ? Votre signalement est gardé sur le téléphone et envoyé plus tard.',
  info4: 'En cas d’urgence vitale, appelez les secours (police 17, pompiers 18, SAMU 15).',
  install: 'Astuce : ajoutez l’application à votre écran d’accueil depuis le menu du navigateur.'
};
// Le mode bambara reste masqué tant que toutes les pages et tous les messages ne sont pas traduits et relus.
if (localStorage.getItem('lang') !== 'fr') localStorage.setItem('lang', 'fr');
let lang = 'fr';
const t = (k, v) => { let s = FR[k] || k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
function applyI18n(root = document){
  root.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  root.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  document.documentElement.lang = 'fr';
}
function setLang(l){ if (l !== 'fr') return; lang = 'fr'; localStorage.setItem('lang', 'fr'); document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === 'fr')); applyI18n(); if (window.onLang) window.onLang(); }

/* ---------- Données de base ---------- */
const CATS = [['Eau','#1E88E5'],['Forage','#00897B'],['Routes','#C62828'],['Électricité','#E69500'],['Éclairage','#EF6C00'],['Déchets','#2E7D32'],['Inondations','#1565C0'],['Environnement','#43A047'],['Autre','#607D8B']];
const CAT = Object.fromEntries(CATS.map(([k, c]) => [k, { c }]));
const ST_COLOR = { nouveau:'#CE1126', en_cours:'#D97706', résolu:'#168A4A' };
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
  const txt = `${t(r.category)} – ${zoneLabel(r)}\n${r.description.slice(0, 140)}\n${reportUrl(r.id)}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
}

/* ---------- Pin de carte ---------- */
function pinHtml(r){
  const c = CAT[r.category] || CAT.Autre;
  return `<div class="pin ${r.status === 'résolu' ? 'resolu' : ''}"><svg class="bg" viewBox="0 0 38 46"><path d="M19 1C9 1 2 8 2 18c0 12 17 27 17 27s17-15 17-27C36 8 29 1 19 1z" fill="${c.c}" stroke="#fff" stroke-width="2"/><circle cx="19" cy="18" r="12" fill="#fff"/></svg><span class="in" style="color:${c.c}">${icon(CAT[r.category] ? r.category : 'Autre', 17)}</span><u style="background:${ST_COLOR[r.status] || '#999'}"></u></div>`;
}

/* ---------- En-tête + navigation ---------- */
const LOGO = `<svg class="logo" viewBox="0 0 60 72"><defs><clipPath id="pc"><path d="M30 3C15.5 3 5 13.5 5 27c0 18 25 42 25 42s25-24 25-42C55 13.5 44.5 3 30 3z"/></clipPath></defs><g clip-path="url(#pc)"><rect x="0" width="20" height="72" fill="#14B53A"/><rect x="20" width="20" height="72" fill="#FCD116"/><rect x="40" width="20" height="72" fill="#CE1126"/></g><circle cx="30" cy="27" r="15" fill="#fff"/><path d="M30 14c-6 8-9 12-9 17a9 9 0 0018 0c0-5-3-9-9-17z" fill="#12703A"/></svg>`;
function chrome(active){
  $('top').innerHTML = `<div class="row">${LOGO}<div class="brand"><b>Jamana <i>Lakana</i></b><small data-i18n="tag"></small></div>
    <div class="lang"><button data-l="fr" class="on" aria-label="Français">FR</button></div></div><div class="stripe"></div>`;
  $('top').querySelectorAll('.lang button').forEach(b => { b.onclick = () => setLang(b.dataset.l); b.classList.toggle('on', b.dataset.l === lang); });
  $('nav').className = 'nav';
  $('nav').innerHTML = `<a href="index.html" class="${active === 'view' ? 'on' : ''}">${icon('map', 24)}<b data-i18n="navView"></b></a>
    <a href="signaler.html" class="cta"><span class="fab">${icon('addpin', 28)}</span><b data-i18n="navReport"></b></a>
    <a href="#" id="infoBtn">${icon('info', 24)}<b data-i18n="navInfo"></b></a>`;
  $('infoBtn').onclick = e => { e.preventDefault(); openInfo(); };
  applyI18n();
}
function sheet(build){
  const bg = el('div', { className:'sheet-bg' }), s = el('div', { className:'sheet' });
  const close = () => bg.remove();
  const x = el('button', { className:'close', innerHTML:icon('close', 18), onclick:close }); x.setAttribute('aria-label', 'Fermer');
  bg.onclick = e => { if (e.target === bg) close(); };
  s.append(x); build(s, close); bg.append(s); document.body.append(bg); return close;
}
function openInfo(){
  sheet(s => { s.append(el('h3', { textContent:t('infoTitle') }));
    ['info1','info2','info3','info4','install'].forEach(k => s.append(el('p', { textContent:t(k) })));
    s.append(el('p', { textContent:'Une innovation de Impact Digital Academy (IDA).' }));
    s.append(el('p', { textContent:'Pour nous contacter ou travailler sur le projet : +223 90 90 87 67.' }));
    s.append(el('a', { className:'btn alt sm', href:'https://wa.me/22390908767', target:'_blank', rel:'noopener', textContent:'Contacter IDA sur WhatsApp', style:'display:inline-flex;text-decoration:none;margin-top:8px' })); });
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
  try { for (const it of await qAll()) { try { await sendReport(it); await qDel(it.id); addMine(it.id); } catch (e) { if (e instanceof Fatal) { await qAdd({ ...it, lastError:String(e.message || e), failedAt:new Date().toISOString() }); console.warn('Signalement conservé dans la file locale après erreur:', e); continue; } else break; } } }
  finally { flushing = false; if (cb) cb(); }
}


/* ---------- Mesure d'usage anonyme, compatible hors-ligne ---------- */
const USAGE_QUEUE_KEY = 'jamana_usage_queue_v1';
const USAGE_DAY_KEY = 'jamana_usage_day_v1';
const APP_VERSION = '2.0.9';
function usagePlatform(){
  try {
    const p = window.Capacitor && typeof window.Capacitor.getPlatform === 'function' ? window.Capacitor.getPlatform() : '';
    if (p === 'android' || p === 'ios') return p;
  } catch {}
  const ua = navigator.userAgent || '';
  return /Android/i.test(ua) ? 'android' : (/iPhone|iPad|iPod/i.test(ua) ? 'ios' : 'web');
}
function readUsageQueue(){
  try { const q = JSON.parse(localStorage.getItem(USAGE_QUEUE_KEY) || '[]'); return Array.isArray(q) ? q : []; }
  catch { return []; }
}
function saveUsageQueue(q){ try { localStorage.setItem(USAGE_QUEUE_KEY, JSON.stringify(q.slice(-45))); } catch {} }
async function flushUsageQueue(){
  if (!navigator.onLine) return;
  const queue = readUsageQueue();
  const remaining = [];
  for (const event of queue) {
    try {
      const { error } = await sb.from('app_user_activity').insert(event);
      if (error && error.code !== '23505') { remaining.push(event); break; }
    } catch { remaining.push(event); break; }
  }
  saveUsageQueue(remaining);
}
function recordDailyUsage(){
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const queue = readUsageQueue();
  if (localStorage.getItem(USAGE_DAY_KEY) !== day) {
    queue.push({
      device_id: deviceId,
      activity_day: day,
      occurred_at: now.toISOString(),
      app_version: APP_VERSION,
      platform: usagePlatform()
    });
    saveUsageQueue(queue);
    localStorage.setItem(USAGE_DAY_KEY, day);
  }
  flushUsageQueue();
}
addEventListener('online', flushUsageQueue);
recordDailyUsage();

/* ---------- Application installable + hors-ligne ---------- */
const isNativeContainer = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
if (!isNativeContainer && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
