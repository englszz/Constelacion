// ── Firebase ──────────────────────────────────────────────
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, query, orderBy, onSnapshot, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

const app = initializeApp({
  apiKey: "AIzaSyBX8C6Bouv8jp8x4M2L3TaaIVu8Sd-VeHM",
  authDomain: "constelacion-80047.firebaseapp.com",
  projectId: "constelacion-80047",
  storageBucket: "constelacion-80047.firebasestorage.app",
  messagingSenderId: "244274078074",
  appId: "1:244274078074:web:13712794809f4acbccf6c3"
});
const db   = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ── Formas de constelación ────────────────────────────────
const FORMAS = {
  '7': {
    coords: [
      {x:48,y:66},{x:155,y:48},{x:265,y:42},{x:376,y:48},{x:468,y:66},
      {x:432,y:180},{x:385,y:294},{x:335,y:404},{x:283,y:508},{x:233,y:604},
      {x:188,y:662}
    ],
    links: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]]
  },
  'corazon': {
    coords: [
      {x:250,y:178},{x:158,y:106},{x:80,y:148},{x:64,y:250},{x:112,y:352},
      {x:342,y:106},{x:420,y:148},{x:436,y:250},{x:388,y:352},{x:250,y:458},
      {x:250,y:578}
    ],
    links: [[0,1],[1,2],[2,3],[3,4],[4,9],[9,8],[8,7],[7,6],[6,5],[5,0],[9,10]]
  },
  'infinito': {
    coords: [
      {x:250,y:340},{x:170,y:252},{x:88,y:220},{x:72,y:340},{x:88,y:460},
      {x:170,y:428},{x:330,y:252},{x:412,y:220},{x:428,y:340},{x:412,y:460},
      {x:330,y:428}
    ],
    links: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[6,7],[7,8],[8,9],[9,10],[10,0]]
  },
  'estrella': {
    coords: [
      {x:250,y:55},{x:320,y:240},{x:490,y:240},{x:360,y:360},{x:415,y:545},
      {x:250,y:435},{x:85,y:545},{x:140,y:360},{x:10,y:240},{x:180,y:240},
      {x:250,y:340}
    ],
    links: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],[10,0],[10,2],[10,4],[10,6],[10,8]]
  },
  'rosa': {
    coords: [
      {x:250,y:660},{x:250,y:540},{x:250,y:415},
      {x:152,y:365},{x:250,y:298},
      {x:152,y:190},{x:250,y:118},{x:348,y:190},
      {x:388,y:305},{x:318,y:390},{x:188,y:390}
    ],
    links: [
      [0,1],[1,2],[2,3],[2,4],
      [4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,5],[4,9]
    ]
  },
  'gerbera': {
    coords: [
      {x:250,y:278},
      {x:250,y:95},{x:385,y:175},{x:425,y:308},{x:362,y:428},
      {x:250,y:462},{x:138,y:428},{x:75,y:308},{x:115,y:175},
      {x:250,y:574},{x:172,y:638}
    ],
    links: [
      [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],
      [1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,1],
      [0,9],[9,10]
    ]
  },
  'bts': {
    coords: [
      {x:118,y:105},{x:118,y:578},
      {x:178,y:182},{x:205,y:340},{x:178,y:498},
      {x:382,y:105},{x:382,y:578},
      {x:322,y:182},{x:295,y:340},{x:322,y:498},
      {x:250,y:45}
    ],
    links: [
      [0,1],[0,2],[2,3],[3,4],[4,1],
      [5,6],[5,7],[7,8],[8,9],[9,6],
      [0,10],[10,5]
    ]
  },
  'osito': {
    coords: [
      {x:250,y:80},
      {x:128,y:115},{x:100,y:172},
      {x:372,y:115},{x:400,y:172},
      {x:122,y:358},{x:378,y:358},
      {x:170,y:258},{x:330,y:258},
      {x:250,y:338},{x:250,y:465}
    ],
    links: [
      [0,1],[1,2],[0,3],[3,4],
      [0,5],[0,6],[5,6],
      [7,9],[8,9],[9,10]
    ]
  },
  'perrito': {
    coords: [
      {x:185,y:92},{x:112,y:172},{x:272,y:128},
      {x:152,y:252},{x:228,y:312},
      {x:128,y:372},{x:118,y:498},
      {x:362,y:332},{x:412,y:462},
      {x:448,y:282},{x:472,y:145}
    ],
    links: [
      [0,1],[0,2],[2,4],[1,3],[3,5],
      [4,5],[5,6],[4,7],[7,8],[7,9],[9,10]
    ]
  },
  'gato': {
    coords: [
      {x:212,y:72},{x:178,y:148},{x:308,y:72},{x:322,y:148},
      {x:250,y:202},
      {x:148,y:282},{x:352,y:282},
      {x:155,y:478},{x:345,y:478},
      {x:415,y:278},{x:462,y:98}
    ],
    links: [
      [0,1],[2,3],[1,4],[3,4],
      [4,5],[4,6],[1,5],[3,6],
      [5,7],[6,8],[7,8],
      [6,9],[9,10]
    ]
  },
  'mariposa': {
    coords: [
      {x:250,y:300},{x:100,y:100},{x:50,y:250},{x:150,y:400},{x:400,y:100},
      {x:450,y:250},{x:350,y:400},{x:230,y:150},{x:270,y:150},{x:250,y:450},
      {x:250,y:100}
    ],
    links: [
      [0,1],[1,2],[2,0],[0,3],[3,2],[0,4],[4,5],[5,0],[0,6],[6,5],
      [0,9],[7,10],[8,10],[0,10]
    ]
  },
  'corona': {
    coords: [
      {x:100,y:450},{x:250,y:480},{x:400,y:450},{x:80,y:200},{x:160,y:300},
      {x:250,y:150},{x:340,y:300},{x:420,y:200},{x:175,y:465},{x:325,y:465},
      {x:250,y:50}
    ],
    links: [
      [0,1],[1,2],[0,3],[3,4],[4,5],[5,6],[6,7],[7,2],
      [4,8],[6,9],[5,10]
    ]
  },
  'diamante': {
    coords: [
      {x:250,y:550},{x:100,y:250},{x:400,y:250},{x:150,y:150},{x:350,y:150},
      {x:250,y:150},{x:175,y:250},{x:325,y:250},{x:250,y:350},{x:250,y:250},
      {x:250,y:50}
    ],
    links: [
      [0,1],[0,2],[1,3],[3,4],[4,2],[1,2],
      [3,6],[4,7],[6,8],[7,8],[8,0],[5,9],[3,5],[5,4],[5,10]
    ]
  },
  'm_e': {
    coords: [
      {x: 40, y: 410}, {x: 65, y: 270}, {x: 105, y: 340}, {x: 145, y: 270}, {x: 160, y: 410},
      {x: 195, y: 340}, {x: 220, y: 280}, {x: 250, y: 310}, {x: 280, y: 280}, {x: 305, y: 340},
      {x: 350, y: 275}, {x: 360, y: 345}, {x: 370, y: 415}, {x: 430, y: 265}, {x: 410, y: 340}, {x: 440, y: 405},
      {x: 250, y: 420}
    ],
    links: [
      [0,1], [1,2], [2,3], [3,4],
      [16,5], [5,6], [6,7], [7,8], [8,9], [9,16],
      [10,11], [11,12], [10,13], [11,14], [12,15]
    ]
  }
};

// ── Estado de la app ──────────────────────────────────────
let currentUser  = null;
let constellations = [];
let activeConst  = null;
let editingConstId = null;
let selectedShape = '7';

// Posición del mapa espacial
let mapScale = 1;
let mapTX = 0, mapTY = 0;  // se centra al cargar las constelaciones
let isPanning = false, panStartX = 0, panStartY = 0;
let pinchDist = 0;

// ── Utilidades ────────────────────────────────────────────
function hashId(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) { h = Math.imul(31, h) + id.charCodeAt(i) | 0; }
  return Math.abs(h);
}
function posFromId(id, index) {
  const h = hashId(id + index);
  const cols = 4, spacing = 800, padX = 400, padY = 350;
  const col = index % cols, row = Math.floor(index / cols);
  return {
    x: padX + col * spacing + ((h % 200) - 100),
    y: padY + row * spacing + (((h >> 8) % 200) - 100)
  };
}

function starsBg(canvasId) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = window.innerWidth; c.height = window.innerHeight;
  ctx.clearRect(0, 0, c.width, c.height);
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * c.width, y = Math.random() * c.height;
    const r = Math.random() * 1.1, a = Math.random() * 0.62 + 0.08;
    ctx.fillStyle = Math.random() > .65 ? `rgba(185,205,255,${a})` : `rgba(255,255,255,${a})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 22; i++) {
    const x = Math.random() * c.width, y = Math.random() * c.height;
    const r = Math.random() * 0.9 + 0.6, a = Math.random() * 0.4 + 0.35;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
    g.addColorStop(0, `rgba(215,225,255,${a})`); g.addColorStop(1, 'transparent');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

// ── Mapa espacial ─────────────────────────────────────────
function applyMapTransform() {
  document.getElementById('spaceClusters').style.transform =
    `translate(${mapTX}px,${mapTY}px) scale(${mapScale})`;
}

function buildCluster(constData, index) {
  const forma = FORMAS[constData.forma] || FORMAS['7'];
  const pos   = posFromId(constData.id, index);

  const wrap = document.createElement('div');
  wrap.className = 'cluster';
  wrap.style.left = pos.x + 'px';
  wrap.style.top  = pos.y + 'px';
  wrap.dataset.id = constData.id;

  // Mini SVG — viewBox 0 0 500 680, mostrado en 70x95px
  // stroke-width y radios grandes en coordenadas de viewBox para que se vean
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 500 680');
  svg.setAttribute('class', 'cluster-svg');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  forma.links.forEach(([a, b]) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', forma.coords[a].x); line.setAttribute('y1', forma.coords[a].y);
    line.setAttribute('x2', forma.coords[b].x); line.setAttribute('y2', forma.coords[b].y);
    line.setAttribute('stroke', 'rgba(180,200,255,0.65)'); line.setAttribute('stroke-width', '12');
    svg.appendChild(line);
  });
  forma.coords.forEach((c, i) => {
    const isLast = i === forma.coords.length - 1;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', c.x); circle.setAttribute('cy', c.y);
    circle.setAttribute('r', isLast ? '32' : '20');
    circle.setAttribute('fill', isLast ? 'rgba(245,230,170,0.95)' : 'rgba(210,220,255,0.9)');
    if (isLast) circle.setAttribute('filter', 'url(#cg)');
    svg.appendChild(circle);
  });

  // Glow filter para la estrella especial
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const f = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  f.setAttribute('id', 'cg');
  const fe = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  fe.setAttribute('stdDeviation', '8'); fe.setAttribute('result', 'blur');
  const fm = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
  ['blur','SourceGraphic'].forEach(v => { const n = document.createElementNS('http://www.w3.org/2000/svg','feMergeNode'); n.setAttribute('in',v); fm.appendChild(n); });
  f.append(fe, fm); defs.appendChild(f); svg.insertBefore(defs, svg.firstChild);

  const name = document.createElement('div');
  name.className = 'cluster-name';
  name.textContent = constData.nombre;

  wrap.appendChild(svg);
  wrap.appendChild(name);
  wrap.addEventListener('click', () => openConstellation(constData));
  return wrap;
}

function renderSpaceMap() {
  const container = document.getElementById('spaceClusters');
  container.innerHTML = '';
  const empty = document.getElementById('emptyState');

  if (constellations.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  constellations.forEach((c, i) => container.appendChild(buildCluster(c, i)));

  // Centrar la vista en la primera constelación
  const firstPos = posFromId(constellations[0].id, 0);
  mapTX = window.innerWidth  / 2 - firstPos.x;
  mapTY = window.innerHeight / 2 - firstPos.y;
  applyMapTransform();
}

// ── Pan & Zoom del mapa ───────────────────────────────────
function initMapInteraction() {
  const cont = document.getElementById('spaceContainer');

  // Mouse
  cont.addEventListener('mousedown', e => {
    isPanning = true;
    panStartX = e.clientX - mapTX;
    panStartY = e.clientY - mapTY;
    e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (!isPanning) return;
    mapTX = e.clientX - panStartX;
    mapTY = e.clientY - panStartY;
    applyMapTransform();
  });
  window.addEventListener('mouseup', () => { isPanning = false; });
  cont.addEventListener('wheel', e => {
    e.preventDefault();
    const zoomIntensity = 0.002;
    const factor = Math.exp(-e.deltaY * zoomIntensity);
    const newScale = Math.max(0.1, Math.min(5, mapScale * factor));
    
    const rect = cont.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    mapTX = mouseX - (mouseX - mapTX) * (newScale / mapScale);
    mapTY = mouseY - (mouseY - mapTY) * (newScale / mapScale);
    mapScale = newScale;
    
    applyMapTransform();
  }, { passive: false });

  // Touch
  cont.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      pinchDist = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY);
    } else {
      isPanning = true;
      panStartX = e.touches[0].pageX - mapTX;
      panStartY = e.touches[0].pageY - mapTY;
    }
  }, { passive: true });
  cont.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const d = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY);
      const factor = d / pinchDist;
      const newScale = Math.max(0.1, Math.min(5, mapScale * factor));
      
      const centerX = (e.touches[0].pageX + e.touches[1].pageX) / 2;
      const centerY = (e.touches[0].pageY + e.touches[1].pageY) / 2;
      
      mapTX = centerX - (centerX - mapTX) * (newScale / mapScale);
      mapTY = centerY - (centerY - mapTY) * (newScale / mapScale);
      mapScale = newScale;
      pinchDist = d;
      applyMapTransform();
    } else if (isPanning) {
      mapTX = e.touches[0].pageX - panStartX;
      mapTY = e.touches[0].pageY - panStartY;
      applyMapTransform();
    }
  }, { passive: false });
  cont.addEventListener('touchend', () => { isPanning = false; });
}

// ── Pan & Zoom de constelación ────────────────────────────
let constScale = 1;
let constTX = 0, constTY = 0;
let isConstPanning = false, constPanStartX = 0, constPanStartY = 0;
let constPinchDist = 0;

function applyConstTransform() {
  document.getElementById('starsContainer').style.transform = `translate(${constTX}px,${constTY}px) scale(${constScale})`;
}

function initConstInteraction() {
  const cont = document.getElementById('constellationView');

  // Mouse
  cont.addEventListener('mousedown', e => {
    if (e.target.closest('.modal-card') || e.target.closest('button') || e.target.closest('.star')) return;
    isConstPanning = true;
    constPanStartX = e.clientX - constTX;
    constPanStartY = e.clientY - constTY;
  });
  window.addEventListener('mousemove', e => {
    if (!isConstPanning) return;
    constTX = e.clientX - constPanStartX;
    constTY = e.clientY - constPanStartY;
    applyConstTransform();
  });
  window.addEventListener('mouseup', () => { isConstPanning = false; });
  cont.addEventListener('wheel', e => {
    if (e.target.closest('.modal-card')) return;
    e.preventDefault();
    const zoomIntensity = 0.002;
    const factor = Math.exp(-e.deltaY * zoomIntensity);
    const newScale = Math.max(0.4, Math.min(4, constScale * factor));
    
    const rect = document.getElementById('starsContainer').getBoundingClientRect();
    const mouseX = e.clientX - (rect.left + rect.width / 2);
    const mouseY = e.clientY - (rect.top + rect.height / 2);
    
    constTX = mouseX - (mouseX - constTX) * (newScale / constScale);
    constTY = mouseY - (mouseY - constTY) * (newScale / constScale);
    constScale = newScale;
    applyConstTransform();
  }, { passive: false });

  // Touch
  cont.addEventListener('touchstart', e => {
    if (e.target.closest('.modal-card') || e.target.closest('button') || e.target.closest('.star')) return;
    if (e.touches.length === 2) {
      constPinchDist = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY);
    } else {
      isConstPanning = true;
      constPanStartX = e.touches[0].pageX - constTX;
      constPanStartY = e.touches[0].pageY - constTY;
    }
  }, { passive: true });
  cont.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      if (e.target.closest('.modal-card')) return;
      e.preventDefault();
      const d = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY);
      const factor = d / constPinchDist;
      const newScale = Math.max(0.4, Math.min(4, constScale * factor));
      
      const centerX = (e.touches[0].pageX + e.touches[1].pageX) / 2;
      const centerY = (e.touches[0].pageY + e.touches[1].pageY) / 2;
      const rect = document.getElementById('starsContainer').getBoundingClientRect();
      const mouseX = centerX - (rect.left + rect.width / 2);
      const mouseY = centerY - (rect.top + rect.height / 2);
      
      constTX = mouseX - (mouseX - constTX) * (newScale / constScale);
      constTY = mouseY - (mouseY - constTY) * (newScale / constScale);
      constScale = newScale;
      constPinchDist = d;
      applyConstTransform();
    } else if (isConstPanning) {
      constTX = e.touches[0].pageX - constPanStartX;
      constTY = e.touches[0].pageY - constPanStartY;
      applyConstTransform();
    }
  }, { passive: false });
  cont.addEventListener('touchend', () => { isConstPanning = false; });
}

// ── Vista de constelación ─────────────────────────────────
function openConstellation(constData) {
  activeConst = constData;
  document.getElementById('spaceView').classList.remove('active');
  document.getElementById('spaceView').classList.add('hidden');
  const cv = document.getElementById('constellationView');
  cv.classList.remove('hidden');
  cv.classList.add('active');
  document.getElementById('constellationName').textContent = constData.nombre;

  const canDel = currentUser && constData.uid === currentUser.uid;
  document.getElementById('deleteBtn').classList.toggle('hidden', !canDel);
  document.getElementById('editBtn').classList.toggle('hidden', !canDel);

  constScale = 0.65;
  constTX = 0; constTY = 0;
  applyConstTransform();

  starsBg('starsBg2');
  buildConstellation(constData);
}

function closeConstellation() {
  activeConst = null;
  document.getElementById('constellationView').classList.remove('active');
  document.getElementById('constellationView').classList.add('hidden');
  document.getElementById('spaceView').classList.remove('hidden');
  document.getElementById('spaceView').classList.add('active');
  document.getElementById('stars').innerHTML = '';
  const svg = document.getElementById('lines');
  while (svg.firstChild) svg.removeChild(svg.firstChild);
}

function buildConstellation(constData) {
  const forma = FORMAS[constData.forma] || FORMAS['7'];
  const estrellas = constData.estrellas || [];
  buildLines(forma);
  buildStars(forma, estrellas);
}

function buildLines(forma) {
  const svg = document.getElementById('lines');
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  // Glow filter
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const f = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  f.setAttribute('id', 'lg'); f.setAttribute('x', '-30%'); f.setAttribute('y', '-30%');
  f.setAttribute('width', '160%'); f.setAttribute('height', '160%');
  const blur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  blur.setAttribute('stdDeviation', '1.4'); blur.setAttribute('result', 'b');
  const mg = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
  ['b', 'SourceGraphic'].forEach(val => {
    const mn = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
    mn.setAttribute('in', val); mg.appendChild(mn);
  });
  f.append(blur, mg); defs.appendChild(f); svg.appendChild(defs);

  forma.links.forEach(([a, b], i) => {
    const [c1, c2] = [forma.coords[a], forma.coords[b]];
    const len = Math.hypot(c2.x - c1.x, c2.y - c1.y);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', c1.x); line.setAttribute('y1', c1.y);
    line.setAttribute('x2', c2.x); line.setAttribute('y2', c2.y);
    line.setAttribute('class', 'constellation-line');
    line.setAttribute('filter', 'url(#lg)');
    line.style.strokeDasharray  = len;
    line.style.strokeDashoffset = len;
    line.style.animationDelay   = `${0.35 + i * 0.11}s`;
    svg.appendChild(line);
  });
}

function buildStars(forma, estrellas) {
  const cont = document.getElementById('stars');
  cont.innerHTML = '';
  forma.coords.forEach((coord, index) => {
    const num = index + 1;
    const isLast = index === forma.coords.length - 1;
    const datos = estrellas[index] || {};

    const star = document.createElement('div');
    star.className = 'star' + (isLast ? ' special' : '');
    star.style.left = `${(coord.x / 500) * 100}%`;
    star.style.top  = `${(coord.y / 680) * 100}%`;
    star.style.animationDelay = `${index * 0.13}s`;

    const rays = document.createElement('div'); rays.className = 'star-rays';
    const nEl  = document.createElement('div'); nEl.className = 'star-number'; nEl.textContent = num;
    star.append(rays, nEl);

    star.addEventListener('click', () => {
      if (star.classList.contains('clicking')) return;
      star.classList.add('clicking');
      star.addEventListener('animationend', function h() {
        star.classList.remove('clicking');
        star.removeEventListener('animationend', h);
        openStarModal(datos, isLast);
      });
    });

    cont.appendChild(star);
  });
}

// ── Modal de estrella ─────────────────────────────────────
function openStarModal(datos, isEspecial) {
  const overlay = document.getElementById('modalOverlay');
  const card    = document.getElementById('modalCard');
  document.getElementById('modalTitle').textContent   = datos.titulo   || '';
  document.getElementById('modalMessage').textContent = datos.mensaje  || '';
  card.className = 'modal-card' + (isEspecial ? ' special' : '');

  const photoSec = document.getElementById('modalPhotoSection');
  const photoImg = document.getElementById('modalPhotoImg');
  const foto = datos.foto || '';
  if (foto) {
    photoImg.src = foto;
    photoSec.classList.add('visible');
  } else {
    photoSec.classList.remove('visible');
    photoImg.src = '';
  }

  const gallery = document.getElementById('photoGallery');
  const track   = document.getElementById('galleryTrack');
  const dots    = document.getElementById('galleryDots');
  track.innerHTML = ''; dots.innerHTML = '';
  const extras = (datos.fotos || []).filter(f => f && f !== foto);
  if (extras.length) {
    gallery.classList.add('has-photos');
    extras.forEach((src, i) => {
      const w = document.createElement('div'); w.className = 'gallery-photo';
      const img = document.createElement('img'); img.src = src; img.loading = 'lazy';
      w.appendChild(img); track.appendChild(w);
      const d = document.createElement('div');
      d.className = 'gallery-dot' + (i === 0 ? ' active' : '');
      dots.appendChild(d);
    });
  } else {
    gallery.classList.remove('has-photos');
  }

  document.getElementById('constellation').classList.add('blurred');
  overlay.classList.add('active');
}

function closeStarModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.getElementById('constellation').classList.remove('blurred');
}

// ── Crear constelación ────────────────────────────────────
function openCreateModal() {
  editingConstId = null;
  selectedShape = '7';
  document.getElementById('constName').value = '';
  document.querySelectorAll('.shape-btn').forEach(b => b.classList.toggle('active', b.dataset.shape === '7'));
  showStep('step1');
  document.getElementById('createOverlay').classList.remove('hidden');
  renderShapePreviews();
}
function closeCreateModal() {
  document.getElementById('createOverlay').classList.add('hidden');
}
function showStep(id) {
  document.querySelectorAll('.create-step').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function editConstellation() {
  if (!activeConst) return;
  editingConstId = activeConst.id;
  selectedShape = activeConst.forma || '7';
  document.getElementById('constName').value = activeConst.nombre;
  
  document.querySelectorAll('.shape-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.shape === selectedShape);
  });
  
  closeConstellation();
  showStep('step1');
  document.getElementById('createOverlay').classList.remove('hidden');
  renderShapePreviews();
}

function renderShapePreviews() {
  document.querySelectorAll('.shape-btn').forEach(btn => {
    const shape = btn.dataset.shape;
    const forma = FORMAS[shape];
    const svg   = btn.querySelector('.shape-preview');
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 500 680');
    forma.links.forEach(([a, b]) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', forma.coords[a].x); line.setAttribute('y1', forma.coords[a].y);
      line.setAttribute('x2', forma.coords[b].x); line.setAttribute('y2', forma.coords[b].y);
      line.setAttribute('stroke', 'rgba(180,195,255,0.5)'); line.setAttribute('stroke-width', '12');
      svg.appendChild(line);
    });
    forma.coords.forEach((c, i) => {
      const isLast = i === forma.coords.length - 1;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', c.x); circle.setAttribute('cy', c.y);
      circle.setAttribute('r', isLast ? 28 : 18);
      circle.setAttribute('fill', isLast ? 'rgba(245,230,170,0.9)' : 'rgba(200,215,255,0.85)');
      svg.appendChild(circle);
    });
  });
}

function buildStarForms() {
  const forma  = FORMAS[selectedShape];
  const cont   = document.getElementById('starForms');
  cont.innerHTML = '';
  
  const prefill = (editingConstId && activeConst && activeConst.forma === selectedShape) ? activeConst.estrellas : [];

  forma.coords.forEach((_, i) => {
    const num    = i + 1;
    const isLast = i === forma.coords.length - 1;
    const item   = document.createElement('div');
    item.className = 'star-form-item' + (isLast ? ' special-item' : '');

    const lbl = document.createElement('span');
    lbl.className = 'star-form-label' + (isLast ? ' special-label' : '');
    lbl.textContent = isLast ? `Estrella ${num} (Especial — la que brilla dorado)` : `Estrella ${num}`;

    const tituloIn = document.createElement('input');
    tituloIn.type = 'text'; tituloIn.placeholder = 'Título'; tituloIn.dataset.field = 'titulo'; tituloIn.dataset.idx = i;
    tituloIn.value = (prefill[i] || {}).titulo || '';

    const msgIn = document.createElement('textarea');
    msgIn.rows = 2; msgIn.placeholder = 'Mensaje'; msgIn.dataset.field = 'mensaje'; msgIn.dataset.idx = i;
    msgIn.value = (prefill[i] || {}).mensaje || '';

    const fotoIn = document.createElement('input');
    fotoIn.type = 'url'; fotoIn.placeholder = 'URL de foto (opcional)'; fotoIn.dataset.field = 'foto'; fotoIn.dataset.idx = i;
    fotoIn.value = (prefill[i] || {}).foto || '';

    item.append(lbl, tituloIn, msgIn, fotoIn);
    cont.appendChild(item);
  });
}

async function saveConstellation() {
  const nombre = document.getElementById('constName').value.trim();
  if (!nombre) { alert('Por favor escribe un nombre'); return; }
  if (!currentUser) return;

  const forma = FORMAS[selectedShape];
  const estrellas = forma.coords.map((_, i) => {
    const getVal = (field) => {
      const el = document.querySelector(`[data-field="${field}"][data-idx="${i}"]`);
      return el ? el.value.trim() : '';
    };
    return { titulo: getVal('titulo'), mensaje: getVal('mensaje'), foto: getVal('foto'), fotos: [] };
  });

  showStep('stepSaving');
  try {
    if (editingConstId) {
      await updateDoc(doc(db, 'constelaciones', editingConstId), {
        nombre, forma: selectedShape, estrellas
      });
    } else {
      await addDoc(collection(db, 'constelaciones'), {
        nombre, forma: selectedShape, estrellas,
        uid: currentUser.uid, creadaEn: serverTimestamp()
      });
    }
    closeCreateModal();
    showStep('step1');
  } catch (e) {
    alert('Error al guardar: ' + e.message);
    showStep('step2');
  }
}

async function deleteConstellation() {
  if (!activeConst || !currentUser) return;
  if (!confirm(`¿Eliminar "${activeConst.nombre}"?`)) return;
  try {
    await deleteDoc(doc(db, 'constelaciones', activeConst.id));
    closeConstellation();
  } catch (e) { alert('Error: ' + e.message); }
}

// ── Auth ──────────────────────────────────────────────────
onAuthStateChanged(auth, user => {
  currentUser = user;
  const loginBtn  = document.getElementById('loginBtn');
  const userArea  = document.getElementById('userArea');
  const createBtn = document.getElementById('createBtn');

  if (user) {
    loginBtn.classList.add('hidden');
    userArea.classList.remove('hidden');
    createBtn.classList.remove('hidden');
    document.getElementById('userAvatar').src = user.photoURL || '';
  } else {
    loginBtn.classList.remove('hidden');
    userArea.classList.add('hidden');
    createBtn.classList.add('hidden');
  }
  // Actualizar botón eliminar/editar si hay constelación activa
  if (activeConst) {
    const canDel = user && activeConst.uid === user.uid;
    document.getElementById('deleteBtn').classList.toggle('hidden', !canDel);
    document.getElementById('editBtn').classList.toggle('hidden', !canDel);
  }
});

// ── Firestore en tiempo real ──────────────────────────────
const q = query(collection(db, 'constelaciones'), orderBy('creadaEn', 'asc'));
onSnapshot(q, snapshot => {
  constellations = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  renderSpaceMap();
});

// ── Event listeners ───────────────────────────────────────
document.getElementById('loginBtn').addEventListener('click', () => signInWithPopup(auth, provider));
document.getElementById('logoutBtn').addEventListener('click', () => signOut(auth));
document.getElementById('createBtn').addEventListener('click', openCreateModal);
document.getElementById('closeCreate').addEventListener('click', closeCreateModal);
document.getElementById('backBtn').addEventListener('click', closeConstellation);
document.getElementById('deleteBtn').addEventListener('click', deleteConstellation);
document.getElementById('editBtn').addEventListener('click', editConstellation);
document.getElementById('closeModal').addEventListener('click', closeStarModal);
document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target.id === 'modalOverlay') closeStarModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeStarModal(); closeCreateModal(); } });

// Selector de forma
document.getElementById('shapeGrid').addEventListener('click', e => {
  const btn = e.target.closest('.shape-btn');
  if (!btn) return;
  selectedShape = btn.dataset.shape;
  document.querySelectorAll('.shape-btn').forEach(b => b.classList.toggle('active', b === btn));
});

// Paso 1 → 2
document.getElementById('toStep2').addEventListener('click', () => {
  buildStarForms();
  showStep('step2');
});
document.getElementById('toStep1').addEventListener('click', () => showStep('step1'));
document.getElementById('saveConstellation').addEventListener('click', saveConstellation);

// ── Init ──────────────────────────────────────────────────
starsBg('starsBg');
starsBg('starsBg2');
initMapInteraction();
initConstInteraction();
applyMapTransform();
renderShapePreviews();

window.addEventListener('resize', () => {
  starsBg('starsBg');
  starsBg('starsBg2');
});