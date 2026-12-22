{
  const raiz = document.getElementById('fichas');
  raiz.innerHTML = CCT.cazt.map(p => CCT.ficha({ ...p, grupo: p.backstage ? 'backstage' : 'mesa' })).join('');
  CCT.filtrar(raiz);

  // Huevo de pascua: la foto de Pitágoras (y solo la suya) abre una nota de auxilio pasada por debajo
  // de la puerta del estudio de edición.
  const nota = document.getElementById('auxilio'), foto = raiz.querySelector('[data-huevo="auxilio"]');
  if (nota && foto) {
    foto.addEventListener('click', CCT.ventana(nota, { sinCaja: true }));
    // La primera vez que la foto se ve entera, alguien toca dos veces desde adentro.
    if ('IntersectionObserver' in window) {
      const vigia = new IntersectionObserver(([v]) => {
        if (!v.isIntersecting) return;
        vigia.disconnect();
        setTimeout(() => { foto.classList.add('toca'); setTimeout(() => foto.classList.remove('toca'), 1600); }, 700);
      }, { threshold: .6 });
      vigia.observe(foto);
    }
    // Cada café sube el render una décima, sin llegar nunca a 100, y del otro lado de la puerta contestan.
    const respuestas = ['«¡Gracias! Ya siento las manos».', '«Otro café. Ya veo colores… ah, no: es la corrección de color».',
      '«Van tres. Ya oigo dados rodar aunque no haya nadie».', '«Creo que ya puedo salir… no: acaba de llegar otro episodio».'];
    const cuenta = n => `Van ${n} cafés. El render sigue sin llegar a 100\u00a0%.`;
    const cifra = n => n.toLocaleString('es-MX', { maximumFractionDigits: 1 });
    const numero = nota.querySelector('.avance b'), barra = nota.querySelector('.carga i'), dice = nota.querySelector('.respuesta span span');
    // Lo que cambia de largo va también, invisible y en la misma celda, en todas sus versiones: el render de 99.1 a
    // 99.9 % (las cifras no miden lo mismo) y todas las respuestas. Así su renglón mide lo de la más larga y nada
    // brinca cuando un texto ocupa más que el anterior.
    const visible = numero.parentNode;
    for (let k = 9; k >= 1; k--) {
      const otra = visible.cloneNode(true);
      otra.querySelector('b').textContent = cifra(99 + k / 10);
      otra.className = 'medida';
      otra.setAttribute('aria-hidden', 'true');
      visible.after(otra);
    }
    dice.parentNode.insertAdjacentHTML('afterend', [...respuestas, cuenta(99)].map(r => `<span class="medida" aria-hidden="true">${CCT.esc(r)}</span>`).join(''));
    let cafes = 0;
    nota.querySelector('[data-cafe]').addEventListener('click', () => {
      cafes++;
      const avance = Math.min(99.9, 99 + cafes / 10);
      numero.textContent = cifra(avance);
      barra.style.width = avance + '%';
      dice.textContent = respuestas[cafes - 1] || cuenta(cafes);
      // En pantallas bajas la ventana se desplaza: que la respuesta no quede escondida
      dice.closest('.respuesta').scrollIntoView({ block: 'nearest' });
    });
  }
}
