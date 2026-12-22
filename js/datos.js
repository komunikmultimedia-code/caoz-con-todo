// Contenido del sitio. Todo lo editable vive aquí.
// Los campos con valor null se muestran como «Por llenar».

window.CCT = {};

// Enlaces generales. patreon es a donde llevan «¿Quieres apoyar?», «Quiero apoyar» y «Apoya el proyecto».
CCT.enlaces = {
  youtube: 'https://www.youtube.com/@CaozConTodo',
  playlist1: 'https://www.youtube.com/playlist?list=PLGY1U8lXfN5CKGmv0aGsumWouOv3M0awZ',
  tutorial: 'https://www.youtube.com/watch?v=sxRW4PoDnhY',
  cancion: 'https://www.youtube.com/watch?v=JX_D1PGY0Co',
  instagram: 'https://www.instagram.com/caozcontodo/',
  podcast: 'https://podcasts.apple.com/podcast/id6844326853',
  patreon: 'https://www.patreon.com/cw/CaozConTodo'
};

// Último episodio para el banner. Cambia estos tres datos cada semana.
CCT.ultimo = {
  etiqueta: 'Temporada 3 · Episodio 4',
  titulo: 'Policía Con Tenis Me Rompe… El Corazón',
  url: 'https://www.youtube.com/watch?v=QKO-tQ21X00'
};

// El elenco real: su papel en el show y, de apodo, el personaje que juega. Lo demás lo llena el equipo.
// El apodo de Pitágoras es su nombre, en broma.
// foto: recorte de 360 × 450; fotoDe dice de dónde sale y completa el texto alternativo.
// La de Pitágoras llegó aparte, sin fuente, y no lleva fotoDe. Sin foto se muestra el pendón con iniciales.
// huevo: la foto es un botón que abre la ventana de ese id (la nota de auxilio de cazt.html); etiqueta es su nombre accesible.
CCT.cazt = [
  { id: 'gero', nombre: 'Gero', papel: 'Dungeon Master', color: '#c2410c',
    foto: 'img/fotos/gero.webp', fotoDe: 'en la miniatura del especial de mitad de T2',
    apodo: null, comida: null, animal: null, hobbie: null,
    curiosidad: 'Le da voz y acento a cada PNJ desde su primera línea.' },
  { id: 'pato', nombre: 'Pato', papel: 'Juega en la mesa', color: '#c99532',
    foto: 'img/fotos/pato.webp', fotoDe: 'en la miniatura de T2E10',
    apodo: 'Mohamed y Paco Patatas', comida: null, animal: null, hobbie: null,
    curiosidad: 'Es el único de la mesa que ha jugado dos protagonistas en la campaña 1.' },
  { id: 'malex', nombre: 'Malex', papel: 'Juega en la mesa', color: '#a3243f',
    foto: 'img/fotos/malex.webp', fotoDe: 'en la miniatura de T1E04',
    apodo: 'Fender', comida: null, animal: null, hobbie: null,
    curiosidad: 'Las canciones de Fender las improvisa en la mesa.' },
  { id: 'aleida', nombre: 'Aleida', papel: 'Juega en la mesa', color: '#3e7f55',
    foto: 'img/fotos/aleida.webp', fotoDe: 'en la miniatura del especial de mitad de T2',
    apodo: 'Adreida', comida: null, animal: null, hobbie: null,
    curiosidad: 'Condujo con el DM el especial de mitad de la temporada 2.' },
  { id: 'carla', nombre: 'Carla', papel: 'Juega en la mesa', color: '#7048a0',
    foto: 'img/fotos/carla.webp', fotoDe: 'en la miniatura de T1E02',
    apodo: 'Rafaela', comida: null, animal: null, hobbie: null,
    curiosidad: 'Su Rafaela predica la paz y quema enemigos con la misma calma.' },
  { id: 'erick', nombre: 'Erick', papel: 'Juega en la mesa', color: '#2f73a0',
    foto: 'img/fotos/erick.webp', fotoDe: 'en la miniatura de T1E11',
    apodo: 'Talesyn', comida: null, animal: null, hobbie: null,
    curiosidad: 'Prometió dejarse el bigote en honor a Talesyn.' },
  { id: 'pitagoras', nombre: 'Pitágoras', papel: 'Edición y dirección', color: '#857565', backstage: true,
    foto: 'img/fotos/pitagoras.webp', huevo: { id: 'auxilio', etiqueta: 'Foto de Pitágoras. Alguien toca desde adentro.' },
    apodo: 'Rafael Rosales', comida: null, animal: null, hobbie: null,
    curiosidad: 'Al parecer, la culpa de que fallen las cámaras es de la magia del Domo.' }
];

// Personajes de la campaña 1 (temporadas 1 y 2).
// grupo: pj (protagonistas), aliado, villano. destino va oculto como spoiler.
// foto y fotoDe como en el elenco. provisional: true marca una imagen de relleno hecha con IA.
CCT.personajes = [
  { id: 'moh', grupo: 'pj', nombre: 'Mohamed', color: '#c99532', ficha: 'Humano · pícaro · jugado por Pato',
    foto: 'img/fotos/moh.webp', fotoDe: 'en la miniatura de T1E10',
    apodo: 'Mago Pitero', comida: 'Lo que se gane en un volado (amañado)', animal: 'Machete, su mochila viviente',
    hobbie: 'Hacer backflips que nadie ve', curiosidad: 'Se disfraza de mago anciano, pero su único truco de magia real es Minor Illusion.',
    destino: 'Muere decapitado por un roc en T2E02. El roc sigue vivo.' },
  { id: 'fen', grupo: 'pj', nombre: 'Fender', color: '#a3243f', ficha: 'Tiefling · bardo · jugado por Malex',
    foto: 'img/fotos/fen.webp', fotoDe: 'en la miniatura de T2E14',
    apodo: 'El coludo', comida: 'Un café, de preferencia con un balor', animal: 'El gato bailarín (es ilusión, pero cuenta)',
    hobbie: 'Componer parodias a media pelea', curiosidad: 'Le ganó un duelo de divas a una sirena con programa de chismes.',
    destino: 'Sobrevive sin recuperar su pasado. Lira, la mujer que olvidó, sigue siendo un misterio.' },
  { id: 'adr', grupo: 'pj', nombre: 'Adreida', color: '#3e7f55', ficha: 'Semiorca · guerrera, caballero del eco · jugada por Aleida',
    foto: 'img/fotos/adr.webp', fotoDe: 'en la miniatura de T1E08',
    apodo: 'La ingeniera', comida: 'Coco (o una piedra que jura que es coco)', animal: 'Adreidos, su eco (no es animal, pero boxea)',
    hobbie: 'Ver K-dramas', curiosidad: 'Saca tantos unos que, cuando cae un 20, la mesa no reconoce el número.',
    destino: 'Le corta una pierna a Thal y sobrevive. Descubre que el alma de su hermana vive en Adreidos.' },
  { id: 'raf', grupo: 'pj', nombre: 'Rafaela', color: '#7048a0', ficha: 'Elfa · clériga de Rul · jugada por Carla',
    foto: 'img/fotos/raf.webp', fotoDe: 'en la miniatura de T1E13',
    apodo: 'La asesina serial (cortesía de Eric)', comida: 'Hongos que, según ella, manda Rul', animal: 'Dragones, empezando por Rul',
    hobbie: 'Meditar y aprender a leer con Fender', curiosidad: 'Predica no matar y es la que más mata del grupo. Antes de cada quemada huele a palomitas.',
    destino: 'Sobrevive y sale a buscar a Rul, que no le habla desde la muerte de Machete.' },
  { id: 'tal', grupo: 'pj', nombre: 'Talesyn', color: '#2f73a0', ficha: 'Celestial · mago · jugado por Erick',
    foto: 'img/fotos/tal.webp', fotoDe: 'en la miniatura de T2E16',
    apodo: 'Hermago', comida: 'Un vaso de leche de Petunia', animal: 'Petunia, la vaca',
    hobbie: 'Volverse grifo con bigote y coronita', curiosidad: 'Hijo de un solar. Juró no volver a Celestia hasta enmendar la derrota.',
    destino: 'Cambia su alma celestial por pilotar la armadura matadioses y decapita a Thal. Se apaga con el titán.' },
  { id: 'pac', grupo: 'pj', nombre: 'Paco Patatas', color: '#b86b25', ficha: 'Mediano · druida y ranger · jugado por Pato',
    foto: 'img/fotos/pac.webp', fotoDe: 'en la miniatura de T2E15',
    apodo: 'Mediano, no pequeño', comida: 'Papas: desde el primer día lo mandan por papas', animal: 'Su zorro, su único amigo',
    hobbie: 'Cazar recompensas (y hacer capoeira hecho panda)', curiosidad: 'Traía «Paco» escrito en el brazo. El «Patatas» se lo puso la mesa.',
    destino: 'Sobrevive. Confiesa que cada forma animal es un amigo del laboratorio que lleva dentro.' },

  { id: 'mac', grupo: 'aliado', nombre: 'Machete', color: '#5f8a28', ficha: 'Goblin arquero',
    foto: 'img/fotos/mac.webp', fotoDe: 'la marioneta del show',
    apodo: 'El líder del caos · Rulchete', comida: 'Lo que le pasen a la espalda de Mohamed', animal: 'El gato bailarín de Fender',
    hobbie: 'Guardar los puntos del grupo (no sabe leer)', curiosidad: 'Antes se llamaba Glip. «Duende» es palabra prohibida.',
    destino: 'Convertido en Rul, absorbe el aliento de Thal por todo el grupo en T1E16. Solo quedan sus lentes.' },
  { id: 'eri', grupo: 'aliado', nombre: 'Eric', color: '#a3acb5', ficha: 'Humano · paladín de Talia',
    foto: 'img/fotos/eri.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'Cadete (según Sir Horton)', comida: 'Leche, también en la taberna', animal: null,
    hobbie: 'Partir trolls en dos', curiosidad: 'Entró al Domo con 15 o 16 años. Rafaela ya lo contaba como novio.',
    destino: 'Muere en T1E12 cubriendo con un escudo el aliento de Thal.' },
  { id: 'pet', grupo: 'aliado', nombre: 'Petunia', color: '#c48a9a', ficha: 'Vaca',
    foto: 'img/fotos/pet.webp', fotoDe: 'en una pintura hecha con IA',
    apodo: 'Petunia asesina', comida: 'Pasto celestial', animal: 'Talesyn',
    hobbie: 'Dar leche, que también sirve de moneda', curiosidad: 'Solo Talesyn la puede tocar.',
    destino: 'Se queda en un prado de Celestia tras un último vaso de leche.' },
  { id: 'jua', grupo: 'aliado', nombre: 'Juan', color: '#8a4a2a', ficha: 'Alcalde de hecho de Valoria',
    foto: 'img/fotos/jua.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'El del Antro Juan', comida: 'Lo que sirva en su barra', animal: 'Bob Carly, su compa caracol',
    hobbie: 'Atender la barra y poner reglas', curiosidad: 'Autor de la regla de no violencia de Valoria.',
    destino: 'Enciende con su alma la armadura matadioses y no regresa.' },
  { id: 'tla', grupo: 'aliado', nombre: 'Talia Boss', color: '#8c1d18', ficha: 'Comandante de los paladines',
    apodo: 'La que no quería ser rescatada', comida: null, animal: null,
    hobbie: 'Romper altos al fuego por una llave', curiosidad: 'Es la esposa del Mago del Domo.',
    destino: 'Sobrevive y dirige un pueblo de refugiados en otro continente.' },
  { id: 'plu', grupo: 'aliado', nombre: 'Plup', color: '#2f8a7e', ficha: 'Kenku capitán',
    foto: 'img/fotos/plu.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'El capitán', comida: null, animal: null,
    hobbie: 'Ganar volados (los limpios)', curiosidad: 'Lleva un parche en cada ojo y exige que pronuncien bien su nombre.',
    destino: 'Le clava a Thal una flecha en un ojo en la batalla final.' },
  { id: 'cor', grupo: 'aliado', nombre: 'Cornelius', color: '#9c8a62', ficha: 'Goliat erudito',
    foto: 'img/fotos/cor.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'De Castilla, no de España', comida: null, animal: null,
    hobbie: 'Presumir su barba', curiosidad: 'Cuando por fin lo encuentran, la gran decepción es que está calvo.',
    destino: 'Le cierra el hocico a Thal con su cadena y vuelve a ayudar a Talia.' },
  { id: 'bob', grupo: 'aliado', nombre: 'Bob Carly', color: '#8fa84a', ficha: 'Caracol gigante parlante',
    foto: 'img/fotos/bob.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'Hermano', comida: 'Brownies', animal: 'Él mismo, hermano',
    hobbie: 'Ofrecer descansos que rinden el doble', curiosidad: 'En sus cabañas un descanso corto cuenta como largo.',
    destino: 'Se queda cuidando el pueblo de Talia.' },
  { id: 'bri', grupo: 'aliado', nombre: 'Brick y Brock', color: '#4a6a2e', ficha: 'Goblin y ogra',
    apodo: 'Los del puente', comida: null, animal: null,
    hobbie: 'Cobrar peaje en un puente que no es suyo', curiosidad: 'Brick bautizó a Mohamed como «Mago Pitero» y lo pintó en la vela de un galeón.',
    destino: 'Se quedan en el pueblo de Talia; Brick se dice más empresario que luchador.' },
  { id: 'mon', grupo: 'aliado', nombre: 'Monmart', color: '#3d55a8', ficha: 'Gigante de las tormentas',
    foto: 'img/fotos/mon.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'El Terrible', comida: null, animal: null,
    hobbie: 'Tumbar murallas', curiosidad: 'Avisa que es terrible para hablar. No ve a su madre desde hace 371 años.',
    destino: 'Al parecer se lanza contra Thal con un trueno en las manos. Nadie ve el cuerpo.' },

  { id: 'thl', grupo: 'villano', nombre: 'Thal', color: '#7cc21e', ficha: 'Dragón negro',
    foto: 'img/fotos/thl.webp', fotoDe: 'en la miniatura de T1E13',
    apodo: 'El falso Rul', comida: 'Almas (y puntos)', animal: 'Él mismo: un dragón de un kilómetro',
    hobbie: 'Poseer cuerpos ajenos', curiosidad: 'Pidió el deseo con 530 puntos. Nunca se supo qué pidió.',
    destino: 'Muere decapitado por Talesyn desde la armadura, en Heartshaven.' },
  { id: 'dra', grupo: 'villano', nombre: 'Drantiago', color: '#b9a03a', ficha: 'Dracónido, hijo de Thal',
    foto: 'img/fotos/dra.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'El mirrey', comida: 'Seis hongos, cortesía de Fender', animal: null,
    hobbie: 'Ir a un after que no existe', curiosidad: 'Nunca ha peleado en serio; trae bugbears de escolta.',
    destino: 'Desconocido.' },
  { id: 'luc', grupo: 'villano', nombre: 'Lucy', color: '#c8281e', ficha: 'Diablo',
    foto: 'img/fotos/luc.webp', fotoDe: 'en la miniatura de T1E11',
    apodo: 'Lucy Fernández', comida: null, animal: null,
    hobbie: 'Presumir sus prestaciones', curiosidad: 'Diablo, no demonio: los diablos respetan los contratos.',
    destino: 'Liberado de su contrato, se despide seguro de volver a verlos.' },
  { id: 'mag', grupo: 'villano', nombre: 'El Mago del Domo', color: '#55407a', ficha: 'Mago, nexo del juego',
    foto: 'img/fotos/mag.webp', fotoDe: 'en el arte que muestra el show',
    apodo: 'El Mago', comida: null, animal: null,
    hobbie: 'Hacer tratos con diablos', curiosidad: 'Nunca se dice su nombre.',
    destino: 'Su paradero tras el deseo de Thal no se muestra.' }
];

// Quiz. Cada opción suma 2 puntos al primer personaje y 1 al segundo.
CCT.quiz = [
  { p: 'Ves una tribu de goblins en una fogata. No te atacan, pero es obvio que son malos. ¿Los atacas?', o: [
    ['Salto desde un árbol y luego explico', 'moh', 'adr'],
    ['Les canto algo y me uno a la fiesta', 'fen', 'bob'],
    ['Les predico sobre no matar… y luego se queman solos', 'raf', 'mac'],
    ['Les ofrezco un contrato con letra chiquita', 'luc', 'thl'] ] },
  { p: 'Te caen 100 puntos del Pacto. ¿Qué haces?', o: [
    ['Escribo una regla para proteger a mi gente', 'jua', 'tla'],
    ['Los apuesto en un volado', 'moh', 'plu'],
    ['Los guardo: ya juntaré 500', 'thl', 'dra'],
    ['Se los doy al que no sabe leer, por si acaso', 'mac', 'raf'] ] },
  { p: 'Tu comida ideal:', o: [
    ['Un vaso de leche bien fría', 'tal', 'eri'],
    ['Unos brownies, hermano', 'bob', 'jua'],
    ['Papas, siempre papas', 'pac', 'mac'],
    ['Algo carísimo en un after', 'dra', 'luc'] ] },
  { p: 'En el grupo tú eres…', o: [
    ['El que lee lo que nadie más entiende', 'tal', 'cor'],
    ['El que pega primero', 'adr', 'eri'],
    ['El que hace reír para distraer', 'fen', 'moh'],
    ['El que manda, aunque nadie lo haya votado', 'tla', 'jua'] ] },
  { p: 'Encuentras una puerta misteriosa entre cientos de puertas flotantes:', o: [
    ['La abro sin leer nada', 'moh', 'pac'],
    ['Leo las runas antes de tocarla', 'cor', 'tal'],
    ['Mando a alguien más primero', 'adr', 'dra'],
    ['Le rezo a mi dios y la abro', 'raf', 'eri'] ] },
  { p: '¿Qué animal te acompaña?', o: [
    ['Una vaca leal', 'tal', 'eri'],
    ['Un gato bailarín (aunque sea ilusión)', 'mac', 'fen'],
    ['Un zorro astuto', 'pac', 'plu'],
    ['Ninguno: el animal más grande soy yo', 'thl', 'adr'] ] },
  { p: 'Tu forma de resolver un conflicto:', o: [
    ['Una canción', 'fen', 'bob'],
    ['Un contrato', 'luc', 'thl'],
    ['Un hacha (o cuatro ataques)', 'adr', 'pac'],
    ['Hablar hasta que todos se calmen', 'jua', 'tla'] ] },
  { p: 'Un viejo amigo te pide ayuda después de años sin verte:', o: [
    ['Voy, aunque me cueste el alma', 'jua', 'cor'],
    ['Voy, pero cobro por adelantado', 'plu', 'luc'],
    ['Voy, y me llevo a mi ejército', 'tla', 'eri'],
    ['Mando a alguien en mi lugar', 'thl', 'dra'] ] },
  { p: '¿Qué te da más miedo?', o: [
    ['Que nadie me tome en serio', 'dra', 'pac'],
    ['Fallarle a mi familia', 'tal', 'adr'],
    ['Ser el único sin magia', 'moh', 'mac'],
    ['Que un falso profeta engañe a los míos', 'raf', 'tla'] ] },
  { p: 'Tu fiesta ideal:', o: [
    ['Un after con escolta de bugbears', 'dra', 'luc'],
    ['Una fogata donde todos cuentan su pasado', 'raf', 'fen'],
    ['La barra de un antro donde nadie se pelea', 'jua', 'bob'],
    ['Una fiesta de gigantes a la que me cuelo', 'plu', 'adr'] ] },
  { p: 'Tu arma favorita:', o: [
    ['Una daga y mucha labia', 'moh', 'luc'],
    ['Un libro que nadie más puede leer', 'cor', 'raf'],
    ['Un escudo para cubrir a los demás', 'eri', 'jua'],
    ['Mi aliento', 'thl', 'mac'] ] },
  { p: 'Te dicen que no eres el protagonista:', o: [
    ['Lo acepto con humildad (soy muy humilde)', 'tal', 'fen'],
    ['Me da igual: yo vine a terminar el juego', 'tla', 'eri'],
    ['Lo seré cuando junte 500 puntos', 'thl', 'dra'],
    ['Me acaricio la barba y sigo leyendo', 'cor', 'plu'] ] },
  { p: 'Un dado prestado te da tres críticos seguidos:', o: [
    ['Me lo quedo', 'adr', 'plu'],
    ['Le doy gracias a mi dios', 'raf', 'eri'],
    ['Lo uso para apostar', 'moh', 'bob'],
    ['Lo vuelvo a tirar, a ver si sale otro', 'pac', 'mac'] ] },
  { p: '¿Cómo te despides?', o: [
    ['«La última y nos vamos»', 'fen', 'moh'],
    ['«Tranquilo, hermano»', 'bob', 'jua'],
    ['«Nos volveremos a ver»', 'luc', 'plu'],
    ['«Es leche derramada»', 'tal', 'pac'] ] },
  { p: 'Lo que más valoras:', o: [
    ['A mi familia, aunque haya hecho cosas terribles', 'tla', 'adr'],
    ['La lealtad a mi causa', 'eri', 'mac'],
    ['El conocimiento', 'cor', 'tal'],
    ['El poder', 'thl', 'dra'] ] }
];
