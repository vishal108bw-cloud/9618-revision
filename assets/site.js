/* 9618 A Level Revision — shared behaviour (only the theme choice is stored) */
(function () {
  // theme toggle: persisted via localStorage (applied pre-paint by the inline head script)
  var t = document.querySelector('.theme');
  function paint(dark) {
    if (t) {
      t.textContent = dark ? '☀' : '🌙';
      t.setAttribute('aria-label', dark ? 'switch to light mode' : 'switch to dark mode');
    }
  }
  paint(document.documentElement.classList.contains('dark'));
  if (t) t.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { }
    paint(dark);
  });

  // mobile nav
  var burger = document.querySelector('.navtoggle');
  var nav = document.querySelector('.mainnav');
  if (burger && nav) burger.addEventListener('click', function () { nav.classList.toggle('open'); });

  // lightbox for visuals
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<div class="pane"><img alt=""></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  lb.addEventListener('click', function () { lb.classList.remove('open'); });
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('.vis-card');
    if (!card) return;
    var img = card.querySelector('img');
    if (!img) return;
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lb.classList.add('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
})();
