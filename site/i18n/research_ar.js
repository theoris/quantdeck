window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.ar = {
  meta_title: "QuantDeck Workstation — موجز البحث الكمي والتدقيق التنافسي الموضوعي",
  back_home: "← العودة إلى QuantDeck",
  kicker: "مراجعة أنظمة التداول الكمي · الدراسة رقم 14",
  masthead_meta: "ISSN 2998-410X · ديسمبر 2026 · بنية محلية أولاً",
  h1: 'QuantDeck Workstation: <span class="headline-accent">تدقيق معماري وتنافسي موضوعي</span>',
  standfirst: "تقييم مستقل لمحطة عمل ويندوز بأقل من 5 ميجابايت تجمع التداول عبر عدة وسطاء، ووقف الخسارة المتدرج Stepped Trailing SL، والاختبار الخلفي الحقيقي Bid/Ask، وقابلية التوسع بالذكاء الاصطناعي بدون برمجة — مقارنة بصراحة مع TradingView و MetaTrader 5 و cTrader.",
  byline_scope_label: "نطاق المراجعة",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "المنهجية",
  byline_method_val: "فحص عقود SDK، مصفوفة الميزات، ونمذجة التكلفة الإجمالية TCO",
  tel: [
    { label: "حجم المثبت", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "الرسوم المتزامنة", val: "16–24 نافذة", note: "متاحة مجانًا" },
    { label: "ترخيص مدى الحياة", val: "$49 / $199", note: "Pro و Premium دفعة واحدة" },
    { label: "بوابات البيانات والوسطاء", val: "9 بوابات", note: "127.0.0.1:8765 محلي" }
  ],
  nav_label: "الفصول",
  nav_btns: ["01 الأطروحة", "02 عدة وسطاء", "03 الرسوم", "04 Stepped-SL", "05 الاختبار", "06 مخططات AI", "07 المصفوفة", "08 التكلفة TCO", "09 القيود", "10 الحكم"],
  footer_brand: "QuantDeck Workstation · موجز البحث الكمي",
  f01: {
    kicker: "القسم 01 · الفرضية المعمارية",
    h2: "01. الأطروحة التنفيذية ومشكلة تشتت منصات التداول",
    tag: "بنية النظام",
    footer_tag: "الفرضية المعمارية",
    p1: "يواجه المتداولون الأفراد ومتداولو شركات التمويل بيئة برمجية متفرقة: التحليل الفني في TradingView (باشتراكات شهرية من $14.95 إلى $59.95 فقط لعرض 2–8 شارتات)، وتنفيذ الأوامر يدويًا في MetaTrader 5 أو cTrader، بينما يُعزل الاختبار الخلفي في دفاتر Python منفصلة عن فروق الأسعار الحقيقية.",
    p2: 'توحد QuantDeck Workstation الرسوم البيانية والتنفيذ والاختبار الخلفي والبوتات ضمن بيئة سطح مكتب محلية واحدة على <span class="mono-inline">127.0.0.1:8765</span>. بدلاً من إعادة بيع بيانات السوق، تتصل مباشرة بحسابات الوسيط التي يملكها المتداول أو بوابات مجانية مثل Yahoo Finance و MT5 IPC.',
    p3: '<span class="run-in">أداء محلي مُجمّع.</span> تعتمد الواجهة على Lightweight Charts v4، بينما تُجمّع العمليات الثقيلة إلى كود آلة C/C++ (<span class="mono-inline">.pyd</span>) فوق خلفية Python 3.12 FastAPI. حجم المثبت 4.96–5.04 MB وتبقى المفاتيح داخل <span class="mono-inline">config/app_config.json</span> محليًا دون إرسال سحابي.',
    quote: "«عبر فصل تجربة الرسوم البيانية عن إيجار البيانات السحابي المتكرر، تحول QuantDeck التحليل متعدد الشبكات إلى أداة محلية مجانية.»",
    quote_cite: "فرضية التصميم · التقييم المعماري"
  },
  f02: {
    kicker: "القسم 02 · الاتصال والعزل",
    h2: "02. التنفيذ المتزامن عبر عدة وسطاء وعزل النوافذ",
    tag: "توجيه الأوامر",
    footer_tag: "الاتصال والعزل",
    p1: "يتنقل متداولو الحسابات المتعددة بين الذهب على MT5 والعملات الرئيسية على cTrader والعملات الرقمية على SimpleFX، مما يضاعف الضغط الذهني وخطر الأخطاء عند التقلبات.",
    p2: 'تحل QuantDeck ذلك عبر <span class="run-in">التوجيه المعزول لكل نافذة</span>: النافذة 1 تنفذ XAUUSD عبر MT5 IPC، والنافذة 2 تنفذ EURUSD عبر cTrader Open API، والنافذة 3 تنفذ BTCUSD عبر SimpleFX API على شاشة واحدة دون تداخل أوامر.',
    p3: '<span class="run-in">9 بوابات بيانات وهامش حقيقي.</span> تدعم أيضًا Yahoo Finance و Binance و Settrade و Polygon.io و TwelveData وملفات Tick المحلية، وتحسب الرصيد والهامش من قيم الوسيط الفعلية مثل <span class="mono-inline">usedMargin</span>.'
  },
  fig1: {
    title: "الشكل 1. بنية عدة وسطاء محلية أولاً وعزل النوافذ",
    caption: "ربط مستقل لكل نافذة رسم يمنع تداخل الأوامر ويحفظ بيانات الاعتماد على جهازك.",
    source: "المصدر: المواصفات الفنية QuantDeck Workstation v2.3.46–v2.4.50.",
    svg_chart_hdr: "مساحة الرسوم (LIGHTWEIGHT v4)",
    svg_s1_sub: "قناة أوامر IPC معزولة",
    svg_s2_sub: "جلسة Open API معزولة",
    svg_s3_sub: "تدفق REST/WS معزول",
    svg_eng_hdr: "المحرك المحلي · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + C/C++ أصلي (.pyd)",
    svg_e1: "• Stepped-SL وحماية السبريد",
    svg_e2: "• حساب اللوت تلقائيًا % مخاطرة",
    svg_e3: "• حارس أخبار آلي من 4 مراحل",
    svg_e4: "• مختبر Bid/Ask متجهي",
    svg_vault_h: "الخزنة المحلية: config/app_config.json",
    svg_vault_s: "صفر إرسال مفاتيح للسحابة",
    svg_b1: "وسطاء التنفيذ",
    svg_b2: "البورصات وتدفقات السوق",
    svg_b3: "الأرشيف المحلي و ML"
  },
  f03: {
    kicker: "القسم 03 · اقتصاديات الرسوم البيانية",
    h2: "03. توحيد الألواح وسعة الشبكات المتعددة",
    tag: "الرسوم البيانية",
    footer_tag: "اقتصاديات الرسوم",
    p1: "تعاني المنصات التقليدية من قيود متعاكسة: MT5 جامد بلا مزامنة، و cTrader يستهلك معالجًا أعلى. TradingView سلس لكنه يقيد عدد الشارتات بالمدفوع (1 مجاني، 2 Essential، 4 Plus، 8 Premium ~ $719/سنة).",
    p2: 'تتيح QuantDeck مجانًا <span class="run-in">1 إلى 16 رسمًا متزامنًا</span> (حتى 24 عبر وضع Freestyle). وعند تكبير شارت واحد يُفعّل <span class="run-in">Smart Compute Pause</span> لإيقاف التصيير في الخلفية.',
    p3: '<span class="run-in">أدوات مؤسسية بدون أشرطة تمرير متداخلة.</span> محور زمني سفلي موحد، إعادة ترتيب عبر <span class="mono-inline">▲ / ▼</span>، وأكثر من 70 أداة رسم (45°، XABCD، VWAP، Volume Profile، رسوم السبريد) مجانًا.'
  },
  fig2: {
    title: "الشكل 2. أقصى عدد رسوم متزامنة مقابل الرسوم السنوية",
    caption: "مقارنة سعة الرسوم في تبويب واحد بين باقات TradingView والنسخة المجانية من QuantDeck.",
    source: "المصدر: QuantDeck Blueprint والأسعار المعلنة لـ TradingView.",
    labels: [
      "TradingView Free ($0/سنة)",
      "TradingView Essential ($179/سنة)",
      "TradingView Plus ($359/سنة)",
      "TradingView Premium ($719/سنة)",
      "QuantDeck Free قياسي ($0/سنة)",
      "QuantDeck Free Freestyle ($0/سنة)"
    ],
    tooltip_suffix: " رسوم متزامنة",
    x_title: "الرسوم المتزامنة على شاشة واحدة"
  },
  f04: {
    kicker: "القسم 04 · أدوات المخاطر والتنفيذ",
    h2: "04. وقف الخسارة المتدرج Stepped Trailing SL وحارس الأخبار",
    tag: "التحكم بالمخاطر",
    footer_tag: "أدوات المخاطر والتنفيذ",
    p1: "الوقف المتحرك التقليدي في MT5 يتحرك خطيًا مع كل Tick فيُغلق الصفقة مبكرًا، ولا يمكن إرفاقه بالأوامر المعلقة بدون إكسبرت خارجي.",
    p2: 'تعتمد QuantDeck آلية <span class="run-in">Pre-Armed Stepped Trailing SL</span> على مراحل دون تراجع، مع قوالب قابلة للحفظ وحماية <span class="run-in">Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) وحساب لوت تلقائي حسب <span class="mono-inline">% مخاطرة</span>.',
    p3: '<span class="run-in">عد تنازلي للأخبار وحارس 4 مراحل.</span> يعرض شريط الأمر الدقائق المتبقية للأخبار القوية (CPI, NFP, FOMC)، وتنفذ بوتات Premium أربع مراحل آليًا: عادي ➔ تجميد (180د قبل) ➔ إغلاق (45د قبل) ➔ استئناف (60د بعد).'
  },
  sim: {
    title: "النموذج التفاعلي 1. محاكي سلم أرباح Stepped-SL وحماية السبريد",
    caption: "اختر قالب الأصل وحرك أقصى ربح محاكى (نقطة) لمشاهدة كيفية تثبيت الوقف دون تراجع.",
    preset_label: "قالب الأصل المحفوظ",
    presets: {
      xau: "XAUUSD_SafeLadder (ذهب 3 مراحل)",
      fx: "FX_Swing_5Steps (أزواج رئيسية 5 مراحل)",
      crypto: "Crypto_Volatile_Ladder (هامش واسع)"
    },
    exc_label: "أقصى حركة رابحة محاكاة (Pips)",
    spread_label: "سبريد الوسيط المباشر (Pips)",
    m_step: "المرحلة النشطة",
    m_locked: "الربح المثبت",
    m_guard: "الحد الأدنى لـ Spread-Guard",
    m_clear: "حالة مسافة التنفيذ",
    unarmed: "وقف مبدئي (غير مفعّل)",
    initial_sl: "وقف المخاطرة المبدئي",
    armed_fmt: "تفعيل {label}",
    awaiting_fmt: "بانتظار +{trigger} {unit}",
    cleared_fmt: "مقبول (فجوة {dist}p)",
    clamped_fmt: "مقيّد ({dist}p < {guard}p)",
    locked_badge: "مثبت",
    pending_badge: "قيد الانتظار",
    at_fmt: "عند +{trigger} {unit} ← SL +{lock} {unit}",
    step_word: "مرحلة"
  },
  f05: {
    kicker: "القسم 05 · التحقق الكمي",
    h2: "05. الاختبار الخلفي الحقيقي Bid/Ask وتحسين Optuna",
    tag: "المحرك التجريبي",
    footer_tag: "التحقق الكمي",
    p1: 'المحاكاة بالسعر الوسطي تبالغ في تقدير نتائج السكالبينج لإهمالها السبريد. يقيم محرك QuantDeck بيانات Tick المحلية وفق <span class="run-in">Bid/Ask الحقيقي</span> (<span class="mono-inline">ask_*</span> للشراء و <span class="mono-inline">bid_*</span> للبيع).',
    p2: 'يعتمد البحث عن المعاملات على <span class="run-in">Optuna متعدد الأهداف</span> عبر <span class="mono-inline">custom_score</span> لموازنة Sharpe ومعامل الربح والتراجع ونسبة الفوز، مع تقارير HTML/CSV/JSON ونماذج HMM و GARCH و K-Means و Isolation Forest.'
  },
  tbl1: {
    title: "الجدول 1. قدرات خط أنابيب البحث الكمي والأتمتة",
    caption: "ملخص معماري لمكدس التحقق والتحسين والتعلم الآلي في QuantDeck.",
    headers: ["النظام الفرعي", "المحرك / الطريقة", "حماية التطلع المستقبلي والدقة", "المخرجات"],
    rows: [
      ["<strong>محرك الاختبار</strong>", 'Python متجهي + C/C++ <span class="mono-inline">.pyd</span>', "أعمدة Bid/Ask حقيقية على Ticks محلية", "علامات الشارت، منحنى رأس المال، HTML / CSV / JSON"],
      ["<strong>البحث عن المعاملات</strong>", "Optuna متعدد الأهداف", '<span class="mono-inline">custom_score</span> وقيود (<span class="mono-inline">fast &lt; slow</span>)', "مجموعات متوازنة Sharpe, PF, DD, Win Rate"],
      ["<strong>حزمة ML / النظام</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "مدرب نماذج عائم و Vision Copilot", "تسميات الحالة، توقع التقلب، الشذوذ"],
      ["<strong>أسطول البوتات 24/7</strong>", "عمليات خلفية مستقلة", 'حارس أخبار 4 مراحل + مزامنة <span class="mono-inline">open_positions_count</span>', "لوحة Bot Fleet وسجلات التدقيق"]
    ]
  },
  f06: {
    kicker: "القسم 06 · هندسة AI SDK",
    h2: "06. مخططات الذكاء الاصطناعي بدون برمجة وعقود منع التطلع المستقبلي",
    tag: "قابلية التوسع",
    footer_tag: "هندسة AI SDK",
    p1: 'عند طلب Pine Script أو MQL5 من النماذج اللغوية العامة تكثر أخطاء الصياغة والتطلع للمستقبل. تضبط QuantDeck ذلك عبر <span class="mono-inline">custom_indy.md</span> و <span class="mono-inline">custom_strategy.md</span> وقوالب بـ 9 لغات.',
    p2: 'تُحمّل المؤشرات (<span class="mono-inline">.ts</span>) عبر Blob URL بصياغة ES2020 نقية بلا imports مع <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> والاعتماد على <span class="mono-inline">htfIdx - 1</span>.',
    p3: '<span class="run-in">حواجز Python.</span> تمنع الاستراتيجيات (<span class="mono-inline">.py</span>) استخدام <span class="mono-inline">.shift(-1)</span> و <span class="mono-inline">.bfill()</span> و <span class="mono-inline">center=True</span> وتفرض تأخير <span class="mono-inline">.shift(swing_len)</span>.'
  },
  f07: {
    kicker: "القسم 07 · المقارنة المرجعية",
    h2: "07. مصفوفة المقارنة: QuantDeck مقابل المنصات الكبرى",
    tag: "التدقيق التنافسي",
    footer_tag: "المقارنة المرجعية",
    p1: "مقارنة مباشرة مع TradingView و MetaTrader 5 و cTrader Desktop. يمكنك تصفية المعايير أدناه.",
    p2: "تتفوق QuantDeck في الشبكات المجانية وعزل الوسطاء و Stepped-SL، بينما تحتفظ TradingView بقوة السحابة والمجتمع، و MT5/cTrader بالاستضافة الأصلية للوسيط."
  },
  matrix: {
    filter_label: "تصفية المعايير",
    filters: { all: "الكل (11)", charting: "الرسوم وتجربة المستخدم", execution: "التنفيذ والمخاطر", quant: "الكمي والبنية" },
    headers: ["المعيار", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (أصلي)", "cTrader Desktop"],
    source: "المصدر: مصفوفة المقارنة والأسعار ووثائق SDK.",
    rows: [
      { cat: "quant", dim: "نموذج التسعير", qd: "$0 مجاني؛ Pro $49 / Premium $199 مرة واحدة", tv: "$14.95–$59.95+/شهر ($179–$719+/سنة)", mt5: "مجاني عبر الوسيط", ct: "مجاني عبر الوسيط" },
      { cat: "charting", dim: "الرسوم المتزامنة", qd: "1–16 (Freestyle حتى 24) مجانًا؛ Smart Pause", tv: "مدفوع: 1 / 2 / 4 / 8 رسوم", mt5: "نوافذ جامدة بلا مزامنة", ct: "أداء أثقل عند تعدد النوافذ" },
      { cat: "charting", dim: "الألواح وأدوات الرسم", qd: "70+ أداة، محور X موحد، ترتيب ▲/▼", tv: "معيار الويب و100+ أداة", mt5: "كائنات MQL أساسية", ct: "واجهة حديثة بقوالب SMC أقل" },
      { cat: "execution", dim: "التوجيه لعدة وسطاء", qd: "نعم — عزل MT5 و cTrader و SimpleFX", tv: "وسيط واحد لكل اتصال", mt5: "منصة لكل تسجيل دخول", ct: "معرف cTrader ID واحد" },
      { cat: "execution", dim: "Stepped-SL للمعلقات", qd: "مدمج + قوالب + حماية 1.5×", tv: "غير مدمج", mt5: "متحرك خطي فقط؛ يتطلب EA", ct: "متحرك أساسي فقط" },
      { cat: "execution", dim: "حساب اللوت والأخبار", qd: "لوت تلقائي % / $ + عد تنازلي", tv: "يدوي؛ تقويم منفصل", mt5: "إدخال يدوي للوت", ct: "بطاقة R:R بلا مؤقت أخبار" },
      { cat: "quant", dim: "دقة الاختبار الخلفي", qd: "Bid/Ask حقيقي متجهي + Optuna", tv: "سعر وسطي (العميق مدفوع)", mt5: "دقيق لكن بطيء الإعداد", ct: "عبر C# Automate" },
      { cat: "quant", dim: "نظام المؤشرات والبوتات", qd: "ES2020 .ts + Python + مخططات AI", tv: "Pine Script + 100 ألف+ سكريبت", mt5: "MQL5 + سوق EA كبير", ct: "C# cBots + Automate" },
      { cat: "quant", dim: "التعلم الآلي المدمج", qd: "HMM, GARCH, K-Means, Isolation Forest", tv: "غير مدمج", mt5: "يتطلب ONNX / جسر Python", ct: "مكتبات خارجية عبر C#" },
      { cat: "quant", dim: "الأنظمة والمزامنة السحابية", qd: "Windows 10/11 فقط؛ محلي", tv: "ويب، macOS، Win، Linux، iOS، Android", mt5: "Windows، ويب، iOS، Android", ct: "Win، macOS، ويب، iOS، Android" },
      { cat: "quant", dim: "الخصوصية والاستضافة", qd: "100% محلي؛ PC/VPS للبوت 24/7", tv: "سحابة و Webhooks", mt5: "محلي + MQL5 VPS", ct: "سحابة cTID و cTrader Cloud" }
    ]
  },
  f08: {
    kicker: "القسم 08 · التراخيص والتكلفة",
    h2: "08. هيكل الباقات والتكلفة الإجمالية للملكية (TCO)",
    tag: "اقتصاديات التكلفة",
    footer_tag: "التراخيص والتكلفة",
    p1: 'تقدم QuantDeck أربع مستويات تبدأ بـ <span class="run-in">النسخة المجانية ($0 دائمًا)</span> وتجربة 14 يومًا. التنفيذ اليدوي وتعدد الوسطاء و Stepped-SL و Optuna و AI Copilot في <span class="run-in">Pro ($49 مرة واحدة)</span>، وبوتات 24/7 وحارس الأخبار في <span class="run-in">Premium ($199 مرة واحدة)</span>.',
    p2: "خلال 3 سنوات تصل تكلفة TradingView Plus ($29.95/شهر) إلى $1,078 بلا أتمتة — نحو 22× سعر Pro و 5.4× سعر Premium. أما لمستخدم وسيط واحد فتبقى MT5/cTrader مجانية."
  },
  fig3: {
    title: "الشكل 3. الإنفاق التراكمي للبرمجيات (1 إلى 5 سنوات، USD)",
    caption: "عدّل الأفق الزمني لمقارنة الاشتراكات الشهرية مع التراخيص الدائمة.",
    horizon_label: "أفق التقييم",
    horizons: { "1": "سنة واحدة (12 شهرًا)", "3": "3 سنوات (36 شهرًا)", "5": "5 سنوات (60 شهرًا)" },
    labels: ["QuantDeck مجاني", "QuantDeck Pro (مدى الحياة)", "QuantDeck Premium (مدى الحياة)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD خلال {years} سنة",
    source: "ملاحظة: حسابات TradingView وفق الأسعار الشهرية المعلنة ($14.95، $29.95، $59.95 × 12 شهرًا). باقات QuantDeck Pro و Premium دفعة واحدة."
  },
  tbl_tier: {
    headers: ["الميزة", "مجاني ($0)", "تجربة 14 يومًا", "Pro ($49 مرة واحدة)", "Premium ($199 مرة واحدة)"],
    rows: [
      { cap: "1–16 (24) رسم متعدد، 70+ أداة، ألواح موحدة", c: ["مشمول", "مشمول", "مشمول", "مشمول"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo و MT5 IPC وأرشيف Tick المحلي", c: ["مشمول", "مشمول", "مشمول", "مشمول"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "الوسطاء الموسعون (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["مغلق", "14 يومًا", "مدى الحياة", "مدى الحياة"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "لوحة الشارت، عد الأخبار و Stepped Trailing SL", c: ["مغلق", "14 يومًا", "مدى الحياة", "مدى الحياة"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "مختبر Bid/Ask، Optuna و AI Copilot", c: ["مغلق", "مغلق", "مدى الحياة", "مدى الحياة"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "أسطول بوتات 24/7 وحارس أخبار 4 مراحل", c: ["مغلق", "مغلق", "مغلق", "مدى الحياة + 6 أشهر دعم"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "القسم 09 · التدقيق النقدي",
    h2: "09. القيود الصريحة ونقاط الاحتكاك والمقايضات",
    tag: "تقييم نقدي",
    footer_tag: "التدقيق النقدي",
    p1: "التقييم النزيه يوضح أين تفرض البنية المحلية على ويندوز تنازلات عملية حقيقية. راجع هذه النقاط الست قبل الاعتماد الفعلي.",
    p2: "معظم القيود تنبع من نفس الخيارات الهندسية التي حققت الحجم الصغير وغياب الاشتراكات الشهرية."
  },
  audit: [
    { title: "1. ويندوز فقط ولا يوجد تطبيق جوال", sev: "تأثير عالٍ", desc: "تعمل على Windows 10/11 (x64) فقط مع Chrome/Edge، دون macOS أو Linux أو تطبيقات iOS/Android." },
    { title: "2. عبء التشغيل المستمر وتجديد الرموز", sev: "تأثير عالٍ", desc: "البوتات تعمل على جهازك أو VPS الخاص؛ ويجب إبقاء MT5 مفتوحًا وتجديد رموز cTrader دوريًا." },
    { title: "3. عدم توافق Pine Script وحدود Python", sev: "متوسط–عالٍ", desc: 'لا تعمل سكريبتات Pine مباشرة، واستراتيجيات Python محصورة في <span class="mono-inline">pandas</span> و <span class="mono-inline">numpy</span> و <span class="mono-inline">math</span>.' },
    { title: "4. تحذيرات SmartScreen والنواة المغلقة", sev: "متوسط", desc: 'ملف <span class="mono-inline">.exe</span> يثير تحذيرات SmartScreen وتأتي الوحدات الأساسية مُجمّعة (<span class="mono-inline">.pyd/.pyc</span>).' },
    { title: "5. نظام بيانات وتواصل اجتماعي أضيق", sev: "متوسط", desc: "تغطية العقود الآجلة والخيارات العالمية أقل من TradingView ولا يوجد موجز اجتماعي مدمج." },
    { title: "6. قيود الفترة التجريبية على الأتمتة", sev: "ملاحظة تجارية", desc: "الرسوم تبقى مجانية، بينما يُقفل التنفيذ بعد 14 يومًا. الاختبار الخلفي و Optuna والبوتات غير مشمولة بالتجربة." }
  ],
  f10: {
    kicker: "القسم 10 · الخلاصة النهائية",
    h2: "10. الحكم النهائي: أي منصة تناسب كل نوع متداول؟",
    tag: "الحكم النهائي",
    footer_tag: "خلاصة القرار",
    p1: "لا تسعى QuantDeck لمنافسة سحابة TradingView، بل تملأ فجوة عملية: محطة ويندوز محلية مجانية متعددة الرسوم مع Stepped-SL مسبق وعزل تام بين الوسطاء.",
    p2: "لمتداولي السكالبينج على ويندوز وشركات التمويل والكميين توفر Free ($0) و Pro ($49) قيمة عالية. أما مستخدمو macOS والجوال و Pine Script فيبقى TradingView أنسب لهم."
  },
  tbl_verdict: {
    headers: ["نوع المتداول", "الخيار الموصى به", "المبرر الموضوعي"],
    rows: [
      { arch: "سكالبر شركات التمويل ومتعدد الوسطاء (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Stepped-SL + Spread-Guard وحساب لوت % وعزل MT5/cTrader/SFX وعد تنازلي للأخبار." },
      { arch: "محلل Price Action / SMC متعدد الرسوم", stack: "QuantDeck Free ($0)", hl: true, why: "16–24 رسمًا و70+ أداة و VWAP/Volume Profile مجانًا بجانب MT5." },
      { arch: "كمي عالي الدقة وباني بوتات بدون برمجة", stack: "QuantDeck Premium ($199)", hl: true, why: "اختبار Bid/Ask متجهي، Optuna، HMM/GARCH وحارس أخبار 4 مراحل (PC/VPS 24/7)." },
      { arch: "متداول سوينغ macOS / جوال", stack: "TradingView / cTrader Mobile", hl: false, why: "المزامنة السحابية والتطبيقات الأصلية وتنبيهات الجوال أولى." },
      { arch: "مستخدم MQL5 / cBot لوسيط واحد", stack: "MT5 / cTrader Automate", hl: false, why: "استضافة الوسيط والأسواق الناضجة تقلل عبء الصيانة المحلية." }
    ]
  },
  colophon: {
    src_title: "المصادر وأساس التحقق",
    src_body: 'مستند إلى QuantDeck Master Blueprint، ومواصفات الإصدار v2.3.46 و v2.4.50، وملف الأسعار، و <span class="mono-inline">custom_indy.md</span> و <span class="mono-inline">custom_strategy.md</span>. القنوات الرسمية: GitHub (<span class="mono-inline">theoris/quantdeck</span>)، Discord، YouTube (<span class="mono-inline">@QuantDeck</span>)، و X (<span class="mono-inline">@theoris</span>).',
    disc_title: "إفصاح تحليلي",
    disc_body: "QuantDeck Workstation أداة تحليل وبحث وتنفيذ؛ لا تضمن أي بنية برمجية الأرباح أو تحمي رأس المال من الانزلاق السعري أو الفجوات."
  }
};
