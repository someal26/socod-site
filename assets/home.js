// Socod landing page: the lock example and the first-goal helper. Runs on the page only: no network, no storage.
(function () {
  var $ = function (id) { return document.getElementById(id); }, d = $('demo');
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, GOAL = 1000, n = 0, timer = 0;
  function show() {
    var done = n >= GOAL, on = Math.floor(n / GOAL * 10);
    $('d-n').textContent = n; $('d-l').textContent = done ? '✓' : GOAL - n; $('d-g').textContent = done ? d.dataset.done : d.dataset.goal;
    [].forEach.call($('d-b').children, function (b, i) { b.className = i < on ? 'on' : ''; });
    d.style.setProperty('--p', n / GOAL);
    if (d.classList.contains('open') !== done) { d.classList.toggle('open', done); $('d-st').textContent = done ? d.dataset.open : d.dataset.locked; $('d-go').textContent = done ? d.dataset.again : d.dataset.walk; $('d-go').disabled = false; }
  }
  if (d) $('d-go').addEventListener('click', function () {
    clearInterval(timer);
    if (n >= GOAL) { n = 0; show(); return; }
    if (calm) { n = GOAL; show(); return; }
    this.disabled = true;
    timer = setInterval(function () { n = Math.min(GOAL, n + 20); show(); if (n >= GOAL) clearInterval(timer); }, 55);
  });
  var g = $('g-p');
  if (g) g.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(g.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var s = b.dataset.min * 100; $('g-n').textContent = s; $('g-t').textContent = b.dataset.t + ' ' + $('g-t').dataset.about.replace('{s}', s);
  });
})();
