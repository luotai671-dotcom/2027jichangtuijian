'use strict';

const fs = require('fs');
const path = require('path');

hexo.extend.generator.register('brand_profiles', function () {
  const servicesPath = path.join(hexo.base_dir, 'src', 'data', 'services.json');
  let data = { services: [] };
  try {
    data = JSON.parse(fs.readFileSync(servicesPath, 'utf8'));
  } catch (e) {
    return [];
  }

  const services = data.services || [];
  return services.map((s) => {
    const peers = services
      .filter((p) => p.id !== s.id && Math.abs(p.priceMonthly - s.priceMonthly) <= 7)
      .slice(0, 3);

    const promoHtml = s.promoCode
      ? `<button type="button" class="copy-code-btn" data-code="${s.promoCode}">${s.promoCode}</button> (${s.promoNote || '专属折扣'})`
      : `<span>${s.promoNote || '暂无公开优惠码'}</span>`;

    const peerRows = peers
      .map(
        (p) =>
          `<tr><td>第${p.rank}名 <a href="/brands/${p.id}/"><strong>${p.name}</strong></a></td><td>${p.priceText}</td><td>${p.lineType}</td><td>${p.protocol}</td><td>${p.promoCode ? `<button type="button" class="copy-code-btn" data-code="${p.promoCode}">${p.promoCode}</button>` : '-'}</td><td><a class="btn-outline-sm" href="/go.html?id=${p.id}" target="_blank" rel="nofollow sponsored noopener noreferrer">官网直达</a></td></tr>`
      )
      .join('\n');

    const deepReviewLink =
      s.reviewPath && s.reviewPath !== '/ranking/'
        ? `<a class="btn-outline-sm" href="${s.reviewPath}">阅读深度评测长文</a>`
        : '';

    const content = `
<div class="portal-hero" style="padding:20px 22px;margin-bottom:20px;">
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
    <div>
      <div style="font-size:12px;color:#38bdf8;font-weight:700;">RANK 第${s.rank}名${s.featured ? ' · 2027 年度主推品牌' : ''} · ${s.tier}</div>
      <h2 style="color:#fff;margin:4px 0 8px;">${s.name} — 品牌独立档案与参数评测</h2>
      <div style="font-size:13px;color:#cbd5e1;">线路架构：<strong>${s.lineType}</strong> · 协议：<strong>${s.protocol}</strong> · 起步：<strong>${s.priceText}</strong> · 综合评分：<strong>★ ${s.rating} / 10</strong></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${deepReviewLink}
      <a class="btn-primary-sm" style="padding:10px 18px;font-size:14px;" href="/go.html?id=${s.id}" target="_blank" rel="nofollow sponsored noopener noreferrer">直达 ${s.name} 官网 →</a>
    </div>
  </div>
</div>

<h2>一、Answer-First 核心结论与档案概览</h2>
<p>${s.summary}</p>

<div class="ranking-table-wrap">
  <table class="ranking-table">
    <tbody>
      <tr><td><strong>品牌名称</strong></td><td>${s.name}（榜单第 第${s.rank}名 名）</td><td><strong>起步月费</strong></td><td>${s.priceText}</td></tr>
      <tr><td><strong>线路架构</strong></td><td>${s.lineType}</td><td><strong>传输协议</strong></td><td>${s.protocol}</td></tr>
      <tr><td><strong>专属优惠码</strong></td><td>${promoHtml}</td><td><strong>官网入口</strong></td><td><a href="/go.html?id=${s.id}" target="_blank" rel="nofollow sponsored noopener noreferrer">官方直达通道 (/go.html?id=${s.id})</a></td></tr>
      <tr><td><strong>覆盖地区</strong></td><td colspan="3">${(s.regions || []).join('、')}</td></tr>
      <tr><td><strong>流媒体支持</strong></td><td colspan="3">${(s.streaming || []).join('、')}</td></tr>
      <tr><td><strong>AI 工具支持</strong></td><td colspan="3">${(s.aiSupport || []).join('、')}</td></tr>
      <tr><td><strong>兼容客户端</strong></td><td colspan="3">${(s.clients || []).join('、')}</td></tr>
    </tbody>
  </table>
</div>

<h2>二、五维评估指标</h2>
<div class="score-grid">
  <div class="score-item"><div><strong>速度表现</strong>：${s.scores.speed} / 10</div><div class="score-bar-bg"><div class="score-bar-fill" style="width:${s.scores.speed * 10}%"></div></div></div>
  <div class="score-item"><div><strong>稳定性</strong>：${s.scores.stability} / 10</div><div class="score-bar-bg"><div class="score-bar-fill" style="width:${s.scores.stability * 10}%"></div></div></div>
  <div class="score-item"><div><strong>流媒体解锁</strong>：${s.scores.streaming} / 10</div><div class="score-bar-bg"><div class="score-bar-fill" style="width:${s.scores.streaming * 10}%"></div></div></div>
  <div class="score-item"><div><strong>AI 连通率</strong>：${s.scores.ai} / 10</div><div class="score-bar-bg"><div class="score-bar-fill" style="width:${s.scores.ai * 10}%"></div></div></div>
  <div class="score-item"><div><strong>性价比</strong>：${s.scores.value} / 10</div><div class="score-bar-bg"><div class="score-bar-fill" style="width:${s.scores.value * 10}%"></div></div></div>
</div>

<h2>三、优缺点与适用建议</h2>
<div class="pros-cons-grid">
  <div class="pros-box">
    <strong>优势亮点 (Pros)</strong>
    <ul>${(s.pros || []).map((x) => `<li>${x}</li>`).join('')}</ul>
  </div>
  <div class="cons-box">
    <strong>局限与注意事项 (Cons)</strong>
    <ul>${(s.cons || []).map((x) => `<li>${x}</li>`).join('')}</ul>
  </div>
</div>

<h2>四、同类价位替代与横向对比</h2>
<div class="ranking-table-wrap">
  <table class="ranking-table">
    <thead><tr><th>同档位品牌</th><th>起步月费</th><th>线路</th><th>协议</th><th>优惠码</th><th>官网</th></tr></thead>
    <tbody>${peerRows}</tbody>
  </table>
</div>

<h2>五、资料来源与核验说明（透明披露）</h2>
<ul>
  <li><strong>已核验基础事实</strong>：品牌排名 (第${s.rank}名)、官方推广注册链接（含邀请码参数）、优惠码（${s.promoCode || '无'}）、起步月费（${s.priceText}）、线路类型（${s.lineType}）与协议（${s.protocol}）均来自本站统一数据底座 <code>src/data/services.json</code>。</li>
  <li><strong>待用户本地核验项</strong>：不同省市电信/联通/移动宽带在晚高峰（20:00–23:00）的路由存在差异，本站不虚构未实测的测速截图，建议新用户优先选择<strong>月付套餐</strong>完成本地实测后再续费。</li>
  <li><strong>商业推广说明</strong>：页面内含本站推广邀请链接，通过链接注册可搭配专属优惠码享受折扣，不影响你的购买成本。</li>
</ul>
`;

    return {
      path: `brands/${s.id}/index.html`,
      layout: ['page', 'index'],
      data: {
        title: `${s.name}机场档案与评测（Rank 第${s.rank}名 · ${s.lineType} · ${s.priceText}起）`,
        date: new Date('2026-12-07T02:00:00Z'),
        description: `${s.name}机场 2027 独立品牌档案：Rank 第${s.rank}名，${s.priceText}起，${s.lineType} 线路，${s.protocol} 协议${s.promoCode ? `，优惠码 ${s.promoCode}` : ''}。`,
        comments: false,
        content: content
      }
    };
  });
});
