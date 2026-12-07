---
title: 全站全文搜索中心（Pagefind + 品牌快速检索）
date: 2026-12-07 01:18:00
type: search
comments: false
description: 使用 Pagefind 全文检索引擎快速查找 23 家实测机场品牌、优惠码、评测报告、教程百科与故障排查方案。
---

<link href="/pagefind/pagefind-ui.css" rel="stylesheet">
<script src="/pagefind/pagefind-ui.js"></script>

<div id="pagefind-search" style="margin: 16px 0 24px;"></div>

<hr />

### 快速品牌直达索引（离线/在线通用）

<div class="filter-bar">
  <input id="quick-brand-search" type="search" placeholder="输入品牌名、线路（IEPL/IPLC）或优惠码..." style="width:100%;max-width:420px;" />
</div>
<div id="quick-brand-results" class="service-grid"></div>

<script>
window.addEventListener('DOMContentLoaded', function () {
  if (typeof PagefindUI !== 'undefined') {
    new PagefindUI({ element: '#pagefind-search', showSubResults: true, showImages: false });
  }
  var services = (window.__SERVICES_DATA__ && window.__SERVICES_DATA__.services) || [];
  var input = document.getElementById('quick-brand-search');
  var box = document.getElementById('quick-brand-results');

  function renderQuick() {
    var q = (input.value || '').trim().toLowerCase();
    var list = services.filter(function (s) {
      if (!q) return s.rank <= 6;
      return s.name.toLowerCase().indexOf(q) !== -1 ||
        s.lineType.toLowerCase().indexOf(q) !== -1 ||
        (s.promoCode || '').toLowerCase().indexOf(q) !== -1;
    }).slice(0, 9);

    box.innerHTML = list.map(function (s) {
      return '<div class="service-card">' +
        '<div><div class="sc-header"><span class="sc-rank">#' + s.rank + '</span><span class="sc-rating">★ ' + s.rating + '</span></div>' +
        '<div class="sc-name">' + s.name + '</div>' +
        '<div class="sc-tags"><span class="sc-tag tag-price">' + s.priceText + '</span><span class="sc-tag tag-line">' + s.lineType + '</span></div></div>' +
        '<div class="sc-actions"><a class="btn-outline-sm" href="../brands/' + s.id + '/index.html">品牌档案</a><a class="btn-primary-sm" href="../go.html?id=' + s.id + '" target="_blank" rel="nofollow sponsored noopener noreferrer">官网直达</a></div>' +
      '</div>';
    }).join('');
  }

  input.addEventListener('input', renderQuick);
  renderQuick();
});
</script>
