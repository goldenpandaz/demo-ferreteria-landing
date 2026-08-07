/* ==========================================================================
   COMPONENTE: Footer
   Template reutilizable. Para agregar el footer a una página nueva:
   1) Poné <div id="footer-placeholder"></div> antes de cerrar el <body>.
   2) Cargá este script ANTES de js/main.js.
   El año del copyright se completa solo (ver main.js).

   Placeholders a reemplazar por demo (buscar y reemplazar en todo el archivo):
   La Central  -> nombre corto (ej: "El Corte")
   Ferretería -> palabra antes del nombre (ej: "Barbería")
   Todo para tu obra, sin vueltas, en Pereira.               -> frase corta de footer (1 línea)
   573128622945      -> formato internacional sin signos (ej: 573128622945)
   312 862 2945     -> número formateado para mostrar (ej: 312 862 2945)
   Carrera 8 #21-40, Pereira               -> dirección corta (ciudad, barrio)
   # / #  -> links reales o "#" si el cliente no tiene
   ========================================================================== */

const FOOTER_HTML = `
<footer class="footer">
  <div class="container footer__inner">
    <div class="footer__brand">
      <span class="footer__logo-badge">
        <img src="assets/images/logo.png" alt="Logo de Ferretería La Central" width="64" height="64">
      </span>
      <p>Ferretería <strong>La Central</strong></p>
      <p class="footer__tagline">Todo para tu obra, sin vueltas, en Pereira.</p>
    </div>

    <div class="footer__col">
      <h4>Navegación</h4>
      <ul>
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#galeria">Galería</a></li>
        <li><a href="#testimonios">Testimonios</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </div>

    <div class="footer__col">
      <h4>Contacto</h4>
      <ul>
        <li><a href="https://wa.me/573128622945" target="_blank" rel="noopener">WhatsApp: 312 862 2945</a></li>
        <li>Carrera 8 #21-40, Pereira</li>
      </ul>

      <ul class="footer__social">
        <li>
          <a href="#" target="_blank" rel="noopener" aria-label="Instagram">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
        </li>
        <li>
          <a href="#" target="_blank" rel="noopener" aria-label="Facebook">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M14 8.5h-1.5c-.8 0-1.5.7-1.5 1.5v2h3l-.4 2.5H11V19"/></svg>
          </a>
        </li>
        <li>
          <a href="https://wa.me/573128622945" target="_blank" rel="noopener" aria-label="WhatsApp">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.35 0-2.6-.32-3.7-.9L3 21l1.9-5.7A8.46 8.46 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/><path fill="currentColor" stroke="none" d="M16.4 14.4c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5.1-.7-.3-1.4-.8-2-1.4-.5-.5-1-1.1-1.4-1.8-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5-.1.5-.2 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z"/></svg>
          </a>
        </li>
      </ul>
    </div>
  </div>

  <div class="footer__bottom">
    <p>&copy; <span id="footer-year"></span> Ferretería La Central. Todos los derechos reservados. Sitio por <strong>Golden Panda</strong>.</p>
  </div>
</footer>

<a href="https://wa.me/573128622945" target="_blank" rel="noopener" class="whatsapp-fab" aria-label="Escríbenos por WhatsApp">
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.35 0-2.6-.32-3.7-.9L3 21l1.9-5.7A8.46 8.46 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/><path fill="currentColor" stroke="none" d="M16.4 14.4c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5.1-.7-.3-1.4-.8-2-1.4-.5-.5-1-1.1-1.4-1.8-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5-.1.5-.2 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z"/></svg>
</a>
`;
