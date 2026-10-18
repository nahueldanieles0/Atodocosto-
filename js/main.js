/* ==========================================================================
   TODO A COSTO - Comportamiento del sitio
   Trabajo práctico: réplica de una tienda de electrodomésticos.
   Todo el sitio es de demostración: no hay carrito real, ni pagos, ni envíos.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. Utilidades
     --------------------------------------------------------------------- */
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const moneda = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function precio(valor) {
    return moneda.format(valor).replace(/\u00A0/g, ' ');
  }

  function descuento(producto) {
    if (!producto.lista || producto.lista <= producto.precio) return 0;
    return Math.round((1 - producto.precio / producto.lista) * 100);
  }

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));

  /* ---------------------------------------------------------------------
     2. Aviso (toast) para los elementos de demostración
     --------------------------------------------------------------------- */
  const aviso = $('#aviso');
  let temporizadorAviso = null;

  function mostrarAviso(mensaje) {
    if (!aviso) return;
    aviso.textContent = mensaje;
    aviso.classList.add('aviso--visible');
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove('aviso--visible'), 2600);
  }

  document.addEventListener('click', (evento) => {
    const demo = evento.target.closest('[data-demo]');
    if (!demo) return;
    evento.preventDefault();
    mostrarAviso('Sitio de demostración: esta sección no tiene funcionalidad real.');
  });

  /* ---------------------------------------------------------------------
     3. Catálogo: secciones, pestañas y carruseles
     --------------------------------------------------------------------- */

  /* Franjas promocionales que separan las secciones de productos.
     Cada una conserva su propia proporción para no recortar el diseño. */
  const BANNERS_SECCION = {
    ofertas: {
      src: 'assets/img/banner-3.png',
      alt: 'Climatización con 30% OFF y 12 cuotas sin interés'
    },
    regalos: {
      src: 'assets/img/banner-airelibre.png',
      alt: 'Elegí el regalo perfecto: 12 cuotas sin interés con tarjetas seleccionadas'
    },
    airelibre: {
      src: 'assets/img/banner-5.png',
      alt: 'Muebles y sommiers con 30% OFF y 12 cuotas sin interés'
    }
  };

  function crearFranjaAncha(datos) {
    const franja = document.createElement('a');
    franja.className = 'franja-ancha';
    franja.href = '#';
    franja.dataset.demo = '';
    const img = document.createElement('img');
    img.src = datos.src;
    img.alt = datos.alt;
    img.loading = 'lazy';
    franja.appendChild(img);
    return franja;
  }

  function crearTarjeta(producto) {
    const li = document.createElement('li');
    li.className = 'tarjeta';

    const media = document.createElement('div');
    media.className = 'tarjeta__media';

    const img = document.createElement('img');
    img.src = producto.img;
    img.alt = producto.nombre;
    img.loading = 'lazy';
    img.width = 500;
    img.height = 500;
    media.appendChild(img);

    const off = descuento(producto);
    if (off > 0) {
      const badge = document.createElement('span');
      badge.className = 'tarjeta__descuento';
      badge.textContent = '-' + off + '%';
      media.appendChild(badge);
    }

    const cuerpo = document.createElement('div');
    cuerpo.className = 'tarjeta__cuerpo';

    const marca = document.createElement('p');
    marca.className = 'tarjeta__marca';
    marca.textContent = producto.marca;

    const nombre = document.createElement('h3');
    nombre.className = 'tarjeta__nombre';
    const enlace = document.createElement('a');
    enlace.href = '#';
    enlace.dataset.demo = '';
    enlace.textContent = producto.nombre;
    nombre.appendChild(enlace);

    const precios = document.createElement('div');
    precios.className = 'tarjeta__precios';

    if (off > 0) {
      const lista = document.createElement('p');
      lista.className = 'tarjeta__lista';
      lista.textContent = precio(producto.lista);
      precios.appendChild(lista);
    }

    const final = document.createElement('p');
    final.className = 'tarjeta__precio';
    final.textContent = precio(producto.precio);
    precios.appendChild(final);

    cuerpo.appendChild(marca);
    cuerpo.appendChild(nombre);
    cuerpo.appendChild(precios);

    if (producto.cuotasN > 0) {
      const cuotas = document.createElement('p');
      cuotas.className = 'tarjeta__cuotas';
      const n = document.createElement('strong');
      n.textContent = producto.cuotasN + ' cuotas';
      cuotas.appendChild(n);
      cuotas.appendChild(document.createTextNode(' sin interés de '));
      const v = document.createElement('strong');
      v.textContent = precio(producto.cuotasV);
      cuotas.appendChild(v);
      cuerpo.appendChild(cuotas);
    }

    const comprar = document.createElement('button');
    comprar.type = 'button';
    comprar.className = 'tarjeta__comprar';
    comprar.textContent = 'Agregar al carrito';
    comprar.addEventListener('click', () => {
      agregarAlCarrito();
      mostrarAviso('Producto agregado (demostración, no se guarda nada).');
    });
    cuerpo.appendChild(comprar);

    li.appendChild(media);
    li.appendChild(cuerpo);
    return li;
  }

  function actualizarFlechas(carrusel) {
    const pista = $('.carrusel__pista', carrusel);
    const izq = $('.carrusel__flecha--izq', carrusel);
    const der = $('.carrusel__flecha--der', carrusel);
    if (!pista || !izq || !der) return;
    const limite = pista.scrollWidth - pista.clientWidth - 6;
    izq.hidden = pista.scrollLeft <= 6;
    der.hidden = pista.scrollLeft >= limite || limite <= 0;
  }

  const carruseles = [];

  function refrescarCarruseles() {
    carruseles.forEach(actualizarFlechas);
  }

  function conectarCarrusel(carrusel) {
    const pista = $('.carrusel__pista', carrusel);
    const izq = $('.carrusel__flecha--izq', carrusel);
    const der = $('.carrusel__flecha--der', carrusel);
    if (!pista) return;
    carruseles.push(carrusel);

    function desplazar(direccion) {
      const tarjeta = $('.tarjeta', pista);
      const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 16 : pista.clientWidth * 0.8;
      pista.scrollBy({ left: direccion * paso, behavior: reducirMovimiento ? 'auto' : 'smooth' });
      window.setTimeout(() => actualizarFlechas(carrusel), 260);
    }

    if (izq) izq.addEventListener('click', () => desplazar(-1));
    if (der) der.addEventListener('click', () => desplazar(1));
    pista.addEventListener('scroll', () => actualizarFlechas(carrusel), { passive: true });
    window.addEventListener('resize', () => actualizarFlechas(carrusel));

    actualizarFlechas(carrusel);
  }

  function crearSeccion(seccion) {
    const el = document.createElement('section');
    el.className = 'seccion';
    el.id = 'seccion-' + seccion.id;
    el.setAttribute('aria-labelledby', 'titulo-' + seccion.id);

    const cabecera = document.createElement('div');
    cabecera.className = 'contenedor seccion__cabecera';

    const titulo = document.createElement('h2');
    titulo.className = 'seccion__titulo';
    titulo.id = 'titulo-' + seccion.id;
    titulo.textContent = seccion.titulo;

    const verMas = document.createElement('a');
    verMas.className = 'seccion__ver-mas';
    verMas.href = '#';
    verMas.dataset.demo = '';
    verMas.textContent = 'Ver más';

    cabecera.appendChild(titulo);
    cabecera.appendChild(verMas);

    const contenedorTabs = document.createElement('div');
    contenedorTabs.className = 'contenedor';
    const tabs = document.createElement('div');
    tabs.className = 'tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Categorías de ' + seccion.titulo);
    contenedorTabs.appendChild(tabs);

    const carrusel = document.createElement('div');
    carrusel.className = 'contenedor';
    const envoltorio = document.createElement('div');
    envoltorio.className = 'carrusel';
    envoltorio.id = 'panel-' + seccion.id;
    envoltorio.setAttribute('role', 'tabpanel');

    const pista = document.createElement('ul');
    pista.className = 'carrusel__pista';
    pista.id = 'pista-' + seccion.id;
    /* Focusable para poder recorrerlo con las flechas del teclado. */
    pista.tabIndex = 0;

    const flechaIzq = document.createElement('button');
    flechaIzq.type = 'button';
    flechaIzq.className = 'carrusel__flecha carrusel__flecha--izq';
    flechaIzq.setAttribute('aria-label', 'Ver productos anteriores');
    flechaIzq.innerHTML = '<svg class="icono" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.4 4.6 8 12l7.4 7.4-1.4 1.4L5.2 12l8.8-8.8z"/></svg>';

    const flechaDer = document.createElement('button');
    flechaDer.type = 'button';
    flechaDer.className = 'carrusel__flecha carrusel__flecha--der';
    flechaDer.setAttribute('aria-label', 'Ver más productos');
    flechaDer.innerHTML = '<svg class="icono" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.6 4.6 16 12l-7.4 7.4-1.4-1.4L14.6 12 7.2 4.6z"/></svg>';

    envoltorio.appendChild(flechaIzq);
    envoltorio.appendChild(pista);
    envoltorio.appendChild(flechaDer);
    carrusel.appendChild(envoltorio);

    el.appendChild(cabecera);
    el.appendChild(contenedorTabs);
    el.appendChild(carrusel);

    function pintar(indiceTab) {
      pista.innerHTML = '';
      const tab = seccion.tabs[indiceTab];
      const productos = tab.productos || [];
      if (!productos.length) {
        const vacio = document.createElement('li');
        vacio.className = 'carrusel__vacio';
        vacio.textContent = 'Todavía no hay productos en esta categoría.';
        pista.appendChild(vacio);
      } else {
        productos.forEach((producto) => pista.appendChild(crearTarjeta(producto)));
      }
      pista.setAttribute('aria-labelledby', 'tab-' + seccion.id + '-' + tab.id);
      envoltorio.setAttribute('aria-labelledby', 'tab-' + seccion.id + '-' + tab.id);
      pista.scrollLeft = 0;
      actualizarFlechas(envoltorio);
    }

    seccion.tabs.forEach((tab, indice) => {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'tab';
      boton.id = 'tab-' + seccion.id + '-' + tab.id;
      boton.setAttribute('role', 'tab');
      boton.setAttribute('aria-selected', indice === 0 ? 'true' : 'false');
      boton.setAttribute('aria-controls', envoltorio.id);
      boton.tabIndex = indice === 0 ? 0 : -1;
      boton.textContent = tab.label;

      boton.addEventListener('click', () => activar(indice));
      boton.addEventListener('keydown', (evento) => {
        const teclas = { ArrowRight: 1, ArrowLeft: -1, Home: 'inicio', End: 'fin' };
        const accion = teclas[evento.key];
        if (accion === undefined) return;
        evento.preventDefault();
        let destino = indice;
        if (accion === 'inicio') destino = 0;
        else if (accion === 'fin') destino = seccion.tabs.length - 1;
        else destino = (indice + accion + seccion.tabs.length) % seccion.tabs.length;
        activar(destino, true);
      });

      tabs.appendChild(boton);
    });

    function activar(indice, enfocar) {
      $$('.tab', tabs).forEach((boton, i) => {
        const activo = i === indice;
        boton.setAttribute('aria-selected', activo ? 'true' : 'false');
        boton.tabIndex = activo ? 0 : -1;
      });
      pintar(indice);
      if (enfocar) $$('.tab', tabs)[indice].focus();
    }

    pintar(0);
    conectarCarrusel(envoltorio);
    return el;
  }

  const destinoSecciones = $('#secciones-productos');
  if (destinoSecciones && window.CATALOGO) {
    window.CATALOGO.forEach((seccion) => {
      destinoSecciones.appendChild(crearSeccion(seccion));
      const franja = BANNERS_SECCION[seccion.id];
      if (franja) destinoSecciones.appendChild(crearFranjaAncha(franja));
    });
    /* Las secciones se miden recién ahora que ya están en el documento. */
    refrescarCarruseles();
    window.addEventListener('load', refrescarCarruseles);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refrescarCarruseles);
  }

  /* ---------------------------------------------------------------------
     4. Carrusel principal
     --------------------------------------------------------------------- */
  (function iniciarHero() {
    const pista = $('#hero-pista');
    const puntos = $('#hero-puntos');
    if (!pista || !puntos) return;

    const slides = $$('.hero__slide', pista);
    if (slides.length < 2) return;

    let actual = 0;
    let temporizador = null;

    slides.forEach((slide, indice) => {
      const punto = document.createElement('button');
      punto.type = 'button';
      punto.className = 'hero__punto';
      punto.setAttribute('role', 'tab');
      punto.setAttribute('aria-label', 'Ir a la oferta ' + (indice + 1));
      punto.setAttribute('aria-selected', indice === 0 ? 'true' : 'false');
      punto.addEventListener('click', () => ir(indice));
      puntos.appendChild(punto);
    });

    function ir(indice) {
      actual = (indice + slides.length) % slides.length;
      pista.style.transform = 'translateX(' + (-actual * 100) + '%)';
      $$('.hero__punto', puntos).forEach((punto, i) => {
        punto.setAttribute('aria-selected', i === actual ? 'true' : 'false');
      });
      slides.forEach((slide, i) => {
        slide.setAttribute('aria-hidden', i === actual ? 'false' : 'true');
        slide.tabIndex = i === actual ? 0 : -1;
      });
    }

    function iniciarAuto() {
      if (reducirMovimiento) return;
      detenerAuto();
      temporizador = setInterval(() => ir(actual + 1), 6500);
    }

    function detenerAuto() {
      if (temporizador) clearInterval(temporizador);
      temporizador = null;
    }

    $$('[data-hero]').forEach((boton) => {
      boton.addEventListener('click', () => {
        ir(actual + (boton.dataset.hero === 'next' ? 1 : -1));
        iniciarAuto();
      });
    });

    const zona = $('.hero__contenedor');
    if (zona) {
      zona.addEventListener('mouseenter', detenerAuto);
      zona.addEventListener('mouseleave', iniciarAuto);
      zona.addEventListener('focusin', detenerAuto);
      zona.addEventListener('focusout', iniciarAuto);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) detenerAuto();
      else iniciarAuto();
    });

    ir(0);
    iniciarAuto();
  })();

  /* ---------------------------------------------------------------------
     5. Buscador con sugerencias
     --------------------------------------------------------------------- */
  (function iniciarBuscador() {
    const formulario = $('#buscador');
    const campo = $('#campo-busqueda');
    const lista = $('#sugerencias');
    if (!formulario || !campo || !lista || !window.CATALOGO) return;

    const indice = [];
    window.CATALOGO.forEach((seccion) => {
      seccion.tabs.forEach((tab) => {
        (tab.productos || []).forEach((producto) => {
          indice.push({ producto: producto, categoria: tab.label });
        });
      });
    });

    function normalizar(texto) {
      return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function ocultar() {
      lista.hidden = true;
      lista.innerHTML = '';
    }

    function buscar() {
      const consulta = normalizar(campo.value.trim());
      if (consulta.length < 2) {
        ocultar();
        return;
      }
      const resultados = indice
        .filter((item) => normalizar(item.producto.nombre + ' ' + item.producto.marca).indexOf(consulta) !== -1)
        .slice(0, 6);

      lista.innerHTML = '';
      if (!resultados.length) {
        const vacio = document.createElement('li');
        vacio.innerHTML = '<p class="sugerencia__vacio">No encontramos productos para esa búsqueda.</p>';
        lista.appendChild(vacio);
      } else {
        resultados.forEach((item) => {
          const li = document.createElement('li');
          const enlace = document.createElement('a');
          enlace.href = '#';
          enlace.dataset.demo = '';

          const img = document.createElement('img');
          img.src = item.producto.img;
          img.alt = '';
          img.loading = 'lazy';

          const info = document.createElement('span');
          const nombre = document.createElement('span');
          nombre.className = 'sugerencia__nombre';
          nombre.textContent = item.producto.nombre;
          const precioEl = document.createElement('span');
          precioEl.className = 'sugerencia__precio';
          precioEl.textContent = precio(item.producto.precio) + ' · ' + item.categoria;
          info.appendChild(nombre);
          info.appendChild(precioEl);

          enlace.appendChild(img);
          enlace.appendChild(info);
          li.appendChild(enlace);
          lista.appendChild(li);
        });
      }
      lista.hidden = false;
    }

    campo.addEventListener('input', buscar);
    campo.addEventListener('focus', buscar);

    document.addEventListener('click', (evento) => {
      if (!formulario.contains(evento.target)) ocultar();
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape') ocultar();
    });

    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (!campo.value.trim()) {
        campo.focus();
        return;
      }
      mostrarAviso('Búsqueda de demostración: en este sitio no se listan resultados.');
      ocultar();
    });
  })();

  /* ---------------------------------------------------------------------
     6. Carrito (sólo contador visual)
     --------------------------------------------------------------------- */
  const contador = $('#contador-carrito');
  let cantidadCarrito = 0;

  function agregarAlCarrito() {
    cantidadCarrito += 1;
    if (!contador) return;
    contador.textContent = String(cantidadCarrito);
    const boton = $('#boton-carrito');
    if (boton) {
      boton.setAttribute('aria-label', 'Carrito de compras, ' + cantidadCarrito + ' producto' + (cantidadCarrito === 1 ? '' : 's'));
    }
  }

  const botonCarrito = $('#boton-carrito');
  if (botonCarrito) {
    botonCarrito.addEventListener('click', () => {
      mostrarAviso(
        cantidadCarrito === 0
          ? 'Tu carrito está vacío. Es un sitio de demostración.'
          : 'Tenés ' + cantidadCarrito + ' producto' + (cantidadCarrito === 1 ? '' : 's') + ' (demostración).'
      );
    });
  }

  /* ---------------------------------------------------------------------
     7. Menú móvil
     --------------------------------------------------------------------- */
  (function iniciarMenu() {
    const boton = $('#boton-menu');
    const menu = $('#menu-principal');
    if (!boton || !menu) return;

    boton.addEventListener('click', () => {
      const abierto = menu.classList.toggle('menu--abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      boton.setAttribute('aria-label', abierto ? 'Cerrar menú de categorías' : 'Abrir menú de categorías');
    });

    menu.addEventListener('click', (evento) => {
      if (evento.target.closest('a') && menu.classList.contains('menu--abierto')) {
        menu.classList.remove('menu--abierto');
        boton.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  /* ---------------------------------------------------------------------
     8. Botón "volver arriba"
     --------------------------------------------------------------------- */
  (function iniciarBotonArriba() {
    const boton = $('#boton-arriba');
    if (!boton) return;

    function actualizar() {
      boton.classList.toggle('boton-arriba--visible', window.scrollY > 600);
    }

    boton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducirMovimiento ? 'auto' : 'smooth' });
    });

    window.addEventListener('scroll', actualizar, { passive: true });
    actualizar();
  })();

  /* ---------------------------------------------------------------------
     9. Año del pie de página
     --------------------------------------------------------------------- */
  const anio = $('#anio');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
