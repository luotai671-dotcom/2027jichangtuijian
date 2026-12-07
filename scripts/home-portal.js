'use strict';

const fs = require('fs');
const path = require('path');

const svgTopology = `
<div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;overflow-x:auto;">
  <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">图解：普通公网中转 vs IEPL / 内网专线跨境链路对比</div>
  <svg viewBox="0 0 680 145" width="100%" style="max-width:680px;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="14" width="110" height="42" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="65" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">你的设备</text>
    <line x1="120" y1="35" x2="175" y2="35" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="175" y="14" width="145" height="42" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="247" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">普通公网跨境出口</text>
    <text x="247" y="47" text-anchor="middle" font-size="10" fill="#dc2626">晚高峰拥堵 / 易丢包</text>
    <line x1="320" y1="35" x2="380" y2="35" stroke="#ef4444" stroke-width="2"/>
    <rect x="380" y="14" width="135" height="42" rx="8" fill="#fff7ed" stroke="#fdba74"/>
    <text x="447" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">延迟飙升 / 视频卡顿</text>

    <rect x="10" y="84" width="110" height="42" rx="8" fill="#ffffff" stroke="#93c5fd"/>
    <text x="65" y="109" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">你的设备</text>
    <line x1="120" y1="105" x2="175" y2="105" stroke="#2563eb" stroke-width="2.5"/>
    <rect x="175" y="84" width="175" height="42" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="262" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">IEPL / 内网专线隧道</text>
    <text x="262" y="117" text-anchor="middle" font-size="10" fill="#2563eb">不过公网墙 · 物理级保障</text>
    <line x1="350" y1="105" x2="405" y2="105" stroke="#10b981" stroke-width="2.5"/>
    <rect x="405" y="84" width="255" height="42" rx="8" fill="#ecfdf5" stroke="#34d399"/>
    <text x="532" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">4K 秒开 · ChatGPT/Claude 稳定</text>
    <text x="532" y="117" text-anchor="middle" font-size="10" fill="#059669">代表：闪电鼠 / 大佬云 / 榴莲云</text>
  </svg>
</div>`;

const svgAiRouting = `
<div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;overflow-x:auto;">
  <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">图解：为什么 ChatGPT / Claude 报错 Access Denied 及正确分流路径</div>
  <svg viewBox="0 0 680 130" width="100%" style="max-width:680px;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="42" width="130" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="75" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">打开 ChatGPT</text>
    <text x="75" y="76" text-anchor="middle" font-size="10" fill="#475569">或 Claude / Cursor</text>
    <line x1="140" y1="64" x2="190" y2="30" stroke="#ef4444" stroke-width="2"/>
    <line x1="140" y1="64" x2="190" y2="96" stroke="#10b981" stroke-width="2"/>
    <rect x="190" y="10" width="215" height="40" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="297" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">❌ 误选香港 (HK) / 自动测速</text>
    <text x="297" y="42" text-anchor="middle" font-size="10" fill="#dc2626">OpenAI 不支持香港 → 触发封锁</text>
    <rect x="190" y="76" width="215" height="40" rx="8" fill="#ecfdf5" stroke="#34d399"/>
    <text x="297" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">✅ 手动锁定 日本 / 新加坡 / 美国</text>
    <text x="297" y="108" text-anchor="middle" font-size="10" fill="#059669">固定节点不横跳 → 零风控秒连</text>
    <line x1="405" y1="96" x2="455" y2="96" stroke="#10b981" stroke-width="2"/>
    <rect x="455" y="76" width="210" height="40" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="560" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">推荐：闪电鼠 / 神行加速 / 隐形人</text>
  </svg>
</div>`;

const visualSetupSteps = `
<div class="steps-grid" style="margin-top:12px;">
  <div class="step-box" style="background:#eff6ff;border-color:#bfdbfe;">
    <div class="step-num">STEP 1</div>
    <div style="font-weight:700;margin-bottom:4px;">官网复制订阅链接</div>
    <div style="font-size:12px;color:#334155;">注册登录后在面板首页点击「一键导入」或「复制 Clash/VLESS 订阅地址」。</div>
  </div>
  <div class="step-box" style="background:#f8fafc;">
    <div class="step-num">STEP 2</div>
    <div style="font-weight:700;margin-bottom:4px;">粘贴导入客户端</div>
    <div style="font-size:12px;color:#334155;">打开 Clash Verge Rev（电脑）或 Shadowrocket（iPhone），粘贴 URL 并更新配置。</div>
  </div>
  <div class="step-box" style="background:#ecfdf5;border-color:#a7f3d0;">
    <div class="step-num" style="color:#059669;">STEP 3</div>
    <div style="font-weight:700;margin-bottom:4px;">开启 Rule 分流与代理</div>
    <div style="font-size:12px;color:#334155;">选择「规则模式 (Rule)」+ 打开「系统代理」开关，测速后选低延迟节点即可。</div>
  </div>
</div>`;

const svgTunVsProxy = `
<div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;overflow-x:auto;">
  <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">图解：系统代理模式 vs TUN 虚拟网卡模式流量接管范围</div>
  <svg viewBox="0 0 680 120" width="100%" style="max-width:680px;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="12" width="315" height="92" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="167" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">系统代理模式 (System Proxy)</text>
    <text x="167" y="55" text-anchor="middle" font-size="11" fill="#475569">✅ Chrome / Edge / 常规软件</text>
    <text x="167" y="75" text-anchor="middle" font-size="11" fill="#dc2626">❌ 终端 git / curl / Docker / 部分游戏不走代理</text>
    <text x="167" y="93" text-anchor="middle" font-size="10" fill="#64748b">日常上网省电首选</text>

    <rect x="350" y="12" width="320" height="92" rx="10" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="510" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">TUN 虚拟网卡模式 (全局接管)</text>
    <text x="510" y="55" text-anchor="middle" font-size="11" fill="#047857">✅ 浏览器 + 终端 + Docker + Cursor + 游戏</text>
    <text x="510" y="75" text-anchor="middle" font-size="11" fill="#1e40af">✅ 配合 Rule 规则依然可以实现国内外分流</text>
    <text x="510" y="93" text-anchor="middle" font-size="10" fill="#3b82f6">程序员与 AI 工具必备</text>
  </svg>
</div>`;

const sections20 = [
  {
    id: 'sec-1',
    title: '2027 稳定性价比机场怎么选？（8元档 IEPL 专线实测推荐）',
    html: `<p><strong>核心结论：</strong>选“稳定又便宜”的机场，不要只看单月最低价，而要看<strong>是否采用 IEPL/内网专线 + VLESS 协议 + 支持月付试错</strong>。以下 4 家均已通过 8 元档位性价比与晚高峰可用性核验：</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>排名与品牌</th><th>起步月费</th><th>线路架构</th><th>协议</th><th>优惠码（点击复制）</th><th>操作</th></tr></thead>
      <tbody>
        <tr class="row-featured"><td><strong>第1名 闪电鼠 (主推)</strong></td><td>8元/月</td><td>IEPL+内网专线</td><td>VLESS</td><td><button type="button" class="copy-code-btn" data-code="sd88">sd88</button></td><td><a class="btn-primary-sm" href="go.html?id=shandianshu" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a></td></tr>
        <tr><td><strong>第2名 大佬云</strong></td><td>8元/月</td><td>IEPL</td><td>VLESS</td><td><button type="button" class="copy-code-btn" data-code="dly88">dly88</button></td><td><a class="btn-outline-sm" href="go.html?id=dalaoyun" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a></td></tr>
        <tr><td><strong>第3名 榴莲云</strong></td><td>8元/月</td><td>IEPL</td><td>VLESS</td><td><button type="button" class="copy-code-btn" data-code="ll88">ll88</button></td><td><a class="btn-outline-sm" href="go.html?id=liulianyun" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a></td></tr>
        <tr><td><strong>第6名 环球梯</strong></td><td>8元/月</td><td>内网专线+IEPL</td><td>VLESS</td><td><button type="button" class="copy-code-btn" data-code="hq66">hq66</button></td><td><a class="btn-outline-sm" href="go.html?id=huanqiuti" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网</a></td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-2',
    title: '学生党 / 低预算 10 元以内平价机场怎么挑？',
    html: `<p><strong>真实痛点：</strong>学生党日常主要是 Google Scholar 查文献、GitHub 拉代码、看 YouTube 公开课与用 ChatGPT/Claude，月流量通常在 50GB–120GB 之间。如果花 30 元/月买高端商务机场显然过剩，但买 1 元机场又会在晚高峰频繁掉线。</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>学生党细分需求</th><th>推荐品牌</th><th>月付成本</th><th>推荐理由</th></tr></thead>
      <tbody>
        <tr><td><strong>极限省钱 / 备用容灾</strong></td><td><a href="brands/guangnianti/index.html">光年梯 (第7名)</a></td><td>7元/月起</td><td>全榜最低入门门槛，IEPL+VLESS 基础检索够用</td></tr>
        <tr><td><strong>主力学习 + AI + 4K</strong></td><td><a href="brands/shandianshu/index.html">闪电鼠 (第1名)</a></td><td>8元/月起（<code>sd88</code>）</td><td>IEPL+内网专线，查资料与看视频兼顾，性价比最高</td></tr>
        <tr><td><strong>日韩流媒体 + 轻量办公</strong></td><td><a href="brands/liulianyun/index.html">榴莲云 (第3名)</a></td><td>8元/月起（<code>ll88</code>）</td><td>订阅分组简洁，手机电脑一键导入零门槛</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-3',
    title: 'ChatGPT / Claude / Cursor 总是报错 Access Denied 怎么办？',
    html: `<p><strong>核心原因：</strong>80% 的 AI 报错不是机场节点坏了，而是客户端开启了“自动测速”，自动连上了延迟最低的<strong>香港（HK）节点</strong>——而 OpenAI 与 Anthropic 官方均封锁香港原生 IP！此外，IP 在美国/日本/新加坡之间频繁横跳也会触发 Claude 风控。</p>
    ${svgAiRouting}
    <div class="method-callout"><strong>三步解决：</strong>① 打开客户端的「策略组」，找到 <code>OpenAI / AI / Proxy</code> 分组；② 手动锁定一个<strong>日本、新加坡或美国</strong>低延迟节点（切勿选香港与自动选择）；③ 建议搭配 IP 纯净度高的 <a href="brands/shandianshu/index.html">闪电鼠</a>、<a href="brands/shenxingjiasu/index.html">神行加速</a>（<code>sx0077</code>）或 <a href="brands/yinxingren/index.html">隐形人</a>（<code>yxr888</code>）。</div>`
  },
  {
    id: 'sec-4',
    title: 'Netflix 4K / Disney+ / YouTube Premium 解锁看哪几个节点？',
    html: `<p>流媒体解锁分为“原生 IP 解锁”与“DNS 解锁”，不同地区片库差异极大（如日本动漫最全、新加坡/美国热剧多、港台支持 B站港澳台番剧）：</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>流媒体平台</th><th>首选解锁地区</th><th>4K 最低带宽要求</th><th>实操避坑提示</th></tr></thead>
      <tbody>
        <tr><td><strong>Netflix 4K 非自制剧</strong></td><td>新加坡 / 日本 / 台湾 / 美国</td><td>25 Mbps+</td><td>避免选标明“仅自制剧”的节点；优先 1x 倍率专线</td></tr>
        <tr><td><strong>Disney+</strong></td><td>香港 / 新加坡 / 日本</td><td>25 Mbps+</td><td>香港节点加载字幕与 4K 封面响应极快</td></tr>
        <tr><td><strong>YouTube 4K 60fps</strong></td><td>香港 / 台湾 / 日本</td><td>40 Mbps+</td><td>优先选延迟 &lt;60ms 的 IEPL 节点，拖动进度条不缓冲</td></tr>
        <tr><td><strong>B站港澳台番剧</strong></td><td>香港 / 台湾</td><td>15 Mbps+</td><td>需在分流规则中把 B站港澳台单独指向港台节点</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-5',
    title: '晚高峰（20:00–23:00）卡顿丢包怎么解决？',
    html: `<p><strong>现象解析：</strong>为什么很多机场白天测速能跑 300Mbps，一到晚上 8 点看 1080p 都卡？因为国内家庭宽带在晚高峰的国际出口带宽严重拥堵，普通公网中转节点丢包率会从 0% 飙升至 15%–30%。</p>
    <ul>
      <li><strong>治本方案（换专线）</strong>：升级为 <strong>IEPL / IPLC 专线机场</strong>（跨境段走独立专线隧道，不过拥堵的公网出口），例如 <a href="brands/shandianshu/index.html">闪电鼠</a>、<a href="brands/dalaoyun/index.html">大佬云</a>、<a href="brands/shenxingjiasu/index.html">神行加速</a>。</li>
      <li><strong>三网宽带选节点技巧</strong>：电信用户晚高峰优先测试<strong>日本/新加坡</strong>；移动用户优先测试<strong>香港/新加坡</strong>；联通用户三地表现均较均衡。</li>
      <li><strong>协议切换</strong>：若面板同时提供旧协议与 VLESS，优先切换至 <strong>VLESS</strong> 节点降低重传延迟。</li>
    </ul>`
  },
  {
    id: 'sec-6',
    title: 'IEPL、IPLC 与内网专线到底有什么区别？',
    html: `${svgTopology}
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>线路类型</th><th>物理层级</th><th>抗封锁与晚高峰表现</th><th>代表品牌</th></tr></thead>
      <tbody>
        <tr><td><strong>IEPL 专线</strong></td><td>二层国际以太网专线</td><td>延迟低、抖动小、性价比高</td><td>闪电鼠、大佬云、榴莲云</td></tr>
        <tr><td><strong>IPLC 专线</strong></td><td>一层国际专线电路</td><td>隔离度极高、敏感期抗干扰强</td><td>隐形人、光速云、速界</td></tr>
        <tr><td><strong>内网专线+IEPL</strong></td><td>国内骨干内网+IEPL</td><td>三网入口到跨境网关双段冗余</td><td>闪电鼠、环球梯</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-7',
    title: '2027 年为什么主流机场都在推 VLESS 协议？',
    html: `<p><strong>技术演进：</strong>早期机场普遍使用 Shadowsocks 或 VMess，但在 IEPL/IPLC 专线自带隧道加密的前提下，VMess 的对称加密属于“重复加密”，不仅浪费手机 CPU 算力、导致发热掉电，还会增加 TLS 握手耗时。</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>协议名称</th><th>加密开销与续航</th><th>握手速度 (TTFB)</th><th>2027 推荐度</th></tr></thead>
      <tbody>
        <tr><td><strong>VLESS</strong></td><td>极低（无冗余加密，手机更省电）</td><td>极快（网页/AI 响应更敏锐）</td><td>★★★★★ 首选标配</td></tr>
        <tr><td><strong>Trojan</strong></td><td>低（伪装 HTTPS 流量）</td><td>快</td><td>★★★★☆ 良好备选</td></tr>
        <tr><td><strong>VMess</strong></td><td>偏高（历史兼容协议）</td><td>中等</td><td>★★☆☆☆ 逐步淘汰</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-8',
    title: 'Windows / macOS 电脑端图文配置教程（附客户端推荐）',
    html: `${visualSetupSteps}
    <div class="ranking-table-wrap" style="margin-top:12px;"><table class="ranking-table">
      <thead><tr><th>客户端</th><th>内核</th><th>适用系统</th><th>推荐理由</th></tr></thead>
      <tbody>
        <tr><td><strong>Clash Verge Rev</strong></td><td>Mihomo</td><td>Win / macOS / Linux</td><td>2027 桌面端主力，TUN 模式与规则分流最完善</td></tr>
        <tr><td><strong>Mihomo Party</strong></td><td>Mihomo</td><td>Win / macOS / Linux</td><td>开箱即用，对 DNS 覆写与新手界面更友好</td></tr>
        <tr><td><strong>v2rayN</strong></td><td>Xray / sing-box</td><td>Win / macOS / Linux</td><td>老牌极客经典，支持自由切换内核</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-9',
    title: 'iPhone / iPad 苹果手机怎么选客户端与下载？',
    html: `<p><strong>下载前提（新手必看）：</strong>由于政策原因，所有代理软件均已从中国大陆区 App Store 下架。你需要先在手机「App Store」退出当前国区账号，登录<strong>美区、港区或台区 Apple ID</strong> 后再搜索下载（切勿在手机「设置 → iCloud」登录他人账号，只登录 App Store！）。</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>iOS 客户端</th><th>价格模式</th><th>VLESS 支持</th><th>适用人群</th></tr></thead>
      <tbody>
        <tr><td><strong>Shadowrocket（小火箭）</strong></td><td>一次性买断（约 $2.99）</td><td>原生支持</td><td>90% 苹果用户的首选，省电、稳定、机场一键导入</td></tr>
        <tr><td><strong>Stash</strong></td><td>买断制</td><td>原生支持</td><td>完美复用桌面端 Clash YAML 配置与规则覆写</td></tr>
        <tr><td><strong>sing-box / Hiddify</strong></td><td>免费开源</td><td>原生支持</td><td>不想额外花钱购买软件的用户</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-10',
    title: 'Android 安卓手机客户端推荐与后台防杀设置',
    html: `<p><strong>客户端推荐：</strong>安卓端原生支持 VLESS 的主力客户端包括 <strong>FlClash</strong>（界面统一）、<strong>Clash Meta for Android</strong>（兼容 Clash 订阅）、<strong>v2rayNG</strong>（轻量经典）及 <strong>Karing</strong>。</p>
    <div class="method-callout"><strong>解决锁屏几分钟就断网的 3 个设置：</strong>① 打开手机「设置 → 应用管理 → 找到客户端 → 省电策略」，改为<strong>无限制</strong>；② 开启「允许自启动」与「关联启动」；③ 在系统最近任务界面下拉该客户端卡片，点击<strong>小锁图标锁定后台</strong>。</div>`
  },
  {
    id: 'sec-11',
    title: '家庭软路由（OpenWrt / OpenClash）多设备并发怎么选机场？',
    html: `<p><strong>家庭场景痛点：</strong>全屋挂软路由时，手机、平板、Apple TV（看 4K Netflix/Disney+）、台式机与智能设备会同时在线，如果机场限制“仅限 2 台设备”或不支持多并发，很容易被封号或频繁断连。</p>
    <ul>
      <li><strong>OpenClash 必调参数</strong>：在插件设置中切换为 <strong>Meta（Mihomo）内核</strong>，DNS 模式选 <strong>Fake-IP</strong>，并开启「绕过中国大陆 IP」减轻路由 CPU 压力。</li>
      <li><strong>机场推荐</strong>：优先选择并发限制宽松的 <a href="brands/yunjiexian/index.html">云界线 (第5名)</a>（15元/月起 · 优惠码 <code>yjx888</code>）或 <a href="brands/shandianshu/index.html">闪电鼠 (第1名)</a> 高阶多设备套餐。</li>
    </ul>`
  },
  {
    id: 'sec-12',
    title: '月付、季付、年付、按量不限时套餐哪种最划算？',
    html: `<div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>计费周期</th><th>适用人群</th><th>资金风险</th><th>实操建议</th></tr></thead>
      <tbody>
        <tr><td><strong>月付（7–25元）</strong></td><td>所有新用户 / 短期需求</td><td><span class="risk-badge risk-low">极低</span></td><td>首月必选月付实测本地晚高峰与流媒体表现</td></tr>
        <tr><td><strong>季付 / 年付</strong></td><td>已实测稳定的长期用户</td><td><span class="risk-badge risk-mid">中等</span></td><td>仅建议对运营 2 年以上且本地已验证的品牌使用</td></tr>
        <tr><td><strong>不限时流量包</strong></td><td>极低频备用 / 应急查资料</td><td><span class="risk-badge risk-low">低</span></td><td>适合作为主力机场之外的第二条容灾备份</td></tr>
      </tbody>
    </table></div>`
  },
  {
    id: 'sec-13',
    title: '“一元机场 / 免费梯子 / 免费 VPN”为什么千万别用来办公？',
    html: `<p>一条真实的 IEPL/IPLC 跨境专线有着刚性的物理机房与带宽成本。号称“1元包年不限流量”或“永久免费”的工具，本质上是通过以下三种方式维持：</p>
    <ul>
      <li><strong>百倍超售公网节点</strong>：上千人挤在同一台廉价 VPS 上，晚高峰丢包超 40%，打开 Google 都要等 10 秒，且 IP 100% 被 ChatGPT/Claude 拉黑。</li>
      <li><strong>流量劫持与隐私风险</strong>：部分免费客户端内置广告 SDK 甚至收集用户访问记录与 Cookie，绝对禁止用于网银、跨境电商后台或公司业务。</li>
      <li><strong>短期收割跑路</strong>：用 9.9 元包年吸引大量用户充值后，1–2 个月内直接关站失联，没有任何退款渠道。</li>
    </ul>`
  },
  {
    id: 'sec-14',
    title: '机场订阅导入失败 / 节点全部超时（Timeout）怎么快速排查？',
    html: `<p>遇到订阅更新失败或节点全部显示 Timeout，按以下 4 步排查 95% 能当场解决：</p>
    <ol style="margin:0;padding-left:20px;font-size:14px;line-height:1.85;">
      <li><strong>第一步：校准系统时间</strong>（最常见！）—— 电脑或手机时间误差超过 90 秒会导致 VLESS/TLS 握手全部失败，开启「自动同步时间」即恢复。</li>
      <li><strong>第二步：关闭冲突软件</strong> —— 确保没有同时开启其他 VPN、网易UU/雷神加速器或旧版代理。</li>
      <li><strong>第三步：切换备用订阅链接</strong> —— 在官网面板复制备用订阅域名，或开启已有可用节点后再点「更新订阅」。</li>
      <li><strong>第四步：升级客户端版本</strong> —— 将 Clash / Shadowrocket 更新至最新版以兼容新节点参数。</li>
    </ol>`
  },
  {
    id: 'sec-15',
    title: '系统代理模式 vs TUN（虚拟网卡）模式有什么区别？',
    html: `${svgTunVsProxy}`
  },
  {
    id: 'sec-16',
    title: '什么是“节点倍率”（0.5x / 1x / 2x / 5x）？怎么防流量偷跑？',
    html: `<p><strong>倍率计算公式：</strong><code>实际扣除套餐流量 = 实际使用流量 × 节点倍率</code>。很多新手买了 100GB 套餐，看两部电影就没流量了，往往是因为误连了 <code>3x</code> 或 <code>5x</code> 高倍率节点。</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>节点标识</th><th>扣除比例</th><th>常见节点类型</th><th>使用建议</th></tr></thead>
      <tbody>
        <tr><td><code>0.5x</code></td><td>用 1GB 仅扣 0.5GB</td><td>下载专用 / 冷门地区节点</td><td>下载大文件、拉取镜像时优先选用</td></tr>
        <tr><td><code>1x</code></td><td>用 1GB 扣 1GB（标准）</td><td>主力 IEPL 港/日/新/美节点</td><td>日常网页、AI 办公与 4K 观影主力</td></tr>
        <tr><td><code>2x - 5x</code></td><td>用 1GB 扣 2–5GB</td><td>高成本 IPLC / 稀缺家宽节点</td><td>仅在需要高纯净度 IP（如跨境店铺/防风控）时开启</td></tr>
      </tbody>
    </table></div>
    <p style="font-size:13px;color:#475569;"><strong>防偷跑必做：</strong>在客户端 Rule 分流模式下，确保迅雷、qBittorrent、百度网盘、Steam 下载等走 <code>DIRECT（直连）</code>，避免 P2P 上传把外网流量跑光。</p>`
  },
  {
    id: 'sec-17',
    title: 'TikTok 跨境运营 / 外贸独立站对节点 IP 有什么特殊要求？',
    html: `<p><strong>核心痛点：</strong>做 TikTok 矩阵养号、直播带货，或登录 Shopify / Amazon / PayPal 跨境后台时，最怕遇到<strong>“0 播放限流”</strong>或<strong>“账号触发二步验证封号”</strong>。普通万人共享的公网数据中心 IP 已被平台标记为高风险。</p>
    <ul>
      <li><strong>三大硬性指标</strong>：① <strong>IP 地区一致性</strong>（美区账号绝不能一会儿日本一会儿美国）；② <strong>高纯净度 IPLC 专线</strong>（降低邻近用户违规连坐风险）；③ <strong>关闭 WebRTC 泄漏</strong>（防止暴露真实国内 IP）。</li>
      <li><strong>推荐品牌</strong>：优先考虑定位高纯净度 IPLC 专线的 <a href="brands/yinxingren/index.html">隐形人 (第9名)</a>（24元/月起 · 优惠码 <code>yxr888</code>）或 <a href="brands/lingdongyun/index.html">灵动云 (第14名)</a>（20元/月起 · 优惠码 <code>ld888</code>），并在客户端严格固定单一目标国家节点。</li>
    </ul>`
  },
  {
    id: 'sec-18',
    title: '游戏联机加速与普通科学上网机场能通用吗？',
    html: `<p><strong>实话实说：</strong>“能用，但看游戏类型”。机场与游戏加速器在底层网络优化方向上存在本质差异：</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>游戏类型</th><th>IEPL 机场 + TUN 模式表现</th><th>是否需要专用游戏加速器</th></tr></thead>
      <tbody>
        <tr><td><strong>手游 / 抽卡 / 回合制（原神国际服、BA 等）</strong></td><td>完美胜任，登录更新与日常联机流畅</td><td>不需要，用机场即可</td></tr>
        <tr><td><strong>Steam 下载 / 商店浏览 / 社区</strong></td><td>极快，配合 IEPL 专线满速下载</td><td>不需要</td></tr>
        <tr><td><strong>FPS 竞技 / 主机 NAT（APEX、CS2、Switch 联机）</strong></td><td>对 UDP 转发与 NAT 类型敏感，偶有抖动</td><td><strong>建议搭配专用游戏加速器</strong></td></tr>
      </tbody>
    </table></div>
    <p style="font-size:13px;color:#475569;">若需兼顾低延迟联机与日常科学上网，可优先测试 <a href="brands/shenxingjiasu/index.html">神行加速 (第4名)</a>（<code>sx0077</code>）或 <a href="brands/shandianshu/index.html">闪电鼠 (第1名)</a>（<code>sd88</code>）并开启 TUN 模式。</p>`
  },
  {
    id: 'sec-19',
    title: '如何提前识别“机场跑路”前兆？2027 防坑自查清单',
    html: `<p>机场行业属于预付费服务，掌握以下 4 个高危跑路前兆，能帮你避免充完年付就失联的损失：</p>
    <ul>
      <li><strong>高危信号 ①：突然推出“买一年送一年”或砍掉月付</strong> —— 只留大额年付入口往往是资金链紧张、准备收割最后一波的信号。</li>
      <li><strong>高危信号 ②：工单超过 72 小时无回复且大面积节点红字超时</strong> —— 运维团队已停摆或失联。</li>
      <li><strong>高危信号 ③：官网域名频繁无法打开且未发布备用域名通知</strong> —— 缺乏基本灾备运维能力。</li>
      <li><strong>高危信号 ④：节点地区大面积缩水，只剩少数高延迟冷门节点</strong> —— 上游专线欠费被清退。</li>
    </ul>
    <div class="method-callout"><strong>最稳妥的“一主一备”容灾方案：</strong>主力选用 <a href="brands/shandianshu/index.html">闪电鼠</a>（8元/月起 · 优惠码 <code>sd88</code>），再花 7 元搭配 <a href="brands/guangnianti/index.html">光年梯</a> 作为备用，月均合计仅 15 元即可实现全年不断线。</div>`
  },
  {
    id: 'sec-20',
    title: '传统海外商业 VPN 与国内专线机场全面对比',
    html: `<p>很多刚接触外网的新手会习惯性搜索“VPN推荐”，但实际购买后会发现海外知名商业 VPN 在国内经常连不上、速度慢且价格昂贵。以下是两者的核心对比：</p>
    <div class="ranking-table-wrap"><table class="ranking-table">
      <thead><tr><th>对比维度</th><th>传统海外商业 VPN</th><th>国内 IEPL/IPLC 专线机场（如闪电鼠）</th></tr></thead>
      <tbody>
        <tr><td><strong>月均价格</strong></td><td>50–90 元/月（常需按年预付）</td><td><strong>7–25 元/月（闪电鼠仅 8 元起）</strong></td></tr>
        <tr><td><strong>跨境抗封锁</strong></td><td>较弱，OpenVPN/WireGuard 易被识别阻断</td><td><strong>极强，IEPL/IPLC 专线不过公网墙</strong></td></tr>
        <tr><td><strong>分流体验</strong></td><td>多数仅全局代理，开了后微信/淘宝变慢</td><td><strong>Rule 智能分流，国内外互不干扰</strong></td></tr>
        <tr><td><strong>流媒体与 AI</strong></td><td>部分 IP 被 Netflix/ChatGPT 封锁严重</td><td><strong>专为国内用户优化原生/纯净解锁</strong></td></tr>
      </tbody>
    </table></div>`
  }
];

function buildHomePortalHtml() {
  const dataPath = path.join(hexo.base_dir, 'src', 'data', 'services.json');
  let data = { site: {}, services: [] };
  try {
    data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } catch (e) {
    return '';
  }

  const services = data.services || [];
  const top3 = services.slice(0, 3);

  const cardsHtml = top3
    .map((s) => {
      const rankClass = `rank-${s.rank}`;
      const featuredClass = s.featured ? 'is-featured' : '';
      const promoHtml = s.promoCode
        ? `<button type="button" class="copy-code-btn" data-code="${s.promoCode}" title="点击复制优惠码">优惠码: ${s.promoCode}</button>`
        : `<span class="sc-tag">${s.promoNote || '直购优惠'}</span>`;
      const prosLine = (s.pros && s.pros[0]) ? s.pros[0] : '';
      const consLine = (s.cons && s.cons[0]) ? s.cons[0] : '建议首月月付实测';

      return `
      <div class="service-card ${featuredClass}">
        <div>
          <div class="sc-header">
            <span class="sc-rank ${rankClass}">第${s.rank}名${s.featured ? ' 主推' : ''}</span>
            <span class="sc-rating">★ ${s.rating}</span>
          </div>
          <div class="sc-name">${s.name}</div>
          <div class="sc-tags">
            <span class="sc-tag tag-price">${s.priceText}起</span>
            <span class="sc-tag tag-line">${s.lineType}</span>
            <span class="sc-tag">${s.protocol}</span>
          </div>
          <div class="sc-summary" style="margin-bottom:8px;"><strong>适用：</strong>${s.tier} · ${(s.aiSupport || []).slice(0, 3).join('/')}</div>
          <div style="font-size:12px;color:#047857;margin-bottom:4px;">+ ${prosLine}</div>
          <div style="font-size:12px;color:#b91c1c;margin-bottom:10px;">! ${consLine}</div>
        </div>
        <div class="sc-actions">
          ${promoHtml}
          <div style="display:flex;gap:6px;">
            <a class="btn-outline-sm" href="brands/${s.id}/index.html">档案评测</a>
            <a class="btn-primary-sm" href="go.html?id=${s.id}" target="_blank" rel="nofollow sponsored noopener noreferrer">直达官网</a>
          </div>
        </div>
      </div>`;
    })
    .join('\n');

  const tocHtml = sections20
    .map((sec) => `<a class="toc-item" href="#${sec.id}">${sec.title}</a>`)
    .join('\n');

  const sectionsHtml = sections20
    .map(
      (sec) => `
      <div id="${sec.id}" class="method-sec">
        <h3>${sec.title}</h3>
        ${sec.html}
      </div>`
    )
    .join('\n');

  return `
<section class="home-portal-block" style="margin-bottom: 28px;">
  <div id="home-hero" class="portal-hero">
    <div style="display:inline-block;background:rgba(56,189,248,0.2);color:#bae6fd;font-size:12px;font-weight:700;padding:2px 10px;border-radius:999px;margin-bottom:8px;">编辑部严选 · 2027 年度主推</div>
    <h1 style="color:#fff;margin:0 0 8px;font-size:23px;border:none;padding:0;">2027机场推荐 · 闪电鼠 & 23家专线机场实测导航</h1>
    <p>专注真实晚高峰测速、流媒体 4K 解锁、ChatGPT / Claude 连通率与防跑路评估。年度主推 <strong>闪电鼠（8元/月起 · IEPL+内网专线 · VLESS）</strong>。</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
      <span class="sc-tag" style="background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.2);">线路：IEPL+内网专线</span>
      <span class="sc-tag" style="background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.2);">协议：VLESS</span>
      <span class="sc-tag" style="background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.2);">门槛：8元/月起</span>
      <span class="sc-tag" style="background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.2);">安全评级：低风险</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
      <button type="button" class="copy-code-btn" data-code="sd88">优惠码：sd88（点击复制）</button>
      <a class="btn-primary-sm" style="padding:8px 14px;font-size:13px;" href="go.html?id=shandianshu" target="_blank" rel="nofollow sponsored noopener noreferrer">前往官网 →</a>
      <a class="btn-outline-sm" style="padding:8px 14px;font-size:13px;" href="2026/12/07/review-shandianshu/index.html">查看详情评测</a>
      <a class="btn-outline-sm" style="padding:8px 14px;font-size:13px;" href="ranking/index.html">23家完整排行榜</a>
    </div>
    <div style="font-size:12px;color:#94a3b8;margin-top:10px;">含推广链接，通过链接注册可能为本站带来佣金。</div>
  </div>

  <div id="home-top3" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
    <h2 style="margin:0;border:none;padding:0;font-size:19px;">2027 核心梯队 Top 3 精选推荐</h2>
    <span style="font-size:12px;color:#64748b;">含推广链接，通过链接注册可能为本站带来佣金 · <a href="ranking/index.html" style="font-size:13px;font-weight:600;">查看全部 23 名 →</a></span>
  </div>
  <div class="service-grid">
    ${cardsHtml}
  </div>

  <nav id="home-toc-nav" class="toc-card" aria-label="2027机场推荐热搜问题快速导航">
    <h2 style="margin:0 0 12px;border:none;padding:0;font-size:17px;">2027 机场推荐 20 大热搜问题快速导航</h2>
    <div class="toc-grid">
      ${tocHtml}
    </div>
  </nav>

  ${sectionsHtml}
</section>
<div id="home-latest-posts" style="display:flex;align-items:center;justify-content:space-between;margin: 12px 0 16px; padding-bottom: 10px; border-bottom: 2px solid #e2e8f0;">
  <h2 style="margin:0;border:none;padding:0;font-size:19px;">最新深度评测与百科文章</h2>
  <a href="archives/index.html" style="font-size:13px;font-weight:600;">查看全部归档 →</a>
</div>
`;
}

function buildHomeSidebarTocHtml() {
  const tocEntries = [
    { id: 'home-hero', title: '闪电鼠（2027 年度主推专线）', active: true },
    { id: 'home-top3', title: '2027 核心梯队 Top 3 精选推荐' },
    { id: 'home-toc-nav', title: '20 大热搜问题快速导航' },
    ...sections20.map((sec) => ({ id: sec.id, title: sec.title })),
    { id: 'home-latest-posts', title: '最新深度评测与百科文章' }
  ];

  const itemsHtml = tocEntries
    .map((entry, idx) => {
      const activeClass = entry.active ? ' active' : '';
      return `<li class="nav-item nav-level-2${activeClass}"><a class="nav-link" href="#${entry.id}" title="${entry.title}"><span class="nav-number">${idx + 1}.</span> <span class="nav-text">${entry.title}</span></a></li>`;
    })
    .join('');

  return `
    <div class="sidebar-inner sidebar-nav-active sidebar-toc-active sidebar-home-toc">
      <ul class="sidebar-nav">
        <li class="sidebar-nav-toc">文章目录</li>
      </ul>
      <div class="sidebar-panel-container">
        <!--noindex-->
        <div class="post-toc-wrap sidebar-panel">
          <div class="post-toc animated"><ol class="nav">${itemsHtml}</ol></div>
        </div>
        <!--/noindex-->
      </div>
    </div>`;
}

hexo.extend.filter.register('after_render:html', function (str, data) {
  if (data.path !== 'index.html') return str;
  const portalHtml = buildHomePortalHtml();
  let out = str;
  if (portalHtml) {
    out = out.replace(
      '<div class="main-inner index posts-expand">',
      `<div class="main-inner index posts-expand">\n${portalHtml}`
    );
  }
  const sidebarTocHtml = buildHomeSidebarTocHtml();
  if (sidebarTocHtml) {
    out = out.replace('<aside class="sidebar">', `<aside class="sidebar">\n${sidebarTocHtml}`);
  }
  return out;
});
