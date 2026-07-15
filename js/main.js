/* 栖光官网 · 基础交互：滚动淡入 + 风险卡出现 + FAQ 折叠 */
(function () {
  'use strict';

  var HAS_IO = 'IntersectionObserver' in window;
  var targets = document.querySelectorAll('.reveal, .risk-card');

  if (!HAS_IO) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else if (targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.2 });
    targets.forEach(function (t) { io.observe(t); });
  }

  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var ans = item.querySelector('.faq-a');
      var open = item.classList.toggle('open');
      ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0';
    });
  });

})();
