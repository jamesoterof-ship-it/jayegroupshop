/* ============================================================
   MÉXICO · 17-12-2026 · CEPILLO ALACIADOR (peine alaciador eléctrico)
   Dropi México 22603 "CEPILLO ALACIADOR PEINE ALACIADOR" (RADANTA), costo $89, stock 1.831 (panel Dropi 17-12), público.
   Ficha del proveedor: peine alaciador eléctrico con cable, dientes térmicos 3D, 5 niveles de calor (130 a 200 °C), voltaje
   universal, 45 W, 31 cm, 378 g, carcasa anti-quemaduras. COLOR: negro (borde rosa) o blanco (borde gris), SE ENVÍA AL AZAR.
   Dropdata MX 30 días: vende los 30 días y sube (544 → 1.861 de la primera a la segunda quincena).
   Competencia Meta MX contra entrega, mismo modelo (17-12): FeizyShop 1 × $699 (el más barato) · Tambien Ella $749 ·
   Navil $759 · Emmanuel1 $779 · Elisheva $899. (Lisora 2 × $750 es OTRO cepillo, inalámbrico.)
   Escalera APROBADA por James el 17-12 ("Sí, apruebo"): 1 × $649 · 2 × $749 · 3 × $899. Tachado = +40 %.
   Pago anticipado −10 % ($584 / $674 / $809): aprobado por James el 18-12 ("Sí, apruebo").
   ============================================================ */
window.PRODUCTOS = [{
  id: 'cepillo', unidad: 'cepillo', promo: 2, promoRef: true,
  dropiId: 22603,
  nombre: 'Cepillo Alaciador',
  sub: 'Peine alaciador eléctrico con 5 niveles de calor',
  categoria: 'Belleza y cuidado personal',
  etiqueta: 'Nuevo en México',
  etiquetaOro: true,
  foto: 'img/cep-g1.webp?v=1',
  fotos: ['img/cep-g1.webp?v=1', 'img/cep-g2.webp?v=1', 'img/cep-g3.webp?v=1'],
  acento: '#8B5CF6',   /* Accent/CTA del plano "Cepillo Alaciador MX" (rosa y lila), aprobado por James el 17-12 */
  desc: 'Peine alaciador eléctrico: cepillas y alacias al mismo tiempo, mechón por mechón, con 5 niveles de calor para cada tipo de cabello.',
  puntos: [
    'Cepilla y alacia al mismo tiempo',
    '5 niveles de calor, de 130 a 200 °C',
    'Carcasa anti-quemaduras y voltaje universal',
    'Pagas al recibir, con envío gratis a todo México',
  ],
  preguntas: [
    { q: '¿Cómo pago?', a: 'Contra entrega: pagas en efectivo al repartidor cuando recibes el paquete. Si prefieres, pagas ahora con tarjeta con 10 % de descuento y entrega prioritaria.' },
  ],
  packs: [
    { cant: 1, precio: 649, antes: 909, texto: '1 cepillo' },
    { cant: 2, precio: 749, antes: 1049, texto: '2 cepillos' },
    { cant: 3, precio: 899, antes: 1259, texto: '3 cepillos' },
  ],
  popular: 1,
  anticipado: {
    pct: 10,
    envio: 'Entrega prioritaria: tu pedido sale primero',
    titulo: 'Paga ahora con tarjeta',
    sub: 'Con entrega prioritaria, sin costo. Se paga con tarjeta de débito o crédito o con PayPal.',
    precios: [584, 674, 809],
  },
}];
/* Candado: solo la escalera aprobada por James el 17-12 (y su −10 % anticipado, pendiente de su visto bueno) */
window.PRECIOS_APROBADOS = [649, 749, 899, 584, 674, 809];

/* Textos de la página. Ángulo A de la ficha: "lacio sin plancha". */
window.PAGINA = {
  /* 18-12 James: «dejarle una imagen de héroe bien bacana del producto», el video «más abajo como una sección normal»
     y «esa palabra lacio no me cuadra, pon otra cosa». */
  heroe: {
    img: 'img/cep-heroe.webp?v=1',    alt: 'Cepillo alaciador negro con un mechón de cabello liso y brillante pasando entre sus dientes',
    rotulo: 'Nuevo en México · Belleza',
    l1: 'Adiós al frizz', l2: 'sin plancha.',
    frase: 'Cepillas y alacias al mismo tiempo. Sin pinzas, sin jalones y sin quemarte los dedos.',
  },
  video: {
    src: 'img/cep-video.mp4?v=1', poster: 'img/cep-video-poster.webp?v=1',
    alt: 'Una mujer se pasa el cepillo alaciador por el cabello y queda liso y con brillo',
    rotulo: 'Míralo en acción', titulo: 'Una pasada y el mechón queda liso',
    texto: 'Lo pasas como un cepillo normal, de la raíz a las puntas. Los dientes calientes desenredan y alacian al mismo tiempo, y el cabello queda suelto, con movimiento.',
  },
  recorrido: {
    rotulo: 'Para todo tipo de cabello', titulo: 'De la mañana con frizz al cabello que brilla',
    escenas: [
      ['img/cep-r1.webp?v=1', 'El frizz de todas las mañanas', 'La humedad, la almohada y la prisa: el cabello amanece esponjado.', 'Mujer frente al espejo del baño con el cabello esponjado y el cepillo alaciador en la mano'],
      ['img/cep-r2.webp?v=1', 'Ondulado', 'Una pasada por mechón y el cabello queda lacio y suelto.', 'Mujer pasando el cepillo alaciador negro por un mechón de cabello ondulado'],
      ['img/cep-r3.webp?v=1', 'Rizado y grueso', 'Los niveles más altos de calor son para el cabello rebelde.', 'Mujer de cabello rizado alaciando un mechón con el cepillo blanco'],
      ['img/cep-r4.webp?v=1', 'Corto y con canas', 'Los niveles bajos cuidan el cabello fino o maltratado.', 'Señora de cabello a los hombros arreglándose con el cepillo alaciador'],
      ['img/cep-r5.webp?v=1', 'Lista para salir', 'Cabello lacio, con brillo y con movimiento natural.', 'Mujer con el cabello lacio y brillante dejando el cepillo en el tocador'],
    ],
  },
  uso: {
    rotulo: 'Cómo se usa', titulo: 'De esponjado a lacio, en cuatro momentos',
    hitos: [
      ['Conéctalo', 'Lo enchufas y lo prendes con el botón del mango. Funciona con la corriente de tu casa.'],
      ['Elige el calor', 'Cinco luces te marcan el nivel: bajo para cabello fino, alto para cabello grueso o rizado.'],
      ['Cepilla mechón por mechón', 'Desde la raíz hasta las puntas, despacio, como si te peinaras. Los dientes desenredan y alacian.'],
      ['Listo', 'Cabello lacio, suelto y con brillo, sin el acabado tieso de la plancha.'],
    ],
  },
  beneficios: {
    rotulo: 'Por qué lo vas a querer', titulo: 'Todo lo que la plancha no te da',
    lista: [
      ['Peinas y alacias a la vez', 'No tienes que pasar el peine y luego la plancha: es un solo paso.'],
      ['Sin quemarte los dedos', 'La carcasa es anti-quemaduras y no tienes que pellizcar el cabello entre dos placas.'],
      ['Menos calor directo', 'El calor se reparte en los dientes del cepillo y no aplasta el mechón.'],
      ['Para cada tipo de cabello', '5 niveles, de 130 a 200 °C: fino, maltratado, ondulado, rizado o grueso.'],
      ['Voltaje universal', 'Te lo llevas de viaje a donde vayas.'],
    ],
  },
  cierre: { titulo: 'Tu cabello lacio desde mañana', frase: 'Pagas cuando lo recibes, con envío gratis a todo México.' },
  quees: {
    img: 'img/cep-g1.webp?v=1', alt: 'Cepillo alaciador negro con borde rosa y cepillo alaciador blanco',
    texto: 'Es un <b>peine alaciador eléctrico</b>: un cepillo con dientes térmicos que se calientan. Al peinarte, los dientes <b>desenredan y alacian al mismo tiempo</b>, mechón por mechón. Tiene <b>5 niveles de calor</b> (de 130 a 200 °C), carcasa anti-quemaduras, voltaje universal y cable. Mide 31 cm y pesa 378 g.',
    color: 'Color: negro con borde rosa o blanco con borde gris. El color se envía al azar, según lo que haya en bodega.',
  },
  incluye: {
    img: 'img/cep-g3.webp?v=1', alt: 'Mango del cepillo alaciador con botón de encendido, botones de calor y cinco luces',
    lista: [['1 cepillo alaciador por pieza', 'con su cable'], ['5 niveles de calor', 'de 130 a 200 °C, con luces en el mango'], ['Voltaje universal', '45 W'], ['31 cm', '378 g, cabe en tu bolsa de viaje']],
  },
  promoImg: 'img/cep-g2.webp?v=1',
  promoTitulo: '2 cepillos · el paquete más pedido',
  promoNota: 'Uno para ti y otro para regalar: tu mamá, tu hermana o tu hija.',
  compara: { titulo: 'Cepillo alaciador o plancha', nos: 'Cepillo', otro: 'Plancha',
    filas: ['Peina y alacia en el mismo paso', 'No pellizca el cabello entre dos placas', 'Deja movimiento natural, no tieso', 'Difícil quemarte los dedos'] },
  cambio: { titulo: 'El antes y el después', texto: 'La misma persona, antes y después de pasar el cepillo.',
    img: 'img/cep-ad.webp?v=1', alt: 'Antes: cabello esponjado. Después: el mismo cabello lacio y con brillo' },
  preguntas: [
    ['¿Qué es?', 'Un peine alaciador eléctrico: un cepillo con dientes que se calientan y alacian el cabello mientras te peinas.'],
    ['¿Sirve para cabello rizado o grueso?', 'Sí. Para cabello rizado o grueso usa los niveles más altos de calor y mechones delgados. Para cabello fino o maltratado, los niveles bajos.'],
    ['¿Me puedo quemar?', 'La carcasa es anti-quemaduras y no tienes que tomar el cabello con los dedos cerca de una placa. Como todo aparato de calor, no lo pongas directo sobre la piel.'],
    ['¿De qué color llega?', 'Negro con borde rosa o blanco con borde gris. El color se envía al azar, según lo que haya en bodega.'],
    ['¿Necesita pilas?', 'No: funciona con cable, conectado a la corriente. Tiene voltaje universal.'],
    ['¿Cómo pago?', 'Contra entrega: pagas en efectivo al repartidor cuando recibes el paquete. Si prefieres, pagas ahora con tarjeta con 10 % de descuento y entrega prioritaria.'],
    ['¿A dónde envían y cuánto tarda?', 'A todo México, sin costo de envío. Entre 2 y 5 días hábiles según tu ciudad.'],
    ['¿Tiene garantía?', 'Sí, 30 días: te garantizamos que funciona como lo describe esta página; si no, te lo cambiamos sin costo. Si llega dañado por el envío o no es lo que pediste, avísanos en las primeras 48 horas, con una foto, y te lo reponemos.'],
  ],
};
