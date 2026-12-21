window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.zh = {
  meta_title: "QuantDeck Workstation — 量化研究简报与竞品客观审计",
  back_home: "← 返回 QuantDeck 首页",
  kicker: "量化交易系统评测 · 专论第 14 期",
  masthead_meta: "ISSN 2998-410X · 2026年12月 · 本地优先架构",
  h1: 'QuantDeck Workstation：<span class="headline-accent">客观架构与竞品对比审计</span>',
  standfirst: "对这款不足 5 MB 的 Windows 桌面工作站进行独立评估——它整合了多券商执行、阶梯追踪止损、向量化真实 Bid/Ask 回测与无代码 AI 扩展能力，并与 TradingView、MetaTrader 5 和 cTrader 进行坦诚对比。",
  byline_scope_label: "评测范围",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "研究方法",
  byline_method_val: "SDK 契约审查、功能矩阵与总体拥有成本 (TCO) 建模",
  tel: [
    { label: "安装包体积", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "并发图表数", val: "16–24 窗格", note: "免费版即包含" },
    { label: "终身买断价格", val: "$49 / $199", note: "Pro 与 Premium 一次性付费" },
    { label: "数据与券商网关", val: "9 个网关", note: "127.0.0.1:8765 本地运行" }
  ],
  nav_label: "章节",
  nav_btns: ["01 核心论点", "02 多券商", "03 图表架构", "04 阶梯止损", "05 回测引擎", "06 AI 蓝图", "07 对比矩阵", "08 成本模型", "09 局限性", "10 最终结论"],
  footer_brand: "QuantDeck Workstation · 量化研究简报",
  f01: {
    kicker: "第 01 节 · 架构前提",
    h2: "01. 核心论点与交易终端碎片化痛点",
    tag: "系统架构",
    footer_tag: "架构前提",
    p1: "现代零售交易员与自营公司（Prop-Firm）交易者普遍处于割裂的软件栈中：技术分析通常在 TradingView 网页标签页中进行（仅为了同屏查看 2 到 8 张图表就需每月支付 $14.95 至 $59.95 订阅费），下单却需手动切换至陈旧的 MetaTrader 5 (MT5) 或耗费资源的 cTrader 桌面端；而量化回测与自动化执行则被孤立在 Python Notebook 中，很难与实盘点差保持一致。",
    p2: 'QuantDeck Workstation 通过将图表、执行、回测与自动化机器人编排统一到绑定于 <span class="mono-inline">127.0.0.1:8765</span> 的单一本地桌面运行时中，直击这一碎片化问题。它不转售第三方行情订阅（这是云端图表平台的主要成本驱动因素），而是直接连接交易者已有的券商账户凭证，或接入 Yahoo Finance 与本地 MT5 IPC 等免费公共网关。',
    p3: '<span class="run-in">本地编译级性能。</span>虽然图形界面基于 Chromium/Edge 内的 TradingView Lightweight Charts v4 构建，但公式计算、向量化 Tick 模拟与授权校验等重计算模块均被编译为原生 x64 C/C++ 机器码（<span class="mono-inline">.pyd</span>），运行在 Python 3.12 FastAPI 后端之上。最终独立安装包仅约 4.96–5.04 MB，券商 API 密钥严格保存在本地 <span class="mono-inline">config/app_config.json</span> 中，零云端遥测。',
    quote: "“通过将图表体验与持续的云端数据租金解耦，QuantDeck 将多网格分析变成免费的本地基础设施，并通过执行工具与自动化模块实现变现。”",
    quote_cite: "设计前提 · 架构评估"
  },
  f02: {
    kicker: "第 02 节 · 连接与隔离",
    h2: "02. 多券商同步执行与槽位隔离机制",
    tag: "执行路由",
    footer_tag: "连接与隔离",
    p1: "多账户与 Prop-Firm 交易员经常需要在不同平台间切换：例如在 MT5 考核账户上做黄金剥头皮、在 cTrader 上交易主要外汇货币对、在周末用 SimpleFX 交易加密货币 CFD。同时运行三个独立桌面终端不仅增加认知负荷，也极易在高波动时段发生跨账户误操作。",
    p2: 'QuantDeck 通过 <span class="run-in">槽位隔离路由（Slot-Isolated Routing）</span> 解决该问题。多图表网格中的每个单元格都拥有独立的券商绑定与行情源。槽位 1 可通过本地 IPC 直连 MT5 执行 XAUUSD，槽位 2 可通过 cTrader Open API 执行 EURUSD，槽位 3 可通过 SimpleFX API 执行 BTCUSD——全部在同一画布上运行，杜绝跨账户串单。',
    p3: '<span class="run-in">9 个经验证的数据网关与真实保证金核算。</span>除交易券商外，QuantDeck 还集成了 Yahoo Finance、Binance 现货/合约、Settrade Open API（泰国 SET/TFEX）、Polygon.io、TwelveData 与本地 Tick 归档。其执行工具箱基于券商实时参数（包括 cTrader 原生 <span class="mono-inline">usedMargin</span> 与账户杠杆）精确计算余额、净值、已用保证金、可用保证金与保证金比例。'
  },
  fig1: {
    title: "图 1. 本地优先的多券商拓扑结构与槽位隔离",
    caption: "每个图表单元格独立绑定券商，防止串单并将所有 API 凭证留在本地。",
    source: "来源：QuantDeck Workstation v2.3.46–v2.4.50 技术规格与目录架构。",
    svg_chart_hdr: "图表工作区 (LIGHTWEIGHT v4)",
    svg_s1_sub: "独立 IPC 下单通道",
    svg_s2_sub: "独立 Open API 会话",
    svg_s3_sub: "独立 REST/WS 行情流",
    svg_eng_hdr: "本地引擎 · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + 原生 C/C++ (.pyd)",
    svg_e1: "• 阶梯止损与点差保护",
    svg_e2: "• 动态 % 风险自动算手",
    svg_e3: "• 4 阶段自动新闻风控引擎",
    svg_e4: "• 向量化 Bid/Ask 回测器",
    svg_vault_h: "本地保险箱: config/app_config.json",
    svg_vault_s: "零云端密钥传输",
    svg_b1: "执行券商",
    svg_b2: "交易所与行情源",
    svg_b3: "本地归档与机器学习"
  },
  f03: {
    kicker: "第 03 节 · 图表经济学",
    h2: "03. 统一窗格体验与多网格容量",
    tag: "图表栈",
    footer_tag: "图表经济学",
    p1: "传统券商终端在多图表体验上各有痛点：MT5 的子窗口僵硬固定且缺乏顺滑的跨窗格十字线同步，而 cTrader 虽视觉更好但在多图布局下 CPU 占用偏高。TradingView 虽解决了流畅度问题，却对多图表设置了严格付费墙：免费版 1 图、Essential 2 图、Plus 4 图、Premium 8 图（约 $719/年）。",
    p2: 'QuantDeck 在社区免费版中直接提供 <span class="run-in">1 至 16 个并发图表槽位</span>（通过自由布局引擎可扩展至 24 图，支持 <span class="mono-inline">1,3,2</span> 等列语法或 <span class="mono-inline">1:1,2:3,3:2</span> 等行比例）。当活跃图表超过 6 个时，放大单个图表会自动触发 <span class="run-in">智能计算暂停（Smart Compute Pause）</span>，暂时停止被遮挡窗格的后台渲染。',
    p3: '<span class="run-in">无嵌套滚动条的机构级工具。</span>其统一窗格栈将时间轴整合到底部单一 X 轴，支持用 <span class="mono-inline">▲ / ▼</span> 调整副图顺序及双击全屏展开。70 多种绘图工具——包括 Shift 45° 趋势角、价格标注、XABCD 谐波形态、锚定 VWAP（±1σ、±2σ）、成交量分布（POC 与 70% 价值区）以及合成价差图（<span class="mono-inline">XAUUSD/XAGUSD</span>）——全部免费解锁。'
  },
  fig2: {
    title: "图 2. 最大并发图表容量与年度平台费用对比",
    caption: "对比 TradingView 各订阅等级与 QuantDeck 免费版在单个工作区标签页中允许的最大并发图表数。",
    source: "来源：QuantDeck 蓝图与 TradingView 公开定价（Essential $14.95/月，Plus $29.95/月，Premium $59.95/月）。",
    labels: [
      "TradingView Free ($0/年)",
      "TradingView Essential ($179/年)",
      "TradingView Plus ($359/年)",
      "TradingView Premium ($719/年)",
      "QuantDeck Free 标准 ($0/年)",
      "QuantDeck Free 自由布局 ($0/年)"
    ],
    tooltip_suffix: " 张并发图表",
    x_title: "单屏最大并发图表数"
  },
  f04: {
    kicker: "第 04 节 · 风险与执行工具",
    h2: "04. 预武装阶梯追踪止损与自动新闻风控",
    tag: "风控机制",
    footer_tag: "风险与执行工具",
    p1: "MT5 标准追踪止损对短线剥头皮和 Prop-Firm 交易员存在两大结构缺陷：一是按 Tick 线性推进，极易在正常回调中被提前扫损；二是在未运行独立 EA 的情况下，无法预先附加到挂单（Buy Stop / Sell Limit）上。",
    p2: 'QuantDeck 采用 <span class="run-in">预武装阶梯追踪止损（Pre-Armed Stepped Trailing SL）</span> 棘轮机制。交易员可直接为挂单或市价单嵌入无限阶梯阈值、保存资产模板（如 <span class="mono-inline">XAUUSD_SafeLadder</span>），并依赖自动 <span class="run-in">券商点差保护（Spread-Guard）</span>（<span class="mono-inline">≥ 1.5× 点差 + StopsLevel</span>）避免修改止损被拒单。结合一键按净值 <span class="run-in">% 风险</span> / <span class="run-in">最大美元亏损</span> 自动算手与分批止盈，仓位管理变得高度确定。',
    p3: '<span class="run-in">交易前倒计时与 4 阶段新闻风控。</span>手动下单面板内置高影响力新闻（CPI、NFP、FOMC）分钟倒计时以抑制冲动交易；Premium 自动机器人则内置 4 阶段 News Guard：正常 ➔ 冻结开仓（提前 180 分钟）➔ 平仓清仓（提前 45 分钟）➔ 自动恢复（事后 60 分钟）。'
  },
  sim: {
    title: "交互模型 1. 阶梯止损利润阶梯与点差保护模拟器",
    caption: "选择资产预设并拖动模拟最大有利波动（pips），观察 QuantDeck 如何只进不退地锁定止损。",
    preset_label: "已保存资产预设",
    presets: {
      xau: "XAUUSD_SafeLadder（黄金 3 阶）",
      fx: "FX_Swing_5Steps（主要货币对 5 阶）",
      crypto: "Crypto_Volatile_Ladder（宽幅缓冲）"
    },
    exc_label: "模拟最大有利波动 (Pips)",
    spread_label: "实时券商点差 (Pips)",
    m_step: "当前激活阶梯",
    m_locked: "已锁定利润底线",
    m_guard: "点差保护最小缓冲",
    m_clear: "执行距离校验",
    unarmed: "初始止损（未触发）",
    initial_sl: "初始风险止损",
    armed_fmt: "已激活 {label}",
    awaiting_fmt: "等待 +{trigger} {unit}",
    cleared_fmt: "通过校验（间距 {dist}p）",
    clamped_fmt: "受限（{dist}p < {guard}p）",
    locked_badge: "已锁定",
    pending_badge: "待触发",
    at_fmt: "到达 +{trigger} {unit} → 止损 +{lock} {unit}",
    step_word: "阶梯"
  },
  f05: {
    kicker: "第 05 节 · 量化验证",
    h2: "05. 真实 Bid/Ask 向量化回测与 Optuna 优化",
    tag: "实证引擎",
    footer_tag: "量化验证",
    p1: '基于中间价的历史回测往往因忽略开平仓点差不对称而高估短线策略期望值。QuantDeck 向量化引擎使用 <span class="run-in">真实 Bid/Ask 执行架构</span>（多单成交读取 <span class="mono-inline">ask_open/high/low/close</span>，空单读取 <span class="mono-inline">bid_open/high/low/close</span>）直接评估本地 Tick 归档，并在图表上渲染买卖点位与资金曲线。',
    p2: '参数寻优采用 <span class="run-in">Optuna 多目标优化</span>，通过综合指标 <span class="mono-inline">custom_score</span> 平衡夏普比率、盈亏比、最大回撤、胜率与净收益，降低单一指标过拟合风险。同时提供 MT5 风格深度诊断、分日/分时段盈亏分布、HTML/CSV/JSON 报告导出，以及内置 HMM 状态识别、GARCH 波动率预测、K-Means 聚类和孤立森林异常检测模块。'
  },
  tbl1: {
    title: "表 1. 量化研究与自动化流水线能力",
    caption: "QuantDeck 验证、优化与机器学习技术栈的架构摘要。",
    headers: ["子系统", "底层引擎 / 方法", "防未来函数与保真保障", "输出 / 产物"],
    rows: [
      ["<strong>回测引擎</strong>", '向量化 Python + C/C++ <span class="mono-inline">.pyd</span>', "本地 Tick 归档的真实 Bid/Ask 列", "图表标记、权益曲线、HTML / CSV / JSON"],
      ["<strong>参数寻优</strong>", "Optuna 多目标采样器", '综合 <span class="mono-inline">custom_score</span> 与不等式校验 (<span class="mono-inline">fast &lt; slow</span>)', "帕累托平衡的夏普、盈亏比、回撤与胜率组合"],
      ["<strong>ML / 状态套件</strong>", 'HMM (<span class="mono-inline">.joblib</span>)、GARCH、K-Means、孤立森林', "浮动模型训练器与视觉 Copilot 工作室", "市场状态标签、波动率预测、异常信号"],
      ["<strong>24/7 机器人矩阵</strong>", "独立后台工作进程", '4 阶段新闻风控 + 实时 <span class="mono-inline">open_positions_count</span> 同步', "实时 Bot Fleet 控制台与审计日志"]
    ]
  },
  f06: {
    kicker: "第 06 节 · AI SDK 工程",
    h2: "06. 无代码 AI 蓝图与防未来函数契约",
    tag: "扩展性",
    footer_tag: "AI SDK 工程",
    p1: '非程序员让通用大模型编写 Pine Script 或 MQL5 时，最常见的失败包括语法不兼容以及高周期重采样或拐点逻辑中的未来函数（Lookahead Bias）。QuantDeck 通过严格的 SDK 蓝图（<span class="mono-inline">custom_indy.md</span> 与 <span class="mono-inline">custom_strategy.md</span>）配合 9 国语言引导式选择题提示词将 AI 开发标准化。',
    p2: '图表指标（<span class="mono-inline">.ts</span>）通过 Blob URL 在浏览器动态加载，SDK 强制要求纯 ES2020 JavaScript 语法（禁用 TypeScript 泛型和外部 import），必须调用 <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> 防止重复时间戳或 <span class="mono-inline">NaN</span> 导致图表崩溃，并严格通过 <span class="mono-inline">htfIdx - 1</span> 映射已完成的高周期 K 线。',
    p3: '<span class="run-in">Python 策略护栏。</span>对于算法策略（<span class="mono-inline">.py</span>），蓝图明确禁止 <span class="mono-inline">.shift(-1)</span>、<span class="mono-inline">.bfill()</span> 和 <span class="mono-inline">center=True</span> 滚动窗口，要求高周期重采样前先 <span class="mono-inline">.shift(1)</span> 再前向填充，并对所有 Swing Pivot 与 SMC BOS/CHoCH 结构强制施加 <span class="mono-inline">.shift(swing_len)</span> 确认滞后。'
  },
  f07: {
    kicker: "第 07 节 · 跨平台基准",
    h2: "07. 对比矩阵：QuantDeck vs. 行业主流终端",
    tag: "竞品审计",
    footer_tag: "跨平台基准",
    p1: "为了客观评估 QuantDeck，我们将其与零售及自营交易者最常用的三大主流应用——TradingView（网页/桌面）、MetaTrader 5（原生桌面）与 cTrader Desktop——进行了横向对比。您可通过下方按钮按维度筛选定价、图表、执行或量化方面的权衡。",
    p2: "没有单一平台能在所有维度通吃。QuantDeck 在免订阅多网格容量、跨券商隔离和预武装阶梯风控工具上优势明显；而 TradingView 保持着云端便携与社区脚本数量优势，MT5/cTrader 则保留原生券商服务器托管优势。"
  },
  matrix: {
    filter_label: "筛选评估维度",
    filters: { all: "全部维度 (11)", charting: "图表与体验", execution: "执行与风控", quant: "量化与架构" },
    headers: ["评估维度", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (原生)", "cTrader Desktop"],
    source: "来源：QuantDeck 竞品对比矩阵、定价简报与 SDK 参考文档。",
    rows: [
      { cat: "quant", dim: "定价与授权模式", qd: "$0 永久免费；Pro $49 / Premium $199 一次性买断", tv: "$14.95–$59.95+/月（$179–$719+/年持续订阅）", mt5: "通过券商免费使用", ct: "通过券商免费使用" },
      { cat: "charting", dim: "并发多图表网格", qd: "免费版 1–16 窗格（自由布局最高 24）；智能暂停省电", tv: "付费墙限制：1（免费）、2（Ess.）、4（Plus）、8（Prem.）", mt5: "子窗口不限但平铺僵硬，无十字线同步", ct: "支持多窗口，但高密度网格下内存/CPU 占用偏高" },
      { cat: "charting", dim: "窗格与绘图体验", qd: "70+ 工具、底部统一 X 轴、无嵌套滚动条、▲/▼ 排序", tv: "行业标杆网页画布与 100+ 绘图工具", mt5: "基础 MQL 对象；缩放和角度锁定较陈旧", ct: "现代流畅界面；谐波/SMC 模板相对较少" },
      { cat: "execution", dim: "多券商同步路由", qd: "支持 — 同屏隔离 MT5、cTrader 与 SimpleFX 槽位", tv: "每个图表连接仅限单一券商会话", mt5: "每个券商登录需独立运行一个终端实例", ct: "每个终端限定 1 个 cTrader ID 生态" },
      { cat: "execution", dim: "挂单阶梯止损", qd: "内置预武装阶梯 + 可保存预设 + 1.5× 点差保护", tv: "无原生支持；仅依赖券商的基础移动止损", mt5: "仅线性追踪；挂单需编写独立 EA", ct: "仅基础追踪/保本；无多级预武装阶梯" },
      { cat: "execution", dim: "仓位计算与新闻感知", qd: "一键 % 风险 / 美元亏损自动算手 + 下单栏新闻倒计时", tv: "手动盈亏工具计算；日历标签页分离", mt5: "手动输入手数，除非安装第三方工具", ct: "内置盈亏比下单窗口，但无新闻倒计时" },
      { cat: "quant", dim: "回测执行保真度", qd: "本地 Tick 归档向量化真实 Bid/Ask + Optuna 优化", tv: "基于 K 线的中间价模拟（深度回测需额外付费）", mt5: "高精度 Tick 回测，但界面配置和优化较慢", ct: "通过 C# Automate 进行 Tick 回测，可视化不如 Python" },
      { cat: "quant", dim: "自定义指标与机器人生态", qd: "ES2020 .ts + Python (pandas/numpy) 与无代码 AI 蓝图", tv: "Pine Script v5/v6 + 100,000+ 公共社区脚本", mt5: "MQL5（类 C++）+ 庞大的商业 EA 市场", ct: "C# (.NET) cBots 与指标 + 原生 Automate" },
      { cat: "quant", dim: "内置 ML 与状态建模", qd: "原生 HMM 状态、GARCH、K-Means、孤立森林与训练器 UI", tv: "无原生支持（仅能用 Pine 近似）", mt5: "需导出 ONNX 或使用 Python 桥接", ct: "需通过 C# 集成外部库" },
      { cat: "quant", dim: "系统移植性与云同步", qd: "仅限 Windows 10/11 x64；本地 JSON（无移动端/macOS）", tv: "网页、macOS、Windows、Linux、iOS、Android 全云同步", mt5: "Windows 原生（+Wine/macOS）、网页、iOS、Android", ct: "Windows、macOS、网页、iOS、Android 云工作区" },
      { cat: "quant", dim: "数据隐私与机器人托管", qd: "100% 本地优先 (127.0.0.1:8765)；24/7 需本地 PC/VPS", tv: "脚本与布局存云端；Webhook 服务器报警", mt5: "本地终端 + 可选 MQL5 云 VPS", ct: "券商云 cTID + 原生 cTrader Cloud 托管" }
    ]
  },
  f08: {
    kicker: "第 08 节 · 授权与成本分析",
    h2: "08. 授权层级与多年总体拥有成本 (TCO)",
    tag: "成本经济学",
    footer_tag: "授权与成本分析",
    p1: 'QuantDeck 采用四级买断模式，以 <span class="run-in">社区免费版（$0 永久免费）</span> 和安装即启用的 14 天混合试用为起点。手动执行、多券商路由、阶梯止损、Optuna 回测与 AI Copilot 在 <span class="run-in">Pro（$49 一次性）</span> 永久解锁；24/7 自动机器人矩阵与 4 阶段新闻风控则包含在 <span class="run-in">Premium（$199 一次性）</span> 中。授权绑定硬件 Machine ID，支持银行卡/PayPal、USDT 与泰国 PromptPay QR。',
    p2: "在多年交易周期中，持续叠加的 SaaS 订阅费会形成巨大差距。使用 TradingView Plus（$29.95/月）三年累计支出高达 $1,078 却仍不包含自动执行功能——几乎是 QuantDeck Pro 的 22 倍、Premium 的 5.4 倍。反之，如果仅使用单一券商且很少看多图，原生 MT5 或 cTrader 依然是 $0 成本。"
  },
  fig3: {
    title: "图 3. 累计软件支出周期对比（1 至 5 年，美元 USD）",
    caption: "调整评估周期，对比持续性 SaaS 订阅与一次性买断授权的累计开销。",
    horizon_label: "评估周期",
    horizons: { "1": "1 年（12 个月）", "3": "3 年（36 个月）", "5": "5 年（60 个月）" },
    labels: ["QuantDeck 免费版", "QuantDeck Pro（终身）", "QuantDeck Premium（终身）", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " {years} 年累计 ${val} USD",
    source: "注：TradingView 按公开月费（Essential $14.95、Plus $29.95、Premium $59.95 × 12 个月/年）计算；QuantDeck Pro ($49) 与 Premium ($199) 均为一次性买断。"
  },
  tbl_tier: {
    headers: ["功能模块", "免费版 ($0)", "14 天试用", "Pro ($49 一次性)", "Premium ($199 一次性)"],
    rows: [
      { cap: "1–16 (24) 多网格、70+ 绘图工具、统一窗格", c: ["已包含", "已包含", "已包含", "已包含"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo、MT5 IPC 与本地 Tick 归档", c: ["已包含", "已包含", "已包含", "已包含"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "扩展券商（cTrader、SimpleFX、SET/TFEX、Binance）", c: ["锁定", "14 天", "终身", "终身"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "图表 HUD、新闻倒计时与阶梯追踪止损", c: ["锁定", "14 天", "终身", "终身"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "真实 Bid/Ask 回测、Optuna 与 AI Copilot 工作室", c: ["锁定", "锁定", "终身", "终身"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "24/7 自动机器人矩阵与 4 阶段自动新闻风控", c: ["锁定", "锁定", "锁定", "终身 + 6 个月支持"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "第 09 节 · 客观批评审计",
    h2: "09. 坦诚的局限性、摩擦点与结构性权衡",
    tag: "批判性评估",
    footer_tag: "客观批评审计",
    p1: "真正客观的评估必须审视 QuantDeck 本地优先 Windows 架构所带来的现实妥协。从云原生平台迁移过来的交易员在投入实盘资金或停用原有工作流前，应权衡以下 6 个经过验证的摩擦点。",
    p2: "大多数局限性直接源于造就其轻量与免月费的同一组工程选择：在无云端服务器的 Windows 本地运行 Python 与 Chromium，必然以牺牲跨设备连续性、原生移动端执行和开箱即用的社区脚本库为代价。"
  },
  audit: [
    { title: "1. 仅限 Windows 且无移动端连续性", sev: "高影响", desc: "严格限定 Windows 10/11 (x64) 并依赖 Chrome 或 Edge 作为显示壳。无 macOS、Linux、网页云端会话或 iOS/Android 伴侣应用——外出时若无远程桌面工具将无法接收图表报警或调整持仓。" },
    { title: "2. 本地持续开机与凭证维护成本", sev: "高影响", desc: "不同于服务端托管的 cTrader Automate 或 TradingView Webhook，24/7 机器人需运行在用户自己的电脑（或自租 Windows VPS）上。MT5 桌面端必须保持登录且开启 Algo Trading，cTrader Open API Token 也会定期过期需手动重新授权。" },
    { title: "3. Pine Script 不兼容与 Python 沙箱限制", sev: "中–高", desc: '无法原生运行 TradingView 的 100,000+ Pine Script 脚本；指标必须重写或由 AI 翻译为无 import 的 ES2020 JavaScript。Python 策略沙箱仅限 <span class="mono-inline">pandas</span>、<span class="mono-inline">numpy</span> 和 <span class="mono-inline">math</span>（不含 <span class="mono-inline">TA-Lib</span>、<span class="mono-inline">pandas_ta</span>、<span class="mono-inline">scipy</span>、<span class="mono-inline">scikit-learn</span>）。' },
    { title: "4. SmartScreen 警告与闭源编译核心", sev: "中等", desc: '独立分发的 ~5 MB <span class="mono-inline">.exe</span> 会触发 Windows SmartScreen 警告，需要手动校验 SHA-256 并跳过提示。此外，核心执行、回测与授权模块以编译后的 <span class="mono-inline">.pyd/.pyc</span> 二进制形式交付，限制了开源代码审计。' },
    { title: "5. 行情源与社交生态相对较窄", sev: "中等", desc: "虽然 9 个网关覆盖了主流外汇、黄金、加密、Yahoo 全球股票和泰国 SET/TFEX，但在原生期货、期权链与全球交易所数据广度上仍远不及 TradingView，且无内置社区发帖流。" },
    { title: "6. 试用期对自动化与执行功能的限制", sev: "商业备注", desc: "尽管多图表永久免费，但 14 天试用期结束后，图表实时下单、cTrader/SimpleFX 行情源与自定义指标将被锁定，需升级至 Pro ($49)。值得注意的是，回测器、Optuna 与 24/7 Bot Fleet 不包含在 14 天试用内。" }
  ],
  f10: {
    kicker: "第 10 节 · 最终综合",
    h2: "10. 决策结论：为不同交易者匹配最佳平台",
    tag: "最终结论",
    footer_tag: "决策综合",
    p1: "QuantDeck Workstation 并不试图在云端生态上正面取代 TradingView 或机构级 FIX 基础设施，而是精准切入了一个务实的细分场景：本地优先的 Windows 执行与研究工作站——多网格图表免费、风控梯队预武装至挂单、多券商账户彼此隔离绝不串单。",
    p2: "对于使用 Windows 的手动剥头皮交易者、严格控制日内回撤的 Prop-Firm 考核者，以及希望免月费进行真实 Bid/Ask Tick 回测的量化研究者而言，QuantDeck 的 $0 免费版与 $49 Pro 版具备极高的技术杠杆。反之，macOS 用户、移动端波段交易者和重度 Pine Script 消费者仍更适合 TradingView 或券商原生生态。"
  },
  tbl_verdict: {
    headers: ["交易者画像", "推荐主用方案", "客观理由"],
    rows: [
      { arch: "Prop-Firm 与多券商剥头皮（Windows）", stack: "QuantDeck Pro ($49)", hl: true, why: "预武装阶梯止损 + 点差保护、% 风险自动算手、MT5/cTrader/SFX 槽位隔离以及交易前新闻倒计时大幅消除手动执行延迟。" },
      { arch: "多图表裸 K / SMC 分析师", stack: "QuantDeck Free ($0)", hl: true, why: "零月费解锁 16–24 窗格、70+ 绘图工具、锚定 VWAP/成交量分布和统一窗格栈，可与现有 MT5 并行使用。" },
      { arch: "Tick 级量化与无代码机器人构建者", stack: "QuantDeck Premium ($199)", hl: true, why: "向量化真实 Bid/Ask 回测器、Optuna、HMM/GARCH、4 阶段新闻风控与无未来函数 AI SDK——前提是拥有 24/7 运行的 Windows PC/VPS。" },
      { arch: "macOS / 移动端优先的波段交易者", stack: "TradingView / cTrader Mobile", hl: false, why: "云端同步布局、跨系统原生应用和移动端推送提醒比 Windows 桌面高密度体验更具价值。" },
      { arch: "单一券商 MQL5 / cBot 托管用户", stack: "原生 MT5 / cTrader Automate", hl: false, why: "券商原生 VPS/云托管以及成熟的 MQL5/C# 市场可免去本地 IPC 依赖和 Token 续期负担。" }
    ]
  },
  colophon: {
    src_title: "资料来源与验证依据",
    src_body: '本简报中的所有规格、架构声明、授权价格与 SDK 约束均直接基于 QuantDeck Master Blueprint、QuantDeck Workstation 发布规格（v2.3.46 与 v2.4.50，Windows x64 独立版）、定价与市场简报、自定义指标开发指南（<span class="mono-inline">custom_indy.md</span>）以及自定义策略开发指南（<span class="mono-inline">custom_strategy.md</span>）。官方发布与社区渠道维护于 GitHub Releases（<span class="mono-inline">theoris/quantdeck</span>）、Discord、YouTube（<span class="mono-inline">@QuantDeck</span>）与 X（<span class="mono-inline">@theoris</span>）。',
    disc_title: "分析声明",
    disc_body: "QuantDeck Workstation 是一款分析图表、研究与交易执行工具；没有任何软件架构能保证交易盈利，也无法让杠杆资金免受市场滑点与跳空风险的影响。"
  }
};
