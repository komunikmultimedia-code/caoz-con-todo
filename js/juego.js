/* Clic Con Todo · la pantalla del minijuego escondido de Caoz Con Todo.
   Usa el motor (juego-motor.js), los textos (juego-textos.js) y la hoja de sprites que dibuja juego-sprites.js.
   Guarda en localStorage con try/catch y se recupera de una recarga con claude.hot. */
(function () {
'use strict';
const raiz = document.querySelector('[data-juego]');
if (!raiz || !window.CLIC) return;
const K = window.CLIC, T = window.CLIC_T || {}, S = window.CAOZ_SPRITES;
const { Partida, numero, C, P, PARTY, CONTRATOS, ESP, NIV, LOGROS, NIVEL_MAX, GOLPES_BOTIN, FAMA_BASE, IDS } = K;

const $ = (s, r = raiz) => r.querySelector(s);
const $$ = (s, r = raiz) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const angosto = () => matchMedia('(max-width: 62.5em)').matches;
const n = x => numero(x);
const nd = x => numero(x, true);
const uno = K.uno;
const lista = x => Array.isArray(x) ? x : [];

/* ---------- Guardado local ---------- */

const CLAVE = 'caoz-juego:';
const leer = k => { try { const v = localStorage.getItem(CLAVE + k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } };
const escribir = (k, v) => { try { localStorage.setItem(CLAVE + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const quitar = k => { try { localStorage.removeItem(CLAVE + k); } catch (e) { /* sin almacenamiento */ } };
const partidas = () => lista(leer('lista')).filter(x => x && typeof x.id === 'string');
const MAX_PARTIDAS = 12;
let sinGuardarAvisado = false;
const nuevaId = () => Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
const pestanaId = nuevaId();
const pestanaDesde = Date.now();

/* ---------- Sprites ---------- */

let MAPA = {};
function prepararSprites() {
  try {
    const h = S && S.hoja();
    if (!h) return;
    MAPA = h.mapa;
    document.documentElement.style.setProperty('--hoja', `url("${h.url}")`);
    document.documentElement.style.setProperty('--hw', String(h.ancho));
  } catch (e) { console.warn('Clic Con Todo: no se pudo dibujar la hoja de sprites', e); }
}
function spr(id, z = 2, cls = '') {
  const m = MAPA[id];
  if (!m) return `<i class="spr spr-falta ${cls}" style="--z:${z}" aria-hidden="true"></i>`;
  return `<i class="spr ${cls}" style="--x:${m[0]};--y:${m[1]};--w:${m[2]};--h:${m[3]};--z:${z}" aria-hidden="true"></i>`;
}
function ponerSpr(el, id) {
  const m = MAPA[id];
  if (!el || !m) return;
  el.style.setProperty('--x', m[0]); el.style.setProperty('--y', m[1]);
  el.style.setProperty('--w', m[2]); el.style.setProperty('--h', m[3]);
}
const icono = id => id && id.startsWith('party:') ? spr(id.slice(6), 1, 'ic-party') : spr(id || 'moneda', 1);

/* ---------- Sonido (apagado de entrada) ---------- */

let audio = null;
const NOTAS = {
  clic: [[740, .025]], doble: [[740, .025], [988, .03]], botin: [[523, .05], [659, .05], [784, .09]],
  compra: [[440, .04], [660, .07]], mejora: [[523, .05], [784, .05], [1047, .09]], party: [[392, .07], [523, .07], [659, .07], [784, .14]],
  gato: [[880, .05], [1175, .05], [988, .08]], logro: [[659, .06], [784, .06], [988, .06], [1319, .12]],
  aparece: [[587, .05], [880, .07]], no: [[160, .09]], mala: [[330, .09], [262, .14]], buena: [[523, .06], [659, .06], [784, .06], [1047, .14]],
  dado: [[300, .02], [420, .02], [360, .02], [500, .02], [450, .02], [620, .03]],
};
function sonar(tipo) {
  if (!p || !p.e.sonido) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    let t = audio.currentTime + 0.005;
    for (const [f, d] of NOTAS[tipo] || NOTAS.clic) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(audio.destination);
      o.start(t); o.stop(t + d + 0.02);
      t += d * 0.9;
    }
  } catch (e) { /* sin audio */ }
}

/* ---------- Estado de la pantalla ---------- */

let p = null, partidaId = null;
let cantidad = 1;
const pestanas = { gremio: 'guarida', tienda: 'contratar' };
const firmas = {};
const globos = { logros: 0, chismes: 0 };
let pausada = false;
let ultimaGuardada = 0, guardarEn = 0;

/* Pone un texto solo si cambió desde la última vez que lo pusimos (con las zetas, el DOM ya no coincide con lo escrito). */
const puestos = new WeakMap();
function poner(el, t) { if (!el || puestos.get(el) === t) return; puestos.set(el, t); el.textContent = t; }
/* Lo que se anuncia al lector de pantalla. Lo que llega casi junto se lee junto, en vez de pisarse. */
let vozCola = [], vozEspera = 0;
function voz(texto) {
  const v = $('[data-voz]');
  if (!v || !texto) return;
  vozCola.push(texto);
  if (vozEspera) return;
  v.textContent = '';
  vozEspera = setTimeout(() => { vozEspera = 0; v.textContent = vozCola.join(' '); vozCola = []; }, 40);
}
const unir = (a, b) => b ? `${a}${/[.!?…»]$/.test(a) ? '' : '.'} ${b}` : a;

/* Marcadores de los textos: {gremio}, {oro}, {ritmo}, {n:id}, {contratos}, {botines}, {clics}, {gatos}, {tiradas}, {fama}. */
function rellenar(t, extra = {}) {
  const e = p.e;
  return String(t || '').replace(/\{([^}]+)\}/g, (m, k) => {
    if (k in extra) return extra[k];
    if (k.startsWith('n:')) return n(e.edif[k.slice(2)] || 0);
    switch (k) {
      case 'gremio': return e.nombre;
      case 'oro': return n(e.d);
      case 'ritmo': return nd(p.porSegundo());
      case 'contratos': return n(K.totalContratos(e));
      case 'botines': return n(e.botines);
      case 'clics': return n(e.clics);
      case 'gatos': return n(e.gatos);
      case 'tiradas': return n(e.tiradas);
      case 'fama': return n(e.fama);
    }
    return m;
  });
}

/* ---------- Avisos ---------- */

const alQuitar = new WeakMap();
function quitarAviso(el) {
  if (!el.isConnected) return;
  el.remove();
  const f = alQuitar.get(el);
  if (f) { alQuitar.delete(el); f(); }
}
function avisar({ titulo, texto = '', ic = 'moneda', clase = '', dura = 5200, alSalir = null, leer = true }) {
  if (leer) voz(unir(titulo, texto));
  const caja = $('[data-avisos]');
  if (!caja) { if (alSalir) alSalir(); return; }
  const max = angosto() ? 2 : 3;
  while (caja.children.length >= max) quitarAviso(caja.firstElementChild);
  const el = document.createElement('div');
  el.className = 'cc-aviso ' + clase;
  el.innerHTML = `<span class="a-ic">${icono(ic)}</span><p><b>${esc(titulo)}</b>${texto ? `<span>${esc(texto)}</span>` : ''}</p>
    <button type="button" class="a-cerrar" data-cerrar-aviso aria-label="Cerrar aviso">×</button>`;
  if (alSalir) alQuitar.set(el, alSalir);
  caja.append(el);
  setTimeout(() => { el.classList.add('sale'); setTimeout(() => quitarAviso(el), 400); }, dura);
}
/* Las historias son largas: salen de una en una; la siguiente espera a que se cierre la anterior. */
const colaHistorias = [];
let historiaViva = false;
function avisarHistoria(datos) {
  colaHistorias.push(datos);
  if (colaHistorias.length > 3) colaHistorias.splice(0, colaHistorias.length - 3); // las demás quedan en la bitácora
  if (!historiaViva) sacarHistoria();
}
function sacarHistoria() {
  const d = colaHistorias.shift();
  historiaViva = !!d;
  if (d) avisar({ ...d, alSalir: sacarHistoria });
}

/* ---------- Diálogos propios (el visor no deja usar alert ni confirm) ---------- */

function dialogo({ titulo, cuerpo = '', campo = null, botones = [{ id: 'ok', texto: 'Listo', principal: true }], clase = '' }) {
  return new Promise(resolver => {
    const d = $('[data-dialogo]');
    d.className = 'cc-dialogo ' + clase;
    d.innerHTML = `<form method="dialog" class="cc-dlg">
      <h2 id="cc-pregunta">${esc(titulo)}</h2>
      ${cuerpo ? `<div class="cc-dlg-cuerpo">${cuerpo}</div>` : ''}
      ${campo ? `<label class="cc-campo" for="cc-campo"><span>${esc(campo.etiqueta)}</span>
        <input id="cc-campo" name="campo" type="text" maxlength="${campo.max || 40}" value="${esc(campo.valor || '')}" autocomplete="off" spellcheck="false"></label>` : ''}
      <div class="cc-opciones">${botones.map(b => `<button type="submit" value="${esc(b.id)}" class="boton${b.principal ? ' principal' : ''}${b.peligro ? ' peligro' : ''}">${esc(b.texto)}</button>`).join('')}</div>
    </form>`;
    const f = d.querySelector('form'), inp = d.querySelector('#cc-campo');
    let listo = false;
    const cerrar = v => {
      if (listo) return; listo = true;
      const valor = inp ? inp.value : null;
      try { d.close(); } catch (e) { d.removeAttribute('open'); }
      resolver({ boton: v, valor });
    };
    f.addEventListener('submit', ev => { ev.preventDefault(); cerrar(ev.submitter ? ev.submitter.value : (botones.find(b => b.principal) || botones[0]).id); });
    f.addEventListener('click', ev => { const b = ev.target.closest('[data-preset]'); if (b && inp) { inp.value = b.dataset.preset; inp.focus(); } });
    if (inp) inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); cerrar((botones.find(b => b.principal) || botones[0]).id); } });
    d.oncancel = ev => { ev.preventDefault(); cerrar('cancelar'); };
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
    if (inp) { inp.focus(); inp.select(); } else (d.querySelector('button.principal') || d.querySelector('button')).focus();
  });
}

/* ---------- Partidas ---------- */

function guardar(forzar) {
  if (!p || pausada) return;
  const ahora = Date.now();
  if (!forzar && ahora - ultimaGuardada < 800) { guardarEn = ahora + 900; return; }
  ultimaGuardada = ahora; guardarEn = 0;
  const e = p.guardar();
  const ok = escribir('p:' + partidaId, e);
  const l = partidas().filter(x => x.id !== partidaId);
  l.unshift({ id: partidaId, nombre: e.nombre, total: e.siempre, visto: ahora });
  const fuera = ok ? l.splice(MAX_PARTIDAS) : [];
  escribir('lista', l.slice(0, MAX_PARTIDAS));
  escribir('actual', partidaId);
  escribir('pestana', { id: pestanaId, partida: partidaId, t: ahora });
  for (const x of fuera) quitar('p:' + x.id);
  if (fuera.length) avisar({ titulo: 'Se borró la partida más vieja', texto: `En este navegador caben ${MAX_PARTIDAS} partidas: se fue «${fuera.map(x => x.nombre || 'Sin nombre').join('», «')}».`, ic: 'candado', dura: 9000 });
  if (!ok && !sinGuardarAvisado) {
    sinGuardarAvisado = true;
    avisar({ titulo: 'No se puede guardar', texto: 'Este navegador no deja guardar la partida. Para no perderla, usa «Copiar código» en Gremio, Partida.', ic: 'candado', dura: 15000 });
  }
}
/* La que lleva más tiempo sin jugarse, si al empezar o importar otra ya no cabe en la lista. */
function laQueSale() {
  const l = partidas();
  return l.length >= MAX_PARTIDAS && l.some(x => x.id === partidaId) ? l[l.length - 1] : null;
}
const pedirGuardar = () => { if (!guardarEn) guardarEn = Date.now() + 900; };

function usar(id, datos) {
  pausada = false;
  partidaId = id;
  p = new Partida(datos);
  for (const k in firmas) delete firmas[k];
  globos.logros = 0; globos.chismes = 0;
  colaHistorias.length = 0;
  zetasNivel = -1;
  pintarTodo();
  guardar(true);
}
function cargar(id) {
  const datos = leer('p:' + id);
  usar(id, datos);
}
async function nueva(bienvenida) {
  usar(nuevaId(), null);
  p.historia('intro');
  p.sacar();
  if (bienvenida !== false) await dialogo({
    titulo: 'Clic Con Todo',
    cuerpo: `<p>${esc(T.historias && T.historias.intro || 'Un gremio nuevo abre sus puertas con un cofre del tesoro y muchas ganas de cobrar.')}</p>
      <p class="cc-nota">Juego de fans de Caoz Con Todo. Nada de esto es canon.</p>`,
    botones: [{ id: 'ok', texto: 'A saquear', principal: true }],
    clase: 'bienvenida',
  });
}
async function elegirPartida(l) {
  const r = await dialogo({
    titulo: '¿Quién va a jugar?',
    cuerpo: '<p>En este navegador hay varias partidas guardadas.</p>',
    botones: [...l.slice(0, MAX_PARTIDAS).map((x, i) => ({ id: x.id, texto: x.nombre || `Partida ${i + 1}`, principal: i === 0 })), { id: 'nueva', texto: 'Nueva partida' }],
  });
  if (r.boton === 'nueva') return nueva();
  const x = l.find(y => y.id === r.boton) || l[0];
  cargar(x.id);
}

/* ---------- Zetas: con el caoz, la página se llena de zetas ---------- */

const UMBRAL = [0, 0.25, 0.55, 0.85];
const zOrig = new WeakMap(), zPuesto = new WeakMap();
let zetasNivel = -1, zObservador = null;
const sinZetas = n0 => !n0.parentElement || n0.parentElement.closest('[data-voz], .oculto, script, style, textarea, input, [data-sin-z]');
function zetear(s, u) {
  return s.replace(/\p{L}+/gu, w => /[sS]/.test(w) && K.hash(w.toLowerCase() + p.e.semilla) < u ? w.replace(/s/g, 'z').replace(/S/g, 'Z') : w);
}
function zetasEn(nodo, u) {
  if (sinZetas(nodo)) return;
  const actual = nodo.data;
  if (zPuesto.get(nodo) !== actual) zOrig.set(nodo, actual);
  const orig = zOrig.get(nodo);
  const nuevo = u ? zetear(orig, u) : orig;
  zPuesto.set(nodo, nuevo);
  if (nuevo !== actual) nodo.data = nuevo;
}
function zetasArbol(raizN, u) {
  const w = document.createTreeWalker(raizN, NodeFilter.SHOW_TEXT);
  let x;
  while ((x = w.nextNode())) zetasEn(x, u);
}
function revisarZetas() {
  const u = p && !p.e.guardado ? UMBRAL[p.caoz()] : 0;
  if (u === zetasNivel) return;
  zetasNivel = u;
  if (zObservador) { zObservador.disconnect(); zObservador = null; }
  zetasArbol(raiz, u);
  if (!u) return;
  zObservador = new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'characterData') zetasEn(m.target, zetasNivel);
      else for (const a of m.addedNodes) a.nodeType === 3 ? zetasEn(a, zetasNivel) : a.nodeType === 1 && zetasArbol(a, zetasNivel);
    }
  });
  zObservador.observe(raiz, { subtree: true, childList: true, characterData: true });
}

/* ---------- El cofre ---------- */

const COFRES = [
  [0, '', 'El cofre bajo el puente'], [100, '-hierro', 'El cofre de la bóveda'],
  [500, '-oro', 'El cofre dorado del Domo'], [2000, '-dragon', 'El tesoro de Thal'],
];
const ETAPAS = [1, 3, 5, 8, 11, 14, 17];
let mimicoHasta = 0;
function cofreActual() { let c = COFRES[0]; for (const x of COFRES) if (p.e.botines >= x[0]) c = x; return c; }
function pintarCofre() {
  const [, suf, nombre] = cofreActual();
  ponerSpr($('[data-caja]'), 'cofre' + suf);
  ponerSpr($('[data-tapa]'), Date.now() < mimicoHasta ? 'cofre-tapa-mimico' : 'cofre-tapa' + suf);
  poner($('[data-letrero]'), nombre);
  const etapa = ETAPAS.filter(x => p.e.avance >= x).length;
  const c = $('[data-cofre]');
  if (c.dataset.etapa !== String(etapa)) c.dataset.etapa = etapa;
  $('[data-avance]').style.transform = `scaleX(${p.e.avance / GOLPES_BOTIN})`;
}

let flotantes = 0;
function flotar(texto, x, y, clase = '') {
  const aire = $('[data-aire]');
  if (!aire || flotantes > 26) return;
  const el = document.createElement('span');
  el.className = 'cc-mas ' + clase;
  el.textContent = texto;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  aire.append(el);
  flotantes++;
  const fin = () => { el.remove(); flotantes--; };
  if (quieto() || !el.animate) { setTimeout(fin, 700); return; }
  el.animate([{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(${-50 + (Math.random() * 40 - 20)}%,-260%)`, opacity: 0 }],
    { duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = fin;
}
function golpear(ev) {
  if (!p) return;
  const c = $('[data-cofre]');
  const r = p.golpe(false);
  if (r.bloqueado) {
    c.classList.remove('no'); void c.offsetWidth; c.classList.add('no');
    sonar('no');
    return;
  }
  c.classList.remove('golpe'); void c.offsetWidth; c.classList.add('golpe');
  const caja = c.getBoundingClientRect();
  const x = ev && ev.clientX ? ev.clientX : caja.left + caja.width / 2;
  const y = ev && ev.clientY ? ev.clientY : caja.top + caja.height * 0.3;
  flotar('+' + nd(r.v), x, y, r.doble ? 'doble' : '');
  sonar(r.doble ? 'doble' : 'clic');
  if (r.botin) mostrarBotin(r.botin);
  pintarCofre();
  pedirGuardar();
}
function mostrarBotin(b) {
  const c = $('[data-cofre]'), pop = $('[data-botin-pop]'), it = b.item || {};
  pop.innerHTML = spr(it.icono || 'moneda', 2);
  c.classList.remove('abre'); void c.offsetWidth; c.classList.add('abre');
  if (b.mimico) mimicoHasta = Date.now() + 1400;
  const u = $('[data-ultimo]');
  u.innerHTML = b.mimico
    ? `<b>¡Era un mímico!</b> Muerde, pero suelta el oro: +${esc(n(b.oro))}`
    : `<b>${esc(it.nombre || 'Botín')}</b> ${esc(it.chiste || '')} <span>+${esc(n(b.oro))}</span>`;
  sonar('botin');
  setTimeout(() => c.classList.remove('abre'), 1100);
}

/* ---------- Lo que flota: gato, d20, ocurrencias, misiones y monedas ---------- */

const enAire = { gato: null, d20: null, idea: null, nota: null };
const monedas = new Map();
function posicion(a, el) {
  const ancho = innerWidth, alto = innerHeight;
  const x = 0.06 + a.x * 0.78, y = 0.16 + a.y * (angosto() ? 0.5 : 0.62);
  el.style.left = Math.round(x * ancho) + 'px';
  el.style.top = Math.round(y * alto) + 'px';
}
function sincronizar(que, a, crear) {
  const el = enAire[que];
  if (a && !el) { enAire[que] = crear(a); $(que === 'idea' || que === 'nota' ? '[data-ocurre]' : '[data-aire]').append(enAire[que]); if (que === 'idea' || que === 'nota') colocarOcurre(); }
  else if (!a && el) { el.classList.add('se-va'); setTimeout(() => el.remove(), 350); enAire[que] = null; }
}
/* Las ocurrencias y las misiones salen abajo del cofre, sobre el letrero y la pista, para no tapar la tapa:
   pegadas al fondo del lienzo y nunca más arriba que la base del cofre. En el teléfono el CSS las pone arriba de la barra de abajo. */
function colocarOcurre() {
  const o = $('[data-ocurre]');
  if (angosto()) { o.style.left = o.style.top = o.style.width = ''; return; }
  const r = $('.cc-lienzo').getBoundingClientRect(), caja = $('.c-caja');
  const ancho = Math.min(336, r.width - 24);
  o.style.width = ancho + 'px';
  o.style.left = Math.round(r.left + (r.width - ancho) / 2) + 'px';
  const alto = o.offsetHeight, piso = caja ? caja.getBoundingClientRect().bottom + 6 : r.top + 8;
  const arriba = Math.max(piso, Math.min(r.bottom, innerHeight) - 8 - alto);
  o.style.top = Math.round(Math.max(8, Math.min(arriba, innerHeight - 4 - alto))) + 'px';
}
function boton(clase, html, etiqueta, datos) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = clase; b.innerHTML = html;
  if (etiqueta) b.setAttribute('aria-label', etiqueta);
  for (const k in datos) b.dataset[k] = datos[k];
  return b;
}
function aire(ahora) {
  const a = p.aparecidos;
  sincronizar('gato', a.gato, g => { const b = boton('cc-gato', spr('gato', 3, 'f1') + spr('gato-2', 3, 'f2'), 'Atrapar al gato bailarín', { gato: '' }); posicion(g, b); return b; });
  sincronizar('d20', a.d20, g => { const b = boton('cc-dado', spr('d20', 3), 'Tirar el d20 dorado', { dado: '' }); posicion(g, b); return b; });
  sincronizar('idea', a.idea, g => {
    const q = P[g.id];
    const dice = q.idea.startsWith(q.nombre) ? esc(q.idea) : `<b>${esc(q.nombre)}:</b> ${esc(q.idea)}`;
    return boton('cc-idea', `${spr(g.id, 2)}<span>${dice}<small>Tócalo para aceptar</small></span>`, null, { idea: '' });
  });
  sincronizar('nota', a.nota, () => boton('cc-notita', `${spr('nota', 2)}<span>Misión en el tablón<span class="oculto">: aceptarla</span></span>`, null, { nota: '' }));
  if (tiradaAbierta) {
    const pend = p.lluvia.filter(g => !monedas.has(g.id));
    const primera = Math.min(...pend.map(g => g.sale));
    if (primera < ahora + 400) for (const g of pend) { const d = ahora + 400 - primera; g.sale += d; g.fin += d; }
  }
  for (const g of p.lluvia) {
    if (g.sale > ahora || monedas.has(g.id)) continue;
    const b = boton('cc-moneda' + (g.halcon ? ' halcon' : ''), spr('moneda', 2), 'Atrapar moneda', { moneda: g.id });
    b.style.left = Math.round((0.05 + g.x * 0.85) * innerWidth) + 'px';
    b.style.animationDuration = Math.max(800, g.fin - ahora) + 'ms';
    if (quieto()) b.style.top = Math.round((0.2 + Math.random() * 0.55) * innerHeight) + 'px';
    $('[data-aire]').append(b);
    monedas.set(g.id, b);
  }
  for (const [id, el] of monedas) if (!p.lluvia.some(g => g.id === id)) { el.remove(); monedas.delete(id); }
}
function limpiarAire() {
  for (const k in enAire) if (enAire[k]) { enAire[k].remove(); enAire[k] = null; }
  for (const el of monedas.values()) el.remove();
  monedas.clear();
}

function describirEfecto(f, ahora = Date.now()) {
  if ((f.ini || 0) > ahora) return `empieza en ${Math.ceil((f.ini - ahora) / 1000)} s`;
  switch (f.tipo) {
    case 'prod': return `Producción ×${nd(f.x)}`;
    case 'clic': return `Golpes ×${nd(f.x)}`;
    case 'precio': return `Precios −${Math.round((1 - f.x) * 100)} %`;
    case 'auto': return `${nd(f.x)} golpes solos por segundo`;
    case 'bloqueo': return 'Los golpes no sirven';
  }
  return '';
}

function tocarGato() {
  const r = p.tocarGato();
  if (!r) return;
  const g = T.gato || {};
  const textos = { frenesi: ['¡El gato baila!', 'Producción ×7 por un rato.'], botin: ['El gato trajo un botín', '+{oro}'], garras: ['¡Gato con garras!', 'Golpes ×15 por unos segundos.'], lluvia: ['¡Lluvia de monedas!', 'Atrápalas antes de que caigan.'] }[r.tipo];
  const frase = uno(g[r.tipo]);
  avisar({ titulo: textos[0], texto: rellenar(frase || textos[1], { oro: n(r.oro || 0) }), ic: 'gatito', clase: 'gato', leer: false });
  voz(textos[0]);
  sonar('gato');
  pedirGuardar();
}
function aceptarIdea() {
  const a = p.aparecidos.idea;
  if (!a) return;
  const r = p.aceptarIdea();
  if (!r) return;
  const q = P[r.id];
  let detalle = '';
  if (r.id === 'paco') {
    const formas = q.formas || {};
    detalle = `Sacó ${r.d}: ${formas[r.forma] || r.forma}`;
    if (r.oro) detalle += ` +${n(r.oro)}`;
  } else if (r.oro) detalle = `+${n(r.oro)} de oro`;
  else if (r.id === 'mohamed') detalle = 'La siguiente compra cuesta la mitad.';
  else {
    const f = p.e.efectos.find(x => x.id === 'idea-' + r.id);
    detalle = f ? describirEfecto(f) : '';
    if (r.id === 'gero') detalle = 'Pausa del DM: los golpes no sirven 6 segundos. Luego, encuentro épico: producción ×8.';
  }
  avisar({ titulo: q.hecho || q.nombre, texto: detalle, ic: 'party:' + r.id, clase: 'idea', leer: false });
  voz(`${q.hecho || q.nombre}. ${detalle}`);
  sonar('buena');
  pedirGuardar();
}
const META = {
  clics: m => `Da ${n(m)} golpes al cofre`, botines: m => `Saca ${n(m)} botines`,
  compras: m => `Haz ${n(m)} compras en la tienda`, charlas: m => `Platica ${n(m)} veces con la party (en la guarida)`,
};
function aceptarNota() {
  const m = p.aceptarNota();
  if (!m) return;
  const cl = lista(T.misiones && T.misiones.clientes);
  const quien = cl.length ? cl[m.cliente % cl.length] : 'Alguien pegó una misión en el tablón.';
  avisar({ titulo: 'Misión aceptada', texto: `${quien} ${META[m.tipo](m.meta)}.`, ic: 'nota', leer: false });
  voz(`Misión aceptada. ${META[m.tipo](m.meta)} antes de que se acabe el tiempo.`);
  sonar('aparece');
  pintarMision();
}
function tocarMoneda(id) {
  const r = p.tocarMoneda(id);
  const el = monedas.get(id);
  if (el) {
    const b = el.getBoundingClientRect(), conFoco = document.activeElement === el;
    monedas.delete(id);
    /* Se queda quieta e invisible un momento: el clic que llega al levantar el dedo cae en ella y no en lo de abajo. */
    delete el.dataset.moneda; el.classList.add('tomada'); el.tabIndex = -1; el.setAttribute('aria-hidden', 'true');
    setTimeout(() => el.remove(), 450);
    if (conFoco) { const sig = monedas.values().next().value || $('[data-cofre]'); if (sig) sig.focus({ preventScroll: true }); }
    if (r) flotar('+' + n(r.oro), b.left + b.width / 2, b.top, 'moneda');
  }
  if (r) sonar('clic');
}

/* ---------- El d20 dorado ---------- */

let tiradaAbierta = false, tiradaToken = 0;
function resumenBuff(b) {
  if (!b) return '';
  const partes = [];
  const f = p.e.efectos.find(x => x.id === 'd20-' + b.id);
  if (f) partes.push(`${describirEfecto(f)} durante ${Math.round((f.fin - (f.ini || Date.now())) / 1000)} s`);
  if (b.oro) partes.push(b.cura ? `te devuelve ${n(b.oro)}: el doble de lo último que perdiste` : `+${n(b.oro)} de oro`);
  if (b.escudo) partes.push(`las próximas ${b.escudo} malas tiradas se repiten`);
  if (b.monedas) partes.push(`${b.monedas} halcones espectrales traen monedas: atrápalas`);
  return partes.join(' · ');
}
function tirar() {
  const r = p.tirarD20();
  if (!r) return;
  sonar('dado');
  mostrarTirada(r);
  pedirGuardar();
}
function mostrarTirada(r) {
  const o = $('[data-tirada]');
  const tok = ++tiradaToken, vivo = () => tok === tiradaToken && tiradaAbierta;
  tiradaAbierta = true;
  /* Lo de atrás queda inerte mientras la carta está abierta; la voz y los diálogos no. */
  for (const el of raiz.children) if (el !== o && !el.matches('[data-voz], dialog')) el.inert = true;
  o.hidden = false;
  o.innerHTML = `<div class="t-fondo" data-cerrar-tirada></div>
    <div class="t-carta" role="dialog" aria-label="Tirada del d20 dorado" tabindex="-1">
      <div class="t-dado" data-t-dado>${spr('d20-grande', 4)}<b class="t-num" data-num aria-hidden="true">?</b></div>
      <div class="t-res" data-res></div>
      <button type="button" class="boton principal" data-cerrar-tirada>Seguir</button>
    </div>`;
  const num = $('[data-num]', o), res = $('[data-res]', o), dado = $('[data-t-dado]', o);
  $('.t-carta', o).focus({ preventScroll: true });
  const giro = (hasta, listo) => {
    if (quieto()) { num.textContent = hasta; listo(); return; }
    dado.classList.add('gira');
    let k = 0;
    const iv = setInterval(() => {
      if (!vivo()) { clearInterval(iv); return; }
      num.textContent = 1 + Math.floor(Math.random() * 20);
      if (++k >= 14) { clearInterval(iv); num.textContent = hasta; dado.classList.remove('gira'); listo(); }
    }, 60);
  };
  const dados = r.dados || [r.r];
  let antes = '';
  const final = () => {
    if (!vivo()) return;
    dado.classList.toggle('critico', r.r === 20);
    dado.classList.toggle('pifia', r.r === 1);
    res.innerHTML = antes + resultadoTirada(r);
    voz(res.innerText);
    sonar(r.r >= 10 ? 'buena' : 'mala');
    $('[data-cerrar-tirada].boton', o).focus();
  };
  if (r.anulada) {
    giro(r.anulada, () => {
      if (!vivo()) return;
      antes = `<p class="t-linea"><b>Salió ${r.anulada}…</b> ${esc(uno(T.d20 && T.d20.escudo) || 'Talesyn lanza Silvery Barbs: se tira otra vez.')}</p>`;
      res.innerHTML = antes;
      setTimeout(() => { if (vivo()) giro(r.r, final); }, quieto() ? 300 : 1100);
    });
  } else if (dados.length > 1) {
    giro(dados[0], () => {
      if (!vivo()) return;
      antes = `<p class="t-linea"><b>Con ventaja:</b> salió ${dados[0]} y ${dados[1]}. Te quedas con el mayor.</p>`;
      res.innerHTML = antes;
      setTimeout(() => { if (!vivo()) return; num.textContent = r.r; final(); }, quieto() ? 200 : 700);
    });
  } else giro(r.r, final);
}
function resultadoTirada(r) {
  const d = T.d20 || {};
  const linea = (t, extra) => esc(rellenar(t, extra));
  if (r.tipo === 'buff' || r.tipo === 'critico') {
    const q = P[r.buff.id], b = q.d20 || [];
    const cab = r.tipo === 'critico' ? `<h3 id="t-titulo">¡20 natural!</h3><p class="t-linea">${linea(uno(d.criticos) || 'La regla de la casa: el 20 natural duplica.')}</p>` : `<h3 id="t-titulo">${r.r} · ${esc(q.nombre)}</h3>`;
    return `${cab}<div class="t-quien">${spr(q.id, 3)}<div><b>${esc(b[0] || q.nombre)}</b>${r.tipo === 'critico' ? ' <span class="t-x2">×2</span>' : ''}<p>${linea(b[1] || '')}</p></div></div>
      <p class="t-efecto">${esc(resumenBuff(r.buff))}</p>`;
  }
  if (r.tipo === 'mala' || r.tipo === 'pifia') {
    const t = uno(r.tipo === 'pifia' ? d.pifias : d.malas) || 'La mala suerte te cobra {oro}.';
    return `<h3 id="t-titulo">${r.r === 1 ? '1 · ¡Pifia!' : `${r.r} · Mala tirada`}</h3><p class="t-linea">${linea(t, { oro: n(r.oro) })}</p>
      <p class="t-efecto perdida">Pierdes ${esc(n(r.oro))} (${Math.round(r.pct * 100)} % de tu oro)</p>`;
  }
  const v = r.variante;
  const t = uno(d[v]) || { ventaja: 'La siguiente tirada va con ventaja.', otra: 'El DM pide que tires otra vez.', mitad: 'De 10 para arriba: un buff a medias.' }[v];
  let extra = '';
  if (v === 'ventaja') extra = 'La siguiente tirada va con ventaja: tiras dos y te quedas con el mayor.';
  else if (v === 'otra') extra = 'El d20 sigue en la mesa: tíralo otra vez.';
  else if (r.buff) extra = `${P[r.buff.id].nombre}, a medias: ${resumenBuff(r.buff)}`;
  return `<h3 id="t-titulo">10 · Ni para arriba ni para abajo</h3><p class="t-linea">${linea(t)}</p><p class="t-efecto">${esc(extra)}</p>`;
}
function cerrarTirada() {
  const o = $('[data-tirada]');
  if (!tiradaAbierta) return;
  tiradaAbierta = false; tiradaToken++;
  const a = document.activeElement, conFoco = !a || a === document.body || o.contains(a);
  for (const el of raiz.children) el.inert = false;
  o.hidden = true; o.innerHTML = '';
  /* El foco vuelve al cofre si se ve; si no (en el teléfono, desde otra vista), a la sección en la que estás. */
  if (conFoco) { const c = $('[data-cofre]'), x = c && c.offsetParent ? c : $('[data-ver][aria-pressed="true"]'); if (x) x.focus({ preventScroll: true }); }
}

/* ---------- Chismecitos del Mar ---------- */

const SECCIONES = [['domo', 'El Domo y Valoria', 25], ['mar', 'En altamar', 15], ['gigantes', 'Tierra de gigantes', 15], ['mesa', 'La mesa', 20], ['gremio', 'Tu gremio', 25]];
function cumple(si) {
  if (!si) return true;
  const e = p.e, f = new Date();
  if (si.tiene && !(e.edif[si.tiene] > 0)) return false;
  if (si.party && !e.party[si.party]) return false;
  if (si.oro && e.total < si.oro) return false;
  if (si.caoz && p.caoz() < si.caoz) return false;
  if (si.tiradas && e.tiradas < si.tiradas) return false;
  if (si.fama && e.campanas < si.fama) return false;
  if (si.hora) { const h = f.getHours(), [a, b] = si.hora; if (a <= b ? !(h >= a && h < b) : !(h >= a || h < b)) return false; }
  if (si.dia !== undefined && f.getDay() !== si.dia) return false;
  if (si.mes && f.getMonth() + 1 !== si.mes) return false;
  return true;
}
function chismes(seccion) {
  return lista(T.chismes && T.chismes[seccion]).map((it, i) => {
    const o = typeof it === 'string' ? { t: it } : it || {};
    return { id: `${seccion}-${i}`, t: o.t || '', si: o.si, seccion };
  });
}
const totalChismes = () => SECCIONES.reduce((a, [s]) => a + chismes(s).length, 0);
let chismeActual = null, chismeDesde = 0, chismeCambio = 0;
function elegirChisme() {
  const leidas = new Set(p.e.leidas);
  const opciones = SECCIONES.map(([s, , peso]) => ({ s, peso, items: chismes(s).filter(c => cumple(c.si)) })).filter(x => x.items.length);
  if (!opciones.length) return null;
  const total = opciones.reduce((a, x) => a + x.peso, 0);
  let r = Math.random() * total, sec = opciones[0];
  for (const x of opciones) { if ((r -= x.peso) <= 0) { sec = x; break; } }
  const nuevos = sec.items.filter(c => !leidas.has(c.id) && (!chismeActual || c.id !== chismeActual.id));
  return uno(nuevos.length ? nuevos : sec.items.filter(c => !chismeActual || c.id !== chismeActual.id)) || sec.items[0];
}
function siguienteChisme() {
  const c = elegirChisme();
  if (!c) return;
  chismeActual = c; chismeDesde = Date.now(); chismeCambio = chismeDesde + 15000;
  const t = $('[data-chisme-texto]');
  t.textContent = rellenar(c.t);
  t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra');
  const portada = $('[data-portada]');
  if (portada) portada.textContent = rellenar(c.t);
}
function revisarChisme(ahora) {
  if (!chismeActual || ahora >= chismeCambio) siguienteChisme();
  if (chismeActual && ahora - chismeDesde > 1200 && !p.e.leidas.includes(chismeActual.id)) {
    p.e.leidas.push(chismeActual.id);
    firmas.chismes = null;
  }
}

/* ---------- Paneles ---------- */

function cambiarPestana(grupo, cual, enfocar) {
  pestanas[grupo] = cual;
  for (const b of $$(`[role=tab][data-grupo=${grupo}]`)) {
    const si = b.dataset.tab === cual;
    b.setAttribute('aria-selected', si); b.tabIndex = si ? 0 : -1;
    if (si && enfocar) b.focus();
  }
  for (const panel of $$(`[data-panel][data-grupo=${grupo}]`)) panel.hidden = panel.dataset.panel !== cual;
  if (cual === 'logros') globos.logros = 0;
  if (cual === 'chismes') globos.chismes = 0;
  firmas[cual] = null;
  pintarPanel(cual);
}
function cambiarVista(v) {
  raiz.dataset.vista = v;
  for (const b of $$('[data-ver]')) b.setAttribute('aria-pressed', b.dataset.ver === v);
  if (v === 'gremio') pintarPanel(pestanas.gremio);
  if (v === 'tienda') pintarPanel(pestanas.tienda);
}
function visible(cual) {
  const panel = $(`[data-panel=${cual}]`);
  if (!panel || panel.hidden) return false;
  if (!angosto()) return true;
  const grupo = panel.dataset.grupo;
  return raiz.dataset.vista === grupo;
}
function pintarPanel(cual) {
  const f = { contratar: pintarContratar, party: pintarParty, mejoras: pintarMejoras, guarida: pintarGuarida, chismes: pintarChismes, logros: pintarLogros, partida: pintarPartida }[cual];
  if (f) f();
}
function pintarTodo() {
  pintarCofre(); pintarNombre(); pintarEfectos(); pintarMision();
  for (const k of ['contratar', 'party', 'mejoras', 'guarida', 'chismes', 'logros', 'partida']) { firmas[k] = null; pintarPanel(k); }
  limpiarAire();
  siguienteChisme();
  revisarZetas();
}
function pintarNombre() {
  poner($('[data-nombre]'), p.e.nombre);
}

/* Redibuja un panel sin perder el foco del teclado, el desplazamiento ni las secciones abiertas. */
const CLAVES = ['comprar', 'party', 'mejora', 'miembro', 'piso', 'cantidad', 'accion', 'campana', 'otroChisme', 'ajuste', 'importar', 'codigo'];
const ENFOCABLES = 'button, [href], input, textarea, summary, [tabindex]:not([tabindex="-1"])';
const kebab = k => k.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
function rehacer(panel, html) {
  const a = document.activeElement;
  let clave = null, idx = -1, resumen = null;
  if (a && a !== panel && panel.contains(a)) {
    if (a.matches('details[data-clave] > summary')) resumen = a.parentElement.dataset.clave;
    else for (const k of CLAVES) if (k in a.dataset) { clave = { k, v: a.dataset[k], id: a.dataset.id }; break; }
    idx = $$(ENFOCABLES, panel).indexOf(a);
  }
  const abiertos = new Set($$('details[open][data-clave]', panel).map(d => d.dataset.clave));
  const arriba = panel.scrollTop;
  panel.innerHTML = html;
  for (const d of $$('details[data-clave]', panel)) if (abiertos.has(d.dataset.clave)) d.open = true;
  panel.scrollTop = arriba;
  if (resumen != null) { const d = $$('details[data-clave]', panel).find(x => x.dataset.clave === resumen); if (d) { d.firstElementChild.focus({ preventScroll: true }); return; } }
  if (!clave && idx < 0) return;
  let el = clave ? $$(`[data-${kebab(clave.k)}]`, panel).find(x => x.dataset[clave.k] === clave.v && x.dataset.id === clave.id) : null;
  if (!el && idx >= 0) { const todos = $$(ENFOCABLES, panel); el = todos[Math.min(idx, todos.length - 1)]; }
  (el || panel).focus({ preventScroll: true });
}

/* Contratar */
function contratosVisibles() {
  const e = p.e, vis = [];
  for (const c of CONTRATOS) {
    const tiene = e.edif[c.id] > 0;
    if (tiene || c.i === 0 || e.total >= c.costo * 0.4 || e.d >= c.costo) { vis.push(c); if (!tiene) break; } else break;
  }
  return vis;
}
function cantidadDe(id) { return cantidad === 'max' ? Math.max(1, p.alcanza(id)) : cantidad; }
function pintarContratar() {
  const panel = $('[data-panel=contratar]');
  const vis = contratosVisibles();
  const firma = vis.map(c => c.id + ':' + (p.e.edif[c.id] || 0)).join() + '|' + cantidad;
  if (firmas.contratar === firma) return actualizarContratar();
  firmas.contratar = firma;
  const quedan = CONTRATOS.length - vis.length;
  rehacer(panel, `<div class="cc-cantidad" role="group" aria-label="Cuántas contratar">
      ${[[1, '×1'], [10, '×10'], ['max', 'Máximo']].map(([v, t]) => `<button type="button" data-cantidad="${v}" aria-pressed="${cantidad === v}">${t}</button>`).join('')}
    </div>
    <ul class="cc-filas">${vis.map(c => `<li><button type="button" class="cc-fila" data-comprar="${c.id}">
      <span class="f-spr">${spr(c.id, 2)}</span>
      <span class="f-txt"><b><span class="oculto">Contratar: </span>${esc(c.uno)}</b><span class="f-da" data-da="${c.id}"></span><small>${esc(c.chiste)}</small></span>
      <span class="f-der"><span class="f-tiene"><span class="oculto">Tienes </span>${n(p.e.edif[c.id] || 0)}<span class="oculto">,</span></span><span class="f-precio"><span class="oculto">cuesta </span><span data-precio="${c.id}"></span><span class="oculto"> de oro</span></span></span>
    </button></li>`).join('')}
    ${quedan > 0 ? `<li><div class="cc-fila sombra" aria-hidden="true"><span class="f-spr">${spr(CONTRATOS[vis.length].id, 2, 'silueta')}</span><span class="f-txt"><b>¿Qué sigue?</b><small>Junta más oro para descubrirlo. Faltan ${quedan}.</small></span></div></li>` : ''}
    </ul>`);
  actualizarContratar();
}
function actualizarContratar() {
  const ahora = Date.now();
  for (const b of $$('[data-comprar]')) {
    const id = b.dataset.comprar, k = cantidadDe(id), precio = p.precio(id, k, ahora);
    const falta = p.e.d < precio;
    b.classList.toggle('falta', falta);
    b.setAttribute('aria-disabled', falta);
    const pr = $(`[data-precio="${id}"]`, b), da = $(`[data-da="${id}"]`, b);
    b.removeAttribute('aria-label');
    poner(pr, `${cantidad === 'max' || k > 1 ? `×${k} · ` : ''}${n(precio)}`);
    const d = `Cada uno da ${nd(p.porContrato[id])} por segundo`;
    poner(da, d);
  }
}

/* Party */
function pintarParty() {
  const panel = $('[data-panel=party]');
  const vis = p.partyVisible();
  const firma = vis.map(q => q.id + ':' + p.nivel(q.id)).join();
  if (firmas.party === firma) return actualizarParty();
  firmas.party = firma;
  const sig = PARTY[vis.length];
  rehacer(panel, `<p class="cc-intro">La party se arma en orden. Cada quien tiene un talento que sube de nivel y, de vez en cuando, una ocurrencia.</p>
    <ul class="cc-filas party">${vis.map(q => {
      const nv = p.nivel(q.id);
      return `<li class="cc-miembro${nv ? '' : ' nuevo'}">
        <span class="f-spr">${spr(q.id, 2)}</span>
        <div class="f-txt"><b>${esc(q.nombre)}</b> <span class="f-rol">${esc(q.rol)}</span>
          <span class="pips" role="img" aria-label="Nivel ${nv} de ${NIVEL_MAX}">${Array.from({ length: NIVEL_MAX }, (_, i) => `<i class="${i < nv ? 'si' : ''}"></i>`).join('')}</span>
          <p class="f-talento"><b>${esc(q.truco || 'Talento')}.</b> ${esc(K.talento(q.id, Math.max(1, nv)))}</p>
          ${nv && nv < NIVEL_MAX ? `<p class="f-sig">Siguiente nivel: ${esc(K.talento(q.id, nv + 1))}</p>` : ''}
          ${q.ficha ? `<small>${esc(q.ficha)}</small>` : ''}
        </div>
        ${nv >= NIVEL_MAX ? '<p class="f-max">Nivel máximo</p>' : `<button type="button" class="boton principal" data-party="${q.id}"><span>${nv ? `Subir a nivel ${nv + 1}` : 'Sumar a la party'}<span class="oculto">, cuesta</span></span> <b data-precio-party="${q.id}"></b><span class="oculto"> de oro</span></button>`}
      </li>`;
    }).join('')}
    ${sig ? `<li class="cc-miembro sombra" aria-hidden="true"><span class="f-spr">${spr(sig.id, 2, 'silueta')}</span><div class="f-txt"><b>Alguien viene en camino</b><small>Junta oro para conocer a quien sigue.</small></div></li>` : ''}
    </ul>`);
  actualizarParty();
}
function actualizarParty() {
  for (const b of $$('[data-party]')) {
    const id = b.dataset.party, precio = p.precioParty(id), falta = p.e.d < precio;
    b.classList.toggle('falta', falta);
    b.setAttribute('aria-disabled', falta);
    poner($(`[data-precio-party="${id}"]`, b), n(precio));
  }
}

/* Mejoras */
function pintarMejoras() {
  const panel = $('[data-panel=mejoras]');
  const disp = p.mejorasDisponibles();
  const fama = p.famaNueva();
  const firma = disp.map(m => m.id).join() + '|' + fama + '|' + p.e.mejoras.length + '|' + p.e.fama;
  if (firmas.mejoras === firma) return actualizarMejoras();
  firmas.mejoras = firma;
  const compradas = [...p.m].map(id => ESP[id] || NIV[id]).filter(Boolean);
  const verFama = fama >= 1 || p.e.fama > 0 || p.e.siempre >= FAMA_BASE / 100;
  rehacer(panel, `${verFama ? `<div class="cc-campana">
      <h3>Nueva campaña</h3>
      <p>El gremio se disuelve y empieza otra aventura. Pierdes el oro, las contrataciones y las mejoras; la party se queda, pero vuelve al nivel 1. Lo que no se pierde es la <b>fama</b>: cada punto suma 5 % a toda la producción.</p>
      <p class="f-fama">Tienes ${n(p.e.fama)} de fama. ${fama >= 1 ? `Si empiezas otra campaña ahora, ganas <b>${n(fama)}</b> más.` : `La siguiente llega cuando sumes ${n(p.famaSiguiente())} de oro en toda tu vida (llevas ${n(p.e.siempre)}).`}</p>
      ${fama >= 1 ? '<button type="button" class="boton peligro" data-campana>Empezar otra campaña</button>' : ''}
    </div>` : ''}
    ${disp.length ? `<ul class="cc-mejoras">${disp.map(m => {
      const esNivel = !!m.contrato;
      const efecto = esNivel ? `${C[m.contrato].varios} producen el doble.` : K.efectoDeMejora(m);
      return `<li><button type="button" class="cc-mejora" data-mejora="${m.id}">
        <span class="m-ic">${esNivel ? spr(m.contrato, 1) + '<i class="m-x2">×2</i>' : spr(m.icono, 2)}</span>
        <span class="m-txt"><b>${esc(m.nombre)}</b><span>${esc(efecto)}</span>${m.chiste ? `<small>${esc(m.chiste)}</small>` : ''}</span>
        <span class="m-precio"><span class="oculto">Cuesta </span><span data-precio-mejora="${m.id}"></span><span class="oculto"> de oro</span></span>
      </button></li>`;
    }).join('')}</ul>` : '<p class="cc-vacio">No hay mejoras por ahora. Sigue contratando: cada contratación desbloquea las suyas.</p>'}
    ${compradas.length ? `<details class="cc-compradas" data-clave="compradas"><summary>Mejoras compradas (${compradas.length})</summary>
      <ul>${compradas.map(m => `<li>${m.contrato ? spr(m.contrato, 1) : spr(m.icono, 1)} <b>${esc(m.nombre)}</b> <span>${esc(m.contrato ? C[m.contrato].varios + ' ×2' : K.efectoDeMejora(m))}</span></li>`).join('')}</ul></details>` : ''}`);
  actualizarMejoras();
}
function actualizarMejoras() {
  const ahora = Date.now();
  for (const b of $$('[data-mejora]')) {
    const id = b.dataset.mejora, precio = p.precioMejora(id, ahora), falta = p.e.d < precio;
    b.classList.toggle('falta', falta);
    b.setAttribute('aria-disabled', falta);
    poner($(`[data-precio-mejora="${id}"]`, b), n(precio));
  }
}

/* Guarida */
function pintarGuarida() {
  const panel = $('[data-panel=guarida]');
  const vis = p.partyVisible();
  const firma = PARTY.map(q => p.nivel(q.id) ? 1 : 0).join('') + vis.length + '|' + CONTRATOS.map(c => Math.min(30, p.e.edif[c.id] || 0)).join();
  if (firmas.guarida === firma) return;
  const antes = firmas.guardaCuenta || {};
  firmas.guarida = firma;
  const pisos = CONTRATOS.filter(c => p.e.edif[c.id] > 0).reverse();
  rehacer(panel, `<div class="g-party">${PARTY.map((q, i) => {
      if (p.nivel(q.id)) return `<button type="button" class="g-miembro" data-miembro="${q.id}" aria-label="Platicar con ${esc(q.nombre)}">${spr(q.id, 2, 'g-cara')}<span class="g-nom">${esc(q.nombre)}</span></button>`;
      return `<span class="g-miembro vacio" aria-hidden="true">${i < vis.length ? spr(q.id, 2, 'silueta') : '<i class="g-hueco"></i>'}<span class="g-nom">¿?</span></span>`;
    }).join('')}</div>
    ${pisos.length ? `<div class="g-torre">${pisos.map(c => {
      const k = Math.min(30, p.e.edif[c.id]), prev = antes[c.id] || 0;
      return `<button type="button" class="g-piso" data-piso="${c.id}" aria-label="${n(p.e.edif[c.id])} ${esc(p.e.edif[c.id] === 1 ? c.uno : c.varios)}: ver qué pasa en su piso">
        <span class="g-letrero">${n(p.e.edif[c.id])} ${esc(p.e.edif[c.id] === 1 ? c.uno : c.varios)}</span>
        <span class="g-fila">${Array.from({ length: k }, (_, j) => spr(c.id, 1, j >= prev ? 'cae' : '')).join('')}</span>
      </button>`;
    }).join('')}</div>` : '<p class="cc-vacio">La guarida está vacía. Lo que contrates en la tienda vive aquí, un piso por contratación.</p>'}`);
  firmas.guardaCuenta = Object.fromEntries(CONTRATOS.map(c => [c.id, Math.min(30, p.e.edif[c.id] || 0)]));
}
function globito(el, texto) {
  const viejo = el.querySelector('.g-globo');
  if (viejo) viejo.remove();
  const g = document.createElement('span');
  g.className = 'g-globo'; g.textContent = texto;
  el.append(g);
  setTimeout(() => g.remove(), 3200);
}
let pacoSeguidos = 0, geroToques = 0;
function platicar(id, el) {
  const r = p.charlar(id);
  if (!r) return;
  globito(el, r.frase || '…');
  el.classList.remove('salta'); void el.offsetWidth; el.classList.add('salta');
  voz(`${P[id].nombre}: ${r.frase}`);
  pacoSeguidos = id === 'paco' ? pacoSeguidos + 1 : 0;
  if (pacoSeguidos >= 10) p.huevo('paco');
  if (id === 'gero' && ++geroToques >= 20) p.huevo('gero');
  pedirGuardar();
}

/* Chismes y bitácora */
const TITULOS = {
  intro: 'Así empieza', 'primer-clic': 'El primer golpe', 'primer-botin': 'El primer botín', 'primera-contratacion': 'La primera chamba',
  'oro-mil': 'Mil de oro', 'primer-gato': 'El gato', 'primera-mision': 'El tablón', 'antes-paco': 'Un cartel de se busca',
  'antes-gero': 'Detrás del biombo', caoz1: 'Un poquito de caoz', 'primera-tirada': 'La primera tirada', 'primer-20': '¡20 natural!',
  'primer-1': 'Pifia', caoz3: 'Caoz con todo', todas: 'Nómina completa', regreso: 'De vuelta', campana: 'Otra campaña', epilogo: 'Epílogo',
};
const tituloHistoria = id => id.startsWith('party-') ? `Llega ${(P[id.slice(6)] || {}).nombre || ''}` : TITULOS[id] || id;
function textoHistoria(id) { return id.startsWith('party-') ? (P[id.slice(6)] || {}).llegada : T.historias && T.historias[id]; }
function pintarChismes() {
  const panel = $('[data-panel=chismes]');
  const leidas = new Set(p.e.leidas);
  const firma = p.e.leidas.length + '|' + p.e.bitacora.length;
  if (firmas.chismes === firma) return;
  firmas.chismes = firma;
  const fecha = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  rehacer(panel, `<header class="ch-cabeza"><p class="ch-fecha">${esc(fecha)}</p><h2>Chismecitos del Mar</h2>
      <p class="ch-cuenta">Llevas ${n(leidas.size)} de ${n(totalChismes())} chismes. Las sirenas no se quedan calladas.</p></header>
    <div class="ch-portada"><p data-portada>${esc(chismeActual ? rellenar(chismeActual.t) : '')}</p>
      <button type="button" class="boton" data-otro-chisme>Otro chisme</button></div>
    ${SECCIONES.map(([s, titulo]) => {
      const items = chismes(s).filter(c => leidas.has(c.id));
      return items.length ? `<details class="ch-seccion" data-clave="${s}"><summary>${esc(titulo)} <span>(${items.length})</span></summary><ul>${items.map(c => `<li>${esc(rellenar(c.t))}</li>`).join('')}</ul></details>` : '';
    }).join('')}
    <section class="ch-bitacora" aria-labelledby="ch-bit"><h3 id="ch-bit">Bitácora de la campaña</h3>
      ${p.e.bitacora.length ? `<ol>${p.e.bitacora.filter(id => textoHistoria(id)).map(id => `<li><b>${esc(tituloHistoria(id))}</b><p>${esc(textoHistoria(id))}</p></li>`).join('')}</ol>` : '<p class="cc-vacio">Aquí se van guardando las historias de tu gremio.</p>'}
    </section>`);
}

/* Logros */
function pintarLogros() {
  const panel = $('[data-panel=logros]');
  const tiene = new Set(p.e.logros);
  const firma = p.e.logros.length;
  if (firmas.logros === firma) return;
  firmas.logros = firma;
  const visibles = LOGROS.filter(l => !l.secreto || tiene.has(l.id));
  const secretos = LOGROS.filter(l => l.secreto && !tiene.has(l.id)).length;
  rehacer(panel, `<p class="cc-intro">Llevas <b>${n(tiene.size)}</b> de ${n(LOGROS.length)} logros. Cada uno suma producción.${secretos ? ` Quedan ${secretos} secretos.` : ''}</p>
    <ul class="cc-logros">${visibles.map(l => {
      const si = tiene.has(l.id);
      return `<li class="${si ? 'si' : ''}">${spr(si ? 'medalla' : 'candado', 2)}<div><b>${esc(l.nombre)}</b><span>${esc(l.condicion)}</span>${si && l.chiste ? `<small>${esc(l.chiste)}</small>` : ''}</div></li>`;
    }).join('')}
    ${Array.from({ length: secretos }, () => `<li class="secreto">${spr('candado', 2)}<div><b>Logro secreto</b><span>¿?</span></div></li>`).join('')}</ul>`);
}

/* Partida */
function pintarPartida() {
  const panel = $('[data-panel=partida]');
  const l = partidas();
  if (!l.some(x => x.id === partidaId)) l.unshift({ id: partidaId, nombre: p.e.nombre, total: p.e.siempre });
  const e = p.e;
  const firma = [l.map(x => x.id + x.nombre).sort().join(), partidaId, p.caoz() > 0].join('|');
  if (firmas.partida === firma) return datosPartida();
  firmas.partida = firma;
  const pegado = ($('[data-importar]', panel) || {}).value || '';
  const cod = $('[data-codigo]', panel), copiado = cod && !cod.hidden && codigoDe === partidaId ? cod.value : '';
  rehacer(panel, `<section class="pa-bloque"><h3>Partidas en este navegador</h3>
      <ul class="pa-lista">${l.map(x => `<li class="${x.id === partidaId ? 'actual' : ''}"><span><b>${esc(x.nombre || 'Sin nombre')}</b><small>${n(x.total || 0)} de oro en toda su vida</small></span>
        ${x.id === partidaId ? '<span class="pa-jugando">Jugando</span>' : `<button type="button" class="boton" data-accion="jugar" data-id="${esc(x.id)}">Jugar</button>`}
        <button type="button" class="boton" data-accion="borrar" data-id="${esc(x.id)}">Borrar</button></li>`).join('')}</ul>
      <button type="button" class="boton" data-accion="nueva">Nueva partida</button></section>
    <section class="pa-bloque"><h3>Llevar la partida a otro lado</h3>
      <p>Copia el código y pégalo en otro navegador para seguir jugando allá.</p>
      <div class="pa-fila"><button type="button" class="boton" data-accion="exportar">Copiar código</button></div>
      <textarea class="pa-codigo" data-codigo readonly hidden aria-label="Código de la partida"></textarea>
      <label class="pa-etiqueta" for="pa-importar">Pegar un código</label>
      <textarea id="pa-importar" class="pa-codigo" data-importar placeholder="CAOZ1.…" spellcheck="false"></textarea>
      <div class="pa-fila"><button type="button" class="boton" data-accion="importar">Cargar partida</button></div></section>
    <section class="pa-bloque"><h3>Ajustes</h3>
      <label class="pa-op"><input type="checkbox" data-ajuste="sonido" ${e.sonido ? 'checked' : ''}> Sonido</label>
      ${p.caoz() ? `<label class="pa-op"><input type="checkbox" data-ajuste="guardado" ${e.guardado ? 'checked' : ''}> Pedirle a Gero que guarde el d20 (sin d20 ni zetas)</label>` : ''}
    </section>
    <section class="pa-bloque"><h3>Estadísticas</h3><dl class="pa-datos" data-estadisticas></dl></section>`);
  if (pegado) $('[data-importar]', panel).value = pegado;
  if (copiado) { const c = $('[data-codigo]', panel); c.hidden = false; c.value = copiado; }
  datosPartida(true);
}
let codigoDe = null;
let datosVistos = 0;
function datosPartida(ya) {
  const ahora = Date.now();
  if (!ya && ahora - datosVistos < 2000) return;
  datosVistos = ahora;
  const e = p.e, dl = $('[data-estadisticas]');
  if (!dl) return;
  for (const k of ['sonido', 'guardado']) { const input = $(`[data-ajuste="${k}"]`); if (input && input.checked !== !!e[k]) input.checked = !!e[k]; }
  const horas = e.jugado / 3600;
  const tiempo = horas >= 1 ? `${nd(horas)} horas` : `${Math.round(e.jugado / 60)} minutos`;
  const datos = [
    ['Oro en esta campaña', n(e.total)], ['Oro de toda la vida', n(e.siempre)], ['Golpes al cofre', n(e.clics)], ['Botines', n(e.botines)],
    ['Gatos bailarines', n(e.gatos)], ['Ocurrencias aceptadas', n(e.ideas)], ['Misiones', `${n(e.misiones)} cumplidas, ${n(e.fallas)} fallidas`],
    ['Tiradas del d20', n(e.tiradas)], ['Fama', n(e.fama)], ['Campañas nuevas', n(e.campanas)], ['Tiempo jugado', tiempo],
    ['Partida empezada', new Date(e.inicio).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })],
  ];
  if (dl.children.length !== datos.length) dl.innerHTML = datos.map(() => '<div><dt></dt><dd></dd></div>').join('');
  datos.forEach(([a, b], i) => { const d = dl.children[i]; poner(d.firstElementChild, a); poner(d.lastElementChild, b); });
}

/* ---------- Lo que se actualiza seguido ---------- */

let cuentaVista = '';
function pintarCuenta() {
  const t = n(p.e.d);
  if (t === cuentaVista) return;
  cuentaVista = t;
  const m = t.match(/^([\d.,−]+)\s?(.*)$/);
  const num = m ? m[1] : t, esc2 = m ? m[2] : '';
  const c = $('[data-cuenta]');
  c.innerHTML = [...num].map(ch => `<i>${esc(ch)}</i>`).join('') + (esc2 ? `<span class="c-escala">${esc(esc2)}</span>` : '');
  poner($('[data-unidad]'), esc2 ? 'de monedas de oro' : 'monedas de oro');
  poner($('[data-mini]'), t);
}
function pintarEfectos() {
  const ul = $('[data-efectos]'), ahora = Date.now();
  const e = p.e;
  const fs = e.efectos.filter(f => f.fin > ahora);
  const fijos = [];
  if (e.cupon) fijos.push(['party:mohamed', 'La siguiente compra cuesta la mitad']);
  if (e.dado.escudo) fijos.push(['party:talesyn', `Silvery Barbs: ${e.dado.escudo} ${e.dado.escudo === 1 ? 'mala tirada se repite' : 'malas tiradas se repiten'}`]);
  if (e.dado.ventaja) fijos.push(['d20', 'Ventaja en la siguiente tirada']);
  const firma = fs.map(f => f.id + f.fin).join() + fijos.map(x => x[1]).join();
  if (ul.dataset.firma !== firma) {
    ul.dataset.firma = firma;
    ul.innerHTML = fs.map(f => `<li data-ef="${esc(f.id)}">${icono(f.icono)}<span><b>${esc(f.nombre || '')}</b> <span data-ef-txt>${esc(describirEfecto(f, ahora))}</span></span><i class="ef-barra"><i></i></i></li>`).join('')
      + fijos.map(([ic, t]) => `<li class="fijo">${icono(ic)}<span>${esc(t)}</span></li>`).join('');
  }
  for (const f of fs) {
    const li = ul.querySelector(`[data-ef="${CSS.escape(f.id)}"]`);
    if (!li) continue;
    const ini = f.ini || 0, total = f.fin - ini;
    const resta = ini > ahora ? 1 : Math.max(0, (f.fin - ahora) / total);
    li.querySelector('.ef-barra i').style.transform = `scaleX(${resta})`;
    poner(li.querySelector('[data-ef-txt]'), describirEfecto(f, ahora));
  }
}
function pintarMision() {
  const caja = $('[data-mision]'), m = p.e.mision;
  if (!m) { if (!caja.hidden) { caja.hidden = true; caja.innerHTML = ''; } return; }
  const ahora = Date.now();
  const cl = lista(T.misiones && T.misiones.clientes);
  if (caja.hidden || caja.dataset.inicio !== String(m.inicio)) {
    caja.hidden = false; caja.dataset.inicio = m.inicio;
    caja.innerHTML = `${spr('nota', 2)}<div><p class="m-titulo">Misión del tablón</p><p class="m-cliente">${esc(cl.length ? cl[m.cliente % cl.length] : '')}</p>
      <p class="m-meta"><span>${esc(META[m.tipo](m.meta))}</span> <b data-m-llevas></b></p><p class="m-barra"><i data-m-barra></i></p>
      <p class="m-paga" data-m-paga></p></div>`;
  }
  poner($('[data-m-llevas]', caja), `${m.llevas} de ${m.meta}`);
  $('[data-m-barra]', caja).style.transform = `scaleX(${Math.max(0, (m.fin - ahora) / (m.fin - m.inicio))})`;
  poner($('[data-m-paga]', caja), `Paga ${n(p.pagoMision())} · quedan ${Math.max(0, Math.ceil((m.fin - ahora) / 1000))} s`);
}
function pista() {
  const e = p.e, a = p.aparecidos;
  if (p.bloqueado()) return 'Pausa del DM: está buscando algo en el manual. Los golpes no sirven unos segundos.';
  if (a.d20) return '¡Un d20 dorado! Tíralo antes de que se vaya: más de 10, buff; menos de 10, pierdes oro.';
  if (a.gato && e.gatos < 3) return '¡El gato bailarín de Fender! Tócalo antes de que se vaya.';
  if (a.idea && e.ideas < 3) return 'Alguien de la party tuvo una ocurrencia. Toca su globito para aceptarla.';
  if (a.nota && e.misiones + e.fallas < 2) return 'Hay una misión en el tablón. Tócala para aceptarla.';
  if (e.clics === 0) return 'Golpea el cofre. Cada golpe saca oro.';
  if (!K.totalContratos(e)) return e.d >= 15 ? 'Ya tienes 15 de oro: contrata a alguien en la tienda.' : `Cada ${GOLPES_BOTIN} golpes sale un botín. Con 15 de oro ya puedes contratar.`;
  if (K.totalContratos(e) < 3) return 'Lo que contratas produce oro solo, aunque no golpees.';
  if (!p.tamParty() && p.partyVisible().length) return 'Alguien quiere unirse a la party. Mira la pestaña Party de la tienda.';
  return '';
}
let globosVistos = '';
function pintarGlobos() {
  const ahora = Date.now();
  const mejoras = p.mejorasDisponibles().filter(m => p.precioMejora(m.id, ahora) <= p.e.d).length;
  const party = p.partyVisible().some(q => p.nivel(q.id) < NIVEL_MAX && p.precioParty(q.id) <= p.e.d) ? 1 : 0;
  const g = { logros: globos.logros, chismes: globos.chismes, mejoras, party };
  const firma = JSON.stringify(g);
  if (firma === globosVistos) return;
  globosVistos = firma;
  for (const [k, v] of Object.entries(g)) {
    const el = $(`[data-globo=${k}]`);
    if (!el) continue;
    el.hidden = !v;
    el.textContent = k === 'party' ? '' : v > 9 ? '9+' : String(v || '');
  }
  const navG = $('[data-globo-nav=gremio]'), navT = $('[data-globo-nav=tienda]');
  if (navG) navG.hidden = !(g.logros || g.chismes);
  if (navT) navT.hidden = !(g.mejoras || g.party);
}
function refrescar(ahora) {
  pintarCuenta();
  poner($('[data-ritmo]'), `${nd(p.porSegundo(ahora))} por segundo`);
  poner($('[data-mini-ritmo]'), `${nd(p.porSegundo(ahora))}/s`);
  poner($('[data-mini-leido]'), `, ${nd(p.porSegundo(ahora))} por segundo`);
  poner($('[data-pista]'), pista());
  pintarCofre();
  pintarEfectos();
  pintarMision();
  colocarOcurre();
  for (const k of ['contratar', 'party', 'mejoras', 'guarida', 'chismes', 'logros', 'partida']) if (visible(k)) pintarPanel(k);
  pintarGlobos();
  revisarChisme(ahora);
  revisarZetas();
}
function lento() {
  document.title = `${n(p.e.d)} de oro · Clic Con Todo`;
  poner($('[data-cuenta-leida]'), `${n(p.e.d)} monedas de oro, ${nd(p.porSegundo())} por segundo.`);
}

/* ---------- Lo que manda el motor ---------- */

function procesar(eventos) {
  for (const ev of eventos) {
    switch (ev.tipo) {
      case 'logro': {
        const l = LOGROS.find(x => x.id === ev.id);
        if (!l) break;
        globos.logros++;
        avisar({ titulo: `Logro: ${l.nombre}`, texto: l.chiste || l.condicion, ic: 'medalla', clase: 'logro', leer: false });
        voz(`Logro: ${l.nombre}`);
        sonar('logro');
        firmas.logros = null;
        break;
      }
      case 'historia': {
        globos.chismes++;
        avisarHistoria({ titulo: tituloHistoria(ev.id), texto: ev.texto, ic: ev.id.startsWith('party-') ? 'party:' + ev.id.slice(6) : 'pergamino', clase: 'historia', dura: 11000 });
        firmas.chismes = null;
        break;
      }
      case 'mision': {
        const ms = T.misiones || {};
        if (ev.ok) { avisar({ titulo: '¡Misión cumplida!', texto: rellenar(uno(ms.exitos) || 'Te pagan {oro}.', { oro: n(ev.oro) }), ic: 'nota', leer: false }); sonar('buena'); voz(`Misión cumplida. Ganas ${n(ev.oro)} de oro.`); }
        else { avisar({ titulo: 'Misión fallida', texto: uno(ms.fallas) || 'Se acabó el tiempo.', ic: 'nota', leer: false }); sonar('mala'); voz('Se acabó el tiempo de la misión.'); }
        pintarMision();
        break;
      }
      case 'ausencia': {
        const horas = ev.segundos / 3600;
        const cuanto = horas >= 1 ? `${nd(horas)} horas` : `${Math.round(ev.segundos / 60)} minutos`;
        avisar({ titulo: 'Mientras no estabas', texto: `Pasaron ${cuanto} y el gremio produjo ${n(ev.oro)} de oro (el ${Math.round(ev.parte * 100)} %, hasta ${ev.horas} horas).`, ic: 'fogata', dura: 9000 });
        limpiarAire();
        break;
      }
      case 'aparece':
        sonar('aparece');
        if (ev.que === 'gato') voz('Apareció el gato bailarín.');
        if (ev.que === 'd20') voz('Apareció un d20 dorado.');
        if (ev.que === 'idea') voz(`${P[ev.id].nombre} tuvo una ocurrencia.`);
        if (ev.que === 'nota') voz('Hay una misión en el tablón.');
        break;
    }
  }
}

/* ---------- Bucle ---------- */

let ultimoTick = 0, ultimoRefresco = 0, ultimoLento = 0;
function bucle(t) {
  requestAnimationFrame(bucle);
  if (!p || t - ultimoTick < 50) return;
  ultimoTick = t;
  const ahora = Date.now();
  p.tick(ahora);
  procesar(p.sacar());
  aire(ahora);
  if (t - ultimoRefresco > 260) { ultimoRefresco = t; refrescar(ahora); }
  if (t - ultimoLento > 2000) { ultimoLento = t; lento(); }
  if ((guardarEn && ahora >= guardarEn) || ahora - ultimaGuardada > 15000) guardar(true);
}
function parpadeo() {
  if (quieto()) return;
  const caras = $$('.g-miembro:not(.vacio)');
  if (!caras.length) return;
  const b = caras[Math.floor(Math.random() * caras.length)];
  const s = b.querySelector('.spr'), id = b.dataset.miembro;
  if (!s || !MAPA[id + '-2']) return;
  ponerSpr(s, id + '-2');
  setTimeout(() => ponerSpr(s, id), 170);
}

/* ---------- Acciones ---------- */

function sacudir(el) { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); sonar('no'); }
async function renombrar() {
  const presets = lista(T.gremios).slice(0, 14);
  const r = await dialogo({
    titulo: 'Nombre del gremio',
    cuerpo: presets.length ? `<p>Escribe uno o elige uno de estos:</p><div class="cc-presets">${presets.map(x => `<button type="button" class="boton chico" data-preset="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : '',
    campo: { etiqueta: 'Nombre', valor: p.e.nombre, max: 28 },
    botones: [{ id: 'cancelar', texto: 'Cancelar' }, { id: 'ok', texto: 'Guardar', principal: true }],
  });
  if (r.boton !== 'ok') return;
  const nombre = (r.valor || '').trim().replace(/\s+/g, ' ').slice(0, 28);
  if (!nombre) { p.e.nombre = 'Nombre'; p.huevo('nombre'); }
  else p.e.nombre = nombre;
  pintarNombre();
  p.premiar();
  guardar(true);
}
async function accionPartida(b) {
  const id = b.dataset.id;
  switch (b.dataset.accion) {
    case 'jugar': guardar(true); cargar(id); break;
    case 'nueva': {
      const sale = laQueSale();
      const r = await dialogo({ titulo: '¿Empezar una partida nueva?', cuerpo: '<p>La partida de ahora queda guardada en la lista y puedes volver a ella cuando quieras.</p>' + (sale ? `<p>Ya tienes ${MAX_PARTIDAS} partidas: para hacerle lugar se borra la que lleva más tiempo sin jugarse, «${esc(sale.nombre || 'Sin nombre')}».</p>` : ''), botones: [{ id: 'no', texto: 'Mejor no' }, { id: 'si', texto: 'Empezar', principal: true }] });
      if (r.boton === 'si') { guardar(true); await nueva(); }
      break;
    }
    case 'borrar': {
      const x = partidas().find(y => y.id === id);
      const r = await dialogo({ titulo: `¿Borrar «${x ? x.nombre : 'la partida'}»?`, cuerpo: '<p>No se puede deshacer.</p>', botones: [{ id: 'no', texto: 'Cancelar', principal: true }, { id: 'si', texto: 'Borrar', peligro: true }] });
      if (r.boton !== 'si') break;
      quitar('p:' + id);
      escribir('lista', partidas().filter(y => y.id !== id));
      if (id === partidaId) { const l = partidas(); if (l.length) cargar(l[0].id); else await nueva(false); }
      firmas.partida = null; pintarPartida();
      break;
    }
    case 'exportar': {
      guardar(true);
      const codigo = K.exportar(p.guardar());
      const ta = $('[data-codigo]');
      let copiado = false;
      try { await navigator.clipboard.writeText(codigo); copiado = true; } catch (e) { copiado = false; }
      ta.hidden = false; ta.value = codigo; codigoDe = partidaId; ta.focus(); ta.select();
      avisar({ titulo: copiado ? 'Código copiado' : 'Aquí está el código', texto: copiado ? 'Pégalo en otro navegador, en Partida.' : 'Selecciónalo y cópialo.', ic: 'pergamino' });
      break;
    }
    case 'importar': {
      const ta = $('[data-importar]');
      const datos = K.importar(ta.value);
      if (!datos) { avisar({ titulo: 'Ese código no sirve', texto: 'Debe empezar con CAOZ1.', ic: 'candado' }); sacudir(ta); break; }
      ta.value = '';
      guardar(true);
      usar(nuevaId(), datos);
      avisar({ titulo: 'Partida cargada', texto: `Bienvenido de vuelta, ${p.e.nombre}.`, ic: 'pergamino' });
      break;
    }
  }
}
async function campana() {
  const gana = p.famaNueva();
  const r = await dialogo({
    titulo: '¿Empezar otra campaña?',
    cuerpo: `<p>Pierdes el oro, las contrataciones y las mejoras. La party se queda en nivel 1. Ganas <b>${n(gana)}</b> de fama: +${n(gana * 5)} % de producción para siempre.</p>`,
    botones: [{ id: 'no', texto: 'Todavía no', principal: true }, { id: 'si', texto: 'Empezar otra campaña', peligro: true }],
  });
  if (r.boton !== 'si') return;
  if (p.campanaNueva()) { limpiarAire(); for (const k in firmas) firmas[k] = null; pintarTodo(); guardar(true); sonar('party'); }
}

function alClic(ev) {
  const b = ev.target.closest('button, [data-cerrar-tirada]');
  if (!b || !raiz.contains(b)) return;
  const d = b.dataset;
  if (b.getAttribute('aria-disabled') === 'true') { sacudir(b); return; }
  if ('comprar' in d) {
    const id = d.comprar, k = cantidadDe(id);
    const r = p.contratar(id, k);
    if (!r) return sacudir(b);
    b.classList.remove('compra'); void b.offsetWidth; b.classList.add('compra');
    sonar('compra');
    if (r.gratis) avisar({ titulo: 'Mohamed se lo robó', texto: `${r.gratis} ${r.gratis === 1 ? 'salió gratis' : 'salieron gratis'}: te ahorraste ${n(r.devuelto)}.`, ic: 'party:mohamed' });
    firmas.contratar = null; pintarContratar(); pintarGuarida(); pedirGuardar();
  } else if ('cantidad' in d) {
    cantidad = d.cantidad === 'max' ? 'max' : +d.cantidad;
    firmas.contratar = null; pintarContratar();
  } else if ('party' in d) {
    const r = p.subirParty(d.party);
    if (!r) return sacudir(b);
    sonar(r.nuevo ? 'party' : 'mejora');
    if (!r.nuevo) avisar({ titulo: `${P[d.party].nombre} sube a nivel ${r.nivel}`, texto: K.talento(d.party, r.nivel), ic: 'party:' + d.party });
    firmas.party = null; pintarParty(); firmas.guarida = null; pintarGuarida(); pedirGuardar();
  } else if ('mejora' in d) {
    const r = p.comprarMejora(d.mejora);
    if (!r) return sacudir(b);
    sonar('mejora');
    firmas.mejoras = null; pintarMejoras(); pedirGuardar();
    if (/^caoz/.test(d.mejora)) { firmas.partida = null; revisarZetas(); }
  } else if ('campana' in d) campana();
  else if ('miembro' in d) platicar(d.miembro, b);
  else if ('piso' in d) { const c = C[d.piso], t = uno(c.pisos) || c.chiste || c.uno; globito(b, t); voz(t); }
  else if ('tab' in d) cambiarPestana(d.grupo, d.tab);
  else if ('ver' in d) cambiarVista(d.ver);
  else if ('renombrar' in d) renombrar();
  else if ('sonido' in d) { p.e.sonido = !p.e.sonido; pintarSonido(); if (p.e.sonido) sonar('compra'); datosPartida(true); pedirGuardar(); }
  else if ('chisme' in d) { if (angosto()) cambiarVista('gremio'); cambiarPestana('gremio', 'chismes'); }
  else if ('otroChisme' in d) { siguienteChisme(); }
  else if ('accion' in d) accionPartida(b);
  else if ('cerrarTirada' in d) cerrarTirada();
  else if ('cerrarAviso' in d) quitarAviso(b.closest('.cc-aviso'));
  else if ('moneda' in d) tocarMoneda(d.moneda);
  else if ('gato' in d) tocarGato();
  else if ('dado' in d) tirar();
  else if ('idea' in d) aceptarIdea();
  else if ('nota' in d) aceptarNota();
}
function pintarSonido() {
  const b = $('[data-sonido]');
  b.setAttribute('aria-pressed', !!p.e.sonido);
  b.innerHTML = spr(p.e.sonido ? 'sonido' : 'mudo', 2);
  b.setAttribute('aria-label', 'Sonido');
}

/* ---------- Arranque ---------- */

function armar() {
  const cofre = $('[data-cofre]');
  let porPuntero = false;
  cofre.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    porPuntero = true;
    golpear(ev);
  });
  /* El clic del teclado o de un lector de pantalla llega con detail 0; el del ratón o el dedo ya se contó en pointerdown. */
  cofre.addEventListener('click', ev => { porPuntero = false; if (ev.detail > 0) return; golpear(null); });
  /* Dejar Enter apretado no golpea solo. */
  cofre.addEventListener('keydown', ev => { if (ev.repeat && (ev.key === 'Enter' || ev.key === ' ')) ev.preventDefault(); });
  cofre.addEventListener('contextmenu', ev => ev.preventDefault());
  raiz.addEventListener('pointerdown', ev => { const m = ev.target.closest('[data-moneda]'); if (m) { ev.preventDefault(); tocarMoneda(m.dataset.moneda); } });
  raiz.addEventListener('click', alClic);
  raiz.addEventListener('change', ev => {
    const a = ev.target.dataset && ev.target.dataset.ajuste;
    if (!a || !p) return;
    p.e[a] = ev.target.checked;
    if (a === 'sonido') pintarSonido();
    if (a === 'guardado') { revisarZetas(); if (p.e.guardado && p.aparecidos.d20) p.aparecidos.d20 = null; }
    pedirGuardar();
  });
  /* Pestañas con flechas */
  raiz.addEventListener('keydown', ev => {
    const tab = ev.target.closest && ev.target.closest('[role=tab]');
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) {
      const grupo = $$(`[role=tab][data-grupo=${tab.dataset.grupo}]`);
      let i = grupo.indexOf(tab);
      i = ev.key === 'Home' ? 0 : ev.key === 'End' ? grupo.length - 1 : (i + (ev.key === 'ArrowRight' ? 1 : -1) + grupo.length) % grupo.length;
      cambiarPestana(tab.dataset.grupo, grupo[i].dataset.tab, true);
      ev.preventDefault();
    }
  });
  /* Con la tirada abierta: Escape la cierra desde cualquier parte y Tab no sale de la carta. */
  document.addEventListener('keydown', ev => {
    if (!tiradaAbierta || $('[data-dialogo]').open) return;
    if (ev.key === 'Escape') { ev.preventDefault(); cerrarTirada(); }
    else if (ev.key === 'Tab') { ev.preventDefault(); ($('[data-tirada] .boton') || $('[data-tirada] .t-carta')).focus(); }
  });
  /* «duende», escrito con el teclado */
  let buf = '';
  document.addEventListener('keydown', ev => {
    if (!p || ev.ctrlKey || ev.metaKey || ev.altKey || ev.key.length !== 1) return;
    if (ev.target.closest && ev.target.closest('input, textarea')) return;
    buf = (buf + ev.key.toLowerCase()).slice(-6);
    if (buf === 'duende') { buf = ''; avisar({ titulo: '¡Soy goblin, no duende!', texto: 'Machete se ofendió. Con razón.', ic: 'party:machete' }); p.huevo('duende'); }
  });
  /* Otra pestaña con la misma partida */
  addEventListener('storage', ev => {
    if (ev.key !== CLAVE + 'pestana' || !ev.newValue || !p) return;
    let x = null; try { x = JSON.parse(ev.newValue); } catch (e) { x = null; }
    if (!x || x.id === pestanaId || x.partida !== partidaId || pausada || !(x.t > pestanaDesde)) return;
    pausar();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') guardar(true); });
  addEventListener('pagehide', () => guardar(true));
  setInterval(parpadeo, 900);
}

function pausar() {
  pausada = true;
  dialogo({ titulo: 'La partida está abierta en otra pestaña', cuerpo: '<p>Para no pisar lo que haces allá, esta pestaña dejó de guardar. Recárgala para seguir aquí.</p>', botones: [{ id: 'ok', texto: 'Entendido', principal: true }] });
}

async function arrancar(caliente) {
  prepararSprites();
  armar();
  if (caliente && caliente.e && caliente.id) { partidaId = caliente.id; p = new Partida(caliente.e); pintarTodo(); if (caliente.pausada) pausar(); }
  else {
    const l = partidas();
    const actual = leer('actual');
    if (l.length > 1) await elegirPartida(l);
    else if (l.length === 1) cargar(l[0].id);
    else if (actual && leer('p:' + actual)) cargar(actual);
    else await nueva();
  }
  pintarSonido();
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => (p ? { id: partidaId, e: p.guardar(), pausada } : {}));
  requestAnimationFrame(bucle);
}

const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(d => arrancar(d)); else arrancar(hot && hot.data || {});
})();
