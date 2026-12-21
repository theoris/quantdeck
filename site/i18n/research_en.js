window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.en = {
  meta_title: "QuantDeck Workstation — Quantitative Research Brief & Competitive Audit",
  back_home: "← Back to QuantDeck",
  kicker: "Quantitative Trading Systems Review · Monograph No. 14",
  masthead_meta: "ISSN 2998-410X · DECEMBER 2026 · LOCAL-FIRST ARCHITECTURE",
  h1: 'QuantDeck Workstation: <span class="headline-accent">An Objective Architectural &amp; Competitive Audit</span>',
  standfirst: "An independent evaluation of a sub-5 MB Windows desktop workstation uniting multi-broker execution, Stepped Trailing Stop-Loss ladders, vectorized True Bid/Ask backtesting, and no-code AI extensibility—weighed candidly against TradingView, MetaTrader 5, and cTrader.",
  byline_scope_label: "Review Scope",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "Methodology",
  byline_method_val: "SDK Contract Inspection, Feature Matrix & TCO Modeling",
  tel: [
    { label: "Installer Footprint", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "Concurrent Charts", val: "16–24 Slots", note: "Free Tier Included" },
    { label: "Lifetime Licensing", val: "$49 / $199", note: "Pro & Premium One-Time" },
    { label: "Data & Broker Feeds", val: "9 Gateways", note: "127.0.0.1:8765 Local" }
  ],
  nav_label: "Folios",
  nav_btns: ["01 Thesis", "02 Multi-Broker", "03 Chart Stack", "04 Stepped-SL", "05 Backtesting", "06 AI Blueprints", "07 Matrix", "08 TCO Model", "09 Limitations", "10 Verdict"],
  footer_brand: "QuantDeck Workstation · Quantitative Research Brief",
  f01: {
    kicker: "Section 01 · Architectural Premise",
    h2: "01. Executive Thesis & The Terminal Fragmentation Problem",
    tag: "System Architecture",
    footer_tag: "Architectural Premise",
    p1: "Modern retail and proprietary-firm traders inhabit a fragmented software stack. Technical charting typically occurs in a browser tab on TradingView—requiring recurring subscriptions of $14.95 to $59.95 per month simply to view two to eight charts—while order entry is routed manually through aging desktop terminals such as MetaTrader 5 (MT5) or resource-heavy cTrader windows. Quantitative backtesting and automated execution, meanwhile, are exiled to separate Python notebooks that rarely match live broker spreads.",
    p2: 'QuantDeck Workstation attacks this fragmentation by unifying charting, execution, backtesting, and automated bot orchestration inside a single local desktop runtime bound to <span class="mono-inline">127.0.0.1:8765</span>. Rather than reselling third-party market data subscriptions—the primary cost driver behind cloud charting platforms—QuantDeck connects directly to credentials the trader already holds at their broker or free public gateways such as Yahoo Finance and local MT5 IPC.',
    p3: '<span class="run-in">Compiled Local Performance.</span> While the graphical interface builds on TradingView Lightweight Charts v4 inside Chromium/Edge, computationally heavy routines—formula evaluation, vectorized tick simulation, and licensing checks—are compiled to native x64 C/C++ machine code (<span class="mono-inline">.pyd</span>) atop a Python 3.12 FastAPI backend. The resulting standalone installer measures approximately 4.96 to 5.04 MB, keeping broker API keys strictly inside local <span class="mono-inline">config/app_config.json</span> without cloud telemetry.',
    quote: "“By decoupling chart ergonomics from recurring cloud data rent, QuantDeck turns multi-grid analysis into a local utility while monetizing execution tooling and automation.”",
    quote_cite: "Design Premise · Architectural Evaluation"
  },
  f02: {
    kicker: "Section 02 · Connectivity & Isolation",
    h2: "02. Simultaneous Multi-Broker Execution & Slot Isolation",
    tag: "Execution Routing",
    footer_tag: "Connectivity & Isolation",
    p1: "Multi-account and prop-firm traders routinely juggle accounts across disparate execution venues—gold scalps on an MT5 prop challenge, currency majors on cTrader, and weekend crypto CFDs on SimpleFX. Running three separate desktop terminals multiplies cognitive load and invites cross-account mistakes during high-volatility sessions.",
    p2: 'QuantDeck solves this through <span class="run-in">Slot-Isolated Routing</span>. Each cell in a multi-chart grid maintains an independent broker binding and data feed. Chart Slot 1 can stream and route XAUUSD directly to MT5 via local Inter-Process Communication (IPC), while Chart Slot 2 executes EURUSD over cTrader Open API (matching accounts by familiar User App Login IDs) and Slot 3 routes BTCUSD via SimpleFX API—all on one canvas with zero order cross-firing.',
    p3: '<span class="run-in">Nine Verified Data Gateways &amp; True Margin Accounting.</span> Beyond execution venues, QuantDeck integrates Yahoo Finance, Binance Spot/Futures, Settrade Open API (Thai SET/TFEX equities and derivatives), Polygon.io, TwelveData, and local tick archives. Crucially, its centralized Execution Toolbox computes Balance, Equity, Margin, Free Margin, and Margin Level from live broker parameters—including cTrader’s native <span class="mono-inline">usedMargin</span> and account leverage—rather than rough client-side estimates.'
  },
  fig1: {
    title: "Figure 1. Local-First Multi-Broker Topology & Slot Isolation",
    caption: "Independent broker bindings per chart cell prevent order cross-firing while keeping credentials on localhost.",
    source: "Source: QuantDeck Workstation v2.3.46–v2.4.50 Technical Specifications & Directory Architecture.",
    svg_chart_hdr: "CHART WORKSPACE (LIGHTWEIGHT v4)",
    svg_s1_sub: "Isolated IPC Order Channel",
    svg_s2_sub: "Isolated Open API Session",
    svg_s3_sub: "Isolated REST/WS Stream",
    svg_eng_hdr: "LOCAL ENGINE · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + Native C/C++ (.pyd)",
    svg_e1: "• Stepped-SL & Spread-Guard",
    svg_e2: "• Dynamic % Risk Auto-Lot",
    svg_e3: "• 4-Stage News Guard Engine",
    svg_e4: "• Vectorized Bid/Ask Backtester",
    svg_vault_h: "LOCAL VAULT: config/app_config.json",
    svg_vault_s: "Zero Cloud Key Transmission",
    svg_b1: "EXECUTION BROKERS",
    svg_b2: "EXCHANGE & MARKET FEEDS",
    svg_b3: "LOCAL ARCHIVES & ML"
  },
  f03: {
    kicker: "Section 03 · Charting Economics",
    h2: "03. Unified Pane Ergonomics & Multi-Grid Capacity",
    tag: "Charting Stack",
    footer_tag: "Charting Economics",
    p1: "Legacy broker terminals penalize multi-chart workflows in opposite ways: MT5 anchors charts stiffly inside rigid child windows lacking smooth cross-pane synchronization, while cTrader’s richer graphics introduce noticeable CPU drag on multi-panel setups. Web platforms such as TradingView solve visual smoothness, yet enforce strict multi-chart paywalls—one chart on Free, two on Essential, four on Plus, and eight on Premium (~$719/year).",
    p2: 'QuantDeck delivers <span class="run-in">1 to 16 concurrent chart slots</span> on its Community Free tier (expandable up to 24 charts via its Freestyle Layout Engine supporting column syntax like <span class="mono-inline">1,3,2</span> or row ratios like <span class="mono-inline">1:1,2:3,3:2</span>). To avoid hardware throttling when &gt;6 charts are active, expanding a single chart engages <span class="run-in">Smart Compute Pause</span>, temporarily halting background rendering on occluded panes.',
    p3: '<span class="run-in">Institutional Tooling Without Nested Scrollbars.</span> Its TradingView-style Unified Pane Stack consolidates the time scale onto a single bottom-most X-axis, lets analysts reorder indicator sub-panes with <span class="mono-inline">▲ / ▼</span> controls, and supports double-click full-screen sub-pane expansion. Over 70 drawing tools—including Shift 45° Trend Angles, Price Note pointers, XABCD harmonics, Anchored VWAP (±1σ, ±2σ), Fixed/Anchored Volume Profile (POC and 70% Value Area), and synthetic Spread Charts (<span class="mono-inline">XAUUSD/XAGUSD</span>)—come unlocked free of monthly fees.'
  },
  fig2: {
    title: "Figure 2. Maximum Concurrent Chart Capacity vs. Annual Platform Fee",
    caption: "Comparison of concurrent chart slots permitted per single workspace tab across TradingView tiers and QuantDeck Free.",
    source: "Source: QuantDeck Master Blueprint & Public TradingView Tier Specifications (Essential $14.95/mo, Plus $29.95/mo, Premium $59.95/mo).",
    labels: [
      "TradingView Free ($0/yr)",
      "TradingView Essential ($179/yr)",
      "TradingView Plus ($359/yr)",
      "TradingView Premium ($719/yr)",
      "QuantDeck Free Standard ($0/yr)",
      "QuantDeck Free Freestyle ($0/yr)"
    ],
    tooltip_suffix: " concurrent charts",
    x_title: "CONCURRENT CHARTS ON ONE SCREEN"
  },
  f04: {
    kicker: "Section 04 · Risk & Execution Tooling",
    h2: "04. Pre-Armed Stepped Trailing SL & Automated News Guard",
    tag: "Risk Controls",
    footer_tag: "Risk & Execution Tooling",
    p1: "Standard trailing stops in MT5 exhibit two structural flaws for active scalpers and prop-firm traders: they advance linearly tick-by-tick—inviting premature stop-outs during routine volatility pullbacks—and they cannot be attached to pending Buy Stop or Sell Limit orders before fill without running a dedicated Expert Advisor.",
    p2: 'QuantDeck replaces linear trailing with a <span class="run-in">Pre-Armed Stepped Trailing SL</span> ratchet. Traders embed unlimited step thresholds directly onto pending or market orders, save asset-tailored templates (e.g., <span class="mono-inline">XAUUSD_SafeLadder</span>), and rely on an automatic <span class="run-in">Broker Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) so modified stop orders are never rejected by broker distance rules. Combined with 1-click Equity-based <span class="run-in">% Risk</span> / <span class="run-in">Max Dollar Loss</span> auto-lot sizing and Multi-Target Scale-Out tranches, position management becomes deterministic.',
    p3: '<span class="run-in">Pre-Trade Countdown &amp; 4-Stage News Guard.</span> Manual order tickets embed a live headline countdown showing minutes remaining until high-impact releases (CPI, NFP, FOMC) to curb impulsive entries. In Premium automated bots, a 4-stage News Guard enforces: Normal ➔ Freeze Entries (180m prior) ➔ Close &amp; Flat Positions (45m prior) ➔ Auto-Resume (60m post-event).'
  },
  sim: {
    title: "Interactive Model 1. Stepped-SL Profit Ladder & Spread-Guard Simulator",
    caption: "Select an asset preset and drag simulated favorable excursion (pips) to inspect how QuantDeck ratchets Stop Loss without retreating.",
    preset_label: "Saved Asset Preset",
    presets: {
      xau: "XAUUSD_SafeLadder (3-Step Gold)",
      fx: "FX_Swing_5Steps (Major Pairs)",
      crypto: "Crypto_Volatile_Ladder (Wide Buffer)"
    },
    exc_label: "Simulated Max Favorable Excursion (Pips)",
    spread_label: "Live Broker Spread (Pips)",
    m_step: "Active Ladder Tier",
    m_locked: "Locked Profit Floor",
    m_guard: "Spread-Guard Min Buffer",
    m_clear: "Execution Clearance",
    unarmed: "Initial SL (Unarmed)",
    initial_sl: "Initial Risk SL",
    armed_fmt: "{label} Armed",
    awaiting_fmt: "Awaiting +{trigger} {unit}",
    cleared_fmt: "Cleared ({dist}p gap)",
    clamped_fmt: "Clamped ({dist}p < {guard}p)",
    locked_badge: "LOCKED",
    pending_badge: "PENDING",
    at_fmt: "At +{trigger} {unit} → SL +{lock} {unit}",
    step_word: "Step"
  },
  f05: {
    kicker: "Section 05 · Quantitative Validation",
    h2: "05. True Bid/Ask Vectorized Backtesting & Optuna Optimization",
    tag: "Empirical Engine",
    footer_tag: "Quantitative Validation",
    p1: 'Mid-price historical simulations systematically overstate scalping and intraday expectancy by ignoring spread asymmetry at entry and exit. QuantDeck’s vectorized engine evaluates local tick archives using a <span class="run-in">True Bid/Ask execution schema</span> (<span class="mono-inline">ask_open/high/low/close</span> for long fills; <span class="mono-inline">bid_open/high/low/close</span> for short exits and fills), rendering entry/exit markers and equity curves directly atop the chart.',
    p2: 'Parameter search relies on <span class="run-in">Optuna multi-objective optimization</span> via a composite <span class="mono-inline">custom_score</span> balancing Sharpe Ratio, Profit Factor, Maximum Drawdown, Win Rate, and Net Return—discouraging single-metric curve fitting. Deep MT5-style diagnostics, Day/Hour P&amp;L distributions, and instant HTML/CSV/JSON exports accompany built-in machine-learning modules: pre-trained Hidden Markov Models (HMM) for regime detection, GARCH volatility forecasting, K-Means clustering, and Isolation Forest anomaly detection.'
  },
  tbl1: {
    title: "Table 1. Quantitative Research & Automation Pipeline Capabilities",
    caption: "Architectural summary of QuantDeck’s validation, optimization, and machine-learning stack.",
    headers: ["Subsystem", "Underlying Engine / Method", "Lookahead & Fidelity Safeguard", "Output / Artifact"],
    rows: [
      ["<strong>Backtest Engine</strong>", 'Vectorized Python + C/C++ <span class="mono-inline">.pyd</span>', "True Bid/Ask columns on Local Tick Archives", "On-chart markers, Equity curve, HTML / CSV / JSON"],
      ["<strong>Parameter Search</strong>", "Optuna Multi-Objective Sampler", 'Composite <span class="mono-inline">custom_score</span> &amp; inequality checks (<span class="mono-inline">fast &lt; slow</span>)', "Pareto-balanced Sharpe, PF, DD, Win Rate sets"],
      ["<strong>ML / Regime Suite</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "Floating Model Trainer &amp; Vision Copilot Studio", "Regime labels, volatility forecasts, anomaly flags"],
      ["<strong>24/7 Live Bot Fleet</strong>", "Autonomous background worker processes", '4-Stage News Guard + live <span class="mono-inline">open_positions_count</span> sync', "Real-time Bot Fleet console &amp; audit logs"]
    ]
  },
  f06: {
    kicker: "Section 06 · AI SDK Engineering",
    h2: "06. No-Code AI Blueprints & Anti-Lookahead Contracts",
    tag: "Extensibility",
    footer_tag: "AI SDK Engineering",
    p1: 'When non-programmers ask general-purpose LLMs to write Pine Script or MQL5 code, two failures dominate: runtime syntax incompatibilities and subtle future-peeking (lookahead bias) in higher-timeframe resampling or swing-pivot logic. QuantDeck formalizes AI authoring through strict SDK blueprints (<span class="mono-inline">custom_indy.md</span> and <span class="mono-inline">custom_strategy.md</span>) paired with guided 9-language multiple-choice prompt templates.',
    p2: 'For chart indicators (<span class="mono-inline">.ts</span>), files are dynamically loaded in the browser via Blob URLs; the SDK forces pure ES2020 JavaScript syntax (banning TypeScript generics and external imports), requires <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> to prevent Lightweight Charts v4 crashes on duplicate or <span class="mono-inline">NaN</span> timestamps, and maps higher-timeframe bars strictly via <span class="mono-inline">htfIdx - 1</span> (last completed bar).',
    p3: '<span class="run-in">Python Strategy Guardrails.</span> For algorithmic strategies (<span class="mono-inline">.py</span>), the blueprint prohibits <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span>, and <span class="mono-inline">center=True</span> rolling windows, enforces <span class="mono-inline">.shift(1)</span> before forward-filling resampled HTF data, and requires <span class="mono-inline">.shift(swing_len)</span> confirmation lag on all swing pivots and SMC BOS/CHoCH structures.'
  },
  f07: {
    kicker: "Section 07 · Cross-Platform Benchmark",
    h2: "07. Comparative Matrix: QuantDeck vs. Industry Incumbents",
    tag: "Competitive Audit",
    footer_tag: "Cross-Platform Benchmark",
    p1: "To evaluate QuantDeck fairly, its capabilities must be benchmarked side by side against the three dominant incumbent applications used by retail and proprietary traders: TradingView (Web/Desktop), MetaTrader 5 (Native Desktop), and cTrader Desktop. Filter the comparative matrix below by domain to isolate pricing, charting, execution, or quantitative trade-offs.",
    p2: "No single platform dominates every axis. QuantDeck commands clear advantages in zero-subscription multi-grid capacity, cross-broker isolation, and pre-armed stepped risk tooling—while TradingView retains supremacy in cloud portability and social script breadth, and MT5/cTrader retain native broker server hosting."
  },
  matrix: {
    filter_label: "Filter Evaluation Criteria",
    filters: { all: "All Criteria (11)", charting: "Charting & UX", execution: "Execution & Risk", quant: "Quant & Architecture" },
    headers: ["Evaluation Dimension", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (Native)", "cTrader Desktop"],
    source: "Source: QuantDeck Battlecard Matrix, Pricing Tiers Brief, & SDK Reference Documentation.",
    rows: [
      { cat: "quant", dim: "Pricing &amp; Licensing Model", qd: "$0 Free Forever; $49 Pro / $199 Premium one-time", tv: "$14.95–$59.95+/mo ($179–$719+/yr recurring)", mt5: "Free via broker", ct: "Free via broker" },
      { cat: "charting", dim: "Concurrent Multi-Chart Grids", qd: "1–16 slots (up to 24 Freestyle) on Free tier; Smart Compute Pause", tv: "Paywalled: 1 (Free), 2 (Ess.), 4 (Plus), 8 (Prem.)", mt5: "Unlimited child windows; rigid tiling, no crosshair sync", ct: "Multi-window support; heavier RAM/CPU draw on dense grids" },
      { cat: "charting", dim: "Pane &amp; Drawing Ergonomics", qd: "70+ tools, Unified bottom X-axis, zero nested scrollbars, ▲/▼ reorder", tv: "Industry benchmark web canvas &amp; 100+ drawing tools", mt5: "Basic MQL objects; dated scaling &amp; awkward angle locks", ct: "Smooth modern UI; fewer harmonic/SMC templates" },
      { cat: "execution", dim: "Simultaneous Multi-Broker Routing", qd: "Yes — isolated slots for MT5, cTrader &amp; SimpleFX on 1 screen", tv: "Single broker session per chart connection", mt5: "1 terminal instance per broker login", ct: "1 cTrader ID ecosystem per terminal" },
      { cat: "execution", dim: "Stepped-SL on Pending Orders", qd: "Built-in pre-armed ladder + savable presets + 1.5× Spread-Guard", tv: "Not native; basic broker-dependent trailing only", mt5: "Linear trailing only; requires custom EA for pending orders", ct: "Basic trailing / break-even; no multi-step pre-armed ladder" },
      { cat: "execution", dim: "Position Sizing &amp; News Awareness", qd: "1-click % Risk / $ Loss auto-lot + live order-bar News Countdown", tv: "Manual Long/Short tool calc; separate calendar tab", mt5: "Manual lot input unless third-party utility installed", ct: "Built-in risk/reward order ticket; no pre-trade headline timer" },
      { cat: "quant", dim: "Backtest Execution Fidelity", qd: "Vectorized True Bid/Ask on local tick archives + Optuna optimizer", tv: "Bar-limited mid-price simulation (Deep Backtesting paywalled)", mt5: "High-fidelity tick backtester, slow UI setup &amp; optimization", ct: "Tick backtesting via C# Automate; less visual Python workflow" },
      { cat: "quant", dim: "Custom Indicator &amp; Bot Ecosystem", qd: "ES2020 .ts + Python (pandas/numpy) with No-Code AI Blueprints", tv: "Pine Script v5/v6 + 100,000+ public community scripts", mt5: "MQL5 (C++-like) + massive commercial EA Market", ct: "C# (.NET) cBots &amp; indicators + native Automate" },
      { cat: "quant", dim: "Built-in ML &amp; Regime Modeling", qd: "Native HMM Regime, GARCH, K-Means, Isolation Forest + Trainer UI", tv: "None native (Pine approximations only)", mt5: "ONNX export / Python bridge required", ct: "External library integration via C#" },
      { cat: "quant", dim: "OS Portability &amp; Cloud Sync", qd: "Windows 10/11 x64 only; local JSON/user_data (no mobile/macOS)", tv: "Web, macOS, Windows, Linux, iOS, Android with full cloud sync", mt5: "Windows native (+ Wine/macOS wrapper), Web, iOS, Android", ct: "Windows, macOS, Web, iOS, Android with cloud workspaces" },
      { cat: "quant", dim: "Data Privacy &amp; Bot Hosting", qd: "100% Local-First (127.0.0.1:8765); 24/7 bots require local PC/VPS", tv: "Cloud-stored scripts &amp; layouts; webhook server alerts", mt5: "Local terminal + optional MQL5 Cloud VPS", ct: "Broker cloud cTID + native cTrader Cloud bot hosting" }
    ]
  },
  f08: {
    kicker: "Section 08 · Licensing & Cost Analysis",
    h2: "08. Tier Architecture & Multi-Year Total Cost of Ownership",
    tag: "Cost Economics",
    footer_tag: "Licensing & Cost Analysis",
    p1: 'QuantDeck adopts a four-tier perpetual model anchored by a <span class="run-in">Community Free Edition ($0 forever)</span> and an automatic 14-day Hybrid Trial upon installation. Manual execution, multi-broker routing, Stepped-SL, Optuna backtesting, and AI Copilot unlock permanently under <span class="run-in">Pro ($49 one-time)</span>, while 24/7 autonomous bots and 4-stage News Guard require <span class="run-in">Premium ($199 one-time)</span>. Licenses bind to a Hardware Machine ID and accept Card/PayPal (via Buy Me a Coffee), USDT, and Thai QR PromptPay.',
    p2: "Over a multi-year trading career, compounding SaaS fees create stark divergence. A trader paying for TradingView Plus ($29.95/mo) spends $1,078 over three years without owning execution automation—nearly 22× the cost of QuantDeck Pro and 5.4× the cost of QuantDeck Premium. Conversely, if a trader uses only a single broker’s native terminal and needs minimal multi-chart layouts, native MT5 or cTrader remain $0."
  },
  fig3: {
    title: "Figure 3. Cumulative Software Expenditure Horizon (1 to 5 Years, USD)",
    caption: "Adjust the evaluation horizon to compare cumulative SaaS subscriptions against one-time lifetime licensing.",
    horizon_label: "Evaluation Horizon",
    horizons: { "1": "1 Year (12 Months)", "3": "3 Years (36 Months)", "5": "5 Years (60 Months)" },
    labels: ["QuantDeck Free", "QuantDeck Pro (Lifetime)", "QuantDeck Premium (Lifetime)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD over {years} yr(s)",
    source: "Note: TradingView calculations use published monthly rates ($14.95 Essential, $29.95 Plus, $59.95 Premium × 12 months/yr). QuantDeck Pro ($49) and Premium ($199) are single one-time outlays."
  },
  tbl_tier: {
    headers: ["Capability", "Free ($0)", "14-Day Trial", "Pro ($49 One-Time)", "Premium ($199 One-Time)"],
    rows: [
      { cap: "1–16 (24) Multi-Grid, 70+ Drawing Tools, Unified Panes", c: ["Included", "Included", "Included", "Included"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC &amp; Local Tick Archives", c: ["Included", "Included", "Included", "Included"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Extended Brokers (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["Locked", "14 Days", "Lifetime", "Lifetime"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Chart HUD, Pre-Trade News Countdown &amp; Stepped Trailing SL", c: ["Locked", "14 Days", "Lifetime", "Lifetime"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "True Bid/Ask Backtester, Optuna &amp; AI Copilot Studio", c: ["Locked", "Locked", "Lifetime", "Lifetime"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "24/7 Autonomous Bot Fleet &amp; 4-Stage Automated News Guard", c: ["Locked", "Locked", "Locked", "Lifetime + 6m Support"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "Section 09 · Objective Critic’s Audit",
    h2: "09. Candid Limitations, Friction Points & Structural Trade-Offs",
    tag: "Critical Assessment",
    footer_tag: "Objective Critic’s Audit",
    p1: "An intellectually honest appraisal requires scrutinizing where QuantDeck’s local-first Windows architecture imposes real operational compromises. Traders migrating from cloud-native platforms should weigh six verified friction points before committing live capital or retiring existing workflows.",
    p2: "Most limitations stem directly from the same engineering choices that produce QuantDeck’s low footprint and zero-fee economics: running Python and Chromium locally on Windows without cloud servers trades away cross-device continuity, native mobile execution, and turnkey community script libraries."
  },
  audit: [
    { title: "1. Windows-Only Lock-In & Zero Mobile Continuity", sev: "High Impact", desc: "Strictly targets Windows 10/11 (x64) with Chrome or Edge required as the display shell. There are no macOS, Linux, web-browser cloud sessions, or iOS/Android companion apps—making on-the-go chart alerts or mobile trade adjustments impossible without remote-desktop tools." },
    { title: "2. Local Uptime & Credential Maintenance Burden", sev: "High Impact", desc: "Unlike server-hosted cTrader Automate or TradingView webhooks, 24/7 bots run on the user’s own machine (or self-rented Windows VPS). MT5 Desktop must stay logged in with Algo Trading enabled for IPC routing, and cTrader Open API access tokens expire periodically, requiring manual re-authentication." },
    { title: "3. Pine Script Non-Portability & Python Sandbox Limits", sev: "Moderate–High", desc: 'TradingView’s 100,000+ Pine Script library cannot run natively; indicators must be written or AI-translated into strict import-free ES2020 JavaScript for Lightweight Charts v4. Python strategies are sandboxed to <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span>, and <span class="mono-inline">math</span>—excluding <span class="mono-inline">TA-Lib</span>, <span class="mono-inline">pandas_ta</span>, <span class="mono-inline">scipy</span>, and <span class="mono-inline">scikit-learn</span>.' },
    { title: "4. SmartScreen Warnings & Closed Binary Core", sev: "Moderate", desc: 'Independent distribution of a ~5 MB <span class="mono-inline">.exe</span> triggers Windows SmartScreen warnings, requiring SHA-256 verification and manual bypass. Furthermore, core execution, backtest, and licensing modules ship as compiled <span class="mono-inline">.pyd/.pyc</span> binaries, limiting independent open-source code inspection.' },
    { title: "5. Narrower Feed & Social Ecosystem", sev: "Moderate", desc: "While 9 gateways cover major retail FX, Gold, Crypto, US/Global Yahoo equities, and Thai SET/TFEX, the breadth of native futures, options chains, and international exchange feeds remains far narrower than TradingView’s global broker/exchange roster, with no built-in social publishing feed." },
    { title: "6. Trial Expiry Gating on Automation & Execution", sev: "Commercial Note", desc: "Although multi-charting stays free forever, live chart execution, cTrader/SimpleFX feeds, and custom indicators lock after the 14-day Trial unless upgraded to Pro ($49). Notably, the backtester, Optuna, and 24/7 Bot Fleet are excluded from the 14-day Trial—requiring an upfront upgrade to evaluate live automation." }
  ],
  f10: {
    kicker: "Section 10 · Final Synthesis",
    h2: "10. Decision Verdict: Matching Platform to Trader Archetype",
    tag: "Final Verdict",
    footer_tag: "Decision Synthesis",
    p1: "QuantDeck Workstation does not attempt to out-cloud TradingView or replace institutional FIX infrastructure. Instead, it carves out a sharp, pragmatic niche: a local-first Windows execution and research workstation where multi-grid charting is free, risk management is pre-armed onto pending orders, and multi-broker accounts never cross-fire.",
    p2: "For Windows-based manual scalpers, prop-firm challengers managing strict daily drawdowns, and quantitative researchers who value True Bid/Ask tick testing without recurring SaaS rent, QuantDeck’s $0 Free and $49 Pro tiers offer compelling technical leverage. Conversely, macOS users, mobile-first swing traders, and Pine Script community consumers remain better served by TradingView or native broker ecosystems."
  },
  tbl_verdict: {
    headers: ["Trader Archetype", "Recommended Primary Stack", "Objective Rationale"],
    rows: [
      { arch: "Prop-Firm &amp; Multi-Broker Scalper (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Pre-armed Stepped-SL + Spread-Guard, % Risk auto-lot, isolated MT5/cTrader/SFX slots, and pre-trade news countdown eliminate manual execution lag." },
      { arch: "Multi-Chart Price-Action / SMC Analyst", stack: "QuantDeck Free ($0)", hl: true, why: "Unlocks 16–24 grids, 70+ drawing tools, Anchored VWAP/Volume Profile, and unified pane stack with zero monthly fees alongside existing MT5." },
      { arch: "Tick-Accurate Quant &amp; No-Code Bot Builder", stack: "QuantDeck Premium ($199)", hl: true, why: "Vectorized True Bid/Ask backtester, Optuna, HMM/GARCH ML tools, 4-stage News Guard, and zero-lookahead AI prompt SDK—provided a Windows PC/VPS runs 24/7." },
      { arch: "macOS / Mobile-First Swing Trader", stack: "TradingView / cTrader Mobile", hl: false, why: "Cloud-synced layouts, cross-OS native apps, and mobile push alerts outweigh QuantDeck’s Windows-only desktop density." },
      { arch: "Hands-Off Single-Broker MQL5 / cBot User", stack: "Native MT5 / cTrader Automate", hl: false, why: "Broker-native VPS/cloud hosting and mature MQL5/C# marketplaces avoid local IPC dependencies and token renewals." }
    ]
  },
  colophon: {
    src_title: "Sources & Verification Basis",
    src_body: 'All specifications, architectural claims, licensing figures, and SDK constraints in this research brief are grounded directly in the QuantDeck Master Blueprint, QuantDeck Workstation Release Specifications (v2.3.46 and v2.4.50, Windows x64 Standalone), the QuantDeck Pricing &amp; Marketing Brief, the Custom Indicator Development Guide (<span class="mono-inline">custom_indy.md</span>), and the Custom Strategy Development Guide (<span class="mono-inline">custom_strategy.md</span>). Official distribution and community channels are maintained at GitHub Releases (<span class="mono-inline">theoris/quantdeck</span>), Discord Community, YouTube (<span class="mono-inline">@QuantDeck</span>), and X (<span class="mono-inline">@theoris</span>).',
    disc_title: "Analytical Disclosure",
    disc_body: "QuantDeck Workstation is an analytical charting, research, and trade-execution utility; no software architecture guarantees trading profitability or insulates leveraged capital from market slippage and gap risk."
  }
};
