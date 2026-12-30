/* Phone and tablet menu: the hamburger opens a panel built from the desktop menu, so both always match. */
(function () {
  var btn = document.querySelector('.sg-burger'), nav = document.querySelector('nav.sg-nav-legacy');
  if (!btn || !nav) return;
  var header = btn.closest('header');
  var panel = document.createElement('div'); panel.className = 'sg-mnav'; panel.id = 'sg-mnav'; panel.hidden = true;
  var list = document.createElement('nav'); list.setAttribute('aria-label', 'Main');
  Array.prototype.forEach.call(nav.children, function (item) {
    if (item.tagName === 'A') { var a = item.cloneNode(true); a.removeAttribute('style'); a.className = 'sg-mnav__link'; list.appendChild(a); return; }
    var head = item.querySelector('button'), sub = item.querySelectorAll('.sg-dd__panel a');
    var g = document.createElement('div'); g.className = 'sg-mnav__group';
    var label = document.createElement('p'); label.className = 'sg-mnav__label'; label.textContent = head ? head.textContent.trim() : '';
    g.appendChild(label);
    Array.prototype.forEach.call(sub, function (s) { var a = s.cloneNode(true); a.className = 'sg-mnav__link sg-mnav__link--sub'; g.appendChild(a); });
    list.appendChild(g);
  });
  panel.appendChild(list);
  var actions = document.createElement('div'); actions.className = 'sg-mnav__actions';
  actions.innerHTML = '<a class="sg-mnav__btn sg-mnav__btn--wa" href="https://wa.me/27653458145">WhatsApp us</a><a class="sg-mnav__btn" href="tel:+27653458145">Call 065 345 8145</a>';
  panel.appendChild(actions);
  header.appendChild(panel);
  btn.setAttribute('aria-controls', 'sg-mnav');
  function set(open) {
    panel.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); header.classList.toggle('sg-menu-open', open);
  }
  btn.addEventListener('click', function () { set(panel.hidden); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!panel.hidden && !header.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });
  window.matchMedia('(min-width: 1000px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
