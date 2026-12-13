/* ============================================================
   红韵文创 · 数据可视化 chart.js
   使用原生 Canvas 绘制"近五年红色文创销售额"柱状图 + 折线趋势
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  var canvas = document.getElementById('salesChart');
  if (!canvas) return;

  var years = ['2021', '2022', '2023', '2024', '2025'];
  var sales = [320, 465, 610, 820, 1050];      // 销售额（万元）
  var growth = [0, 45, 31, 34, 28];            // 同比增长（%）

  var dpr = window.devicePixelRatio || 1;
  var W = canvas.clientWidth, H = canvas.clientHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  var ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  var padL = 50, padR = 50, padT = 30, padB = 40;
  var plotW = W - padL - padR, plotH = H - padT - padB;
  var maxV = 1200;
  var progress = 0;   // 动画进度 0~1

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* 网格线 + Y 轴刻度 */
    ctx.strokeStyle = 'rgba(250,246,239,.12)';
    ctx.fillStyle = 'rgba(250,246,239,.55)';
    ctx.font = '11px Microsoft YaHei';
    ctx.textAlign = 'right';
    for (var g = 0; g <= 4; g++) {
      var gy = padT + plotH - (plotH * g / 4);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(W - padR, gy);
      ctx.stroke();
      ctx.fillText((maxV * g / 4) + '', padL - 8, gy + 4);
    }

    var n = years.length;
    var slot = plotW / n;
    var barW = Math.min(46, slot * 0.42);

    /* 柱状图 */
    for (var i = 0; i < n; i++) {
      var val = sales[i] * progress;
      var bh = (val / maxV) * plotH;
      var x = padL + slot * i + slot / 2 - barW / 2;
      var y = padT + plotH - bh;

      var grad = ctx.createLinearGradient(0, y, 0, padT + plotH);
      grad.addColorStop(0, '#D9A441');
      grad.addColorStop(1, '#B9261C');
      ctx.fillStyle = grad;

      // 圆角柱
      ctx.beginPath();
      ctx.moveTo(x, padT + plotH);
      ctx.lineTo(x, y + 6);
      ctx.quadraticCurveTo(x, y, x + 6, y);
      ctx.lineTo(x + barW - 6, y);
      ctx.quadraticCurveTo(x + barW, y, x + barW, y + 6);
      ctx.lineTo(x + barW, padT + plotH);
      ctx.closePath();
      ctx.fill();

      // 数值标签
      ctx.fillStyle = '#EFCB8A';
      ctx.textAlign = 'center';
      ctx.font = 'bold 12px Microsoft YaHei';
      ctx.fillText(Math.round(val) + '', x + barW / 2, y - 8);

      // X 轴年份
      ctx.fillStyle = 'rgba(250,246,239,.7)';
      ctx.font = '12px Microsoft YaHei';
      ctx.fillText(years[i], padL + slot * i + slot / 2, H - padB + 20);
    }

    /* 折线趋势（增长率） */
    ctx.strokeStyle = '#EFCB8A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    var pts = [];
    for (var j = 0; j < n; j++) {
      var gy2 = padT + plotH - (growth[j] * progress / 60) * plotH;
      var px = padL + slot * j + slot / 2;
      pts.push([px, gy2]);
      if (j === 0) ctx.moveTo(px, gy2); else ctx.lineTo(px, gy2);
    }
    ctx.stroke();
    for (var m = 0; m < pts.length; m++) {
      ctx.fillStyle = '#FAF6EF';
      ctx.beginPath();
      ctx.arc(pts[m][0], pts[m][1], 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#B9261C';
      ctx.beginPath();
      ctx.arc(pts[m][0], pts[m][1], 2, 0, Math.PI * 2);
      ctx.fill();
    }

    /* 图例 */
    ctx.textAlign = 'left';
    ctx.fillStyle = '#D9A441';
    ctx.fillRect(padL + 6, 10, 12, 12);
    ctx.fillStyle = 'rgba(250,246,239,.75)';
    ctx.font = '12px Microsoft YaHei';
    ctx.fillText('销售额（万元）', padL + 24, 20);
    ctx.strokeStyle = '#EFCB8A';
    ctx.beginPath();
    ctx.moveTo(padL + 140, 16);
    ctx.lineTo(padL + 160, 16);
    ctx.stroke();
    ctx.fillStyle = 'rgba(250,246,239,.75)';
    ctx.fillText('同比增长（%）', padL + 166, 20);
  }

  /* 进入视口后播放增长动画 */
  function animate() {
    progress += 0.03;
    if (progress >= 1) progress = 1;
    draw();
    if (progress < 1) requestAnimationFrame(animate);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animate(); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(canvas);
  } else {
    progress = 1;
    draw();
  }

  window.addEventListener('resize', function () {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    plotW = W - padL - padR; plotH = H - padT - padB;
    draw();
  });
});
