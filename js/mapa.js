{
  // Mapa provisional: posiciones aproximadas, solo para ubicarse. x, y: el punto en el mapa de tinta y oro;
  // f: el punto en el mapa ilustrado, en píxeles de su imagen (ver «fondo»).
  // Dentro del Domo quedó todo el viaje de T1 después de DomesEdge: Heartshaven, los bosques, Valoria,
  // Raven's Keep y la cordillera con el nexo. Afuera, Waterdeep y la mitad exterior del pueblo partido.
  const lugares = [
    { n: 'Waterdeep', x: 110, y: 300, t: 'Ciudad amurallada, fuera del Domo, donde Aldrick Boss contrata al grupo. Cerca, el puente de Brick y Brock.', ep: 'T1E01' },
    { n: 'Townsfolk y DomesEdge', x: 256, y: 352, et: [-14, 48], t: 'El pueblo partido por el Domo: Townsfolk afuera, DomesEdge en ruinas adentro.', ep: 'T1E02 a T1E05 · T1E16' },
    { n: 'Heartshaven', x: 312, y: 282, f: [486, 556], t: 'Ciudad muda y destruida donde nadie muere. Bajo ella hay algo enterrado.', ep: 'T1E05 · T2E14 a T2E16' },
    { n: 'Valoria', x: 398, y: 238, f: [766, 346], memorial: true, t: 'La gran ciudad del Domo: amurallada, partida por un río y con muelles. Ahí la violencia está prohibida por regla y está el antro de Juan.', ep: 'T1E06, T1E07 y T1E13 · T2E14' },
    { n: 'Raven’s Keep', x: 490, y: 166, t: 'Fuerte de Thal en una montaña nevada, al pie de la cordillera. Ahí se guarda una llave muy importante.', ep: 'T1E07 a T1E12' },
    { n: 'La cordillera y el nexo', x: 384, y: 132, et: [0, -40], t: 'Aldea nevada de los Boss y una puerta flotante en la cima.', ep: 'T1E15 y T1E16' },
    { n: 'Roca Grande', x: 722, y: 372, t: 'Isla duergar con máquinas de vapor, minas y gigantes esclavizados.', ep: 'T2E03 a T2E10' },
    { n: 'Sarvalid', x: 790, y: 146, t: 'Ciudad de los gigantes de las nubes, más allá de la cascada donde acaba el mar.', ep: 'T2E10 a T2E13' }
  ];
  // El memorial que se abre desde Valoria: el homenaje del sitio a los que perdimos en el camino, una estatua por
  // cada quien, con su botón en la placa. (En el show, el epílogo levanta las del grupo que venció a Thal.)
  // ep: dónde cayó cada quien. img: la estatua en vertical 2:3. cielo: su máscara, opaca donde hay cielo
  // detrás de la estatua, para que nubes y aves pasen por detrás (ver LEEME). provisional: true lleva la etiqueta.
  // pie: lo que dice el show de cada quien. Sin img se ve un pedestal vacío con el nombre.
  const estatuas = [
    { n: 'Eric y Machete', ep: 'T1E12 · T1E16', img: 'img/estatuas/eric-machete.jpg', cielo: 'img/estatuas/eric-machete-cielo.png', provisional: true,
      alt: 'Estatua dorada de Eric, con armadura y capa, de brazos cruzados y con Machete sentado en el hombro, frente a las torres de una ciudad.',
      pie: 'Eric cayó cubriendo al grupo con su escudo del aliento de Thal (T1E12), y Machete, convertido en Rul, se interpuso ante ese mismo aliento (T1E16). La estatua de los dos ya estaba en el pueblo de Talia (T2E14).' },
    { n: 'Mohamed', ep: 'T2E02', pie: 'Murió cazando un roc por una apuesta con Brick (T2E02).' },
    { n: 'Juan', ep: 'T2E16', pie: 'Encendió con su alma la armadura matadioses y peleó contra Thal hasta agotarla (T2E16).' },
    { n: 'Talesyn', ep: 'T2E16', pie: 'Renunció a su alma celestial para pilotar el titán y decapitar a Thal (T2E16).' }
  ];
  // Mapa ilustrado. Por ahora es uno provisional, a tinta sobre pergamino y hecho con IA, que solo marca Valoria
  // y Heartshaven: los lugares sin «f» no salen en él. ancho y alto son los de la imagen, en píxeles, y rotulo
  // es dónde va escrito «El Domo», también en píxeles de la imagen: si cambia la imagen, cambia con ella. En el
  // teléfono empieza centrado en los nombres de los lugares. Con fondo: null vuelve el mapa de tinta y oro,
  // con todos los lugares.
  const fondo = { src: 'img/mapa-tinta.webp', ancho: 1344, alto: 756, rotulo: [671, 95] };
  // La imagen va entera y centrada en el recuadro de 900 × 480, con un margen oscuro alrededor.
  const F = fondo && (() => {
    const s = Math.min(440 / fondo.alto, 860 / fondo.ancho), w = fondo.ancho * s, h = fondo.alto * s;
    return { s, w, h, x: (900 - w) / 2, y: (480 - h) / 2 };
  })();
  const punto = p => [F.x + p[0] * F.s, F.y + p[1] * F.s];

  const e = CCT.esc;
  // La etiqueta va debajo del rombo salvo que el lugar diga otra cosa en «et» (desplazamiento desde el rombo):
  // la cordillera la lleva arriba para no pisar las montañas, y Townsfolk afuera del Domo, bajo su anillo.
  const ET = [0, 40];
  const D = { x: 370, y: 240, r: 160 };
  // Olas sueltas en el mar, como en los mapas grabados.
  const olas = [[40, 110], [110, 50], [200, 36], [300, 24], [650, 150], [690, 300], [812, 300], [860, 240], [858, 330], [600, 456], [690, 456], [790, 456]]
    .map(([x, y]) => `<path d="M${x} ${y}q5-5 10 0t10 0"/>`).join('');
  const costa = 'M34 452C14 380 30 280 66 214C96 160 150 118 214 92C270 68 330 38 402 40C478 42 560 50 606 88C648 122 660 190 640 246C622 300 640 350 610 392C578 434 500 446 420 452C330 460 220 470 130 466C90 464 54 462 34 452Z';
  const roca = 'M664 352c30-32 112-34 140-2s8 72-60 72-112-38-80-70z';
  const pico = (a, b, c, h) => `<polygon points="${a},${h} ${b[0]},${b[1]} ${c},${h}" fill="#1d1512"/><polygon points="${b[0]},${b[1]} ${b[0]},${h} ${c},${h}" fill="#000" fill-opacity=".35" stroke="none"/>`;
  const nieve = ([x, y], s) => `<path d="M${x} ${y}l${-9 * s} ${15 * s} ${4 * s}-${3 * s} ${5 * s} ${5 * s} ${5 * s}-${5 * s} ${4 * s} ${3 * s}z"/>`;
  const arbol = ([x, y]) => `<path d="M${x} ${y - 12}l7 12h-4l5 8h-16l5-8h-4z"/><path d="M${x} ${y + 8}v4"/>`;
  const dibujo = `
    <rect width="900" height="480" fill="url(#m-mar)"/>
    <g fill="none" stroke="#cfa868" stroke-opacity=".3" stroke-width="1.3" stroke-linecap="round">${olas}</g>
    <g fill="none" stroke="#cfa868">
      <path d="${costa}" stroke-opacity=".06" stroke-width="30"/><path d="${costa}" stroke-opacity=".12" stroke-width="12"/>
      <path d="${roca}" stroke-opacity=".06" stroke-width="26"/><path d="${roca}" stroke-opacity=".12" stroke-width="10"/>
    </g>
    <path d="${costa}" fill="url(#m-tierra)" stroke="url(#m-oro)" stroke-width="1.8"/>
    <path d="M74 428C54 340 74 252 124 202S240 98 360 86s220 18 250 80 0 140-40 190-120 66-230 74-240 36-266-2z" fill="#46362a" opacity=".45"/>
    <g fill="none" stroke="#cfa868" stroke-opacity=".32" stroke-width="1.2" stroke-linecap="round">
      <path d="M96 232q6-7 12 0M112 244q6-7 12 0M92 400q6-7 12 0M112 412q6-7 12 0M560 300q6-7 12 0M578 312q6-7 12 0M540 418q6-7 12 0M58 360q6-7 12 0"/>
    </g>
    <path d="${roca}" fill="url(#m-tierra)" stroke="url(#m-oro)" stroke-width="1.6"/>
    <g fill="none" stroke="#e8dcc4" stroke-opacity=".45" stroke-width="1.2"><circle cx="742" cy="340" r="4"/><circle cx="750" cy="328" r="6"/><circle cx="760" cy="312" r="8"/></g>
    <circle cx="${D.x}" cy="${D.y}" r="${D.r * 1.28}" fill="url(#m-brillo)"/>
    <circle cx="${D.x}" cy="${D.y}" r="${D.r}" fill="url(#m-domo)" fill-opacity=".62"/>
    <path d="M368 178C374 198 392 214 398 238S428 296 474 322S566 366 608 392" fill="none" stroke="#6d8f9c" stroke-opacity=".55" stroke-width="3.2" stroke-linecap="round"/>
    <g fill="#140e0b" stroke="#cfa868" stroke-opacity=".5" stroke-width="1.1" stroke-linejoin="round">${[[306, 222], [324, 236], [340, 214], [354, 232]].map(arbol).join('')}</g>
    <g stroke="url(#m-oro)" stroke-width="1.4" stroke-linejoin="round">
      ${pico(292, [326, 130], 360, 176)}${pico(338, [384, 104], 430, 176)}${pico(410, [444, 132], 478, 176)}${pico(456, [490, 142], 520, 192)}
      <polygon points="364,180 386,150 408,180" fill="#1d1512"/>
    </g>
    <g fill="#eadfca" fill-opacity=".85">${nieve([326, 130], 1)}${nieve([384, 104], 1.3)}${nieve([444, 132], 1)}${nieve([490, 142], 1.1)}</g>
    <g fill="none" stroke="#cfa868" stroke-opacity=".4" stroke-width="1"><path d="M332 150l10 24M390 126l12 48M398 148l8 26M450 152l9 22M496 162l8 26"/></g>
    <circle cx="${D.x}" cy="${D.y}" r="${D.r}" fill="none" stroke="#e21d06" stroke-opacity=".85" stroke-width="1.8"/>
    <circle cx="${D.x}" cy="${D.y}" r="${D.r - 10}" fill="none" stroke="#eb8d17" stroke-opacity=".3" stroke-dasharray="2 7"/>
    <text x="178" y="142" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="21" fill="#eb8d17" stroke="#0b0807" stroke-width="5" stroke-linejoin="round" paint-order="stroke">El Domo</text>
    <path d="M712 156a22 22 0 0 1 8-42a30 30 0 0 1 52-14a28 28 0 0 1 50 10a22 22 0 0 1 22 40z" fill="#1f1814" stroke="#e8dcc4" stroke-opacity=".7" stroke-width="1.4"/>
    <g fill="#1d1512" stroke="url(#m-oro)" stroke-width="1.1" stroke-linejoin="round">
      <path d="M744 112V92H752V112Z"/><path d="M742 92L748 80L754 92Z"/>
      <path d="M773 104V72H783V104Z"/><path d="M771 72L778 56L785 72Z"/>
      <path d="M806 110V88H814V110Z"/><path d="M804 88L810 77L816 88Z"/>
    </g>
    <g fill="none" stroke="#cfa868" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" transform="translate(0 -60)">
      <path d="M738 306q8-16 16 0M758 306q9-18 18 0M780 306q8-14 16 0"/><path d="M798 306q3-14 14-12l7 4-7 2"/><path d="M738 306q-9 6-15-3"/>
      <path d="M728 312h92" stroke-opacity=".4"/>
    </g>
    <g transform="translate(850 428)">
      <circle r="34" fill="none" stroke="#cfa868" stroke-opacity=".5" stroke-width="3" stroke-dasharray="1 4"/>
      <circle r="27" fill="none" stroke="#cfa868" stroke-opacity=".4"/>
      <path d="M0-32L5-5L32 0L5 5L0 32L-5 5L-32 0L-5-5Z" fill="#140e0b" stroke="url(#m-oro)" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M32 0L5 5L0 0ZM0 32L-5 5L0 0ZM-32 0L-5-5L0 0Z" fill="#f3c46d" fill-opacity=".75"/>
      <path d="M0-32L5-5L0 0Z" fill="#e21d06"/>
      <circle r="2.5" fill="#eb8d17"/>
    </g>
    <rect width="900" height="480" filter="url(#m-grano)" pointer-events="none"/>`;
  // En el pergamino, el nombre del Domo va escrito como los de los lugares. En esta imagen, fondo.rotulo lo pone
  // arriba y dentro del círculo, entre su borde y las montañas: así cae en la parte del mapa que se ve al abrirlo
  // en el teléfono.
  const ilustrado = fondo && `<rect width="900" height="480" fill="url(#m-mar)"/>
    <image href="${e(fondo.src)}" x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}"/>
    <text class="rotulo" x="${punto(fondo.rotulo)[0]}" y="${punto(fondo.rotulo)[1]}" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="19">El Domo</text>`;
  const svg = `<svg viewBox="0 0 900 480" role="group" aria-label="Mapa provisional de Athelgard">
    <defs>
      <radialGradient id="m-mar" cx=".42" cy=".48" r=".8"><stop offset="0" stop-color="#1a120e"/><stop offset=".6" stop-color="#100b09"/><stop offset="1" stop-color="#060403"/></radialGradient>
      <linearGradient id="m-tierra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2d23"/><stop offset="1" stop-color="#251b15"/></linearGradient>
      <radialGradient id="m-brillo"><stop offset=".62" stop-color="#e21d06" stop-opacity=".42"/><stop offset=".8" stop-color="#8c1004" stop-opacity=".16"/><stop offset="1" stop-color="#8c1004" stop-opacity="0"/></radialGradient>
      <radialGradient id="m-domo" cx=".46" cy=".4"><stop offset="0" stop-color="#140806"/><stop offset=".7" stop-color="#040202"/><stop offset="1" stop-color="#000"/></radialGradient>
      <linearGradient id="m-oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde8b7"/><stop offset=".5" stop-color="#f3c46d"/><stop offset="1" stop-color="#a55411"/></linearGradient>
      <filter id="m-grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .6  0 0 0 .07 0"/></filter>
    </defs>
    ${fondo ? ilustrado : dibujo}
    <g fill="none" stroke="url(#m-oro)"><rect x="7" y="7" width="886" height="466" stroke-opacity=".7" stroke-width="1.2"/><rect x="13" y="13" width="874" height="454" stroke-opacity=".25"/></g>
    <g fill="#120c0a" stroke="#f3c46d" stroke-width="1.2"><path d="M7 0L14 7L7 14L0 7Z"/><path d="M893 0L900 7L893 14L886 7Z"/><path d="M7 466L14 473L7 480L0 473Z"/><path d="M893 466L900 473L893 480L886 473Z"/></g>
    ${lugares.map((l, i) => { if (fondo && !l.f) return ''; const [dx, dy] = l.et || ET, [x, y] = fondo ? punto(l.f) : [l.x, l.y]; return `<g class="zona" tabindex="0" role="button" data-i="${i}" aria-label="${e(l.n)}${l.memorial ? ', con memorial' : ''}">
      <circle cx="${x}" cy="${y}" r="34" fill="transparent"/>
      <circle class="anillo" cx="${x}" cy="${y}" r="22" fill="#e21d06" fill-opacity=".2" stroke="#eb8d17" stroke-width="1.6"/>
      <circle class="foco" cx="${x}" cy="${y}" r="28" fill="none" stroke="#f3c46d" stroke-width="2" stroke-dasharray="4 3"/>
      <path class="marca" d="M${x} ${y - 15}L${x + 11} ${y}L${x} ${y + 15}L${x - 11} ${y}Z" fill="#f3c46d"/>
      <path d="M${x} ${y - 15}L${x - 11} ${y}L${x} ${y}Z" fill="#fff" fill-opacity=".42"/>
      <path d="M${x} ${y - 15}L${x + 11} ${y}L${x} ${y}Z" fill="#fff" fill-opacity=".12"/>
      <path d="M${x} ${y + 15}L${x + 11} ${y}L${x} ${y}Z" fill="#000" fill-opacity=".34"/>
      <path d="M${x} ${y + 15}L${x - 11} ${y}L${x} ${y}Z" fill="#000" fill-opacity=".12"/>
      <path d="M${x} ${y - 15}L${x + 11} ${y}L${x} ${y + 15}L${x - 11} ${y}Z" fill="none" stroke="#120c0a" stroke-width="2.5" stroke-linejoin="round"/>
      <text class="nombre" x="${x + dx}" y="${y + dy}" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="21" fill="#f3e7d3" stroke="#0b0807" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${e(l.n)}</text>
    </g>`; }).join('')}
  </svg>`;
  const mapa = document.getElementById('mapa'), info = document.getElementById('mapa-info');
  mapa.innerHTML = svg;
  mapa.classList.toggle('papel', !!fondo);

  // Memorial: una ventana sobre la página. Esc, el botón o un toque fuera la cierran, y el foco vuelve a donde estaba.
  const dlg = document.getElementById('memorial');
  if (dlg) {
    // Lo que se mueve en la escena: nubes y aves en el cielo, detrás de la estatua; pétalos y flores al frente.
    // Todo es adorno: sin «reducir movimiento» se anima solo con transform, y la ventana cerrada no dibuja nada.
    const ave = (k, esc) => `<g class="ave ${k}"><g transform="scale(${esc})"><path class="ala" d="M-7 0Q-3.5-3.6 0 0Q3.5-3.6 7 0"/></g></g>`;
    const petalo = (k, c) => `<g class="petalo ${k}"><path fill="${c}" d="M0 0q3.4-3 6.8 0q-3.4 3-6.8 0z"/></g>`;
    const flor = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(g => `<path class="hoja-flor" d="M0 0C${r * .3} ${-r * .38} ${r * .82} ${-r * .44} ${r} 0C${r * .82} ${r * .44} ${r * .3} ${r * .38} 0 0z" transform="rotate(${g - 90})"/>`).join('')}<circle class="centro" r="${r * .26}"/></g>`;
    const hoja = (x, y, giro) => `<path class="hoja" d="M0 0q4.5-3.4 9 0q-4.5 3.4-9 0z" transform="translate(${x} ${y}) rotate(${giro})"/>`;
    // Cada mata va en una esquina de abajo; cada tallo se mece por su lado. espejo: -1 la voltea para la derecha.
    const mata = (k, x, espejo) => `<g class="mata ${k}" transform="translate(${x} 300) scale(${espejo} 1)">
      <g class="tallo"><path d="M0 0C3-18-4-34 2-52"/>${hoja(1, -20, -40)}${flor(2, -52, 7)}</g>
      <g class="tallo"><path d="M9 0C13-14 11-26 18-38"/>${hoja(12, -12, -150)}${flor(18, -38, 6)}</g>
      <g class="tallo"><path d="M-4 0C-7-10-5-20-10-29"/>${flor(-10, -29, 5)}</g></g>`;
    const VIVO = `<div class="vivo" aria-hidden="true">
      <div class="cielo"><i class="nube n1"></i><i class="nube n2"></i><i class="nube n3"></i>
        <svg class="aves" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice">${ave('a1', 1.15)}${ave('a2', .8)}${ave('a3', 1)}${ave('a4', .65)}</svg></div>
      <svg class="frente" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice">
        <defs><radialGradient id="flor-petalo" cx="0" cy=".5" r="1"><stop offset=".1" stop-color="#d98a1f"/><stop offset=".45" stop-color="#f3c443"/><stop offset="1" stop-color="#fde48c"/></radialGradient></defs>
        ${mata('m1', 14, 1)}${mata('m2', 186, -1)}
        ${petalo('p1', '#f4d257')}${petalo('p2', '#f7eadf')}${petalo('p3', '#f0b54a')}${petalo('p4', '#f4d257')}${petalo('p5', '#f7eadf')}
      </svg></div>`;
    const lista = dlg.querySelector('.placa-botones'), vista = dlg.querySelector('.escena'), lienzo = vista.querySelector('.lienzo');
    lienzo.insertAdjacentHTML('beforeend', VIVO);
    const cielo = lienzo.querySelector('.cielo'), cuadro = lienzo.querySelector('.estatua-img'), prov = lienzo.querySelector('.prov');
    // Los pies de todas van en la misma celda y solo se ve el de la elegida: así mide lo del más largo y no brinca.
    const pie = vista.querySelector('figcaption');
    pie.innerHTML = estatuas.map(s => `<span hidden>${e(s.pie)}</span>`).join('');
    lista.innerHTML = estatuas.map((s, i) => `<button type="button" role="tab" id="estatua-${i}" aria-controls="estatua-vista" aria-selected="false" tabindex="-1"><span class="n">${e(s.n)}</span><span class="ep">${e(s.ep)}</span></button>`).join('');
    const tabs = [...lista.querySelectorAll('[role=tab]')];
    // Cada botón muestra su estatua; con las flechas, Inicio y Fin se pasa de una a otra, como en unas pestañas.
    const mostrar = (i, enfocar) => {
      const s = estatuas[i];
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
      if (enfocar) tabs[i].focus();
      vista.setAttribute('aria-labelledby', tabs[i].id);
      cuadro.innerHTML = s.img
        ? `<img src="${e(s.img)}" alt="${e((s.provisional ? 'Imagen provisional. ' : '') + s.alt)}" loading="lazy" decoding="async">`
        : `<div class="pedestal" role="img" aria-label="${e('Pedestal de ' + s.n + ', todavía sin estatua')}"><span class="nombre">${e(s.n)}</span><span class="pronto">Estatua en camino</span></div>`;
      const m = s.img && s.cielo ? `url("${s.cielo}")` : '';
      cielo.style.webkitMaskImage = cielo.style.maskImage = m;
      cielo.classList.toggle('sin-mascara', !m);
      prov.hidden = !s.provisional;
      [...pie.children].forEach((p, j) => { p.hidden = j !== i; });
    };
    lista.addEventListener('click', ev => { const t = ev.target.closest('[role=tab]'); if (t) mostrar(tabs.indexOf(t)); });
    lista.addEventListener('keydown', ev => {
      const i = tabs.indexOf(ev.target); if (i < 0) return;
      const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      const j = paso ? (i + paso + tabs.length) % tabs.length : ev.key === 'Home' ? 0 : ev.key === 'End' ? tabs.length - 1 : -1;
      if (j < 0) return;
      ev.preventDefault(); mostrar(j, true);
    });
    mostrar(0);
  }
  // Cómo abre y cierra, en CCT.ventana (comun.js)
  const abrir = dlg ? CCT.ventana(dlg) : () => {};

  // Al elegir un lugar, si su ficha quedó fuera de la pantalla (debajo del mapa en el teléfono, o bajo el encabezado
  // si se bajó mucho con el panel al lado), se trae a la vista; el scroll-margin del CSS deja libre la esquina del D20.
  const ver = g => {
    mapa.querySelectorAll('.zona.activa').forEach(z => z.classList.remove('activa')); g.classList.add('activa');
    const l = lugares[g.dataset.i];
    info.innerHTML = `<h2>${e(l.n)}</h2><p>${e(l.t)}</p><p class="mute">Episodios: ${e(l.ep)}</p>` +
      (l.memorial && dlg ? '<button class="btn alt" type="button" data-memorial>Ver el memorial</button>' : '');
    const memo = l.memorial && dlg;
    const r = info.getBoundingClientRect(), techo = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (r.bottom > innerHeight || r.top < techo) info.scrollIntoView({ block: 'nearest', behavior: memo || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (memo) { const html = info.innerHTML; abrir(); dlg.addEventListener('close', () => { info.innerHTML = html; }, { once: true }); }
  };
  info.addEventListener('click', ev => { if (ev.target.closest('[data-memorial]')) abrir(); });
  mapa.addEventListener('click', ev => { const g = ev.target.closest('.zona'); if (g) ver(g); });
  mapa.addEventListener('keydown', ev => { const g = ev.target.closest('.zona'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); if (!ev.repeat) ver(g); } });
  // Con Tab, el lugar enfocado se centra si quedó en la parte del mapa que no se ve. Solo con teclado:
  // con el dedo, mover el mapa entre que se toca y se suelta haría fallar el toque.
  mapa.addEventListener('focusin', ev => {
    const g = ev.target.closest('.zona');
    if (!g || !g.matches(':focus-visible')) return;
    const c = g.querySelector('.anillo').getBoundingClientRect(), m = mapa.getBoundingClientRect();
    if (c.left < m.left + 80 || c.right > m.right - 80) mapa.scrollBy({ left: (c.left + c.width / 2) - (m.left + m.width / 2), behavior: 'auto' });
  });

  // En pantallas angostas el mapa se desplaza de lado y el marco desvanece el borde que todavía tiene mapa
  // escondido. El de tinta y oro empieza centrado en el Domo. El pergamino, en los lugares marcados, para que
  // sus nombres se lean completos, y también el del Domo si todos caben.
  const marco = mapa.closest('.marco-mapa');
  const bordes = () => {
    const sobra = mapa.scrollWidth - mapa.clientWidth;
    marco.classList.toggle('mas-izq', sobra > 1 && mapa.scrollLeft > 1);
    marco.classList.toggle('mas-der', sobra > 1 && mapa.scrollLeft < sobra - 1);
  };
  const empezar = () => {
    const escala = mapa.scrollWidth / 900, cabe = mapa.clientWidth / escala - 24;
    let centro = D.x;
    if (fondo) {
      const cajas = [...mapa.querySelectorAll('.zona')].map(g => g.getBBox()), domo = mapa.querySelector('.rotulo').getBBox();
      let a = Math.min(...cajas.map(b => b.x)), z = Math.max(...cajas.map(b => b.x + b.width));
      if (Math.max(z, domo.x + domo.width) - Math.min(a, domo.x) <= cabe) { a = Math.min(a, domo.x); z = Math.max(z, domo.x + domo.width); }
      centro = (a + z) / 2;
    }
    mapa.scrollLeft = centro * escala - mapa.clientWidth / 2;
    return mapa.scrollLeft;
  };
  if (mapa.scrollWidth > mapa.clientWidth) {
    const puesto = empezar();
    // Con la letra del mapa ya cargada los nombres miden otra cosa: se vuelve a calcular si nadie movió el mapa
    if (fondo && document.fonts) document.fonts.ready.then(() => { if (mapa.scrollLeft === puesto) { empezar(); bordes(); } });
  }
  bordes();
  mapa.addEventListener('scroll', bordes, { passive: true });
  addEventListener('resize', bordes);
}
