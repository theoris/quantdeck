window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.ko = {
  meta_title: "QuantDeck Workstation — 퀀트 리서치 브리프 및 경쟁사 객관 감사",
  back_home: "← QuantDeck 홈으로 돌아가기",
  kicker: "퀀트 트레이딩 시스템 리뷰 · 연구 보고서 제14호",
  masthead_meta: "ISSN 2998-410X · 2026년 12월 · 로컬 우선 아키텍처",
  h1: 'QuantDeck Workstation: <span class="headline-accent">객관적 아키텍처 및 경쟁력 감사</span>',
  standfirst: "멀티 브로커 실행, 단계별 트레일링 SL, 벡터화 True Bid/Ask 백테스트, 노코드 AI 확장성을 하나로 통합한 5 MB 미만 Windows 데스크톱 워크스테이션을 TradingView, MetaTrader 5, cTrader와 솔직하게 비교 평가합니다.",
  byline_scope_label: "검토 범위",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "평가 방법론",
  byline_method_val: "SDK 규약 점검, 기능 매트릭스 & TCO 비용 모델링",
  tel: [
    { label: "설치 파일 크기", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "동시 차트 수", val: "16–24 슬롯", note: "무료 티어 포함" },
    { label: "평생 라이선스", val: "$49 / $199", note: "Pro & Premium 일시불" },
    { label: "데이터 & 브로커 피드", val: "9개 게이트웨이", note: "127.0.0.1:8765 로컬" }
  ],
  nav_label: "목차",
  nav_btns: ["01 핵심 논지", "02 멀티 브로커", "03 차트 스택", "04 단계별 SL", "05 백테스트", "06 AI 설계도", "07 비교 매트릭스", "08 TCO 모델", "09 한계점", "10 최종 결론"],
  footer_brand: "QuantDeck Workstation · 퀀트 리서치 브리프",
  f01: {
    kicker: "섹션 01 · 아키텍처 전제",
    h2: "01. 핵심 논지와 트레이딩 터미널 파편화 문제",
    tag: "시스템 아키텍처",
    footer_tag: "아키텍처 전제",
    p1: "현대 리테일 및 프랍펌 트레이더들은 파편화된 소프트웨어 환경에 놓여 있습니다. 차트 분석은 TradingView 브라우저 탭에서 이루어지며(2~8개 차트만 보려 해도 월 $14.95~$59.95 구독료 필요), 주문은 오래된 MetaTrader 5(MT5)나 무거운 cTrader 데스크톱으로 수동 전환해야 합니다. 퀀트 백테스트와 자동 실행은 실제 스프레드와 맞지 않는 별도의 Python 노트북으로 분리되기 일쑤입니다.",
    p2: 'QuantDeck Workstation은 차트, 실행, 백테스트, 자동 봇 관리를 <span class="mono-inline">127.0.0.1:8765</span>에 바인딩된 단일 로컬 데스크톱 런타임으로 통합합니다. 클라우드 차트 플랫폼의 주된 비용 요인인 데이터 재판매 대신, 트레이더가 이미 보유한 브로커 계정이나 Yahoo Finance·로컬 MT5 IPC 같은 무료 게이트웨이에 직접 연결합니다.',
    p3: '<span class="run-in">컴파일된 로컬 성능.</span> UI는 Chromium/Edge 내부의 Lightweight Charts v4를 기반으로 하며, 수식 계산·벡터화 틱 시뮬레이션·라이선스 검증 같은 무거운 연산은 Python 3.12 FastAPI 백엔드 위의 네이티브 x64 C/C++(<span class="mono-inline">.pyd</span>)로 컴파일됩니다. 설치 파일은 4.96–5.04 MB에 불과하며 API 키는 로컬 <span class="mono-inline">config/app_config.json</span>에만 보관됩니다.',
    quote: "“차트 사용성을 반복적인 클라우드 데이터 임대료에서 분리함으로써, QuantDeck은 멀티 그리드 분석을 무료 로컬 유틸리티로 전환하고 실행 도구와 자동화에서 가치를 창출합니다.”",
    quote_cite: "설계 전제 · 아키텍처 평가"
  },
  f02: {
    kicker: "섹션 02 · 연결성 및 격리",
    h2: "02. 멀티 브로커 동시 실행 및 슬롯 격리",
    tag: "주문 라우팅",
    footer_tag: "연결성 및 격리",
    p1: "다중 계좌 및 프랍펌 트레이더는 MT5 프랍 챌린지 골드 스캘핑, cTrader 메이저 통화, 주말 SimpleFX 크립토 CFD 등 여러 플랫폼을 오갑니다. 세 개의 터미널을 따로 띄우면 인지 부담이 커지고 변동성 구간에서 계좌 간 오주문 위험이 증가합니다.",
    p2: 'QuantDeck은 <span class="run-in">슬롯 격리 라우팅</span>으로 이를 해결합니다. 멀티 차트 그리드의 각 셀이 독립적인 브로커 바인딩과 피드를 유지하므로 슬롯 1은 MT5 IPC로 XAUUSD, 슬롯 2는 cTrader Open API로 EURUSD, 슬롯 3은 SimpleFX API로 BTCUSD를 한 화면에서 오주문 없이 실행합니다.',
    p3: '<span class="run-in">9개 데이터 게이트웨이 및 실제 마진 회계.</span> Yahoo Finance, Binance 현물/선물, Settrade Open API(태국 SET/TFEX), Polygon.io, TwelveData, 로컬 틱 아카이브를 지원합니다. Execution Toolbox는 cTrader의 <span class="mono-inline">usedMargin</span> 등 실시간 브로커 지표를 기반으로 잔고·평가금·마진·가용 마진을 정확히 계산합니다.'
  },
  fig1: {
    title: "그림 1. 로컬 우선 멀티 브로커 토폴로지 및 슬롯 격리",
    caption: "차트 셀별 독립 브로커 바인딩으로 오주문을 방지하며 인증 정보를 localhost에 안전하게 보관합니다.",
    source: "출처: QuantDeck Workstation v2.3.46–v2.4.50 기술 사양 및 디렉터리 아키텍처.",
    svg_chart_hdr: "차트 워크스페이스 (LIGHTWEIGHT v4)",
    svg_s1_sub: "격리된 IPC 주문 채널",
    svg_s2_sub: "격리된 Open API 세션",
    svg_s3_sub: "격리된 REST/WS 스트림",
    svg_eng_hdr: "로컬 엔진 · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + 네이티브 C/C++ (.pyd)",
    svg_e1: "• 단계별 SL & 스프레드 가드",
    svg_e2: "• 동적 % 리스크 자동 랏",
    svg_e3: "• 4단계 자동 뉴스 가드 엔진",
    svg_e4: "• 벡터화 Bid/Ask 백테스터",
    svg_vault_h: "로컬 보관소: config/app_config.json",
    svg_vault_s: "클라우드 키 전송 제로",
    svg_b1: "실행 브로커",
    svg_b2: "거래소 & 시장 피드",
    svg_b3: "로컬 아카이브 & ML"
  },
  f03: {
    kicker: "섹션 03 · 차트 경제성",
    h2: "03. 통합 페인 UX 및 멀티 그리드 용량",
    tag: "차트 스택",
    footer_tag: "차트 경제성",
    p1: "기존 브로커 터미널은 멀티 차트에서 각기 약점을 보입니다. MT5는 자식 창이 경직되어 크로스헤어 동기화가 없고, cTrader는 다중 패널에서 CPU 부담이 큽니다. TradingView는 매끄럽지만 엄격한 유료 제한이 있습니다(무료 1개, Essential 2개, Plus 4개, Premium 8개 약 $719/년).",
    p2: 'QuantDeck은 무료 티어에서 <span class="run-in">1~16개 동시 차트</span>를 제공하며, Freestyle 레이아웃(<span class="mono-inline">1,3,2</span> 등)으로 최대 24개까지 확장할 수 있습니다. 6개 초과 활성 시 단일 차트를 확대하면 <span class="run-in">Smart Compute Pause</span>가 작동해 가려진 차트의 렌더링을 일시 중지합니다.',
    p3: '<span class="run-in">중첩 스크롤바 없는 기관급 툴링.</span> 통합 페인 스택은 하단 단일 X축으로 시간축을 합치고 <span class="mono-inline">▲ / ▼</span> 버튼으로 보조지표 순서를 바꾸거나 더블 클릭 확대할 수 있습니다. 70종 이상의 드로잉 툴(45° 추세각, XABCD, Anchored VWAP, 볼륨 프로파일, 합성 스프레드 차트 등)이 무료로 열려 있습니다.'
  },
  fig2: {
    title: "그림 2. 최대 동시 차트 수 vs. 연간 플랫폼 비용",
    caption: "TradingView 각 티어와 QuantDeck 무료 버전의 단일 화면 최대 동시 차트 수 비교.",
    source: "출처: QuantDeck 마스터 블루프린트 및 TradingView 공개 요금제 (Essential $14.95/월, Plus $29.95/월, Premium $59.95/월).",
    labels: [
      "TradingView Free ($0/년)",
      "TradingView Essential ($179/년)",
      "TradingView Plus ($359/년)",
      "TradingView Premium ($719/년)",
      "QuantDeck Free 표준 ($0/년)",
      "QuantDeck Free Freestyle ($0/년)"
    ],
    tooltip_suffix: "개 동시 차트",
    x_title: "단일 화면 동시 차트 수"
  },
  f04: {
    kicker: "섹션 04 · 리스크 & 실행 도구",
    h2: "04. 사전 설정형 단계별 트레일링 SL & 자동 뉴스 가드",
    tag: "리스크 제어",
    footer_tag: "리스크 & 실행 도구",
    p1: "MT5 표준 트레일링 스탑은 두 가지 구조적 한계가 있습니다. 틱마다 선형으로 따라붙어 정상적인 눌림목에서 조기 청산되기 쉽고, 별도 EA 없이는 예약 주문(Buy Stop / Sell Limit)에 미리 부착할 수 없습니다.",
    p2: 'QuantDeck은 후퇴하지 않는 <span class="run-in">사전 설정형 Stepped Trailing SL</span>을 제공합니다. 예약/시장가 주문에 무제한 단계를 설정하고 프리셋(예: <span class="mono-inline">XAUUSD_SafeLadder</span>)을 저장하며, 자동 <span class="run-in">스프레드 가드</span>(<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>)로 주문 거절을 방지합니다. 원클릭 <span class="run-in">% 리스크</span> / <span class="run-in">최대 달러 손실</span> 자동 랏 계산도 지원합니다.',
    p3: '<span class="run-in">사전 뉴스 카운트다운 &amp; 4단계 뉴스 가드.</span> 수동 주문 바에 CPI·NFP·FOMC 남은 시간을 표시해 충동 진입을 억제하며, Premium 자동 봇은 4단계 News Guard(정상 ➔ 신규 중단 180분 전 ➔ 전량 청산 45분 전 ➔ 자동 재개 60분 후)를 수행합니다.'
  },
  sim: {
    title: "인터랙티브 모델 1. 단계별 SL 수익 사다리 & 스프레드 가드 시뮬레이터",
    caption: "자산 프리셋을 선택하고 최대 유리 변동폭(pips)을 조절하여 SL이 후퇴 없이 잠기는 방식을 확인하세요.",
    preset_label: "저장된 자산 프리셋",
    presets: {
      xau: "XAUUSD_SafeLadder (골드 3단계)",
      fx: "FX_Swing_5Steps (메이저 통화 5단계)",
      crypto: "Crypto_Volatile_Ladder (광폭 버퍼)"
    },
    exc_label: "시뮬레이션 최대 유리 변동폭 (Pips)",
    spread_label: "실시간 브로커 스프레드 (Pips)",
    m_step: "활성 사다리 단계",
    m_locked: "잠긴 최소 수익 바닥",
    m_guard: "스프레드 가드 최소 버퍼",
    m_clear: "실행 이격 판정",
    unarmed: "초기 SL (미도달)",
    initial_sl: "초기 리스크 SL",
    armed_fmt: "{label} 활성화",
    awaiting_fmt: "+{trigger} {unit} 대기 중",
    cleared_fmt: "통과 ({dist}p 여유)",
    clamped_fmt: "제한됨 ({dist}p < {guard}p)",
    locked_badge: "잠김",
    pending_badge: "대기",
    at_fmt: "+{trigger} {unit} 도달 → SL +{lock} {unit}",
    step_word: "단계"
  },
  f05: {
    kicker: "섹션 05 · 퀀트 검증",
    h2: "05. True Bid/Ask 벡터화 백테스트 & Optuna 최적화",
    tag: "실증 엔진",
    footer_tag: "퀀트 검증",
    p1: '중간가(Mid-price) 과거 시뮬레이션은 진입/청산 스프레드 비대칭을 무시해 단타 기대값을 과대평가합니다. QuantDeck 벡터 엔진은 <span class="run-in">True Bid/Ask 스키마</span>(롱은 <span class="mono-inline">ask_*</span>, 숏은 <span class="mono-inline">bid_*</span>)로 로컬 틱을 평가하고 차트 위에 타점과 자산 곡선을 직접 그립니다.',
    p2: '파라미터 탐색은 <span class="run-in">Optuna 다중 목적 최적화</span>의 복합 <span class="mono-inline">custom_score</span>를 사용해 샤프 비율, PF, 최대 낙폭, 승률, 순수익의 균형을 맞춥니다. MT5 스타일 통계, 요일/시간대별 손익, HTML/CSV/JSON 리포트와 함께 내장 HMM, GARCH, K-Means, Isolation Forest 모듈을 제공합니다.'
  },
  tbl1: {
    title: "표 1. 퀀트 리서치 및 자동화 파이프라인 역량",
    caption: "QuantDeck 검증·최적화·머신러닝 스택의 아키텍처 요약.",
    headers: ["하위 시스템", "기반 엔진 / 방법", "미래참조 방지 & 정밀도 장치", "출력 / 산출물"],
    rows: [
      ["<strong>백테스트 엔진</strong>", '벡터화 Python + C/C++ <span class="mono-inline">.pyd</span>', "로컬 틱 아카이브의 True Bid/Ask 열", "차트 마커, 자산 곡선, HTML / CSV / JSON"],
      ["<strong>파라미터 탐색</strong>", "Optuna 다중 목적 샘플러", '복합 <span class="mono-inline">custom_score</span> &amp; 제약 (<span class="mono-inline">fast &lt; slow</span>)', "파레토 균형 Sharpe, PF, DD, 승률 세트"],
      ["<strong>ML / 국면 스위트</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "플로팅 모델 트레이너 &amp; Vision Copilot", "시장 국면 라벨, 변동성 예측, 이상 탐지"],
      ["<strong>24/7 라이브 봇 플릿</strong>", "독립 백그라운드 워커 프로세스", '4단계 뉴스 가드 + <span class="mono-inline">open_positions_count</span> 동기화', "실시간 Bot Fleet 콘솔 &amp; 감사 로그"]
    ]
  },
  f06: {
    kicker: "섹션 06 · AI SDK 엔지니어링",
    h2: "06. 노코드 AI 블루프린트 및 미래참조 방지 규약",
    tag: "확장성",
    footer_tag: "AI SDK 엔지니어링",
    p1: '비개발자가 일반 LLM에 Pine Script나 MQL5를 요청하면 문법 오류와 상위 프레임/스윙 로직의 미래참조 편향이 자주 발생합니다. QuantDeck은 엄격한 SDK 블루프린트(<span class="mono-inline">custom_indy.md</span>, <span class="mono-inline">custom_strategy.md</span>)와 9개 언어 객관식 프롬프트로 이를 해결합니다.',
    p2: '차트 지표(<span class="mono-inline">.ts</span>)는 Blob URL로 동적 로드되므로 외부 import와 TS 제네릭이 금지된 순수 ES2020 JS 문법을 강제하며, <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> 및 확정 상위봉 참조(<span class="mono-inline">htfIdx - 1</span>)를 의무화합니다.',
    p3: '<span class="run-in">Python 전략 가드레일.</span> 전략(<span class="mono-inline">.py</span>)에서는 <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span>, <span class="mono-inline">center=True</span>를 금지하고, HTF 리샘플링 시 <span class="mono-inline">.shift(1)</span>과 스윙 피벗/SMC BOS·CHoCH의 <span class="mono-inline">.shift(swing_len)</span> 확인 지연을 강제합니다.'
  },
  f07: {
    kicker: "섹션 07 · 크로스 플랫폼 벤치마크",
    h2: "07. 비교 매트릭스: QuantDeck vs. 주요 경쟁 플랫폼",
    tag: "경쟁력 감사",
    footer_tag: "크로스 플랫폼 벤치마크",
    p1: "공정한 평가를 위해 리테일 및 프랍 트레이더가 주로 쓰는 TradingView, MetaTrader 5, cTrader Desktop과 나란히 비교했습니다. 아래 필터를 눌러 영역별 차이를 확인하세요.",
    p2: "모든 축에서 완벽한 플랫폼은 없습니다. QuantDeck은 무료 멀티 그리드, 브로커 격리, 단계별 리스크 관리에서 앞서지만 클라우드 휴대성과 커뮤니티 스크립트 수는 TradingView가, 브로커 서버 호스팅은 MT5/cTrader가 우위입니다."
  },
  matrix: {
    filter_label: "평가 기준 필터",
    filters: { all: "전체 기준 (11)", charting: "차트 & UX", execution: "실행 & 리스크", quant: "퀀트 & 아키텍처" },
    headers: ["평가 차원", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (네이티브)", "cTrader Desktop"],
    source: "출처: QuantDeck 비교 매트릭스, 요금 브리프 및 SDK 참조 문서.",
    rows: [
      { cat: "quant", dim: "가격 및 라이선스 모델", qd: "$0 평생 무료; Pro $49 / Premium $199 일시불", tv: "$14.95–$59.95+/월 (연 $179–$719+ 반복)", mt5: "브로커 통해 무료", ct: "브로커 통해 무료" },
      { cat: "charting", dim: "동시 멀티 차트 그리드", qd: "무료 티어 1–16 슬롯 (Freestyle 최대 24); 스마트 일시중지", tv: "유료 제한: 1(무료), 2(Ess.), 4(Plus), 8(Prem.)", mt5: "자식 창 무제한이나 배열 경직·크로스헤어 미지원", ct: "멀티 창 지원, 다중 배치 시 RAM/CPU 소모 증가" },
      { cat: "charting", dim: "페인 & 드로잉 사용성", qd: "70+ 툴, 하단 단일 X축, 중첩 스크롤 없음, ▲/▼ 순서 변경", tv: "업계 표준 웹 캔버스 & 100+ 드로잉 툴", mt5: "기본 MQL 객체, 구식 스케일링", ct: "부드러운 UI, 하모닉/SMC 템플릿 적음" },
      { cat: "execution", dim: "멀티 브로커 동시 라우팅", qd: "지원 — 한 화면에 MT5, cTrader, SimpleFX 격리 슬롯", tv: "차트 연결당 단일 브로커 세션", mt5: "브로커 로그인당 별도 터미널 실행", ct: "터미널당 1개 cTrader ID" },
      { cat: "execution", dim: "예약 주문 단계별 SL", qd: "사전 설정 사다리 + 프리셋 저장 + 1.5× 스프레드 가드", tv: "미지원 (브로커 의존 기본 트레일링만)", mt5: "선형 트레일링만 (예약 주문은 별도 EA 필요)", ct: "기본 트레일링/본절 이동만" },
      { cat: "execution", dim: "포지션 사이징 & 뉴스 알림", qd: "원클릭 % 리스크/$ 손실 자동 랏 + 주문 바 뉴스 카운트다운", tv: "수동 도구 계산, 캘린더 탭 분리", mt5: "수동 랏 입력 (외부 유틸 필요)", ct: "손익비 티켓 제공, 헤드라인 타이머 없음" },
      { cat: "quant", dim: "백테스트 실행 충실도", qd: "로컬 틱 벡터 True Bid/Ask + Optuna 최적화", tv: "봉 단위 중간가 시뮬레이션 (딥 백테스트 유료)", mt5: "고정밀 틱 백테스트, UI 및 최적화 느림", ct: "C# Automate 틱 테스트, Python 대비 시각화 부족" },
      { cat: "quant", dim: "커스텀 지표 & 봇 생태계", qd: "ES2020 .ts + Python (pandas/numpy) + 노코드 AI 블루프린트", tv: "Pine Script v5/v6 + 10만+ 공개 스크립트", mt5: "MQL5 + 거대한 상용 EA 마켓", ct: "C# (.NET) cBots + 네이티브 Automate" },
      { cat: "quant", dim: "내장 ML & 국면 모델링", qd: "HMM, GARCH, K-Means, Isolation Forest + 트레이너 UI", tv: "네이티브 없음 (Pine 근사만)", mt5: "ONNX 내보내기 / Python 브리지 필요", ct: "C# 외부 라이브러리 통합 필요" },
      { cat: "quant", dim: "OS 이식성 & 클라우드 동기화", qd: "Windows 10/11 x64 전용; 로컬 저장 (모바일/macOS 없음)", tv: "웹, macOS, Windows, Linux, iOS, Android 완전 동기화", mt5: "Windows 네이티브 (+Wine/Mac), 웹, iOS, Android", ct: "Windows, macOS, 웹, iOS, Android 클라우드 동기화" },
      { cat: "quant", dim: "데이터 프라이버시 & 호스팅", qd: "100% 로컬 우선 (127.0.0.1:8765); 24/7은 로컬 PC/VPS 필요", tv: "클라우드 저장 및 웹훅 알림", mt5: "로컬 터미널 + 선택형 MQL5 VPS", ct: "브로커 클라우드 cTID + Cloud 봇 호스팅" }
    ]
  },
  f08: {
    kicker: "섹션 08 · 라이선스 & 비용 분석",
    h2: "08. 티어 구조 및 다년간 총소유비용 (TCO)",
    tag: "비용 경제학",
    footer_tag: "라이선스 & 비용 분석",
    p1: 'QuantDeck은 <span class="run-in">커뮤니티 무료 버전(평생 $0)</span>과 자동 14일 하이브리드 체험을 기반으로 한 4티어 영구 모델을 채택합니다. 수동 실행·멀티 브로커·단계별 SL·Optuna 백테스트·AI Copilot은 <span class="run-in">Pro($49 일시불)</span>에서, 24/7 자율 봇과 4단계 뉴스 가드는 <span class="run-in">Premium($199 일시불)</span>에서 영구 해제됩니다.',
    p2: "장기적으로 누적되는 SaaS 구독료는 큰 차이를 만듭니다. TradingView Plus($29.95/월)를 3년간 이용하면 자동매매 없이 $1,078을 지출하게 되어 QuantDeck Pro의 약 22배, Premium의 5.4배에 달합니다. 반대로 단일 브로커 기본 차트만 쓴다면 MT5나 cTrader도 $0입니다."
  },
  fig3: {
    title: "그림 3. 누적 소프트웨어 지출 전망 (1~5년, USD)",
    caption: "평가 기간을 선택해 반복 구독료와 일시불 평생 라이선스 비용을 비교하세요.",
    horizon_label: "평가 기간",
    horizons: { "1": "1년 (12개월)", "3": "3년 (36개월)", "5": "5년 (60개월)" },
    labels: ["QuantDeck 무료", "QuantDeck Pro (평생)", "QuantDeck Premium (평생)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " {years}년간 총 ${val} USD",
    source: "참고: TradingView는 공개 월 요금(Essential $14.95, Plus $29.95, Premium $59.95 × 12개월/년) 기준. QuantDeck Pro($49) 및 Premium($199)은 일시불."
  },
  tbl_tier: {
    headers: ["기능", "무료 ($0)", "14일 체험", "Pro ($49 일시불)", "Premium ($199 일시불)"],
    rows: [
      { cap: "1–16 (24) 멀티 그리드, 70+ 드로잉 툴, 통합 페인", c: ["포함", "포함", "포함", "포함"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC & 로컬 틱 아카이브", c: ["포함", "포함", "포함", "포함"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "확장 브로커 (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["잠김", "14일", "평생", "평생"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "차트 HUD, 뉴스 카운트다운 & 단계별 트레일링 SL", c: ["잠김", "14일", "평생", "평생"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "True Bid/Ask 백테스터, Optuna & AI Copilot", c: ["잠김", "잠김", "평생", "평생"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "24/7 자율 봇 플릿 & 4단계 자동 뉴스 가드", c: ["잠김", "잠김", "잠김", "평생 + 6개월 지원"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "섹션 09 · 객관적 비평가 감사",
    h2: "09. 솔직한 한계점, 마찰 요인 및 구조적 트레이드오프",
    tag: "비판적 평가",
    footer_tag: "객관적 비평가 감사",
    p1: "균형 잡힌 평가는 QuantDeck의 로컬 우선 Windows 아키텍처가 요구하는 현실적 타협점을 살펴보아야 합니다. 클라우드 플랫폼에서 이전하기 전 아래 6가지 마찰 요인을 신중히 검토하세요.",
    p2: "대부분의 한계는 가벼운 용량과 무료 정책을 만들어낸 동일한 설계 선택에서 비롯됩니다. 클라우드 서버 없이 Windows 로컬에서 Python과 Chromium을 구동하는 대신 교차 기기 연속성과 모바일 앱, 대형 커뮤니티 스크립트 라이브러리를 양보했습니다."
  },
  audit: [
    { title: "1. Windows 전용 및 모바일 연속성 부재", sev: "높은 영향", desc: "Windows 10/11 (x64) 및 Chrome/Edge 환경만 지원합니다. macOS, Linux, 웹 클라우드, iOS/Android 앱이 없어 원격 데스크톱 없이는 외출 중 대응이 어렵습니다." },
    { title: "2. 로컬 가동 유지 및 토큰 관리 부담", sev: "높은 영향", desc: "서버 호스팅 cTrader Automate나 TradingView 웹훅과 달리 24/7 봇은 본인 PC나 임대 VPS에서 돌아갑니다. MT5 로그인 유지 및 cTrader API 토큰 주기적 재인증이 필요합니다." },
    { title: "3. Pine Script 비호환 및 Python 샌드박스 제한", sev: "중간–높음", desc: 'TradingView의 10만+ Pine 스크립트는 직접 실행되지 않으며 ES2020 JS로 변환해야 합니다. Python 전략은 <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span>, <span class="mono-inline">math</span>만 허용됩니다.' },
    { title: "4. SmartScreen 경고 및 비공개 컴파일 코어", sev: "중간", desc: '독립 배포되는 ~5 MB <span class="mono-inline">.exe</span>는 SmartScreen 경고를 유발해 SHA-256 검증이 필요하며, 핵심 모듈은 <span class="mono-inline">.pyd/.pyc</span>로 컴파일되어 오픈소스 감사가 제한됩니다.' },
    { title: "5. 상대적으로 좁은 피드 & 소셜 생태계", sev: "중간", desc: "9개 게이트웨이가 주요 FX, 골드, 크립토, 글로벌 Yahoo 주식, 태국 SET/TFEX를 다루지만 해외 선물·옵션 체인·소셜 피드 폭은 TradingView보다 좁습니다." },
    { title: "6. 체험판 내 자동화·실행 기능 제한", sev: "상업적 참고", desc: "멀티 차트는 평생 무료이나 라이브 실행, 확장 브로커, 커스텀 지표는 14일 후 잠깁니다. 백테스터, Optuna, 24/7 봇 플릿은 14일 체험판에서 제외됩니다." }
  ],
  f10: {
    kicker: "섹션 10 · 최종 종합",
    h2: "10. 최종 결론: 트레이더 유형별 최적 플랫폼 선택",
    tag: "최종 결론",
    footer_tag: "결정 종합",
    p1: "QuantDeck Workstation은 TradingView의 클라우드를 이기거나 기관용 FIX 인프라를 대체하려 하지 않습니다. 대신 멀티 차트 무료, 예약 주문 단계별 SL, 오주문 없는 멀티 브로커 격리라는 실용적이고 선명한 틈새를 공략합니다.",
    p2: "Windows 기반 스캘퍼, 엄격한 일일 낙폭을 관리하는 프랍 챌린저, 구독료 없이 True Bid/Ask 틱 테스트를 원하는 퀀트에게는 Free($0)와 Pro($49)가 매력적인 기술적 레버리지를 제공합니다. 반면 macOS·모바일 스윙 트레이더와 Pine Script 소비자는 TradingView나 기존 브로커 생태계가 더 적합합니다."
  },
  tbl_verdict: {
    headers: ["트레이더 유형", "권장 기본 스택", "객관적 근거"],
    rows: [
      { arch: "프랍펌 & 멀티 브로커 스캘퍼 (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "단계별 SL + 스프레드 가드, % 리스크 자동 랏, 격리된 슬롯, 뉴스 카운트다운으로 수동 실행 지연을 제거합니다." },
      { arch: "멀티 차트 프라이스 액션 / SMC 분석가", stack: "QuantDeck Free ($0)", hl: true, why: "기존 MT5와 병행해 16–24 그리드, 70+ 드로잉 툴, Anchored VWAP/볼륨 프로파일을 무료로 사용합니다." },
      { arch: "틱 정밀 퀀트 & 노코드 봇 빌더", stack: "QuantDeck Premium ($199)", hl: true, why: "True Bid/Ask 백테스터, Optuna, HMM/GARCH, 4단계 뉴스 가드, 미래참조 방지 AI SDK 제공 (24/7 PC/VPS 필요)." },
      { arch: "macOS / 모바일 중심 스윙 트레이더", stack: "TradingView / cTrader Mobile", hl: false, why: "클라우드 동기화, 크로스 OS 앱, 모바일 푸시 알림이 Windows 데스크톱 밀도보다 유리합니다." },
      { arch: "단일 브로커 MQL5 / cBot 위임 사용자", stack: "네이티브 MT5 / cTrader Automate", hl: false, why: "브로커 공식 VPS/클라우드 호스팅과 성숙한 마켓플레이스로 로컬 유지보수 부담을 줄입니다." }
    ]
  },
  colophon: {
    src_title: "출처 및 검증 근거",
    src_body: '본 리서치 브리프의 모든 사양, 아키텍처, 가격 및 SDK 제약은 QuantDeck Master Blueprint, 릴리스 사양(v2.3.46 / v2.4.50 Windows x64 Standalone), 가격·마케팅 브리프, 커스텀 지표 가이드(<span class="mono-inline">custom_indy.md</span>) 및 전략 가이드(<span class="mono-inline">custom_strategy.md</span>)에 직접 근거합니다. 공식 채널은 GitHub Releases(<span class="mono-inline">theoris/quantdeck</span>), Discord, YouTube(<span class="mono-inline">@QuantDeck</span>), X(<span class="mono-inline">@theoris</span>)입니다.',
    disc_title: "분석 고지",
    disc_body: "QuantDeck Workstation은 차트 분석, 연구 및 거래 실행 유틸리티이며 어떠한 소프트웨어 구조도 거래 수익을 보장하거나 슬리피지 및 갭 리스크로부터 레버리지 자금을 보호하지 않습니다."
  }
};
