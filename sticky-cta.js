(function () {
  var sticky = document.querySelector('.mobile-sticky');
  if (!sticky) return;

  var heroCta = document.querySelector('.hero .text-link, .hero-actions .text-link, .hero a.text-link');
  var form = document.querySelector('#anfrage, .form-card, form.lead-form');
  var heroCtaVisible = true;
  var formVisible = false;
  var formFocused = false;

  function sync() {
    var show = !heroCtaVisible && !formVisible && !formFocused;
    sticky.classList.toggle('is-visible', show);
  }

  if (!heroCta || !('IntersectionObserver' in window)) {
    heroCtaVisible = false;
    sync();
  } else {
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        heroCtaVisible = entry.isIntersecting;
        sync();
      });
    }, { threshold: 0 });
    heroObserver.observe(heroCta);
  }

  if (form && 'IntersectionObserver' in window) {
    var formObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        formVisible = entry.isIntersecting;
        sync();
      });
    }, { threshold: 0 });
    formObserver.observe(form);
  }

  document.addEventListener('focusin', function (event) {
    if (form && form.contains(event.target)) {
      formFocused = true;
      sync();
    }
  });
  document.addEventListener('focusout', function () {
    window.setTimeout(function () {
      formFocused = !!(form && form.contains(document.activeElement));
      sync();
    }, 0);
  });
})();
