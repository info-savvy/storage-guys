/* Unit photo galleries: phones swipe; desktops click the text link. Both get clickable dots showing which picture is in view. */
(function () {
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  document.querySelectorAll('[role="group"][aria-label*="Swipe to see more"]').forEach(function (track) {
    var slides = track.children, n = slides.length; if (n < 2) return;
    var name = track.getAttribute('aria-label').split(':')[0];
    var hint = track.nextElementSibling && /Swipe for photos/.test(track.nextElementSibling.textContent) ? track.nextElementSibling : null;
    var wrap = document.createElement('div'); wrap.className = 'sg-gal';
    track.parentNode.insertBefore(wrap, track); wrap.appendChild(track);
    var bar = document.createElement('div'); bar.className = 'sg-gal__bar';
    var dots = document.createElement('div'); dots.className = 'sg-gal__dots';
    var labels = ['Diagram'].concat(Array.prototype.slice.call(slides, 1).map(function (_, i) { return 'Photo ' + (i + 1); }));
    for (var i = 0; i < n; i++) (function (i) { var d = document.createElement('button'); d.type = 'button'; d.className = 'sg-gal__dot'; d.setAttribute('aria-label', name + ': ' + labels[i]); d.addEventListener('click', function () { go(i); }); dots.appendChild(d); })(i);
    var text = document.createElement('button'); text.type = 'button'; text.className = 'sg-gal__hint';
    // On a photo, desktop shows small back/next arrows in place of the link
    var arrows = document.createElement('div'); arrows.className = 'sg-gal__arrows';
    function arrow(ch, label, step) { var a = document.createElement('button'); a.type = 'button'; a.className = 'sg-gal__arrow'; a.textContent = ch; a.setAttribute('aria-label', label + ' – ' + name); a.addEventListener('click', function () { go(at() + step); }); arrows.appendChild(a); return a; }
    var back = arrow('←', 'Previous picture', -1), fwd = arrow('→', 'Next picture', 1);
    bar.appendChild(dots); bar.appendChild(text); bar.appendChild(arrows);
    if (hint) hint.replaceWith(bar); else wrap.after(bar);
    function at() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) { track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * track.clientWidth, behavior: 'smooth' }); }
    function sync() {
      var i = at();
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      text.textContent = fine.matches ? 'Click to view photos →' : 'Swipe for photos →';
      text.disabled = !fine.matches;
      // Badges on the card ("Most booked") show on the diagram only, on every screen size
      var card = wrap.closest('article'); if (card) card.classList.toggle('sg-gal-card--photo', i > 0);
      var photo = fine.matches && i > 0;
      text.hidden = photo; arrows.hidden = !photo; fwd.disabled = i === n - 1;
      track.setAttribute('aria-label', name + ': diagram, then photos. ' + (fine.matches ? 'Use the dots or arrows below to see more.' : 'Swipe to see more.'));
    }
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
    text.addEventListener('click', function () { if (fine.matches) go(1); });
    fine.addEventListener && fine.addEventListener('change', sync);
    sync();
  });
})();
