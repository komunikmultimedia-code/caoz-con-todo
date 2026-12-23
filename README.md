# Sitio de Caoz Con Todo

Sitio estático: HTML, CSS y JavaScript sin compilación. Está en GitHub Pages: https://komunikmultimedia-code.github.io/caoz-con-todo/

Para verlo en tu computadora, sirve esta carpeta con cualquier servidor local (por ejemplo, `python3 -m http.server`) y abre `index.html`.

## Páginas

- `index.html`: inicio con carrusel (último episodio, quiz, cazt, tutorial de D&D, apoyo), accesos, texto informativo con preguntas frecuentes y datos estructurados para buscadores.
- `cazt.html`: fichas del elenco y del backstage. La foto de Pitágoras es un botón: abre una nota de auxilio escrita a mano, como pasada por debajo de la puerta del estudio de edición, con un botón para pasarle un café (del otro lado de la puerta contestan) y otro para suscribirse al canal.
- `personajes.html`: fichas de los personajes de la campaña 1, con filtros y destinos ocultos como spoiler.
- `quiz.html`: 15 preguntas y 16 resultados posibles. El resultado se guarda en el navegador y no se puede repetir.
- `mapa.html`: en construcción. El mapa interactivo y el memorial de Valoria están desactivados mientras se terminan: la página solo avisa que el mapa está en construcción, con botones a Personajes y al Inicio, y no se indexa. El mapa no sale en el menú, en el pie ni en el inicio, que muestra tres accesos; si vuelve la tarjeta del mapa, la rejilla regresa sola a su diseño de cuatro. El código (`js/mapa.js`), las imágenes (`img/mapa-tinta.webp`, `img/estatuas/`) y los estilos siguen aquí.
  - Para reactivarlo se revierte el commit «Desactivar el mapa interactivo mientras se termina» (`git revert`): devuelve `mapa.html`, «Mapa» en el menú y el pie, la tarjeta del inicio, el CSS y este README como estaban en f9b2409. Si choca con cambios posteriores, lo mismo se recupera a mano de f9b2409: `mapa.html` completo, el enlace «Mapa» en el menú y el pie de index, cazt, personajes y quiz, y la tarjeta «Mapa de Athelgard» de `index.html`. Si el mapa cambió para entonces, hay que poner al día el lema y las metas de `mapa.html` y el texto de la tarjeta.
  - Así era el mapa: provisional, a tinta sobre un pergamino viejo, y solo marcaba Valoria y Heartshaven dentro del Domo. Al tocar Valoria se abría una ventana con su memorial: en una placa de piedra, un botón por estatua (Eric y Machete, Mohamed, Juan y Talesyn), y cada estatua se veía en vertical, con nubes y aves que pasaban por detrás y pétalos y flores que se mecían al frente.

En todas las páginas hay un D20 flotante que se tira para pedir iniciativa. Hay dos huevos de pascua: escribir «duende» en cualquier página y tocar la foto de Pitágoras en el cazt.

## Clic Con Todo, el minijuego escondido

`juego.html` es un clicker de fans, sin canon, con la estructura del clicker escondido de la página de Komunik. No está en el menú ni en buscadores (`noindex`). Su puerta secreta se abre de tres maneras: con un 20 natural en el D20 flotante, al escribir «caoz» en cualquier página o en la vigésima tirada del dado (para quien juega en teléfono). La puerta sale junto al dado y, desde entonces, el pie de página muestra «Clic Con Todo» en Explora. Todo esto vive en `js/comun.js` (`abrirPuerta`) y en el bloque «La puerta secreta» de `css/estilo.css`. Para quitar la puerta guardada del navegador se borra la clave `cct-guarida`.

- Se golpea un cofre que suelta un botín cada 20 golpes y cambia de cofre con los botines (madera, hierro, oro, el tesoro de Thal). A veces es un mímico.
- **Contratar**: 22 contrataciones con lore inventado sobre la campaña 1, de José el soñador a la armadura. Cada una tiene cinco mejoras de nivel y su piso en la guarida.
- **Party**: nueve miembros en orden fijo: Machete, Mohamed, Rafaela, Adreida, Fender, Talesyn, Petunia, Paco Patatas (penúltimo) y Gero (último). Cada quien tiene un talento con diez niveles y una ocurrencia que aparece de vez en cuando. Gero sale solo como DM: pantalla, dado y reloj, sin su cara.
- El gato bailarín de Fender aparece cada tanto y da frenesí, botín, garras o lluvia de monedas. Las misiones del tablón piden golpes, botines, compras o pláticas antes de que se acabe el tiempo.
- **Late game**: las tres mejoras de caoz («Un poquito de caoz», «Otro poquito de caoz», «Caoz con todo») suben la producción y hacen que, a veces, en lugar del gato salga un d20 dorado. Más de 10 da el buff de quien toca en la party (del 11, Machete, al 19, Gero; el 20 natural duplica el de alguien al azar). Menos de 10 cobra oro (el 1 cobra 10 %). El 10 exacto da ventaja, otra tirada o medio buff. Con el caoz, las letras de la pantalla se van llenando de zetas. En Partida se le puede pedir a Gero que guarde el d20: no salen ni el dado ni las zetas.
- **Nueva campaña**: con mucho oro acumulado se empieza otra campaña. Se pierde el oro, las contrataciones y las mejoras, la party vuelve a nivel 1 y se gana fama (5 % de producción por punto).
- Chismecitos del Mar es el periódico: la marquesina de arriba, las secciones leídas y la bitácora con las historias de la partida. También hay logros, algunos secretos.

Archivos:

- `js/juego-motor.js`: las reglas y los números, sin tocar la página. Corre también en Node, para simular el ritmo con un jugador automático. Los precios de las contrataciones (`COSTOS`), lo que producen (`PAGO`, `CRECE`), la party (`PARTY`), las mejoras (`ESPECIALES`) y la fama (`FAMA_BASE`) están arriba del archivo. Con los números de hoy, quien juega muy activo completa la party poco después de las 3 horas, compra la primera mejora de caoz hacia las 3 horas y cuarto y tiene las 22 contrataciones antes de las 5 horas. Con juego casual, con la pestaña abierta, llega a la party completa en unas 4 horas y tres cuartos y a la última contratación en casi 8 horas.
- `js/juego-textos.js`: todos los textos (`window.CLIC_T`): contrataciones, party, d20, chismes, misiones, botines, mejoras, logros e historias. Se carga antes que el motor.
- `js/juego-sprites.js`: los sprites en pixel art, cada uno como texto (un carácter por píxel) con su paleta. Al abrir el juego se dibujan en un `<canvas>` y se usan como fondo (`--hoja`).
- `js/juego.js` y `css/juego.css`: la pantalla. No carga `estilo.css`: copia sus colores y texturas.
- La partida se guarda en el navegador con claves que empiezan con `caoz-juego:`. Caben 12 partidas: al empezar o importar la 13.ª se borra la que lleva más tiempo sin jugarse, y el juego lo avisa antes. En Partida se copia un código (`CAOZ1.…`) para seguir en otro navegador; si el navegador no deja guardar, el juego lo avisa y sugiere copiar ese código. Si la misma partida se abre en dos pestañas, la de atrás deja de guardar hasta que se recarga o se cambia de partida.
- El sonido empieza apagado. Con «reducir movimiento» no bailan el gato ni el cofre, no parpadea la party y las monedas no caen: aparecen quietas.
- Accesibilidad: todo se juega con teclado. Los avisos se leen en voz alta y la carta del d20 retiene el foco hasta que se cierra con «Seguir» o con Escape. Mientras está abierta, las monedas que faltan por caer esperan.

## Dónde se edita

Todo el contenido está en `js/datos.js`: enlaces, último episodio, elenco, personajes y preguntas del quiz.

## Apariencia

- Sale del logotipo: piedra negra agrietada, hierro con púas, oro cincelado y fuego. Hay un solo tema oscuro, aunque la raíz traiga `data-theme="light"`.
- Letras: Cinzel en títulos y Literata en el texto, de Google Fonts, con un `<link>` en el `<head>` de cada página. Si no cargan, queda Georgia. La cursiva de Literata se pide solo a peso 400 y con tamaño óptico fijo (16), porque es la única que se usa (el papel de cada ficha, «Por llenar», el pie, la indicación del mapa, el pie de cada estatua y «Estatua en camino» en el memorial, y en la nota de auxilio el rótulo de arriba y lo que se oye del otro lado de la puerta); para otra cursiva hay que añadirla al `<link>` de las cinco páginas. La nota de auxilio del cazt va en Caveat, una letra manuscrita que solo pide el `<link>` de `cazt.html`.
- La paleta base, los degradados y las medidas son variables en `:root`, al principio de `css/estilo.css`. Muchos matices y transparencias van escritos en cada regla (el oro, por ejemplo, también aparece como `rgba(243,196,109,…)`), así que cambiar una variable no recolorea todo.
- Texturas y adornos: SVG en `img/` (grietas, manchas, grano, humo, veta, runas, púas, marca, estrella de hierro y las cuatro `esquina-hierro-*` de los marcos del carrusel, el quiz y el mapa). Se declaran y se usan solo en `css/estilo.css`, para que la ruta `../img/` siempre funcione. La excepción es el grano del mapa de tinta y oro: un `feTurbulence` dentro del SVG que arma `js/mapa.js`.
- Fotos de las fichas: `img/fotos/*.webp`, de 360 × 450, recortadas de las miniaturas oficiales de los episodios. Hay excepciones: las de Drantiago, Eric, Juan, Plup, Cornelius, Bob Carly, Monmart y el Mago del Domo salen de las ilustraciones que muestra el show, la de Machete es una foto de su marioneta, la de Petunia es una pintura hecha con IA y la de Pitágoras llegó aparte, de 122 × 116, así que se ve algo borrosa. Cada ficha las pide con `foto` y dice de dónde salen con `fotoDe` en `js/datos.js`. Van en un marco de oro con el resplandor del color de cada quien. Quien no tiene foto conserva el pendón con iniciales. `provisional: true` marca una imagen de relleno hecha con IA, que lleva la etiqueta «Provisional».
- Imágenes en `img/`: `logo.jpg` en el inicio (con `logo-480.jpg` y `logo-1280.jpg` para otros tamaños de pantalla), `logo-placa.jpg` en cabecera y pie, `fuego.jpg` (la llama del logotipo) en la cabecera de las páginas interiores, en sellos y en divisores, y `favicon.png`.
- Mapa (desactivado por ahora; ver `mapa.html` en Páginas): `img/mapa-tinta.webp`, el pergamino recortado sobre fondo transparente. Se declara en `fondo`, al principio de `js/mapa.js`, con la imagen, su ancho y alto en píxeles y, en `rotulo`, el punto de la imagen donde va escrito «El Domo», que hay que mover si cambia la imagen. En el teléfono el mapa empieza centrado en los nombres de los lugares marcados. Cada lugar lleva en `f` su punto sobre la imagen, también en píxeles, y los que no lo llevan no salen. Con `fondo: null` vuelve el mapa de tinta y oro dibujado en código, con todos los lugares en `x` e `y`.
- Estatuas del memorial: `img/estatuas/<id>.jpg`, en vertical 2:3 (hasta 600 × 900), cada una con su máscara `<id>-cielo.png`: blanca y opaca donde hay cielo detrás de la estatua, para que las nubes y aves pasen por detrás. Las dos se hacen con un script aparte que separa la estatua del cielo con OpenCV; no viene en este repositorio. Se declaran en `estatuas`, al principio de `js/mapa.js`, con `img`, `cielo`, `alt` y `pie`; sin `img` se ve un pedestal vacío con el nombre. Las aves, nubes, pétalos y flores son del código, así que las imágenes van sin pájaros.
- No se animan elementos que lleven `filter`, `backdrop-filter` o `mix-blend-mode`; los títulos dorados llevan sombra con `filter`. Con «reducir movimiento» activado en el sistema, las animaciones se apagan y el memorial esconde nubes, aves, pétalos y flores.

## Pendiente

- Del elenco: el apodo de Gero; comida, animal y hobbie favoritos de todos, y una foto más grande de Pitágoras. El apodo de cada quien en la mesa es su personaje, y el de Pitágoras es su nombre, en broma. Las demás fotos son recortes de miniaturas, con cada quien caracterizado como su personaje; la de Gero y la de Aleida salen del especial de mitad de T2. Las curiosidades actuales salen de lo que se ve en el show; conviene que las aprueben.
- Personajes: imágenes de Talia y Brick y Brock (campo `foto`). La de Petunia es una pintura hecha con IA y se queda así, porque el show no tiene una imagen de ella. Los favoritos de cada personaje son lecturas juguetonas de lo que pasa en la campaña, no datos dichos en el show: hay que revisarlos.
- Actualizar `CCT.ultimo` con cada episodio nuevo.
- Mapa definitivo: el que está en el código es provisional, hecho con IA, y solo marca Valoria y Heartshaven. Mientras se termina, el mapa está desactivado (ver `mapa.html` en Páginas). Para cambiarlo se sigue lo que dice «Mapa» en Apariencia.
- Estatuas del memorial: las de Mohamed, Juan y Talesyn, y la definitiva de Eric y Machete, que hoy es una imagen de referencia con la etiqueta «Provisional» (`provisional: true`). Las nuevas van en el mismo estilo pintado, con la estatua centrada y cielo despejado alrededor de la cabeza, y sin pájaros.
