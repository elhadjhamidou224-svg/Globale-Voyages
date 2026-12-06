/* Globale Voyages & Services — interactions */
(function () {
  var WA = '224624300842';
  var MAIL = 'globalesvoyagesgn@gmail.com';

  // Menu mobile
  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mobile-nav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    mnav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mnav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Visionneuse d'affiches
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbClose = lb.querySelector('button');
    var lastFocus = null;
    var close = function () {
      lb.classList.remove('open');
      lbImg.removeAttribute('src');
      if (lastFocus) lastFocus.focus();
    };
    document.querySelectorAll('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        lastFocus = b;
        lbImg.src = b.getAttribute('data-zoom');
        lbImg.alt = b.getAttribute('data-alt') || '';
        lb.classList.add('open');
        lbClose.focus();
      });
    });
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // Liens « demander » qui préremplissent le formulaire
  var typeSel = document.getElementById('f-type');
  document.querySelectorAll('[data-type]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeSel) typeSel.value = a.getAttribute('data-type');
      update();
    });
  });

  // Formulaire : construit un message WhatsApp / e-mail
  var form = document.getElementById('contact-form');
  var waBtn = document.getElementById('send-wa');
  var mailBtn = document.getElementById('send-mail');
  var err = document.getElementById('form-err');
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function body() {
    var lines = ['Bonjour Globale Voyages & Services,'];
    if (val('f-nom')) lines.push('Je suis ' + val('f-nom') + '.');
    lines.push('Ma demande : ' + (val('f-type') || 'Renseignement') + '.');
    if (val('f-msg')) lines.push(val('f-msg'));
    if (val('f-tel')) lines.push('Mon numéro : ' + val('f-tel'));
    return lines.join('\n');
  }
  function update() {
    if (!waBtn) return;
    var b = body();
    waBtn.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(b);
    mailBtn.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Demande : ' + (val('f-type') || 'Renseignement')) + '&body=' + encodeURIComponent(b);
  }
  if (form) {
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    var guard = function (e) {
      var ok = document.getElementById('f-consent').checked && val('f-nom');
      if (!ok) {
        e.preventDefault();
        err.classList.add('show');
        err.focus();
      } else {
        err.classList.remove('show');
      }
    };
    waBtn.addEventListener('click', guard);
    mailBtn.addEventListener('click', guard);
    update();
  }

  // Année du pied de page
  document.querySelectorAll('[data-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });
})();
