{
  const raiz = document.getElementById('fichas');
  const e = CCT.esc;
  raiz.innerHTML = CCT.personajes.map(p =>
    CCT.ficha(p, `<dt>Destino</dt><dd><span class="sp" tabindex="0" role="button" aria-label="Spoiler, toca para verlo">${e(p.destino)}</span></dd>`)
  ).join('');
  CCT.filtrar(raiz);

  // Para el lector de pantalla: mientras está borroso se llama «Spoiler, toca para verlo»; al verse, su nombre es el destino.
  const sincronizar = s => { const ve = s.classList.contains('ver') || raiz.classList.contains('spoilers'); if (ve) s.removeAttribute('aria-label'); else s.setAttribute('aria-label', 'Spoiler, toca para verlo'); s.setAttribute('aria-pressed', ve); };
  // Con «Mostrar spoilers» marcada ya se ven todos: tocar uno no cambia nada, para que al desmarcar no se quede uno a la vista.
  const alternar = s => { if (raiz.classList.contains('spoilers')) return; s.classList.toggle('ver'); sincronizar(s); };
  raiz.addEventListener('click', ev => { const s = ev.target.closest('.sp'); if (s) alternar(s); });
  raiz.addEventListener('keydown', ev => { const s = ev.target.closest('.sp'); if (s && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); alternar(s); } });

  const chk = document.getElementById('spoilers');
  chk.checked = !!CCT.leer('cct-spoilers');
  const aplicar = () => { raiz.classList.toggle('spoilers', chk.checked); CCT.guardar('cct-spoilers', chk.checked); raiz.querySelectorAll('.sp').forEach(sincronizar); };
  chk.addEventListener('change', aplicar);
  aplicar();
}
