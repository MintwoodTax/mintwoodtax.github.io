/* Mintwood Tax Advisors: scroll reveal and mobile nav state. Nothing else. */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', nav.classList.contains('is-open') ? 'true' : 'false');
    });
  }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !('IntersectionObserver' in window)) return;

  var els = [].slice.call(document.querySelectorAll('.section > .wrap > *, .section > .wrap .grid > *, .steps > *'));
  els.forEach(function (e, i) {
    e.classList.add('reveal');
    e.style.transitionDelay = (Math.min(i % 6, 4) * 45) + 'ms';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  els.forEach(function (e) { io.observe(e); });
})();
