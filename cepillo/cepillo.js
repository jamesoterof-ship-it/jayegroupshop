/* ============================================================
   CEPILLO ALACIADOR · MÉXICO · 17-12-2026 · composición del plano ui-ux-pro-max "Cepillo Alaciador MX"
   (design-system/cepillo-alaciador-mx/pages/cepillo.md), aprobado por James el 17-12 ("Sí, el rosa").
   · Patrón #17 Immersive/Interactive Experience · estilo Motion-Driven (entradas al hacer scroll, parallax suave).
   · Héroe video-fondo → recorrido-horizontal → linea-tiempo → lista-marcada → cierre-cta, y después la ficha común de
     la tienda en su orden (descripción, promo, pago anticipado, qué incluye, comparación, reseñas, garantía,
     antes/después, preguntas, despacho, formulario).
   De la plantilla solo se usa la LÓGICA: ficha.js pinta el formulario (#pedir) y las opiniones (#resenas); aquí se mudan.
   ============================================================ */
(function () {
  var P = window.PAGINA || {}, PR = (window.PRODUCTOS || [])[0] || {};
  var raiz = document.getElementById('mxp');
  if (!raiz || !P.heroe) return;
  var calma = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mx = function (n) { return '$' + Number(n).toLocaleString('en-US'); };
  var $ = function (id) { return document.getElementById(id); };
  var packs = PR.packs || [], pre = (PR.anticipado || {}).precios || [], pct = (PR.anticipado || {}).pct || 10;
  var uno = packs[0] || {}, pop = packs[PR.popular || 0] || uno;
  var btn = function (t, cls) { return '<a class="cp-btn' + (cls ? ' ' + cls : '') + '" href="#pedir" data-ir>' + esc(t) + '</a>'; };
  var cab = function (rot, tit, claro) { return '<p class="cp-rot' + (claro ? ' cp-rot--claro' : '') + '">' + esc(rot) + '</p><h2 class="cp-h2">' + esc(tit) + '</h2>'; };
  var RS = window.RESENAS || [];
  var prom = RS.length ? RS.reduce(function (a, r) { return a + (+r.estrellas || 5); }, 0) / RS.length : 0;
  var H = P.heroe, html = [];

  /* HÉROE · el producto solo y grande (James 18-12: «una imagen de héroe bien bacana del producto, esa es la entrada»;
     plano cambiado a producto-solo con su «Sí, apruebo»). Titular arriba, sobre el fondo limpio de la foto;
     al bajar, el cepillo se acerca un poco y el titular sube. */
  /* 18-12 James «Sí, ponlo»: en celular, la ventana de dropipay.com/es/wallets con la foto: «ADIÓS AL» y «FRIZZ» gigantes
     con el cepillo asomando en una ventana entre las dos líneas; al bajar la ventana crece hasta mostrar la foto entera,
     las líneas se separan, y aparecen el titular, el precio y el botón. En computador queda la foto al lado del texto. */
  html.push('<section class="cp-heroe" data-sec="heroe:producto-solo"><div class="cp-escenario">'
    + '<img class="cp-heroe__foto" src="' + esc(H.img) + '" alt="' + esc(H.alt) + '" width="900" height="1350" fetchpriority="high">'
    + '<div class="cp-heroe__velo" aria-hidden="true"></div>'
    + '<p class="cp-gigante" aria-hidden="true"><span class="cp-gigante__a">Adiós al</span><span class="cp-gigante__hueco"></span><span class="cp-gigante__b">frizz</span></p>'
    + '<p class="cp-desliza" aria-hidden="true">Desliza</p>'
    + '<div class="cp-heroe__txt">'
    + (RS.length ? '<p class="cp-nota"><span aria-hidden="true">★★★★★</span> ' + prom.toFixed(1).replace('.', ',') + ' · ' + RS.length + ' opiniones</p>' : '')
    + '<p class="cp-rot cp-rot--claro">' + esc(H.rotulo) + '</p>'
    + '<h1 class="cp-h1"><span>' + esc(H.l1) + '</span><span>' + esc(H.l2) + '</span></h1>'
    + '<p class="cp-heroe__frase">' + esc(H.frase) + '</p></div>'
    + '<div class="cp-heroe__pie"><p class="cp-pastilla">Desde <b>' + mx(uno.precio) + '</b> · pagas al recibir</p>' + btn('Lo quiero') + '</div>'
    + '</div></section>');

  /* 1 · ELEMENTO INTERACTIVO · pista horizontal que se desliza con el dedo */
  var R = P.recorrido;
  html.push('<section class="cp-sec cp-recorrido" id="cpRecorrido" data-sec="elemento-interactivo:recorrido-horizontal">'
    + '<div class="cp-envoltura" data-rev>' + cab(R.rotulo, R.titulo) + '<p class="cp-pista__ayuda">Desliza con el dedo <span aria-hidden="true">→</span></p></div>'
    + '<div class="cp-pista" id="cpPista" tabindex="0" aria-label="' + esc(R.titulo) + '">'
    + R.escenas.map(function (e, i) {
        return '<figure class="cp-escena"><img src="' + esc(e[0]) + '" alt="' + esc(e[3]) + '" loading="lazy" width="720" height="720">'
          + '<figcaption><span>0' + (i + 1) + '</span><b>' + esc(e[1]) + '</b>' + esc(e[2]) + '</figcaption></figure>';
      }).join('')
    + '</div><div class="cp-puntos" id="cpPuntos" aria-hidden="true">' + R.escenas.map(function () { return '<i></i>'; }).join('') + '</div></section>');

  /* 2 · RECORRIDO GUIADO · hitos sobre una línea vertical */
  var U = P.uso;
  html.push('<section class="cp-sec cp-sec--blanca cp-linea" data-sec="recorrido-guiado:linea-tiempo"><div class="cp-envoltura">'
    + '<div data-rev>' + cab(U.rotulo, U.titulo) + '</div>'
    + '<div class="cp-linea__eje" id="cpEje"><i class="cp-linea__llena" id="cpLlena"></i>'
    + U.hitos.map(function (h, i) {
        /* paso 2 «Elige el calor»: panel con las 5 luces del cepillo prendiéndose solas (Dropi 22603: 130 a 200 °C) */
        var panel = i === 1 ? '<div class="cp-panel" aria-hidden="true"><span class="cp-panel__luces"><i></i><i></i><i></i><i></i><i></i></span>'
          + '<span class="cp-panel__temp"><b id="cpTemp">130</b> °C</span><span class="cp-panel__pelo" id="cpPelo">Cabello fino</span></div>' : '';
        return '<div class="cp-hito" data-rev><span class="cp-hito__n">' + (i + 1) + '</span><b>' + esc(h[0]) + '</b><p>' + esc(h[1]) + '</p>' + panel + '</div>';
      }).join('')
    + '</div></div></section>');

  /* 3 · VIDEO · bloque horizontal con el texto al lado (James 18-12: «pon el video más abajo como una sección normal»).
     Metraje real del proveedor en 1280x720, sin recortar, sin los textos en inglés del original. */
  var V = P.video;
  html.push('<section class="cp-sec cp-video" data-sec="video:video-bloque"><div class="cp-envoltura cp-video__caja">'
    + '<div class="cp-video__marco" data-rev><video class="cp-video__v" id="cpVideo" muted loop playsinline preload="none" poster="' + esc(V.poster) + '" aria-label="' + esc(V.alt) + '" width="1280" height="720"><source src="' + esc(V.src) + '" type="video/mp4"></video></div>'
    + '<div data-rev>' + cab(V.rotulo, V.titulo) + '<p class="cp-txt">' + esc(V.texto) + '</p>' + btn('Lo quiero') + '</div>'
    + '</div></section>');

  /* 4 · BENEFICIOS REVELADOS · lista con marca, sin tarjetas */
  var B = P.beneficios;
  html.push('<section class="cp-sec cp-beneficios" data-sec="beneficios:lista-marcada"><div class="cp-envoltura">'
    + '<div><p class="cp-rot">' + esc(B.rotulo) + '</p><h2 class="cp-h2" data-enciende>' + esc(B.titulo) + '</h2></div><ul class="cp-marcas">'
    + B.lista.map(function (x) { return '<li data-rev><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('')
    + '</ul></div></section>');

  /* 4 · CIERRE · franja con titular, precio y botón */
  var C = P.cierre;
  html.push('<section class="cp-sec cp-cierre" data-sec="cierre:cierre-cta"><div class="cp-envoltura">'
    + '<h2 class="cp-h2" data-enciende>' + esc(C.titulo) + '</h2><p class="cp-cierre__precio">Desde <b>' + mx(uno.precio) + '</b> <s>' + mx(uno.antes) + '</s></p>'
    + '<p class="cp-cierre__frase">' + esc(C.frase) + '</p>' + btn('Quiero mi cepillo', 'cp-btn--claro') + '</div></section>');

  /* ===== FICHA COMÚN DE LA TIENDA (orden de siempre) ===== */
  var Q = P.quees;
  html.push('<section class="cp-c bloque desc" data-sec="descripcion:comun"><div class="cp-envoltura cp-dos">'
    + '<img src="' + esc(Q.img) + '" alt="' + esc(Q.alt) + '" loading="lazy" width="720" height="720" data-rev>'
    + '<div data-rev><p class="cp-rot">El producto</p><h2 class="cp-h2">Qué es y para qué sirve</h2><p class="cp-txt">' + Q.texto + '</p><p class="cp-color">' + esc(Q.color) + '</p></div></div></section>');

  var preP = pre[PR.popular || 0];
  html.push('<section class="cp-c bloque promo-sec" data-sec="promo:comun"><div class="cp-envoltura cp-dos">'
    + '<img src="' + esc(P.promoImg) + '" alt="' + esc(pop.texto) + '" loading="lazy" width="720" height="720" data-rev>'
    + '<div class="cp-oferta" data-rev><p class="cp-rot">Promoción por tiempo limitado</p><h2 class="cp-h2">' + esc(P.promoTitulo) + '</h2>'
    + '<p class="cp-txt">' + esc(P.promoNota) + '</p>'
    + '<p class="cp-precio"><b>' + mx(pop.precio) + '</b>' + (pop.antes ? '<s>' + mx(pop.antes) + '</s>' : '') + '</p>'
    + '<ul class="cp-escalera">' + packs.map(function (k, i) { return '<li' + (i === (PR.popular || 0) ? ' class="on"' : '') + '><span>' + esc(k.texto) + '</span><b>' + mx(k.precio) + '</b></li>'; }).join('') + '</ul>'
    + '<div class="cp-reloj" id="cpReloj" aria-label="La promoción termina hoy"><span><b data-h>00</b>h</span><span><b data-m>00</b>m</span><span><b data-s>00</b>s</span></div>'
    + btn('Quiero la promoción', 'cp-btn--ancho') + '</div></div></section>');

  if (pre.length) html.push('<section class="cp-c bloque pagoant" data-sec="pago-anticipado:comun"><div class="cp-envoltura"><div class="cp-pre" data-rev>'
    + '<p class="cp-pre__tit"><span>−' + pct + ' %</span>Paga con tarjeta y ahorra</p><ul>'
    + '<li><b>' + pct + ' % de descuento</b> en todos los paquetes: ' + packs.map(function (k, i) { return esc(k.texto) + ' <b>' + mx(pre[i]) + '</b>'; }).join(' · ') + '</li>'
    + '<li><b>Entrega prioritaria:</b> tu pedido sale primero</li><li><b>Pago seguro</b> con PayPal: tarjeta de crédito o débito, sin crear cuenta</li></ul>'
    + '<div class="cp-pre__pie"><span class="cp-pre__logos"><img src="/img/pago/paypal-texto-oscuro.svg" alt="PayPal" width="60" height="18"><img src="/img/pago/visa-oscuro.svg" alt="Visa" width="38" height="23"><img src="/img/pago/mastercard-oscuro.svg" alt="Mastercard" width="38" height="23"></span>'
    + btn('Pagar con tarjeta', 'cp-btn--chico') + '</div>' + (preP ? '<p class="cp-pre__nota">2 cepillos pagando ahora: <b>' + mx(preP) + '</b></p>' : '') + '</div></div></section>');

  var I = P.incluye;
  html.push('<section class="cp-c bloque res-sec" data-sec="incluye:comun"><div class="cp-envoltura cp-dos cp-dos--inv">'
    + '<img src="' + esc(I.img) + '" alt="' + esc(I.alt) + '" loading="lazy" width="720" height="720" data-rev>'
    + '<div data-rev><p class="cp-rot">Qué incluye</p><h2 class="cp-h2">Lo que recibes en tu casa</h2><dl class="cp-datos">'
    + I.lista.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div></div></section>');

  var K = P.compara;
  html.push('<section class="cp-c bloque cmp-sec" data-sec="comparacion:comun"><div class="cp-envoltura" data-rev><p class="cp-rot">La diferencia</p><h2 class="cp-h2">' + esc(K.titulo) + '</h2>'
    + '<table class="cp-tabla"><thead><tr><th></th><th class="cp-tabla__nos">' + esc(K.nos) + '</th><th>' + esc(K.otro) + '</th></tr></thead><tbody>'
    + K.filas.map(function (f) { return '<tr><td>' + esc(f) + '</td><td class="cp-tabla__nos"><span class="cp-si" aria-label="Sí">✓</span></td><td><span class="cp-no" aria-label="No">✕</span></td></tr>'; }).join('')
    + '</tbody></table></div></section>');

  html.push('<section class="cp-c bloque resenas" data-sec="resenas:comun"><div class="cp-envoltura"><p class="cp-rot">Opiniones</p><h2 class="cp-h2">Opiniones de quienes ya lo usan</h2><div id="mxResFicha"></div></div></section>');

  html.push('<section class="cp-c bloque" data-sec="garantia:comun"><div class="cp-envoltura cp-garantia" data-rev><p class="cp-garantia__sello"><b>30</b>días</p><div><p class="cp-rot">Compras sin riesgo</p><h2 class="cp-h2">Garantía de 30 días</h2>'
    + '<p class="cp-txt">Te garantizamos que funciona como lo describe esta página; si no, te lo cambiamos sin costo. Si llega dañado por el envío o no es lo que pediste, avísanos en las primeras 48 horas, con una foto, y te lo reponemos.</p></div></div>'
    + '<ul class="cp-envoltura cp-garantias" data-rev><li><b>$0</b>de envío a todo México</li><li><b>2 a 5</b>días hábiles</li><li><b>30 días</b>de garantía</li><li><b>Al recibir</b>pagas en efectivo</li></ul></section>');

  var A = P.cambio;
  html.push('<section class="cp-c bloque ba-sec" data-sec="antes-despues:comun"><div class="cp-envoltura cp-estrecho" data-rev><p class="cp-rot">El cambio</p><h2 class="cp-h2">' + esc(A.titulo) + '</h2><p class="cp-txt">' + esc(A.texto) + '</p>'
    + '<img class="cp-ad" src="' + esc(A.img) + '" alt="' + esc(A.alt) + '" loading="lazy" width="1080" height="1350"></div></section>');

  html.push('<section class="cp-c bloque" data-sec="preguntas:comun"><div class="cp-envoltura cp-estrecho"><p class="cp-rot">Resolvemos tus dudas</p><h2 class="cp-h2">Preguntas frecuentes</h2>'
    + P.preguntas.map(function (q) { return '<details class="cp-faq"><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div></section>');

  html.push('<section class="cp-c bloque" data-sec="despacho:comun"><div class="cp-envoltura"><p class="cp-rot">Envío</p><h2 class="cp-h2">Con quién se despacha</h2><div class="cp-despacho" data-rev>'
    + '<div><img src="../boquilla/img/logos/veloces.webp" alt="Veloces" loading="lazy"><b>Veloces</b><span>Entrega a domicilio</span></div>'
    + '<div><img src="../boquilla/img/logos/afimex.webp" alt="Afimex" loading="lazy"><b>Afimex</b><span>Envío a todo México</span></div>'
    + '<div><img src="../boquilla/img/logos/quality-post.webp" alt="Quality Post" loading="lazy"><b>Quality Post</b><span>Guía rastreable por WhatsApp</span></div>'
    + '<div class="cp-despacho__pago"><b>Pagas al recibir</b><span>Al repartidor, cuando lo tienes en la mano</span></div></div></div></section>');

  html.push('<section class="cp-c bloque cp-compra" data-sec="formulario:comun"><div class="cp-envoltura cp-estrecho"><h2 class="cp-h2">Pide el tuyo</h2><p class="cp-txt">Sale de nuestra bodega en Ciudad de México. Llenas tus datos y pagas cuando lo recibes.</p><div id="cpForm"></div></div></section>');

  raiz.innerHTML = html.join('');
  var fijo = document.createElement('div'); fijo.className = 'cp-fijo'; fijo.innerHTML = '<a href="#pedir" data-ir>Lo quiero · ' + mx(uno.precio) + ' al recibir</a>'; document.body.appendChild(fijo);

  /* entradas al hacer scroll (Motion-Driven) */
  var vistos = raiz.querySelectorAll('[data-rev]');
  if (calma || !('IntersectionObserver' in window)) vistos.forEach(function (el) { el.classList.add('cp-ver'); });
  else {
    var obs = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('cp-ver'); obs.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    vistos.forEach(function (el) { obs.observe(el); });
    setTimeout(function () { vistos.forEach(function (el) { el.classList.add('cp-ver'); }); }, 7000);
  }

  /* video de la sección: se reproduce solo cuando está en pantalla (y recién ahí se descarga) */
  var heroe = raiz.querySelector('.cp-heroe'), vid = $('cpVideo');
  if (vid && !calma && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (x) {
      if (x.isIntersecting) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause();
    }); }, { threshold: 0.35 }).observe(vid);
  } else if (vid) vid.setAttribute('controls', '');

  /* héroe en celular: la ventana de la foto crece con el scroll. --e va de 0 (ventana chica entre «ADIÓS AL» y «FRIZZ»)
     a 1 (foto entera); --t trae el titular, el precio y el botón. En computador (≥900 px) o con movimiento reducido: abierta. */
  var foto = heroe && heroe.querySelector('.cp-heroe__foto'), hueco = heroe && heroe.querySelector('.cp-gigante__hueco');
  var abrir = function () {
    if (!heroe || !foto) return;
    if (calma || innerWidth >= 900) { foto.style.clipPath = ''; heroe.style.setProperty('--e', '1'); heroe.style.setProperty('--t', '1'); heroe.classList.add('cp-heroe--abierto'); return; }
    var r = heroe.getBoundingClientRect(), largo = Math.max(1, heroe.offsetHeight - innerHeight);
    var p = Math.max(0, Math.min(1, -r.top / largo));
    var t = Math.min(1, p / 0.6), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   /* entra y sale suave */
    var esc0 = heroe.querySelector('.cp-escenario').getBoundingClientRect(), hr = hueco.getBoundingClientRect();
    var W = esc0.width, Hh = esc0.height, x0 = hr.left - esc0.left, y0 = hr.top - esc0.top, w0 = hr.width, h0 = hr.height;
    var rad = (Math.min(w0, h0) / 2) * (1 - e);
    foto.style.clipPath = 'inset(' + (y0 * (1 - e)) + 'px ' + ((W - x0 - w0) * (1 - e)) + 'px ' + ((Hh - y0 - h0) * (1 - e)) + 'px ' + (x0 * (1 - e)) + 'px round ' + rad + 'px)';
    heroe.style.setProperty('--e', e.toFixed(3));
    heroe.style.setProperty('--t', Math.max(0, Math.min(1, (p - 0.55) / 0.3)).toFixed(3));
    heroe.classList.toggle('cp-heroe--abierto', p > 0.6);
  };

  /* frases que se encienden letra por letra al bajar */
  var frases = [].slice.call(raiz.querySelectorAll('[data-enciende]'));
  frases.forEach(function (h) {
    var txtF = h.textContent; h.setAttribute('aria-label', txtF);
    h.innerHTML = txtF.split(' ').map(function (pal) {
      return '<span class="cp-pal" aria-hidden="true">' + pal.split('').map(function (l) { return '<i>' + esc(l) + '</i>'; }).join('') + '</span>';
    }).join(' ');
    h._l = [].slice.call(h.querySelectorAll('i'));
  });
  var encender = function () {
    frases.forEach(function (h) {
      var r = h.getBoundingClientRect();
      var f = calma ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.92 - r.top) / (innerHeight * 0.5)));
      var n = Math.round(f * h._l.length);
      h._l.forEach(function (l, k) { l.classList.toggle('on', k < n); });
    });
  };

  /* panel de las 5 luces: se prenden solas, como en el cepillo (130 · 145 · 160 · 175 · 200 °C) */
  var temp = $('cpTemp'), pelo = $('cpPelo'), panel = raiz.querySelector('.cp-panel');
  if (panel) {
    var NIV = [[130, 'Cabello fino'], [145, 'Cabello delgado'], [160, 'Cabello teñido'], [175, 'Ondulado'], [200, 'Grueso o rizado']], nv = 0;
    var luces = panel.querySelectorAll('.cp-panel__luces i');
    var paso = function () {
      for (var k = 0; k < luces.length; k++) luces[k].classList.toggle('on', k <= nv);
      temp.textContent = NIV[nv][0]; pelo.textContent = NIV[nv][1];
      nv = (nv + 1) % NIV.length;
    };
    paso(); if (!calma) setInterval(paso, 1400);
  }

  /* línea de tiempo: la línea se llena al bajar; pista: puntos que siguen al dedo */
  var eje = $('cpEje'), llena = $('cpLlena'), pista = $('cpPista'), puntos = $('cpPuntos');
  var mirar = function () {
    var y = window.scrollY || 0;
    abrir(); encender();
    if (eje && llena) { var r = eje.getBoundingClientRect(); var f = (innerHeight * 0.7 - r.top) / Math.max(1, r.height); llena.style.transform = 'scaleY(' + Math.max(0, Math.min(1, f)) + ')'; }
    var form = $('pedir'), pie = document.querySelector('footer.pie');
    var enF = form ? (function (q) { return q.top < innerHeight && q.bottom > 0; })(form.getBoundingClientRect()) : false;
    var enPie = pie ? pie.getBoundingClientRect().top < innerHeight : false;
    fijo.classList.toggle('cp-fijo--ver', y > heroe.offsetHeight - 80 && !enF && !enPie);
  };
  addEventListener('scroll', mirar, { passive: true }); addEventListener('resize', mirar); mirar();
  if (pista && puntos) {
    var marcar = function () {
      var fig = pista.querySelector('.cp-escena'); if (!fig) return;
      var i = Math.round(pista.scrollLeft / (fig.offsetWidth + 14));
      Array.prototype.forEach.call(puntos.children, function (p, k) { p.classList.toggle('on', k === i); });
    };
    pista.addEventListener('scroll', marcar, { passive: true }); marcar();

    /* 18-12 James «esta sección debe tener movimiento propio»: la pista avanza sola una foto cada 3,2 s mientras está en
       pantalla; al llegar a la última vuelve a la primera. Si la persona la toca o la arrastra, se detiene 6 s y sigue. */
    if (!calma) {
      var enVista = false, quieta = 0, paso = function () {
        if (!enVista || Date.now() < quieta || document.hidden) return;
        var fig = pista.querySelector('.cp-escena'); if (!fig) return;
        var ancho = fig.offsetWidth + 14, fin = pista.scrollWidth - pista.clientWidth - 4;
        pista.scrollTo({ left: pista.scrollLeft >= fin ? 0 : pista.scrollLeft + ancho, behavior: 'smooth' });
      };
      var parar = function () { quieta = Date.now() + 6000; };
      ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { pista.addEventListener(ev, parar, { passive: true }); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { enVista = es[0].isIntersecting; }, { threshold: 0.5 }).observe(pista);
      setInterval(paso, 3200);
    }
  }

  /* formulario y opiniones de ficha.js a su lugar */
  var llevar = function () {
    var f = $('pedir'), d = $('cpForm'), r = $('resenas'), dr = $('mxResFicha'), ok = true;
    if (f && d) { if (f.parentNode !== d) d.appendChild(f); } else ok = false;
    if (r && dr) { if (r.parentNode !== dr) dr.appendChild(r); } else ok = false;
    return ok;
  };
  if (!llevar()) { var vv = 0, tm = setInterval(function () { if (llevar() || ++vv > 60) clearInterval(tm); }, 100); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ir]'); if (!a) return;
    var f = $('pedir'); if (!f) return; e.preventDefault();
    f.scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'start' });
  });

  /* contador hasta la medianoche de Ciudad de México */
  var reloj = $('cpReloj');
  var tic = function () {
    var m = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
    var fin = new Date(m); fin.setHours(24, 0, 0, 0);
    var s = Math.max(0, Math.floor((fin - m) / 1000)), d2 = function (v) { return (v < 10 ? '0' : '') + v; };
    reloj.querySelector('[data-h]').textContent = d2(Math.floor(s / 3600));
    reloj.querySelector('[data-m]').textContent = d2(Math.floor(s % 3600 / 60));
    reloj.querySelector('[data-s]').textContent = d2(s % 60);
  };
  if (reloj) { tic(); setInterval(tic, 1000); }
})();
