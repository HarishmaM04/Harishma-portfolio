/* Harishma M portfolio: plain JavaScript, no libraries. */
(function () {
  'use strict';

  /* ----- Your details (edit here) ----- */
  var WHATSAPP_NUMBER = '919344319362'; // country code + number, digits only
  var WHATSAPP_MESSAGE = 'Hi Harishma, I visited your portfolio and would like to connect with you.';
  var EMAIL = 'mharishma875@gmail.com';

  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };

  /* ----- 1. Typing animation ----- */
  var roles = ['MERN Stack Developer', 'Full Stack Developer', 'Web Developer'];
  var typed = $('#typed');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typed) {
    if (reduce) { typed.textContent = roles[0]; }
    else {
      var w = 0, c = 0, deleting = false;
      (function tick() {
        var word = roles[w];
        c += deleting ? -1 : 1;
        typed.textContent = word.slice(0, c);
        var delay = deleting ? 35 : 70;
        if (!deleting && c === word.length) { deleting = true; delay = 1500; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % roles.length; delay = 350; }
        setTimeout(tick, delay);
      })();
    }
  }

  /* ----- 2. Mobile menu ----- */
  var nav = $('#nav'), links = $('#links'), btn = $('#menuBtn'), icon = $('#menuIcon use');
  function setMenu(open) {
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    icon.setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  btn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ----- 3. Scroll: sticky nav style, back-to-top, active link ----- */
  var toTop = $('#toTop');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 24);
    toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  var navLinks = $$('.links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });

    /* ----- 4. Entrance animations ----- */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ----- 5. WhatsApp link with predefined message ----- */
  var wa = $('#waLink');
  if (wa) wa.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);

  /* ----- 6. Contact form validation ----- */
  var form = $('#contactForm'), ok = $('#formOk');
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.'; },
    subject: function (v) { return v.trim().length >= 3 ? '' : 'Add a short subject.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function check(input) {
    var msg = rules[input.name](input.value);
    var field = input.closest('.field');
    field.classList.toggle('bad', !!msg);
    $('em', field).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (n) {
    var input = form.elements[n];
    input.addEventListener('blur', function () { check(input); });
    input.addEventListener('input', function () { if (input.closest('.field').classList.contains('bad')) check(input); ok.hidden = true; });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = Object.keys(rules).map(function (n) { return check(form.elements[n]); }).every(Boolean);
    if (!valid) { var bad = $('.field.bad input, .field.bad textarea', form); if (bad) bad.focus(); return; }
    var f = form.elements;
    var body = f.message.value.trim() + '\n\nFrom: ' + f.name.value.trim() + ' (' + f.email.value.trim() + ')';
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(f.subject.value.trim()) + '&body=' + encodeURIComponent(body);
    ok.hidden = false;
    form.reset();
  });
})();
