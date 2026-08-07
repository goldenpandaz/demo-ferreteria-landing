/* ==========================================================================
   COMPONENTE: Navbar
   Template reutilizable. Para agregar el navbar a una página nueva:
   1) Poné <div id="navbar-placeholder"></div> al principio del <body>.
   2) Cargá este script ANTES de js/main.js.
   main.js se encarga de inyectarlo y de la lógica (menú mobile, scroll).

   Placeholders a reemplazar por demo (buscar y reemplazar en todo el archivo):
   La Central  -> nombre corto para el logo (ej: "Tiburones")
   Ferretería -> palabra antes del nombre (ej: "Club", "Barbería")
   573128622945      -> número en formato internacional sin signos (ej: 573128622945)
   Cotiza por WhatsApp         -> texto del botón de WhatsApp del navbar (ej: "Reservar turno")
   ========================================================================== */

const NAVBAR_HTML = `
<nav class="navbar" id="navbar">
  <div class="container navbar__inner">
    <a href="#inicio" class="navbar__brand">
      <span class="navbar__logo-badge">
        <img src="assets/images/logo.png" alt="Logo de Ferretería La Central" width="44" height="44">
      </span>
      <span class="navbar__brand-text">Ferretería <strong>La Central</strong></span>
    </a>

    <ul class="navbar__links" id="navbar-links">
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#servicios">Servicios</a></li>
      <li><a href="#galeria">Galería</a></li>
      <li><a href="#testimonios">Testimonios</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>

    <a href="https://wa.me/573128622945" target="_blank" rel="noopener" class="btn btn--accent navbar__cta">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.35 0-2.6-.32-3.7-.9L3 21l1.9-5.7A8.46 8.46 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/><path fill="currentColor" stroke="none" d="M16.4 14.4c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5.1-.7-.3-1.4-.8-2-1.4-.5-.5-1-1.1-1.4-1.8-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5-.1.5-.2 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z"/></svg>
      Cotiza por WhatsApp
    </a>

    <button class="navbar__toggle" id="navbar-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="navbar-links">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</nav>
`;
