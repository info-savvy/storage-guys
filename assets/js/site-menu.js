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
    // A group (Storage) is collapsed; tapping its name shows the pages under it
    var g = document.createElement('div'); g.className = 'sg-mnav__group';
    var subId = 'sg-mnav-sub-' + list.children.length;
    var label = document.createElement('button'); label.type = 'button'; label.className = 'sg-mnav__label';
    label.setAttribute('aria-expanded', 'false'); label.setAttribute('aria-controls', subId);
    label.innerHTML = '<span></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    label.firstChild.textContent = head ? head.textContent.trim() : '';
    var box = document.createElement('div'); box.className = 'sg-mnav__sub'; box.id = subId; box.hidden = true;
    Array.prototype.forEach.call(sub, function (s) { var a = s.cloneNode(true); a.className = 'sg-mnav__link sg-mnav__link--sub'; box.appendChild(a); });
    label.addEventListener('click', function () { var open = box.hidden; box.hidden = !open; label.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    g.appendChild(label); g.appendChild(box);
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
    if (!open) panel.querySelectorAll('.sg-mnav__sub').forEach(function (b) { b.hidden = true; b.previousElementSibling.setAttribute('aria-expanded', 'false'); });
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); header.classList.toggle('sg-menu-open', open);
  }
  btn.addEventListener('click', function () { set(panel.hidden); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!panel.hidden && !header.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });
  window.matchMedia('(min-width: 1000px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
