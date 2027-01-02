/* 千汐 · 轻量版权保护脚本（不依赖第三方，不影响正常阅读与搜索抓取） */
(function () {
  'use strict';
  var SOURCE = '\n\n—— 来源：千汐 ' + location.origin + '/miniprogram/' +
    '（内容受版权保护，未经书面许可请勿复制转载、镜像或用于商业用途）';

  // 复制超过 120 字时自动附上来源水印，避免整段搬运后失去出处
  document.addEventListener('copy', function (e) {
    var sel = window.getSelection ? String(window.getSelection()) : '';
    if (sel.length >= 120 && e.clipboardData) {
      e.preventDefault();
      e.clipboardData.setData('text/plain', sel + SOURCE);
    }
  });
})();
