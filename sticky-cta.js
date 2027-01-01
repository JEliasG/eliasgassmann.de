(function () {
  var sticky = document.querySelector('.mobile-sticky');
  if (!sticky) return;

  var heroCta = document.querySelector('.hero .text-link, .hero-actions .text-link, .hero a.text-link');
  if (!heroCta || !('IntersectionObserver' in window)) {
    sticky.classList.add('is-visible');
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      sticky.classList.toggle('is-visible', !entry.isIntersecting);
    });
  }, { threshold: 0 });

  observer.observe(heroCta);
})();
