// 十年成果的數字：捲動到畫面時從 0 跑到目標值（偏好減少動態時直接顯示）
(function () {
  var nums = document.querySelectorAll('[data-count]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  function run(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var start = null;
    var duration = 1400;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.6 });

  nums.forEach(function (el) { io.observe(el); });
})();

// 選身分找專案：點身分按鈕，只留下相關的專案（沒有 JS 時全部顯示）
(function () {
  var buttons = document.querySelectorAll('.finder__tabs button');
  var rows = document.querySelectorAll('.finder__list li');
  var count = document.querySelector('.finder__count');

  function pick(btn) {
    var who = btn.getAttribute('data-who');
    var shown = 0;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    rows.forEach(function (row) {
      var match = who === 'all' || row.getAttribute('data-for').split(' ').indexOf(who) !== -1;
      row.hidden = !match;
      if (match) shown++;
    });
    count.textContent = who === 'all' ? '' : '「' + btn.textContent + '」有 ' + shown + ' 個相關項目';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () { pick(btn); });
  });
})();
