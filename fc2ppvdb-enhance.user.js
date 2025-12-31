// ==UserScript==
// @name        FC2PPVDB Enhance
// @namespace   https://github.com/Keshike/fc2ppvdb-enhance
// @match       *://fc2ppvdb.com/*
// @grant       GM_addStyle
// @require     https://cdn.jsdelivr.net/gh/CoeJoder/waitForKeyElements.js@v1.3/waitForKeyElements.js
// @version     1.0
// @author      Keshike
// @description Add back the video covers alongside some other small improvements
// @icon        https://fc2ppvdb.com/favicon.ico
// ==/UserScript==

(function () {
  'use strict';

  function fixImages() {
    document.querySelectorAll('#NoImage').forEach(noImg => {
      const container = noImg.parentElement;
      if (!container) return;

      const articleImg = container.querySelector('#ArticleImage');
      if (!articleImg) return;

      // 显示真实图片
      articleImg.classList.remove('hidden');
      articleImg.classList.add('block');

      // 删除 no-image
      noImg.remove();
    });
  }

  // 初次执行
  fixImages();

  // 监听 Vue 懒加载 / 翻页
  new MutationObserver(fixImages).observe(document.body, {
    childList: true,
    subtree: true
  });
})();

