'use strict';

const fs = require('fs');
const path = require('path');

function getServicesData() {
  const p = path.join(hexo.base_dir, 'src', 'data', 'services.json');
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    return { site: {}, services: [] };
  }
}

const homeFaqs = [
  { q: '2027年最值得推荐的稳定专线机场是哪家？', a: '综合实测排名第一的是闪电鼠（主推），采用 IEPL+内网专线与 VLESS 协议，8元/月起，优惠码 sd88；其次为大佬云（dly88）与榴莲云（ll88）。' },
  { q: '8元每月能买到真正的 IEPL 专线机场吗？', a: '可以。闪电鼠、大佬云、榴莲云、环球梯均提供 8元/月起的 IEPL 专线月付套餐，光年梯更是低至 7元/月起。' },
  { q: 'IEPL 和 IPLC 专线有什么区别？', a: '两者跨境段均不走公网防火墙，晚高峰丢包率极低；IEPL 为国际以太网专线，IPLC 为国际专线电路，均大幅优于普通公网中转。' },
  { q: '为什么 2027 年机场首选 VLESS 协议？', a: 'VLESS 去除了冗余加密开销，在专线/TLS 保护下延迟更低、移动端更省电，且被 Clash Verge Rev、Shadowrocket、sing-box 原生支持。' },
  { q: '哪些机场稳定支持 ChatGPT、Claude 和 Cursor？', a: '闪电鼠（sd88）、神行加速（sx0077）、大佬云（dly88）与隐形人（yxr888）的新加坡/日本/美国节点均可稳定连通 AI 工具，建议在客户端锁定固定地区节点。' },
  { q: '新手第一次购买机场建议月付还是年付？', a: '强烈建议新用户先选择月付套餐（7–15元试错成本极低），实测本地电信/联通/移动晚高峰表现满意后再考虑季付或年付。' },
  { q: 'Windows 和 macOS 推荐用什么客户端？', a: '推荐使用基于 Mihomo 内核的 Clash Verge Rev、Mihomo Party 或 FlClash，避免使用已停更的旧版客户端。' },
  { q: 'iPhone / iPad 推荐用什么客户端？', a: '首选 Shadowrocket（小火箭）或 Stash，均需在外区 App Store 下载并原生支持 VLESS 订阅导入。' },
  { q: '为什么机场在晚高峰（20:00–23:00）容易卡顿？', a: '普通公网中转机场受限于国际出口拥堵与超售；切换至 IEPL 或 IPLC 专线机场（如闪电鼠、大佬云）可显著降低晚高峰丢包。' },
  { q: '如何识别“一元机场”等跑路高风险站点？', a: '警惕远低于物理带宽成本的超低价包年、关闭月付入口、以及只晒白天测速图不晒晚高峰数据的站点。' }
];

hexo.extend.injector.register('head_end', function () {
  const data = getServicesData();
  const siteUrl = hexo.config.url.replace(/\/$/, '');
  const services = data.services || [];

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '2027机场推荐',
    alternateName: '2027jichangtj.vip',
    url: siteUrl,
    description: hexo.config.description,
    inLanguage: 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '2027机场推荐评测组',
    url: siteUrl,
    sameAs: ['https://t.me/ace668811']
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '2027机场推荐排行榜 Top 23（IEPL / IPLC / VLESS 实测榜单）',
    numberOfItems: services.length,
    itemListElement: services.slice(0, 10).map((s) => ({
      '@type': 'ListItem',
      position: s.rank,
      name: `${s.name}（${s.lineType} · ${s.priceText}）`,
      url: `${siteUrl}/brands/${s.id}/`
    }))
  };

  return [
    `<script type="application/ld+json">${JSON.stringify(websiteSchema)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(itemListSchema)}</script>`
  ].join('\n');
}, 'home');

hexo.extend.injector.register('head_end', function () {
  return `
<link rel="icon" type="image/svg+xml" href="/images/favicon.svg">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt">
`;
}, 'default');
