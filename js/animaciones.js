/* ============================================================
   ANIMACIONES — GSAP 3.12.5 + ScrollTrigger (scripts con defer en index.html)
   Interruptor: pon false para desactivar todo; la página queda
   estática y completa, igual que antes.
   Reglas de seguridad:
   - El estado oculto lo pone este script (inline) y solo si GSAP cargó
     y el usuario no pidió menos movimiento.
   - Si algo falla, se deshace todo (catch al final).
   - Funciona abriendo index.html con doble clic (file://): sin módulos,
     sin fetch, rutas relativas.
   ============================================================ */
const ANIMACIONES_ACTIVAS = true;

(function () {
  'use strict';
  if (!ANIMACIONES_ACTIVAS) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // todo visible, sin animar
  if (!window.gsap || !window.ScrollTrigger) return;                           // CDN caído: sin animaciones
  if (performance.now() > 8000) return;                                        // CDN llegó tarde: no re-animar

  function iniciar() {
    const root = document.documentElement;
    const mobile = window.matchMedia('(max-width: 768px)').matches;
    const conn = navigator.connection || {};
    const lowEnd = !!conn.saveData ||
      (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
    const lite = mobile || lowEnd;             // sin desenfoque ni parallax
    const D = mobile ? 0.72 : 1;               // duraciones más cortas en celular

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const $ = (s, c) => (c || document).querySelector(s);
    const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
    const touched = new Set();                 // para restaurar todo si algo falla
    const undo = [];                           // funciones que revierten el DOM tocado
    const CLEAR = 'transform,opacity,willChange,filter,clipPath,transformOrigin,--d,--p,--s';
    const START = 'clamp(top 88%)';            // clamp: nunca queda fuera de alcance al final de la página

    /* Revela elementos (desde -> hasta) una sola vez; el estado inicial lo pone GSAP */
    function reveal(targets, from, to, trigger, opts) {
      const els = gsap.utils.toArray(targets);
      if (!els.length) return null;
      opts = opts || {};
      els.forEach(e => { touched.add(e); e.style.transition = 'none'; });
      return gsap.fromTo(els, from, Object.assign({
        duration: 0.9 * D, ease: 'power3.out', overwrite: 'auto'
      }, to, {
        scrollTrigger: { trigger: trigger || els[0], start: opts.start || START, once: true },
        onStart() { els.forEach(e => { e.style.willChange = 'transform, opacity'; }); },
        onComplete() {
          gsap.set(els, { clearProps: CLEAR });
          els.forEach(e => { e.style.transition = ''; });
        }
      }));
    }

    /* Parte un texto en palabras. mask: cada palabra dentro de una máscara (entrada firme, tipo letrero) */
    function palabras(el, mask) {
      const orig = el.innerHTML;
      undo.push(() => { el.innerHTML = orig; });
      const out = [];
      const wrap = (txt, host) => {
        txt.split(/\s+/).filter(Boolean).forEach((w, i, arr) => {
          const word = document.createElement('span');
          word.className = mask ? 'sp-w' : 'hw';
          word.textContent = w;
          if (mask) {
            const m = document.createElement('span');
            m.className = 'sp-m';
            m.appendChild(word);
            host.appendChild(m);
          } else host.appendChild(word);
          if (i < arr.length - 1) host.appendChild(document.createTextNode(' '));
          out.push(word);
          touched.add(word);
        });
      };
      Array.from(el.childNodes).forEach(n => {
        if (n.nodeType === 3 && n.textContent.trim()) {
          const line = document.createElement('span');
          line.className = 'hero__line';
          wrap(n.textContent, line);
          el.replaceChild(line, n);
        } else if (n.nodeType === 1) {
          const t = n.textContent;
          n.textContent = '';
          n.classList.add('hero__line');
          wrap(t, n);
        }
      });
      return out;
    }

    function titulo(el, trigger) {
      if (!el) return;
      // En títulos simples (un solo nodo de texto) no hay clases de línea
      const w = palabras(el, true);
      $$('.hero__line', el).forEach(l => l.classList.remove('hero__line'));
      reveal(w, { yPercent: 118 }, { yPercent: 0, duration: 0.85 * D, stagger: 0.07, ease: 'power4.out' }, trigger || el);
    }

    /* Dibujo de trazos SVG (stroke-dashoffset): líneas de plano */
    function trazos(shapes) {
      return shapes.filter(s => { try { return s.getTotalLength() > 0; } catch (e) { return false; } }).map(s => {
        const len = Math.ceil(s.getTotalLength());
        s.style.strokeDasharray = len;
        s.style.strokeDashoffset = len;
        touched.add(s);
        return s;
      });
    }
    function dibujar(items, trigger, dur) {
      if (!items.length) return;
      gsap.to(items, {
        strokeDashoffset: 0, duration: dur * D, ease: 'power2.inOut', stagger: 0.08,
        scrollTrigger: { trigger, start: START, once: true },
        onComplete() { gsap.set(items, { clearProps: 'strokeDasharray,strokeDashoffset' }); }
      });
    }

    /* Brillo periódico del CTA mientras su sección se ve */
    function brillo(btn, trigger) {
      if (!btn) return;
      ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', onToggle: s => btn.classList.toggle('is-shining', s.isActive) });
    }

    /* ---------- Hero ---------- */
    function hero() {
      const sec = $('.hero'); if (!sec) return;
      const badge = $('.badge', sec), h1 = $('.hero__title', sec), lead = $('.hero__lead', sec);
      const btns = $$('.hero__actions .btn', sec), photo = $('.hero__photo', sec), img = $('.hero__frame img', sec);
      const tools = $$('.hero__tool', sec);
      const words = h1 ? palabras(h1, false) : [];
      const all = [badge, lead, photo].concat(btns, words).filter(Boolean);
      all.forEach(e => { touched.add(e); e.style.transition = 'none'; });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1,
        onComplete() { gsap.set(all, { clearProps: CLEAR }); all.forEach(e => { e.style.transition = ''; }); } });
      if (badge) tl.fromTo(badge, { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 * D }, 0);
      const wFrom = { y: lite ? 34 : 52, opacity: 0 }, wTo = { y: 0, opacity: 1, duration: 0.8 * D, stagger: 0.09 };
      if (!lite) { wFrom.filter = 'blur(8px)'; wTo.filter = 'blur(0px)'; }
      if (words.length) tl.fromTo(words, wFrom, wTo, 0.15);
      const tEnd = 0.15 + 0.09 * words.length;
      if (lead) tl.fromTo(lead, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 * D }, tEnd - 0.2);
      if (btns.length) tl.fromTo(btns, { y: 22, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.7 * D, stagger: 0.12, ease: 'back.out(1.6)' }, tEnd);
      if (photo) {
        tl.fromTo(photo, { y: 56, opacity: 0, scale: 0.94, '--s': 0 }, { y: 0, opacity: 1, scale: 1, '--s': 1, duration: 1.1 * D }, 0.2);
        tl.fromTo(photo, { '--d': 0 }, { '--d': 1, duration: 1.3 * D, ease: 'power2.inOut', overwrite: false }, 0.7);
      }
      const tr = trazos(tools.flatMap(t => $$('path, rect, circle', t)));
      if (tr.length) tl.to(tr, { strokeDashoffset: 0, duration: 1.8 * D, stagger: 0.12, ease: 'power2.inOut',
        onComplete() { gsap.set(tr, { clearProps: 'strokeDasharray,strokeDashoffset' }); } }, 0.3);
      brillo($('.btn--accent', sec), sec);

      // Parallax suave (solo escritorio): foto, herramientas
      if (!lite) {
        if (img) gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.6 } });
        tools.forEach((t, i) => {
          touched.add(t);
          gsap.fromTo(t, { y: 0 }, { y: (i % 2 ? -1 : 1) * (50 + i * 18), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.8 } });
        });
      }
    }

    /* ---------- Secciones ---------- */
    function franja() {
      const s = $('.trust-strip'); if (!s) return;
      const items = $$('.trust-strip__item', s);
      reveal(items, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.8 * D }, s);
      dibujar(trazos($$('svg path, svg circle, svg rect', s)), s, 1.2);
    }

    function encabezados() {
      $$('.section-heading').forEach(h => {
        const eb = $('.eyebrow', h), p = $('p', h);
        touched.add(h);
        gsap.fromTo(h, { '--d': 0 }, { '--d': 1, duration: 1.1 * D, ease: 'power2.inOut',
          scrollTrigger: { trigger: h, start: START, once: true }, onComplete() { gsap.set(h, { clearProps: '--d' }); } });
        reveal(eb, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 * D }, h);
        titulo($('h2', h), h);
        reveal(p, { y: 16, opacity: 0 }, { y: 0, opacity: 1, delay: 0.3 }, h);
      });
    }

    function servicios() {
      const grid = $('.tiles-grid'); if (!grid) return;
      const tiles = $$('.tile', grid);
      tiles.forEach(t => { t.style.transformOrigin = '50% 100%'; });
      // Las piezas "se ensamblan": entran desde lados alternos, giran un poco y encajan
      reveal(tiles, { y: lite ? 44 : 70, x: i => (i % 2 ? 1 : -1) * (lite ? 14 : 40), rotation: i => (i % 2 ? 1 : -1) * (lite ? 2 : 4), scale: 0.92, opacity: 0 },
        { y: 0, x: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.85 * D, stagger: 0.1, ease: 'back.out(1.25)' }, grid, { start: 'clamp(top 82%)' });
      reveal($$('.tile h3, .tile p', grid), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 * D, stagger: 0.04, delay: 0.35 }, grid, { start: 'clamp(top 82%)' });
      dibujar(trazos($$('.tile__icon path, .tile__icon rect, .tile__icon circle', grid)), grid, 1.3);
    }

    function galeria() {
      const sec = $('#galeria'); if (!sec) return;
      $$('.gallery__item', sec).forEach((it, i) => {
        const d = (i % 3) * 0.1;
        reveal(it, { y: 60, opacity: 0, scale: 0.94, clipPath: 'inset(0% 0% 100% 0%)' },
          { y: 0, opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05 * D, delay: d, ease: 'power3.out' }, it);
        const im = $('img', it);
        if (im && !lite) {
          touched.add(im);
          gsap.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
        }
      });
    }

    function beneficios() {
      const list = $('.benefits-list'); if (!list) return;
      touched.add(list);
      // Regla vertical: aparece y la línea ámbar se rellena con el scroll (línea de proceso)
      gsap.fromTo(list, { '--d': 0 }, { '--d': 1, duration: 1.2 * D, ease: 'power2.inOut', scrollTrigger: { trigger: list, start: 'clamp(top 85%)', once: true } });
      gsap.fromTo(list, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
      $$('.benefits-list__item', list).forEach(it => {
        reveal(it, { x: lite ? 0 : -36, y: lite ? 20 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.85 * D }, it, { start: 'clamp(top 90%)' });
        reveal($('.benefits-list__index', it), { scale: 0.5, opacity: 0, transformOrigin: '0% 50%' }, { scale: 1, opacity: 1, duration: 0.7 * D, delay: 0.1, ease: 'back.out(2)' }, it, { start: 'clamp(top 90%)' });
      });
    }

    function cta() {
      const s = $('.cta-banner'); if (!s) return;
      titulo($('h2', s), s);
      reveal($('p', s), { y: 16, opacity: 0 }, { y: 0, opacity: 1, delay: 0.3 }, s);
      const b = $('.btn', s);
      reveal(b, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, delay: 0.4, ease: 'back.out(1.7)' }, s);
      brillo(b, s);
    }

    function testimonios() {
      const sec = $('#testimonios'); if (!sec) return;
      const cards = $$('.testimonial', sec);
      reveal(cards, { y: 54, opacity: 0, rotation: i => (i % 2 ? 1.5 : -1.5) }, { y: 0, opacity: 1, rotation: 0, stagger: 0.14, duration: 0.95 * D }, $('.cards-grid', sec), { start: 'clamp(top 85%)' });
      reveal($$('.testimonial__quote-icon', sec), { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, stagger: 0.14, delay: 0.3, duration: 0.7 * D, ease: 'back.out(2.2)' }, $('.cards-grid', sec), { start: 'clamp(top 85%)' });
      reveal($$('.testimonial__author', sec), { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, delay: 0.5, duration: 0.6 * D }, $('.cards-grid', sec), { start: 'clamp(top 85%)' });
    }

    function contacto() {
      const sec = $('#contacto'); if (!sec) return;
      const left = $('.contact > div', sec), form = $('.form', sec);
      reveal(left, { x: lite ? 0 : -44, y: lite ? 30 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.95 * D }, left);
      reveal(form, { x: lite ? 0 : 44, y: lite ? 30 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.95 * D, delay: 0.1 }, form);
      reveal($$('.contact__info li', sec), { x: -16, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1, delay: 0.35, duration: 0.6 * D }, left);
    }

    function pie() {
      const f = $('.footer'); if (!f) return;
      reveal($$('.footer__brand, .footer__col', f), { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8 * D }, f, { start: 'clamp(top 94%)' });
    }

    /* Contadores: solo para elementos con data-contador="NUMERO" (hoy no hay cifras reales, así que no se usa) */
    function contadores() {
      $$('[data-contador]').forEach(el => {
        const fin = parseFloat(el.dataset.contador), txt = el.textContent;
        if (isNaN(fin)) return;
        const o = { v: 0 };
        el.textContent = '0';
        undo.push(() => { el.textContent = txt; });
        gsap.to(o, { v: fin, duration: 1.6 * D, ease: 'power2.out', scrollTrigger: { trigger: el, start: START, once: true },
          onUpdate() { el.textContent = Math.round(o.v).toLocaleString('es-CO'); },
          onComplete() { el.textContent = txt; } });
      });
    }

    /* ---------- Navegación, progreso y WhatsApp ---------- */
    function navegacion() {
      const nav = $('#navbar'); if (!nav) return;
      const links = $('#navbar-links');
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate(self) {
          const y = self.scroll();
          const abierto = (links && links.classList.contains('is-open')) || nav.contains(document.activeElement);
          if (y < 240 || abierto || self.direction === -1) nav.classList.remove('is-hidden');
          else if (self.direction === 1) nav.classList.add('is-hidden');
        }
      });
      undo.push(() => nav.classList.remove('is-hidden'));
    }

    function progreso() {
      const bar = document.createElement('div');
      bar.className = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
      undo.push(() => bar.remove());
      gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
    }

    function whatsapp() {
      const fab = $('.whatsapp-fab'); if (!fab) return;
      reveal(fab, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 * D, delay: 1.4, ease: 'back.out(2.4)' }, document.body, { start: 'top top' });
    }

    /* ---------- Arranque con red de seguridad ---------- */
    let rt = 0;
    const refrescar = ms => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), ms || 150); };
    let lastW = innerWidth;
    const onSize = () => { if (innerWidth !== lastW) { lastW = innerWidth; refrescar(250); } };   // ignora la barra de URL (solo cambia el alto)

    root.classList.add('anim-on');
    try {
      hero(); franja(); encabezados(); servicios(); galeria(); beneficios(); cta(); testimonios(); contacto(); pie(); contadores();
      navegacion(); progreso(); whatsapp();
      if (document.readyState === 'complete') refrescar(100);
      else window.addEventListener('load', () => refrescar(100), { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => refrescar(50));
      $$('img').forEach(i => { if (!i.complete) i.addEventListener('load', () => refrescar(200), { once: true }); });
      window.addEventListener('resize', onSize, { passive: true });
    } catch (err) {
      // Si algo falla se deshace todo y vuelve la página estática, con todo visible
      window.removeEventListener('resize', onSize);
      root.classList.remove('anim-on');
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.globalTimeline.clear();
      touched.forEach(e => {
        try { gsap.set(e, { clearProps: CLEAR + ',strokeDasharray,strokeDashoffset' }); e.style.transition = ''; } catch (x) { /* ignora */ }
      });
      undo.forEach(f => { try { f(); } catch (x) { /* ignora */ } });
      $$('.is-shining').forEach(e => e.classList.remove('is-shining'));
      console.warn('[animaciones] desactivadas por error:', err);
    }
  }

  // Los componentes (navbar/footer) los inyecta main.js en DOMContentLoaded; este listener se registra después y corre después
  if (document.readyState === 'complete' || document.getElementById('navbar')) iniciar();
  else document.addEventListener('DOMContentLoaded', iniciar, { once: true });
})();
