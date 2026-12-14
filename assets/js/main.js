/* Hud- og fotterapeut Valerija Semcenko – mobilmeny, myk rulling og dialoger */
(function () {
  'use strict';

  /* ---------- Mobilmeny ---------- */
  var menuButton = document.getElementById('menyknapp');
  var mobileMenu = document.getElementById('mobilmeny');

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuButton.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
    mobileMenu.classList.toggle('hidden', !open);
    var iconOpen = menuButton.querySelector('.icon-open');
    var iconClose = menuButton.querySelector('.icon-close');
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768) setMenu(false);
    });
  }

  /* ---------- Myk rulling til ankere ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

      if (id !== 'topp') {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
  });

  /* ---------- Juridiske dialoger ---------- */
  var lastTrigger = null;

  document.querySelectorAll('[data-dialog-open]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var dialog = document.getElementById(trigger.getAttribute('data-dialog-open'));
      if (!dialog) return;
      lastTrigger = trigger;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      var closeButton = dialog.querySelector('[data-dialog-close]');
      if (closeButton) closeButton.focus();
    });
  });

  document.querySelectorAll('dialog').forEach(function (dialog) {
    dialog.querySelectorAll('[data-dialog-close]').forEach(function (button) {
      button.addEventListener('click', function () {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      });
    });

    // Lukk ved klikk utenfor innholdet (på bakgrunnen)
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog && typeof dialog.close === 'function') dialog.close();
    });

    // Esc håndteres av nettleseren; sett fokus tilbake til knappen som åpnet dialogen
    dialog.addEventListener('close', function () {
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });
  });

  /* ---------- Årstall ---------- */
  var year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(function (el) {
    if (Number(year) >= 2026) el.textContent = year;
  });
})();
