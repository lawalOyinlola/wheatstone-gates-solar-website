// Scroll reveals, parallax and count-up stats shared by every page.
// No-ops safely on pages that have none of these elements.
(function () {
  var revealed = new Set();
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  revealEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting || revealed.has(entry.target)) return;
      revealed.add(entry.target);
      var delay = parseInt(entry.target.getAttribute('data-reveal-delay') || '0', 10);
      entry.target.style.transition =
        'opacity .9s cubic-bezier(.16,1,.3,1) ' + delay + 'ms, transform .9s cubic-bezier(.16,1,.3,1) ' + delay + 'ms';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });

  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (parallaxEls.length) {
    var raf = null;
    var onScroll = function () {
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax'));
        var rect = el.parentElement.getBoundingClientRect();
        var offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        el.style.transform = 'translateY(' + (-offset).toFixed(1) + 'px)';
      });
      raf = null;
    };
    window.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(onScroll);
    }, { passive: true });
    onScroll();
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  if (counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        cio.unobserve(entry.target);
        var target = parseInt(entry.target.getAttribute('data-count'), 10);
        var start = performance.now();
        var dur = 1600;
        var tick = function (now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          entry.target.textContent = Math.round(target * eased).toLocaleString();
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }
})();
