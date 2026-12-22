/* Clic Con Todo · motor del minijuego escondido de Caoz Con Todo.
   Humor de fans, no canon. Clicker clásico: un cofre que se golpea, contrataciones que producen oro solas,
   una party con talentos y ocurrencias, el gato bailarín de Fender, misiones del tablón y, al final,
   un d20 dorado que reparte buffs o cobra la mala suerte.
   Este archivo no toca el DOM: lo usa juego.js para la pantalla y también corre en Node para simular el ritmo. */
(function (raiz) {
'use strict';

const T = raiz.CLIC_T || {};

/* ---------- Números ---------- */

const ESCALAS = [
  [1e6, 'millón', 'millones'], [1e9, 'mil millones'], [1e12, 'billón', 'billones'], [1e15, 'mil billones'],
  [1e18, 'trillón', 'trillones'], [1e21, 'mil trillones'], [1e24, 'cuatrillón', 'cuatrillones'], [1e27, 'mil cuatrillones'],
  [1e30, 'quintillón', 'quintillones'], [1e33, 'mil quintillones'], [1e36, 'sextillón', 'sextillones'], [1e39, 'mil sextillones'],
  [1e42, 'septillón', 'septillones'], [1e45, 'mil septillones'], [1e48, 'octillón', 'octillones'], [1e51, 'mil octillones'],
];
const fmt = (n, d) => n.toLocaleString('es-MX', { maximumFractionDigits: d, minimumFractionDigits: 0 });
/* Cantidad para leer: «1,234», «12.5 millones», «3 mil billones». Con decimales solo debajo de 100. */
function numero(n, conDecimales) {
  if (!isFinite(n)) return '∞';
  if (n < 0) return '−' + numero(-n, conDecimales);
  if (n < 1e6) {
    if (conDecimales && n < 100 && n % 1) return fmt(Math.floor(n * 10) / 10, 1);
    return fmt(Math.floor(n), 0);
  }
  for (let i = ESCALAS.length - 1; i >= 0; i--) {
    const [v, uno, varios] = ESCALAS[i];
    if (n < v) continue;
    const x = n / v;
    if (i === ESCALAS.length - 1 && x >= 1000) return n.toExponential(2).replace('e+', ' × 10^');
    const r = x < 10 ? Math.floor(x * 100 + 1e-9) / 100 : x < 100 ? Math.floor(x * 10 + 1e-9) / 10 : Math.floor(x + 1e-9);
    return `${fmt(r, 2)} ${r === 1 && uno && varios ? uno : (varios || uno)}`;
  }
  return fmt(Math.floor(n), 0);
}
/* Redondeo a dos cifras significativas, para que los precios base se lean bien. */
const dosCifras = n => { if (n < 10) return Math.round(n * 10) / 10; const p = 10 ** (Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; };

/* ---------- Datos ---------- */

const UMBRALES = [1, 10, 25, 50, 100];
const FACTORES = [12, 100, 1800, 9e4, 9e6];
const COSTOS = [15, 130, 1100, 9200, 78e3, 66e4, 56e5, 48e6, 41e7, 35e8, 3e10, 25e10, 21e11, 18e12, 15e13, 13e14, 11e15, 95e15, 81e16, 69e17, 59e18, 5e20];
const PAGO = 75, CRECE = 1.8;
const IDS = ['jose', 'bartolomeo', 'peaje', 'gemelos', 'xi', 'herrero', 'rambo', 'coyote', 'minos', 'antro', 'imp',
  'bob', 'after', 'lucy', 'plup', 'gus', 'monmart', 'mclovin', 'cornelius', 'balor', 'domo', 'armadura'];
/* Quién de la party impulsa cada contratación: Rafaela a las criaturas, Adreida la obra y la fuerza, Fender los shows y la labia. */
const IMPULSO = {
  rafaela: ['jose', 'xi', 'rambo', 'bob', 'gus', 'monmart', 'mclovin'],
  adreida: ['peaje', 'herrero', 'minos', 'lucy', 'cornelius', 'domo', 'armadura'],
  fender: ['bartolomeo', 'gemelos', 'coyote', 'antro', 'imp', 'after', 'plup', 'balor'],
};
const impulsor = {};
for (const [q, ids] of Object.entries(IMPULSO)) for (const id of ids) impulsor[id] = q;

const CONTRATOS = IDS.map((id, i) => {
  const t = (T.contratos || {})[id] || {};
  return {
    id, i, costo: COSTOS[i], da: dosCifras(COSTOS[i] / (PAGO * CRECE ** i)), impulsa: impulsor[id],
    uno: t.uno || id, varios: t.varios || t.uno || id, chiste: t.chiste || '', pisos: t.pisos || [],
    niveles: UMBRALES.map((u, j) => ({
      id: `${id}-${j + 1}`, contrato: id, n: u, costo: COSTOS[i] * FACTORES[j],
      nombre: (t.niveles && t.niveles[j] && t.niveles[j][0]) || `${t.uno || id} ${j + 1}`,
      chiste: (t.niveles && t.niveles[j] && t.niveles[j][1]) || '',
    })),
    logro: t.logro || [`${t.varios || id} por montones`, ''],
  };
});
const C = Object.fromEntries(CONTRATOS.map(c => [c.id, c]));

const PARTY = [
  ['machete', 600], ['mohamed', 15e3], ['rafaela', 4e5], ['adreida', 9e6], ['fender', 2e8],
  ['talesyn', 6e9], ['petunia', 2e11], ['paco', 8e12], ['gero', 3e14],
].map(([id, costo], i) => {
  const t = (T.party || {})[id] || {};
  return {
    id, i, costo, nombre: t.nombre || id, rol: t.rol || '', truco: t.truco || '', ficha: t.ficha || '',
    idea: t.idea || '', hecho: t.hecho || '', frases: t.frases || [], llegada: t.llegada || '',
    d20: t.d20 || [id, ''], formas: t.formas || {},
  };
});
const P = Object.fromEntries(PARTY.map(p => [p.id, p]));
const NIVEL_MAX = 10;

/* Talento pasivo de cada quien, ya con números, para la tienda. */
function talento(id, n) {
  const lista = ids => ids.map(x => C[x].uno).join(', ');
  switch (id) {
    case 'machete': return `${10 + n * 5} % de tus golpes valen doble.`;
    case 'mohamed': return `${2 + n * 2} % de lo que contratas sale gratis.`;
    case 'rafaela': case 'adreida': case 'fender': return `${lista(IMPULSO[id])} rinden ${n * 40} % más.`;
    case 'talesyn': return `Las misiones salen ${n * 6} % más seguido y pagan ${n * 25} % más.`;
    case 'petunia': return `Toda la producción sube ${n * 10} %.`;
    case 'paco': return `El gato bailarín sale ${n * 8} % más seguido.`;
    case 'gero': return `Cada miembro de la party suma ${n * 2} % a la producción.`;
  }
  return '';
}

/* Mejoras especiales. tipo: clic (×v a los golpes), mano (+v del oro por segundo a cada golpe), todo (+v a la producción),
   aus (ausencias), gato (+v a la frecuencia del gato), dura (×v a los efectos del gato), mision (×v al pago),
   fama (+v por logro), caoz (+v a la producción y el d20). */
const ESPECIALES = [
  ['clic1', 'clic', 2, 120, e => e.clics >= 15, 'daga'],
  ['clic2', 'clic', 2, 900, e => e.clics >= 100, 'ganzua'],
  ['clic3', 'clic', 2, 6e4, e => e.clics >= 1000, 'guante'],
  ['mano1', 'mano', .01, 25e3, e => e.aMano >= 1500, 'mano'],
  ['mano2', 'mano', .01, 9e5, e => e.aMano >= 6e4, 'sombrero'],
  ['mano3', 'mano', .015, 4e7, e => e.aMano >= 25e5, 'ballesta'],
  ['mano4', 'mano', .02, 4e9, e => e.aMano >= 15e7, 'trueno'],
  ['mano5', 'mano', .025, 6e11, e => e.aMano >= 2e10, 'kiwi'],
  ['mano6', 'mano', .03, 9e13, e => e.aMano >= 3e12, 'espada'],
  ['mano7', 'mano', .03, 2e16, e => e.aMano >= 6e14, 'ojo'],
  ['mano8', 'mano', .04, 6e18, e => e.aMano >= 2e17, 'goggles'],
  ['todo1', 'todo', .05, 3e3, e => e.total >= 1500, 'leche'],
  ['todo2', 'todo', .1, 45e3, e => e.total >= 2e4, 'elote'],
  ['todo3', 'todo', .1, 7e5, e => e.total >= 3e5, 'churro'],
  ['todo4', 'todo', .1, 9e6, e => e.total >= 4e6, 'perfume'],
  ['todo5', 'todo', .25, 12e7, e => e.total >= 5e7, 'chat'],
  ['todo6', 'todo', .15, 25e8, e => e.total >= 1e9, 'brownie'],
  ['todo7', 'todo', .15, 6e10, e => e.total >= 2e10, 'hoja'],
  ['todo8', 'todo', .5, 3e12, e => e.total >= 1e12, 'mapa'],
  ['todo9', 'todo', .25, 4e14, e => e.total >= 1e14, 'minis'],
  ['todo10', 'todo', .25, 1e17, e => e.total >= 3e16, 'dado'],
  ['todo11', 'todo', .5, 4e19, e => e.total >= 1e19, 'cetro'],
  ['aus1', 'aus', 1, 25e4, e => e.total >= 1e5, 'fogata'],
  ['aus2', 'aus', 2, 2e11, (e, m) => e.total >= 5e10 && m.has('aus1'), 'fogata'],
  ['gato1', 'gato', .25, 77777, e => e.gatos >= 3, 'gatito'],
  ['gato2', 'gato', .25, 777777777, e => e.gatos >= 35, 'gatito'],
  ['dura', 'dura', 1.5, 7777777, e => e.gatos >= 12, 'laud'],
  ['mision', 'mision', 2, 5e5, e => e.misiones >= 3, 'tablon'],
  ['fama1', 'fama', .01, 15e5, e => e.logros.length >= 12, 'cartel'],
  ['fama2', 'fama', .01, 9e8, e => e.logros.length >= 24, 'estrella'],
  ['fama3', 'fama', .02, 6e12, e => e.logros.length >= 36, 'medalla'],
  ['caoz1', 'caoz', .5, 3e15, e => PARTY.every(p => e.party[p.id] > 0), 'caoz'],
  ['caoz2', 'caoz', .5, 15e16, (e, m) => m.has('caoz1'), 'caoz'],
  ['caoz3', 'caoz', 1, 8e18, (e, m) => m.has('caoz2'), 'caoz'],
].map(([id, tipo, v, costo, si, icono]) => {
  const t = (T.mejoras || {})[id] || [];
  return { id, tipo, v, costo, si, icono, nombre: t[0] || id, chiste: t[1] || '' };
});
const ESP = Object.fromEntries(ESPECIALES.map(m => [m.id, m]));
const NIVELES = CONTRATOS.flatMap(c => c.niveles);
const NIV = Object.fromEntries(NIVELES.map(n => [n.id, n]));

function efectoDeMejora(m) {
  switch (m.tipo) {
    case 'clic': return 'Tus golpes valen el doble.';
    case 'mano': return `Cada golpe suma además el ${fmt(m.v * 100, 1)} % de tu oro por segundo.`;
    case 'todo': return `Toda la producción sube ${fmt(m.v * 100, 0)} %.`;
    case 'aus': return m.v === 1 ? 'Mientras no juegas se produce el 75 % durante 24 horas (antes, la mitad durante 12).' : 'Mientras no juegas se produce todo durante 48 horas.';
    case 'gato': return `El gato bailarín sale ${fmt(m.v * 100, 0)} % más seguido.`;
    case 'dura': return 'Lo que hace el gato bailarín dura 50 % más.';
    case 'mision': return 'Las misiones del tablón pagan el doble.';
    case 'fama': return `Cada logro suma ${fmt(m.v * 100, 0)} % más a la producción.`;
    case 'caoz':
      return m.id === 'caoz1' ? 'Producción +50 %. Desde ahora, a veces en lugar del gato sale un d20.'
        : m.id === 'caoz2' ? 'Producción +50 % y el d20 sale más seguido.' : 'Producción +100 % y el d20 sale todavía más.';
  }
  return '';
}

/* Logros. Cada uno: id, condición (texto), si(e, fecha, partida), secreto. Nombre y chiste vienen de los textos. */
const totalContratos = e => Object.values(e.edif).reduce((a, b) => a + b, 0);
const LOGROS_DEF = [
  ...[[1, 'o1', 'Gana tu primera moneda de oro.'], [1e3, 'o2', 'Gana 1,000 monedas de oro en la campaña.'],
    [1e5, 'o3', 'Gana cien mil monedas en la campaña.'], [1e7, 'o4', 'Gana diez millones de monedas en la campaña.'],
    [1e9, 'o5', 'Gana mil millones de monedas en la campaña.'], [1e11, 'o6', 'Gana cien mil millones de monedas en la campaña.'],
    [1e13, 'o7', 'Gana diez billones de monedas en la campaña.'], [1e15, 'o8', 'Gana mil billones de monedas en la campaña.'],
    [1e17, 'o9', 'Gana cien mil billones de monedas en la campaña.'], [1e19, 'o10', 'Gana diez trillones de monedas en la campaña.'],
    [1e21, 'o11', 'Gana mil trillones de monedas en la campaña.']].map(([n, id, c]) => [id, c, e => e.total >= n]),
  ...[[100, 'c1'], [1e3, 'c2'], [5e3, 'c3'], [2e4, 'c4'], [1e5, 'c5']].map(([n, id]) => [id, `Golpea el cofre ${numero(n)} veces.`, e => e.clics >= n]),
  ...[[10, 'b1'], [250, 'b2'], [2500, 'b3']].map(([n, id]) => [id, `Saca ${numero(n)} botines.`, e => e.botines >= n]),
  ...[[100, 's1'], [500, 's2'], [1000, 's3']].map(([n, id]) => [id, `Ten ${numero(n)} contrataciones en total.`, e => totalContratos(e) >= n]),
  ['t1', 'Ten al menos una de cada una de las 22 contrataciones.', e => IDS.every(id => e.edif[id] > 0)],
  ...CONTRATOS.map(c => [`x-${c.id}`, `Ten 25 ${c.varios}.`, e => (e.edif[c.id] || 0) >= 25, false, c.logro]),
  ['e1', 'Suma a alguien a la party.', e => Object.keys(e.party).length >= 1],
  ['e7', 'Suma a Petunia a la party.', e => e.party.petunia > 0],
  ['e8', 'Suma a Paco Patatas a la party.', e => e.party.paco > 0],
  ['e2', 'Suma a Gero: la party completa.', e => e.party.gero > 0],
  ['e3', 'Sube a alguien de la party al nivel 5.', e => Object.values(e.party).some(n => n >= 5)],
  ['e5', 'Sube a alguien de la party al nivel 10.', e => Object.values(e.party).some(n => n >= 10)],
  ['e4', 'Platica 50 veces con la party.', e => e.charlas >= 50],
  ['g1', 'Atrapa al gato bailarín.', e => e.gatos >= 1],
  ['g2', 'Atrapa 25 gatos bailarines.', e => e.gatos >= 25],
  ['g3', 'Atrapa 100 gatos bailarines.', e => e.gatos >= 100],
  ['i1', 'Acepta 10 ocurrencias de la party.', e => e.ideas >= 10],
  ['i2', 'Acepta 75 ocurrencias de la party.', e => e.ideas >= 75],
  ['n1', 'Cumple una misión del tablón.', e => e.misiones >= 1],
  ['n2', 'Cumple 20 misiones del tablón.', e => e.misiones >= 20],
  ['n3', 'Falla una misión.', e => e.fallas >= 1, true],
  ['l1', 'Lee 20 chismes distintos.', e => e.leidas.length >= 20],
  ['l2', 'Lee 80 chismes distintos.', e => e.leidas.length >= 80],
  ['d1', 'Tira el d20 por primera vez.', e => e.tiradas >= 1],
  ['d2', 'Saca un 20 natural.', e => e.dado.vistos.includes(20)],
  ['d3', 'Saca un 1 natural.', e => e.dado.vistos.includes(1)],
  ['d4', 'Saca un 10 exacto.', e => e.dado.vistos.includes(10)],
  ['d5', 'Saca tres 1 naturales en total.', e => e.dado.unos >= 3],
  ['d6', 'Saca tres 20 naturales en total.', e => e.dado.veintes >= 3],
  ['d7', 'Saca un 20 justo después de un 1.', e => e.dado.prota],
  ['d8', 'Tira el d20 50 veces.', e => e.tiradas >= 50],
  ['d9', 'Saca cada número del 1 al 20 al menos una vez.', e => e.dado.vistos.length >= 20],
  ['d10', 'Saca un 3.', e => e.dado.vistos.includes(3), true],
  ['d11', 'Que un buff de Talesyn anule una mala tirada.', e => e.dado.anuladas >= 1],
  ['d12', 'Pierde en una sola tirada más de lo que produces en diez minutos.', e => e.dado.tanque, true],
  ['k1', 'Compra «Caoz con todo».', e => e.mejoras.includes('caoz3'), true],
  ['r1', 'Empieza una campaña nueva.', e => e.campanas >= 1],
  ['r2', 'Empieza 5 campañas nuevas.', e => e.campanas >= 5],
  ['h1', 'Juega entre las 2 y las 5 de la mañana.', (e, f) => f.getHours() >= 2 && f.getHours() < 5, true],
  ['h2', 'Juega en domingo.', (e, f) => f.getDay() === 0, true],
  ['h3', 'Vuelve después de 8 horas o más.', e => e.regresos >= 1, true],
  ['x1', 'Deja el nombre del gremio en blanco.', e => e.huevos.includes('nombre'), true],
  ['x2', 'Llama al gremio «Los Gerocidas».', e => /^los gerocidas$/i.test((e.nombre || '').trim()), true],
  ['x3', 'Junta exactamente 107 monedas.', e => e.huevos.includes('107'), true],
  ['x4', 'Toca a Paco 10 veces seguidas en la guarida.', e => e.huevos.includes('paco'), true],
  ['x5', 'Toca a Gero 20 veces en la guarida.', e => e.huevos.includes('gero'), true],
  ['x6', 'Escribe «duende» en el juego.', e => e.huevos.includes('duende'), true],
  ['x7', 'Deja que un d20 se vaya sin tocarlo.', e => e.huevos.includes('dado'), true],
];
const LOGROS = LOGROS_DEF.map(([id, condicion, si, secreto, propio]) => {
  const t = propio || (T.logros || {})[id] || [];
  return { id, condicion, si, secreto: !!secreto, nombre: t[0] || id, chiste: t[1] || '' };
});

/* ---------- Azar ---------- */

const azar = Math.random;
const entre = (a, b) => a + azar() * (b - a);
const uno = arr => arr && arr.length ? arr[Math.floor(azar() * arr.length)] : '';
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }

/* ---------- Estado ---------- */

const CAMPOS = ['d', 'total', 'siempre', 'aMano', 'clics', 'botines', 'gatos', 'ideas', 'misiones', 'fallas', 'charlas',
  'regresos', 'fama', 'campanas', 'tiradas', 'avance', 'golpesAuto'];
function nuevoEstado(ahora) {
  return {
    v: 1, nombre: 'Tu gremio', d: 0, total: 0, siempre: 0, aMano: 0, clics: 0, botines: 0, gatos: 0, ideas: 0,
    misiones: 0, fallas: 0, charlas: 0, regresos: 0, fama: 0, campanas: 0, tiradas: 0, avance: 0, golpesAuto: 0,
    edif: {}, mejoras: [], party: {}, logros: [], leidas: [], bitacora: [], huevos: [],
    dado: { vistos: [], unos: 0, veintes: 0, ultima: 0, prota: false, anuladas: 0, tanque: false, perdida: 0, escudo: 0, ventaja: false },
    efectos: [], mision: null, cupon: false, guardado: false, sonido: false,
    citas: { gato: ahora + 75e3, idea: 0, nota: ahora + 180e3 }, ultimaIdea: '', primerGato: true, primeraMision: true,
    semilla: Math.floor(azar() * 1e9), inicio: ahora, visto: ahora, jugado: 0,
  };
}
function normalizar(x, ahora) {
  const e = nuevoEstado(ahora);
  if (!x || typeof x !== 'object') return e;
  for (const k of CAMPOS) if (typeof x[k] === 'number' && isFinite(x[k]) && x[k] >= 0) e[k] = x[k];
  for (const k of ['nombre']) if (typeof x[k] === 'string') e[k] = x[k].slice(0, 40);
  for (const k of ['cupon', 'guardado', 'sonido', 'primerGato', 'primeraMision']) if (typeof x[k] === 'boolean') e[k] = x[k];
  for (const k of ['semilla', 'inicio', 'visto', 'jugado']) if (typeof x[k] === 'number' && isFinite(x[k])) e[k] = x[k];
  if (x.edif && typeof x.edif === 'object') for (const id of IDS) if (Number.isFinite(x.edif[id]) && x.edif[id] >= 1) e.edif[id] = Math.min(1e4, Math.floor(x.edif[id]));
  if (x.party && typeof x.party === 'object') for (const p of PARTY) if (Number.isFinite(x.party[p.id]) && x.party[p.id] >= 1) e.party[p.id] = Math.min(NIVEL_MAX, Math.floor(x.party[p.id]));
  const ids = (arr, validos) => Array.isArray(arr) ? [...new Set(arr.filter(v => typeof v === 'string' && (!validos || validos.has(v))))] : [];
  e.mejoras = ids(x.mejoras, new Set([...ESPECIALES.map(m => m.id), ...NIVELES.map(n => n.id)]));
  e.logros = ids(x.logros, new Set(LOGROS.map(l => l.id)));
  const ch = T.chismes || {};
  e.leidas = ids(x.leidas).filter(v => { const m = /^([a-z]+)-(\d+)$/.exec(v); return m && Object.hasOwn(ch, m[1]) && +m[2] < ch[m[1]].length; }).slice(0, 5000);
  e.bitacora = ids(x.bitacora).filter(v => Object.hasOwn(T.historias || {}, v) || (v.startsWith('party-') && Object.hasOwn(P, v.slice(6))));
  e.huevos = ids(x.huevos, new Set(['nombre', '107', 'paco', 'gero', 'duende', 'dado']));
  e.ultimaIdea = typeof x.ultimaIdea === 'string' ? x.ultimaIdea : '';
  if (x.dado && typeof x.dado === 'object') {
    const d = x.dado;
    e.dado.vistos = Array.isArray(d.vistos) ? [...new Set(d.vistos.filter(n => Number.isInteger(n) && n >= 1 && n <= 20))] : [];
    for (const k of ['unos', 'veintes', 'ultima', 'anuladas', 'perdida', 'escudo']) if (Number.isFinite(d[k]) && d[k] >= 0) e.dado[k] = d[k];
    for (const k of ['prota', 'tanque', 'ventaja']) if (typeof d[k] === 'boolean') e.dado[k] = d[k];
  }
  const ref = Math.max(ahora, e.visto), RANGO = { prod: [1, 30], clic: [1, 30], auto: [0, 20], precio: [0.2, 1], bloqueo: [1, 1] };
  if (Array.isArray(x.efectos)) e.efectos = x.efectos.filter(f => f && typeof f.id === 'string' && Object.hasOwn(RANGO, f.tipo)
      && Number.isFinite(f.x) && f.x >= RANGO[f.tipo][0] && f.x <= RANGO[f.tipo][1]
      && Number.isFinite(f.ini) && Number.isFinite(f.fin) && f.ini <= f.fin && f.fin <= ref + 120e3)
    .slice(0, 30).map(f => ({ id: f.id, tipo: f.tipo, x: f.x, ini: f.ini, fin: f.fin, nombre: typeof f.nombre === 'string' ? f.nombre : '', icono: typeof f.icono === 'string' ? f.icono : '' }));
  const m = x.mision;
  if (m && typeof m === 'object' && ['clics', 'botines', 'compras', 'charlas'].includes(m.tipo) && m.empezada === true
      && [m.meta, m.llevas, m.inicio, m.fin].every(Number.isFinite) && m.meta > 0 && m.inicio < m.fin && m.fin <= ref + 120e3)
    e.mision = { tipo: m.tipo, meta: m.meta, llevas: Math.max(0, Math.min(m.meta, m.llevas)), inicio: m.inicio, fin: m.fin, empezada: true, cliente: Number.isInteger(m.cliente) && m.cliente >= 0 ? m.cliente : 0 };
  if (x.citas && typeof x.citas === 'object') for (const k of ['gato', 'idea', 'nota']) if (Number.isFinite(x.citas[k])) e.citas[k] = Math.min(x.citas[k], ref + 600e3);
  return e;
}

/* ---------- Partida ---------- */

const AUSENCIA = 600;        // segundos sin ticks que ya cuentan como ausencia
const GOLPES_BOTIN = 20;
const FAMA_BASE = 1e16;      // oro de toda la vida por cada punto de fama, al cubo

class Partida {
  constructor(datos, ahora = Date.now()) {
    this.e = normalizar(datos, ahora);
    this.m = new Set(this.e.mejoras);
    this.restoAuto = 0;
    this.eventos = [];       // lo que la interfaz debe mostrar: avisos, historias, logros
    this.aparecidos = { gato: null, idea: null, nota: null, d20: null };
    this.lluvia = [];
    this.calcular();
  }

  avisar(tipo, datos) { this.eventos.push({ tipo, ...datos }); }
  sacar() { const ev = this.eventos; this.eventos = []; return ev; }

  nivel(id) { return this.e.party[id] || 0; }
  tamParty() { return Object.keys(this.e.party).length; }
  por(tipo) { let x = 1; for (const m of ESPECIALES) if (m.tipo === tipo && this.m.has(m.id)) x *= tipo === 'clic' || tipo === 'dura' || tipo === 'mision' ? m.v : 1 + m.v; return x; }
  mas(tipo) { let x = 0; for (const m of ESPECIALES) if (m.tipo === tipo && this.m.has(m.id)) x += m.v; return x; }
  caoz() { return ['caoz1', 'caoz2', 'caoz3'].filter(id => this.m.has(id)).length; }
  dadoActivo() { return this.caoz() > 0 && !this.e.guardado; }

  /* Multiplicadores fijos: se recalculan al comprar o al ganar logros. */
  calcular() {
    const e = this.e;
    const mult = this.por('todo') * this.por('caoz') * (1 + e.logros.length * (0.01 + this.mas('fama'))) * (1 + e.fama * 0.05)
      * (1 + this.nivel('petunia') * 0.1) * (1 + this.nivel('gero') * 0.02 * this.tamParty());
    this.mult = mult;
    this.porContrato = {};
    let base = 0;
    for (const c of CONTRATOS) {
      const dobles = c.niveles.filter(n => this.m.has(n.id)).length;
      const imp = c.impulsa ? 1 + this.nivel(c.impulsa) * 0.4 : 1;
      const uno = c.da * 2 ** dobles * imp * mult;
      this.porContrato[c.id] = uno;
      base += uno * (e.edif[c.id] || 0);
    }
    this.base = base;
    this.clicBase = this.por('clic');
    this.mano = this.mas('mano');
  }

  efectosActivos(t) { return this.e.efectos.filter(f => (f.ini || 0) <= t && f.fin > t); }
  factor(tipo, t) { let x = 1; for (const f of this.efectosActivos(t)) if (f.tipo === tipo) x *= f.x; return x; }
  porSegundo(t = Date.now()) { return this.base * this.factor('prod', t); }
  porClic(t = Date.now()) { return (this.clicBase + this.mano * this.porSegundo(t)) * this.factor('clic', t); }
  clicLimpio() { return this.clicBase + this.mano * this.base; }
  rebaja(t = Date.now()) { return this.factor('precio', t) * (this.e.cupon ? 0.5 : 1); }
  bloqueado(t = Date.now()) { return this.efectosActivos(t).some(f => f.tipo === 'bloqueo'); }

  ganar(n, aMano) {
    if (!(n > 0)) return;
    const e = this.e;
    e.d += n; e.total += n; e.siempre += n;
    if (aMano) e.aMano += n;
  }
  gastar(n) { this.e.d = Math.max(0, this.e.d - n); }

  /* Un efecto con tiempo. Si ya hay uno igual activo, se reemplaza por el nuevo. */
  efecto(f, ahora = Date.now()) {
    const ini = f.ini || ahora, fin = ini + f.dura * 1000;
    const activo = this.e.efectos.find(x => x.id === f.id && x.fin > ahora);
    if (activo && (f.tipo === 'precio' ? activo.x < f.x : activo.x > f.x)) { activo.fin = Math.max(activo.fin, fin); return; }
    this.e.efectos = this.e.efectos.filter(x => x.id !== f.id || x.fin <= ahora);
    this.e.efectos.push({ id: f.id, tipo: f.tipo, x: f.x, ini, fin, nombre: f.nombre || '', icono: f.icono || '' });
  }

  /* ---------- Tiempo ---------- */

  tick(ahora = Date.now(), fecha) {
    const e = this.e;
    const dt = (ahora - e.visto) / 1000;
    if (dt <= 0) { if (dt < -60) this.correr(ahora - e.visto); e.visto = ahora; return; }
    if (dt > AUSENCIA) this.ausencia(dt, ahora);
    else { this.integrar(e.visto, ahora); e.jugado += dt; }
    e.visto = ahora;
    const antes = e.efectos.length;
    e.efectos = e.efectos.filter(f => f.fin > ahora);
    if (e.efectos.length !== antes) this.avisar('efectos', {});
    this.citas(ahora);
    if (e.mision && e.mision.empezada && ahora >= e.mision.fin) this.fallarMision();
    this.lluvia = this.lluvia.filter(g => g.fin > ahora);
    if (Math.floor(e.d) === 107 && !e.huevos.includes('107')) e.huevos.push('107');
    this.premiar(fecha || new Date(ahora));
  }

  correr(d) {
    const e = this.e, c = e.citas, a = this.aparecidos;
    for (const f of e.efectos) { f.ini += d; f.fin += d; }
    if (e.mision) { e.mision.inicio += d; e.mision.fin += d; }
    for (const k of ['gato', 'idea', 'nota']) if (c[k]) c[k] += d;
    for (const k in a) if (a[k]) a[k].fin += d;
    for (const g of this.lluvia) { g.sale += d; g.fin += d; }
  }

  integrar(t0, t1) {
    const cortes = new Set([t0, t1]);
    for (const f of this.e.efectos) { if (f.ini > t0 && f.ini < t1) cortes.add(f.ini); if (f.fin > t0 && f.fin < t1) cortes.add(f.fin); }
    const puntos = [...cortes].sort((a, b) => a - b);
    for (let i = 0; i < puntos.length - 1; i++) {
      const a = puntos[i], b = puntos[i + 1], s = (b - a) / 1000, mitad = (a + b) / 2;
      this.ganar(this.porSegundo(mitad) * s, false);
      let auto = 0;
      for (const f of this.efectosActivos(mitad)) if (f.tipo === 'auto') auto += f.x;
      if (auto) {
        this.restoAuto += auto * s;
        while (this.restoAuto >= 1) { this.restoAuto--; this.golpe(true, mitad); }
      }
    }
  }

  /* Lo que se produce mientras no se juega: los primeros diez minutos, completos y con los efectos que seguían activos;
     el resto, a la mitad y hasta 12 horas, o más con las mejoras de descanso. */
  ausencia(dt, ahora) {
    const e = this.e, antes = e.total;
    const [parte, horas] = this.m.has('aus2') ? [1, 48] : this.m.has('aus1') ? [0.75, 24] : [0.5, 12];
    this.integrar(e.visto, e.visto + AUSENCIA * 1000);
    this.ganar(this.base * Math.max(0, Math.min(dt, horas * 3600) - AUSENCIA) * parte, false);
    const oro = e.total - antes;
    if (dt >= 8 * 3600) e.regresos++;
    /* Los efectos y apariciones que vencieron en la ausencia se descartan; las citas se reagendan. */
    e.efectos = e.efectos.filter(f => f.fin > ahora);
    if (e.mision && e.mision.empezada) e.mision = null;
    this.aparecidos = { gato: null, idea: null, nota: null, d20: null };
    this.agendar(ahora, 0.3, 1, 0.5);
    if (oro > 0) {
      this.avisar('ausencia', { oro, segundos: dt, parte, horas });
      this.historia('regreso');
    }
  }

  agendar(ahora, g = 1, i = 1, n = 1) {
    const c = this.e.citas;
    c.gato = ahora + this.esperaGato() * g;
    c.idea = this.tamParty() ? ahora + entre(80, 150) * 1000 / (1 + this.tamParty() * 0.05) * i : 0;
    c.nota = ahora + entre(220, 380) * 1000 / (1 + this.nivel('talesyn') * 0.06) * n;
  }
  esperaGato() { return entre(90, 210) * 1000 / (1 + this.mas('gato') + this.nivel('paco') * 0.08); }

  citas(ahora) {
    const e = this.e, c = e.citas, a = this.aparecidos;
    /* El gato (o el d20) */
    if (a.gato && ahora >= a.gato.fin) { a.gato = null; this.avisar('se-fue', { que: 'gato' }); }
    if (a.d20 && ahora >= a.d20.fin) {
      a.d20 = null;
      if (!e.huevos.includes('dado')) e.huevos.push('dado');
      this.avisar('se-fue', { que: 'd20' });
    }
    if (!a.gato && !a.d20 && ahora >= c.gato) {
      if (e.total >= 60) {
        const prob = [0, 0.3, 0.4, 0.5][this.caoz()];
        if (this.dadoActivo() && azar() < prob) a.d20 = { fin: ahora + 14e3, x: azar(), y: azar() };
        else a.gato = { fin: ahora + 14e3, x: azar(), y: azar() };
        this.avisar('aparece', { que: a.d20 ? 'd20' : 'gato' });
      }
      c.gato = ahora + this.esperaGato();
    }
    /* La ocurrencia de alguien de la party */
    if (a.idea && ahora >= a.idea.fin) { a.idea = null; this.avisar('se-fue', { que: 'idea' }); }
    if (this.tamParty() && !a.idea && c.idea && ahora >= c.idea) {
      if (!this.bloqueado(ahora) && !e.mision) {
        const quienes = PARTY.filter(p => e.party[p.id] && p.id !== e.ultimaIdea);
        const p = uno(quienes.length ? quienes : PARTY.filter(p => e.party[p.id]));
        if (p) { a.idea = { id: p.id, fin: ahora + 16e3 }; e.ultimaIdea = p.id; this.avisar('aparece', { que: 'idea', id: p.id }); }
      }
      c.idea = ahora + entre(80, 150) * 1000 / (1 + this.tamParty() * 0.05);
    }
    /* La nota del tablón */
    if (a.nota && ahora >= a.nota.fin) { a.nota = null; this.avisar('se-fue', { que: 'nota' }); }
    if (!a.nota && !e.mision && ahora >= c.nota) {
      if (e.total >= 400) {
        const tipos = ['clics', 'botines', 'compras'];
        if (this.tamParty() >= 3) tipos.push('charlas');
        const tipo = e.primeraMision ? 'botines' : uno(tipos);
        a.nota = { tipo, fin: ahora + 22e3, cliente: Math.floor(azar() * 1000) };
        this.avisar('aparece', { que: 'nota' });
      }
      c.nota = ahora + entre(220, 380) * 1000 / (1 + this.nivel('talesyn') * 0.06);
    }
  }

  /* ---------- Golpes ---------- */

  golpe(auto = false, t = Date.now()) {
    const e = this.e;
    if (this.bloqueado(t)) return { bloqueado: true };
    let v = this.porClic(t), doble = false;
    const m = this.nivel('machete');
    if (m && azar() < 0.10 + 0.05 * m) { v *= 2; doble = true; }
    this.ganar(v, true);
    if (auto) e.golpesAuto++; else e.clics++;
    let botin = null;
    e.avance++;
    if (e.avance >= GOLPES_BOTIN) { e.avance = 0; botin = this.sacarBotin(t); }
    this.progreso('clics', 1);
    if (!auto && e.clics === 1) this.historia('primer-clic');
    return { v, doble, botin, auto };
  }

  sacarBotin(t) {
    const e = this.e;
    e.botines++;
    const oro = 8 * this.porClic(t);
    this.ganar(oro, true);
    const lista = T.botin || [];
    let i = Math.floor(azar() * Math.max(1, lista.length));
    if (lista.length > 1 && i === this.ultimoBotin) i = (i + 1) % lista.length;
    this.ultimoBotin = i;
    this.progreso('botines', 1);
    if (e.botines === 1) this.historia('primer-botin');
    return { oro, item: lista[i] || { nombre: 'Un botín', chiste: '', icono: 'moneda' }, mimico: azar() < 0.04 };
  }

  /* ---------- Precios y compras ---------- */

  precio(id, n = 1, t = Date.now()) {
    const c = C[id], tiene = this.e.edif[id] || 0;
    return Math.ceil(c.costo * 1.15 ** tiene * (1.15 ** n - 1) / 0.15 * this.rebaja(t));
  }
  alcanza(id, t = Date.now()) {
    const c = C[id], tiene = this.e.edif[id] || 0;
    const uno = c.costo * 1.15 ** tiene * this.rebaja(t);
    const n = Math.floor(Math.log(1 + this.e.d * 0.15 / uno) / Math.log(1.15));
    return Math.max(0, this.precio(id, n, t) > this.e.d ? n - 1 : n);
  }
  contratar(id, n = 1, ahora = Date.now()) {
    const e = this.e, c = C[id];
    if (!c || !(n >= 1)) return null;
    const precio = this.precio(id, n, ahora);
    if (e.d < precio) return null;
    this.gastar(precio);
    const tenia = e.edif[id] || 0;
    let gratis = 0, devuelto = 0;
    const lad = this.nivel('mohamed');
    if (lad) {
      const p = 0.02 + 0.02 * lad, reb = this.rebaja(ahora);
      for (let k = 0; k < n; k++) if (azar() < p) { gratis++; devuelto += Math.ceil(c.costo * 1.15 ** (tenia + k) * reb); }
      if (devuelto) e.d += devuelto;
    }
    e.edif[id] = tenia + n;
    if (e.cupon) e.cupon = false;
    this.progreso('compras', n);
    this.calcular();
    if (totalContratos(e) === n && tenia === 0) this.historia('primera-contratacion');
    if (IDS.every(x => e.edif[x] > 0)) this.historia('todas');
    return { n, precio, gratis, devuelto };
  }

  mejorasDisponibles() {
    const e = this.e;
    const lista = [];
    for (const n of NIVELES) if (!this.m.has(n.id) && (e.edif[n.contrato] || 0) >= n.n) lista.push(n);
    for (const m of ESPECIALES) if (!this.m.has(m.id) && m.si(e, this.m)) lista.push(m);
    return lista.sort((a, b) => a.costo - b.costo);
  }
  precioMejora(id, t = Date.now()) { const m = ESP[id] || NIV[id]; return Math.ceil(m.costo * this.rebaja(t)); }
  comprarMejora(id, ahora = Date.now()) {
    const e = this.e, m = ESP[id] || NIV[id];
    if (!m || this.m.has(id)) return null;
    if (ESP[id] && !m.si(e, this.m)) return null;
    if (NIV[id] && (e.edif[m.contrato] || 0) < m.n) return null;
    const precio = this.precioMejora(id, ahora);
    if (e.d < precio) return null;
    this.gastar(precio);
    this.m.add(id); e.mejoras.push(id);
    if (e.cupon) e.cupon = false;
    this.progreso('compras', 1);
    this.calcular();
    if (id === 'caoz1') { this.historia('caoz1'); e.citas.gato = Math.min(e.citas.gato, ahora + 20e3); }
    if (id === 'caoz3') { this.historia('caoz3'); this.historia('epilogo'); }
    return { precio };
  }

  precioParty(id) { const p = P[id]; return Math.ceil(p.costo * 9 ** this.nivel(id)); }
  /* La party se ve en orden: cada quien aparece cuando ya conoces al anterior y llevas cerca de su precio. */
  partyVisible() {
    const e = this.e, vis = [];
    for (const p of PARTY) {
      if (e.party[p.id]) { vis.push(p); continue; }
      if (e.siempre >= p.costo * 0.15 || e.total >= p.costo * 0.15) vis.push(p);
      break;
    }
    return vis;
  }
  subirParty(id, ahora = Date.now()) {
    const e = this.e, p = P[id];
    if (!p) return null;
    const n = this.nivel(id);
    if (n >= NIVEL_MAX) return null;
    if (!n && PARTY[p.i - 1] && !e.party[PARTY[p.i - 1].id]) return null;
    const precio = this.precioParty(id);
    if (e.d < precio) return null;
    this.gastar(precio);
    e.party[id] = n + 1;
    this.calcular();
    if (!n) {
      if (this.tamParty() === 1) e.citas.idea = ahora + 25e3;
      this.historia('party-' + id, p.llegada);
    }
    return { precio, nivel: n + 1, nuevo: !n };
  }

  /* ---------- El gato bailarín ---------- */

  tocarGato(ahora = Date.now()) {
    const e = this.e;
    if (!this.aparecidos.gato) return null;
    this.aparecidos.gato = null;
    e.gatos++;
    const dura = this.por('dura');
    let r;
    const tira = azar();
    const tipo = e.primerGato ? 'frenesi' : tira < 0.42 ? 'frenesi' : tira < 0.74 ? 'botin' : tira < 0.87 ? 'garras' : 'lluvia';
    e.primerGato = false;
    if (tipo === 'frenesi') { this.efecto({ id: 'gato-frenesi', tipo: 'prod', x: 7, dura: 45 * dura, nombre: 'El gato baila', icono: 'gatito' }, ahora); r = {}; }
    else if (tipo === 'botin') {
      const oro = Math.max(15 + this.base * 90, Math.min(e.d * 0.15, this.base * 900));
      this.ganar(oro, false); r = { oro };
    } else if (tipo === 'garras') { this.efecto({ id: 'gato-garras', tipo: 'clic', x: 15, dura: 12 * dura, nombre: 'Gato con garras', icono: 'gatito' }, ahora); r = {}; }
    else {
      const valor = 5 + this.base * 12;
      for (let k = 0; k < 16; k++) this.lluvia.push({ id: `${ahora}-${k}`, valor, sale: ahora + k * 700, fin: ahora + k * 700 + 3500, x: azar() });
      r = { monedas: 16 };
    }
    if (e.gatos === 1) this.historia('primer-gato');
    return { tipo, ...r };
  }
  tocarMoneda(id) {
    const i = this.lluvia.findIndex(g => g.id === id);
    if (i < 0) return null;
    const [g] = this.lluvia.splice(i, 1);
    this.ganar(g.valor, false);
    return { oro: g.valor };
  }

  /* ---------- Ocurrencias de la party ---------- */

  aceptarIdea(ahora = Date.now()) {
    const e = this.e, a = this.aparecidos.idea;
    if (!a) return null;
    this.aparecidos.idea = null;
    e.ideas++;
    const n = this.nivel(a.id), t = 1 + (n - 1) * 0.06;
    const nombre = P[a.id].nombre;
    let r = {};
    switch (a.id) {
      case 'machete': r.oro = 30 + this.base * 120 * t; this.ganar(r.oro, false); break;
      case 'mohamed': e.cupon = true; break;
      case 'rafaela': this.efecto({ id: 'idea-rafaela', tipo: 'clic', x: 10, dura: 15 * t, nombre, icono: 'party:rafaela' }, ahora); break;
      case 'adreida': this.efecto({ id: 'idea-adreida', tipo: 'auto', x: 12, dura: 15 * t, nombre: 'Adreidos', icono: 'party:adreida' }, ahora); break;
      case 'fender': this.efecto({ id: 'idea-fender', tipo: 'precio', x: 0.7, dura: 25 * t, nombre, icono: 'party:fender' }, ahora); break;
      case 'talesyn': r.oro = Math.max(60, this.base * 240 * t); this.ganar(r.oro, false); break;
      case 'petunia': this.efecto({ id: 'idea-petunia', tipo: 'prod', x: 4, dura: 25 * t, nombre, icono: 'party:petunia' }, ahora); break;
      case 'paco': r = this.formaSalvaje(t, ahora); break;
      case 'gero':
        this.efecto({ id: 'idea-gero-pausa', tipo: 'bloqueo', x: 1, dura: 6, nombre: 'Pausa del DM', icono: 'party:gero' }, ahora);
        this.efecto({ id: 'idea-gero', tipo: 'prod', x: 8, ini: ahora + 6000, dura: 30 * t, nombre: 'Encuentro épico', icono: 'party:gero' }, ahora);
        break;
    }
    return { id: a.id, ...r };
  }
  /* Paco tira un d20 para su forma salvaje. */
  formaSalvaje(t, ahora) {
    const d = 1 + Math.floor(azar() * 20);
    let forma;
    if (d <= 5) { forma = 'cucaracha'; const oro = 10 + this.base * 10 * t; this.ganar(oro, false); return { d, forma, oro }; }
    if (d <= 10) { forma = 'panda'; this.efecto({ id: 'paco-panda', tipo: 'clic', x: 20, dura: 12 * t, nombre: 'Panda capoeirista', icono: 'party:paco' }, ahora); }
    else if (d <= 13) { forma = 'rata'; this.efecto({ id: 'paco-rata', tipo: 'precio', x: 0.7, dura: 25 * t, nombre: 'Rata francesa', icono: 'party:paco' }, ahora); }
    else if (d <= 16) {
      if (azar() < 0.5) { forma = 'coyote'; this.efecto({ id: 'paco-coyote', tipo: 'prod', x: 8, dura: 20 * t, nombre: 'Coyote con dinamita', icono: 'party:paco' }, ahora); }
      else forma = 'coyotemal';
    } else if (d <= 19) { forma = 'aguila'; this.efecto({ id: 'paco-aguila', tipo: 'prod', x: 4, dura: 25 * t, nombre: 'Águila galante', icono: 'party:paco' }, ahora); }
    else { forma = 'quetzal'; const oro = Math.max(100, this.base * 360 * t); this.ganar(oro, false); return { d, forma, oro }; }
    return { d, forma };
  }

  /* ---------- Misiones del tablón ---------- */

  aceptarNota(ahora = Date.now()) {
    const e = this.e, a = this.aparecidos.nota;
    if (!a || e.mision) return null;
    this.aparecidos.nota = null;
    const def = { clics: [100, 40], botines: [4, 45], compras: [5, 50], charlas: [4, 30] }[a.tipo];
    e.mision = { tipo: a.tipo, meta: def[0], llevas: 0, inicio: ahora, fin: ahora + def[1] * 1000, empezada: true, cliente: a.cliente };
    e.primeraMision = false;
    return e.mision;
  }
  progreso(tipo, n) {
    const e = this.e, m = e.mision;
    if (!m || !m.empezada || m.tipo !== tipo) return;
    m.llevas = Math.min(m.meta, m.llevas + n);
    if (m.llevas >= m.meta) this.cumplirMision();
  }
  pagoMision() { return (60 * this.clicLimpio() + this.base * 100) * (1 + this.nivel('talesyn') * 0.25) * this.por('mision'); }
  cumplirMision() {
    const e = this.e;
    const oro = this.pagoMision();
    this.ganar(oro, false);
    e.misiones++;
    e.mision = null;
    this.avisar('mision', { ok: true, oro });
    if (e.misiones === 1) this.historia('primera-mision');
  }
  fallarMision() {
    this.e.fallas++;
    this.e.mision = null;
    this.avisar('mision', { ok: false });
  }
  charlar(id) {
    const e = this.e;
    if (!e.party[id]) return null;
    e.charlas++;
    this.progreso('charlas', 1);
    return { frase: uno(P[id].frases) };
  }

  /* ---------- El d20 dorado ---------- */

  /* Los buffs de la party en el d20, del 11 (Machete) al 19 (Gero). k es 2 con el 20 natural: la regla de la casa duplica. */
  buff(id, k, ahora) {
    const p = P[id], nombre = (p.d20 && p.d20[0]) || p.nombre, icono = 'party:' + id;
    const ef = (tipo, x, dura) => this.efecto({ id: 'd20-' + id, tipo, x, dura, nombre, icono }, ahora);
    const r = { id, k };
    switch (id) {
      case 'machete': ef('clic', 10 * k, 20); break;
      case 'mohamed': r.oro = Math.max(60, this.base * 150) * k; this.ganar(r.oro, false); break;
      case 'rafaela': {
        const ultima = this.e.dado.perdida;
        r.oro = ultima > 0 ? ultima * 2 * k : Math.max(60, this.base * 120) * k;
        r.cura = ultima > 0;
        this.e.dado.perdida = 0;
        this.ganar(r.oro, false);
        break;
      }
      case 'adreida': ef('prod', 4 * k, 40); break;
      case 'fender': ef('precio', k > 1 ? 0.25 : 0.5, 30); break;
      case 'talesyn': this.e.dado.escudo += 2 * k; ef('prod', 3 * k, 30); r.escudo = this.e.dado.escudo; break;
      case 'petunia': ef('prod', 7 * k, 45); break;
      case 'paco': {
        const valor = Math.max(8, this.base * 20) * k;
        for (let j = 0; j < 16; j++) this.lluvia.push({ id: `${ahora}-h${j}`, valor, sale: ahora + 600 + j * 500, fin: ahora + 600 + j * 500 + 3500, x: azar(), halcon: true });
        r.monedas = 16;
        break;
      }
      case 'gero': ef('prod', 11 * k, 30); break;
    }
    return r;
  }
  tirarD20(ahora = Date.now()) {
    const e = this.e, dd = e.dado;
    if (!this.aparecidos.d20) return null;
    this.aparecidos.d20 = null;
    const lanzar = () => 1 + Math.floor(azar() * 20);
    let dados = [lanzar()];
    if (dd.ventaja) { dados.push(lanzar()); dd.ventaja = false; }
    let r = Math.max(...dados);
    const res = { dados: [...dados], natural: r };
    if (r <= 9 && dd.escudo > 0) {
      dd.escudo--; dd.anuladas++;
      res.anulada = r;
      r = lanzar();
      res.dados.push(r);
    }
    e.tiradas++;
    if (!dd.vistos.includes(r)) dd.vistos.push(r);
    if (r === 1) dd.unos++;
    if (r === 20) { dd.veintes++; if (dd.ultima === 1) dd.prota = true; }
    dd.ultima = r;
    res.r = r;
    if (r <= 9) {
      const pct = r === 1 ? 0.10 : (10 - r) / 100;
      const oro = Math.floor(e.d * pct);
      this.gastar(oro);
      dd.perdida = oro;
      if (oro > this.base * 600 && this.base > 0) dd.tanque = true;
      Object.assign(res, { tipo: r === 1 ? 'pifia' : 'mala', oro, pct });
    } else if (r === 10) {
      const v = uno(['ventaja', 'otra', 'mitad']);
      res.tipo = 'diez'; res.variante = v;
      if (v === 'ventaja') dd.ventaja = true;
      else if (v === 'otra') this.aparecidos.d20 = { fin: ahora + 14e3, x: azar(), y: azar(), otra: true };
      else {
        const q = uno(PARTY);
        res.buff = this.buffMitad(q.id, ahora);
      }
    } else if (r < 20) {
      res.tipo = 'buff';
      res.buff = this.buff(PARTY[r - 11].id, 1, ahora);
    } else {
      res.tipo = 'critico';
      res.buff = this.buff(uno(PARTY).id, 2, ahora);
    }
    if (e.tiradas === 1) this.historia('primera-tirada');
    if (r === 20) this.historia('primer-20');
    if (r === 1) this.historia('primer-1');
    return res;
  }
  /* «De 10 para arriba»: el buff de alguien, a medias. */
  buffMitad(id, ahora) {
    const p = P[id], nombre = ((p.d20 && p.d20[0]) || p.nombre) + ' (a medias)', icono = 'party:' + id;
    const ef = (tipo, x, dura) => this.efecto({ id: 'd20-' + id, tipo, x, dura, nombre, icono }, ahora);
    const r = { id, k: 0.5 };
    switch (id) {
      case 'machete': ef('clic', 5, 20); break;
      case 'mohamed': case 'rafaela': r.oro = Math.max(30, this.base * 60); this.ganar(r.oro, false); break;
      case 'adreida': ef('prod', 2, 40); break;
      case 'fender': ef('precio', 0.75, 30); break;
      case 'talesyn': this.e.dado.escudo += 1; r.escudo = this.e.dado.escudo; break;
      case 'petunia': ef('prod', 3, 45); break;
      case 'paco': r.oro = Math.max(30, this.base * 80); this.ganar(r.oro, false); break;
      case 'gero': ef('prod', 5, 30); break;
    }
    return r;
  }

  /* ---------- Fama y campañas nuevas ---------- */

  famaNueva() { return Math.max(0, Math.floor(Math.cbrt(this.e.siempre / FAMA_BASE)) - this.e.fama); }
  famaSiguiente() { const f = this.e.fama + this.famaNueva() + 1; return f ** 3 * FAMA_BASE; }
  campanaNueva(ahora = Date.now()) {
    const e = this.e, gana = this.famaNueva();
    if (gana < 1) return null;
    e.fama += gana; e.campanas++;
    e.d = 0; e.total = 0; e.aMano = 0; e.avance = 0; e.edif = {}; e.mejoras = []; this.m = new Set();
    for (const id of Object.keys(e.party)) e.party[id] = 1;
    e.efectos = []; e.mision = null; e.cupon = false; e.guardado = false;
    e.dado.escudo = 0; e.dado.ventaja = false; e.dado.perdida = 0;
    e.primerGato = true;
    this.aparecidos = { gato: null, idea: null, nota: null, d20: null };
    this.lluvia = [];
    this.agendar(ahora, 0.5, 1, 0.5);
    this.calcular();
    this.historia('campana');
    return { gana };
  }

  /* ---------- Logros e historias ---------- */

  premiar(fecha = new Date()) {
    const e = this.e;
    const tenia = new Set(e.logros);
    let nuevos = 0;
    for (const l of LOGROS) {
      if (tenia.has(l.id)) continue;
      let ok = false;
      try { ok = l.si(e, fecha, this); } catch (err) { ok = false; }
      if (ok) { e.logros.push(l.id); nuevos++; this.avisar('logro', { id: l.id }); }
    }
    if (nuevos) this.calcular();
    if (e.total >= 1000) this.historia('oro-mil');
    const vis = this.partyVisible();
    const sig = vis[vis.length - 1];
    if (sig && !e.party[sig.id]) {
      if (sig.id === 'paco') this.historia('antes-paco');
      if (sig.id === 'gero') this.historia('antes-gero');
    }
  }
  historia(id, texto) {
    const e = this.e;
    if (e.bitacora.includes(id)) return;
    const t = texto || (T.historias || {})[id];
    if (!t) return;
    e.bitacora.push(id);
    this.avisar('historia', { id, texto: t });
  }
  huevo(id) {
    if (this.e.huevos.includes(id)) return false;
    this.e.huevos.push(id);
    this.premiar();
    return true;
  }

  /* ---------- Guardar ---------- */

  guardar() {
    const e = this.e;
    e.mejoras = [...this.m];
    return JSON.parse(JSON.stringify(e));
  }
}

/* Código para llevar la partida a otro navegador. */
const PREFIJO = 'CAOZ1.';
function exportar(e) {
  const json = JSON.stringify(e);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return PREFIJO + btoa(bin);
}
function importar(codigo) {
  const c = String(codigo || '').trim().replace(/\s+/g, '');
  if (!c.startsWith(PREFIJO)) return null;
  try {
    const bin = atob(c.slice(PREFIJO.length));
    const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
    const x = JSON.parse(new TextDecoder().decode(bytes));
    return x && typeof x === 'object' && typeof x.d === 'number' ? x : null;
  } catch (err) { return null; }
}

raiz.CLIC = {
  Partida, numero, dosCifras, talento, efectoDeMejora, hash, uno, exportar, importar, nuevoEstado, normalizar, totalContratos,
  CONTRATOS, C, PARTY, P, ESPECIALES, ESP, NIVELES, NIV, LOGROS, IMPULSO, NIVEL_MAX, GOLPES_BOTIN, UMBRALES, FAMA_BASE, IDS,
};
})(typeof window !== 'undefined' ? window : globalThis);
