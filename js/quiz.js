{
  const caja = document.getElementById('quiz');
  const e = CCT.esc, Q = CCT.quiz;
  const por = Object.fromEntries(CCT.personajes.map(p => [p.id, p]));

  // Por qué te tocó: una línea por resultado posible.
  const perfil = {
    moh: 'Saltas primero y explicas después. Tu magia es puro truco, pero nadie mira tus manos.',
    fen: 'Todo lo resuelves con una canción, un disfraz o una mentira. Y casi siempre te sale.',
    adr: 'Primero el golpe, luego las preguntas. Ruda sin saña, y en secreto ves K-dramas.',
    raf: 'Predicas la paz con toda sinceridad… y eres la persona más peligrosa del grupo.',
    tal: 'Vanidoso sin crueldad, sabio del grupo e imán de aprietos. Todo lo humano te fascina.',
    pac: 'Llegaste al final y te ganaste tu lugar a pulso. Te ríes para no hablar de lo serio.',
    mac: 'Leal hasta el final. No sabes leer, pero eres el que guarda todo lo valioso.',
    eri: 'Honrado hasta la ingenuidad: pides leche en la taberna y cubres a todos con tu escudo.',
    jua: 'Pones las reglas de tu casa y te quedas a cubrir la huida de los demás.',
    tla: 'No necesitas que te rescaten: tú tienes un plan y un ejército.',
    plu: 'Exiges respeto (y que pronuncien bien tu nombre). Siempre ganas los volados.',
    cor: 'Sabes lo que nadie más sabe y lo cuentas con acento. Presumes la barba.',
    bob: 'Tranquilo, hermano. Contigo un descanso corto rinde como largo.',
    thl: 'Juegas a largo plazo, actúas de lejos y siempre buscas la herida de cada quien.',
    dra: 'Vida de lujo, escolta incluida. Nunca has peleado en serio, pero el after no se pierde.',
    luc: 'Para ti todo es un contrato. Y lees la letra chiquita mejor que nadie.'
  };

  let est = CCT.leer('cct-quiz') || { i: 0, r: [] };
  const fin = CCT.leer('cct-quiz-resultado');

  // Puntaje máximo de cada personaje, para que nadie gane solo por salir en más opciones.
  const max = {};
  Q.forEach(q => q.o.forEach(([, a, b]) => { max[a] = (max[a] || 0) + 2; max[b] = (max[b] || 0) + 1; }));

  const calcular = () => {
    const pts = {}, ultimo = {};
    est.r.forEach((k, i) => {
      const [, a, b] = Q[i].o[k];
      pts[a] = (pts[a] || 0) + 2; pts[b] = (pts[b] || 0) + 1; ultimo[a] = i; ultimo[b] = i;
    });
    return Object.keys(pts).sort((x, y) => pts[y] / max[y] - pts[x] / max[x] || ultimo[y] - ultimo[x])[0];
  };

  const pregunta = enfocar => {
    const q = Q[est.i];
    caja.innerHTML = `<div class="barra" aria-hidden="true"><i style="width:${est.i / Q.length * 100}%"></i></div>
      <span class="qnum">${est.i + 1} / ${Q.length}</span>
      <h2>${e(q.p)}</h2>
      <div class="opciones">${q.o.map((o, k) => `<button type="button" data-k="${k}">${e(o[0])}</button>`).join('')}</div>`;
    if (enfocar) {
      // Si la pregunta nueva quedó bajo el encabezado pegado (pasa al llegar con Tab a la última opción), se sube a la vista.
      const techo = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (caja.getBoundingClientRect().top < techo) caja.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      caja.querySelector('button').focus({ preventScroll: true });
    }
  };

  const resultado = (id, fecha) => {
    const p = por[id];
    caja.innerHTML = `<div class="resultado" style="--c:${p.color}">
      ${CCT.imagen(p)}
      <div>
        <p class="pacto"><span class="sello-fuego" aria-hidden="true"><img src="img/fuego.jpg" alt="" width="224" height="280"></span><span class="sello">Pacto firmado el ${e(fecha)}</span></p>
        <h2 class="eres">Eres ${e(p.nombre)}</h2>
        <p class="perfil">${e(perfil[id])}</p>
        <p class="mute">${e(p.curiosidad)}</p>
        <div class="acciones">
          <a class="btn alt" href="personajes.html">Ver a todos</a>
        </div>
      </div>
    </div>`;
  };

  caja.addEventListener('click', ev => {
    const b = ev.target.closest('.opciones button');
    // El segundo clic de un doble clic o de un doble toque (detail 2) no contesta la pregunta siguiente sin haberla visto.
    if (!b || ev.detail > 1) return;
    est.r[est.i] = +b.dataset.k; est.i++;
    if (est.i < Q.length) { CCT.guardar('cct-quiz', est); pregunta(true); return; }
    const d = new Date(), fecha = d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
    const id = calcular();
    CCT.guardar('cct-quiz-resultado', { id, fecha });
    resultado(id, fecha);
    caja.scrollIntoView({ block: 'center' });
  });

  if (fin && por[fin.id]) resultado(fin.id, fin.fecha); else pregunta();
}
