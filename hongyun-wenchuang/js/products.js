/* ============================================================
   红韵文创 · 产品筛选 products.js
   功能：点击分类按钮筛选产品卡片（带淡入效果）
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  var bar = document.getElementById('filterBar');
  var grid = document.getElementById('prodGrid');
  if (!bar || !grid) return;

  var btns = bar.querySelectorAll('button');
  var cards = grid.querySelectorAll('.prod-card');

  bar.addEventListener('click', function (e) {
    if (e.target.tagName !== 'BUTTON') return;

    // 按钮激活态切换
    btns.forEach(function (b) { b.classList.remove('on'); });
    e.target.classList.add('on');

    var cat = e.target.getAttribute('data-cat');

    // 筛选卡片
    cards.forEach(function (card) {
      var match = (cat === 'all') || (card.getAttribute('data-cat') === cat);
      if (match) {
        card.style.display = '';
        // 重新播放淡入动画
        card.classList.remove('in');
        setTimeout(function () { card.classList.add('in'); }, 30);
      } else {
        card.style.display = 'none';
      }
    });
  });
});
