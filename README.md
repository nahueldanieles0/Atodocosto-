# TODO A COSTO

Réplica de una tienda de electrodomésticos hecha como **trabajo práctico**.
Es un sitio **100 % estático** (HTML + CSS + JavaScript, sin frameworks ni dependencias)
que reproduce la estructura, la estética y el contenido de una tienda online real.

> ⚠️ **Sitio de demostración.** No es una tienda real: no hay carrito funcional,
> no se procesan pagos ni envíos y ningún dato se guarda.

---

## Cambios pedidos

1. **Nombre cambiado a TODO A COSTO.**
   La marca original no aparece en ningún archivo del proyecto (se verificó con
   una búsqueda de texto en todo el repositorio). El nombre se reemplazó en el
   logotipo, el título de la página, el favicon, los textos del pie y los
   mensajes de la interfaz.

2. **Cantidad de productos reducida a la mitad.**
   Cada pestaña de cada carrusel muestra **5 productos** (el sitio original carga
   **10** por carrusel), es decir la mitad.
   En total quedaron **15 categorías × 5 productos = 75 productos**.

---

## Cómo verlo

* **Opción rápida:** abrir `index.html` con doble clic (funciona con `file://`,
  no necesita servidor).
* **Opción recomendada** (para que las rutas y las fuentes se comporten como en
  producción), desde la carpeta del proyecto:

  ```powershell
  # Con Python instalado
  python -m http.server 8000
  # Luego abrir http://localhost:8000
  ```

---

## Estructura del proyecto

```
.
├── index.html              # Página principal (cabecera, hero, secciones, pie)
├── css/
│   └── estilos.css         # Toda la hoja de estilos, comentada por secciones
├── js/
│   ├── productos.js        # Datos: 3 secciones / 15 categorías / 75 productos
│   └── main.js             # Carruseles, pestañas, buscador, menú, avisos
├── assets/
│   ├── img/                # Logos, banners, íconos, tiles y medios de pago
│   └── productos/          # 75 imágenes de producto
└── README.md
```

---

## Qué incluye la página

| Bloque | Descripción |
| --- | --- |
| Barra superior | Envíos a todo el país, accesos y WhatsApp |
| Cabecera fija | Logotipo, buscador con sugerencias, sucursales, ingreso y carrito |
| Menú principal | Categorías; en pantallas chicas se convierte en menú desplegable |
| Franja de promos | Promociones bancarias con cuotas sin interés |
| Hero | Carrusel automático de 3 banners, con flechas, puntos y pausa al pasar el mouse |
| Accesos rápidos | Chips de categorías destacadas |
| Servicios | Envíos gratis, compra segura y medios de pago |
| Tiles de categorías | 7 accesos con imagen (TV, Aires, Heladeras, Notebook, Lavado, Sommier, Cocinas) |
| Secciones de productos | 3 secciones con pestañas y carrusel horizontal de tarjetas |
| Medios de pago | Banner de cuotas y logos de tarjetas |
| Sucursales | Tres locales de ejemplo |
| Pie | Categorías, institucional, ayuda, contacto y redes |

### Contenido de las 3 secciones

| Sección | Pestañas |
| --- | --- |
| Aprovechá estas ofertas únicas | Lavado, Aires acondicionados, Smart TV, Heladeras, Termotanques |
| Regalá algo más que amor | Pequeños cocina, Cuidado personal, Bicicletas, Notebooks, Celular |
| Empezá a disfrutar al aire libre | Muebles de jardín, Camping, Herramientas, Fitness deporte, Térmicos |

---

## Detalles técnicos

* **Tipografía:** Work Sans (Google Fonts) con cadena de respaldo del sistema.
* **Paleta:** rojo `#ad160d` / `#aa182c`, texto `#343434`, grises `#5c5c5c` y
  `#6b6b6b`, fondos `#f4f4f4` y blanco.
* **Diseño responsive** con cortes en 1180 px, 980 px y 680 px. Las tarjetas pasan
  de 5 a 4, 3 y 1,75 por pantalla según el ancho.
* **Sin dependencias:** no se usa ningún framework ni librería externa.
* **Accesibilidad:** el sitio obtiene **100/100** en la auditoría de accesibilidad
  de Lighthouse (además de 100 en buenas prácticas y SEO). Incluye navegación por
  teclado en las pestañas (flechas, Inicio y Fin), textos alternativos, roles
  ARIA, foco visible y respeto por `prefers-reduced-motion`.
* **Sin funcionalidad real:** los enlaces y botones marcados con `data-demo`
  muestran un aviso aclaratorio. El contador del carrito sólo suma de forma
  visual para mostrar la interacción.

---

## Sobre los datos y las imágenes

Los nombres de productos, marcas y precios son datos **públicos** relevados del
catálogo de la tienda de referencia, y las imágenes se descargaron para que el
sitio funcione sin conexión. El contenido se usa únicamente con fines
**académicos**, para la práctica de maquetado web.

Para reemplazarlos por datos propios alcanza con editar `js/productos.js`:
cada producto es un objeto con `nombre`, `marca`, `img`, `precio`, `lista`,
`cuotasN` y `cuotasV`.
