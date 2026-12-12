/* ============================================================
   MÉXICO · 05-11-2026 · DRENAJE LINFÁTICO NATURE'S SUNSHINE · frasco gotero de 59 ml
   Dropi México 68350 "drenaje linfatico lymphatic drainage" (IMPORSHOP, bodega Naucalpan), costo $220, stock 4.670 (05-11), público.
   Dropdata MX 14 días: 3.726 ventas (2.571 la última semana contra 1.155 la anterior), 13 de 14 días con venta.
   Más barato en la Biblioteca de Meta MX (05-11): Naelia 2 frascos $399 (otra marca, gotero Windboss); siguiente Lymelia 1 × $499,99.
   Escalera APROBADA por James el 05-11 ("Sí, esos dos"): 1 frasco $489 · 2 frascos $739 · 3 frascos $979.
   Pago anticipado APROBADO el 05-11 ("Sí, apruebo"): −10 % → $440 / $665 / $881, entrega prioritaria. Tachado = +40 %.
   🔴 LENGUAJE: es un suplemento. Nada de "desinflama", "adiós hinchazón", "elimina líquidos", "adelgaza", "desintoxica" ni dosis.
   Se dice qué es, qué trae (lo que declara el fabricante: cleavers, trébol rojo, stillingia y fresno espinoso en glicerina vegetal,
   página oficial de Nature's Sunshine) y cómo se compra. Molde de textos: Lymphoria de Chile (mismo tipo de fórmula).
   ============================================================ */
window.PRODUCTOS = [{
  id: 'drenaje', unidad: 'frasco', promo: 2, promoRef: true,
  dropiId: 68350,
  nombre: 'Drenaje Linfático Nature\'s Sunshine',
  sub: 'Extracto herbal líquido en frasco de 59 ml',
  categoria: 'Bienestar',
  etiqueta: 'Nuevo en México',
  etiquetaOro: true,
  foto: 'img/dr-packs.webp?v=1',
  fotos: ['img/dr-packs.webp?v=1', 'img/dr-tarjeta-gotas.webp?v=1', 'img/dr-tarjeta-mano.webp?v=1'],
  acento: '#D97706',   /* Accent/CTA del plano #100 (drenaje-mexico), aprobado por James */
  escasez: { hoy: 266, mejorDia: 854, quedan: 4670,
    nota: 'Se despacha desde la bodega en Ciudad de México por orden de pedido. Pagas cuando lo tienes en la mano.' },
  desc: 'Un drenaje linfático líquido, pensado para apoyar el funcionamiento del sistema linfático, como lo describe su fabricante. Se toma ¼ de cucharadita en un vaso de agua, sin cápsulas ni polvos.',
  puntos: [
    'Apoya el funcionamiento del sistema linfático, como lo declara su fabricante',
    'Cuatro hierbas: cleavers, trébol rojo, raíz roja y fresno espinoso',
    'Se toma líquido en tu vaso de agua',
    'Pagas al recibir, con envío gratis a todo México',
  ],
  preguntas: [
    { q: '¿Cómo pago?', a: 'Contra entrega: pagas en efectivo al repartidor cuando recibes el paquete. Si prefieres, pagas ahora con tarjeta con 10 % de descuento y entrega prioritaria.' },
  ],
  packs: [
    { cant: 1, precio: 489, antes: 685, texto: '1 frasco' },
    { cant: 2, precio: 739, antes: 1035, texto: '2 frascos' },
    { cant: 3, precio: 979, antes: 1371, texto: '3 frascos' },
  ],
  popular: 1,
  anticipado: {
    pct: 10,
    envio: 'Entrega prioritaria: tu pedido sale primero',
    titulo: 'Paga ahora con tarjeta',
    sub: 'Con entrega prioritaria, sin costo. Se paga con tarjeta de débito o crédito o con PayPal.',
    precios: [440, 665, 881],
  },
}];
/* Candado: solo la escalera aprobada por James el 05-11 */
window.PRECIOS_APROBADOS = [489, 739, 979, 440, 665, 881];

/* Textos de la página (el ORDEN de las secciones es el de Lymphoria; la forma y el estilo, del plano #100) */
window.PAGINA = {
  efecto: 'gotas',
  heroe: {
    img: 'img/dr-heroe.webp?v=1', alt: 'Frasco de Drenaje Linfático Nature\'s Sunshine con hojas y trébol',
    rotulo: 'Nuevo en México · 59 ml',
    titulo: 'Líquido, directo a tu <b>agua</b>.',
    frase: 'Drenaje linfático líquido, con cuatro hierbas. Sin cápsulas ni polvos.',
    datos: [['59 ml', 'frasco líquido'], ['4', 'hierbas en la mezcla'], ['$0', 'envío a todo México']],
  },
  notaEstrellas: 'Opiniones de compradores',
  pasos: {
    rotulo: 'Tres pasos y listo', titulo: 'Así de simple',
    lista: [
      ['img/dr-tarjeta-gotas.webp?v=1', '<b>Agrega</b> ¼ de cucharadita a tu vaso de agua', 'Líquido cayendo en un vaso de agua'],
      ['img/dr-tarjeta-mano.webp?v=1', '<b>Llévalo</b> contigo: cabe en tu bolsa', 'Frasco de 59 ml en la mano junto a una bolsa'],
      ['img/dr-tarjeta-hierbas.webp?v=1', '<b>Súmalo</b> a tu rutina de todos los días', 'Frasco junto a sus cuatro hierbas'],
    ],
  },
  quees: {
    img: 'img/dr-tarjeta-hierbas.webp?v=1', alt: 'Frasco de Drenaje Linfático con cleavers, trébol rojo, raíz roja y fresno espinoso',
    titulo: 'Un drenaje linfático líquido',
    texto: 'Es un extracto herbal líquido de Nature\'s Sunshine, pensado para apoyar el funcionamiento del sistema linfático, como lo describe su fabricante. Se toma en un vaso de agua: nada de tragar cápsulas ni preparar polvos.',
    puntos: ['Cuatro hierbas en una sola mezcla', 'Líquido: se mezcla en tu agua', 'Frasco de 59 ml que cabe en cualquier bolsa', 'Pagas al recibir, con envío gratis a todo México'],
    fichas: [
      ['img/dr-tarjeta-hierbas.webp?v=1', 'Para qué sirve', 'Para sumar a tu rutina un apoyo herbal al sistema linfático, como lo declara el fabricante.'],
      ['img/dr-tarjeta-gotas.webp?v=1', 'Cómo se toma', '1 ml (¼ de cucharadita) en un vaso de agua, dos veces al día, como indica el fabricante.'],
      ['img/dr-packs.webp?v=1', 'Qué recibes', 'Tu frasco de 59 ml sellado, en la puerta de tu casa y con envío gratis.'],
    ],
  },
  promoImg: 'img/dr-promo-2.webp?v=1',
  promoTitulo: 'Paquete de 2 frascos · el más pedido',
  video: 'img/dr-video.mp4', videoPoster: 'img/dr-video-poster.webp', videoAlt: "Frasco de Drenaje Linfático Nature's Sunshine en la mano",   /* 05-11: frasco con tapa, como en las fotos del proveedor (MercadoLibre CO), 14 s, sin audio ni textos */
  formula: {
    rotulo: 'Qué trae dentro', titulo: 'Cuatro hierbas en una misma mezcla.',
    sub: 'Lo que declara el fabricante: extractos de cuatro hierbas en una base líquida de glicerina vegetal.',
    lista: [
      ['hoja', 'Cleavers · Galium aparine', 'Se usa la parte aérea. Es la hierba que encabeza este tipo de fórmulas.'],
      ['hoja', 'Trébol rojo · Trifolium pratense', 'Se usa la flor, clásica de las mezclas herbales.'],
      ['hoja', 'Raíz roja · Red root', 'Se usa la raíz, de uso tradicional en la herbolaria.'],   /* 05-11 James: como dice el proveedor (fotos Dropi 68350: tapa de rosca y raíz roja) */
      ['hoja', 'Fresno espinoso · Zanthoxylum americanum', 'Se usa la corteza. Es la cuarta del grupo.'],
      ['gota', 'La base líquida', 'Glicerina vegetal y agua: por eso es líquido y se mezcla fácil en tu vaso.'],
    ],
  },
  compara: {
    titulo: '¿Por qué líquido y no en cápsulas?', nos: 'Líquido', otro: 'Cápsulas o polvos',
    filas: ['Se mezcla en tu agua: no hay que tragar pastillas', 'Se mide con una cucharadita: nada de contar cápsulas', 'Sin polvos que hacen grumos', 'Un frasco de 59 ml que cabe en la bolsa'],
  },
  notaResenas: 'Opiniones reales de compradores de productos para el drenaje linfático.',
  cambio: {
    rotulo: 'El cambio', titulo: 'Tu rutina, más simple',
    sub: 'Cómo era la rutina con frascos de cápsulas y polvos, y cómo es con un poco de líquido en el vaso.',
    una: 'img/dr-cambio.webp?v=1',
    altA: 'Muchos frascos de cápsulas y sobres de polvo', altD: 'Un frasco junto a un vaso de agua',
    etA: 'ANTES', etD: 'AHORA',
  },
  preguntas: [
    ['¿Para qué sirve?', 'Es un drenaje linfático líquido. Su fabricante lo describe como un apoyo al funcionamiento del sistema linfático, para sumar a tu rutina. No reemplaza una alimentación equilibrada ni un tratamiento médico.'],
    ['¿Cómo se toma?', 'El fabricante indica 1 ml (¼ de cucharadita) en un vaso de agua, dos veces al día.'],
    ['¿Qué trae dentro?', 'Extractos de cuatro hierbas: cleavers, flor de trébol rojo, raíz roja y corteza de fresno espinoso, en una base de glicerina vegetal y agua.'],
    ['¿Cuánto me dura?', 'Depende de la dosis que indica la etiqueta. Por eso la mayoría se lleva el paquete de 2 frascos: sale más conveniente y no se queda sin.'],
    ['¿Quién no debería tomarlo?', 'No se recomienda para menores de edad, embarazadas ni mujeres que están amamantando, salvo indicación de un profesional de la salud.'],
    ['¿Cómo pago?', 'Contra entrega: pagas en efectivo al repartidor cuando recibes el paquete. Si prefieres, pagas ahora con tarjeta con 10 % de descuento y entrega prioritaria.'],
    ['¿A dónde envían y cuánto tarda?', 'A todo México, sin costo de envío. Entre 2 y 5 días hábiles según tu ciudad.'],
    ['¿Tiene garantía?', 'Sí, 30 días: te garantizamos que funciona como lo describe esta página; si no, te lo cambiamos sin costo. Si llega dañado por el envío o no es lo que pediste, avísanos en las primeras 48 horas, con una foto, y te lo reponemos.'],
  ],
  cierre: [
    'Un drenaje linfático líquido, de Nature\'s Sunshine',
    'Cuatro hierbas en una sola mezcla, en tu vaso de agua',
    'Paquetes de 1, 2 y 3 frascos',
    'Desde $489 · envío gratis y pagas cuando lo recibes',
  ],
};
