window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.th = {
  meta_title: "QuantDeck Workstation — บทวิเคราะห์สถาปัตยกรรมเชิงปริมาณและการเปรียบเทียบคู่แข่ง",
  back_home: "← กลับหน้าหลัก QuantDeck",
  kicker: "บทวิจารณ์ระบบเทรดเชิงปริมาณ · รายงานฉบับที่ 14",
  masthead_meta: "ISSN 2998-410X · ธันวาคม 2026 · สถาปัตยกรรม LOCAL-FIRST",
  h1: 'QuantDeck Workstation: <span class="headline-accent">บทวิเคราะห์สถาปัตยกรรมและการเปรียบเทียบคู่แข่งอย่างตรงไปตรงมา</span>',
  standfirst: "การประเมินเชิงลึกอย่างเป็นอิสระของเวิร์กสเตชันบน Windows ขนาดไม่ถึง 5 MB ที่รวมการเทรดหลายโบรกเกอร์, Stepped Trailing SL, Backtest แบบ True Bid/Ask ความเร็วสูง และการต่อยอดด้วย AI แบบ No-Code — เทียบกันอย่างเปิดเผยกับ TradingView, MetaTrader 5 และ cTrader",
  byline_scope_label: "ขอบเขตการตรวจสอบ",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "ระเบียบวิธี",
  byline_method_val: "ตรวจสอบสัญญา SDK, ตารางเทียบฟีเจอร์ & โมเดลต้นทุน TCO",
  tel: [
    { label: "ขนาดไฟล์ติดตั้ง", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "จำนวนชาร์ตพร้อมกัน", val: "16–24 ช่อง", note: "รวมในแพ็กเกจฟรี" },
    { label: "ลิขสิทธิ์ตลอดชีพ", val: "$49 / $199", note: "Pro & Premium จ่ายครั้งเดียว" },
    { label: "เกตเวย์ข้อมูล & โบรกเกอร์", val: "9 ช่องทาง", note: "127.0.0.1:8765 ในเครื่อง" }
  ],
  nav_label: "หัวข้อ",
  nav_btns: ["01 แนวคิดหลัก", "02 หลายโบรกเกอร์", "03 ระบบชาร์ต", "04 Stepped-SL", "05 Backtest", "06 AI Blueprints", "07 ตารางเทียบ", "08 ต้นทุน TCO", "09 ข้อจำกัด", "10 สรุปตัดสินใจ"],
  footer_brand: "QuantDeck Workstation · บทวิเคราะห์เชิงปริมาณ",
  f01: {
    kicker: "ส่วนที่ 01 · หลักการทางสถาปัตยกรรม",
    h2: "01. แนวคิดหลักและปัญหาความกระจัดกระจายของโปรแกรมเทรด",
    tag: "สถาปัตยกรรมระบบ",
    footer_tag: "หลักการทางสถาปัตยกรรม",
    p1: "เทรดเดอร์รายย่อยและผู้สอบกองทุน Prop-Firm ในปัจจุบันต้องใช้งานซอฟต์แวร์แบบกระจัดกระจาย การวิเคราะห์กราฟมักทำบนแท็บเบราว์เซอร์ของ TradingView ซึ่งต้องจ่ายค่าสมาชิกรายเดือน $14.95 ถึง $59.95 เพียงเพื่อดูกราฟ 2–8 หน้าจอพร้อมกัน ขณะที่การส่งคำสั่งต้องสลับไปกดมือบน MetaTrader 5 (MT5) หรือ cTrader ที่กินทรัพยากรเครื่อง ส่วนการทำ Backtest เชิงปริมาณและการรันบอทก็มักถูกแยกไปไว้ใน Python Notebook ที่ไม่ตรงกับสเปรดจริงของโบรกเกอร์",
    p2: 'QuantDeck Workstation แก้ปัญหาความกระจัดกระจายนี้ด้วยการรวมระบบกราฟ การส่งคำสั่ง Backtest และการจัดการบอทอัตโนมัติไว้ในโปรแกรมเดียวที่รันบนเครื่องของคุณผ่าน <span class="mono-inline">127.0.0.1:8765</span> แทนที่จะขายแพ็กเกจข้อมูลราคาต่อจากบุคคลที่สามซึ่งเป็นต้นทุนหลักของแพลตฟอร์มคลาวด์ QuantDeck เชื่อมต่อตรงกับบัญชีโบรกเกอร์ที่คุณมีอยู่แล้ว หรือเกตเวย์สาธารณะฟรีอย่าง Yahoo Finance และ MT5 IPC ในเครื่อง',
    p3: '<span class="run-in">ประสิทธิภาพระดับเครื่องคอมไพล์เนทีฟ</span> แม้หน้าตา UI จะพัฒนาบน TradingView Lightweight Charts v4 ภายใน Chromium/Edge แต่ส่วนคำนวณหนักอย่างการประมวลผลสูตร การจำลอง Tick แบบเวกเตอร์ และการตรวจสิทธิ์ถูกคอมไพล์เป็นโค้ดเครื่อง x64 C/C++ (<span class="mono-inline">.pyd</span>) บนแบ็กเอนด์ Python 3.12 FastAPI ได้ไฟล์ติดตั้งขนาดเพียง 4.96–5.04 MB และเก็บ API Key ไว้เฉพาะใน <span class="mono-inline">config/app_config.json</span> ในเครื่องโดยไม่ส่งข้อมูลขึ้นคลาวด์',
    quote: "“ด้วยการแยกความสะดวกในการดูชาร์ตออกจากค่าเช่าข้อมูลบนคลาวด์ QuantDeck เปลี่ยนการวิเคราะห์หลายหน้าจอให้เป็นเครื่องมือพื้นฐานฟรี พร้อมสร้างรายได้จากเครื่องมือส่งคำสั่งและระบบอัตโนมัติ”",
    quote_cite: "หลักการออกแบบ · การประเมินสถาปัตยกรรม"
  },
  f02: {
    kicker: "ส่วนที่ 02 · การเชื่อมต่อและการแยกส่วน",
    h2: "02. การเทรดหลายโบรกเกอร์พร้อมกันและการแยก Slot อิสระ",
    tag: "การส่งคำสั่ง",
    footer_tag: "การเชื่อมต่อและการแยกส่วน",
    p1: "เทรดเดอร์ที่ดูแลหลายบัญชีหรือสอบกองทุนมักต้องสลับใช้งานหลายโบรกเกอร์ เช่น เทรดทองคำบนบัญชี Prop MT5 เทรดคู่เงินหลักบน cTrader และเทรด Crypto CFD ช่วงสุดสัปดาห์บน SimpleFX การเปิดโปรแกรมเดสก์ท็อปแยกกัน 3 ตัวเพิ่มภาระสมองและเสี่ยงต่อการกดผิดบัญชีในช่วงตลาดผันผวนสูง",
    p2: 'QuantDeck แก้ปัญหานี้ด้วย <span class="run-in">Slot-Isolated Routing</span> แต่ละช่องใน Multi-Chart Grid จะผูกกับโบรกเกอร์และฟีดราคาแยกขาดจากกันอย่างอิสระ ช่องที่ 1 สามารถดึงราคาและส่งคำสั่ง XAUUSD ไปที่ MT5 ผ่าน IPC ในเครื่อง ขณะที่ช่องที่ 2 เทรด EURUSD ผ่าน cTrader Open API และช่องที่ 3 เทรด BTCUSD ผ่าน SimpleFX API บนหน้าจอเดียวกันโดยไม่เกิดการยิงออเดอร์ข้ามบัญชี',
    p3: '<span class="run-in">9 เกตเวย์ข้อมูลและการคำนวณ Margin จริง</span> นอกจากโบรกเกอร์สำหรับส่งคำสั่งแล้ว QuantDeck ยังรองรับ Yahoo Finance, Binance Spot/Futures, Settrade Open API (หุ้นไทย/TFEX), Polygon.io, TwelveData และคลังไฟล์ Tick ในเครื่อง จุดสำคัญคือ Execution Toolbox คำนวณ Balance, Equity, Margin, Free Margin และ Margin Level จากค่าจริงของโบรกเกอร์ เช่น <span class="mono-inline">usedMargin</span> ของ cTrader ไม่ใช่การประมาณการคร่าวๆ ฝั่งไคลเอนต์'
  },
  fig1: {
    title: "รูปที่ 1. โครงสร้างการเชื่อมต่อหลายโบรกเกอร์แบบ Local-First และการแยก Slot",
    caption: "การผูกโบรกเกอร์แยกอิสระในแต่ละช่องชาร์ตช่วยป้องกันออเดอร์ข้ามบัญชี พร้อมเก็บคีย์ไว้ในเครื่องเท่านั้น",
    source: "ที่มา: ข้อกำหนดทางเทคนิคและโครงสร้างระบบ QuantDeck Workstation v2.3.46–v2.4.50",
    svg_chart_hdr: "พื้นที่ชาร์ต (LIGHTWEIGHT v4)",
    svg_s1_sub: "ช่องคำสั่ง IPC แยกอิสระ",
    svg_s2_sub: "เซสชัน Open API แยกอิสระ",
    svg_s3_sub: "สตรีม REST/WS แยกอิสระ",
    svg_eng_hdr: "เอนจินในเครื่อง · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + เนทีฟ C/C++ (.pyd)",
    svg_e1: "• Stepped-SL & Spread-Guard",
    svg_e2: "• คำนวณล็อตอัตโนมัติตาม % ความเสี่ยง",
    svg_e3: "• News Guard อัตโนมัติ 4 ขั้นตอน",
    svg_e4: "• Backtester แบบ Bid/Ask เวกเตอร์",
    svg_vault_h: "คลังคีย์ในเครื่อง: config/app_config.json",
    svg_vault_s: "ไม่มีการส่งคีย์ขึ้นคลาวด์",
    svg_b1: "โบรกเกอร์ส่งคำสั่ง",
    svg_b2: "ตลาดหลักทรัพย์และฟีดราคา",
    svg_b3: "ไฟล์ Tick ในเครื่อง & ML"
  },
  f03: {
    kicker: "ส่วนที่ 03 · ความคุ้มค่าระบบชาร์ต",
    h2: "03. ประสบการณ์ Unified Pane และความจุ Multi-Grid",
    tag: "ระบบชาร์ต",
    footer_tag: "ความคุ้มค่าระบบชาร์ต",
    p1: "เทอร์มินัลโบรกเกอร์รุ่นเก่ามีข้อจำกัดในการดูหลายชาร์ตคนละแบบ: MT5 จัดเรียงหน้าต่างย่อยแข็งทื่อและไม่มีการ Sync Crosshair ที่ลื่นไหล ส่วน cTrader ที่กราฟิกสวยกว่าก็กิน CPU สูงเมื่อเปิดหลายหน้าจอ แพลตฟอร์มเว็บอย่าง TradingView แก้เรื่องความลื่นได้ดี แต่จำกัดจำนวนชาร์ตตามแพ็กเกจ — ฟรีได้ 1 ชาร์ต, Essential ได้ 2, Plus ได้ 4 และ Premium ได้ 8 ชาร์ต (~$719/ปี)",
    p2: 'QuantDeck ให้ใช้งาน <span class="run-in">1 ถึง 16 ชาร์ตพร้อมกัน</span> ในรุ่น Community Free (ขยายได้ถึง 24 ชาร์ตด้วย Freestyle Layout Engine ที่รองรับรูปแบบคอลัมน์อย่าง <span class="mono-inline">1,3,2</span> หรือสัดส่วนแถว <span class="mono-inline">1:1,2:3,3:2</span>) และเพื่อป้องกันเครื่องหน่วงเมื่อเปิดเกิน 6 ชาร์ต การขยายชาร์ตเดียวจะเปิดใช้งาน <span class="run-in">Smart Compute Pause</span> หยุดการเรนเดอร์ชาร์ตพื้นหลังชั่วคราว',
    p3: '<span class="run-in">เครื่องมือระดับสถาบันแบบไร้ Scrollbar ซ้อนกัน</span> ระบบ Unified Pane Stack รวมแกนเวลาไว้ที่แกน X ด้านล่างสุดเพียงแกนเดียว สามารถจัดลำดับหน้าต่างย่อยอินดิเคเตอร์ด้วยปุ่ม <span class="mono-inline">▲ / ▼</span> และดับเบิลคลิกขยายเต็มจอได้ พร้อมเครื่องมือวาดกว่า 70 ชนิด เช่น Trend Angle 45°, Price Note, ฮาร์มอนิก XABCD, Anchored VWAP (±1σ, ±2σ), Volume Profile (POC &amp; 70% VA) และกราฟสเปรดสังเคราะห์ (<span class="mono-inline">XAUUSD/XAGUSD</span>) ฟรีไม่มีรายเดือน'
  },
  fig2: {
    title: "รูปที่ 2. จำนวนชาร์ตพร้อมกันสูงสุดเทียบกับค่าบริการรายปี",
    caption: "เปรียบเทียบจำนวนช่องชาร์ตที่เปิดพร้อมกันได้ต่อหนึ่งหน้าจอระหว่างแพ็กเกจ TradingView กับ QuantDeck Free",
    source: "ที่มา: QuantDeck Master Blueprint และราคาสาธารณะของ TradingView (Essential $14.95/ด., Plus $29.95/ด., Premium $59.95/ด.)",
    labels: [
      "TradingView Free ($0/ปี)",
      "TradingView Essential ($179/ปี)",
      "TradingView Plus ($359/ปี)",
      "TradingView Premium ($719/ปี)",
      "QuantDeck Free Standard ($0/ปี)",
      "QuantDeck Free Freestyle ($0/ปี)"
    ],
    tooltip_suffix: " ชาร์ตพร้อมกัน",
    x_title: "จำนวนชาร์ตที่เปิดพร้อมกันบนหน้าจอเดียว"
  },
  f04: {
    kicker: "ส่วนที่ 04 · เครื่องมือบริหารความเสี่ยง",
    h2: "04. Stepped Trailing SL แบบตั้งล่วงหน้า & News Guard อัตโนมัติ",
    tag: "การควบคุมความเสี่ยง",
    footer_tag: "เครื่องมือบริหารความเสี่ยง",
    p1: "Trailing Stop มาตรฐานใน MT5 มีข้อเสียเชิงโครงสร้าง 2 ประการสำหรับสาย Scalper และ Prop-Firm คือ ขยับขึ้นทีละ Tick แบบเส้นตรงทำให้โดนเกี่ยว Stop ง่ายระหว่างการย่อตัวปกติ และไม่สามารถผูกไว้กับ Pending Order (Buy Stop / Sell Limit) ล่วงหน้าได้หากไม่เปิดรัน Expert Advisor แยกต่างหาก",
    p2: 'QuantDeck แทนที่ระบบเส้นตรงด้วย <span class="run-in">Pre-Armed Stepped Trailing SL</span> ที่ขยับล็อกกำไรเป็นขั้นบันไดไม่ถอยกลับ ผู้ใช้สามารถตั้งค่าขั้นบันไดได้ไม่จำกัดบนทั้ง Pending และ Market Order บันทึกเป็นเทมเพลตเฉพาะสินทรัพย์ (เช่น <span class="mono-inline">XAUUSD_SafeLadder</span>) พร้อมระบบ <span class="run-in">Broker Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) กันโบรกเกอร์ปฏิเสธคำสั่ง ผสานกับการคำนวณ Auto-Lot ตาม <span class="run-in">% Risk</span> หรือ <span class="run-in">Max Dollar Loss</span> ในคลิกเดียว',
    p3: '<span class="run-in">นับถอยหลังข่าวก่อนเทรด &amp; News Guard 4 ขั้นตอน</span> แถบส่งคำสั่งแบบ Manual แสดงเวลานับถอยหลังสู่ข่าวกล่องแดงสำคัญ (CPI, NFP, FOMC) เพื่อลดการเข้าออเดอร์ด้วยอารมณ์ ส่วนในบอทอัตโนมัติระดับ Premium ระบบ News Guard 4 ขั้นจะทำงานอัตโนมัติ: ปกติ ➔ หยุดเปิดออเดอร์ใหม่ (ก่อนข่าว 180 นาที) ➔ ปิดเคลียร์พอร์ต (ก่อนข่าว 45 นาที) ➔ กลับมาเทรดต่ออัตโนมัติ (หลังข่าว 60 นาที)'
  },
  sim: {
    title: "โมเดลโต้ตอบ 1. จำลองบันไดกำไร Stepped-SL และ Spread-Guard",
    caption: "เลือกเทมเพลตสินทรัพย์แล้วเลื่อนระยะกำไรสูงสุด (pips) เพื่อดูว่า QuantDeck ขยับล็อก Stop Loss แบบไม่ถอยกลับอย่างไร",
    preset_label: "เทมเพลตสินทรัพย์ที่บันทึกไว้",
    presets: {
      xau: "XAUUSD_SafeLadder (ทองคำ 3 ขั้น)",
      fx: "FX_Swing_5Steps (คู่เงินหลัก 5 ขั้น)",
      crypto: "Crypto_Volatile_Ladder (ระยะกันกว้าง)"
    },
    exc_label: "ระยะกำไรสูงสุดจำลอง (Pips)",
    spread_label: "สเปรดโบรกเกอร์ปัจจุบัน (Pips)",
    m_step: "ระดับขั้นที่ทำงาน",
    m_locked: "พื้นกำไรที่ล็อกแล้ว",
    m_guard: "ระยะขั้นต่ำ Spread-Guard",
    m_clear: "สถานะระยะส่งคำสั่ง",
    unarmed: "SL เริ่มต้น (ยังไม่เข้าขั้น)",
    initial_sl: "SL ความเสี่ยงเริ่มต้น",
    armed_fmt: "เปิดใช้งาน {label} แล้ว",
    awaiting_fmt: "รอระยะ +{trigger} {unit}",
    cleared_fmt: "ผ่านเกณฑ์ (ห่าง {dist}p)",
    clamped_fmt: "ถูกจำกัด ({dist}p < {guard}p)",
    locked_badge: "ล็อกแล้ว",
    pending_badge: "รอเงื่อนไข",
    at_fmt: "เมื่อถึง +{trigger} {unit} → SL +{lock} {unit}",
    step_word: "ขั้น"
  },
  f05: {
    kicker: "ส่วนที่ 05 · การตรวจสอบเชิงปริมาณ",
    h2: "05. Backtester แบบ True Bid/Ask เวกเตอร์ & Optuna Optimization",
    tag: "เอนจินเชิงประจักษ์",
    footer_tag: "การตรวจสอบเชิงปริมาณ",
    p1: 'การทดสอบย้อนหลังด้วยราคากลาง (Mid-price) มักทำให้ผลลัพธ์ของกลยุทธ์ Scalping และ Intraday ดูดีเกินจริงเพราะละเลยส่วนต่าง Spread ตอนเข้าและออก เอนจินแบบเวกเตอร์ของ QuantDeck อ่านไฟล์ Tick ในเครื่องด้วยโครงสร้าง <span class="run-in">True Bid/Ask</span> (<span class="mono-inline">ask_open/high/low/close</span> สำหรับฝั่ง Long และ <span class="mono-inline">bid_open/high/low/close</span> สำหรับฝั่ง Short) พร้อมวาดจุดเข้า/ออกและกราฟ Equity บนชาร์ตโดยตรง',
    p2: 'การค้นหาพารามิเตอร์ใช้ <span class="run-in">Optuna multi-objective optimization</span> ผ่านคะแนนรวม <span class="mono-inline">custom_score</span> ที่ถ่วงน้ำหนักระหว่าง Sharpe Ratio, Profit Factor, Max Drawdown, Win Rate และผลตอบแทนสุทธิ เพื่อลดการ Overfit ค่าเดียว พร้อมสถิติเชิงลึกสไตล์ MT5 การกระจายกำไรตามวัน/ชั่วโมง และรายงาน HTML/CSV/JSON รวมถึงโมดูล ML ในตัว ได้แก่ HMM Regime, GARCH Volatility, K-Means Clustering และ Isolation Forest Anomaly Detection'
  },
  tbl1: {
    title: "ตารางที่ 1. ความสามารถของไปป์ไลน์วิจัยเชิงปริมาณและระบบอัตโนมัติ",
    caption: "สรุปสถาปัตยกรรมระบบตรวจสอบย้อนหลัง การปรับแต่งพารามิเตอร์ และ Machine Learning ของ QuantDeck",
    headers: ["ระบบย่อย", "เอนจิน / วิธีการ", "การป้องกัน Lookahead และความแม่นยำ", "ผลลัพธ์ / ไฟล์ที่ได้"],
    rows: [
      ["<strong>Backtest Engine</strong>", 'Python เวกเตอร์ + C/C++ <span class="mono-inline">.pyd</span>', "คอลัมน์ True Bid/Ask จากไฟล์ Tick ในเครื่อง", "มาร์กเกอร์บนชาร์ต, เส้น Equity, HTML / CSV / JSON"],
      ["<strong>Parameter Search</strong>", "Optuna Multi-Objective Sampler", 'คะแนนรวม <span class="mono-inline">custom_score</span> &amp; เช็กเงื่อนไข (<span class="mono-inline">fast &lt; slow</span>)', "ชุดค่าสมดุล Sharpe, PF, DD, Win Rate"],
      ["<strong>ML / Regime Suite</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "หน้าต่างเทรนโมเดล &amp; Vision Copilot Studio", "ป้ายกำกับสภาวะตลาด, คาดการณ์ความผันผวน"],
      ["<strong>24/7 Live Bot Fleet</strong>", "โปรเซสทำงานเบื้องหลังแบบอิสระ", 'News Guard 4 ขั้น + ซิงก์ <span class="mono-inline">open_positions_count</span> สด', "คอนโซลคุมกองทัพบอทและบันทึกตรวจสอบ"]
    ]
  },
  f06: {
    kicker: "ส่วนที่ 06 · วิศวกรรม AI SDK",
    h2: "06. คู่มือ AI แบบ No-Code และสัญญาป้องกัน Lookahead",
    tag: "การต่อยอดระบบ",
    footer_tag: "วิศวกรรม AI SDK",
    p1: 'เมื่อผู้ที่ไม่ใช่โปรแกรมเมอร์สั่งให้ LLM ทั่วไปเขียน Pine Script หรือ MQL5 มักพบปัญหาใหญ่ 2 อย่างคือ โค้ดติด Syntax รันไม่ผ่าน และการแอบมองอนาคต (Lookahead Bias) ในการดึงแท่งเทียน Timeframe ใหญ่หรือจุด Swing Pivot QuantDeck จึงกำหนดมาตรฐานผ่านไฟล์คู่มือ SDK (<span class="mono-inline">custom_indy.md</span> และ <span class="mono-inline">custom_strategy.md</span>) คู่กับเทมเพลต Prompt แบบตัวเลือก 9 ภาษา',
    p2: 'สำหรับอินดิเคเตอร์ (<span class="mono-inline">.ts</span>) จะถูกโหลดเข้าเบราว์เซอร์แบบไดนามิกผ่าน Blob URL ทำให้ SDK บังคับใช้ไวยากรณ์ ES2020 JavaScript ล้วน (ห้ามใช้ TypeScript generics และ external imports) ต้องเรียก <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> ป้องกัน Lightweight Charts v4 แครชจากค่าซ้ำหรือ <span class="mono-inline">NaN</span> และต้องอ้างอิงแท่ง HTF ผ่าน <span class="mono-inline">htfIdx - 1</span> (แท่งล่าสุดที่ปิดแล้ว) เท่านั้น',
    p3: '<span class="run-in">กฎป้องกันสำหรับกลยุทธ์ Python</span> สำหรับไฟล์กลยุทธ์ (<span class="mono-inline">.py</span>) คู่มือห้ามใช้ <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span> และ <span class="mono-inline">center=True</span> อย่างเด็ดขาด บังคับใช้ <span class="mono-inline">.shift(1)</span> ก่อน forward-fill ข้อมูล HTF และต้องมีหน่วงยืนยัน <span class="mono-inline">.shift(swing_len)</span> ในทุก Swing Pivot และโครงสร้าง SMC BOS/CHoCH'
  },
  f07: {
    kicker: "ส่วนที่ 07 · เกณฑ์เปรียบเทียบข้ามแพลตฟอร์ม",
    h2: "07. ตารางเปรียบเทียบ: QuantDeck vs. แพลตฟอร์มหลักในตลาด",
    tag: "เปรียบเทียบคู่แข่ง",
    footer_tag: "เกณฑ์เปรียบเทียบข้ามแพลตฟอร์ม",
    p1: "เพื่อการประเมินที่ยุติธรรม ความสามารถของ QuantDeck ต้องถูกนำมาเทียบเคียงกับแอปพลิเคชันหลัก 3 ตัวที่เทรดเดอร์ใช้กันอย่างแพร่หลาย ได้แก่ TradingView (Web/Desktop), MetaTrader 5 (Native Desktop) และ cTrader Desktop สามารถกดกรองหมวดหมู่ด้านล่างเพื่อดูข้อได้เปรียบและข้อแลกเปลี่ยนเฉพาะด้านได้",
    p2: "ไม่มีแพลตฟอร์มใดชนะทุกมิติ QuantDeck โดดเด่นชัดเจนเรื่อง Multi-Grid ฟรีไม่เก็บรายเดือน การแยกโบรกเกอร์อิสระ และเครื่องมือคุมความเสี่ยง Stepped-SL — ขณะที่ TradingView ยังเหนือกว่าด้านคลาวด์และคลังสคริปต์ชุมชน และ MT5/cTrader ยังได้เปรียบเรื่องเซิร์ฟเวอร์เนทีฟของโบรกเกอร์"
  },
  matrix: {
    filter_label: "กรองเกณฑ์การประเมิน",
    filters: { all: "ทั้งหมด (11)", charting: "ชาร์ต & UX", execution: "การส่งคำสั่ง & ความเสี่ยง", quant: "Quant & สถาปัตยกรรม" },
    headers: ["มิติการประเมิน", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (Native)", "cTrader Desktop"],
    source: "ที่มา: QuantDeck Battlecard Matrix, เอกสารแพ็กเกจราคา และเอกสารอ้างอิง SDK",
    rows: [
      { cat: "quant", dim: "ราคาและรูปแบบลิขสิทธิ์", qd: "$0 ฟรีตลอดชีพ; Pro $49 / Premium $199 จ่ายครั้งเดียว", tv: "$14.95–$59.95+/เดือน ($179–$719+/ปี ต่อเนื่อง)", mt5: "ฟรีผ่านโบรกเกอร์", ct: "ฟรีผ่านโบรกเกอร์" },
      { cat: "charting", dim: "จำนวนชาร์ตพร้อมกัน (Multi-Grid)", qd: "1–16 ช่อง (สูงสุด 24 แบบ Freestyle) ฟรี; มี Smart Compute Pause", tv: "จำกัดตามแพ็กเกจ: 1 (Free), 2 (Ess.), 4 (Plus), 8 (Prem.)", mt5: "เปิดได้ไม่จำกัด แต่จัดหน้าต่างแข็งทื่อ ไม่มี Sync Crosshair", ct: "รองรับหลายหน้าต่าง แต่กิน RAM/CPU สูงเมื่อเปิดเยอะ" },
      { cat: "charting", dim: "ความสะดวกของ Pane &amp; การวาด", qd: "เครื่องมือ 70+, แกน X ล่างสุดแกนเดียว, ไร้ scrollbar ซ้อน, สลับ ▲/▼", tv: "มาตรฐานสูงสุดด้านเว็บแคนวาส &amp; เครื่องมือวาด 100+", mt5: "ออบเจ็กต์ MQL พื้นฐาน; สเกลและล็อกมุมค่อนข้างใช้งานยาก", ct: "UI ทันสมัยลื่นไหล แต่เทมเพลตฮาร์มอนิก/SMC น้อยกว่า" },
      { cat: "execution", dim: "การเทรดหลายโบรกเกอร์พร้อมกัน", qd: "ทำได้ — แยก Slot อิสระสำหรับ MT5, cTrader &amp; SimpleFX ในจอเดียว", tv: "เชื่อมต่อได้ทีละ 1 โบรกเกอร์ต่อชาร์ต", mt5: "1 โปรแกรมต่อ 1 บัญชีล็อกอินโบรกเกอร์", ct: "1 ระบบนิเวศ cTrader ID ต่อเทอร์มินัล" },
      { cat: "execution", dim: "Stepped-SL บน Pending Order", qd: "มีในตัวแบบตั้งล่วงหน้า + เซฟพรีเซต + Spread-Guard 1.5×", tv: "ไม่มีในตัว; มีเพียง Trailing พื้นฐานตามโบรกเกอร์", mt5: "Trailing เส้นตรงเท่านั้น; ต้องใช้ EA เพิ่มสำหรับ Pending", ct: "Trailing / BE พื้นฐาน; ไม่มีบันไดหลายขั้นล่วงหน้า" },
      { cat: "execution", dim: "คำนวณล็อต &amp; แจ้งเตือนข่าว", qd: "Auto-Lot % Risk / $ Loss คลิกเดียว + นับถอยหลังข่าวบนแถบคำสั่ง", tv: "คำนวณด้วยเครื่องมือ Long/Short เอง; ปฏิทินข่าวแยกแท็บ", mt5: "กรอกล็อตเอง เว้นแต่ติดตั้งเครื่องมือเสริม", ct: "มีช่องคำนวณ R:R แต่ไม่มีตัวนับถอยหลังข่าวก่อนเข้า" },
      { cat: "quant", dim: "ความแม่นยำการ Backtest", qd: "True Bid/Ask เวกเตอร์บน Tick ในเครื่อง + Optuna Optimizer", tv: "จำลองราคากลางตามแท่งเทียน (Deep Backtest ต้องจ่ายเพิ่ม)", mt5: "Tick Backtester แม่นยำสูง แต่ตั้งค่าและปรับจูนช้า", ct: "Tick Backtest ผ่าน C# Automate; ไม่คล่องตัวเท่า Python" },
      { cat: "quant", dim: "ระบบนิเวศอินดิเคเตอร์ &amp; บอท", qd: "ES2020 .ts + Python (pandas/numpy) พร้อมคู่มือ AI No-Code", tv: "Pine Script v5/v6 + คลังสคริปต์ชุมชนกว่า 100,000 ตัว", mt5: "MQL5 (คล้าย C++) + ตลาดซื้อขาย EA ขนาดใหญ่", ct: "C# (.NET) cBots &amp; อินดิเคเตอร์ + Automate" },
      { cat: "quant", dim: "โมเดล ML &amp; Regime ในตัว", qd: "HMM Regime, GARCH, K-Means, Isolation Forest + หน้าต่างเทรน", tv: "ไม่มีในตัว (ทำได้แค่ค่าประมาณใน Pine)", mt5: "ต้องใช้การส่งออก ONNX / สะพานเชื่อม Python", ct: "ต้องผสานไลบรารีภายนอกผ่าน C#" },
      { cat: "quant", dim: "การรองรับ OS &amp; ซิงก์คลาวด์", qd: "Windows 10/11 x64 เท่านั้น; เก็บในเครื่อง (ไม่มีมือถือ/macOS)", tv: "เว็บ, macOS, Windows, Linux, iOS, Android ซิงก์คลาวด์เต็มรูปแบบ", mt5: "Windows เนทีฟ (+ Wine/macOS), เว็บ, iOS, Android", ct: "Windows, macOS, เว็บ, iOS, Android ซิงก์คลาวด์" },
      { cat: "quant", dim: "ความเป็นส่วนตัว &amp; การโฮสต์บอท", qd: "Local-First 100% (127.0.0.1:8765); บอท 24/7 รันบน PC/VPS เอง", tv: "สคริปต์และเลย์เอาต์อยู่บนคลาวด์; แจ้งเตือนผ่าน Webhook", mt5: "โปรแกรมในเครื่อง + เช่า MQL5 Cloud VPS เพิ่มได้", ct: "คลาวด์โบรกเกอร์ cTID + โฮสต์บอทบน cTrader Cloud" }
    ]
  },
  f08: {
    kicker: "ส่วนที่ 08 · โครงสร้างลิขสิทธิ์และการวิเคราะห์ต้นทุน",
    h2: "08. ระดับแพ็กเกจและต้นทุนรวมการเป็นเจ้าของหลายปี (TCO)",
    tag: "เศรษฐศาสตร์ต้นทุน",
    footer_tag: "ลิขสิทธิ์และต้นทุน TCO",
    p1: 'QuantDeck ใช้โมเดลซื้อขาด 4 ระดับ โดยมี <span class="run-in">Community Free Edition ($0 ฟรีตลอดชีพ)</span> และสิทธิ์ทดลองใช้ Hybrid Trial 14 วันอัตโนมัติ การส่งคำสั่งจริง การเชื่อมหลายโบรกเกอร์ Stepped-SL, Optuna Backtesting และ AI Copilot ปลดล็อกถาวรใน <span class="run-in">Pro ($49 จ่ายครั้งเดียว)</span> ส่วนบอทอัตโนมัติ 24/7 และ News Guard 4 ขั้นอยู่ใน <span class="run-in">Premium ($199 จ่ายครั้งเดียว)</span> ผูกกับ Hardware Machine ID รองรับบัตร/PayPal (Buy Me a Coffee), USDT และ PromptPay QR',
    p2: "เมื่อมองระยะยาวหลายปี ค่าสมาชิกรายเดือนแบบ SaaS สร้างความแตกต่างอย่างมาก เทรดเดอร์ที่จ่าย TradingView Plus ($29.95/เดือน) จะเสียเงินรวม $1,078 ใน 3 ปีโดยไม่ได้ระบบเทรดอัตโนมัติ ซึ่งแพงกว่า QuantDeck Pro เกือบ 22 เท่า และแพงกว่า Premium ถึง 5.4 เท่า ในทางกลับกัน หากคุณใช้แค่โบรกเกอร์เดียวและไม่ต้องการหลายชาร์ต MT5 หรือ cTrader ก็ยังคงฟรี $0"
  },
  fig3: {
    title: "รูปที่ 3. ค่าใช้จ่ายซอฟต์แวร์สะสม (ระยะเวลา 1 ถึง 5 ปี, USD)",
    caption: "เลือกระยะเวลาเพื่อเปรียบเทียบค่าสมาชิกรายเดือนสะสมกับการซื้อขาดครั้งเดียว",
    horizon_label: "ระยะเวลาประเมิน",
    horizons: { "1": "1 ปี (12 เดือน)", "3": "3 ปี (36 เดือน)", "5": "5 ปี (60 เดือน)" },
    labels: ["QuantDeck Free", "QuantDeck Pro (ตลอดชีพ)", "QuantDeck Premium (ตลอดชีพ)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD ตลอด {years} ปี",
    source: "หมายเหตุ: TradingView คำนวณจากราคารายเดือนที่เผยแพร่ ($14.95 Essential, $29.95 Plus, $59.95 Premium × 12 เดือน/ปี) ส่วน QuantDeck Pro ($49) และ Premium ($199) จ่ายครั้งเดียวจบ"
  },
  tbl_tier: {
    headers: ["ความสามารถ", "Free ($0)", "ทดลองใช้ 14 วัน", "Pro ($49 ครั้งเดียว)", "Premium ($199 ครั้งเดียว)"],
    rows: [
      { cap: "1–16 (24) Multi-Grid, เครื่องมือวาด 70+, Unified Panes", c: ["รวมอยู่แล้ว", "รวมอยู่แล้ว", "รวมอยู่แล้ว", "รวมอยู่แล้ว"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC &amp; คลังไฟล์ Tick ในเครื่อง", c: ["รวมอยู่แล้ว", "รวมอยู่แล้ว", "รวมอยู่แล้ว", "รวมอยู่แล้ว"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "โบรกเกอร์เสริม (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["ล็อก", "14 วัน", "ตลอดชีพ", "ตลอดชีพ"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Chart HUD, นับถอยหลังข่าว &amp; Stepped Trailing SL", c: ["ล็อก", "14 วัน", "ตลอดชีพ", "ตลอดชีพ"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "True Bid/Ask Backtester, Optuna &amp; AI Copilot Studio", c: ["ล็อก", "ล็อก", "ตลอดชีพ", "ตลอดชีพ"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "บอทอัตโนมัติ 24/7 Bot Fleet &amp; News Guard 4 ขั้น", c: ["ล็อก", "ล็อก", "ล็อก", "ตลอดชีพ + ซัพพอร์ต 6 ด."], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "ส่วนที่ 09 · มุมมองนักวิจารณ์อย่างเป็นกลาง",
    h2: "09. ข้อจำกัดตรงไปตรงมา จุดเสียดทาน และสิ่งที่ต้องแลก",
    tag: "การประเมินเชิงวิพากษ์",
    footer_tag: "มุมมองนักวิจารณ์อย่างเป็นกลาง",
    p1: "การประเมินที่ซื่อสัตย์ต้องชี้ให้เห็นจุดที่สถาปัตยกรรม Local-First บน Windows ของ QuantDeck มีข้อจำกัดจริง เทรดเดอร์ที่ย้ายมาจากแพลตฟอร์มคลาวด์ควรชั่งน้ำหนัก 6 ประเด็นสำคัญต่อไปนี้ก่อนตัดสินใจนำเงินจริงมาใช้งานหรือเลิกใช้เครื่องมือเดิม",
    p2: "ข้อจำกัดส่วนใหญ่เกิดจากทางเลือกทางวิศวกรรมเดียวกับที่ทำให้ QuantDeck มีขนาดเล็กและไม่ต้องเสียรายเดือน กล่าวคือ การรัน Python และ Chromium ในเครื่อง Windows โดยไม่พึ่งคลาวด์ ย่อมแลกมาด้วยการขาดความต่อเนื่องข้ามอุปกรณ์ แอปมือถือ และคลังสคริปต์ชุมชนสำเร็จรูป"
  },
  audit: [
    { title: "1. ผูกติด Windows และไม่มีแอปมือถือ", sev: "ผลกระทบสูง", desc: "รองรับเฉพาะ Windows 10/11 (x64) และต้องมี Chrome หรือ Edge เป็นหน้าแสดงผล ไม่มีเวอร์ชัน macOS, Linux, คลาวด์เว็บ หรือแอป iOS/Android ทำให้การดูแจ้งเตือนหรือแก้ไขออเดอร์นอกสถานที่ทำไม่ได้หากไม่ใช้โปรแกรม Remote Desktop" },
    { title: "2. ภาระการดูแลเครื่องเปิด 24/7 และการต่ออายุ Token", sev: "ผลกระทบสูง", desc: "ต่างจาก cTrader Automate หรือ Webhook ของ TradingView บอท 24/7 ต้องรันบนเครื่องของคุณเอง (หรือ Windows VPS ที่เช่าเอง) MT5 Desktop ต้องเปิดล็อกอินทิ้งไว้พร้อมเปิด Algo Trading และ Access Token ของ cTrader มีวันหมดอายุที่ต้องต่ออายุเป็นระยะ" },
    { title: "3. ใช้ Pine Script ไม่ได้ &amp; ข้อจำกัด Sandbox ของ Python", sev: "ปานกลาง–สูง", desc: 'คลัง Pine Script กว่า 100,000+ ตัวของ TradingView นำมารันตรงไม่ได้ ต้องเขียนหรือให้ AI แปลงเป็น ES2020 JavaScript แบบไม่มี import ส่วนกลยุทธ์ Python ถูกจำกัดเฉพาะ <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span> และ <span class="mono-inline">math</span> (ไม่รวม <span class="mono-inline">TA-Lib</span>, <span class="mono-inline">pandas_ta</span>, <span class="mono-inline">scipy</span>, <span class="mono-inline">scikit-learn</span>)' },
    { title: "4. การแจ้งเตือน SmartScreen &amp; แกนโปรแกรมแบบคอมไพล์ปิด", sev: "ปานกลาง", desc: 'การแจกจ่ายไฟล์ <span class="mono-inline">.exe</span> ขนาด ~5 MB โดยอิสระจะทำให้ Windows SmartScreen แสดงคำเตือน ซึ่งต้องตรวจ SHA-256 และกดยืนยันเอง นอกจากนี้โมดูลส่งคำสั่ง Backtest และลิขสิทธิ์ถูกคอมไพล์เป็น <span class="mono-inline">.pyd/.pyc</span> จึงไม่สามารถตรวจสอบซอร์สโค้ดแบบเปิดทั้งหมดได้' },
    { title: "5. ฟีดข้อมูลและระบบโซเชียลที่แคบกว่า", sev: "ปานกลาง", desc: "แม้ 9 เกตเวย์จะครอบคลุม FX, ทองคำ, Crypto, หุ้น Yahoo ทั่วโลก และ SET/TFEX ของไทย แต่ความครอบคลุมของ Futures ต่างประเทศ, Options Chain และตลาดหลักทรัพย์ทั่วโลกยังน้อยกว่า TradingView และไม่มีฟีดโพสต์วิเคราะห์โซเชียลในตัว" },
    { title: "6. ข้อจำกัดช่วงทดลองใช้กับระบบ Backtest และบอท", sev: "ข้อสังเกตเชิงพาณิชย์", desc: "แม้การดูหลายชาร์ตจะฟรีตลอดไป แต่การเทรดบนกราฟ ฟีด cTrader/SimpleFX และอินดิเคเตอร์กำหนดเองจะล็อกหลังครบ 14 วันหากไม่อัปเกรดเป็น Pro ($49) และระบบ Backtester, Optuna รวมถึง Bot Fleet 24/7 ไม่รวมอยู่ในช่วงทดลองใช้ 14 วัน" }
  ],
  f10: {
    kicker: "ส่วนที่ 10 · บทสรุปสุดท้าย",
    h2: "10. คำตัดสินเลือกใช้งาน: แพลตฟอร์มไหนเหมาะกับเทรดเดอร์กลุ่มใด",
    tag: "บทสรุปสุดท้าย",
    footer_tag: "บทสรุปการตัดสินใจ",
    p1: "QuantDeck Workstation ไม่ได้พยายามแข่งขันด้านคลาวด์กับ TradingView หรือมาแทนที่ระบบ FIX ระดับกองทุนใหญ่ แต่สร้างจุดยืนที่ชัดเจนและใช้งานได้จริง: เวิร์กสเตชันบน Windows ที่เน้นความเป็นส่วนตัวในเครื่อง เปิดหลายชาร์ตฟรี บริหารความเสี่ยงด้วย Stepped-SL ล่วงหน้าได้ และแยกบัญชีหลายโบรกเกอร์ไม่ให้ชนกัน",
    p2: "สำหรับ Scalper สายกดมือบน Windows ผู้สอบกองทุน Prop-Firm ที่ต้องคุม Drawdown เข้มงวด และนักวิจัยเชิงปริมาณที่ต้องการ Tick Backtest แบบ True Bid/Ask โดยไม่จ่ายค่ารายเดือน รุ่น Free ($0) และ Pro ($49) ให้ความคุ้มค่าทางเทคนิคสูงมาก ในทางกลับกัน ผู้ใช้ macOS สายสวิงเทรดผ่านมือถือ และผู้พึ่งพาสคริปต์ Pine Script ของชุมชนยังคงเหมาะกับ TradingView หรือเทอร์มินัลของโบรกเกอร์มากกว่า"
  },
  tbl_verdict: {
    headers: ["กลุ่มเทรดเดอร์", "ชุดเครื่องมือหลักที่แนะนำ", "เหตุผลเชิงประจักษ์"],
    rows: [
      { arch: "สาย Prop-Firm &amp; Scalper หลายโบรกเกอร์ (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Stepped-SL + Spread-Guard ตั้งล่วงหน้า, Auto-Lot % Risk, แยก Slot MT5/cTrader/SFX และนับถอยหลังข่าวช่วยลดความล่าช้าในการกดมือ" },
      { arch: "สายวิเคราะห์กราฟเปล่า / SMC หลายชาร์ต", stack: "QuantDeck Free ($0)", hl: true, why: "ได้ 16–24 ชาร์ต, เครื่องมือวาด 70+, Anchored VWAP/Volume Profile และ Unified Pane ฟรีไม่มีรายเดือน ใช้งานคู่ MT5 เดิมได้ทันที" },
      { arch: "สาย Quant Tick แม่นยำ &amp; สร้างบอท No-Code", stack: "QuantDeck Premium ($199)", hl: true, why: "Backtest แบบ True Bid/Ask เวกเตอร์, Optuna, HMM/GARCH, News Guard 4 ขั้น และ AI SDK ไร้ Lookahead (เมื่อมี PC/VPS Windows รัน 24/7)" },
      { arch: "สาย Swing Trade ที่ใช้ macOS / มือถือเป็นหลัก", stack: "TradingView / cTrader Mobile", hl: false, why: "การซิงก์เลย์เอาต์บนคลาวด์ แอปข้ามระบบปฏิบัติการ และการแจ้งเตือนบนมือถือมีน้ำหนักมากกว่าความหนาแน่นบนเดสก์ท็อป Windows" },
      { arch: "สายรัน MQL5 / cBot โบรกเกอร์เดียวแบบไม่ดูแลเอง", stack: "MT5 เนทีฟ / cTrader Automate", hl: false, why: "โฮสต์ VPS/คลาวด์ของโบรกเกอร์เองและตลาด EA/cBot ที่ใหญ่ช่วยลดภาระการดูแล IPC และต่ออายุ Token ในเครื่อง" }
    ]
  },
  colophon: {
    src_title: "แหล่งข้อมูลและฐานการตรวจสอบ",
    src_body: 'ข้อมูลทางเทคนิค ข้อกล่าวอ้างด้านสถาปัตยกรรม ราคา และข้อจำกัด SDK ทั้งหมดในบทวิเคราะห์นี้อ้างอิงโดยตรงจาก QuantDeck Master Blueprint, เอกสารรุ่น v2.3.46 และ v2.4.50 (Windows x64 Standalone), เอกสารแพ็กเกจราคาและการตลาด, คู่มือพัฒนาอินดิเคเตอร์ (<span class="mono-inline">custom_indy.md</span>) และคู่มือพัฒนากลยุทธ์ (<span class="mono-inline">custom_strategy.md</span>) ช่องทางทางการอยู่ที่ GitHub Releases (<span class="mono-inline">theoris/quantdeck</span>), Discord, YouTube (<span class="mono-inline">@QuantDeck</span>) และ X (<span class="mono-inline">@theoris</span>)',
    disc_title: "คำชี้แจงเชิงวิเคราะห์",
    disc_body: "QuantDeck Workstation เป็นเครื่องมือวิเคราะห์กราฟ วิจัย และส่งคำสั่งซื้อขาย ไม่มีสถาปัตยกรรมซอฟต์แวร์ใดที่รับประกันผลกำไรจากการเทรด หรือป้องกันเงินทุนที่มีเลเวอเรจจากความเสี่ยง Slippage และ Gap ของตลาดได้"
  }
};
