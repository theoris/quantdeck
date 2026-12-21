window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.vi = {
  meta_title: "QuantDeck Workstation — Báo cáo Nghiên cứu Định lượng & Đánh giá Cạnh tranh",
  back_home: "← Quay lại QuantDeck",
  kicker: "Đánh giá Hệ thống Giao dịch Định lượng · Chuyên khảo Số 14",
  masthead_meta: "ISSN 2998-410X · THÁNG 12/2026 · KIẾN TRÚC LOCAL-FIRST",
  h1: 'QuantDeck Workstation: <span class="headline-accent">Kiểm toán Kiến trúc &amp; So sánh Cạnh tranh Khách quan</span>',
  standfirst: "Đánh giá độc lập về phần mềm desktop Windows dưới 5 MB kết hợp thực thi đa sàn, cắt lỗ bậc thang Stepped Trailing SL, backtest True Bid/Ask vector hóa và mở rộng AI không cần code — đặt lên bàn cân thẳng thắn với TradingView, MetaTrader 5 và cTrader.",
  byline_scope_label: "Phạm vi đánh giá",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "Phương pháp",
  byline_method_val: "Kiểm tra hợp đồng SDK, Ma trận tính năng & Mô hình TCO",
  tel: [
    { label: "Dung lượng cài đặt", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "Biểu đồ đồng thời", val: "16–24 Khung", note: "Có sẵn bản Miễn phí" },
    { label: "Bản quyền trọn đời", val: "$49 / $199", note: "Pro & Premium trả 1 lần" },
    { label: "Cổng dữ liệu & sàn", val: "9 Cổng kết nối", note: "127.0.0.1:8765 nội bộ" }
  ],
  nav_label: "Các phần",
  nav_btns: ["01 Luận điểm", "02 Đa sàn", "03 Biểu đồ", "04 Stepped-SL", "05 Backtest", "06 AI Blueprints", "07 Ma trận", "08 Chi phí TCO", "09 Hạn chế", "10 Kết luận"],
  footer_brand: "QuantDeck Workstation · Báo cáo Nghiên cứu Định lượng",
  f01: {
    kicker: "Phần 01 · Tiền đề Kiến trúc",
    h2: "01. Luận điểm chính & Bài toán phân mảnh công cụ",
    tag: "Kiến trúc Hệ thống",
    footer_tag: "Tiền đề Kiến trúc",
    p1: "Trader cá nhân và trader quỹ (Prop-Firm) hiện phải làm việc trên nhiều công cụ rời rạc: phân tích kỹ thuật trên trình duyệt TradingView (phải trả $14.95–$59.95/tháng chỉ để xem 2–8 biểu đồ), đặt lệnh thủ công qua MetaTrader 5 (MT5) cũ kỹ hoặc cTrader tốn tài nguyên, trong khi backtest định lượng lại nằm ở Python Notebook tách biệt khó khớp spread thực tế.",
    p2: 'QuantDeck Workstation giải quyết sự phân mảnh này bằng cách hợp nhất biểu đồ, đặt lệnh, backtest và bot tự động vào một ứng dụng desktop chạy nội bộ tại <span class="mono-inline">127.0.0.1:8765</span>. Thay vì bán lại dữ liệu giá đắt đỏ, QuantDeck kết nối trực tiếp bằng tài khoản sàn sẵn có của bạn hoặc nguồn miễn phí như Yahoo Finance và MT5 IPC.',
    p3: '<span class="run-in">Hiệu năng biên dịch gốc.</span> Giao diện dùng TradingView Lightweight Charts v4 trong Chromium/Edge, nhưng các tác vụ nặng như tính công thức, mô phỏng tick vector và kiểm tra bản quyền được biên dịch sang mã máy C/C++ (<span class="mono-inline">.pyd</span>) trên nền Python 3.12 FastAPI. Bộ cài chỉ 4.96–5.04 MB và giữ khóa API hoàn toàn trong <span class="mono-inline">config/app_config.json</span>.',
    quote: "“Bằng cách tách trải nghiệm biểu đồ khỏi phí thuê dữ liệu đám mây hàng tháng, QuantDeck biến phân tích đa khung thành tiện ích nội bộ miễn phí.”",
    quote_cite: "Tiền đề Thiết kế · Đánh giá Kiến trúc"
  },
  f02: {
    kicker: "Phần 02 · Kết nối & Cô lập",
    h2: "02. Thực thi đa sàn đồng thời & Cô lập từng ô biểu đồ",
    tag: "Định tuyến lệnh",
    footer_tag: "Kết nối & Cô lập",
    p1: "Trader quản lý nhiều tài khoản thường xuyên scalp vàng trên MT5, giao dịch tiền tệ chính trên cTrader và đánh crypto CFD cuối tuần trên SimpleFX. Mở song song 3 phần mềm làm tăng áp lực và dễ bấm nhầm tài khoản khi thị trường biến động mạnh.",
    p2: 'QuantDeck xử lý bằng <span class="run-in">Slot-Isolated Routing</span>. Mỗi ô biểu đồ duy trì kết nối sàn và luồng giá độc lập: Ô 1 giao dịch XAUUSD trên MT5 IPC, Ô 2 chạy EURUSD qua cTrader Open API, Ô 3 chạy BTCUSD qua SimpleFX API — cùng trên một màn hình mà không bao giờ bắn nhầm lệnh.',
    p3: '<span class="run-in">9 cổng dữ liệu &amp; Tính ký quỹ thực.</span> Ngoài các sàn giao dịch, QuantDeck tích hợp Yahoo Finance, Binance, Settrade (SET/TFEX), Polygon.io, TwelveData và dữ liệu tick nội bộ. Execution Toolbox tính Balance, Equity, Margin trực tiếp từ thông số sàn thực như <span class="mono-inline">usedMargin</span> của cTrader.'
  },
  fig1: {
    title: "Hình 1. Cấu trúc đa sàn Local-First & Cô lập từng ô biểu đồ",
    caption: "Mỗi ô biểu đồ kết nối sàn độc lập giúp tránh đặt nhầm lệnh và giữ khóa API hoàn toàn trên máy cá nhân.",
    source: "Nguồn: Đặc tả kỹ thuật QuantDeck Workstation v2.3.46–v2.4.50.",
    svg_chart_hdr: "KHÔNG GIAN BIỂU ĐỒ (LIGHTWEIGHT v4)",
    svg_s1_sub: "Kênh lệnh IPC độc lập",
    svg_s2_sub: "Phiên Open API độc lập",
    svg_s3_sub: "Luồng REST/WS độc lập",
    svg_eng_hdr: "ĐỘNG CƠ NỘI BỘ · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + C/C++ gốc (.pyd)",
    svg_e1: "• Stepped-SL & Spread-Guard",
    svg_e2: "• Tự tính lot theo % rủi ro",
    svg_e3: "• News Guard tự động 4 bước",
    svg_e4: "• Backtester Bid/Ask vector",
    svg_vault_h: "KHO KHÓA NỘI BỘ: config/app_config.json",
    svg_vault_s: "Không gửi khóa lên đám mây",
    svg_b1: "SÀN THỰC THI",
    svg_b2: "SỞ GIAO DỊCH & FEED GIÁ",
    svg_b3: "TICK NỘI BỘ & ML"
  },
  f03: {
    kicker: "Phần 03 · Kinh tế học Biểu đồ",
    h2: "03. Hợp nhất ngăn biểu đồ & Sức chứa đa khung",
    tag: "Nền tảng Biểu đồ",
    footer_tag: "Kinh tế học Biểu đồ",
    p1: "Phần mềm sàn truyền thống gặp điểm yếu ngược nhau: MT5 cứng nhắc, không đồng bộ thước ngắm; cTrader đẹp nhưng tốn CPU khi mở nhiều cửa sổ. TradingView mượt mà nhưng khóa đa biểu đồ theo gói phí (Miễn phí 1 biểu đồ, Essential 2, Plus 4, Premium 8 ~$719/năm).",
    p2: 'QuantDeck cung cấp miễn phí <span class="run-in">1 đến 16 khung biểu đồ đồng thời</span> (mở rộng tối đa 24 qua chế độ Freestyle như <span class="mono-inline">1,3,2</span>). Khi mở trên 6 biểu đồ và phóng to 1 khung, <span class="run-in">Smart Compute Pause</span> sẽ tạm dừng render các khung nền để tiết kiệm CPU.',
    p3: '<span class="run-in">Công cụ chuyên nghiệp không thanh cuộn lồng nhau.</span> Các chỉ báo dùng chung 1 trục X thời gian dưới cùng, đổi thứ tự bằng nút <span class="mono-inline">▲ / ▼</span> và nhấp đúp phóng to. Hơn 70 công cụ vẽ gồm Trend Angle 45°, XABCD, Anchored VWAP, Volume Profile và biểu đồ Spread (<span class="mono-inline">XAUUSD/XAGUSD</span>) đều miễn phí.'
  },
  fig2: {
    title: "Hình 2. Số biểu đồ đồng thời tối đa so với Phí hàng năm",
    caption: "So sánh giới hạn khung biểu đồ trên 1 tab giữa các gói TradingView và QuantDeck Miễn phí.",
    source: "Nguồn: QuantDeck Blueprint & bảng giá công khai TradingView.",
    labels: [
      "TradingView Free ($0/năm)",
      "TradingView Essential ($179/năm)",
      "TradingView Plus ($359/năm)",
      "TradingView Premium ($719/năm)",
      "QuantDeck Free Chuẩn ($0/năm)",
      "QuantDeck Free Freestyle ($0/năm)"
    ],
    tooltip_suffix: " biểu đồ đồng thời",
    x_title: "SỐ BIỂU ĐỒ ĐỒNG THỜI TRÊN 1 MÀN HÌNH"
  },
  f04: {
    kicker: "Phần 04 · Quản trị Rủi ro",
    h2: "04. Stepped Trailing SL cài sẵn & News Guard tự động",
    tag: "Kiểm soát Rủi ro",
    footer_tag: "Quản trị Rủi ro",
    p1: "Trailing stop mặc định của MT5 có hai điểm yếu: trượt tuyến tính theo từng tick dễ bị quét khi giá hồi nhẹ, và không thể gắn trước vào lệnh chờ (Buy Stop / Sell Limit) nếu không chạy EA riêng.",
    p2: 'QuantDeck dùng cơ chế <span class="run-in">Pre-Armed Stepped Trailing SL</span> khóa lãi theo bậc thang không lùi. Bạn có thể lưu mẫu theo từng tài sản (vd: <span class="mono-inline">XAUUSD_SafeLadder</span>) kết hợp <span class="run-in">Broker Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) để tránh sàn từ chối sửa SL, cùng tự tính lot theo <span class="run-in">% Rủi ro</span> / <span class="run-in">Số tiền lỗ tối đa</span>.',
    p3: '<span class="run-in">Đếm ngược tin tức &amp; News Guard 4 giai đoạn.</span> Thanh đặt lệnh tay hiển thị số phút còn lại trước tin mạnh (CPI, NFP, FOMC). Với bot tự động bản Premium, News Guard 4 bước tự chạy: Bình thường ➔ Ngừng mở lệnh (trước 180p) ➔ Đóng sạch lệnh (trước 45p) ➔ Tự chạy lại (sau 60p).'
  },
  sim: {
    title: "Mô hình tương tác 1. Giả lập bậc thang Stepped-SL & Spread-Guard",
    caption: "Chọn mẫu tài sản và kéo mức lợi nhuận tối đa giả lập (pips) để xem QuantDeck khóa SL không lùi.",
    preset_label: "Mẫu tài sản đã lưu",
    presets: {
      xau: "XAUUSD_SafeLadder (Vàng 3 bậc)",
      fx: "FX_Swing_5Steps (Tiền tệ chính 5 bậc)",
      crypto: "Crypto_Volatile_Ladder (Đệm rộng)"
    },
    exc_label: "Lợi nhuận tối đa giả lập (Pips)",
    spread_label: "Spread sàn hiện tại (Pips)",
    m_step: "Bậc đang kích hoạt",
    m_locked: "Mức lãi đã khóa",
    m_guard: "Đệm tối thiểu Spread-Guard",
    m_clear: "Khoảng cách thực thi",
    unarmed: "SL ban đầu (Chưa tới bậc)",
    initial_sl: "SL rủi ro ban đầu",
    armed_fmt: "Đã kích hoạt {label}",
    awaiting_fmt: "Chờ +{trigger} {unit}",
    cleared_fmt: "Hợp lệ (cách {dist}p)",
    clamped_fmt: "Bị kẹp ({dist}p < {guard}p)",
    locked_badge: "ĐÃ KHÓA",
    pending_badge: "CHỜ",
    at_fmt: "Tại +{trigger} {unit} → SL +{lock} {unit}",
    step_word: "Bậc"
  },
  f05: {
    kicker: "Phần 05 · Kiểm định Định lượng",
    h2: "05. Backtest True Bid/Ask vector hóa & Tối ưu Optuna",
    tag: "Động cơ Thực nghiệm",
    footer_tag: "Kiểm định Định lượng",
    p1: 'Backtest bằng giá trung bình (mid-price) thường phóng đại hiệu quả lướt sóng do bỏ qua độ lệch spread. Động cơ vector của QuantDeck chạy trên kho tick nội bộ theo chuẩn <span class="run-in">True Bid/Ask</span> (<span class="mono-inline">ask_*</span> cho lệnh mua, <span class="mono-inline">bid_*</span> cho lệnh bán) và vẽ điểm vào/ra ngay trên biểu đồ.',
    p2: 'Việc tìm tham số dùng <span class="run-in">Optuna đa mục tiêu</span> qua điểm tổng hợp <span class="mono-inline">custom_score</span> cân bằng Sharpe, Profit Factor, Drawdown, Win Rate và Lợi nhuận ròng. Hệ thống xuất báo cáo HTML/CSV/JSON kiểu MT5 và tích hợp sẵn HMM, GARCH, K-Means, Isolation Forest.'
  },
  tbl1: {
    title: "Bảng 1. Năng lực quy trình nghiên cứu định lượng & tự động hóa",
    caption: "Tóm tắt kiến trúc kiểm định, tối ưu hóa và học máy của QuantDeck.",
    headers: ["Hệ thống con", "Động cơ / Phương pháp", "Bảo vệ chống nhìn trước & Độ chính xác", "Đầu ra / Tệp xuất"],
    rows: [
      ["<strong>Động cơ Backtest</strong>", 'Python vector + C/C++ <span class="mono-inline">.pyd</span>', "Cột True Bid/Ask từ kho Tick nội bộ", "Điểm trên chart, đường Equity, HTML / CSV / JSON"],
      ["<strong>Tìm tham số</strong>", "Optuna Multi-Objective Sampler", 'Điểm <span class="mono-inline">custom_score</span> &amp; ràng buộc (<span class="mono-inline">fast &lt; slow</span>)', "Bộ tham số cân bằng Sharpe, PF, DD, Win Rate"],
      ["<strong>Bộ ML / Regime</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "Cửa sổ huấn luyện nổi &amp; Vision Copilot", "Nhãn trạng thái, dự báo biến động, cảnh báo dị thường"],
      ["<strong>Bot Fleet 24/7</strong>", "Tiến trình nền độc lập", 'News Guard 4 bước + đồng bộ <span class="mono-inline">open_positions_count</span>', "Bảng điều khiển Bot Fleet &amp; nhật ký kiểm toán"]
    ]
  },
  f06: {
    kicker: "Phần 06 · Kỹ thuật AI SDK",
    h2: "06. Bản thiết kế AI No-Code & Hợp đồng chống nhìn trước",
    tag: "Mở rộng",
    footer_tag: "Kỹ thuật AI SDK",
    p1: 'Khi người không chuyên nhờ LLM viết Pine Script hay MQL5, hai lỗi phổ biến nhất là sai cú pháp và lỗi nhìn trước tương lai (lookahead bias). QuantDeck chuẩn hóa bằng tài liệu SDK (<span class="mono-inline">custom_indy.md</span> và <span class="mono-inline">custom_strategy.md</span>) kèm bộ prompt trắc nghiệm 9 ngôn ngữ.',
    p2: 'Chỉ báo (<span class="mono-inline">.ts</span>) nạp động qua Blob URL nên SDK bắt buộc dùng ES2020 JavaScript thuần (cấm generics và import ngoài), gọi <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> và chỉ lấy nến khung lớn đã đóng qua <span class="mono-inline">htfIdx - 1</span>.',
    p3: '<span class="run-in">Rào chắn chiến lược Python.</span> File <span class="mono-inline">.py</span> bị cấm dùng <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span>, <span class="mono-inline">center=True</span>; bắt buộc <span class="mono-inline">.shift(1)</span> trước khi forward-fill dữ liệu HTF và <span class="mono-inline">.shift(swing_len)</span> cho mọi điểm Swing Pivot / SMC BOS.'
  },
  f07: {
    kicker: "Phần 07 · So sánh Nền tảng",
    h2: "07. Ma trận So sánh: QuantDeck vs. Các nền tảng dẫn đầu",
    tag: "Kiểm toán Cạnh tranh",
    footer_tag: "So sánh Nền tảng",
    p1: "So sánh khách quan giữa QuantDeck với TradingView (Web/Desktop), MetaTrader 5 (Desktop) và cTrader Desktop. Dùng bộ lọc bên dưới để xem từng nhóm tiêu chí.",
    p2: "Không nền tảng nào thắng tuyệt đối ở mọi mặt. QuantDeck vượt trội ở đa biểu đồ miễn phí, cô lập đa sàn và Stepped-SL; TradingView mạnh về đám mây và kho script cộng đồng; MT5/cTrader mạnh về hạ tầng máy chủ gốc của sàn."
  },
  matrix: {
    filter_label: "Lọc tiêu chí đánh giá",
    filters: { all: "Tất cả (11)", charting: "Biểu đồ & UX", execution: "Thực thi & Rủi ro", quant: "Quant & Kiến trúc" },
    headers: ["Tiêu chí", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (Gốc)", "cTrader Desktop"],
    source: "Nguồn: Ma trận so sánh QuantDeck, tài liệu giá & SDK.",
    rows: [
      { cat: "quant", dim: "Mô hình giá & bản quyền", qd: "$0 miễn phí mãi mãi; Pro $49 / Premium $199 1 lần", tv: "$14.95–$59.95+/tháng ($179–$719+/năm)", mt5: "Miễn phí qua sàn", ct: "Miễn phí qua sàn" },
      { cat: "charting", dim: "Đa biểu đồ đồng thời", qd: "1–16 khung (Freestyle tới 24) miễn phí; Smart Compute Pause", tv: "Khóa phí: 1 (Free), 2 (Ess.), 4 (Plus), 8 (Prem.)", mt5: "Không giới hạn nhưng cứng nhắc, không sync crosshair", ct: "Hỗ trợ đa cửa sổ, tốn RAM/CPU khi mở dày" },
      { cat: "charting", dim: "Trải nghiệm khung & vẽ", qd: "70+ công cụ, trục X chung đáy, không cuộn lồng, sắp xếp ▲/▼", tv: "Chuẩn mực web & 100+ công cụ vẽ", mt5: "Đối tượng MQL cơ bản, thao tác cũ", ct: "UI mượt hiện đại, ít mẫu harmonic/SMC" },
      { cat: "execution", dim: "Định tuyến đa sàn đồng thời", qd: "Có — cô lập MT5, cTrader & SimpleFX trên 1 màn hình", tv: "1 phiên sàn cho mỗi kết nối biểu đồ", mt5: "1 cửa sổ phần mềm cho 1 đăng nhập sàn", ct: "1 hệ sinh thái cTrader ID mỗi terminal" },
      { cat: "execution", dim: "Stepped-SL cho lệnh chờ", qd: "Tích hợp sẵn + lưu mẫu + Spread-Guard 1.5×", tv: "Không có sẵn; phụ thuộc sàn", mt5: "Chỉ trailing tuyến tính; cần EA cho lệnh chờ", ct: "Trailing / hòa vốn cơ bản" },
      { cat: "execution", dim: "Tính khối lượng & tin tức", qd: "Tự tính lot % Rủi ro / $ Lỗ + đếm ngược tin trên thanh lệnh", tv: "Tính tay bằng thước; lịch tin tách tab", mt5: "Nhập lot tay trừ khi cài thêm tiện ích", ct: "Có vé tính R:R nhưng không có đồng hồ tin" },
      { cat: "quant", dim: "Độ trung thực Backtest", qd: "Vector True Bid/Ask trên tick nội bộ + Optuna", tv: "Mô phỏng giá giữa theo nến (Deep Backtest tốn phí)", mt5: "Backtest tick tốt nhưng cấu hình & tối ưu chậm", ct: "Backtest tick qua C# Automate" },
      { cat: "quant", dim: "Hệ sinh thái chỉ báo & bot", qd: "ES2020 .ts + Python (pandas/numpy) + AI Blueprints", tv: "Pine Script v5/v6 + 100,000+ script cộng đồng", mt5: "MQL5 + Chợ EA thương mại lớn", ct: "C# (.NET) cBots + Automate gốc" },
      { cat: "quant", dim: "Mô hình ML & Regime sẵn có", qd: "HMM, GARCH, K-Means, Isolation Forest + UI huấn luyện", tv: "Không có sẵn (chỉ xấp xỉ bằng Pine)", mt5: "Cần xuất ONNX / cầu nối Python", ct: "Tích hợp thư viện ngoài qua C#" },
      { cat: "quant", dim: "Đa nền tảng & Đồng bộ mây", qd: "Chỉ Windows 10/11 x64; lưu nội bộ (không mobile/macOS)", tv: "Web, macOS, Windows, Linux, iOS, Android", mt5: "Windows (+Wine/Mac), Web, iOS, Android", ct: "Windows, macOS, Web, iOS, Android" },
      { cat: "quant", dim: "Quyền riêng tư & Treo bot", qd: "100% nội bộ (127.0.0.1:8765); bot 24/7 cần PC/VPS", tv: "Lưu trên mây; cảnh báo webhook", mt5: "Terminal nội bộ + MQL5 Cloud VPS", ct: "Đám mây cTID + cTrader Cloud" }
    ]
  },
  f08: {
    kicker: "Phần 08 · Bản quyền & Chi phí",
    h2: "08. Cấu trúc gói & Tổng chi phí sở hữu nhiều năm (TCO)",
    tag: "Kinh tế học Chi phí",
    footer_tag: "Bản quyền & Chi phí",
    p1: 'QuantDeck áp dụng 4 cấp mua đứt bắt đầu từ <span class="run-in">Community Free ($0 trọn đời)</span> và 14 ngày Hybrid Trial. Thực thi tay, đa sàn, Stepped-SL, Optuna và AI Copilot mở khóa vĩnh viễn ở <span class="run-in">Pro ($49 trả 1 lần)</span>; Bot tự động 24/7 và News Guard 4 bước ở <span class="run-in">Premium ($199 trả 1 lần)</span>.',
    p2: "Qua nhiều năm, phí SaaS cộng dồn tạo khoảng cách rất lớn: dùng TradingView Plus ($29.95/tháng) trong 3 năm tốn $1,078 mà không có tự động hóa — gấp gần 22 lần QuantDeck Pro và 5.4 lần Premium. Ngược lại, nếu chỉ dùng 1 sàn duy nhất thì MT5/cTrader vẫn miễn phí $0."
  },
  fig3: {
    title: "Hình 3. Chi phí phần mềm tích lũy (1 đến 5 năm, USD)",
    caption: "Chọn khoảng thời gian để so sánh phí thuê bao lặp lại với bản quyền mua đứt 1 lần.",
    horizon_label: "Khoảng thời gian",
    horizons: { "1": "1 Năm (12 tháng)", "3": "3 Năm (36 tháng)", "5": "5 Năm (60 tháng)" },
    labels: ["QuantDeck Miễn phí", "QuantDeck Pro (Trọn đời)", "QuantDeck Premium (Trọn đời)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD sau {years} năm",
    source: "Lưu ý: TradingView tính theo giá tháng công bố ($14.95, $29.95, $59.95 × 12 tháng/năm). QuantDeck Pro ($49) & Premium ($199) trả 1 lần."
  },
  tbl_tier: {
    headers: ["Tính năng", "Miễn phí ($0)", "Dùng thử 14 ngày", "Pro ($49 1 lần)", "Premium ($199 1 lần)"],
    rows: [
      { cap: "1–16 (24) Đa khung, 70+ công cụ vẽ, Unified Panes", c: ["Đã gồm", "Đã gồm", "Đã gồm", "Đã gồm"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC & Kho Tick nội bộ", c: ["Đã gồm", "Đã gồm", "Đã gồm", "Đã gồm"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Sàn mở rộng (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["Khóa", "14 ngày", "Trọn đời", "Trọn đời"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Chart HUD, Đếm ngược tin & Stepped Trailing SL", c: ["Khóa", "14 ngày", "Trọn đời", "Trọn đời"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Backtester Bid/Ask, Optuna & AI Copilot Studio", c: ["Khóa", "Khóa", "Trọn đời", "Trọn đời"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "Bot Fleet 24/7 & News Guard tự động 4 bước", c: ["Khóa", "Khóa", "Khóa", "Trọn đời + 6T hỗ trợ"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "Phần 09 · Đánh giá Phản biện",
    h2: "09. Hạn chế thẳng thắn, Điểm nghẽn & Đánh đổi cấu trúc",
    tag: "Đánh giá Phản biện",
    footer_tag: "Đánh giá Phản biện",
    p1: "Một bản phân tích trung thực cần chỉ rõ những đánh đổi thực tế của kiến trúc Windows chạy nội bộ. Hãy cân nhắc 6 điểm sau trước khi đưa vốn thật vào hoặc từ bỏ công cụ cũ.",
    p2: "Phần lớn hạn chế xuất phát từ chính lựa chọn kỹ thuật giúp QuantDeck gọn nhẹ và không phí tháng: chạy Python và Chromium nội bộ trên Windows sẽ đánh đổi khả năng đồng bộ đa thiết bị, app di động và kho script cộng đồng sẵn có."
  },
  audit: [
    { title: "1. Chỉ hỗ trợ Windows & Không có app di động", sev: "Ảnh hưởng cao", desc: "Chỉ chạy Windows 10/11 (x64) với Chrome/Edge. Không có macOS, Linux, web đám mây hay app iOS/Android nên cần remote desktop khi ra ngoài." },
    { title: "2. Gánh nặng duy trì máy bật 24/7 & Token", sev: "Ảnh hưởng cao", desc: "Khác với cTrader Cloud hay webhook TradingView, bot 24/7 cần máy cá nhân hoặc VPS Windows tự thuê. MT5 phải mở đăng nhập và token cTrader cần làm mới định kỳ." },
    { title: "3. Không chạy Pine Script & Giới hạn Python", sev: "Trung bình–Cao", desc: 'Không thể chạy trực tiếp 100,000+ script Pine; chỉ báo phải viết bằng ES2020 JS không import. Chiến lược Python bị giới hạn trong <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span> và <span class="mono-inline">math</span>.' },
    { title: "4. Cảnh báo SmartScreen & Lõi biên dịch đóng", sev: "Trung bình", desc: 'File cài <span class="mono-inline">.exe</span> ~5 MB phân phối độc lập dễ bật cảnh báo Windows SmartScreen. Lõi giao dịch/backtest đóng gói dạng <span class="mono-inline">.pyd/.pyc</span> nên khó kiểm toán mã nguồn mở.' },
    { title: "5. Nguồn dữ liệu & Mạng xã hội hẹp hơn", sev: "Trung bình", desc: "9 cổng đáp ứng tốt FX, Vàng, Crypto, cổ phiếu Yahoo và SET/TFEX, nhưng phạm vi hợp đồng tương lai quốc tế và chuỗi quyền chọn hẹp hơn TradingView." },
    { title: "6. Giới hạn bản dùng thử với Backtest & Bot", sev: "Lưu ý thương mại", desc: "Đa biểu đồ miễn phí mãi mãi nhưng đặt lệnh trên chart, cTrader/SimpleFX và chỉ báo riêng sẽ khóa sau 14 ngày. Backtester, Optuna và Bot 24/7 không có trong bản dùng thử." }
  ],
  f10: {
    kicker: "Phần 10 · Tổng hợp cuối cùng",
    h2: "10. Kết luận lựa chọn: Phù hợp với nhóm Trader nào?",
    tag: "Kết luận cuối",
    footer_tag: "Tổng hợp quyết định",
    p1: "QuantDeck Workstation không cố vượt mặt đám mây TradingView hay thay thế hạ tầng FIX tổ chức. Nó chọn một ngách sắc nét: máy trạm Windows nội bộ nơi đa biểu đồ miễn phí, quản trị rủi ro gắn sẵn lệnh chờ và đa sàn không bắn nhầm lệnh.",
    p2: "Với scalper dùng Windows, trader thi quỹ Prop-Firm và nhà nghiên cứu định lượng muốn backtest Bid/Ask không phí tháng, gói Free ($0) và Pro ($49) mang lại giá trị rất cao. Ngược lại, người dùng macOS, giao dịch swing qua điện thoại hay phụ thuộc Pine Script vẫn hợp TradingView hơn."
  },
  tbl_verdict: {
    headers: ["Nhóm Trader", "Bộ công cụ khuyên dùng", "Lý do khách quan"],
    rows: [
      { arch: "Scalper Prop-Firm & Đa sàn (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Stepped-SL + Spread-Guard cài sẵn, tự tính lot % rủi ro, tách ô MT5/cTrader/SFX và đếm ngược tin giảm độ trễ tay." },
      { arch: "Nhà phân tích Price Action / SMC đa khung", stack: "QuantDeck Free ($0)", hl: true, why: "Mở 16–24 khung, 70+ công cụ vẽ, Anchored VWAP/Volume Profile và Unified Pane miễn phí dùng kèm MT5 sẵn có." },
      { arch: "Quant độ chính xác Tick & Tạo bot No-Code", stack: "QuantDeck Premium ($199)", hl: true, why: "Backtest True Bid/Ask vector, Optuna, HMM/GARCH, News Guard 4 bước và AI SDK chống nhìn trước (cần PC/VPS 24/7)." },
      { arch: "Swing Trader ưu tiên macOS / Di động", stack: "TradingView / cTrader Mobile", hl: false, why: "Đồng bộ đám mây, ứng dụng đa hệ điều hành và cảnh báo điện thoại vượt trội hơn." },
      { arch: "Người dùng MQL5 / cBot 1 sàn rảnh tay", stack: "MT5 gốc / cTrader Automate", hl: false, why: "VPS/Cloud của sàn và chợ EA/cBot lớn giúp tránh bảo trì IPC và token nội bộ." }
    ]
  },
  colophon: {
    src_title: "Nguồn & Cơ sở xác minh",
    src_body: 'Mọi thông số, kiến trúc, mức giá và giới hạn SDK trong báo cáo này dựa trực tiếp trên QuantDeck Master Blueprint, đặc tả phiên bản v2.3.46 và v2.4.50, tài liệu định giá, <span class="mono-inline">custom_indy.md</span> và <span class="mono-inline">custom_strategy.md</span>. Kênh chính thức: GitHub (<span class="mono-inline">theoris/quantdeck</span>), Discord, YouTube (<span class="mono-inline">@QuantDeck</span>) và X (<span class="mono-inline">@theoris</span>).',
    disc_title: "Tuyên bố phân tích",
    disc_body: "QuantDeck Workstation là công cụ phân tích biểu đồ, nghiên cứu và thực thi lệnh; không có kiến trúc phần mềm nào đảm bảo lợi nhuận hay bảo vệ vốn đòn bẩy khỏi trượt giá và rủi ro gap."
  }
};
