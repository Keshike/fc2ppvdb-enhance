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

  function CreateLink(id) {
    var link = document.createElement("a");
    link.className = "font-medium text-blue-600 dark:text-blue-500 hover:underline";
    link.textContent = id;
    link.href = `https://adult.contents.fc2.com/article/${id}/`
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    return link;
  }


  if (/articles\/bookmark\-ranking/.test(window.location.pathname)) {
    waitForKeyElements("img[data-src*='no-image']", (el) => {
      var id = el.parentNode.href.split("articles/")[1];
      el.dataset.src = `https://wumaobi.com/fc2daily/data/FC2-PPV-${id}/cover.jpg`;

      var anchor = el.closest("div.relative").querySelector("span.absolute.top-0.left-0");
      var id = anchor.textContent;

      anchor.textContent = "";
      anchor.appendChild(CreateLink(id));
    });
  } else if (/articles\//.test(window.location.pathname)) {
    waitForKeyElements("#ArticleImage[src*='no-image']", (el) => {
      var id = document.getElementById("article-info").dataset.videoid;
      el.src = `https://wumaobi.com/fc2daily/data/FC2-PPV-${id}/cover.jpg`;
    });

    waitForKeyElements("h2.title-font", (el) => {
      var anchor = document.querySelector("h2.title-font + div > span");
      var id = anchor.textContent;

      anchor.textContent = "";
      anchor.appendChild(CreateLink(id));
    });
  } else {
    waitForKeyElements("#ArticleImage", (el) => {
      if (el.getAttribute('src')?.includes('no-image')) {
        var id = el.parentNode.href.split('articles/')[1];
        el.src = `https://wumaobi.com/fc2daily/data/FC2-PPV-${id}/cover.jpg`;
      }

      var anchor = el.closest('div.relative').querySelector("span.absolute.top-0.left-0");
      var id = anchor.textContent;

      anchor.textContent = "";
      anchor.appendChild(CreateLink(id));
    });
  }
})();


GM_addStyle(`
    #ArticleImage {
      display: block !important;
    }

    #NoImage {
      display: none !important;
    }
`)
