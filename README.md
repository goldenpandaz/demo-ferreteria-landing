# Demo — Ferretería La Central (Pereira)

Landing page de una sola página, instanciada desde `_plantilla-base` para el
rubro **ferretería**, según el cap. 6 del playbook
(`.docs/plan-de-proyecto/playbook-ventas-landing-pages.md`). HTML + CSS + JS puro, sin
frameworks ni build.

## Cómo verla

Doble clic en `index.html`. No necesita servidor ni instalar nada.

## Identidad usada

- **Nombre**: Ferretería La Central
- **Ciudad**: Pereira
- **Tagline**: "Todo para tu obra, sin vueltas, en Pereira."
- **Paleta** (`css/variables.css`, sin tocar):
  - `--color-dark`: `#1A1A1A`
  - `--color-primary` / `--color-accent`: `#D69A00` (ámbar oscuro, no el
    amarillo puro del playbook — ver nota abajo)
  - `--color-secondary`: `#3D3D3D`
  - `--color-accent-light`: `#F2B705` (amarillo puro, solo para hover/detalles)
  - `--color-bg-alt`: `#F4F4F4`
- **Tipografía**: `Oswald` (headings) + `Open Sans` (body)

### Nota sobre la paleta

El playbook (cap. 6) sugiere amarillo `#F2B705` puro como color de marca del
rubro ferretería. Ese tono es demasiado claro para texto blanco encima
(botones ilegibles), por eso `--color-primary` / `--color-accent` quedan en
un ámbar más oscuro (`#D69A00`) y el amarillo puro se reserva para
`--color-accent-light` (hover, detalles).

## Animaciones y efectos (GSAP + ScrollTrigger)

Archivos nuevos: `js/animaciones.js` (~17 KB) y `css/efectos.css` (~15 KB). Más GSAP 3.12.5 y
ScrollTrigger desde cdnjs, con `defer` y SRI. Siguen funcionando con doble clic en `index.html`
(`file://`): scripts clásicos, sin módulos ni fetch, rutas relativas.

Qué hay: titular del hero por palabras con desenfoque leve, parallax suave de foto y herramientas
(solo escritorio), CTA con brillo, títulos por palabras con máscara, reglas de medición que se
dibujan (bajo cada título, junto a la foto del hero y como "línea de proceso" en "Por qué
comprarnos"), iconos de herramientas SVG de trazo, tiles de servicios que "se ensamblan",
galería con profundidad, testimonios escalonados, barra de progreso de lectura, navbar que se oculta
al bajar y gana fondo/línea ámbar, botón flotante de WhatsApp con pulso, hover con elevación y
brillo, subrayados animados y foco visible.

### Interruptores

- `ANIMACIONES_ACTIVAS` (primera línea de `js/animaciones.js`): `false` apaga todo; la página queda
  estática y completa.
- Se apaga solo si el usuario tiene `prefers-reduced-motion`, si GSAP no carga (CDN caído) o si
  llega muy tarde. Si algo lanza un error, el script deshace todo (try/catch).
- Celular (<= 768 px) o equipo modesto: duraciones más cortas, sin desenfoque ni parallax.
- Contadores: hoy NO hay (la cifra "+15 años" es inventada). Si el cliente da cifras reales, poner
  `data-contador="15"` en el elemento y se anima solo.
- El estado oculto de `[data-reveal]` solo se aplica sin `html.anim-on` (ver `css/base.css`);
  el IntersectionObserver de `main.js` queda como respaldo.

### Otros cambios de esta revisión

- Botones ámbar: texto oscuro (el blanco daba ~2.4:1 de contraste).
- Tiles de servicios: ya no recortan el texto ("Herramientas", "Materiales de construcción").
- Celular: hero con mensaje y CTA primero, franja de confianza compacta, galería en 2 columnas,
  menos aire vertical, botón de WhatsApp más chico, texto del pie legible.
- `assets/images/galeria-2.png` pesaba 10 MB (5120x3840); se reescaló a 1400 px (~290 KB).
- SEO/accesibilidad: Open Graph + Twitter card + theme-color, enlace "Saltar al contenido",
  `aria-label` del menú que cambia, foco visible. Antes de publicar, `og:image` debe ser URL absoluta.

## Pendiente antes de vender

Esta demo tiene datos de contacto **inventados** y fotos **placeholder**.
Antes de mostrarle esto a un prospecto real hay que reemplazar:

- **WhatsApp**: `573128622945` (312 862 2945) — número falso, hay que poner
  el real del cliente.
- **Dirección**: "Carrera 8 #21-40, Pereira" — dirección inventada, hay que
  poner la real (y actualizar el embed de Google Maps en `index.html`).
- **Email de contacto**: `contacto@ferreterialacentral.com` — dominio falso,
  no existe.
- **"+15 años sirviendo al barrio"** (franja de confianza) — cifra inventada
  para la demo, hay que poner los años reales del negocio del cliente.
- **Fotos**: TODAS las imágenes de `assets/images/` (`hero.png`,
  `galeria-1.png`...`galeria-5.png`, `logo.png`, `favicon.png`,
  `testimonio-1.png`...`testimonio-3.png`) son copias del mockup de pandas de
  la agencia Golden Panda (`.docs/Muckups.png`) — mascota de la agencia, cero
  relación con el rubro ferretería. Es un placeholder deliberado; hay que
  reemplazarlas por fotos reales del local/productos del cliente o por
  imágenes generadas por IA usando los prompts del cap. 6 del playbook antes
  de presentar esta demo. La foto del hero en particular ahora se ve grande
  y recortada (no es fondo difuso), así que conviene que sea una imagen
  nítida del local o de un producto destacado, no una imagen genérica.
- **Testimonios**: los 3 nombres y quotes de la sección Testimonios son
  ficticios (Jhon Fredy Zapata, Luz Marina Restrepo, Carlos Andrés Gómez) —
  reemplazar por reseñas reales del cliente cuando estén disponibles (cap. 12
  del playbook).

## Estructura

```
index.html              -> landing de una sola página, 9 secciones
css/
  variables.css         -> paleta y tipografía de esta demo (sin tocar)
  reset.css              -> normalización de navegadores (sin tocar)
  base.css               -> tipografía global, .section, .eyebrow, .section-heading
  components.css         -> botones, cards (testimonios), badge, carrusel, lightbox, WhatsApp FAB
  layout.css              -> navbar y footer (sin cambios respecto a la ronda anterior)
  sections.css            -> hero, franja de confianza, tiles, galería,
                             lista de beneficios, cta-banner, testimonios, contacto
js/
  components/
    navbar.js             -> template del navbar con datos de Ferretería La Central
    footer.js              -> template del footer con datos de Ferretería La Central
  main.js                 -> sin modificar respecto a la plantilla base
assets/
  images/                 -> 11 imágenes, todas el mockup de pandas (ver "Pendiente antes de vender")
```

## Secciones (en orden)

Navbar → **Hero** (bloque sólido + foto enmarcada) → **Franja de confianza**
(domicilios, antigüedad, marcas) → **Servicios** (tiles grandes de color) →
Galería → **Beneficios** (lista numerada "Por qué comprarnos") → CTA
intermedio → Testimonios → Mapa + Contacto (con formulario) → Footer.

El formulario de contacto usa `action="mailto:..."` (sin backend); si el
cliente real quiere algo más prolijo, se conecta a Formspree o Web3Forms en
la entrega.

## Íconos

Sin emojis: todos los íconos son SVG en línea, trazo simple estilo
Lucide/Feather, coloreados con `currentColor`.

## Dirección visual — rediseño completo (ronda 2)

La primera pasada "industrial" del cliente quedó **rechazada**: solo había
sacado bordes redondeados y sombras difusas sin sumar ningún interés visual
real (cards blancas chicas, hero con imagen de fondo genérica, todo plano).
Esta ronda repiensa el hero, Servicios y la jerarquía tipográfica desde cero,
manteniendo la paleta ya aprobada (`variables.css` intacto) y el copy real
del cliente (categorías, testimonios, contacto).

Dirección: **boutique de herramientas** — pensada como una marca premium de
ferretería/herramientas (tipo Homecenter/Sodimac pero con más carácter, o
una marca de herramientas como DeWalt/Stanley: bloques ámbar y negro, no
"industrial gris aburrido"). Los recursos concretos:

- **Hero de bloque de color sólido, no imagen de fondo difusa**
  (`.hero` en `css/sections.css`): el hero ahora es `var(--color-dark)`
  sólido con una trama de líneas casi invisible de textura, tipografía
  Oswald **enorme y en mayúsculas** (`clamp(2.9rem, ..., 5.6rem)`, antes
  tope 4rem) y la foto del local va aparte, en un recuadro definido
  (`.hero__photo`, `aspect-ratio: 4/5`) con marco blanco y una **sombra dura
  desplazada sin blur** (`box-shadow: 18px 18px 0 var(--color-brand-accent)`)
  — técnica gráfica tipo "sticker"/cartel, no una sombra de card genérica.
  Es el mismo recurso de marco que se reutiliza en `.contact__map` para dar
  coherencia visual entre secciones.
- **Franja de confianza** (`.trust-strip`, sección nueva sin `id` porque no
  está linkeada en el navbar): barra ámbar de alto contraste entre el hero y
  Servicios, con 3 puntos cortos ("Domicilios el mismo día", "+15 años
  sirviendo al barrio", "Marcas nacionales e importadas"). Las palabras clave
  van en un chip `var(--color-dark)` sobre fondo ámbar para un golpe de
  contraste extra dentro de la misma línea.
- **Servicios como tiles grandes de color** (`.tiles-grid` / `.tile` en
  `css/sections.css`, reemplaza las cards blancas chicas de antes): grid de
  tiles cuadrados (`aspect-ratio: 1/1`), ícono grande + nombre de categoría
  en mayúsculas, con **fondo de color sólido que rota** entre
  `var(--color-dark)`, `var(--color-primary)` (ámbar) y
  `var(--color-secondary)` (gris oscuro). En los tiles ámbar el texto va en
  `var(--color-dark)` (no blanco): además de dar mejor contraste que blanco
  sobre ámbar, es la combinación clásica ámbar/negro de marcas de
  herramientas reales (DeWalt, Caterpillar), lo que refuerza justamente la
  identidad "boutique de herramientas" pedida.
- **Beneficios como lista numerada** (`.benefits-list` en
  `css/sections.css`, reemplaza la segunda grilla de cards): filas con
  números grandes `01`–`04` en ámbar y líneas divisorias gruesas, en vez de
  repetir el mismo patrón de card que ya usan los Testimonios — variedad real
  de layout entre secciones, no solo repintado del mismo componente.
- **CTA intermedio en bloque sólido**: `var(--color-dark)` liso (antes
  degradé difuso `--gradient-dark`), texto a la izquierda + botón a la
  derecha en una sola línea en desktop, para más punch y menos "banner
  genérico centrado".
- **Escala tipográfica general subida**: `h2` global pasa de `--fs-xl`
  (tope ~2.8rem) a `--fs-2xl` (tope ~4rem) y ahora va en mayúsculas
  (`css/base.css`), el `.eyebrow` es más grosso (`font-weight: 700`,
  `letter-spacing` más ancho) y suma una barrita de acento (`::before`) en
  vez de ser solo texto chico de color. Los botones (`.btn` en
  `components.css`) suman más padding (`--space-md/--space-xl`) para tener
  más presencia como bloque, no solo como link con fondo.
- **Se mantiene** del intento anterior lo que sí funcionaba como base:
  `border-radius: 0` en todo el sitio, el patrón de grilla tipo plano técnico
  en Servicios (`.section--blueprint`), y los íconos SVG en línea sin
  emojis.

Archivos tocados en esta ronda: `index.html` (hero, franja de confianza y
Servicios reescritos desde cero; Beneficios y CTA intermedio
reestructurados), `css/base.css`, `css/components.css`, `css/sections.css`.
`css/variables.css`, `css/reset.css` y `css/layout.css` quedaron intactos;
`js/components/navbar.js` y `js/components/footer.js` tampoco cambiaron
porque los `id` de sección (`#inicio`, `#servicios`, `#galeria`,
`#testimonios`, `#contacto`) son los mismos de antes.
