(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  var header = document.querySelector('.site-header');
  var hero = document.querySelector('.salon-hero');
  if (header && hero) {
    header.classList.add('site-header--on-hero');
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (reduce || !fine) return;

  document.querySelectorAll('[data-float]').forEach(function (stack) {
    var cards = stack.querySelectorAll('[data-float-card]');
    stack.addEventListener('pointermove', function (e) {
      var r = stack.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      stack.style.setProperty('--fx-x', x.toFixed(4));
      stack.style.setProperty('--fx-y', y.toFixed(4));
      cards.forEach(function (card, i) {
        var d = (i - (cards.length - 1) / 2) * 0.35;
        card.style.setProperty('--tilt-y', ((x + d) * 10).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-x', ((y * -6)).toFixed(2) + 'deg');
        card.style.setProperty('--lift-z', (24 + i * 18 + Math.abs(x) * 12).toFixed(0) + 'px');
      });
    });
    stack.addEventListener('pointerleave', function () {
      stack.style.removeProperty('--fx-x');
      stack.style.removeProperty('--fx-y');
      cards.forEach(function (card) {
        card.style.removeProperty('--tilt-y');
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--lift-z');
      });
    });
  });
})();