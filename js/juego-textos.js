/* Clic Con Todo · los textos del minijuego escondido. Humor de fans de Caoz Con Todo, no canon.
   Contrataciones, party, d20, Chismecitos del Mar, misiones, botines, mejoras, logros e historias.
   Lo lee juego-motor.js al cargar (window.CLIC_T), así que este archivo va antes que el motor. */
(function () {
'use strict';
const T = { contratos: {}, party: {}, d20: {}, chismes: {}, mejoras: {}, logros: {}, botin: [], misiones: {}, gremios: [], historias: {}, gato: {} };

// ---- contratos-1 ----
T.contratos.jose = {
  uno: 'José, el soñador',
  varios: 'Josés soñadores',
  chiste: 'Avisa cuándo cambian los guardias, a una moneda el chisme. Que Talesyn lo haya pisado no lo detiene.',
  niveles: [
    ['Oídos en la pared', 'Se mete por cualquier rendija y lo oye todo. Lo difícil es encontrar quién le entienda.'],
    ['Red de moscas', 'Las moscas solo saben de comida y de caca, pero José las está capacitando.'],
    ['Aureolita', 'Murió en servicio y subió de puesto: informa desde arriba.'],
    ['Precedente José', 'Lo citaron en el pleito por la vaca y desde entonces es jurisprudencia.'],
    ['Adopción al revés', 'Mohamed iba a adoptarlo justo antes del pisotón; con cien Josés, el adoptado es él.']
  ],
  pisos: [
    'Mohamed pasa a dejarle flores y llora cinco minutos, lo que duró la amistad.',
    'Letrero en la puerta: «Prohibido el paso a celestiales con botas».',
    'José el soñador sueña con ser guardia de la torre. Por ahora vigila desde el zoclo.',
    'Alguien pisa una cucaracha. El piso guarda un minuto de silencio, por si era José.'
  ],
  logro: ['Plaga con aureola', 'Hay más cucarachas santas que guardias en la torre. Thal ya no sabe quién vigila a quién.']
};

T.contratos.bartolomeo = {
  uno: 'Bartolomeo, el mayordomo',
  varios: 'Bartolomeos estirados',
  chiste: 'Paga diez de oro por cabeza, de parte de los Boss. Sonreír no viene en el trato.',
  niveles: [
    ['Silla portátil', 'Dos sirvientes le cargan la silla a todas partes para que reparta el oro sin agacharse.'],
    ['Mirada de alcurnia', 'Te mira de arriba abajo, y como va sentado, eso ya tiene mérito.'],
    ['Sirviente que te sigue', 'Un sirviente te sigue toda la jornada para que Bartolomeo no tenga que creerte.'],
    ['Carroza de despedida', 'Te da la carroza con tal de no volver a verte pronto.'],
    ['Mayordomo de mayordomos', 'Cien Bartolomeos en silla y doscientos cargadores. El gremio ya parece procesión.']
  ],
  pisos: [
    'Bartolomeo elige a los nuevos con evidente desprecio. Es su cara de siempre.',
    'La mansión se cae a pedazos, pero la charola brilla.',
    'Le sorprende que vuelvas con el trabajo hecho. Lo anota como rareza.',
    'Te encarga sacar a unos indeseables. Te mira un rato antes de aclarar que no eres tú.'
  ],
  logro: ['La mansión viene a más', 'Con tanto mayordomo, la casa rica y descuidada por fin es nada más rica.']
};

T.contratos.peaje = {
  uno: 'El peaje de Brick y Brock',
  varios: 'peajes de Brick y Brock',
  chiste: 'Siete de plata por cruzar. Brick, muy orgulloso de su inteligencia, ya inventó la tarifa de regreso.',
  niveles: [
    ['Popote al sol', 'Brick atiende tumbado al sol, con popote; ni se levanta para darte el cambio.'],
    ['Brick en hombros', 'Cobra desde los hombros de Brock: ve más lejos y se le nota menos el miedo.'],
    ['Borrón y cuenta nueva', 'Te cobra una deuda vieja en plata y luego te la perdona. El perdón va en oro.'],
    ['Abrazo de Brock', 'Si lloras en el puente, Brock te abraza. El abrazo se cobra como cruce.'],
    ['Muertos de mentiritas', 'El grupo los dio por muertos ante Bartolomeo. Brick ya vende boletos para su velorio.']
  ],
  pisos: [
    'Brick le cobra peaje a una paloma. Iba volando, pero cruzó.',
    'Brick vigila el puente con binoculares, aunque lo tiene enfrente. Nada se le escapa.',
    'Brock carga el mismo tronco de siempre. Le tiene cariño; al tronco, no a los clientes.',
    'Brick se acomoda el sombrero antes de cobrar. Sin sombrero, el peaje no es oficial.'
  ],
  logro: ['Red de puentes', 'Veinticinco puentes de Brick y Brock. Cruzar Athelgard ya cuesta un préstamo.']
};

T.contratos.gemelos = {
  uno: 'Puesto doble de los gemelos',
  varios: 'puestos dobles de los gemelos',
  chiste: 'El elotero regala, el churrero cobra. Entre los dos, nadie se va sin pagar algo.',
  niveles: [
    ['Puestos frente a frente', 'Uno de churros y otro de elotes, cara a cara. El cliente decide a quién darle la espalda.'],
    ['Elotes de cortesía', 'Dos gratis si sacas 21 en persuasión; si no, te los cobra el hermano.'],
    ['Guía de la ciudad', 'El churrero te manda con Minos y a la taberna de Juan. De su tajada no dice nada.'],
    ['Combo con poción', 'El churrero también vende pociones. El combo con churro sale más barato.'],
    ['El tercer gemelo', 'Aparece un tercer gemelo que vende raspados, y los otros dos juran no conocerlo.']
  ],
  pisos: [
    'Los gemelos se pasan el cambio de un puesto al otro, por encima de la calle.',
    'Los gemelos cierran a la misma hora y cuentan la ganancia juntos. Siempre les sale igual.',
    'El churrero le dice «mago» a cualquiera con sombrero. A los magos les cobra más.',
    'Fender pide un elote y paga con una canción. El churrero, enfrente, cobra la entrada.'
  ],
  logro: ['Cincuenta caras iguales', 'Veinticinco puestos dobles, y ni ellos saben ya quién atiende cuál.']
};

T.contratos.xi = {
  uno: 'Xi y sus popodrilos',
  varios: 'Xis con popodrilos',
  chiste: 'Reparte el agua de su barril a domicilio y los popodrilos cargan los pedidos. Sirvió a Thal; hoy te sirve a ti.',
  niveles: [
    ['Barril parchado', 'Mohamed le hizo un hoyo, pero ya casi no gotea.'],
    ['Brazos de agua', 'Si regateas, el barril saca dos brazos de agua y se acaba el regateo.'],
    ['Pregunta de vuelta', 'Le preguntas sus puntos y te devuelve la pregunta; por regla, contestas tú.'],
    ['Popodrilos con collar', 'Muerden al que no paga y no lo sueltan, aunque nunca tantos turnos como a Adreida.'],
    ['Recompensa doble', 'Ofrecen el doble de puntos por su cabeza; Xi se entrega solo para cobrarlos.']
  ],
  pisos: [
    '¡El aguaaa! Xi pasa gritando y dos popodrilos cargan los garrafones.',
    'Xi jura que en Valoria nadie es de fiar. Por eso pide el pago por adelantado.',
    'Machete se asoma al piso y Xi se esconde detrás del barril.',
    'Xi asegura que Thal lo ve todo desde su montaña. Por eso reparte el agua tan derechito.'
  ],
  logro: ['Paseo de popodrilos', 'Cincuenta popodrilos con collar, y nadie se ofrece a sacarlos a pasear.']
};

T.contratos.herrero = {
  uno: 'El herrero que llora',
  varios: 'herreros que lloran',
  chiste: 'Lo hicieron llorar a burlas y aun así les vendió espada, daga y martillo. Llora, pero cobra completo.',
  niveles: [
    ['Martillo de juguete', 'Es para Machete, cuesta cinco y pasa de juguete a arma de verdad en la misma frase.'],
    ['Clientela de asedio', 'Forja junto a doscientos paladines en pleno asedio. Cada espada rota es cliente.'],
    ['Piropos de disculpa', 'Tras las burlas vinieron los piropos: con esos llora todavía más.'],
    ['Karma de forja', 'Quien se burla de él pelea la siguiente batalla sin arma: pregúntale a Adreida.'],
    ['Monedas de chocolate', 'Le pagas con monedas de chocolate y está demasiado triste para morderlas.']
  ],
  pisos: [
    'Llora con voz de trueno. Afuera, los paladines creen que es un cuerno de guerra.',
    'Alguien le preguntó si era un niño con barba. Hoy no abre.',
    'Te entrega la espada al momento y la daga para la tarde. Ya es de noche.',
    'Horno improvisado, carpa improvisada, llanto profesional.'
  ],
  logro: ['Pañuelos al mayoreo', 'El campamento de los paladines ya compra los pañuelos por caja.']
};

T.contratos.rambo = {
  uno: 'Rambo, que lo esquiva todo',
  varios: 'Rambos escurridizos',
  chiste: 'Ni los Gerocidas le atinaban. Ahora cobra por intento a quien quiera darle, como en la feria.',
  niveles: [
    ['Cinta roja', 'No le da ventaja, pero esquiva con más estilo.'],
    ['Apodo de la mesa', 'Nadie supo su nombre de kobold. Le dijeron Rambo y él firmó así.'],
    ['Club de fans', 'Bastó una batalla para que le tomaran cariño; ya cobra por autógrafo.'],
    ['Media batalla', 'Aguantó media batalla sin un rasguño. Cincuenta Rambos aguantan la guerra entera.'],
    ['Kobold inmortal', 'Lo llamaban inmortal hasta que dejó de serlo. Con cien Rambos, vuelve a ser cierto.']
  ],
  pisos: [
    'Le lanzan una flecha de prueba. Rambo la esquiva y la flecha pide perdón.',
    'Los kobolds del piso entrenan con Rambo. Nadie ha logrado tocarlo; uno ya renunció.',
    'Cazar kobolds por puntos era como el casino, y Rambo, el premio que nunca salía.',
    'En aquella batalla, los ogros cargaban jaulas de kobolds. Rambo nunca estuvo adentro.'
  ],
  logro: ['Enfermería cerrada', 'Veinticinco Rambos en nómina, y la enfermería del gremio cerró por falta de pacientes.']
};

T.contratos.coyote = {
  uno: 'El Coyote',
  varios: 'Coyotes contrabandistas',
  chiste: 'Era perro, hizo un trato con un demonio y mete gente al Domo por 500 de oro. Mejor que ladrar.',
  niveles: [
    ['Cruce voluntario', 'Al Domo solo se entra por voluntad propia. El Coyote te cobra por ayudarte a querer.'],
    ['Cláusula de cacería', 'Si lo engañas, te caza. Es la única cláusula que no se negocia.'],
    ['Acento variable', 'Cada viajero le oye un acento distinto; él jura que es a propósito.'],
    ['Jingle del Coyote', 'Fender se burló de él cantando y al Coyote le encantó. Ya es su jingle.'],
    ['Franquicia de Coyotes', 'Cien Coyotes vanidosos y un solo espejo. Hay fila desde el amanecer.']
  ],
  pisos: [
    'Puerta con letrero de «exclusivo». Adentro, el Coyote cuenta monedas y se ríe solo.',
    'Duerme a dos guardias antes del desayuno. No preguntes cómo.',
    '¿Buscas al Coyote? Pregúntale a quien te lo prohíba: siempre se le escapa dónde está.',
    'Atrapa en el aire a uno que se resbaló de la muralla. Le cobra el rescate.'
  ],
  logro: ['Coyotes de sobra', 'Veinticinco Coyotes, y Khan ya no sabe a cuál odiar primero.']
};

T.contratos.minos = {
  uno: 'La tienda de Minos',
  varios: 'tiendas de Minos',
  chiste: 'Minotauro de lentes, tienda de tres pisos y precios de minotauro. En Valoria nadie le puede reclamar a golpes.',
  niveles: [
    ['Pociones a cinco', 'Cinco puntos o veinticinco de oro; Minos acepta las dos cosas, de preferencia juntas.'],
    ['Capa que ondea sola', 'Cuesta veinte, ondea sin viento y Machete no le quita los ojos de encima.'],
    ['Guante de tres cargas', 'Treinta puntos o cincuenta de oro por bloquear tres hechizos. El cuarto ya es cosa tuya.'],
    ['Culpa de mamá', 'A su mamá le faltó imaginación para el nombre; a él le sobra para los precios.'],
    ['Daga de cien', 'Cuesta cien puntos, lo mismo que una regla del Domo: Minos te deja escoger.']
  ],
  pisos: [
    'Un cliente jura que solo bailaba con su goblin frente a la bodega. Minos le cree.',
    'Pedirle sus puntos a Minos lo ofende. Se acomoda los lentes y confiesa 170, muy digno.',
    'Minos atiende el mostrador sin dejar de escribir. Lo que anota siempre te sale más caro.',
    'Le compra al juego y te ahorra cinco puntos. Lo presume como si fueran cincuenta.'
  ],
  logro: ['Laberinto de Minos', 'Veinticinco tiendas de tres pisos. Uno entró por una poción y sigue buscando la escalera.']
};

T.contratos.antro = {
  uno: 'El Antro Juan',
  varios: 'Antros Juan',
  chiste: 'Abierto todo el día, con pista de baile y el defensor de Valoria en la barra. La autoridad te sirve el trago.',
  niveles: [
    ['Birra o birria', 'Pides una birra, te traen birria de dragón y pagas las dos.'],
    ['Apuestas del segundo piso', 'Arriba se apuestan puntos y siempre hay alguien que saca un 2.'],
    ['Cuenta de Juan', 'Juan pagó la posada del grupo entero. Tu cuenta también la paga él, aunque no lo sepa.'],
    ['La araña bailarina', 'Una araña disfrazada de superhéroe baila en la pista con ocho manos para las propinas.'],
    ['Tregua de barra', 'Paladines, oathbreakers y trolls comparten barra sin un golpe. Los pleitos se bailan.']
  ],
  pisos: [
    'Juan sirve con el arco dorado al hombro. Es de adorno, mientras dure la regla.',
    'Juan promete acompañarte mañana, en cuanto cierre la barra. La barra nunca cierra.',
    'La araña bailarina busca al más triste del antro. Con ese baila más.',
    'Juan te felicita por la llave. Tú no sabes de qué llave, pero agradeces.'
  ],
  logro: ['Ni un elfo en la pista', 'Hay antro en cada esquina y todavía no entra un solo elfo.']
};

T.contratos.imp = {
  uno: 'El imp de la bóveda',
  varios: 'imps de la bóveda',
  chiste: 'Vendedor por catálogo de la bóveda del Mago: cobra en puntos y entrega al instante. Tú te quedas con la comisión.',
  niveles: [
    ['Catálogo por rareza', 'Veinte, treinta y cinco, sesenta o cien puntos: lo raro se cobra raro.'],
    ['Entrega inmediata', 'Encargas una espada y aparece en tu mano al instante; el recibo tarda un poco más.'],
    ['Cliente de quincena', 'Un oathbreaker entró con 78 puntos y salió con 19: cliente del mes.'],
    ['Garantía de un parpadeo', 'Todo lo que vende trae garantía. Dura lo que tarda el imp en desaparecer.'],
    ['Poliamor de una carga', 'Vendió un True Polymorph, la mesa entendió poliamor y no hay devoluciones.']
  ],
  pisos: [
    'El imp atiende con ojeras. El Domo no cierra y la bóveda tampoco.',
    'Cobra en puntos, dice el imp. Si también se lleva almas, eso no viene en el catálogo.',
    '¿Una regla contra un solo jugador? El imp dice que no: es para todos, como los precios.',
    'Lo invocas por una poción y te ofrece primero lo de cien puntos. Empieza por arriba.'
  ],
  logro: ['La bóveda en casa', 'Ya no hace falta invocar la tienda: se mudó contigo, con todo y catálogo.']
};

// ---- contratos-2 ----
T.contratos.bob = {
  uno: 'Cabaña de Bob Carly',
  varios: 'Cabañas de Bob Carly',
  chiste: 'Un descanso corto en su caparazón rinde como uno largo, hermano. El huésped duerme una hora y paga la noche.',
  niveles: [
    ['Montura de reserva', 'Juan lo dejó esperando afuera de la muralla, por si había que huir. Siempre hay que huir.'],
    ['Flecha de perchero', 'Una flecha del tamaño de una lanza, recuerdo de la Mano Larga, sirve de perchero.'],
    ['Servicio de señuelo', 'Si te siguen criaturas aladas, agarra otro camino y se las lleva de paseo.'],
    ['Arranque a fondo', 'Una noche dejó atrás a un troll a toda velocidad. Al troll nadie le cree.'],
    ['Guardia del pueblo nuevo', 'Juan le encargó cuidar un pueblo entero, y ahora todo el pueblo dice «hermano».']
  ],
  pisos: [
    'Bob Carly se presenta como compa de Juan. En Valoria nadie le cobra el estacionamiento.',
    'Bob Carly los deja en el bosque, le da la vuelta y quedan de verse en las montañas.',
    'Alguien sacó un 1 y se resbaló del caparazón. Desde entonces, la cabaña trae pasamanos.',
    'Le dicen otro nombre, uno muy parecido, y lo corrige con toda la paz del mundo.',
    'Rafaela medita sobre el caparazón y avisa de una emboscada. Bob Carly frena en seco.'
  ],
  logro: ['Condominio en caparazón', 'Veinticinco caparazones con cabaña y ni una queja vecinal. Todos duermen demasiado bien.']
};

T.contratos.after = {
  uno: 'After de Drantiago',
  varios: 'Afters de Drantiago',
  chiste: 'Las pulseras VIP para el after del hijo de Thal ya se agotaron. La dirección todavía no sale.',
  niveles: [
    ['Mesada de 20 puntos', 'Su papá va ganando el Domo y a él le deja 20 puntos de mesada. Para el after alcanza.'],
    ['Cadeneros bugbear', 'Pasas con ropa cara o con cara de conocer a alguien importante.'],
    ['Pase de junior', 'Los guardias de su papá dejan pasar a quien venga con él. Así salió la llave del castillo.'],
    ['Cuarenta amigos', 'Llega en barco con cuarenta guardias y los presenta como su grupo de amigos.'],
    ['Papá al volante', 'A veces su papá le maneja el cuerpo a media fiesta, y baila peor.']
  ],
  pisos: [
    'El anfitrión llega calvo y con escamas nuevas. Dice que es tendencia.',
    'A las tres de la mañana alguien grita «¡shots!» y el after vuelve a empezar.',
    'Lo secuestraron una vez y ni cuenta se dio. Todavía cree que fue un after muy largo.',
    'Sebax cuida la puerta. Al que no está en la lista, lo saca cargado.'
  ],
  logro: ['Mirrey honorario', 'Con tantos afters, el gremio entero ya habla como mirrey. Fue la presión social.']
};

T.contratos.lucy = {
  uno: 'Notaría Lucy Fernández',
  varios: 'Notarías Lucy Fernández',
  chiste: 'Diablo de ley: cumple todo lo que firma y cobra cada firma. Lleva cero puntos: todo se lo entregaba a Thal.',
  niveles: [
    ['Con y griega', 'Si escribes su nombre con i latina, el trámite se regresa.'],
    ['Horario de oficina', 'Atiende en el mismo cuarto hasta que acabe el juego. No puede salir ni a comer.'],
    ['Sello a prueba de fuego', 'Él mismo le aventó un Fireball a su contrato y ni se chamuscó.'],
    ['Firma pendiente', 'Tu trato ya está aceptado; la firma queda para el siguiente turno.'],
    ['Todos los pactos anteriores', 'Una regla del Domo anuló todos sus pactos viejos, así que cobra por firmarlos otra vez.']
  ],
  pisos: [
    'Lucy mide tres metros y su escritorio es diminuto. Firma con la uña del meñique.',
    'Entra un celestial a firmar y Lucy, con mucha educación, abre todas las ventanas.',
    'Alguien empieza a decir «Lucy Fer…» y Lucy completa, rapidísimo: «Fernández».',
    'Dicen que Lucy nació en el Estado de México. Lo tiene notariado.'
  ],
  logro: ['Fe pública infernal', 'Veinticinco notarías y ni una sola alma de por medio, como en el trato original.']
};

T.contratos.plup = {
  uno: 'Velero de Plup',
  varios: 'Veleros de Plup',
  chiste: 'Capitán kenku de un velero remendado. El pasaje se paga trabajando en cubierta, y él no se pierde un detalle.',
  niveles: [
    ['Viejo aventurero', 'De joven viajó con Juan, Talia y Cornelius. Del Mago, mejor ni le preguntes.'],
    ['Parche en el casco', 'El hoyo del barco va tapado con tablas, para que haga juego con los ojos del capitán.'],
    ['Pasaje con cacería', 'El viaje sale baratito si tú cazas tu propia comida en cada isla.'],
    ['Ojo de capitán', 'De todos los barcos del puerto, se llevó el único que no tenía explosivos.'],
    ['Navegación por oído', 'Cuenta 106 presencias de puro oído, y de oído fija el rumbo. Casi siempre hay tierra.']
  ],
  pisos: [
    'Un cuervo trae la cuenta. Otro cuervo trae los intereses.',
    'Cuando los dados decidieron quién se salvaba, a Plup le tocó. Él lo llama experiencia.',
    'Plup cuenta otra vez la leyenda de las armaduras de Celestia. Esta vez miden un poco más.',
    'En lo alto de un edificio hay un kenku atorado, sin paracaídas. No piensa pedir ayuda.'
  ],
  logro: ['Armada de parches', 'Veinticinco capitanes, cincuenta parches y ni un ojo abierto. Según ellos.']
};

T.contratos.gus = {
  uno: 'Gus, gusano de Roca Grande',
  varios: 'Guses de Roca Grande',
  chiste: 'Cava minas enteras a cambio de piedras. El oro no le sabe a nada, así que te lo deja todo.',
  niveles: [
    ['Mucho gusto', 'Saludó con un «mucho gusto» y ahí mismo lo bautizaron. Le pudo tocar Mucho.'],
    ['El otro gusano', 'En la mina hay un segundo gusano que nadie ha visto en meses. Gus cobra por los dos.'],
    ['Collar en la cola', 'Rebotaba hechizos, así que hubo que volarlo con dinamita.'],
    ['La piedra azul prometida', 'Se la prometieron, se volvió gólem y él mismo la hizo pedazos. Cuenta como pagada.'],
    ['Isla de postre', 'Él y el otro gusano piensan comerse Roca Grande completa.']
  ],
  pisos: [
    'Gus abre un túnel hasta los muelles. De la piedra que sacó no quedó nada: era el almuerzo.',
    'Cuando hay que negociar, Paco le presta la voz. Gus solo asiente con todo el cuerpo.',
    'Rafaela le lanza Banishment a Gus. Al minuto él vuelve; el collar, no.',
    'Un duergar se asoma a la mina, lee el contrato de Gus y se regresa caminando rapidito.'
  ],
  logro: ['Mina sin fondo', 'Veinticinco gusanos sin collar y ninguno se deja dirigir. Cada túnel sale donde quiere.']
};

T.contratos.monmart = {
  uno: 'Monmart el Terrible',
  varios: 'Monmarts los Terribles',
  chiste: 'Gigante de las tormentas, una raza casi extinta. Tumba murallas a rayazos y cobra como especie en peligro.',
  niveles: [
    ['Tormentas, no nubes', 'Llámalo gigante de las nubes y vas a ver qué tan de las tormentas es.'],
    ['Lanza de rayo', 'Condensa un rayo, lo avienta y ese tramo de muralla deja de existir.'],
    ['Doce cañones de cosquillas', 'Le disparan doce cañones y apenas se rasca.'],
    ['Puente de agua', 'Con Ygritte sube tu barco a las nubes por un puente de agua. Bajar es otro presupuesto.'],
    ['Viento de cola', 'Empuja tu barco con una mano y con la otra llama al viento. Llegas antes de zarpar.']
  ],
  pisos: [
    'Alguien le salta a la oreja para frenarlo. Monmart frena por cortesía, no por el peso.',
    'Se ríe del dragón hasta que le explican que Thal mide lo que una montaña.',
    'Los duergar convocan otra junta de seguridad. Orden del día: Monmart.',
    'Carga al gremio en la palma de la mano. Pide no asomarse entre los dedos.'
  ],
  logro: ['Temporada de huracanes', 'Con tantos gigantes de las tormentas en nómina, en Athelgard ya nadie tiende la ropa.']
};

T.contratos.mclovin = {
  uno: 'McLovin, el dragón verde',
  varios: 'Dragones verdes que te deben una',
  chiste: 'Lo sacaste de la cárcel de los gigantes y te debe una. Con intereses de dragón, esa una ya va en millones.',
  niveles: [
    ['Mac Malvado', 'Primer nombre, puesto por la mesa. Pésimo para una entrevista de trabajo.'],
    ['Mac Bondadoso', 'Con el nombre nuevo ya atiende clientes sin que salgan corriendo.'],
    ['McLovin, con credencial', 'Al tercer nombre le hicieron credencial con foto. Sale de perfil: de frente no cabía.'],
    ['Vuelo en pleno asedio', 'Te lleva volando a la torre en pleno asedio. La tarifa sube con cada cañonazo.'],
    ['Carta de recomendación', 'El DM avisó que los dragones de colores suelen salir malos. McLovin trae recomendación.']
  ],
  pisos: [
    'En la junta, McLovin propone la solución más drástica. Siempre. Se la rechazan con cariño.',
    'Paco le habla a McLovin y McLovin lo ignora, como en la cárcel. Ya es costumbre.',
    'McLovin mete una moneda en su alcancía de cochinito: es el abono de lo que te debe.',
    'McLovin se enrosca alrededor de la caja fuerte del gremio. Asegura que es para cuidarla.'
  ],
  logro: ['Te debemos una', 'Veinticinco dragones verdes te deben un favor. Ninguno recuerda cuál.']
};

T.contratos.cornelius = {
  uno: 'Cornelius, goliat erudito',
  varios: 'Goliats eruditos',
  chiste: 'Da clases de armaduras matadioses a quien pague. Teme que Thal ya se las haya sacado de la cabeza, sin pagar.',
  niveles: [
    ['Plan de evacuación', 'Apenas despertó, dio la ciudad por perdida y pidió evacuarla. Pesimista, pero atinado.'],
    ['Hereje de las nubes', 'El consejo de Sarvalid lo llamaba hereje. En el gremio, eso cuenta como doctorado.'],
    ['Gorro de aluminio', 'Se lo propusieron contra las posesiones de Thal, y viene incluido en la colegiatura.'],
    ['Plano en lengua celestial', 'Viene en una lengua antigua hasta para los celestiales; la traducción se cobra aparte.'],
    ['Bozal de cadena', 'Le cerró el hocico a Thal con una cadena. Con un deudor ni suda.']
  ],
  pisos: [
    'Cornelius recuerda a Juan de joven: guapo, pero con peor barba.',
    'Fom brinda por la desaparición de Cornelius. ¿Quién fue? Ni idea, pero brinda igual.',
    'Cornelius abre la clase saludando a una audiencia que en Athelgard todavía no existe.',
    'Tras un librero hay una bóveda con runas. Cornelius la abre y pide que lo noqueen.'
  ],
  logro: ['Claustro de goliats', 'En el gremio ya ni quien se atreva a pedir revisión de examen.']
};

T.contratos.balor = {
  uno: 'Cafetería del balor',
  varios: 'Cafeterías del balor',
  chiste: 'Cafetería de un balor, de los demonios más poderosos. Su misión sigue sin explicar; el café ya tiene precio.',
  niveles: [
    ['Café de olla infernal', 'Lo calienta con su aura: seis de daño por taza a todos los que estén cerca.'],
    ['Látigo de barista', 'Con el mismo látigo que usó contra Fin Fam, bate la espuma.'],
    ['Fila de cucarachas', 'Su ejército de demonios cucaracha hace fila para el café en perfecta formación.'],
    ['Identificación por tirada', 'Hizo falta una tirada para saber qué era. Para saber qué café te sirvió, otra.'],
    ['Entrega desde el cielo', 'Baja en picada desde las nubes negras con tu café. No lo pediste, pero ya está cobrado.']
  ],
  pisos: [
    'Piden un descafeinado. El balor abre las alas en llamas y el pedido se corrige solo.',
    '¿Qué hace un balor fuera del infierno? Si allá ya no cabe nadie, él no lo confirma.',
    'El balor aparta a todo su ejército para dejarte pasar. La cuenta no la aparta.',
    'Lo creen pariente de Lucy. Aclara que es demonio, no diablo: aquí nada se firma.'
  ],
  logro: ['Cadena del abismo', 'Veinticinco cafeterías del abismo y ni una reseña mala. Nadie se atreve.']
};

T.contratos.domo = {
  uno: 'Domo que se traspasa',
  varios: 'Domos que se traspasan',
  chiste: 'Domo con nubes propias y reglas incluidas. Quien entra ya no sale, así que nadie rompe el contrato.',
  niveles: [
    ['Contrato al entrar', 'Al cruzar la muralla se te aparece tu contrato. Entrar ya contó como firma.'],
    ['Marca de recompensa', 'Por 25, alguien vale el doble una semana. Ese alguien suele deberle al gremio.'],
    ['Récord de cien', 'Antes, los mejores jugadores apenas llegaban a 100. El gremio lo rompe antes del desayuno.'],
    ['Civil o jugador', 'El contrato nunca aclara quién es civil y quién jugador. Para no batallar, pagan todos.'],
    ['Ejército del rey incluido', 'El ejército que mandó el rey nunca salió. Eso sí, paga la renta puntual.']
  ],
  pisos: [
    'En la muralla cuelga un letrero: «Se traspasa». Abajo, en chiquito: «Con todo y Pacto».',
    'Por cada amigo que traigas a firmar te abonan 15. Es el programa de referidos más viejo.',
    '¿Cuánto lleva el Domo? Dos años, según unos; tres, según otros. El casero dice «muchos».',
    'Con 100 puntos cualquiera pone una regla. La de esta semana prohíbe quejarse de la renta.'
  ],
  logro: ['Casero del Pacto', 'Ya tienes más domos que el Mago, y sin pasarte años meditando en una burbuja.']
};

T.contratos.armadura = {
  uno: 'Armadura matadioses varada',
  varios: 'Armaduras matadioses varadas',
  chiste: 'Mataba dioses cuando la tierra apenas se formaba. Hoy levanta pueblos por contrato y cobra por metro cuadrado.',
  niveles: [
    ['Casco reglamentario', 'Mide cientos de metros, pero sin casco no entra a la obra.'],
    ['Detalles por afinar', 'Como toda obra, le quedan detalles por afinar desde hace unos cuantos milenios.'],
    ['Discos de runas', 'Avienta discos de runas como si fueran tejas, y el techo queda en un turno.'],
    ['Combo de tres golpes', 'Encadena tres golpes seguidos, como contra Thal. En obra, eso son tres pisos de un jalón.'],
    ['Cimiento del Domo', 'Según Cornelius, enterrada sostenía el Domo entero. Un pueblo ni lo siente.']
  ],
  pisos: [
    'La armadura pone la primera piedra de un pueblo. La piedra es del tamaño del pueblo.',
    'Aflojaron las columnas de un edificio para tirárselo a Thal. No se usó; la obra sí avanzó.',
    'La armadura estira la espalda y una montaña cambia de lugar. Se registra como obra menor.',
    'Un dios pasa junto a la obra. La armadura lo mira. El dios se va por otra calle.'
  ],
  logro: ['Constructora de Celestia', 'Ningún dios te vuelve a negar un permiso de construcción.']
};

// ---- party ----
T.party.machete = {
  nombre: 'Machete',
  rol: 'Goblin sicario sin piernas',
  truco: 'Ballesta al hombro',
  ficha: 'Goblin sicario, sin piernas y sin saber leer. Se une de mochila: tú lo cargas y él te guarda el oro. Nadie se lo va a robar ahí.',
  idea: 'Machete se sacude como alcancía. Algo suena adentro.',
  hecho: 'Machete se sacudió y soltó el ahorro de todos',
  frases: [
    'Antes me llamaba Glip. Aquí todos se llaman Glip.',
    'Un día fui dragón. Morado. Me decían Rulchete.',
    'Me metí a esto por presión de mis compañeros goblins.',
    'Me usan para tocar trampas. Casi me siento secuestrado otra vez.',
    'Neta, o sea, qué oso. ¿Por qué me tapan la boca?',
    'Si preguntan por qué voy amarrado a una espalda: es moda.',
    'Troll no es orco. Orco no es goblin. Goblin soy yo. De nada, Mohamed.',
    'Llegué a noventa y tantos puntos sin dar un paso. Literal.'
  ],
  llegada: 'Emboscó a la party, perdió las piernas en el intento y Rafaela lo revivió con una oración a Rul. Lo bautizaron entre cervezas y desde entonces viaja en espaldas ajenas. Hoy se sube a la del gremio, con su ballesta y los puntos de todos.',
  d20: ['Remate desde la espalda', 'Machete apunta por encima de tu hombro. Ya remató a un oathbreaker; ahora remata cada golpe tuyo, un rato.']
};

T.party.mohamed = {
  nombre: 'Mohamed',
  rol: 'Pícaro disfrazado de mago',
  truco: 'Juego de manos',
  ficha: 'Ladrón humano disfrazado de mago viejito: mientras miras el truco, te roba por otro lado. Viene por el botín.',
  idea: 'Mohamed le pregunta al vendedor dónde queda el baño.',
  hecho: 'Buscando el baño, te sacó descuento para la próxima compra',
  frases: [
    'Las águilas no me caen bien. Ni los rocs. Ni nada con pico.',
    'Thal me llamó por mi nombre. Ya soy famoso, mi perro.',
    'Soy mago. De ilusiones menores, pero mago.',
    'Compadre, hagamos la de Marruecos. ¿Cómo que no te acuerdas?',
    'Rodeado de magos, ¿yo? Ya estoy acostumbrado. Envidia, poquita.',
    'Acabo de dar como veinte backflips invisibles. Créanme.',
    'Le quité la wyvern a un kobold. Conectamos al instante. Es hembra.',
    'Sí, yo maté a tu hermano. El collar me lo quedé de recuerdo.'
  ],
  llegada: 'Ofrece un truco de magia que te va a dejar anonadado. El truco es un asalto, con pistola y todo; luego se disculpa. Se une al gremio jurando que es mago.',
  d20: ['El truco del sombrero', 'Mohamed te enseña el sombrero vacío. Mientras lo miras, algo cambia de bolsillo. Por una vez, al tuyo.']
};

T.party.rafaela = {
  nombre: 'Rafaela',
  rol: 'Elfa clériga de Rul',
  truco: 'Rul los cuida',
  ficha: 'Elfa clériga de Rul, el dragón que prende fuego cuando estornuda. Vivió quince años en el bosque. Se une para buscar a sus doce discípulos.',
  idea: 'Huele a palomitas quemadas. Alguien va a arder.',
  hecho: 'Rafaela le pidió fuego a Rul, por favor',
  frases: [
    '¡Rul, si este cofre es bueno para mi camino, que se abra! Gracias.',
    'No hace falta matar a todos. Ay, mis dragoncitos estornudaron.',
    '¡Ya me sé medio abecedario! La otra mitad, en la próxima misión.',
    'Soy la más débil del grupo. ¿Setecientos muertos? Son puros chismes.',
    'Fender es como un tío raro. Talesyn, como un hermano mayor.',
    'Rul me hablaba en la cabeza. Ahorita anda callado.',
    'Antes de quemarte, te enseño la vida que te esperaba. Es por tu bien.',
    'Le pegué a Thal y él me pegó con el ala. Empate técnico.'
  ],
  llegada: 'Llega del bosque con paletas para los niños y fe para dar y regalar. Pide que nadie mate a nadie y el gremio lo deja en no matar civiles. Un episodio después, la mesa ya le dice el monstruo del equipo.',
  d20: ['Reembolso de Rul', 'Rafaela le reza a Rul por tu oro. Si perdiste algo, regresa doble; si no, Rul manda de todos modos.']
};

T.party.adreida = {
  nombre: 'Adreida',
  rol: 'Guerrera semiorca con eco',
  truco: 'Hachazo con eco',
  ficha: 'Semiorca guerrera: fuerte, sin cardio y sin carisma, según ella. Se viste para intimidar y ve K-dramas. Se une para buscar a su hermana.',
  idea: 'Adreida invoca a Adreidos. Hoy viene de boxeador.',
  hecho: 'Adreidos le está dando al cofre como a un costal',
  frases: [
    'Soy un semiorco. Por eso sé de tecnología.',
    'Eso no venía en el primer semestre.',
    'Mi eco ya fue banquito y conejillo de indias. Es muy versátil.',
    'Le dije a un orco que era su hija perdida. Con un 14, ya tengo papá.',
    '¿Que nadie ha visto un semiorco en años? Pues aquí hay uno.',
    'Talesyn dice que su único amigo es Adreidos, no yo. Lo entiendo.',
    'A un roc, en el talón. A Thal, una pierna entera. Voy mejorando.',
    'Dije que le apuntaba al corazón de Thal. Me salió telenovela.'
  ],
  llegada: 'Llega a la plaza y se desespera esperando a los demás. Su primera idea en cualquier pelea: aventar el hacha para tumbarle un árbol encima a alguien.',
  d20: ['Ingeniera en la armería', 'Adreida descompone dos mechas y con las piezas arma una máquina. Nadie sabe qué hace, pero el gremio produce más un rato.']
};

T.party.fender = {
  nombre: 'Fender',
  rol: 'Bardo tiefling colorado',
  truco: 'Canción a la medida',
  ficha: 'Tiefling rojo; «colorado», dice él. Bardo callejero, no se acuerda de su pasado y hace de todo con la cola. Se une porque aquí hay público.',
  idea: 'Fender afina la guitarra frente al vendedor. Viene una balada.',
  hecho: 'El vendedor lloró con la balada y bajó los precios',
  frases: [
    'Soy muy carismático. Lo aviso antes de tirar, para que el dado sepa.',
    '¿Cómo te llamabas? No importa, ya te compuse algo.',
    'Las sirenas me enseñaron a una mujer que conozco. No sé quién es.',
    'El actor más reconocido de mi aldea, para servirles.',
    'A un paladín le saqué 15 puntos nada más platicando.',
    'A Machete lo vendé sin saber cómo. Creo que fui doctor.',
    'Medité con Rafaela. Ahora soy mejor persona. Tantito.',
    'Me aventé al vacío por Machete. Era un cincuenta y cincuenta.'
  ],
  llegada: 'Toca por monedas en la plaza de Waterdeep, con su botecito. Ve a Mohamed, le grita «¡compadre!» y se une. Trae guitarra, cola y un gato de ilusión que baila. El gato, por cierto, ya andaba por aquí desde antes.',
  d20: ['Disfraz de Brenda', 'Fender se viste de Brenda, líder de Roca Grande, y pide rebaja. Nadie se atreve a cobrarle completo: todo sale baratísimo un rato.']
};

T.party.talesyn = {
  nombre: 'Talesyn',
  rol: 'Mago heredero celestial',
  truco: 'El poder de papi',
  ficha: 'Hijo de un solar, en un cuerpo de humano cualquiera. Bajó a probarse ante su papá y porque se aburría. Pide la crisis más cercana.',
  idea: 'Talesyn amenaza con marcarle a su papá.',
  hecho: 'Le marcó a papá. Llegó oro desde Celestia',
  frases: [
    'Soy el heredero celestial. Lo digo con toda humildad.',
    'Talesyn no necesita el cetro. Talesyn lo trae por estilo.',
    'Mi capa ondea cuando yo quiero. Es robada, pero ondea con dignidad.',
    'Mis Magic Missiles nunca fallan. A veces regresan, pero nunca fallan.',
    'Preparé un cuarto helado de refugio. Nadie lo usó. Quedó precioso.',
    'Soy del calibre de las estrellas. Este cuerpo anda medio ñengo.',
    'Me dieron cinco turnos de titán. Con dos me sobra.',
    'Petunia no era un pedazo de carne. Era algo más.'
  ],
  llegada: 'Cayó del cielo, literal. Le regala una concha a un niño y, en su primera pelea, una flecha en el hombro le presenta el dolor. No le gustó. Se une al gremio para que su papá se entere de lo que aguanta.',
  d20: ['Púas plateadas', 'Talesyn ve el futuro y no le gusta. Si el dado sale malo, lo obliga a repetir. De paso, el gremio produce más un rato.']
};

T.party.petunia = {
  nombre: 'Petunia',
  rol: 'Vaca guerrera',
  truco: 'Leche entera',
  ficha: 'La vaca de Talesyn. Su leche es desayuno y moneda, pero ella no está a la venta. Pelea mejor que muchos.',
  idea: 'Petunia mira la cubeta vacía. Luego te mira a ti.',
  hecho: 'Hubo leche para todo el gremio',
  frases: [
    '*Muuu.*',
    '*Te mira fijo. Mastica. No parpadea.*',
    '*Oye a Thal decir que ella es el mayor logro de Talesyn. Asiente.*',
    '*Llega con un kobold colgando. No da explicaciones.*',
    '*Mira a Machete. Machete también la quería.*',
    '*Muge bajito. A los últimos cuatro que oyeron eso les fue mal.*',
    '*Rumia viendo al cielo. Allá tiene una cita pendiente.*',
    '*Muuuu.* Eric la ordeñó una vez. Nadie volvió a hablar de eso.'
  ],
  llegada: 'Un pueblo liberado del troll les regala una vaca. Talesyn nunca había visto una y la reclama. Le pone Petunia. Hoy entra al gremio como guerrera, y nadie se atreve a discutírselo.',
  d20: ['El prado celestial', 'Petunia pasta en el prado celestial donde la dejó Talesyn. Algo de esa paz baja al gremio y la producción se va al cielo.']
};

T.party.paco = {
  nombre: 'Paco Patatas',
  rol: 'Cazarrecompensas mediano',
  truco: 'Mensajeros espectrales',
  ficha: 'Mediano, druida y ranger. Escapó de un laboratorio farmacéutico y caza recompensas; dragones, según él. Entra a prueba.',
  idea: 'Paco va a usar su forma salvaje. Ni él sabe qué va a salir.',
  hecho: 'Le brotaron garra, pico y cola. Al final ganó uno',
  frases: [
    'Le fingí devoción a Thal y me contó su plan. Se me dan los planes.',
    'Hablo poquito de gigante. Perdón por el acento.',
    'Tengo un problema de idiomas mezclados, you know? Ni cuenta me doy.',
    'Creo en el equilibrio: unos se comen a otros. Yo no soy la botana.',
    'Thal me dijo ratita de laboratorio. Ratita, nomás si sale en el dado.',
    'Daga de colmillo de serpiente, con veneno. La compré en Teotihuacán.',
    'Carnal, si te caes, yo te atrapo. Bueno, lo intento.',
    'Vengo a llenar los zapatos de Mohamed. Ya traigo calcetas gruesas.'
  ],
  llegada: 'El del cartel vuelve sin cartel: ya entendió que se equivocó de persona y pide quedarse. Su plan de siempre: juntar dragones. No los mata, los recolecta. Por ahora, se conforma con un gremio.',
  d20: ['Halcones de la celda 324', 'Paco invoca a sus dieciséis halcones de la celda 324. Cada uno trae una moneda al vuelo: atrápalas antes de que se vayan.']
};

T.party.paco.formas = {
  cucaracha: 'Sale cucaracha argentina. Corre como en una final del Mundial, che, y te deja unas monedas, ¿viste?',
  panda: 'Panda capoeirista y brasileño, su mejor forma para pelear. Te dice «meu amigo» y tus golpes entran de patada.',
  rata: 'Rata francesa y bien vestida. Se le sube a la cabeza al vendedor y le jala el pelo hasta que baja los precios.',
  coyote: 'Sale el Coyote, con una oreja quemada, vendiendo dinamita en plena batalla. Esta vez revienta donde debe.',
  coyotemal: 'Otra vez el Coyote. La dinamita le estalla en la mano y se acaba la forma. Queda Paco, chamuscado y sin nada.',
  aguila: 'Águila galante: te dice mija y se le antoja un trago. Desde arriba suelta bombas sobre el depósito.',
  quetzal: 'Sale el couatl, emplumado y enorme. Saca gigantes del agua, se come un cañón a mordidas y te llena de oro.'
};

T.party.gero = {
  nombre: 'Gero',
  rol: 'El DM',
  truco: 'Premio a la idea',
  ficha: 'No es personaje: es el DM. Describe, tira los dados y decide las reglas de la casa. Llega al final: alguien tiene que narrar esto.',
  idea: 'El DM se queda callado y revisa sus notas. Mala señal.',
  hecho: 'Pausa del DM. Después, iniciativa para todos',
  frases: [
    '¿Aventar a Rafaela al portal con Cunning Action? No. Cárgala.',
    'El secuestro de Talesyn no estaba en mis notas. Salió solo.',
    'Mohamed, tírame un porcentaje. ¿Un 44? Anotado. Sigamos.',
    'Nadie fue a organizar las arcas. Que los dados digan quién subió.',
    'Son 186 de daño contra 142 de vida. Tiro por el goblin.',
    '¿Te avientas tras ella? Te estrellas en el mismo turno. Tú dime.',
    'Aquí nadie revive porque sí. Tiene que aportar algo a la historia.',
    '¿Que tendrá una vida feliz? Muere.'
  ],
  llegada: 'Alguien extiende un mapa y acomoda las minis. No viene a pelear: viene a contar lo que pasa cuando ustedes pelean. Con él, la party está completa. Arranca sin avisar, y ya están en escena.',
  d20: ['El DM baja el ritmo', 'El DM baja el ritmo y describe la escena en serio. La mesa se queda sin chistes y el gremio, callado, produce a lo grande.']
};

T.d20.malas = [
  'Thal paga 100 puntos para derogar la regla que cuidaba tu oro. La reponen y paga otros 100. Pierdes {oro}.',
  'Una sombra con cuernos de cabra tapa el sol. Aliento ácido: 62 a cada pila de oro. Se deshacen {oro}.',
  'Tu contador tiene los ojos verdes y escupe un líquido negro. Thal lo posee y la suma no cuadra: faltan {oro}.',
  'Drantiago hace contactos en plena guerra. Te agrega a su red y la membresía te cuesta {oro}.',
  'Lucy Fernández te cobra el apretón de manos. Los tratos con un diablo no salen gratis: {oro}.',
  'Alguien paga 10 para forzarte a mostrar tu total. Todos ven cuánto oro tienes y alguien se lleva {oro}.',
  'Te vuelves invisible para arrancar la hoja con tu nombre, como Rafaela. La flor en llamas alerta al guardia: pierdes {oro}.',
  'Aviso del Pacto: alguien pagó 30 para quitarte 20. Al tipo de cambio de hoy, pierdes {oro}.',
  'Corres solo contra el enemigo, como Mohamed. Fallas como Mohamed y, como Mohamed, pierdes {oro}.',
  'Los guardias del Coyote te catean antes de cruzar al Domo. Tú no traes sombrero: te quitan {oro}.',
  'Le preguntas a Brick cuánto le debes. Se queda procesando, como IA de pago, y la respuesta te cuesta {oro}.',
  'Tomas el tren de Roca Grande sin pagar. El duergar del andén te alcanza y te cobra el doble: {oro}.',
  'Tumbas al jefe de la Mano Larga y sus goblins huyen, como dijo Lucio. Al huir se llevan {oro}.',
  'Un roc se lleva {oro} en el pico. Solo fallaba con 1 o 2. Sacó 7.',
  'Un gigante cambia el clima de golpe. Con el aguacero se te van {oro} por la coladera.',
  'Ulises te da una clave de cinco cifras cuando eran cuatro. Mientras la corriges, se pierden {oro}.',
  'Sebax termina un círculo de teletransporte alrededor de tu cofre. Para que no lo mande con Thal, le das {oro}.',
  'Presumes tu oro en la mesa de apuestas de Valoria. Ganan los kobolds, se llevan {oro} y los goblins del troll no te dejan ir.',
  'En Valoria le pegas a alguien y te quedas en paz, sonriendo. Cuando reaccionas, te faltan {oro}.',
  'Se te cae una moneda en un pozo de la mina, tan hondo que se ve la lava. Detrás se van {oro}.',
  'Unas esporas te confunden, como a Talesyn, y le avientas un Scorching Ray a tu propio cofre. Se derriten {oro}.',
  'Brenda te atiende con cortesía de ventanilla y te cobra el trámite: {oro}. Vuelva mañana por el sello.',
  'Unos oathbreakers de capa roja te piden {oro} para el deseo de Edbor. Es para dar pan a los pobres, dicen. Edbor no aparece.',
  'Un dron de la mina te vigila mientras trabajas. Cada vez que descansas, Roca Grande te descuenta {oro}.',
  'Prendes una antorcha para contar tu oro y la estalactita del techo resulta tener boca. Se come {oro}.',
  'Explotan tres barcos en el muelle. Ninguno era tuyo, pero el seguro te cobra {oro}.',
  'Talesyn quiere abrir tu cofre a golpes. Fuerza menos uno. Se le cae y se pierden {oro}.',
  'Rafaela quema al ladrón, al cofre y lo que había adentro. Rul no dice nada. Tú pierdes {oro}.',
  'Te tiras al río porque ahí estarás más protegido. No lo estás: la corriente se lleva {oro}.',
  'Debilitas las escaleras para que el troll se caiga y subes tú primero. Lo que se cae es tu oro: {oro}.',
  'Fender lanza Heat Metal al mecánico y de paso quema a Talesyn, que lo traía en el pico. A ti te quema {oro}.'
];

T.d20.pifias = [
  'Natural 1. Todos voltean a ver a Adreida, aunque esta vez no tiró ella. Pierdes {oro}.',
  'Uno. Se rompe el hielo, caes al agua y despiertas a otra criatura. Te cobra la molestia: {oro}.',
  'Un 1 en el último turno: te avientan el artefacto, no lo atrapas y Thal gana. Pierdes {oro}.',
  'Uno natural en sigilo, como Rafaela frente al drake. Te ve, te ataca y, mientras piensas si domarlo, pierdes {oro}.',
  'Uno natural. Aparece en el aire una recompensa por tu cabeza. El primero que llega cobra {oro}.',
  'Pifia. No quisiste gastar cinco en una poción, como Mohamed, y ahora pierdes {oro} de un jalón.',
  'Te sale un 1, como a Eric contra el troll: te atrapan la espada y se rompe. La nueva cuesta {oro}.',
  'Natural 1. Fallas el empujón y lo disimulas con un beso, como Paco Patatas. Te creen, pero se te caen {oro}.'
];

T.d20.criticos = [
  '¡20 natural! Con uno así, Adreida tumbó dos reactores en un solo turno. Lo tuyo vale doble.',
  'Sacas lo que Rafaela necesitó para que la atendieran con Minos: un 20. Aquí te atienden doble.',
  'Veinte natural, el mismo con que Talesyn casi vuelve paleta a un elemental de agua. Tu premio sale doble.',
  '¡Veinte natural! Como Fender con el collar del troll: lo reconoce y, de paso, se acuerda de unos tacones. Doble.',
  '¡20! Mohamed pide aplausos: es su tercer 20 del día. Hoy todo vale doble.',
  '20 natural. Witch Bolt crítico, como el de Talesyn a Sebax: el rayo no suelta. Lo tuyo, doble.',
  '¡Natural 20! Machete le avienta una poción a Rafaela y la sube de 1 a 10. Ahora te toca a ti, y doble.'
];

T.d20.ventaja = [
  'Diez exacto. Propones algo absurdo y al DM le encanta. Premio de la casa: la siguiente va con ventaja.',
  'Sale 10. Fender toca algo para animarte, como su primera inspiración bárdica. Tu siguiente tirada va con ventaja.',
  'Un 10 pelón. Te amarras a Machete a la espalda y cuenta como aliado al lado. La siguiente va con ventaja.'
];

T.d20.otra = [
  'Diez, pero Talesyn avisa que ya lo había visto venir. Avisó tarde, como siempre: tira otra vez.',
  'Diez, pero el dado rodó debajo del mapa y nadie lo vio. Tira otra vez.',
  'Un 10, pero Adreidos pateó el dado sin querer. Ni modo: tira otra vez.'
];

T.d20.mitad = [
  '10 exacto. El DM lo deja a un dado: de 10 para arriba. Pasas de panzazo, con buff a medias.',
  'Un diez. Petunia te da leche, pero media cubeta: la otra mitad es de Talesyn y no se negocia.',
  'Diez justo. Como el Erupting Earth de Paco contra el cañón: lo dejas dañado, pero no destruido. Buff a medias.'
];

T.d20.escudo = [
  'Púas plateadas: Talesyn le pide al destino otra tirada. El destino refunfuña, pero tira.',
  'Talesyn le recuerda a tu dado que él no es celestial por nada. El dado le cree y se repite la tirada.',
  'El dado iba malo y Talesyn lo regresa. A él le cuesta un hechizo; a ti, nada. Tira de nuevo.'
];

// ---- chismes-1 ----
T.chismes.domo = [
  'Un noble de Waterdeep cita en la plaza a quien quiera una misión bien pagada. Llegan cinco. Dos ya eran compadres; los otros tres, pronto.',
  'Aldrick Boss gastó media fortuna en una brújula para salir del Domo y la otra mitad en gente que no volvió. Ahora prueba con cinco desconocidos.',
  'Los héroes le venden a Brick un puente en la Condechi. Rentas altas, turistas extranjeros y cero puente.',
  'Los héroes oyen «Aldrick Dos» en vez de Aldrick Boss y preguntan, muy serios, por el Uno.',
  'Talesyn y Mohamed se declaran hermagos. Uno de los dos sí es mago.',
  'La clériga sigue a Rul al pie de la letra. Bueno, del dibujo: el libro no lo sabe leer.',
  'Goblin aclara que es goblin, no duende. La palabra queda prohibida, salvo entre goblins.',
  'El Coyote pide 500 de oro por cruzar al Domo a cinco personas y una mochila. La mochila es un goblin.',
  'El Coyote confiesa que antes era perro y que hizo un trato con un demonio. Del correcaminos prefiere no hablar.',
  'El Coyote le exige a Fender un riff de guitarra cada vez que dice su nombre. Y le encanta decir su nombre.',
  'Augusto Bale, líder de DomesEdge, ya no contesta cuando le preguntan si está a gusto.',
  'La Mano Larga manda a cobrar a un troll manco. Nadie le comenta lo del nombre.',
  'El grupo discute en voz alta si sacrifica a Machete. Machete no se entera: estaba viendo al gato.',
  'El grupo acuerda que quien pase de 100 puntos será sospechoso. Al rato juntan 107.',
  'Estreno del Burning Hands de la clériga: un goblin menos y otro calvo. El calvo jura que así ya se peinaba.',
  'Teléfono descompuesto telepático: el grupo corre a avisarle del peligro a la única que ya sabía.',
  'Troll recaudador se muere de risa con un chiste de aeropuertos. En su mundo no hay aeropuertos.',
  'Piden una carroza para viajar. Nadie sabe construir una. Les dan una vaca.',
  'Imaginan Heartshaven como una fiesta eterna con jacuzzi y espuma. Los últimos comerciantes que fueron, de hecho, no volvieron.',
  'Kobold con barril pregunta cuántos puntos traen. Cada héroe dice uno. Machete, obligado por la regla, dice 54.',
  'Bautizan popodrilos a los dos drakes de Xi. El bardo les improvisa canción en plena pelea.',
  'Excusa oficial para cruzar a Valoria: una abuela elfa enferma que solo se cura con leche. La abuela no existe; la leche, sí.',
  'Minos vende una capa roja que ondea sin viento. Los clientes preguntan si el viento se vende aparte.',
  'Las almas que carga cada quien le hablan. Machete, que guarda los puntos de todos, oye a más de ochenta. Duerme poco.',
  'Expulsado de la tienda, Mohamed le ofrece a Minos que le pegue para que se le baje el coraje. En Valoria, pegar relaja.',
  'Vendedor de churros de Valoria también vende perfume. Se lo recomienda a los héroes sin que pregunten.',
  'Talesyn le susurra con magia al cantinero orco que es muy guapo, a ver si le fía la cerveza. Cuenta final: 10 de plata.',
  'Mohamed anuncia buenas noticias. Hasta la fecha, nadie las ha oído.',
  'Mohamed propone apuñalar al elemental de agua. Le recuerdan que es agua. Por primera vez, duda.',
  'Censo de puntos en la taberna: Machete, 58; todos los demás, cero. Machete pide que le hablen de usted.',
  'Tres oathbreakers ven a Mohamed dar un backflip y lo invitan a unirse. Es lo único de su magia que ha convencido a alguien.',
  'Eric no duerme en carroza ajena. El bardo se disfraza del dueño y le da permiso. Asunto arreglado.',
  'Mohamed exige que le agradezcan la pelea que él mismo empezó. Solo el paladín le da las gracias.',
  'Los héroes le hacen a Sir Horton el saludo secreto de los Boss. No existe. Horton finge que ya lo conocía.',
  'Sir Horton pregunta cuántos puntos traen. Antes de que conteste Machete, le tapan los oídos con corchos.',
  'La clériga deja un dibujo para avisar adónde fue. La vaca se come la mitad. El grupo interpreta el resto.',
  'Mohamed grita al aire cuántos puntos tienen. Una voz invisible contesta 30. El Pacto no perdona ni a los escondidos.',
  'Eric arroja a Machete contra el enemigo con Divine Smite. Machete le da cinco estrellas al vuelo.',
  'Fender rescata a la guerrera enganchándola con la guitarra. Necesitaba 5, sacó 6. Nunca un 6 fue tan heroico.',
  'Conserje kobold del palacio de Thal: ciego y sin olfato desde 1902. Sus anécdotas siguen, ahora dentro de la cabeza de Mohamed.',
  'Muere pisado José el soñador, cucaracha informante. Mohamed lo llora y se lo sigue reprochando al celestial.',
  'Mohamed le cuenta a un drake que antes era humano y que los guardias experimentaron con él. El drake tira la puerta y va por ellos.',
  'Bardo disfrazado de conserje se resbala en el piso que él mismo trapeó.',
  'Para distraer a Buo, el cíclope del portal, le venden dos guardias kobold como juguetes, con tanque de agua y frases icónicas. Pilas no incluidas.',
  'Piso de letras en el palacio: hay que pisar «El gran Thal». Talesyn pisa la T que no era y se queda mudo.',
  'Mohamed agarra el rubí con trampa del tercer cuarto. Después descubren que la puerta estaba abierta desde el principio.',
  'Lucy Fernández cuida la llave de Thal hasta que se acabe el juego. Thal, muy listo, no tiene ninguna prisa por ganarlo.',
  'Mohamed quiere copiar la llave dorada con un molde de jabón. Mala idea: esas solo las hacen en la agencia, y carísimas.',
  'Machete le reparte un punto a cada uno para reiniciarles el reloj del Pacto. Hasta los goblins sin piernas dan aguinaldo.',
  'Oathbreaker con 78 puntos llama a la tienda del juego, se compra poción y espada y queda en 19. Quincena de oficinista.',
  'La batalla de rap contra Thal lleva varios episodios prometida. Thal no ha confirmado asistencia.',
  'Lo que Machete le hizo al último oathbreaker no se muestra. Dicen que verlo causa daño psíquico.',
  'Lucy Fernández se despide: se volverán a ver. Eso sí, pide que le alejen al goblin.',
  'Arma espiritual de la clériga: un kiwi brillante con espadas por patas. Los enemigos no saben si huir o pelarlo.',
  'En plena batalla, Fender le dedica una balada a Machete, pero el dado de inspiración se lo da a Adreida. Machete se queda con la dedicatoria.',
  'Como Mohamed va invisible, en plena batalla se ve a un goblin volando solo.',
  'Plan contra Thal: gastar 100 puntos en una regla que prohíba volar. Se discute, se aplaude y no se pide. Thal llega volando.',
  'Al celestial le clavan una flecha en la frente. Ahora es unicornio y tiene excusa para fallar.',
  'Rambo, el kobold que lo esquivaba todo, no esquivó la ballesta de Machete.',
  'Talesyn asegura que lo vio venir. Siempre lo dice después.',
  'Tienda fina de Valoria sube precios por la inflación, los aranceles y el petróleo. Un héroe pide tirada para evadir impuestos.',
  'Rumor en Valoria: Thal renta varios departamentos y tiene la culpa de la gentrificación. Aparte de ser dragón.',
  'Discurso heroico en el comedor del hotel, sin pantalones, ante gente que no sabe quiénes son. Aplausos tímidos.',
  'Juan repone la no violencia de Valoria y la garra de Thal se frena en el aire. Primera vez que un reglamento le gana a un dragón.',
  'La regla obliga a Thal a confesar sus puntos: 360. El grupo prefiere que no le pregunte de vuelta.',
  'Ante el dragón, el bardo falla dos veces contra el miedo y gasta su turno en huir. Lo llama estrategia.',
  'Escapan de Valoria en un caracol gigante que habla y trae cabaña. Velocidad de caracol. Funcionó.',
  'Cartel en el bosque élfico: Thal, candidato de la fe. Al lado, uno de se busca con la cara del bardo.',
  'Le pasan los 60 puntos del grupo a Machete y, al instante, el juego pone precio a su cabeza. Machete se siente valorado.',
  'Rafaela enseña cómo es Rul: morado y de escamas verdes. Idéntico al dinosaurio morado de la tele.',
  'Milagro en el mitin: la clériga cura a una elfa rubia que no podía caminar. El público duda. Con razón: la elfa era el bardo.',
  'Contracampaña en el bosque élfico: canción, breakdance de Machete y loncheras. La clériga cierra con un 20.',
  'Mohamed pierde a piedra, papel o tijera contra un dracónido y apuesta la vaca en la revancha. Gana el Fireball.',
  'Mohamed huye casi 100 pies de la pelea. Todos habían apostado a que lo haría.',
  'Plan de defensa contra un dragón: cerrar la puerta con candado. Firmado: Mohamed.',
  'Puertas al azar: cada quien sale con ropa distinta. Machete, en tanga. No sabe de dónde la sacó.',
  'Discuten el plan final enfrente de Thal. Le piden de favor que se tape los oídos.',
  'Debuta Rulchete: Machete convertido en Rul, versión económica. Le pega 33 a Thal.',
  'Entre miles de puertas, Mohamed saca un 1 y quiere entrar al infierno. Talesyn lo jala a una celestial. Descanso largo con vista.',
  'Cuentas finales en el Domo: el Mago tiene 50 de vida y el mejor Fireball de la clériga pega 48. Así de cerca.',
  'El Mago del Domo sacó la idea del juego tras la puerta 871. Se recomienda no abrir la 872.',
  'Tras el deseo, dos alas enormes tapan las montañas. Lleve paraguas. Grande.',
  'En Heartshaven nadie puede morir, según el Pacto. Aun así, nadie quiere ir.',
  { t: 'Mes del amor en Valoria: la clériga intenta ligar con el paladín nuevo y en dos minutos ya le contó toda la misión.', si: { mes: 2 } },
  { t: 'Ya amaneció. Sir Horton narra su desayuno en tono de epopeya; Eric aplaude y los demás siguen dormidos.', si: { hora: [5, 9] } },
  { t: 'Lunes de oficina en el infierno: Lucy Fernández llega puntual. Los diablos cumplen hasta el horario.', si: { dia: 1 } },
  { t: 'Madrugada en Valoria: un dragón da con el hotel por el olfato y ofrece matar solo a la mitad si le dan la llave. Oferta limitada.', si: { hora: [0, 3] } },
  { t: 'Aquí ya oscureció, pero en el prado de Petunia nunca anochece. La vaca manda saludos.', si: { hora: [20, 24] } },
  { t: 'Posadas en Valoria: el hotel ya no le da posada a héroes. La última vez llegó un dragón a buscarlos.', si: { mes: 12 } },
  { t: 'Altar de muertos para José el soñador, cucaracha informante. Se pide no pisar la ofrenda.', si: { mes: 11 } },
  { t: 'Cucarachas informantes al servicio de {gremio}: {n:jose}. Todas juran no conocer al celestial.', si: { tiene: 'jose' } },
  { t: 'Puentes de cuota de {gremio}: {n:peaje}. Siete de plata por cabeza; el acertijo del chícharo va incluido.', si: { tiene: 'peaje' } },
  { t: 'Los gemelos de los churros y los elotes ya surten a {gremio}. Perfume, por suerte, solo vende uno.', si: { tiene: 'gemelos' } },
  { t: 'Kobolds con barril al servicio de {gremio}: {n:xi}. Cláusula única del contrato: nadie toca la vaca.', si: { tiene: 'xi' } },
  { t: 'El herrero del campamento ya forja para {gremio}. El contrato prohíbe decirle calvo.', si: { tiene: 'herrero' } },
  { t: 'Minos ya atiende la tienda de {gremio}. Por fin una tienda de la que no los corren.', si: { tiene: 'minos' } },
  { t: 'Sucursales del Antro Juan: {n:antro}. Ninguna tiene cadenero: en Valoria ni la muralla tiene guardias.', si: { tiene: 'antro' } },
  { t: 'El imp que registra las reglas ya trabaja para {gremio}. Lee cada cláusula como conductor de concurso de la tele.', si: { tiene: 'imp' } },
  { t: 'Bob Carly ya trabaja para {gremio}. Cuando el camino entra al bosque, él espera del otro lado: no cabe.', si: { tiene: 'bob' } },
  { t: 'El Domo ya es de {gremio}, con todo y la mitad del pueblo de Khan. Khan pide que se la devuelvan. No hay devoluciones.', si: { tiene: 'domo' } },
  { t: 'Llegó la vaca. Experiencia: la batalla de Raven\'s Keep, donde la mesa la declaró asesina de guerra. Viene recomendada por Talesyn.', si: { party: 'petunia' } },
  { t: 'Bolsa de Valoria: {gremio} produce {ritmo} de oro por segundo. Aldrick Boss pregunta si le prestan para otra brújula.', si: { oro: 20000 } },
  { t: '{gremio} ya empezó {fama} campañas nuevas. En el Domo llevan dos años en la misma.', si: { fama: 1 } }
];

T.chismes.mar = [
  'El rey da el país por perdido y manda evacuar en barcos. El último, que apague la luz.',
  'Reporte del reino: Thal ya mide un kilómetro, veinte veces lo de antes. Para encontrarlo, basta con voltear.',
  'Sir Horton reaparece con pata de palo. Ya nomás le falta el perico.',
  'Alguien del grupo se mete a la boca el dedo del rey, con todo y anillo. Protocolo celestial, dicen.',
  'Ante el rey, los héroes se presentan como los que perdieron contra Thal. Luego le quieren cobrar por traer a Talia.',
  'Mohamed le pide al rey ejército, dragones, dinero y, ya entrados en gastos, su amistad.',
  'Rafaela propone que Rul, el único dragón capaz, enfrente a Thal. Detalle menor: Rul no le habla desde lo de Machete.',
  'El capitán Plup lleva un parche en cada ojo y jura que es ciego. Se los levanta y ve perfecto. Sigue jurando.',
  'Plup exige que digan bien su nombre. Media tripulación prefiere decirle «capitán», por si acaso.',
  'Concurso de cerveza contra el capitán Plup para viajar sin trabajar. Talesyn compite por todos y pierde por todos. A trapear.',
  'Volado a doble o nada: Mohamed lo amaña con un juego de manos de 27. Horton, de testigo, saca 20, lo toma por error honesto y lo repite. Pierden.',
  'Mohamed pierde el volado y ofrece pagar con una mansión. Cuál mansión, no se sabe.',
  'Fender guarda luto con chaleco de piel, máscara y bastón. El luto se ve carísimo.',
  'El bardo no recuerda casi nada de su pasado, pero sabe que vivió en un barco. Y conserva el traje de pirata.',
  'El grupo huele tan mal que hubo que incinerar una túnica vieja. El perfume de Valoria no alcanzó.',
  'Plup promete presentarles a Cornelius, el sabio. La presentación se hace diez episodios después, con Cornelius inconsciente.',
  'Brick y Brock hicieron negocio en la Condechi cobrando en dólares a turistas. Luego llegó Thal a gentrificar con fuego.',
  'Brick maldice a quien soltó a Thal. Los culpables, enfrente, asienten muy serios.',
  'Fe de erratas: Brock es ella, no él. El reparto de cuartos se complica.',
  'Rumor en el puerto: el desastre lo causó un grupo que cargaba a un goblin sin piernas. El grupo pide otra ronda.',
  'Primera escala del crucero: una isla sin muelle y con un pájaro gigante. Plup se queda en su hamaca.',
  'Dato de naturaleza: los rocs comen elefantes y descansan en islas cuando migran. Usted no es elefante. No se confíe.',
  'Brick presume que traerá dos rinocerontes de la isla. Regresa con una iguana y cuenta la batalla cinco veces.',
  'Apuesta en la isla: quien traiga el animal más chico se tatúa en el pecho la cara del otro. Los tatuadores ya piden foto.',
  'Concurso de miradas entre Brick y Mohamed. Testigos aseguran que hubo química.',
  'Brock baja a cazar con una ballesta de su tamaño. Brick, con binoculares. Reparto justo del trabajo.',
  'Encuentro con triceratops: Mohamed lo imita, la clériga lo acaricia con 23 y la guerrera lo ataca con 26. Coordinación impecable.',
  'Según versiones cada vez más largas, el triceratops caído estaba embarazado, cumplía años y tenía familia.',
  'Plan contra el roc: esconderse dentro del triceratops, que se los trague enteros y lanzar un Fireball desde la panza. El roc prefirió picotear.',
  'Alguien presume que puede tanquear al roc. El roc tiene más de 200 de vida y otra opinión.',
  'Funeral vikingo en la playa para Mohamed. El epitafio de la clériga: «creyó que podía y no pudo».',
  'Herencia de Mohamed: sombrero, daga azul, collar de agua y un guante. La consola y la casa se las reparten de broma.',
  'Adreida vuelve tras dos horas de búsqueda con un coco. Es una piedra. Ella sigue convencida.',
  'A bordo no pica ni un pez. La guerrera se avienta al agua y sale con un marlín.',
  'Se estrena Chismecitos del Mar: los concursantes encantados también son la cena. Premio de consolación, ninguno.',
  'Encanto de sirena: la guerrera ve a Juan sin camisa y con harén. La despierta el golpe de una sirena que no supo agarrarla.',
  'Brock ve a su ex vestido de noble y la tripulación le ruega que no rompa el contacto cero. Brick la despierta de una cachetada.',
  'Talesyn llama a la sirena la esposa de Fender y le lanza un Scorching Ray. Felicidades a los novios.',
  'Plup dispara a ciegas, como siempre. Brock sí atina.',
  'Fender vence a las sirenas en duelo de canto y lo nombran la diva más talentosa del mar. Lo apostado: un compañero.',
  'Llegando a Roca Grande, una figura los recibe con un cartel de se busca con la cara de Mohamed. Mal momento.',
  { t: 'Medianoche en la burbuja bajo el mar: el celestial cena iguana cruda. Los demás fingen dormir.', si: { hora: [0, 3] } },
  { t: 'Al caer la noche salen las sirenas a grabar su programa. Tápese los oídos o cante mejor que ellas.', si: { hora: [19, 22] } },
  { t: 'A esta hora, el bardo ya pidió la última tres veces en la cantina del puerto.', si: { hora: [22, 24] } },
  { t: 'Diciembre en el velero de Plup: piñata con forma de roc. Voluntarios para pegarle primero: cero.', si: { mes: 12 } },
  { t: 'Veleros de Plup en la flota de {gremio}: {n:plup}. El buque insignia es un galeón robado a Thal. Plup no da explicaciones.', si: { tiene: 'plup' } },
  { t: 'Las sirenas de Apolo Fortuna invitan a {gremio} a su programa. El bardo ya está calentando la voz.', si: { party: 'fender' } },
  { t: 'El celestial se une a {gremio}. Trae cetro, capa y el recuerdo de una vaca. No le pregunte por la vaca.', si: { party: 'talesyn' } },
  { t: 'Plup se entera de que {gremio} gana {ritmo} de oro por segundo y sube la tarifa del viaje.', si: { oro: 50000 } }
];

T.chismes.gigantes = [
  'Cazarrecompensas enmascarado viene a matar al Mago del Domo, que según él es Mohamed. Le dan dos noticias: está muerto y nunca fue mago.',
  'El capitán Plup confunde al cazarrecompensas con un empleado y lo manda por papas. Empezamos bien.',
  'Aclaración del nuevo: es mediano, no pequeño. Ya quedó anotado, con letra pequeña.',
  'El nuevo trae «Paco» escrito en el brazo. Lo de Patatas se lo pusieron después, sin consultarle.',
  'Versión resumida de la muerte de Mohamed para el nuevo: ahogado y pisado por un águila. Era un roc, pero así quedó.',
  'Paco entra al grupo a prueba, con una condición: no hacer tantas preguntas. Pregunta si eso cuenta como pregunta.',
  'Gigante furioso termina encadenado a una columna por culpa de una rata. La rata era Paco.',
  'Taller de Roca Grande arregla el barco por 750 monedas. Los héroes preguntan si aceptan tarjeta.',
  'Alguien se roba en Roca Grande una capa que ondea heroicamente sola. Como botín discreto, deja que desear.',
  'Por el telescopio se ve el barco de Thal: bandera verde con dragón negro. O negra con dragón verde. Depende del día.',
  'Talesyn se deja crecer el bigote para que no lo reconozcan. Engaña a Drantiago. A Thal, no.',
  'Viejo reparador de patas mecánicas sospecha de la falsa Brenda. Saca 1 y se va con ella, todo sonrojado.',
  'Santrés, jefe duergar de Roca Grande, no quiere hablar de San Uno ni de San Dos.',
  'La falsa Brenda sale de la junta con Santrés por un malestar estomacal. Se declara dama en apuros.',
  'Sebax presume que el barco carga 35 gigantes de montaña o 25 de piedra. De paso suelta que traen 40 guardias. Gracias, Sebax.',
  'El recepcionista cree que Brenda arma una fiesta privada en la suite y pide invitación. El grupo grita de vez en cuando, por la farsa.',
  'Duelo de magos en el galeón: un celestial esposado contra un octogenario con un gis. Lo define una mordida en el pulgar.',
  'Talesyn corre casi toda la batalla con 1 de vida y Sebax detrás. Ayuda recibida: ninguna. Cardio de calidad.',
  'Dos duergar crecen a cuatro metros y ponen de rodillas a Monmart. El tamaño, al parecer, sí importa.',
  'En plena batalla, el bardo aprende a manejar un mecha y lo usa de montacargas. Mientras todo explota, ellos acomodan cajas.',
  'Fender pinta sesenta piedras falsas con la colección de un guardia aficionado a la geología. Al final sobra una: eran 61.',
  'Talesyn conjura su cuerda mágica para esconderse a media batalla y no logra trepar. Escondite de lujo, sin acceso.',
  'El panda le da un beso en la frente al celestial para curarlo. Saca 1 y lo deja peor.',
  'Monmart el Terrible explica su apodo: es terrible para hablar. Para pelear, no tanto.',
  'Monmart no ve a su mamá desde hace 371 años. Ella cazaba dragones por afición. Llámele, Monmart.',
  'Monmart vive en una cueva con establo y acaricia a sus vacas una por una. Talesyn se siente comprendido.',
  'Paco invoca 16 halcones espectrales, sus compañeros de encierro. Hablan como presos de barrio y no saben que están muertos.',
  'Fender y Adreida no le entienden al halcón mensajero y acaban peleándose con él.',
  'A Adreida ya le dicen «la ingeniera». Su método: si no funciona, se le pega.',
  'El gusano morado acepta llamarse Gus y a todo responde que le gusta su nombre. Detalle: en realidad es rojo.',
  'Gus rechaza una papa y pide piedras. Paco Patatas se lo toma personal.',
  'Trato con Gus: libertad y una piedra azul gigante a cambio de comer solo duergar. Hubo que aclarar que no a cualquier enano.',
  'Bardo y guerrera aprietan todos los botones del centro de control. Se liberan los gigantes y suena la alarma. Dos por uno.',
  'El cuidador del gusano le dice Germenildo. Gus prefiere Gus.',
  'Rafaela imita con magia la voz de la mamá del cuidador del gusano. Él deja todo y pide perdón.',
  'Paco se vuelve el Coyote y, entre dinamita y dinamita, intenta vender de todo. Jura que el Coyote que conocen es su primo.',
  'Los héroes viajan en la boca de Gus hasta las minas. Paco ya conocía el interior: ahí se había escondido.',
  'Gus se queda libre en la isla de Roca Grande. Se espera que se la coma entera.',
  'De una nube sale una chica que exige que le devuelvan su oso. Se llama Nombre. Así, Nombre.',
  'El mecánico que les arregló el barco le robó el oso a Nombre. Y le puso tiburones por brazos.',
  'Monmart saca mapas cada vez más chiquitos. Los héroes, lupas cada vez más grandes.',
  'Corre el rumor de una Brenda falsa. El bardo, disfrazado de Brenda, se entera a balazos.',
  'Currículum del grupo: especialistas en matar ancianos. Les dicen los Gerocidas y no lo niegan.',
  'Adreida salta heroicamente con la espada y le pega dos veces al piso. El piso no opuso resistencia.',
  'Galeón robado a Thal llega al muelle con «mago pitero» pintado en la vela. Se sospecha de un fan.',
  'Talesyn hecho grifo conserva el bigote. Brick declara que adora ese bigote.',
  'Paco se despide de Roca Grande enseñándoles el trasero a los duergar. Diplomacia mediana.',
  'Plup reclama el cilantro que les encargó. Huyeron de una isla en llamas, pero el cilantro es el cilantro.',
  'Fender repinta la vela del galeón con un sombrero de mago y unos goggles. Los Gerocidas ya tienen bandera.',
  'El mar se acaba en una cascada. Monmart e Ygritte suben el barco por un puente de agua. Sin peaje.',
  'La audiencia con el consejo de las nubes parece visita a los suegros de Monmart. Mismo silencio incómodo.',
  'El consejo de las nubes se ríe de la advertencia sobre Thal: se creen los mejores cazadores de dragones. Thal también se ríe.',
  'Ante el consejo de las nubes, Talesyn se declara hijo de Safk, el observador. Los hace dudar un momento. Nomás un momento.',
  'Fher, con hache que sí suena, presume carroza roja descapotable. Crisis de mediana edad, versión gigante.',
  'Compran 18 pergaminos para crecer y encoger, más túnicas, y pagan con cristales. En las nubes, el cambio te lo dan en granizo.',
  'Los héroes crecen a siete metros para colarse a la fiesta. A la guerrera le toca efecto secundario: más bajita y con una pierna enorme.',
  'En la fiesta de las nubes, unos consejeros proponen deportar a los chaparros. El grupo, gigante desde hace una hora, asiente nervioso.',
  'Fin Fam, jefe de seguridad, es encogido e interrogado con palillo y limón. El interrogatorio termina en receta de aguachile.',
  'Rafaela lanza Destierro contra Sorath y el desterrado resulta ser Thal, que andaba adentro. Desalojo exprés.',
  'Por fin aparece Cornelius, el sabio perdido. Decepción general: es calvo.',
  'Paco saca 1 al transformarse y queda de cucaracha. Se lanza heroico contra la esfera y aterriza siendo Paco otra vez.',
  'Fher se queda a dar la alerta en la ciudad de las nubes. Antes, recomienda invertir en bonos del gobierno.',
  'Cornelius presume su barba y aclara que no es de España, es de Castilla.',
  'Dragón verde liberado cambia de nombre tres veces: Mac Malvado, Mac Bondadoso y, al final, McLovin.',
  'McLovin agradece su libertad y sale volando por la ventana. Gracias por nada, McLovin.',
  'Paco, cazador de dragones, confiesa que solo ha leído sobre ellos. La práctica, en camino.',
  'Panda capoeirista le niega la entrada a Drantiago por no tener reservación. Él pregunta si saben quién es su papá.',
  'Proponen ponerle a Cornelius un gorro de aluminio contra Thal. Cornelius no está en condiciones de opinar.',
  'Adreida cae del arca. Se rompe el arma espiritual de Rafaela y la mano mágica de Fender falla por uno. La gravedad va ganando.',
  'Tras caer del arca, Adreida pide barandales más altos, por norma de seguridad.',
  'Franelero del pueblo costero cobra veinte varos por cuidar un arca voladora. Le pagan con tres monedas gigantes. Le caen encima.',
  'Pueblo costero estrena estatua del paladín con el goblin al hombro. Mohamed sigue esperando la suya.',
  'Talesyn anda por el pueblo costero sin armadura: capa, bigote y nada más. El pueblo prefiere no preguntar.',
  'Paco recluta gigantes con un discurso en rima y un 20 natural. Presume al 1 % de los gigantes; luego lo recalculan: 2 %.',
  'Presentan a Paco ante Juan y Talia como el reemplazo de Mohamed. Más peludo.',
  'Brick se queda en el pueblo costero con planes inmobiliarios: departamentos, recuerdos de la batalla y renta por noche.',
  'Reportaje desde Valoria en ruinas: del Antro Juan solo quedan unos peluches empolvados.',
  'Demonios con forma de cucaracha rodean al grupo. José el soñador no tiene nada que ver.',
  'Fender le canta una canción de amor a un balor y lo enamora a la segunda. El demonio pide primero cumplir su misión; el café, después.',
  'Hoyo de 200 metros bajo Heartshaven. Por las marcas de escamas, lo cavó Thal. Sin permiso de obra.',
  'Plup, ciego, camina muy decidido hacia el precipicio. Juan lo voltea a tiempo.',
  'Cornelius se quita los lentes, entra en furia y reparte 28 de daño por puñetazo. El sabio era bárbaro.',
  'El zorro de Paco le regresa la daga como si fuera hueso. Buen chico.',
  'A Plup lo olvidan detrás de una pared de zombis. Lleva una eternidad matando solo.',
  'Al titán le sale un bigote robótico. Talesyn se lo peina antes de seguir peleando.',
  'Cornelius le amarra el hocico a Thal con su cadena. Primera vez que Thal se queda callado.',
  'Plup, ciego, le clava a Thal una flecha en el ojo. Ojo por ojo.',
  'Hallazgo en Heartshaven: Thal está tan musculoso que no se alcanza la espalda. Y por su tamaño, casi no esquiva.',
  'La cabeza de Thal cae sobre un edificio. Se aclara que estaba vacío. Nadie salió herido, salvo Thal.',
  'Se abren las nubes negras sobre Athelgard. Primer día soleado en meses. Se agota el bloqueador.',
  'El pueblo de Talia suma estatuas de los héroes. Las palomas ya escogieron favorita.',
  'La clériga invoca un espíritu de dragón platino. Pega 3: no alcanzó a leer bien el conjuro.',
  'Fender intenta marchitar a Thal y casi lo cura. El dragón ya venía podrido.',
  { t: 'Cazarrecompensas enmascarado pregunta por {gremio}. Dice que nadie gana {ritmo} de oro por segundo honradamente.', si: { oro: 1000000 } },
  { t: 'Paco pide quitar los comerciales de este programa: le recuerdan la farmacéutica donde lo tenían encerrado.', si: { party: 'paco' } },
  { t: 'Monmart firma con {gremio}, pero no sale de la isla mientras quede un esclavo en las minas. Trabajo remoto.', si: { tiene: 'monmart' } },
  { t: 'McLovin firma con {gremio} y se entera de que la mesa también le dice McLovin a Adreida. Él vuela; ella se cae de las arcas.', si: { tiene: 'mclovin' } },
  { t: 'Cornelius firma con {gremio} con una condición: oficina con ventana. Ya pasó bastante tiempo encerrado en una esfera de viento.', si: { tiene: 'cornelius' } },
  { t: 'Abre la cafetería número {n:balor} del balor. El bardo tiene café gratis de por vida y prefiere no explicar por qué.', si: { tiene: 'balor' } },
  { t: 'Armadura matadioses en el inventario de {gremio}. Funciona con almas. Lea el manual antes de encenderla.', si: { tiene: 'armadura' } },
  { t: 'Turno nocturno en Roca Grande: Ulises, solo en el centro de control, ve otras dimensiones. En una ya filmaron su odisea.', si: { hora: [0, 5] } },
  { t: 'Partido de domingo en Heartshaven: la libreta clave cruza la batalla como pase de futbol americano. La recibe Talesyn.', si: { dia: 0 } },
  { t: 'Sábado en el barco rumbo a las nubes: van cuatro días de fiesta y la clériga, la única que no bebe, lleva la cuenta.', si: { dia: 6 } },
  { t: 'Mes patrio en Roca Grande: el couatl de Paco, un quetzal gigante con patas, encabeza el desfile.', si: { mes: 9 } },
  { t: 'Noviembre en Heartshaven: 106 muertos siguen chambeando. Ni en Día de Muertos les dan libre.', si: { mes: 11 } },
  { t: 'Febrero en las nubes: Fher se le declara a su ex con balada noventera de fondo. A ella se le ponen los ojos verdes. Era Thal.', si: { mes: 2 } },
  { t: 'Rumor en la ciudad de las nubes: {gremio} gana {ritmo} de oro por segundo. El consejo pregunta si acepta pago en cristales.', si: { oro: 20000 } }
];

// ---- chismes-2 ----
// Parte chismes-2: noticias de la mesa y del gremio, nombres de gremio, misiones, botín y gato bailarín.

T.chismes.mesa = [
  'El DM avisa cuánto daño viene y cuánta vida te queda. Luego tira a la vista de todos. Nadie se puede quejar, y se quejan.',
  'Regla de la casa: el 20 natural duplica el daño, también el de la Fireball. Los goblins piden que se revise.',
  'Nadie sabe si la curación crítica viene en el manual. En esta mesa existe desde que alguien sacó 20 curando.',
  'El descanso corto de esta mesa devuelve la mitad de la vida y un hechizo. El largo, lo que diga Bob Carly.',
  'Se cae en cero y se muere en menos diez. Los nueve de en medio se pasan rezando.',
  'Mohamed se volvió invisible y a la mesa llegó una mini transparente. Así sí se ve que no se ve.',
  'Las minis se imprimen y el filamento está caro. Por eso los dragones salen según el presupuesto, y el presupuesto, de los mecenas.',
  'Dos episodios seguidos con mini nueva, y la mesa lo celebra. Para el sabueso de Paco no había: nadie lo vio venir.',
  'Los aliados salen a la mesa con figuras viejas. Alguien felicita al show por el aumento de presupuesto.',
  'En las batallas grandes el DM usa daño promedio. Los dados descansan; los jugadores, no.',
  'El DM agrupa los turnos de los aliados para que el capítulo no dure tres horas. Los aliados lo toman personal.',
  'El DM tira en silencio y consulta su tableta. La mesa se calla. Nadie quiere saber qué dice la tableta.',
  'Para jugar a tres poseídos, el DM les toma foto a sus hojas de personaje. Thal también necesita acordeón.',
  'La mesa pidió repetir frente a la cámara la tirada que mató a Mohamed. La cámara tampoco lo salvó.',
  'Lo contó en el especial: el DM no tenía planeada la muerte de Mohamed. Mohamed tampoco.',
  'El DM había preparado mucho más. El grupo se pasó la sesión entera en el primer obstáculo.',
  'Cincuenta minutos en un cuarto y cinco en el resto del castillo. La mesa lo declara capítulo de relleno mientras lo graba.',
  'Antes de describir al gusano, la mesa pide censura por adelantado. Fue buena idea.',
  'Aviso del editor: las cámaras fallan por la magia negra del Domo. No por la tarjeta llena. Jamás por la tarjeta llena.',
  'Desde aquel aviso, los comentarios tienen explicación para cada corte de edición: un mago lo hizo.',
  'Le piden al editor que ya no explique Burning Hands en pantalla: ya se dijo cien veces. Los quemados ya se la saben.',
  'La música épica de combate la pone el editor después. En la mesa, las peleas suenan a dados y a gritos.',
  'El daño exacto de aquel golpe solo se les revela a los mecenas. Los demás se quedan con el susto.',
  'Adreida por fin saca un 20 natural. La mesa bromea con que no reconoce ese número.',
  'Debate en la mesa: la maldición de los dados de Adreida, ¿es del cuerpo o del alma? Al final culpan a un dado celoso.',
  'Votación abierta al público: ¿Mohamed se fue al cielo? Los comentarios votan; el más allá no ha confirmado.',
  'En los comentarios ya proponen reglas para el Domo, como revivir a Eric a cambio de almas. El imp toma nota.',
  'La mesa lee los comentarios y pide una sola cosa: que ya no le corrijan las cuentas.',
  'La mesa habla en español, pero los hechizos se lanzan en inglés. Una bola de fuego quema igual; un Fireball se oye más caro.',
  'Existe la tirada de llanto. Machete sacó 3. Lloró poquito.',
  'Hay quien gasta un 20 natural en averiguar si el monstruo tiene orejas. Se lo recuerdan el resto del episodio.',
  'Con 3 de vida, Fender saca 20 natural… para trepar un muro.',
  'Iniciativas pésimas en toda la mesa. Machete, sin piernas ni pociones, se dedica a echar porras.',
  'Fichas de colores para la batalla final. Hubo pleito por el color antes que contra Thal.',
  'Sección educativa del DM: el cambio de monedas. Al rato ya iba en economía y genética.',
  'Pagar con puntos en el Domo es pagar con tarjeta. Cargada con almas ajenas, pero tarjeta.',
  'El contrato del Domo viene en PDF y tiene versión de paga. La mesa ya la bautizó: pacto plus.',
  'Primer patrocinador del show, según la mesa: un detergente. Todavía no llama.',
  'Miedo en la mesa a que bajen el video por maltrato a un triceratops. La defensa: los dinosaurios no existen.',
  'La mesa se sabe el himno del Estado de México y ofrece cantar el del estado que junte más likes.',
  'En cada muerte vuelve el gato que apunta: «Vas a caer, Gero». Gero sigue tirando dados.',
  'La mesa asegura que ya mandó hacer playeras con la cara de Rafaela. Rafaela todavía no aprueba la foto.',
  'En pantalla salió «nigromancia» mal escrita. La mesa propone una corrección: muertemancia.',
  'Arranca la temporada 2 y la mesa le pide al editor que ya ponga la intro. Entra en ese instante.',
  'A media partida alguien consulta la wiki para ver cómo funciona un hechizo. El monstruo espera, muy educado.',
  'El DM siempre corta en lo peor: la amenaza a medio camino y «en el próximo capítulo». La semana se hace larga.',
  'Cada PNJ trae su voz: troll caribeño, coyote, mirrey, influencer español. Los comentarios ya perdieron la cuenta.',
  'A los PNJ con nombre de mecenas siempre les va igual de mal. Ser mecenas del show es un honor de alto riesgo.',
  'En los comentarios ya no les dicen Gerocidas sino Gerontocidas, por la cantidad de ancianos que se han echado.',
  'Resumen del público: empezaron echando polizones de un puente y terminaron matando a un dios.',
  'Según los comentarios, Machete pasaba la salvación si alguien abrazaba al DM a tiempo. Queda anotado.',
  'La forma salvaje de Paco se tira al azar. El 5 es un panda capoeirista. Después del panda, rata.',
  'El primer encuentro de la campaña se resolvió con un acertijo y un atraco. Las espadas se quedaron con ganas.',
  { t: 'Domingo de estreno. En los comentarios ya están los de siempre, puntuales como a misa.', si: { dia: 0 } },
  { t: 'Temporada de maratones: hay quien terminó la temporada 2 y, de luto, volvió a empezar desde el primer capítulo.', si: { mes: 12 } }
];

T.chismes.gremio = [
  { t: 'José el soñador apunta en su libretita el ritmo de {gremio}: {ritmo}. Sus {n:jose} colegas lo confirman.', si: { tiene: 'jose' } },
  { t: '{gremio} ya tiene {n:bartolomeo} mayordomos y ninguno ha dicho «chambitas». Al tablón le dicen bolsa de trabajo.', si: { tiene: 'bartolomeo' } },
  { t: 'Brick ya cobra peaje en {n:peaje} puentes de {gremio}. Ninguno es suyo; el recibo sí.', si: { tiene: 'peaje' } },
  { t: 'Los gemelos de {gremio} siguen sin saber nada de los doce elfos de Rafaela. Elotes, en cambio, sobran.', si: { tiene: 'gemelos', party: 'rafaela' } },
  { t: 'Un anuncio mágico dice que Xi vale el doble. Xi pide que en {gremio} lo traten como a cualquiera, por favor.', si: { tiene: 'xi' } },
  { t: 'Los {n:herrero} herreros de {gremio} lloran a coro. El acero sale bien templado y un poquito salado.', si: { tiene: 'herrero' } },
  { t: '{gremio} contrató {n:rambo} Rambos. Nadie ha podido entregarles el gafete: lo esquivan.', si: { tiene: 'rambo' } },
  { t: 'El Coyote le fía a {gremio}: nada por adelantado, y mil de oro más toda la información si logran salir del Domo.', si: { tiene: 'coyote' } },
  { t: 'Paco le presume al Coyote de {gremio} que, en su forma, le sacó 11 de daño a Thal. El Coyote jura que él le habría sacado 12.', si: { tiene: 'coyote', party: 'paco' } },
  { t: 'Minos le da información a {gremio} a cambio de una cubeta de leche. Petunia ya se enteró y se esconde.', si: { tiene: 'minos', party: 'petunia' } },
  { t: 'El imp de {gremio} revisa ofertas en un mercado en línea antes de venderte nada. La oferta siempre acaba de terminar.', si: { tiene: 'imp' } },
  { t: 'Bob Carly le pide a {gremio} que no grite su nombre. Vive en una zona gris del copyright, hermano.', si: { tiene: 'bob' } },
  { t: 'Bob Carly le ofrece a {gremio} las cabañas de su caparazón. Las buenas vibras van incluidas, hermano.', si: { tiene: 'bob', oro: 5000 } },
  { t: 'Drantiago llega al after de {gremio} y no reconoce a nadie. Para eso necesita sacar 20.', si: { tiene: 'after' } },
  { t: 'Es viernes y Drantiago ya pregunta dónde es el after. {gremio} tiene {n:after}; él quiere el de enfrente.', si: { tiene: 'after', dia: 5 } },
  { t: 'Lucy Fernández cura a quien se lo pida en {gremio}. Si hay pleito, cura a los dos bandos por igual.', si: { tiene: 'lucy' } },
  { t: 'Para quedar bien con Lucy Fernández, en {gremio} se hacen los malvados: presumen que ellos le cortaron las piernas a Machete. Machete asiente.', si: { tiene: 'lucy', party: 'machete' } },
  { t: 'Plup supervisa {gremio} desde su hamaca y cada tanto pide cilantro. Para qué, nunca lo explica.', si: { tiene: 'plup' } },
  { t: 'Gus lleva la contabilidad de {gremio}. Cuenta perfecto hasta el cincuenta y nueve.', si: { tiene: 'gus' } },
  { t: 'Monmart trae a {gremio} a su esposa, que es giganta de las nubes. Él es de las tormentas. En la casa siempre está nublado.', si: { tiene: 'monmart' } },
  { t: 'McLovin lleva a {gremio} volando hasta la torre. El regreso no venía en el trato.', si: { tiene: 'mclovin' } },
  { t: 'McLovin le debe un favor a {gremio}. Para cobrárselo, primero cierren la ventana.', si: { tiene: 'mclovin' } },
  { t: 'Cornelius pregunta en {gremio} si alguien ha visto su libro. Fender medita muy concentrado.', si: { tiene: 'cornelius' } },
  { t: 'Cornelius le pegó al cofre de {gremio} y, según la mesa, rompió las cámaras del estudio. El cofre sigue cerrado.', si: { tiene: 'cornelius' } },
  { t: 'La armadura matadioses de {gremio} solo aguanta cinco turnos. Para jornada completa, hacen falta más almas.', si: { tiene: 'armadura' } },
  { t: 'Machete se ofrece como mensajero de {gremio}. Avisa que entre los goblins era famoso por dar malas noticias.', si: { party: 'machete' } },
  { t: 'Mohamed saluda de mano a cada cliente de {gremio}, aunque le avisen que es diablo. Con Lucy funcionó.', si: { party: 'mohamed' } },
  { t: '{gremio} ya sacó {botines} botines del cofre. Mohamed revisa su sombrero por si alguno se coló adentro.', si: { party: 'mohamed' } },
  { t: 'Con {oro} de oro en la caja, Mohamed propone un volado a doble o nada. Horton ya se ofreció de testigo.', si: { party: 'mohamed', oro: 2000 } },
  { t: 'Madrugada en {gremio}. Rafaela no duerme, medita, y es la única que ve quién se acerca al cofre.', si: { party: 'rafaela', hora: [1, 5] } },
  { t: 'Adreida pega en {gremio} la foto de su hermana, por si alguien la ha visto. Todos juran que nunca han visto a ese señor.', si: { party: 'adreida' } },
  { t: '{gremio} lleva {tiradas} tiradas del d20 dorado. Adreida pide que no cuenten las suyas.', si: { party: 'adreida', tiradas: 10 } },
  { t: 'Fender presume en {gremio} su papel en la batalla final. Le piden ejemplos; sigue pensando.', si: { party: 'fender' } },
  { t: 'Van {gatos} gatos bailarines atrapados en {gremio}. Fender aclara que son ilusión. Machete no quiere oírlo.', si: { party: 'fender' } },
  { t: 'En {gremio} circula la teoría de que Talesyn es Thal infiltrado. Él lo niega con mucha elegancia, que es justo lo que haría Thal.', si: { party: 'talesyn' } },
  { t: 'Talesyn observa a los empleados de {gremio} como documental de naturaleza. Toma notas.', si: { party: 'talesyn' } },
  { t: 'Petunia no tiene puntos porque no es jugadora. En {gremio} tampoco tiene jefe.', si: { party: 'petunia' } },
  { t: 'Paco ya ubicó todas las papas en un kilómetro a la redonda de {gremio}. Las del vecino también.', si: { party: 'paco' } },
  { t: 'Paco se vuelve couatl para negociar los contratos de {gremio}: en esta mesa los couatl no pueden mentir. Los clientes piden otra forma.', si: { party: 'paco' } },
  { t: 'Con Gero en {gremio}, cada misión trae su mini. Si no hay, sale la araña, que sirve para todo.', si: { party: 'gero' } },
  { t: 'Cien mil de oro en {gremio}. Ya alcanza para comprarle a Aldrick Boss la casa que ofrecía de recompensa.', si: { oro: 100000 } },
  { t: 'Un millón de oro. Talesyn pregunta si eso es mucho. En el cielo no le enseñaron a contar dinero.', si: { oro: 1000000, party: 'talesyn' } },
  { t: 'Mil millones de oro. Ya alcanza para pagarle a Plup el pasaje en dinero y no en trabajo. Plup no acepta.', si: { oro: 1000000000 } },
  { t: 'Desde que apareció el d20 dorado, en {gremio} todo se escribe con z. Nadie confiesa quién empezó.', si: { caoz: 1 } },
  { t: 'Caoz con todo: {gremio} ya cobra en monedaz. Contabilidad renuncia, también con z.', si: { caoz: 3 } },
  { t: 'Otra campaña para {gremio} y la intro ya es cuento de hadas: había una vez un cofre.', si: { fama: 1 } },
  { t: 'Otra campaña y los Antros Juan de {gremio} reabren. Esta vez alguien guardó los peluches.', si: { tiene: 'antro', fama: 1 } },
  { t: 'Cuarta campaña de {gremio}. Del Domo ya nadie se acuerda, salvo Brick, que sigue cobrando el puente.', si: { fama: 3 } },
  { t: 'Ofrenda de {gremio}: unos goggles, un sombrero de mago y un vaso de leche. El roc no está invitado.', si: { mes: 11 } },
  { t: 'Febrero en {gremio}. El bardo le manda flores al balor; llegan en cenizas, pero el detalle cuenta.', si: { mes: 2, tiene: 'balor' } },
  'Según Chismecitos del Mar, {gremio} está en boca de todos. Las sirenas no aclaran si para bien.',
  '{gremio} lleva {clics} golpes al cofre. El cofre todavía no tira iniciativa.',
  'Nombre, la alquimista, opina que {gremio} es un gran nombre. Ella de nombres sabe.'
];

T.gremios = [
  'Los Gerocidas',
  'Hermagos Asociados',
  'Rateros y Románticos',
  'Pobres, Peleles y Poetas',
  'Kiwi con Espadas',
  'Pacto Plus',
  'Un Mago Lo Hizo',
  'Puras Chambitas',
  'Mediano, No Pequeño',
  'Los Popodrilos',
  'Brick y Brock Bienes Raíces',
  'Cerrajeros a Domicilio',
  'Capítulo de Relleno',
  'Dado Celoso',
  'Sin Reservación',
  'Lo Tanqueo y Compañía',
  'Doble o Nada con la Vaca',
  'Muertemancia',
  'Tirada de Llanto',
  'Sección Educativa',
  'Los Gerontocidas'
];

T.misiones.clientes = [
  'Aldrick Boss busca quien traiga a su hermana del Domo. Paga con su casa y su negocio.',
  'Khan quiere que intercepten a todo el que viaje al pueblo. No explica por qué.',
  'Augusto Bale busca quien pelee contra la Mano Larga para no pagar la cuota.',
  'Juan necesita quien atienda la barra del Antro. Regla única: nada de violencia.',
  'Talia quiere sacar algo del fuerte antes de que vuelva Thal. No dice qué.',
  'Horton busca cadetes. Exige capa ondeante y no acepta que le digas que estás ahorrando.',
  'Lucy Fernández busca quien pague 100 puntos por liberarlo. A cambio, da una llave dorada.',
  'Bob Carly necesita quien le cuide las cabañas un ratito, hermano. Paga en hospedaje.',
  'Plup busca tripulación. No paga sueldo: el viaje es la paga.',
  'Brock busca ayudante de carpintería. Brick pone el letrero y cobra la comisión.',
  'Monmart busca quien le ayude a tumbar una muralla. Él pone el rayo.',
  'Gus busca una piedra azul enorme. Paga en túneles, hasta donde quieras.',
  'Cornelius busca alumnos para su clase. No se aceptan preguntas sobre su pelo.',
  'El rey da un mes para evacuar el reino. Busca quien cargue las cajas.',
  'Las sirenas de Chismecitos del Mar buscan exclusivas. Pagan doble por Talesyn y Adreida.',
  'Rambo busca a alguien que le pegue una sola vez, para saber qué se siente.',
  'Nombre, la alquimista, busca a su oso Cupra. Adelanta una bomba a cada quien.',
  'Eman 47x busca rival de piedra, papel o tijera. Acepta vacas como apuesta.',
  'Adolfo y Remus buscan fieles para su dios. Juran que es Rul. Rafaela, que no.',
  'Un franelero se ofrece a cuidar el cofre. Cobra en monedas chicas, por experiencia.',
  'Machete busca quien le consiga un gato de verdad. Paga con los puntos que trae guardados.',
  'Talesyn busca quien le explique otra vez cómo se ordeña una vaca. Trae su cuaderno.',
  'Paco busca papas para Plup. En la tienda del puerto no venden.',
  'Minos busca quien le cuide la bodega. Cualquiera, menos Mohamed.',
  'El herrero del campamento busca aprendiz. Que no se ría de nada, por favor.',
  'Xi busca quien le cargue el barril hasta Valoria. Jura que entre los árboles no hay nada.'
];

T.misiones.fallas = [
  'Se acabó el tiempo. Dijiste que lo tanqueabas y no lo tanqueaste.',
  'Fallaste. Para la regla hacían falta 100 puntos y llegaste con 92.',
  'Fuera de tiempo. Te quedaste a juntar puntos «un ratito más» y se cerró el portal.',
  'Lo dejaste a los dados y los dados dijeron que no. El DM no deshace nada.',
  'No llegaste. El cliente le dio el trabajo a Rambo y Rambo lo esquivó.',
  'Llegaste tarde. Hasta el caracol de Bob Carly llegó antes.',
  'Fallaste. Pediste una tirada para que no contara y el DM nomás sonrió.'
];

T.misiones.exitos = [
  'Cumplida. Te pagan {oro} y Fender ya está componiendo la canción.',
  'Misión cumplida. Brock estaba parada detrás de ti, así que pagaron {oro} sin regatear.',
  'Lo lograste en el último segundo, como el prota. Te pagan {oro}.',
  'Cumplida. Te pagan {oro} y la mesa no lo puede creer: salió como estaba planeado.',
  'Hecho y cobrado: {oro}. El Coyote ya preguntó cuánto le toca.',
  'Listo: {oro}. Minos ya está pensando cómo cobrártelos.',
  'Trabajo terminado. Te pagan {oro} en charola, como en casa de Aldrick.'
];

T.botin = [
  { nombre: 'Goggles de Machete', chiste: 'Aguantaron el aliento de Thal. Lo más resistente que tuvo el grupo.', icono: 'goggles' },
  { nombre: 'Daga azul +1', chiste: 'La calidad se pide por color. Azul es +1; el arcoíris no lo maneja el herrero.', icono: 'daga' },
  { nombre: 'Daga vieja de Mohamed', chiste: 'Mata invocadores. También sirve para saber si hay piso: se avienta y se oye.', icono: 'daga' },
  { nombre: 'Daga en llamas de Paco', chiste: 'Paco la lanza en llamas contra un gólem de huesos. No perfora, pero ilumina.', icono: 'daga' },
  { nombre: 'Sombrero de mago', chiste: 'Era de Mohamed. Nadie se lo pone: le queda grande a cualquiera.', icono: 'sombrero' },
  { nombre: 'Brújula sin agujas', chiste: 'No marca el norte. Abre una sola salida, una sola vez. Vale media fortuna.', icono: 'brujula' },
  { nombre: 'Collar de agua del troll', chiste: 'Suelta o absorbe agua si le hablas en enano. Le queda una carga.', icono: 'colgante' },
  { nombre: 'Guante de Minos', chiste: 'Costaba 50 de oro. Al grupo le salió gratis: venía en el brazo de un troll.', icono: 'guante' },
  { nombre: 'Rubí del conserje', chiste: 'Traía el alma del conserje, que se mudó a Mohamed. Lo vendieron en 550.', icono: 'rubi' },
  { nombre: 'Piedra pintada', chiste: 'Tirada de amor al arte para cambiar gemas por piedritas. Contaron 60; eran 61.', icono: 'rubi' },
  { nombre: 'Life Stealer +1', chiste: 'Cura 10 con cada crítico. En manos de Adreida, cura muy de vez en cuando.', icono: 'espada' },
  { nombre: 'Pergamino de Fireball', chiste: 'Costó 26 puntos de la comunidad. Al troll le costó bastante más.', icono: 'pergamino' },
  { nombre: 'Pergamino de True Polymorph', chiste: 'Cien puntos, una carga. Hizo de un goblin sin piernas un dragón morado.', icono: 'pergamino' },
  { nombre: 'Counterspell sin estrenar', chiste: 'Salió de una caja en la aldea nevada. Nadie sabe si lo llegaron a usar.', icono: 'pergamino' },
  { nombre: 'Pergamino de teletransporte', chiste: 'Lleva a ocho personas. Talesyn contó a la vaca como persona.', icono: 'pergamino' },
  { nombre: 'Pañuelo para Rul', chiste: 'Rul no escupe fuego: lo estornuda. Este pañuelo aguanta uno, si bien te va.', icono: 'hoja' },
  { nombre: 'Vaso de leche', chiste: 'Pedido de la casa en la barra. Desde Eric, nadie se ríe de quien lo pide.', icono: 'leche' },
  { nombre: 'Perfume del churrero', chiste: 'Huele a churro, pero tapa lo demás.', icono: 'perfume' },
  { nombre: 'Elote con todo', chiste: 'Mayonesa, queso, chile y un poquito de caoz.', icono: 'elote' },
  { nombre: 'Cinco churros', chiste: 'Pagados, aunque no lo creas. Mohamed buscó qué robarle al churrero y se rindió.', icono: 'churro' },
  { nombre: 'Boleto de Bob Carly', chiste: 'Primera clase en caparazón, hermano. Todos los asientos tienen vista.', icono: 'hoja' },
  { nombre: 'Vape de goblin', chiste: 'Su dueño esquivó una Fireball por agacharse a recogerlo. Valió la pena.', icono: 'vape' },
  { nombre: 'Llanta cortada', chiste: 'Amaneció así. La mesa decidió que habían llegado al Estado de México.', icono: 'llanta' },
  { nombre: 'Coco de Adreida', chiste: 'Por fuera, piedra. Por dentro, también. Adreida no se rinde.', icono: 'coco' },
  { nombre: 'Papa mágica', chiste: 'Paco reparte papas mágicas a todos y quiere hacer ñoquis. Nadie le pidió ñoquis.', icono: 'papas' },
  { nombre: 'Papa de emergencia', chiste: 'Paco siempre carga una. Para qué emergencia, no lo ha dicho.', icono: 'papas' },
  { nombre: 'Bigote del titán', chiste: 'Le salió solo a la armadura en plena batalla final. No se vende por separado.', icono: 'bigote' },
  { nombre: 'Máscara de Paco', chiste: 'La hizo él, con modulador de voz. Con ella suena más peligroso que él.', icono: 'mascara' },
  { nombre: 'Cetro de Talesyn', chiste: 'Sin él, Talesyn atinó dos de tres rayos. Con él, nadie ha llevado la cuenta.', icono: 'cetro' },
  { nombre: 'Ballesta de mano', chiste: 'Le llegó a Machete volando, a media pelea. Desde entonces pide todo así.', icono: 'ballesta' },
  { nombre: 'Ballesta de repetición', chiste: 'Tres tiros seguidos. Para un goblin sin piernas, artillería pesada.', icono: 'ballesta' },
  { nombre: 'Ganzúa rota', chiste: 'Recuerdo del primer cofre. Mohamed jura que la cerradura estaba mal hecha.', icono: 'ganzua' },
  { nombre: 'Bolsa de puntos', chiste: 'Los puntos del grupo viajaban escondidos en Machete. Caja fuerte con carácter.', icono: 'bolsa' },
  { nombre: 'Tres monedas gigantes', chiste: 'Una sola no cabe en la bolsa. Tres, ni en la carroza.', icono: 'moneda' },
  { nombre: 'Moneda del volado', chiste: 'Cae siempre del lado que no apostaste. Pregúntale a Mohamed.', icono: 'moneda' },
  { nombre: 'Kiwi con espadas', chiste: 'Pájaro que no vuela, con espadas que sí cortan. Rafaela lo saca en las malas.', icono: 'kiwi' },
  { nombre: 'Mini de araña', chiste: 'Hizo de grifo de Talesyn. Le reclamaron que no traía bigote.', icono: 'minis' },
  { nombre: 'Dado de 12 caras', chiste: 'Alguien tiró con él toda la primera sesión sin darse cuenta. Explica cosas.', icono: 'dado' },
  { nombre: 'Dado de Thal', chiste: 'Era el dado del villano. En la batalla final se cambió de bando.', icono: 'dado' },
  { nombre: 'Plano de la armadura', chiste: 'Solo Talesyn lo entiende. Los demás lo voltean por si así mejora.', icono: 'mapa' },
  { nombre: 'Libreta de Bordum', chiste: 'Empieza con corazoncitos y termina contando treinta gigantes.', icono: 'hoja' },
  { nombre: 'Carta cifrada de Eric', chiste: 'La sacan en cada cuarto por si ahora sí sirve. Nunca sirve.', icono: 'hoja' },
  { nombre: 'Cartel de Se busca', chiste: 'Fender, en el mismo muro que Thal. Por fin comparte cartel con un famoso.', icono: 'hoja' },
  { nombre: 'Dibujo de Rafaela', chiste: 'El elote quiere decir «vuelvo». Lo que quiere decir la mordida, nadie sabe.', icono: 'hoja' },
  { nombre: 'Lentes de Cornelius', chiste: 'Sin graduación. Los usa para que se note cuándo se los quita.', icono: 'lentes' }
];

T.gato.frenesi = [
  'Hasta Talesyn se engancha con el gato. El gremio produce como si lo viera su papá.',
  'Machete ve bailar al gato y llora y ríe a la vez. El gremio, conmovido, trabaja.',
  'El gato baila sin música, como lo veía Machete con tapones. El gremio chambea al compás.',
  'Función especial de Fender: el gato baila y nadie en la guarida se acuerda de descansar.'
];

T.gato.botin = [
  'El gato es ilusión. Las {oro} que trae, no.',
  'Machete entró al Domo a cambio de seguir viendo al gato. Tú aceptas {oro}.',
  'El gato deja {oro} a tus pies y se va bailando. Machete se queda mirando la puerta.'
];

T.gato.garras = [
  'Como el goblin de la primera emboscada, el cofre se queda viendo al gato. Pégale.',
  'Ataque furtivo con ventaja: el cofre está distraído con el gato.',
  'Inspiración bárdica gatuna: cada golpe al cofre suena a solo de guitarra.',
  'El gato distrae al cofre como a los vigías de la muralla del Domo. Baja la guardia.'
];

T.gato.lluvia = [
  'Fender saca el botecito con el que cantaba en la calle. Hoy se llena solo.',
  'Llueven monedas. Recógelas antes que Mohamed.',
  'Llueve oro sobre el gremio. Talesyn pregunta si así llueve en todos lados.',
  'Lluvia de monedas. Brick ya puso caseta para cobrar las que caigan de su lado.'
];

// ---- logros ----
T.mejoras.clic1 = ['Blue Dagger', 'Con un 20, Mohamed la clavó donde ningún monstruo quiere y Fender le cayó en los brazos.'];
T.mejoras.clic2 = ['Ganzúa de repuesto', 'Paco atascó la suya en un candado y hubo que abrirlo al rojo vivo y a hachazos. Trae dos.'];
T.mejoras.clic3 = ['Guante que anula hechizos', 'Le borró a Fender la risa de Tasha a medio hechizo. A tus golpes no les borra nada.'];
T.mejoras.mano1 = ['Manos ligeras', 'Mohamed se describió hábil con las manos y nada fuerte. Para este cofre, con lo primero basta.'];
T.mejoras.mano2 = ['El sombrero de Mohamed', 'Mohamed guarda ahí de todo, como quien guarda el dinero en el brasier. Le cabe más de lo que parece.'];
T.mejoras.mano3 = ['Ballesta de Machete', 'Lo primero que Machete aventó en la batalla de la llave fue una piedrita. Lo segundo, ya no.'];
T.mejoras.mano4 = ['Thunder Step', 'Fender sacó a Machete de la garra de Thal y a Paco de las manos de Drantiago. Cada golpe, un trueno.'];
T.mejoras.mano5 = ['Kiwi espiritual', 'Rafaela lo describió muy seria y la mesa pidió fanart al instante. Tú pide oro.'];
T.mejoras.mano6 = ['Espada roba vidas', 'Con Magic Weapon de Talesyn y una canción de Fender, fue la espada más consentida de la party.'];
T.mejoras.mano7 = ['El ojo de Rafaela', 'Algo se le metió al ojo y con eso explicaba cada tirada mala. Rul se lo curó y se acabó el pretexto.'];
T.mejoras.mano8 = ['Goggles heredados', 'Fueron de Machete, luego de Mohamed y luego de todos. Nadie los ha limpiado nunca.'];
T.mejoras.todo1 = ['Leche derramada', 'Talesyn le dijo a Paco que lo pasado era leche derramada. Este vaso, por si acaso, trae tapa.'];
T.mejoras.todo2 = ['Elotes para los elfos', 'En el bosque de los elfos, el DM los narró paseando con elotes y esquites. Canon, y con chile.'];
T.mejoras.todo3 = ['Churros con o sin cajeta', 'Con cajeta o sin ella: la pregunta más fácil que les hicieron dentro del Domo.'];
T.mejoras.todo4 = ['Perfume de tres de plata', 'Lo compraron porque olían mal y terminaron usándolo para intimidar. Tres de plata bien gastadas.'];
T.mejoras.todo5 = ['Chat telepático', 'Al chat metieron hasta a un gigante. Eso sí, si te alejas tantito, te quedas sin señal.'];
T.mejoras.todo6 = ['Banquete de DomesEdge', 'Por el troll recaudador, DomesEdge les dio comida, fiesta y una vaca. La vaca resultó la mejor paga.'];
T.mejoras.todo7 = ['Hoja de personaje', 'Cuando Thal poseyó a tres, el DM les tomó foto a sus hojas para jugarlos él. Cuida la tuya.'];
T.mejoras.todo8 = ['El mapa del DM', 'En el mapa del DM caben dragones, ciudades y un Domo. Lo que nunca cabe es el plan de la party.'];
T.mejoras.todo9 = ['Minis impresas', 'El DM imprimió las del balor y Fender se ahorró la pelea cantando. Estas sí salen a trabajar.'];
T.mejoras.todo10 = ['Suerte de mediano', 'Con Lucky, Paco repitió un 2 y convenció a un gusano gigante. Así cualquier dado rinde.'];
T.mejoras.todo11 = ['El cetro de papi', 'Llegó por paquetería y, si lo avientas, no regresa solo. El poder de papi no incluye devoluciones.'];
T.mejoras.aus1 = ['Descanso corto', 'Te tomas un descanso corto. El gremio, uno más corto: sigue trabajando a tres cuartos del ritmo.'];
T.mejoras.aus2 = ['Cabaña en Bob Carly', 'Bob Carly te cuida el gremio dos días. Petunia volvió con montura nueva; tu oro vuelve completo.'];
T.mejoras.gato1 = ['Stickers de gatos', 'Cuando lo agregaron al chat, Machete solo mandó stickers de gatos. El gato se dio por invitado.'];
T.mejoras.gato2 = ['Gato de mago', 'Fender lo vistió de mago para distraer guardias. Ya van dos magos falsos en la party.'];
T.mejoras.dura = ['Inspiración bárdica', 'La canción de Fender llegó hasta la mente encerrada de Talesyn. Al gato le alarga el baile.'];
T.mejoras.mision = ['Tablón de chambas', 'A Paco, para entrar al grupo, le tocó limpiar baños. Aquí cada chamba paga doble, baños incluidos.'];
T.mejoras.fama1 = ['Cartel con tu cara', 'Te buscan, pero para contratarte. El único cartel de se busca de esta historia con buenas noticias.'];
T.mejoras.fama2 = ['Estatua en el pueblo de Talia', 'Ahí recuerdan en piedra a quien salvó Athelgard. Cada logro es un cincelazo en la tuya.'];
T.mejoras.fama3 = ['Medalla de Sir Horton', 'Horton presumía sus 46 puntos como condecoración. Tus logros, al menos, sí cuentan.'];
T.mejoras.caoz1 = ['Un poquito de caoz', 'Empezó quitando a dos de un puente y acabó contra un dragón que se creía dios. Poquito a poquito.'];
T.mejoras.caoz2 = ['Otro poquito de caoz', 'Las monedas ya son monedaz. El oro vale lo mismo; la ortografía, ya no tanto.'];
T.mejoras.caoz3 = ['Caoz con todo', 'Todo con zeta y todo a los dados. Así se llama el show y así cerró la campaña.'];

T.logros.o1 = ['Mago pitero', 'Prometiste magia y salió una moneda. Brick ya tiene apodo para ti.'];
T.logros.o2 = ['Ya no tendría que robar', 'Mil de oro. Con esto, Mohamed ya no tendría que robar. Robaría igual.'];
T.logros.o3 = ['Ni para huir', 'Talia les pagó para que huyeran. Con cien mil, tú ya no huyes: te mudas.'];
T.logros.o4 = ['Sin apostar la casa', 'Eman 47x apostó casa e hijo en un partido. Tú juntaste diez millones sin apostar nada.'];
T.logros.o5 = ['El Pacto no acepta efectivo', 'Mil millones de oro y el deseo del Domo sigue costando 500 puntos. El Pacto no da cambio.'];
T.logros.o6 = ['Dos semanas en arca', 'Según Ygritte, el planeta se cruza en arca en dos semanas. Contar tu oro tarda más.'];
T.logros.o7 = ['Descubierto por Fender', 'Diez billones de oro. Fender ya anda diciendo que él te descubrió.'];
T.logros.o8 = ['Riqueza, tachada', 'El deseo podía revivir muertos, dar riqueza o poder. La riqueza ya la tachaste.'];
T.logros.o9 = ['Invitado al té', 'Cien mil billones. Bartolomeo por fin te invita al té. Lo pagas tú.'];
T.logros.o10 = ['Cuentas del Mago', 'El Mago del Domo nunca juntó tanto. Claro, él juntaba almas.'];
T.logros.o11 = ['Oro hasta Celestia', 'Apílalo y llegas a Celestia sin pedirle permiso al papá de Talesyn.'];
T.logros.c1 = ['Fuerte, sin cardio', 'Cien golpes y ya te falta el aire. Adreida se describió igual en la primera fogata.'];
T.logros.c2 = ['A cetrazos', 'Talesyn selló el estudio de Cornelius a golpes de cetro. Mil golpes, misma elegancia.'];
T.logros.c3 = ['La ingeniera', 'Cinco mil golpes y ya te titulaste. El título vale lo que un tutorial, según la mesa.'];
T.logros.c4 = ['Action Surge', 'Con Action Surge, Adreida metió cuatro golpes en un turno. Tú llevas veinte mil sin turno.'];
T.logros.c5 = ['El bigote', 'A Talesyn le salió bigote, y con él, la mala racha. A tu puño solo le salió callo.'];
T.logros.b1 = ['A la tercera', 'La caja fuerte del Mago se abrió a la tercera. En los dos intentos fallidos ayudó Machete.'];
T.logros.b2 = ['Bajo la túnica', 'En el funeral de Mohamed nadie quiso mirar bajo la túnica. Ahí estaban collar y guante.'];
T.logros.b3 = ['Un hueso de cada piso', 'Paco junta un hueso de cada animal que encuentra. Nadie sabe para qué, como tu colección.'];
T.logros.s1 = ['Prestaciones de ley', 'Lucy presumía seguro médico, dental y jubilación. Tus cien empleados ya preguntaron.'];
T.logros.s2 = ['Más que los paladines', 'Según Eric, a Talia le quedaban unos 300 paladines. Tú ya tienes más, y ninguno perjuro.'];
T.logros.s3 = ['Ni un rebelde', 'En la mina de Monmart había gigantes rebeldes. Tus mil empleados no se rebelan. Aún.'];
T.logros.e1 = ['Dinámica de integración', 'Fortalezas, defectos y motivos junto a la fogata. La party arrancó como taller de oficina.'];
T.logros.e7 = ['De vuelta del prado celestial', 'Talesyn la dejó en el lugar más seguro que encontró. Tu gremio no es ese lugar.'];
T.logros.e8 = ['La Penúltima y Nos Vamos', 'Llegó Paco, el penúltimo. Como en T1E15, todavía no nos vamos.'];
T.logros.e2 = ['La última y nos vamos', 'Entró el DM y la mesa está completa. Esta sí es la última… de esta campaña.'];
T.logros.e3 = ['Tres dados de furtivo', 'La mesa supo que iban en nivel cinco porque el furtivo de Mohamed ya tiraba tres dados.'];
T.logros.e5 = ['Ganarse el regreso', 'A Talesyn le tomó toda la campaña ganarse su lugar arriba. A ti, diez niveles.'];
T.logros.e4 = ['Más que Fender', 'Cincuenta pláticas. Ya sabes más del pasado de la party que Fender del suyo.'];
T.logros.g1 = ['El gato bailarín', 'Una ilusión que baila y no cobra. El empleado más barato del gremio.'];
T.logros.g2 = ['Pantalla para dormir', 'Machete, sicario de 40 años, no se dormía sin ver al gato. El DM le decía «el niño».'];
T.logros.g3 = ['Cien gatos', 'Los 16 halcones de Paco lo ven primero, pero el que lo atrapa eres tú.'];
T.logros.i1 = ['Letra chiquita', 'Le pidieron a Lucy que curara a todos. Avisó que todos es todos, rival incluido.'];
T.logros.i2 = ['Brenda de planta', 'Fender se volvió Brenda por un plan y le gustó: a solas, se peinaba frente al espejo.'];
T.logros.n1 = ['Cliente satisfecho', 'La party fue a rescatar a Talia, que no quería. Tu cliente, al menos, sí quería.'];
T.logros.n2 = ['La misión de la llave', 'Eric pidió una llave. Volvieron con la llave, un diablo libre y el hijo de Thal a cuestas.'];
T.logros.n3 = ['Creyó que podía', 'Y no pudo. Así despidieron a Mohamed, y hoy aplica para tu misión.'];
T.logros.l1 = ['Chismecitos del Mar', 'Veinte chismes leídos. En el mar, las sirenas te los cantarían con sonidero.'];
T.logros.l2 = ['Invitado de Apolo Fortuna', 'Ochenta chismes. Te quiere de concursante, que en su programa es casi lo mismo que cena.'];
T.logros.d1 = ['Que decidan los dados', 'Ya tiraste. De aquí en adelante, si algo sale mal, el DM se lava las manos.'];
T.logros.d2 = ['De cabeza en cabeza', 'Con un 20, Fender escapó del bar brincando sobre cabezas de goblin. Tu oro brinca igual.'];
T.logros.d3 = ['Sale cucaracha', 'Paco sacó 1 para transformarse y le salió cucaracha argentina. A ti el 1 te sale más caro.'];
T.logros.d4 = ['Un mago lo hizo', 'Diez exacto, ni alto ni bajo. Solo hay una explicación, y está en el título.'];
T.logros.d5 = ['Los unos de Adreida', 'La mesa pidió likes para que Adreida sacara más de 11. Tres unos después, siguen pidiendo.'];
T.logros.d6 = ['Quédate el dado', 'Tres veintes. Este dado ya no se devuelve, como el que le prestaron a Adreida al final.'];
T.logros.d7 = ['El prota', 'La suelta desde el arca y luego la atrapa con un 20. Talesyn salvó el día… de sí mismo.'];
T.logros.d8 = ['Caras conocidas', 'Cincuenta tiradas. El dado ya se sabe tu cara; tú aún no te sabes las suyas, y son veinte.'];
T.logros.d9 = ['La tabla completa', 'La tabla de formas de Paco tiene huecos que nadie ha visto. Tus veinte números, no.'];
T.logros.d10 = ['Tirada de llanto', 'Le pidieron a Machete un dado de llanto por Eric y sacó 3. Lágrimas, pocas.'];
T.logros.d11 = ['Silvery Barbs', 'Talesyn hizo repetir un mordisco crítico para salvar a Rafaela. Tu mala tirada, igual.'];
T.logros.d12 = ['Lo tanqueo', 'Dijiste que lo aguantabas. En esta mesa, esa frase siempre llega antes del golpe.'];
T.logros.k1 = ['Con zeta y con todo', 'Ya compraste todo el caoz. El DM no tiene más que venderte; sorprenderte, siempre.'];
T.logros.r1 = ['Dos meses después', 'Así abrió la temporada 2, sacando a Fender de una taberna. Esta abre con tu fama intacta.'];
T.logros.r2 = ['Experimento 36', 'El Mago del Domo llegó a su gran idea en el experimento 36. Vas en tu quinta campaña.'];
T.logros.h1 = ['Las tres de la mañana', 'Fender le cantó a quien ve el show a las 3 de la mañana. No fue su mejor canción, admitió.'];
T.logros.h2 = ['Domingo de episodio', 'En domingo sale capítulo nuevo. El cofre no se pone celoso: dale mientras empieza.'];
T.logros.h3 = ['Ocho horas, como Eric', 'Eric dormía ocho horas y se cargaba con el sol. Tu gremio se carga de oro aunque no estés.'];
T.logros.x1 = ['Nombre', 'La alquimista invitada tampoco traía nombre, y así se quedó. Te queda bien.'];
T.logros.x2 = ['Los Gerocidas', 'Alguien pidió que fuera canon y el DM lo puso en el epílogo. Ahora va en tu letrero.'];
T.logros.x3 = ['91 más 15', 'Dan 106, pero la mesa anunció 107. Aquí tampoco preguntamos.'];
T.logros.x4 = ['Mediano, no pequeño', 'Lo tocaste diez veces y te corrigió once: una fue preventiva.'];
T.logros.x5 = ['Vas a caer, Gero', 'Lo picaste veinte veces. El DM te pide una tirada de salvación.'];
T.logros.x6 = ['Duende', 'Lo escribiste. En algún puente, Brick te acaba de subir el peaje.'];
T.logros.x7 = ['Que decidan los dados… otro día', 'Aquí el dado decide hasta quién muere. Lo dejaste ir sin tocarlo: precavido, no cobarde.'];
T.logros.t1 = ['Nómina completa', 'Ni Juan tenía tanta gente en su antro, y eso que era el alcalde de facto.'];

T.historias['intro'] = 'Athelgard, unos meses después de la caída de Thal. Del Domo solo queda el chisme y sobra gente sin chamba. Tu gremio tiene nombre, un tablón vacío y un cofre que nadie ha podido abrir. Ningún episodio cuenta esto: es cosa de fans. ¿Qué hacen?';
T.historias['primer-clic'] = 'Le pegas al cofre y suena a dinero. Bajo el puente de Brick hubo uno igual de terco: la ganzúa de Mohamed se rompió en la cerradura y al final todos le pegaron a la vez. Soltó 60 monedas de plata. Tú estás solo, pero tienes tiempo. Dale otra vez.';
T.historias['primer-botin'] = 'Del cofre cae algo que no es moneda. Huele a mochila y seguro fue de alguien de la party. En esta campaña nada se tira: se hereda, se presta o se roba. Este todavía no decide qué le toca. Guárdalo, que luego sirve.';
T.historias['primera-contratacion'] = 'Firmas a tu primer empleado. Brick empezó cobrando peaje en un puente y terminó diciéndose más empresario que luchador. Tu gremio va por el mismo camino, pero con puente propio. Págale puntual: en este mundo, los contratos se cobran con alma.';
T.historias['oro-mil'] = 'Mil monedas de oro sobre la mesa. Es lo que la party le quedó a deber al Coyote por meterlos al Domo, más la información de adentro. Esa cuenta quedó pendiente. Si un día viene a cobrar, ya tienes con qué. Si no, el oro es tuyo.';
T.historias['primer-gato'] = 'Algo baila en la orilla de la pantalla. Es un gato, o la ilusión de uno: Fender lo inventó para distraer a un goblin, y el goblin terminó en la party. Si lo tocas, pasa algo bueno. Si no, se va bailando y no le guarda rencor a nadie.';
T.historias['primera-mision'] = 'Alguien pega un papel en el tablón, con plazo y todo. En el palacio de Thal, un reloj de arena les dio cinco minutos de verdad, con cronómetro en la mesa. La solución era entregar las armas. Aquí basta con leer rápido, que la arena ya cae.';
T.historias['antes-paco'] = 'En el muelle te espera alguien con máscara y voz de robot. Saca un cartel de se busca, te lo pone enfrente y jura que eres tú. Le dices que se equivoca. Compara tu cara con el cartel un buen rato. No se va.';
T.historias['antes-gero'] = 'Se oye rodar un d20 detrás de la mesa. Alguien propone una locura y, en vez de un no, le piden tirada. Sale mal, todos ríen y la consecuencia se queda: nadie la deshace. Falta uno en la party.';
T.historias['caoz1'] = 'Algo cambia en la mesa. A la palabra caos le sale una zeta y, entre los gatos, rueda un d20 dorado que nadie trajo. Regla nueva: cuando aparezca, se tira. Del 11 para arriba, alguien de la party te echa la mano. Del 9 para abajo, alguien te cobra. ¿Están seguros?';
T.historias['primera-tirada'] = 'Tomas el d20 dorado. Pesa más de lo que parece y nadie sabe qué va a salir, ni siquiera el DM. Esa es la gracia. Todos miran. Nadie respira. Suéltalo.';
T.historias['primer-20'] = 'Veinte natural. La mesa grita antes de que el DM diga nada. En esta casa el crítico no se discute: se cobra doble y se celebra como gol.';
T.historias['primer-1'] = 'Uno natural. Así resbaló Mohamed del caracol, directo a las garras de un troll. En el gremio nadie se cae, pero el oro sí, y bastante. La mesa guarda silencio un segundo; luego alguien hace el primer chiste. Que seas tú.';
T.historias['caoz3'] = 'Ya no hay vuelta. El d20 dorado rueda cuando quiere, las palabras se tuercen solas y la party completa está en la mesa, hasta el que no juega. El caoz ya no se arregla: se juega con todo.';
T.historias['todas'] = 'La guarida tiene todos sus pisos: una cucaracha soñadora que pasa chismes, un diablo de corbata, un caracol con cabañas, un dragón que te debe una y una armadura con casco de obra. Nadie se conoce y todos cobran. Hay junta, y tú presides.';
T.historias['regreso'] = 'Vuelves después de mucho. En el Pacto, siete días sin mover tus puntos te mataban; aquí no aplica, porque el gremio siguió trabajando sin ti. Pasa el «Anteriormente», el DM retoma donde se quedó y te pone el oro enfrente. Nadie pasa lista.';
T.historias['campana'] = 'Había una vez un mago, una princesa y un dragón. Ese cuento ya se contó. Este empieza con un gremio que tuvo tanto oro que lo dejó todo, menos la fama. El cofre, como siempre, está cerrado.';
T.historias['epilogo'] = 'Unos meses después solo quedan leyendas: que unos volvieron a sus asuntos, que otros buscaron aventuras, que otros siguen juntos. En el pueblo de Talia, la estatua de Eric y Machete ya tiene compañía. Tu gremio dejó una moneda al pie de cada una. Búscalas en el memorial del mapa.';

window.CLIC_T = T;
})();
