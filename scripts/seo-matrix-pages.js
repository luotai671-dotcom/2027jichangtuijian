'use strict';

const fs = require('fs');
const path = require('path');

function loadJson(file) {
  const p = path.join(hexo.base_dir, 'src', 'data', file);
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    return {};
  }
}

const bestDetails = {
  'cheap-jichang': {
    sort: 'price-asc',
    analysis: '在 2027 年，决定“便宜机场”能否长期使用的分水岭是 <strong>7–10 元/月</strong>。低于 5 元的所谓“一元机场”受限于机房带宽物理成本，只能采用千倍超售公网 VPS，晚高峰丢包率超 40%；而 7–8 元档的 IEPL 专线机场（如光年梯 7 元、闪电鼠 8 元 sd88、大佬云 8 元 dly88）已经通过集约化采购把专线拉入平价区间。',
    pitfalls: [
      '<strong>警惕“9.9元包年不限流量”</strong>：远低于物理带宽成本的年付盘，通常在收割一波后 1–2 个月跑路。',
      '<strong>留意低价套餐的节点倍率</strong>：部分低价站用 2x/3x 倍率变相缩减可用流量，购买前确认主力港日新节点为 1x。',
      '<strong>测试晚高峰而非凌晨</strong>：便宜线路白天都能跑满百兆，务必用月付实测每晚 20:00–23:00 的网页与视频表现。'
    ],
    faqQ: '7–8 元每月的平价 IEPL 专线够日常使用吗？',
    faqA: '对于查文献、使用 ChatGPT/Claude 以及每天观看 1 小时 1080p/4K 视频的用户完全够用；闪电鼠（sd88）与榴莲云（ll88）的 8 元入门档均可稳定解锁主流流媒体与 AI 工具。'
  },
  'cost-effective-jichang': {
    sort: 'value-desc',
    analysis: '高性价比不等于绝对最低价，而是<strong>「（可用流量 × 晚高峰稳定度 × 优惠码折扣）÷ 月付价格」</strong>的最大化。综合 23 家实测，8 元档的闪电鼠（sd88）与大佬云（dly88）、以及 15 元档的神行加速（sx0077）在各自价位段均处于性价比第一梯队。',
    pitfalls: [
      '<strong>不要忽略优惠码折扣</strong>：结账前使用 sd88、dly88、ll88、hq66 等专属优惠码，可立省 12% 左右。',
      '<strong>避免为用不到的冷门国家付费</strong>：主力港/台/日/新/美节点稳定比挂满 80 个冷门高延迟节点更实用。',
      '<strong>用多少买多少</strong>：普通用户月消耗 80–150GB 左右，没必要花双倍钱买用不完的 500GB 套餐。'
    ],
    faqQ: '预算 15 元左右，买一家 15 元还是两家 8 元组合更划算？',
    faqA: '如果你追求零折腾单订阅大流量，选 15 元的神行加速或云界线；如果追求全年不断线容灾，推荐“8 元闪电鼠（sd88）+ 7 元光年梯”双线组合，总价同样 15 元但抗风险能力翻倍。'
  },
  'iplc-iepl-jichang': {
    sort: 'stability-desc',
    analysis: 'IEPL（国际以太网专线）与 IPLC（国际专线电路）的核心价值在于<strong>跨境传输段不过拥堵的公网国际出口（如 163 骨干网）</strong>。IEPL 带宽弹性好、延迟极低，代表品牌有闪电鼠、大佬云、神行加速；IPLC 物理隔离度更高，代表品牌有光速云（15元）、隐形人（24元 yxr888）与速界（15元 sujie80）。',
    pitfalls: [
      '<strong>识别“假专线”宣传</strong>：真正的专线在每日 21:00 晚高峰连续测试时抖动极小，不会频繁断流。',
      '<strong>区分单线与双段冗余</strong>：如闪电鼠与环球梯采用「内网专线 + IEPL」，国内跨省入口段也走内网，三网更稳。',
      '<strong>关注 IPLC 的节点倍率</strong>：部分 IPLC 节点成本高会标 2x 倍率，刷 4K 前先确认倍率。'
    ],
    faqQ: '普通用户选 IEPL 还是 IPLC 专线更好？',
    faqA: '日常观影、AI 办公与开发选 IEPL 专线（8–15 元/月）性价比最高；若从事跨境电商后台、TikTok 矩阵运营等对 IP 纯净度与隔离度极敏感的业务，建议优先选 IPLC 专线。'
  },
  'high-end-jichang': {
    sort: 'stability-desc',
    analysis: '高端稳定机场（15–30 元/月）面向远程开发者、跨境电商团队与企业商务用户，核心差异在于<strong>更充裕的晚高峰带宽冗余、更纯净的落地 IP 池</strong>以及更宽松的多设备并发支持。代表品牌包括隐形人（24元 yxr888）、神行加速（15元 sx0077）、灵动云（20元 ld888）与浪网（30元 lw888）。',
    pitfalls: [
      '<strong>高价不等于绝对零故障</strong>：再贵的单家机场也可能遇到海底光缆例行割接，商务用户仍建议保留 7 元备用梯。',
      '<strong>核对 IP 纯净度</strong>：商务办公与支付后台最怕 Cloudflare 反复弹出验证，选 IPLC 纯净落地更省心。',
      '<strong>先月付测试本地路由</strong>：即使是 24–30 元高端档，也建议首月先月付实测。'
    ],
    faqQ: '高端机场比 8 元平价机场贵在哪里？',
    faqA: '主要贵在单用户平均分配的专线带宽冗余更大、同时在线设备数更宽松，以及更严格的落地 IP 清洗与防滥用限制，适合高强度生产力场景。'
  },
  'high-traffic-jichang': {
    sort: 'speed-desc',
    analysis: '重度 4K/8K 影音爱好者、频繁拉取 Docker/GitHub 大镜像的开发者，每月流量消耗通常在 250GB–500GB 以上。选型时不仅要看套餐标称 GB 数，更要看<strong>单线程峰值带宽</strong>与是否提供 <strong>0.5x 低倍率下载节点</strong>。',
    pitfalls: [
      '<strong>防止 P2P 下载偷跑流量</strong>：务必在 Rule 模式下让迅雷、qBittorrent、百度网盘走 DIRECT 直连。',
      '<strong>远离 3x/5x 高倍率节点看 4K</strong>：看一部 12GB 的 4K 电影若用 5x 节点会直接扣除 60GB 配额。',
      '<strong>留意限速条款</strong>：部分“不限流量”套餐在后台隐藏了单线程限速 50Mbps 的限制。'
    ],
    faqQ: '每天看 2 小时 4K YouTube/Netflix 每月需要多少流量？',
    faqA: '4K 视频每小时大约消耗 5–7GB，每天 2 小时即每月约 300–420GB，建议选择 300GB 以上高阶套餐并锁定 1x 倍率专线节点。'
  },
  'monthly-jichang': {
    sort: 'price-asc',
    analysis: '支持灵活月付（7–15 元/月）是检验一家机场是否健康运营的试金石。由于国内不同省市宽带路由差异极大，<strong>首月只选月付实测</strong>是唯一能把试错成本控制在 10 元以内的理性策略。闪电鼠、大佬云、榴莲云、环球梯、光年梯均开放低门槛月付。',
    pitfalls: [
      '<strong>避开“关闭月付、只卖年付”的站</strong>：缺乏月付入口往往意味着资金链紧张或准备短期收割。',
      '<strong>留意自动续费陷阱</strong>：部分面板支持支付宝/微信，但一般为手动续费，到期前留意邮箱/面板提醒即可。',
      '<strong>月付实测期重点看晚 9 点</strong>：连续 7 天在晚上 21:00 实测 YouTube 4K 与 ChatGPT 响应速度。'
    ],
    faqQ: '月付机场和季付/年付相比节点质量有区别吗？',
    faqA: '同一品牌下月付与年付通常共享相同的核心 IEPL/IPLC 节点池，区别仅在于单月折算价格与流量周期，因此先月付体验再决定续费周期最稳妥。'
  },
  'yearly-jichang': {
    sort: 'stability-desc',
    analysis: '选择年付机场的核心前提是<strong>“已用月付实测至少 1–2 个月满意”</strong>且<strong>“品牌运营口碑稳健”</strong>。年付通常能享受 8 折左右隐性优惠，再叠加闪电鼠 `sd88`、大佬云 `dly88` 等专属优惠码可进一步降低年均支出。',
    pitfalls: [
      '<strong>切勿盲目冲“买一年送一年”</strong>：异常夸张的年付促销通常是跑路前的高危预警信号。',
      '<strong>控制单笔年付预算</strong>：建议将单家年付总额控制在可承受范围内（如 80–150 元/年档）。',
      '<strong>保留官方备用通知渠道</strong>：保存好官网发布页或备用邮箱，防止域名被墙后失联。'
    ],
    faqQ: '什么情况下适合直接入手年付套餐？',
    faqA: '当你已经在自己的主力手机和电脑上连续月付使用了 1 个月以上，确认电信/联通/移动晚高峰都非常稳定，且品牌本身运营口碑扎实，即可考虑年付锁定折扣。'
  },
  'pay-as-you-go-jichang': {
    sort: 'price-asc',
    analysis: '按量付费 / 不限时流量包适合<strong>每月只偶尔查资料、登录海外账号（月消耗 &lt;20GB）</strong>的低频用户，或作为主力机场之外的“防断网备用订阅”。如果不限时包溢价过高，选择 7 元/月起的光年梯或 8 元/月起的闪电鼠同样极其划算。',
    pitfalls: [
      '<strong>算清“不限时”单价</strong>：部分不限时包折算每 GB 超过 0.5 元，若每月用超过 30GB 反而不如 8 元包月划算。',
      '<strong>用完记得关代理</strong>：低频用户不用外网时随手关闭系统代理开关，避免后台系统更新耗尽流量。',
      '<strong>注意长期不活跃限制</strong>：部分面板对超过 180 天零流量的免费/超低价账户会做休眠清理。'
    ],
    faqQ: '不限时流量包和 7–8 元包月怎么选？',
    faqA: '月消耗低于 15GB 选不限时包最省；只要每月稳定超过 20GB 或经常看视频，7–8 元/月的 IEPL 专线包月性价比高得多。'
  },
  'beginner-jichang': {
    sort: 'rating-desc',
    analysis: '零基础新手第一次买机场，最看重三点：<strong>中文面板简洁明了、支持一键导入客户端、以及遇到问题能快速查到排错方法</strong>。推荐从闪电鼠（sd88）或榴莲云（ll88）起步，两者均针对 Clash Verge Rev 与小火箭做了开箱即用适配。',
    pitfalls: [
      '<strong>不要下载来路不明的“破解版客户端”</strong>：只用开源的 Clash Verge Rev、FlClash 或正版小火箭。',
      '<strong>不要长期开“全局模式 (Global)”</strong>：新手务必保持「规则模式 (Rule)」，否则国内微信、淘宝会变慢。',
      '<strong>不要在手机 iCloud 登录他人苹果 ID</strong>：下小火箭只需在蓝色 App Store 商店切换外区账号。'
    ],
    faqQ: '完全不懂技术的新手，从注册到连上外网需要几分钟？',
    faqA: '按照教程只需 3–5 分钟：注册并购买 8 元月付套餐 → 下载 Clash Verge Rev（电脑）或小火箭（苹果）→ 点击面板一键导入并开启开关即可。'
  },
  'backup-jichang': {
    sort: 'price-asc',
    analysis: '对于重度依赖 ChatGPT、GitHub 或跨境办公的用户，<strong>“一主一备”双机场容灾</strong>是性价比最高的安全策略：主力用闪电鼠（8元/月 · sd88），备用配光年梯（7元/月）或环球梯（8元/月 · hq66），月均合计 15 元实现全年不断线。',
    pitfalls: [
      '<strong>主备机场尽量选不同上游</strong>：不要两家都买同一个面板马甲站，建议 IEPL+内网专线搭配纯 IEPL/IPLC。',
      '<strong>提前导入客户端</strong>：备用订阅要在平时就导入 Clash/小火箭并测好可用节点，别等主线维护时再找官网。',
      '<strong>定期更新备用订阅</strong>：每个月顺手刷新一次备用订阅列表，确保节点信息处于最新状态。'
    ],
    faqQ: '同一个客户端可以同时放两个机场的订阅吗？',
    faqA: '完全可以。Clash Verge Rev、Shadowrocket、FlClash 都支持同时保存多个订阅配置，遇到主线维护时点一下切换备用配置只需 1 秒钟。'
  },
  'clash-jichang': {
    sort: 'rating-desc',
    analysis: '2027 年在 Windows、macOS 与 Linux 上使用 Clash 生态，核心已全面转向 <strong>Mihomo 内核（Clash Verge Rev / Mihomo Party / FlClash）</strong>。本站收录的 23 家专线机场均原生支持 Mihomo YAML 订阅与 VLESS 协议，支持一键导入与自动分流。',
    pitfalls: [
      '<strong>彻底卸载旧版 Clash for Windows</strong>：已停更的旧版不支持新版 VLESS 参数且存在安全漏洞。',
      '<strong>终端/Cursor 需开 TUN 模式</strong>：只开系统代理时，命令行 git/curl 与部分 IDE 不会走代理。',
      '<strong>关闭浏览器冲突扩展</strong>：使用 Clash 时停用 SwitchyOmega 等旧代理插件，避免端口冲突。'
    ],
    faqQ: '导入 Clash 订阅后节点全部显示 Timeout 怎么办？',
    faqA: '优先校准电脑系统时间（误差超过 90 秒会导致 VLESS/TLS 握手失败），开启「自动同步时间」后重启 Clash Verge Rev 即可恢复。'
  },
  'shadowrocket-jichang': {
    sort: 'rating-desc',
    analysis: '在 iPhone 与 iPad 上，<strong>Shadowrocket（小火箭）</strong>凭借极低的内存占用与省电表现成为装机标配。配合 VLESS 协议的 IEPL 专线机场（如闪电鼠 sd88、大佬云 dly88、榴莲云 ll88），在 5G 蜂窝网络与 Wi-Fi 切换时几乎无感秒重连。',
    pitfalls: [
      '<strong>严禁在手机设置 → iCloud 登录共享外区 ID</strong>：只允许在蓝色 App Store 商店内登录外区账号下载。',
      '<strong>全局路由务必选「配置 (Config)」</strong>：切勿长期选「代理 (Proxy)」，否则国内 App 也会绕道海外。',
      '<strong>优先选 VLESS 节点</strong>：相比老旧 VMess，VLESS 手机端发热更低、续航提升明显。'
    ],
    faqQ: '没有外区 Apple ID 怎么买小火箭？',
    faqA: '建议自己用常用邮箱注册一个美区 Apple ID，通过支付宝购买正规美区礼品卡充值 $2.99 永久买断正版 Shadowrocket，安全无锁机风险。'
  },
  'unlimited-devices-jichang': {
    sort: 'stability-desc',
    analysis: '家庭多设备（手机、平板、电脑、Apple TV）或软路由 OpenWrt 全屋透明代理场景，最容易触碰廉价机场的“2台设备限制”或“防审计 IP 封号规则”。推荐选择并发限制宽松的<strong>云界线（15元 yjx888）、神行加速（15元 sx0077）</strong>或闪电鼠高阶套餐。',
    pitfalls: [
      '<strong>软路由务必开启「绕过中国大陆 IP」</strong>：否则家里所有国内智能家居流量都算作并发连接。',
      '<strong>OpenClash 切换 Meta 内核</strong>：只有 Meta（Mihomo）内核才能完整兼容 2027 主流 VLESS 订阅。',
      '<strong>不要把订阅发给外网陌生人</strong>：即使不限设备数，多地异地 IP 同时高频并发仍可能触发风控。'
    ],
    faqQ: '不限设备数是否意味着可以全宿舍几十人合租？',
    faqA: '不建议。大多数机场的“不限设备”针对的是个人/家庭合理使用，几十人同时异地高频并发极易触发防滥用风控或拉低单节点体验。'
  },
  'ai-jichang': {
    sort: 'ai-desc',
    analysis: '使用 ChatGPT、Anthropic Claude、Google Gemini 与 Cursor 编程时，决定体验的核心不是带宽有多大，而是<strong>节点地区是否正确（严禁香港）</strong>以及<strong>落地 IP 是否干净</strong>。闪电鼠（sd88）、神行加速（sx0077）与隐形人（yxr888）的新加坡/日本/美国节点均针对 AI 做了专项优化。',
    pitfalls: [
      '<strong>千万不要对 AI 分组开“自动测速”</strong>：自动测速常把你连到延迟最低的香港节点，直接触发 Access Denied。',
      '<strong>Claude 严禁跨国 IP 频繁横跳</strong>：建议在策略组手动锁定单一日本或新加坡节点长期使用。',
      '<strong>Cursor / Claude Code 必开 TUN 模式</strong>：确保 IDE 与终端命令行请求全部走专线代理。'
    ],
    faqQ: '为什么网页版 ChatGPT 正常，Cursor 却提示连接失败？',
    faqA: '因为 Cursor 底层与终端 CLI 不走浏览器的系统代理，只需在 Clash Verge Rev 中打开「TUN 模式」即可立即恢复正常。'
  },
  'streaming-jichang': {
    sort: 'streaming-desc',
    analysis: '解锁 Netflix 4K 非自制剧、Disney+、YouTube 4K 60fps 与 B站港澳台番剧，需要机场同时具备<strong>25–40Mbps+ 晚高峰稳态带宽</strong>与<strong>原生/DNS 解锁落地</strong>。闪电鼠（sd88）、榴莲云（ll88）与环球梯（hq66）在 8 元档即可稳定覆盖主流流媒体平台。',
    pitfalls: [
      '<strong>区分“仅自制剧”与“全解锁”</strong>：普通机房 IP 只能看 Netflix 自制剧，搜不到热门院线片与日漫。',
      '<strong>B站港澳台需单独分流</strong>：规则模式下确保 B站番剧域名指向香港或台湾节点，而非直连。',
      '<strong>Apple TV 观影推荐配软路由或 Stash</strong>：大屏电视端 4K 码率高，优先选 1x 基础倍率 IEPL 节点。'
    ],
    faqQ: '看 Netflix 选日本、新加坡还是台湾节点更好？',
    faqA: '台湾与新加坡节点的中文字幕和华语剧集最全；日本节点则拥有最丰富的正版日漫片库，可根据想看的剧集灵活切换。'
  },
  'tiktok-jichang': {
    sort: 'stability-desc',
    analysis: 'TikTok 矩阵养号、直播带货以及 Shopify / Amazon 跨境店铺后台，对<strong>IP 纯净度（防连坐）</strong>与<strong>地区一致性</strong>要求远高于普通上网。推荐优先选用纯正 IPLC 专线的<strong>隐形人（24元 yxr888）</strong>或<strong>灵动云（20元 ld888）</strong>，并严格绑定目标国家节点。',
    pitfalls: [
      '<strong>手机端拔掉国内 SIM 卡并关闭定位</strong>：TikTok App 会检测运营商 MCC/MNC 代码，否则再干净的 IP 也可能 0 播放。',
      '<strong>关闭浏览器 WebRTC 泄漏</strong>：防止登录跨境店铺后台时意外暴露真实本地宽带 IP。',
      '<strong>严禁用 1 元机场跑跨境业务</strong>：万人共享的垃圾 IP 几乎 100% 触发平台二步验证与限流。'
    ],
    faqQ: 'TikTok 运营适合用 IEPL 还是 IPLC 专线？',
    faqA: '建议优先选择 IPLC 专线（如隐形人、灵动云），因为 IPLC 物理隔离度高且往往配备更纯净的落地 IP，更适合对风控极度敏感的账号环境。'
  },
  'cn-optimized-jichang': {
    sort: 'stability-desc',
    analysis: '国内电信、联通、移动三大运营商的国际出口路由差异显著。真正做到“三网优化”的机场（如采用<strong>内网专线+IEPL 双引擎</strong>的闪电鼠与环球梯），会在国内部署多线 BGP 入口，让电信、联通、移动用户在晚高峰都能就近接入内网专线。',
    pitfalls: [
      '<strong>电信用户晚高峰优先测日/新</strong>：电信出口到部分香港普通线路晚高峰易拥堵，日/新 IEPL 往往更稳。',
      '<strong>移动用户优先测港/新</strong>：中国移动对香港与新加坡节点延迟亲和度极高（常在 35–55ms）。',
      '<strong>别迷信单次测速截图</strong>：不同省份路由跳数不同，务必用 8 元月付在自己家宽带实测 3 天晚高峰。'
    ],
    faqQ: '家里宽带是移动或广电，能用这些 IEPL 专线机场吗？',
    faqA: '完全可以。闪电鼠、大佬云、环球梯均支持移动、电信、联通及广电宽带通过国内多线 BGP 入口直连专线隧道。'
  }
};

function getFilteredSortedBrands(services, rule, sortKey) {
  let list = services.slice();
  if (rule === 'low') list = list.filter((s) => s.priceMonthly <= 10);
  else if (rule === 'mid') list = list.filter((s) => s.priceMonthly >= 8 && s.priceMonthly <= 20);
  else if (rule === 'high') list = list.filter((s) => s.priceMonthly >= 15);
  else if (rule === 'iplc') list = list.filter((s) => s.lineType.indexOf('IPLC') !== -1 || s.lineType.indexOf('IEPL') !== -1);

  if (sortKey === 'price-asc') {
    list.sort((a, b) => a.priceMonthly - b.priceMonthly || a.rank - b.rank);
  } else if (sortKey === 'value-desc') {
    list.sort((a, b) => (b.scores.value || 0) - (a.scores.value || 0) || a.rank - b.rank);
  } else if (sortKey === 'stability-desc') {
    list.sort((a, b) => (b.scores.stability || 0) - (a.scores.stability || 0) || a.rank - b.rank);
  } else if (sortKey === 'speed-desc') {
    list.sort((a, b) => (b.scores.speed || 0) - (a.scores.speed || 0) || a.rank - b.rank);
  } else if (sortKey === 'ai-desc') {
    list.sort((a, b) => (b.scores.ai || 0) - (a.scores.ai || 0) || a.rank - b.rank);
  } else if (sortKey === 'streaming-desc') {
    list.sort((a, b) => (b.scores.streaming || 0) - (a.scores.streaming || 0) || a.rank - b.rank);
  } else {
    list.sort((a, b) => a.rank - b.rank);
  }
  return list.slice(0, 6);
}

const sharedSvgFlow = `
<div style="margin:14px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;overflow-x:auto;">
  <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">图解：2027 标准专线接入与排错链路拓扑</div>
  <svg viewBox="0 0 680 110" width="100%" style="max-width:680px;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="28" width="120" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="68" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">本地客户端</text>
    <text x="68" y="64" text-anchor="middle" font-size="10" fill="#475569">Rule分流 / 时间同步</text>
    <line x1="128" y1="51" x2="178" y2="51" stroke="#2563eb" stroke-width="2"/>
    <rect x="178" y="28" width="155" height="46" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="255" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">IEPL / IPLC 专线</text>
    <text x="255" y="64" text-anchor="middle" font-size="10" fill="#2563eb">VLESS 轻量化传输</text>
    <line x1="333" y1="51" x2="383" y2="51" stroke="#10b981" stroke-width="2"/>
    <rect x="383" y="28" width="145" height="46" rx="8" fill="#ecfdf5" stroke="#34d399"/>
    <text x="455" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">目标地区落地 IP</text>
    <text x="455" y="64" text-anchor="middle" font-size="10" fill="#059669">新/日/美/台/港</text>
    <line x1="528" y1="51" x2="565" y2="51" stroke="#10b981" stroke-width="2"/>
    <rect x="565" y="28" width="105" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="617" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">AI / 4K 网站</text>
    <text x="617" y="64" text-anchor="middle" font-size="10" fill="#475569">低延迟稳定访问</text>
  </svg>
</div>`;

hexo.extend.generator.register('seo_matrix_landing_pages', function () {
  const matrix = loadJson('matrix-pages.json');
  const servicesData = loadJson('services.json');
  const services = servicesData.services || [];
  const siteUrl = (hexo.config.url || 'https://2027jichangtj.vip').replace(/\/$/, '');
  const pages = [];

  const dirLabels = {
    best: '按预算与场景直达',
    guides: '新手避坑与决策',
    wiki: '专线协议与客户端',
    help: '故障诊断与站点服务'
  };

  Object.keys(dirLabels).forEach((dir) => {
    const list = matrix[dir] || [];
    const catLabel = dirLabels[dir];

    list.forEach((item, idx) => {
      const pageUrl = `${siteUrl}/${dir}/${item.slug}.html`;
      const siblings = list.filter((x) => x.slug !== item.slug).slice(idx % Math.max(1, list.length - 4), (idx % Math.max(1, list.length - 4)) + 4);
      const siblingCards = (siblings.length ? siblings : list.filter((x) => x.slug !== item.slug).slice(0, 4))
        .map((sib) => `<div class="service-card"><div><div class="sc-name" style="font-size:15px;">${sib.kw}</div><div class="sc-summary">${sib.tldr.slice(0, 62)}...</div></div><div class="sc-actions"><a class="btn-outline-sm" href="/${dir}/${sib.slug}.html">阅读详情 →</a></div></div>`)
        .join('\n');

      const detail = bestDetails[item.slug];
      const faqs = detail
        ? [
            { q: detail.faqQ, a: detail.faqA },
            { q: `2027 年选择「${item.kw}」最核心的判断标准是什么？`, a: `${item.tldr} 选购时建议优先核对线路是否属于 IEPL/IPLC 专线、协议是否支持 VLESS，并坚持首月先选月付实测。` },
            { q: `在「${item.kw}」场景下，客户端怎么搭配最稳？`, a: `电脑端推荐使用基于 Mihomo 内核的 Clash Verge Rev（终端或 Cursor 需开启 TUN 模式），iPhone 推荐 Shadowrocket（小火箭），安卓端推荐 FlClash 或 v2rayNG 并设置电池无限制。` },
            { q: `如何防止「${item.kw}」遇到晚高峰卡顿或跑路风险？`, a: `避免充入不明来源的超低价年付盘；主力选择闪电鼠（8元 sd88）或大佬云（8元 dly88）月付，重要工作建议搭配 7 元光年梯做双线容灾备份。` }
          ]
        : [
            { q: `关于「${item.kw}」，2027 年最实用的处理原则是什么？`, a: `${item.tldr} 遇到连接异常时先从本地系统时间、代理模式与客户端版本排查，确认无误后再评估上游线路质量。` },
            { q: `为什么很多教程都强调必须先校准设备系统时间？`, a: `因为 2027 年主流的 VLESS 与 Trojan 协议高度依赖 TLS 时间戳校验，设备时间与北京时间误差超过 90 秒就会导致所有节点全部 Timeout 超时。` },
            { q: `开启代理后发现国内网站变慢或流量暴涨怎么办？`, a: `99% 是误选了 Global（全局模式）或让 P2P 下载工具走了代理；只需切回 Rule（规则模式）并将迅雷/网盘加入直连即可。` }
          ];

      const faqHtml = faqs.map((f) => `<details style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 16px;margin-bottom:10px;"><summary style="font-weight:700;cursor:pointer;">${f.q}</summary><p style="margin:8px 0 0;font-size:13px;line-height:1.75;color:#334155;">${f.a}</p></details>`).join('\n');

      let bodyHtml = `
<nav style="font-size:12px;color:#64748b;margin-bottom:14px;">
  <a href="/index.html">首页</a> &gt; <a href="/${dir === 'best' ? 'recommend' : dir === 'guides' ? 'topics' : dir === 'wiki' ? 'tutorial' : 'about'}/">${catLabel}</a> &gt; <span>${item.kw}</span>
</nav>

<blockquote><strong>核心结论（TL;DR）：</strong>${item.tldr}</blockquote>
`;

      if (dir === 'best') {
        const sortKey = (detail && detail.sort) || 'rank';
        const matched = getFilteredSortedBrands(services, item.filter, sortKey);
        const cards = matched.map((s) => {
          const promo = s.promoCode ? `<button type="button" class="copy-code-btn" data-code="${s.promoCode}">优惠码: ${s.promoCode}</button>` : `<span class="sc-tag">${s.promoNote || '直购'}</span>`;
          return `<div class="service-card ${s.featured ? 'is-featured' : ''}"><div><div class="sc-header"><span class="sc-rank ${s.rank <= 3 ? 'rank-' + s.rank : ''}">第${s.rank}名${s.featured ? ' 主推' : ''}</span><span class="sc-rating">★ ${s.rating}</span></div><div class="sc-name">${s.name}</div><div class="sc-tags"><span class="sc-tag tag-price">${s.priceText}起</span><span class="sc-tag tag-line">${s.lineType}</span><span class="sc-tag">${s.protocol}</span></div><div class="sc-summary">${s.summary}</div></div><div class="sc-actions">${promo}<div style="display:flex;gap:6px;"><a class="btn-outline-sm" href="/brands/${s.id}/">档案</a><a class="btn-primary-sm" href="/go.html?id=${s.id}" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网</a></div></div></div>`;
        }).join('\n');

        const rows = matched.map((s) => `<tr><td><strong>第${s.rank}名 ${s.name}</strong></td><td>${s.priceText}</td><td>${s.lineType}</td><td>${s.scores.stability} / 10</td><td>${s.tier} · ${(s.aiSupport || []).slice(0, 2).join('/')}</td><td>${(s.cons && s.cons[0]) || '建议首月月付实测'}</td></tr>`).join('\n');
        const analysisHtml = (detail && detail.analysis) || '';
        const pitfallsHtml = ((detail && detail.pitfalls) || []).map((p) => `<li>${p}</li>`).join('\n');

        bodyHtml += `
<h2>一、${item.kw}：深度需求分析与实测对比</h2>
<p>${analysisHtml}</p>
<div class="ranking-table-wrap"><table class="ranking-table">
  <thead><tr><th>品牌</th><th>起步月费</th><th>线路类型</th><th>晚高峰评分</th><th>适用人群</th><th>缺点与注意事项</th></tr></thead>
  <tbody>${rows}</tbody>
</table></div>

<h2>二、该场景精选推荐品牌（含推广链接与优惠码）</h2>
<p style="font-size:12.5px;color:#64748b;">商业披露：以下直达按钮含推广链接，通过链接注册可能为本站带来佣金；点击优惠码可一键复制。</p>
<div class="service-grid">${cards}</div>

<h2>三、${item.kw} 专属避坑指南</h2>
<ul>${pitfallsHtml}</ul>`;
      } else {
        bodyHtml += `
<h2>一、核心原理与链路图解</h2>
<p>针对「<strong>${item.kw}</strong>」，理解本地客户端分流、系统时间校验与跨境专线（IEPL/IPLC + VLESS）的协同逻辑至关重要。下图展示了标准接入与排错流程：</p>
${sharedSvgFlow}

<h2>二、分步实操 / 排查清单（Step-by-Step）</h2>
<div class="steps-grid">
  <div class="step-box"><div class="step-num">STEP 1</div><div style="font-weight:700;margin-bottom:4px;">核对基础环境与时间</div><div style="font-size:13px;color:#475569;">开启系统「自动同步时间」（防 TLS/VLESS 握手失败），并彻底关闭冲突的其他 VPN 或加速器。</div></div>
  <div class="step-box"><div class="step-num">STEP 2</div><div style="font-weight:700;margin-bottom:4px;">选用现代 VLESS 客户端</div><div style="font-size:13px;color:#475569;">PC 端用 Clash Verge Rev / v2rayN，iOS 用小火箭 Shadowrocket，安卓用 FlClash / v2rayNG。</div></div>
  <div class="step-box"><div class="step-num">STEP 3</div><div style="font-weight:700;margin-bottom:4px;">正确配置 Rule 与 TUN</div><div style="font-size:13px;color:#475569;">日常网页开「规则模式 + 系统代理」，使用终端、Docker、Cursor 时打开「TUN 虚拟网卡」。</div></div>
  <div class="step-box"><div class="step-num">STEP 4</div><div style="font-weight:700;margin-bottom:4px;">选择稳定 IEPL 专线</div><div style="font-size:13px;color:#475569;">若本地排错后晚高峰仍丢包，说明原线路为公网超售，建议切换至闪电鼠（sd88）或大佬云（dly88）。</div></div>
</div>

<h2>三、常见现象与对应排查对照表</h2>
<div class="ranking-table-wrap"><table class="ranking-table">
  <thead><tr><th>常见现象 / 报错</th><th>底层原因</th><th>推荐处置方案</th></tr></thead>
  <tbody>
    <tr><td><strong>所有节点显示 Timeout / -1ms</strong></td><td>设备时间误差 &gt;90 秒或订阅过期</td><td>开启系统自动同步时间，在官网更新最新订阅链接</td></tr>
    <tr><td><strong>ChatGPT / Claude 提示 Access Denied</strong></td><td>误连香港 IP 或节点频繁自动切换</td><td>在策略组手动锁定日本 / 新加坡 / 美国固定节点</td></tr>
    <tr><td><strong>国内微信/淘宝变卡、流量暴涨</strong></td><td>误开 Global 全局模式或 P2P 走代理</td><td>切回 Rule 规则模式，确保国内软件走 DIRECT 直连</td></tr>
    <tr><td><strong>晚高峰 20:00–23:00 频繁转圈</strong></td><td>普通公网国际出口拥堵丢包</td><td>升级至 IEPL/IPLC 专线（如闪电鼠、大佬云、神行加速）</td></tr>
  </tbody>
</table></div>`;
      }

      bodyHtml += `
<h2>四、高频常见问题解答（FAQ）</h2>
${faqHtml}

<h2>五、同主题延伸阅读</h2>
<div class="service-grid">${siblingCards}</div>
`;

      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      };

      const fullContent = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n${bodyHtml}`;

      pages.push({
        path: `${dir}/${item.slug}.html`,
        layout: ['page', 'index'],
        data: {
          title: item.title,
          date: new Date('2026-12-07T04:00:00Z'),
          description: `${item.title} — ${item.tldr}`,
          canonical: pageUrl,
          comments: false,
          content: fullContent
        }
      });
    });
  });

  return pages;
});
