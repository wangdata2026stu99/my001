/* ============================================================
   红韵文创 · 公共脚本 main.js
   功能：导航吸顶 / Banner 轮播 / 返回顶部 / 滚动淡入 / 手风琴
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. 导航吸顶 + 返回顶部 ---------- */
  var header = document.querySelector('.header');
  var toTop = document.querySelector('.to-top');

  function onScroll() {
    var y = window.scrollY;
    if (header) {
      if (y > 60) { header.classList.add('scrolled'); }
      else { header.classList.remove('scrolled'); }
    }
    if (toTop) {
      if (y > 420) { toTop.classList.add('show'); }
      else { toTop.classList.remove('show'); }
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 2. Banner 轮播 ---------- */
  var banner = document.querySelector('.banner');
  if (banner) {
    var slides = banner.querySelectorAll('.slide');
    var dotsBox = banner.querySelector('.dots');
    var idx = 0, timer = null;

    // 生成小圆点
    for (var i = 0; i < slides.length; i++) {
      var dot = document.createElement('span');
      if (i === 0) dot.className = 'on';
      dot.setAttribute('data-i', i);
      dotsBox.appendChild(dot);
    }
    var dots = dotsBox.querySelectorAll('span');

    function go(n) {
      idx = (n + slides.length) % slides.length;
      for (var k = 0; k < slides.length; k++) {
        slides[k].classList.remove('on');
        dots[k].classList.remove('on');
      }
      slides[idx].classList.add('on');
      dots[idx].classList.add('on');
    }
    function auto() { timer = setInterval(function () { go(idx + 1); }, 4500); }
    function stop() { clearInterval(timer); }

    banner.querySelector('.prev').addEventListener('click', function () { go(idx - 1); });
    banner.querySelector('.next').addEventListener('click', function () { go(idx + 1); });
    dotsBox.addEventListener('click', function (e) {
      if (e.target.tagName === 'SPAN') { go(parseInt(e.target.getAttribute('data-i'), 10)); }
    });
    banner.addEventListener('mouseenter', stop);
    banner.addEventListener('mouseleave', auto);
    auto();
  }

  /* ---------- 3. 滚动淡入动画 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 4. 手风琴折叠面板 ---------- */
  var accItems = document.querySelectorAll('.acc-item');
  accItems.forEach(function (item) {
    var title = item.querySelector('.acc-title');
    var body = item.querySelector('.acc-body');
    title.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      accItems.forEach(function (it) {
        it.classList.remove('open');
        it.querySelector('.acc-body').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 5. 数字滚动计数器 ---------- */
  var counters = document.querySelectorAll('.counter .num b');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseInt(el.getAttribute('data-num'), 10);
        var cur = 0, step = Math.max(1, Math.ceil(target / 60));
        var t = setInterval(function () {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          el.textContent = cur;
        }, 24);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }
});
