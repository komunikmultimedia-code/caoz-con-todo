// Partes comunes: menú activo, retratos provisionales, el D20 flotante y huevos de pascua.
{
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  CCT.esc = esc;
  CCT.guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  CCT.leer = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

  // Retrato provisional mientras llegan las ilustraciones o fotos:
  // un pendón del color de cada quien, colgado de una vara de oro, con sus iniciales bordadas.
  let nRetrato = 0;
  CCT.retrato = (nombre, color) => {
    const ini = nombre.replace(/^(El|La) /, '').split(/\s+/).filter(w => /^\p{Lu}/u.test(w)).map(w => w[0]).join('').slice(0, 2).toUpperCase() || nombre[0].toUpperCase();
    const k = 'pend' + (++nRetrato);
    const tela = 'M30 18H130V166L118 158L107 180L95 164L80 194L65 164L53 180L42 158L30 166Z';
    return `<svg viewBox="0 0 160 200" role="img" aria-label="Retrato provisional de ${esc(nombre)}">
      <defs>
        <linearGradient id="${k}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c8"/><stop offset=".45" stop-color="#f3c46d"/><stop offset="1" stop-color="#a55411"/></linearGradient>
        <linearGradient id="${k}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".2" stop-color="#000" stop-opacity=".06"/><stop offset=".38" stop-color="#000" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#000" stop-opacity=".24"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
        <linearGradient id="${k}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".2" stop-color="#000" stop-opacity=".05"/><stop offset=".7" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
      </defs>
      <path d="${tela}" fill="${color}"/>
      <path d="${tela}" fill="url(#${k}p)"/>
      <path d="${tela}" fill="url(#${k}v)"/>
      <path d="M38 25H122V152M38 25V152" fill="none" stroke="url(#${k}o)" stroke-width="1.6" stroke-opacity=".85"/>
      <path d="M80 44L86 52L80 60L74 52Z" fill="url(#${k}o)"/>
      <text x="80" y="118" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="800" font-size="${ini.length > 1 ? 40 : 50}" fill="url(#${k}o)" stroke="#1a0905" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${esc(ini)}</text>
      <path d="M64 134H96" stroke="url(#${k}o)" stroke-width="1.4" stroke-opacity=".8"/>
      <rect x="16" y="10" width="128" height="8" rx="4" fill="url(#${k}o)" stroke="#5e2a08" stroke-width=".8"/>
      <circle cx="13" cy="14" r="7" fill="url(#${k}o)" stroke="#5e2a08" stroke-width=".8"/>
      <circle cx="147" cy="14" r="7" fill="url(#${k}o)" stroke="#5e2a08" stroke-width=".8"/>
    </svg>`;
  };

  // Enlace de apoyo: si no hay Patreon configurado, lleva al canal.
  document.querySelectorAll('[data-apoyo]').forEach(a => { a.href = CCT.enlaces.patreon || CCT.enlaces.youtube; });
  document.querySelectorAll('[data-link]').forEach(a => { a.href = CCT.enlaces[a.dataset.link]; });

  // Marca la página actual en el menú.
  const aqui = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.menu a').forEach(a => { if (a.getAttribute('href') === aqui) a.setAttribute('aria-current', 'page'); });

  // A 900 px o menos, con la página bajada, la fila del logotipo y de «¿Quieres apoyar?» se esconde arriba. Si entra el foco
  // de teclado, el CSS pega el encabezado entero (:has(:focus-visible)); «abierto» lo mantiene así mientras el foco siga
  // dentro, aunque después se haga clic en el menú. Con ratón o dedo no se abre.
  const cab = $('header.top');
  if (cab) {
    cab.addEventListener('focusin', ev => { if (ev.target.matches(':focus-visible')) cab.classList.add('abierto'); });
    cab.addEventListener('focusout', ev => { if (!cab.contains(ev.relatedTarget)) cab.classList.remove('abierto'); });
  }

  // D20 flotante: «Tiren iniciativa». Medallón de hierro con aro de oro y un dado de oro al centro;
  // la estrella de púas va detrás, en el CSS.
  const dado = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="d20-disco" cx=".4" cy=".34"><stop offset="0" stop-color="#4d3e35"/><stop offset=".68" stop-color="#1a110d"/><stop offset="1" stop-color="#070403"/></radialGradient>
      <linearGradient id="d20-aro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde8b7"/><stop offset=".45" stop-color="#c07a22"/><stop offset=".55" stop-color="#7d360a"/><stop offset="1" stop-color="#f3c46d"/></linearGradient>
    </defs>
    <circle cx="50" cy="50" r="47" fill="url(#d20-disco)" stroke="url(#d20-aro)" stroke-width="4"/>
    <circle cx="50" cy="50" r="42.5" fill="none" stroke="#f3c46d" stroke-opacity=".4" stroke-width="1.2" stroke-dasharray="1.4 3.4 2.6 2.8"/>
    <g transform="translate(50 50.5) scale(.76) translate(-50 -50)">
      <polygon points="50,3 7,27 50,22" fill="#fde8b7"/><polygon points="50,3 93,27 50,22" fill="#f6d38c"/>
      <polygon points="7,27 50,22 23,66" fill="#e4a548"/><polygon points="93,27 50,22 77,66" fill="#c98a34"/>
      <polygon points="7,27 23,66 7,73" fill="#b8651a"/><polygon points="93,27 77,66 93,73" fill="#8a4510"/>
      <polygon points="23,66 77,66 50,97" fill="#a55411"/><polygon points="7,73 23,66 50,97" fill="#7d360a"/><polygon points="93,73 77,66 50,97" fill="#5e2a08"/>
      <polygon points="50,22 77,66 23,66" fill="#f3c46d"/>
      <g fill="none" stroke="#2b1105" stroke-width="1.8" stroke-linejoin="round">
        <polygon points="50,3 93,27 93,73 50,97 7,73 7,27"/>
        <polygon points="50,22 77,66 23,66"/>
        <path d="M50,22 50,3 M50,22 7,27 M50,22 93,27 M23,66 7,27 M23,66 7,73 M23,66 50,97 M77,66 93,27 M77,66 93,73 M77,66 50,97"/>
      </g>
      <path d="M50 5.5L89 27.5" stroke="#fff6dc" stroke-width="1" opacity=".6"/>
    </g>
    <text id="d20n" x="50" y="59" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="22" fill="#2b1105" stroke="#fde8b7" stroke-width=".8" stroke-opacity=".35" paint-order="stroke">20</text>
  </svg>`;
  // El globo es solo visual. Al lector de pantalla le llegan las tiradas y el «duende» por #voz,
  // y no el recordatorio que vuelve cada 45 s.
  document.body.insertAdjacentHTML('beforeend',
    `<button class="d20" id="d20" type="button" aria-label="Tirar un D20 de iniciativa">${dado}</button>
     <div class="globo" id="globo" aria-hidden="true">¡Tiren iniciativa!<small>Toca el dado</small></div>
     <p class="solo-lector" id="voz" role="status"></p>`);
  const btn = $('#d20'), num = $('#d20n'), globo = $('#globo'), voz = $('#voz');

  const frases = [
    [1, 1, ['Un 1. Los unos de Adreida te mandan saludos.', 'Pifia. Alguien ya está gritando «lo tanqueo».', 'Un 1. Gero sonríe y no dice nada.']],
    [2, 5, ['Actúas después de Thal. Suerte.', 'Te tocó el último turno. Ve buscando el baño, como Mohamed.', 'Machete tira más alto que tú.']],
    [6, 10, ['Ni muy muy, ni tan tan. Ve pidiendo un «Whats» al grupo.', 'Turno de en medio: tiempo de sobra para un backflip.', 'Pasas, pero Fender ya empezó a cantar.']],
    [11, 15, ['Buen turno. Rafaela ya huele a palomitas.', 'Le ganas al mirrey. Él sigue buscando el after.', 'Actúas antes que los kobolds. Algo es algo.']],
    [16, 19, ['¡Primero que todos! Talesyn ya está pidiendo leche.', 'Excelente. Hasta Plup lo oyó sin ver.', 'Rápido como Thunder Step.']],
    [20, 20, ['¡20 natural! Gero ya está sudando.', '¡Crítico! Machete estaría orgulloso.', '¡20! Adreida no reconoce ese número.']]
  ];
  const historial = CCT.leer('cct-d20') || [];
  let ocultar, tiradasPagina = 0;
  const decir = (html, crit, pifia, dicho) => {
    if (dicho) voz.textContent = dicho;
    globo.innerHTML = html; globo.classList.toggle('crit', !!crit); globo.classList.toggle('pifia', !!pifia); globo.hidden = false;
    clearTimeout(ocultar); ocultar = setTimeout(() => { globo.hidden = true; }, 6000);
  };
  btn.addEventListener('click', () => {
    const r = 1 + Math.floor(Math.random() * 20);
    btn.classList.remove('gira'); void btn.offsetWidth; btn.classList.add('gira');
    let n = 0;
    // Con «reducir movimiento» el número no baila: sale el resultado de una vez.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) num.textContent = r;
    else { const t = setInterval(() => { num.textContent = 1 + Math.floor(Math.random() * 20); if (++n > 8) { clearInterval(t); num.textContent = r; } }, 90); }
    const grupo = frases.find(([a, b]) => r >= a && r <= b)[2];
    const frase = grupo[Math.floor(Math.random() * grupo.length)];
    historial.unshift(r); historial.length = Math.min(historial.length, 5); CCT.guardar('cct-d20', historial);
    // Contado también en memoria, por si el almacenamiento no está disponible.
    const tiradas = Math.max(+CCT.leer('cct-d20-n') || 0, tiradasPagina) + 1;
    tiradasPagina = tiradas;
    CCT.guardar('cct-d20-n', tiradas);
    setTimeout(() => {
      decir(`<span class="n">${r}</span>${esc(frase)}<small>Últimas tiradas: ${historial.join(' · ')}</small>`, r === 20, r === 1, `${r}. ${frase}`);
      if (r === 20) abrirPuerta('Con el 20 natural', `${r}. ${frase}`);
      else if (tiradas === 20 && !CCT.leer('cct-guarida')) abrirPuerta('De tanto tirar', `${r}. ${frase}`);
    }, 850);
  });
  // El aviso inicial usa el mismo temporizador: si alguien tira antes de los 5 s, su resultado dura sus 6 s completos.
  ocultar = setTimeout(() => { globo.hidden = true; }, 5000);
  setInterval(() => { if (globo.hidden && !document.hidden) decir('¡Tiren iniciativa!<small>Toca el dado</small>'); }, 45000);

  // Entrada escondida a Clic Con Todo (juego.html), el minijuego de fans. No está en el menú: la abre un 20 natural
  // en este dado, escribir «caoz» o la vigésima tirada (para quien no tiene teclado). Una vez encontrada,
  // queda a la mano en el pie de página.
  const puertaSvg = `<svg viewBox="0 0 34 40" aria-hidden="true">
    <defs><radialGradient id="puerta-luz" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#fde8b7"/><stop offset=".5" stop-color="#eb8d17"/><stop offset="1" stop-color="#5e0b02"/></radialGradient></defs>
    <path d="M3 39V17a14 14 0 0 1 28 0v22z" fill="#140d0a" stroke="#f3c46d" stroke-width="2"/>
    <path d="M8 39V18a9 9 0 0 1 18 0v21z" fill="url(#puerta-luz)"/>
    <path d="M8 39V18a9 9 0 0 1 9-9v30z" fill="#3b2d25" stroke="#2b1105" stroke-width="1"/>
    <circle cx="14" cy="26" r="1.4" fill="#f3c46d"/>
  </svg>`;
  const piePuerta = () => {
    const col = document.querySelector('footer.pie .wrap > div:nth-child(2)');
    if (col && !col.querySelector('a[href="juego.html"]')) col.insertAdjacentHTML('beforeend', '<a href="juego.html">Clic Con Todo</a>');
  };
  // «antes» es lo que el lector de pantalla iba a oír de la tirada: va junto al aviso de la puerta, que si no lo pisaría.
  function abrirPuerta(como, antes = '') {
    CCT.guardar('cct-guarida', true);
    let p = document.getElementById('puerta');
    if (!p) {
      document.body.insertAdjacentHTML('beforeend',
        `<div class="puerta" id="puerta"><a href="juego.html">${puertaSvg}<span><b>Se abrió una puerta secreta</b>Entrar a Clic Con Todo</span></a><button type="button" aria-label="Cerrar la puerta secreta">×</button></div>`);
      p = document.getElementById('puerta');
      // Al cerrarla con el teclado, el foco vuelve al dado en vez de perderse.
      p.querySelector('button').addEventListener('click', () => { if (p.contains(document.activeElement)) btn.focus(); p.remove(); });
    }
    p.classList.remove('abre'); void p.offsetWidth; p.classList.add('abre');
    voz.textContent = `${antes ? antes + ' ' : ''}${como}, se abrió una puerta secreta junto al dado: un enlace a Clic Con Todo, el minijuego escondido.`;
    piePuerta();
  }
  if (CCT.leer('cct-guarida')) piePuerta();

  // Huevos de pascua: escribe «duende» o «caoz» en cualquier parte.
  let buf = '';
  addEventListener('keydown', e => {
    // Los atajos con Ctrl, ⌘ o Alt no cuentan, ni lo que se escribe en un campo de texto.
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('textarea,select,[contenteditable],input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset])')) return;
    buf = (buf + (e.key.length === 1 ? e.key.toLowerCase() : '')).slice(-6);
    if (buf === 'duende') decir('«¡Soy goblin, no duende!»<small>Brick, ofendido</small>', false, false, '«¡Soy goblin, no duende!» Brick, ofendido');
    if (buf.endsWith('caoz')) { buf = ''; decir('Algo cruje detrás del dado…<small>Ve abajo, junto al dado</small>'); abrirPuerta('Escribiste «caoz»'); }
  });
}
// La foto de cada quien en su marco de oro; sin foto, el pendón con iniciales.
// Las imágenes de relleno hechas con IA llevan la etiqueta «Provisional».
CCT.imagen = x => {
  const e = CCT.esc;
  if (!x.foto) return `<div class="foto">${CCT.retrato(x.nombre, x.color)}</div>`;
  const alt = x.provisional ? `Imagen provisional de ${x.nombre}, hecha con IA` : x.fotoDe ? `${x.nombre}, ${x.fotoDe}` : x.nombre;
  const prov = x.provisional ? '<span class="prov" aria-hidden="true">Provisional</span>' : '';
  // Con huevo de pascua, la foto es un botón que abre su ventana (huevo.id es el id del <dialog>) y lo dice huevo.etiqueta.
  if (x.huevo) return `<button type="button" class="foto cuadro huevo" data-huevo="${e(x.huevo.id)}" aria-haspopup="dialog" aria-label="${e(x.huevo.etiqueta)}"><img src="${e(x.foto)}" alt="" width="360" height="450" decoding="async">${prov}<span class="toc" aria-hidden="true">toc, toc</span></button>`;
  return `<div class="foto cuadro"><img src="${e(x.foto)}" alt="${e(alt)}" width="360" height="450" decoding="async">${prov}</div>`;
};

// Ventanas (<dialog>) sobre la página: Esc, la × o un clic fuera las cierran, y el foco vuelve a donde estaba.
// Devuelve la función que la abre. Solo cierra un clic que empezó y terminó fuera del recuadro (no el relleno
// ni el final de una selección), y no el segundo clic de un doble clic que la abrió. Al cerrar, si se llegó
// con el teclado y lo que tenía el foco quedó fuera de la vista, se trae a la vista.
// Con { sinCaja: true }, para una ventana que no dibuja recuadro (la nota de auxilio): lo que se ve es el fondo
// oscuro, así que también cierra un clic en su relleno o entre sus piezas, aunque caiga dentro del <dialog>.
CCT.ventana = (dlg, { sinCaja = false } = {}) => {
  const fuera = ev => {
    const r = dlg.getBoundingClientRect();
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) return true;
    // Dentro de una ventana sin caja también cuenta como fuera lo que deja ver el fondo, salvo su barra de
    // desplazamiento. Se mira qué hay en el punto porque el clic de un arrastre que empezó en lo oscuro le llega
    // a la ventana aunque se suelte sobre la hoja o un botón.
    return sinCaja && ev.clientX < r.left + dlg.clientLeft + dlg.clientWidth && ev.clientY < r.top + dlg.clientTop + dlg.clientHeight
      && document.elementFromPoint(ev.clientX, ev.clientY) === dlg;
  };
  const teclado = el => { try { return el.matches(':focus-visible'); } catch (e) { return false; } };
  let desdeFuera = false, antes = null, tecla = null;
  dlg.addEventListener('pointerdown', ev => { desdeFuera = ev.target === dlg && fuera(ev); });
  dlg.addEventListener('click', ev => { if (desdeFuera && ev.detail < 2 && ev.target === dlg && fuera(ev)) dlg.close(); desdeFuera = false; });
  // Enter o Espacio sostenidos no vuelven a activar la × ni, ya cerrada la ventana, lo que recibe el foco (el botón
  // que la abrió): se frenan las repeticiones de la pulsación que empezó dentro, hasta que se suelta la tecla.
  dlg.addEventListener('keydown', ev => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    if (!ev.repeat) tecla = ev.key;
    else if (ev.target.closest('.cerrar')) ev.preventDefault();
  });
  document.addEventListener('keydown', ev => { if (!ev.repeat) tecla = null; else if (!dlg.open && ev.key === tecla) ev.preventDefault(); }, true);
  document.addEventListener('keyup', ev => { if (ev.key === tecla) tecla = null; }, true);
  dlg.addEventListener('close', () => {
    if (!antes || !antes.focus) return;
    antes.focus({ preventScroll: true });
    if (teclado(antes)) antes.scrollIntoView({ block: 'nearest' });
  });
  // Abre siempre desde arriba: el navegador recuerda dónde se quedó la vez anterior.
  return () => { if (dlg.open) return; antes = document.activeElement; dlg.showModal(); dlg.scrollTop = 0; };
};

// Dibuja fichas con el formato del boceto: datos a la izquierda, foto a la derecha.
CCT.ficha = (x, extra) => {
  const e = CCT.esc;
  const campo = (t, v) => `<dt>${t}</dt>` + (v ? `<dd>${e(v)}</dd>` : '<dd class="vacio">Por llenar</dd>');
  return `<article class="ficha${x.foto ? ' con-foto' : ''}" style="--c:${x.color}" data-g="${x.grupo}">
    <div>
      <h2>${e(x.nombre)}</h2>
      <div class="rol">${e(x.ficha || x.papel)}</div>
      <dl>
        ${campo('Apodo', x.apodo)}${campo('Comida favorita', x.comida)}${campo('Animal favorito', x.animal)}
        ${campo('Hobbie favorito', x.hobbie)}${campo('Curiosidad', x.curiosidad)}${extra || ''}
      </dl>
    </div>
    ${CCT.imagen(x)}
  </article>`;
};

CCT.filtrar = (raiz) => {
  const botones = [...document.querySelectorAll('.filtros button')];
  botones.forEach(b => b.addEventListener('click', () => {
    botones.forEach(o => o.setAttribute('aria-pressed', o === b));
    raiz.querySelectorAll('.ficha').forEach(f => { f.hidden = b.dataset.f !== 'todos' && f.dataset.g !== b.dataset.f; });
  }));
};
