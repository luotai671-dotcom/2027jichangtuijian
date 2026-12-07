---
title: 2027 机场选型工具箱（流量计算器 · 折扣计算器 · 客户端速查）
date: 2026-12-07 01:15:00
type: tools
comments: false
description: 免费在线机场选型决策工具箱：每月流量需求计算器、优惠码折后月费实时计算器、全平台 VLESS 代理客户端兼容性查询工具。
---

## 1. 每月流量需求计算器

根据你的日常使用强度，精准估算每月所需机场流量（GB），避免买多浪费或月底断流：

<div class="filter-bar">
  <label>每天看 1080p/4K 视频（小时）：
    <input id="calc-video" type="number" min="0" max="16" value="1" style="width:70px;" />
  </label>
  <label>每天 AI / 网页办公（小时）：
    <input id="calc-ai" type="number" min="0" max="16" value="3" style="width:70px;" />
  </label>
  <label>每月大文件/镜像下载 (GB)：
    <input id="calc-dl" type="number" min="0" max="1000" value="10" style="width:80px;" />
  </label>
</div>

<div id="calc-output" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:14px 16px;margin-bottom:24px;"></div>

---

## 2. 优惠码折后价与预算计算器

自动读取 `services.json` 与 `plans.json` 中的专属优惠码折扣比例，计算折后预估月费：

<div class="filter-bar">
  <label>选择品牌：
    <select id="disc-brand"></select>
  </label>
  <label>购买时长：
    <select id="disc-months">
      <option value="1">月付 (1个月)</option>
      <option value="3">季付 (3个月)</option>
      <option value="12">年付 (12个月)</option>
    </select>
  </label>
</div>

<div id="disc-output" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin-bottom:24px;"></div>

---

## 3. 客户端兼容性速查器

选择你的操作系统，立即匹配支持 **VLESS** 与 **TUN 模式**的推荐客户端：

<div class="filter-bar">
  <label>操作系统：
    <select id="cli-os">
      <option value="all">全部平台</option>
      <option value="Windows">Windows</option>
      <option value="macOS">macOS</option>
      <option value="iOS">iOS / iPadOS</option>
      <option value="Android">Android</option>
      <option value="OpenWrt">OpenWrt 软路由</option>
    </select>
  </label>
</div>

<div class="ranking-table-wrap">
  <table class="ranking-table">
    <thead>
      <tr><th>客户端</th><th>支持平台</th><th>内核</th><th>VLESS</th><th>定位</th><th>说明</th></tr>
    </thead>
    <tbody id="cli-tbody"></tbody>
  </table>
</div>

<script>
(function () {
  var services = (window.__SERVICES_DATA__ && window.__SERVICES_DATA__.services) || [];
  var plans = window.__PLANS_DATA__ || { promoDiscounts: {} };
  var clients = (window.__CLIENTS_DATA__ && window.__CLIENTS_DATA__.clients) || [];

  var vEl = document.getElementById('calc-video');
  var aEl = document.getElementById('calc-ai');
  var dEl = document.getElementById('calc-dl');
  var cOut = document.getElementById('calc-output');

  function updateTraffic() {
    var v = Math.max(0, parseFloat(vEl.value || 0));
    var a = Math.max(0, parseFloat(aEl.value || 0));
    var d = Math.max(0, parseFloat(dEl.value || 0));
    var monthlyGb = Math.round(v * 2.5 * 30 + a * 0.15 * 30 + d);
    var rec = monthlyGb <= 100
      ? '轻中度流量：推荐 <strong>闪电鼠</strong>（8元/月起 · 优惠码 <code>sd88</code>）或 <strong>大佬云</strong>（8元/月起 · 优惠码 <code>dly88</code>）'
      : '中高流量需求：推荐 <strong>闪电鼠</strong> 高阶套餐 或 <strong>神行加速</strong>（15元/月起 · 优惠码 <code>sx0077</code>）';
    cOut.innerHTML = '<div style="font-size:15px;">预估每月所需流量：<strong>' + monthlyGb + ' GB / 月</strong></div><div style="font-size:13px;color:#334155;margin-top:6px;">选型建议：' + rec + '</div>';
  }

  [vEl, aEl, dEl].forEach(function (el) { el.addEventListener('input', updateTraffic); });
  updateTraffic();

  var bSel = document.getElementById('disc-brand');
  var mSel = document.getElementById('disc-months');
  var dOut = document.getElementById('disc-output');

  if (services.length) {
    bSel.innerHTML = services.map(function (s) {
      return '<option value="' + s.id + '">#' + s.rank + ' ' + s.name + ' (' + s.priceText + ')</option>';
    }).join('');
  }

  function updateDiscount() {
    var s = services.find(function (x) { return x.id === bSel.value; }) || services[0];
    if (!s) return;
    var months = parseInt(mSel.value, 10);
    var ratio = (s.promoCode && plans.promoDiscounts && plans.promoDiscounts[s.promoCode]) ? plans.promoDiscounts[s.promoCode] : 1;
    var base = s.priceMonthly * months;
    var finalPrice = (base * ratio).toFixed(1);
    var promoBadge = s.promoCode
      ? '<button type="button" class="copy-code-btn" data-code="' + s.promoCode + '">' + s.promoCode + '</button>（约 ' + Math.round(ratio * 100) + ' 折）'
      : '无公开优惠码';
    dOut.innerHTML = '<div><strong>' + s.name + '</strong> · 原价预估：' + base + ' 元 / ' + months + ' 个月 → 折后预估：<strong style="color:#2563eb;font-size:16px;">' + finalPrice + ' 元</strong></div>' +
      '<div style="font-size:13px;color:#475569;margin-top:8px;">优惠码：' + promoBadge + ' &nbsp; <a class="btn-primary-sm" href="../go.html?id=' + s.id + '" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网核实下单 →</a></div>';
  }

  bSel.addEventListener('change', updateDiscount);
  mSel.addEventListener('change', updateDiscount);
  updateDiscount();

  var osSel = document.getElementById('cli-os');
  var cliBody = document.getElementById('cli-tbody');

  function updateClients() {
    var os = osSel.value;
    var list = clients.filter(function (c) {
      return os === 'all' || c.platforms.indexOf(os) !== -1;
    });
    cliBody.innerHTML = list.map(function (c) {
      return '<tr><td><strong>' + c.name + '</strong></td><td>' + c.platforms.join(', ') + '</td><td>' + c.core + '</td><td>' + (c.vless ? '支持' : '-') + '</td><td>' + c.level + '</td><td>' + c.note + '</td></tr>';
    }).join('');
  }

  osSel.addEventListener('change', updateClients);
  updateClients();
})();
</script>
