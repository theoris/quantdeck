window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.ja = {
  meta_title: "QuantDeck Workstation — クオンツ調査ブリーフ & 競合客観監査",
  back_home: "← QuantDeck ホームへ戻る",
  kicker: "クオンツ取引システム評価 · モノグラフ 第14号",
  masthead_meta: "ISSN 2998-410X · 2026年12月 · ローカルファースト設計",
  h1: 'QuantDeck Workstation：<span class="headline-accent">客観的アーキテクチャ・競合比較監査</span>',
  standfirst: "マルチブローカー執行、段階的トレーリングSL、ベクトル化 True Bid/Ask バックテスト、ノーコード AI 拡張を統合した 5 MB 未満の Windows デスクトップ環境を、TradingView・MetaTrader 5・cTrader と率直に比較評価します。",
  byline_scope_label: "評価対象",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "評価手法",
  byline_method_val: "SDK 仕様検証・機能比較マトリクス・TCO コスト分析",
  tel: [
    { label: "インストーラー容量", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "同時表示チャート", val: "16–24 枠", note: "無料版に標準搭載" },
    { label: "買い切りライセンス", val: "$49 / $199", note: "Pro・Premium 一回払い" },
    { label: "データ・接続ゲートウェイ", val: "9 系統", note: "127.0.0.1:8765 ローカル" }
  ],
  nav_label: "章一覧",
  nav_btns: ["01 要旨", "02 マルチ接続", "03 チャート", "04 段階的SL", "05 検証", "06 AI設計図", "07 比較表", "08 TCO", "09 制約事項", "10 結論"],
  footer_brand: "QuantDeck Workstation · クオンツ調査ブリーフ",
  f01: {
    kicker: "セクション 01 · 設計思想",
    h2: "01. 要旨と取引端末の分断課題",
    tag: "システム構造",
    footer_tag: "設計思想",
    p1: "現代のリテールおよびプロップファームトレーダーは分断されたツール群で作業しています。チャート分析は TradingView のブラウザタブ（2〜8画面表示だけで月額 $14.95〜$59.95 の継続課金が必要）で行い、発注は古い MetaTrader 5（MT5）や負荷の大きい cTrader へ手動で切り替え、バックテストや自動売買は実スプレッドと乖離しやすい別環境の Python ノートブックに追いやられています。",
    p2: 'QuantDeck Workstation は <span class="mono-inline">127.0.0.1:8765</span> 上で動作する単一のローカルデスクトップ環境にチャート・発注・検証・自動ボットを統合します。クラウド型プラットフォームの主コストであるデータ再販を行わず、既存のブローカー認証情報や Yahoo Finance・MT5 IPC 等の無料ゲートウェイへ直接接続します。',
    p3: '<span class="run-in">コンパイル済みローカル性能。</span>UI は Chromium/Edge 内の Lightweight Charts v4 を採用しつつ、数式計算・ベクトル化ティック検証・ライセンス照合などの重い処理は Python 3.12 FastAPI バックエンド上のネイティブ x64 C/C++（<span class="mono-inline">.pyd</span>）にコンパイルされています。インストーラーはわずか 4.96–5.04 MB で、API キーはローカルの <span class="mono-inline">config/app_config.json</span> のみに保持されます。',
    quote: "「チャート体験を継続的なクラウドデータ課金から切り離すことで、マルチチャート分析を無料のローカル基盤に変え、執行ツールと自動化で収益化する設計です。」",
    quote_cite: "設計前提 · アーキテクチャ評価"
  },
  f02: {
    kicker: "セクション 02 · 接続と分離",
    h2: "02. マルチブローカー同時執行とスロット分離",
    tag: "発注ルーティング",
    footer_tag: "接続と分離",
    p1: "複数口座やプロップファームを運用するトレーダーは、MT5 でゴールド、cTrader で主要通貨、週末は SimpleFX で暗号資産 CFD のように異なる業者を行き来します。3 つの端末を別々に起動すると認知負荷が高まり、急変動時の誤発注リスクが増大します。",
    p2: 'QuantDeck は <span class="run-in">スロット分離ルーティング</span> で解決します。マルチチャートの各セルが独立したブローカー接続とデータフィードを保持し、スロット1は MT5 IPC で XAUUSD、スロット2は cTrader Open API で EURUSD、スロット3は SimpleFX API で BTCUSD を同一画面から誤発注ゼロで執行できます。',
    p3: '<span class="run-in">9 つのデータゲートウェイと正確な証拠金計算。</span>さらに Yahoo Finance、Binance 現物/先物、Settrade Open API（タイ SET/TFEX）、Polygon.io、TwelveData、ローカルティックに対応。Execution Toolbox は cTrader の <span class="mono-inline">usedMargin</span> 等の実ブローカー値を用いて残高・有効証拠金・余剰証拠金を算出します。'
  },
  fig1: {
    title: "図 1. ローカルファースト・マルチブローカー構成とスロット分離",
    caption: "チャート枠ごとに独立したブローカー接続を持ち、誤発注を防ぎながら認証情報をローカルに閉じ込めます。",
    source: "出典：QuantDeck Workstation v2.3.46–v2.4.50 技術仕様およびディレクトリ構成。",
    svg_chart_hdr: "チャート領域 (LIGHTWEIGHT v4)",
    svg_s1_sub: "独立 IPC 発注チャネル",
    svg_s2_sub: "独立 Open API セッション",
    svg_s3_sub: "独立 REST/WS ストリーム",
    svg_eng_hdr: "ローカルエンジン · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + ネイティブ C/C++ (.pyd)",
    svg_e1: "• 段階的SL & スプレッド保護",
    svg_e2: "• 動的 % リスク自動ロット",
    svg_e3: "• 4段階自動ニュースガード",
    svg_e4: "• ベクトル化 Bid/Ask 検証",
    svg_vault_h: "ローカル保管庫: config/app_config.json",
    svg_vault_s: "クラウドへのキー送信ゼロ",
    svg_b1: "執行ブローカー",
    svg_b2: "取引所・市場フィード",
    svg_b3: "ローカル履歴 & ML"
  },
  f03: {
    kicker: "セクション 03 · チャート経済性",
    h2: "03. 統合ペイン操作性とマルチグリッド容量",
    tag: "チャート基盤",
    footer_tag: "チャート経済性",
    p1: "既存端末はマルチチャート運用にそれぞれ弱点があります。MT5 は子ウィンドウが硬直的でクロスヘア同期がなく、cTrader は高画質ゆえ複数表示で CPU 負荷が上がります。TradingView は滑らかですが、同時表示数に厳しい課金壁があります（無料1枚、Essential 2枚、Plus 4枚、Premium 8枚 約$719/年）。",
    p2: 'QuantDeck は無料版で <span class="run-in">1〜16 チャート同時表示</span> を提供し、Freestyle レイアウト（<span class="mono-inline">1,3,2</span> や <span class="mono-inline">1:1,2:3,3:2</span>）により最大 24 枚まで拡張できます。7枚以上表示した際に単一チャートを拡大すると <span class="run-in">Smart Compute Pause</span> が裏側の描画を一時停止し、負荷を抑えます。',
    p3: '<span class="run-in">ネストされたスクロールバーなしの機関級ツール。</span>統合ペインスタックにより時間軸を最下段 X 軸1本に集約し、<span class="mono-inline">▲ / ▼</span> でインジケーター枠の並べ替えやダブルクリック拡大が可能。70以上の描画ツール（45°トレンド角、XABCD、Anchored VWAP、出来高プロファイル、合成スプレッドチャート <span class="mono-inline">XAUUSD/XAGUSD</span> 等）が無料で使えます。'
  },
  fig2: {
    title: "図 2. 最大同時表示チャート数と年間料金の比較",
    caption: "TradingView 各プランと QuantDeck 無料版の1タブあたり同時チャート上限の比較。",
    source: "出典：QuantDeck マスター設計書および TradingView 公開料金（Essential $14.95/月, Plus $29.95/月, Premium $59.95/月）。",
    labels: [
      "TradingView Free ($0/年)",
      "TradingView Essential ($179/年)",
      "TradingView Plus ($359/年)",
      "TradingView Premium ($719/年)",
      "QuantDeck Free 標準 ($0/年)",
      "QuantDeck Free Freestyle ($0/年)"
    ],
    tooltip_suffix: " チャート同時表示",
    x_title: "1画面あたりの最大同時チャート数"
  },
  f04: {
    kicker: "セクション 04 · リスク＆執行ツール",
    h2: "04. 事前設定型の段階的トレーリングSLと自動ニュースガード",
    tag: "リスク制御",
    footer_tag: "リスク＆執行ツール",
    p1: "MT5 標準のトレーリングストップには 2 つの構造的欠点があります。ティックごとに直線的に追従するため通常ノイズで刈られやすく、さらに EA なしでは予約注文（Buy Stop / Sell Limit）へ約定前から付与できません。",
    p2: 'QuantDeck は逆戻りしない <span class="run-in">事前設定型 Stepped Trailing SL</span> を搭載。予約・成行注文どちらにも無制限のステップ閾値を設定し、銘柄別テンプレート（例：<span class="mono-inline">XAUUSD_SafeLadder</span>）を保存可能。自動 <span class="run-in">スプレッド保護</span>（<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>）でブローカー拒否も防ぎます。ワンクリック <span class="run-in">% リスク</span> / <span class="run-in">最大損失額</span> 自動ロットや分割利確とも連携します。',
    p3: '<span class="run-in">指標カウントダウン &amp; 4段階ニュースガード。</span>手動注文パネルに CPI・NFP・FOMC までの残り分数をリアルタイム表示。Premium 自動ボットでは 4段階 News Guard（通常 ➔ 新規停止180分前 ➔ 全決済45分前 ➔ 自動再開60分後）が作動します。'
  },
  sim: {
    title: "対話モデル 1. 段階的 SL 利益ラダー & スプレッド保護シミュレーター",
    caption: "銘柄プリセットを選び、最大含み益（pips）を動かして SL が後退せずに切り上がる挙動を確認できます。",
    preset_label: "保存済み銘柄プリセット",
    presets: {
      xau: "XAUUSD_SafeLadder（ゴールド3段階）",
      fx: "FX_Swing_5Steps（主要通貨5段階）",
      crypto: "Crypto_Volatile_Ladder（広めバッファ）"
    },
    exc_label: "想定最大含み益 (Pips)",
    spread_label: "現在スプレッド (Pips)",
    m_step: "有効なラダー段階",
    m_locked: "確保済み利益フロア",
    m_guard: "スプレッド保護最小幅",
    m_clear: "発注距離判定",
    unarmed: "初期 SL（未到達）",
    initial_sl: "初期リスク SL",
    armed_fmt: "{label} 有効",
    awaiting_fmt: "+{trigger} {unit} 到達待ち",
    cleared_fmt: "クリア（余白 {dist}p）",
    clamped_fmt: "制限中（{dist}p < {guard}p）",
    locked_badge: "ロック済",
    pending_badge: "待機中",
    at_fmt: "+{trigger} {unit} 到達 → SL +{lock} {unit}",
    step_word: "段階"
  },
  f05: {
    kicker: "セクション 05 · クオンツ検証",
    h2: "05. 実 Bid/Ask ベクトル化バックテストと Optuna 最適化",
    tag: "実証エンジン",
    footer_tag: "クオンツ検証",
    p1: '仲値（Mid-price）による過去検証はスプレッドの非対称性を無視するため、短期戦略の期待値を過大評価しがちです。QuantDeck のベクトル化エンジンは <span class="run-in">実 Bid/Ask 構造</span>（買いは <span class="mono-inline">ask_*</span>、売りは <span class="mono-inline">bid_*</span>）でローカルティックを評価し、チャート上に売買マーカーと資産曲線を描画します。',
    p2: 'パラメータ探索は <span class="run-in">Optuna 多目的最適化</span> による複合スコア <span class="mono-inline">custom_score</span> でシャープレシオ・PF・最大ドローダウン・勝率・純利益のバランスをとり過学習を抑制します。MT5 準拠の詳細統計、曜日/時間帯別損益、HTML/CSV/JSON 出力に加え、HMM・GARCH・K-Means・Isolation Forest 等の ML モジュールも内蔵しています。'
  },
  tbl1: {
    title: "表 1. クオンツ研究・自動化パイプライン機能一覧",
    caption: "QuantDeck の検証・最適化・機械学習基盤の技術要約。",
    headers: ["サブシステム", "基盤エンジン・手法", "未来参照防止・精度保証", "出力・成果物"],
    rows: [
      ["<strong>バックテストエンジン</strong>", 'ベクトル化 Python + C/C++ <span class="mono-inline">.pyd</span>', "ローカルティックの実 Bid/Ask 列", "チャートマーカー、資産曲線、HTML / CSV / JSON"],
      ["<strong>パラメータ探索</strong>", "Optuna 多目的サンプラー", '複合 <span class="mono-inline">custom_score</span> &amp; 制約 (<span class="mono-inline">fast &lt; slow</span>)', "パレート最適の Sharpe / PF / DD / 勝率セット"],
      ["<strong>ML・レジーム基盤</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "フローティング学習器 &amp; Vision Copilot", "レジーム判定、ボラ予測、異常検知フラグ"],
      ["<strong>24/7 ボット群</strong>", "独立バックグラウンドプロセス", '4段階ニュースガード + <span class="mono-inline">open_positions_count</span> 同期', "リアルタイム Bot Fleet 画面 &amp; 監査ログ"]
    ]
  },
  f06: {
    kicker: "セクション 06 · AI SDK 設計",
    h2: "06. ノーコード AI 設計図と未来参照防止コントラクト",
    tag: "拡張性",
    footer_tag: "AI SDK 設計",
    p1: '非エンジニアが汎用 LLM に Pine Script や MQL5 を書かせると、構文エラーと上位足・スイング判定での未来参照（Lookahead Bias）が多発します。QuantDeck は厳格な SDK 設計図（<span class="mono-inline">custom_indy.md</span> / <span class="mono-inline">custom_strategy.md</span>）と 9言語の選択式プロンプトでこれを標準化しています。',
    p2: 'インジケーター（<span class="mono-inline">.ts</span>）はブラウザ内で Blob URL として動的ロードされるため、外部 import や TS ジェネリクスを排した純 ES2020 構文を強制し、<span class="mono-inline">MathUtils.sanitizeSeriesData()</span> による異常値排除と <span class="mono-inline">htfIdx - 1</span>（確定済み上位足）参照を義務化しています。',
    p3: '<span class="run-in">Python 戦略ガードレール。</span>戦略（<span class="mono-inline">.py</span>）では <span class="mono-inline">.shift(-1)</span>、<span class="mono-inline">.bfill()</span>、<span class="mono-inline">center=True</span> を禁止し、上位足リサンプリング時の <span class="mono-inline">.shift(1)</span> およびスイングピボット／SMC BOS・CHoCH での <span class="mono-inline">.shift(swing_len)</span> 確定遅延を必須としています。'
  },
  f07: {
    kicker: "セクション 07 · クロスプラットフォーム比較",
    h2: "07. 比較マトリクス：QuantDeck vs. 主要競合端末",
    tag: "競合監査",
    footer_tag: "クロスプラットフォーム比較",
    p1: "公正な評価のため、リテールおよびプロップトレーダーが主に利用する TradingView、MetaTrader 5、cTrader Desktop と横並びで比較しました。下のフィルタで料金・チャート・執行・クオンツの観点を絞り込めます。",
    p2: "すべての軸で完璧なプラットフォームはありません。QuantDeck は無料マルチチャート、ブローカー分離、段階的リスク管理で明確な優位性を持ちますが、クラウド携帯性やコミュニティスクリプト数では TradingView、ブローカー標準ホストでは MT5/cTrader が優勢です。"
  },
  matrix: {
    filter_label: "評価基準フィルタ",
    filters: { all: "全項目 (11)", charting: "チャート & UX", execution: "執行 & リスク", quant: "クオンツ & 構造" },
    headers: ["評価項目", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (ネイティブ)", "cTrader Desktop"],
    source: "出典：QuantDeck バトルカード比較表・料金ブリーフ・SDK リファレンス。",
    rows: [
      { cat: "quant", dim: "料金・ライセンス形態", qd: "$0 永久無料；Pro $49 / Premium $199 買い切り", tv: "$14.95–$59.95+/月（年 $179–$719+ 継続）", mt5: "ブローカー経由で無料", ct: "ブローカー経由で無料" },
      { cat: "charting", dim: "同時マルチチャート表示", qd: "無料版で 1–16 枠（Freestyle 最大 24）；省負荷ポーズ機能", tv: "課金制限: 1 (無料), 2 (Ess.), 4 (Plus), 8 (Prem.)", mt5: "子窓無制限だが配置が硬くクロスヘア非同期", ct: "複数窓対応だが高密度表示で負荷増" },
      { cat: "charting", dim: "ペイン・描画操作性", qd: "70+ツール、下部統一X軸、二重スクロールなし、▲/▼並替", tv: "業界基準のWebキャンバス & 100+描画ツール", mt5: "基本MQLオブジェクトのみ、拡大縮小が古い", ct: "滑らかなUIだがハーモニック/SMC少なめ" },
      { cat: "execution", dim: "マルチブローカー同時発注", qd: "対応 — MT5・cTrader・SimpleFX を1画面で分離", tv: "チャート接続ごとに単一ブローカーのみ", mt5: "ブローカー口座ごとに別端末起動", ct: "1端末につき1つの cTrader ID" },
      { cat: "execution", dim: "予約注文の段階的 SL", qd: "標準搭載 + プリセット保存 + 1.5× スプレッド保護", tv: "非対応（ブローカー依存の基本トレーリングのみ）", mt5: "直線追従のみ（予約注文は要EA）", ct: "基本トレーリング/建値移動のみ" },
      { cat: "execution", dim: "ロット計算・指標通知", qd: "1クリック %リスク/$損失 自動ロット + 注文バー指標タイマー", tv: "ツール手動計算・経済カレンダーは別タブ", mt5: "手動入力（外部ツール併用が必要）", ct: "リスク計算付きだがニュースタイマーなし" },
      { cat: "quant", dim: "バックテスト精度", qd: "ローカルティックの実 Bid/Ask 検証 + Optuna 最適化", tv: "バー単位の中値シミュレーション（深層検証は有料）", mt5: "高精度だが UI 設定と最適化が低速", ct: "C# Automate 検証（Python より視覚性劣る）" },
      { cat: "quant", dim: "カスタム指標・ボット生態系", qd: "ES2020 .ts + Python (pandas/numpy) + AI 設計図", tv: "Pine Script v5/v6 + 10万超の公開スクリプト", mt5: "MQL5 + 巨大な商用 EA マーケット", ct: "C# (.NET) cBots + 標準 Automate" },
      { cat: "quant", dim: "内蔵 ML・レジーム分析", qd: "HMM, GARCH, K-Means, Isolation Forest + 学習器 UI", tv: "ネイティブ非対応（Pine 近似のみ）", mt5: "ONNX 出力 / Python ブリッジ必要", ct: "C# 経由で外部ライブラリ連携" },
      { cat: "quant", dim: "OS 互換・クラウド同期", qd: "Windows 10/11 x64 のみ・ローカル保存（モバイル/Mac非対応）", tv: "Web, macOS, Windows, Linux, iOS, Android 完全同期", mt5: "Windows 標準 (+Wine/Mac), Web, iOS, Android", ct: "Windows, macOS, Web, iOS, Android クラウド同期" },
      { cat: "quant", dim: "プライバシー・ボット運用", qd: "100% ローカル優先 (127.0.0.1:8765)；要ローカルPC/VPS", tv: "クラウド保存・Webhook アラート", mt5: "ローカル端末 + 任意の MQL5 Cloud VPS", ct: "ブローカークラウド cTID + Cloud ボット実行" }
    ]
  },
  f08: {
    kicker: "セクション 08 · ライセンスとコスト分析",
    h2: "08. 料金ティア構成と複数年総所有コスト (TCO)",
    tag: "コスト分析",
    footer_tag: "ライセンスとコスト分析",
    p1: 'QuantDeck は <span class="run-in">Community 無料版（永久 $0）</span> と初回14日間のハイブリッド体験を軸とした4段階モデルを採用。手動執行・マルチブローカー・段階的SL・Optuna検証・AI Copilot は <span class="run-in">Pro（$49 買い切り）</span>、24/7 自動ボットと4段階 News Guard は <span class="run-in">Premium（$199 買い切り）</span> で永久解放されます。Hardware Machine ID に紐付き、カード/PayPal・USDT・PromptPay に対応。',
    p2: "複数年運用では継続課金 SaaS との差が鮮明になります。TradingView Plus（$29.95/月）を 3 年間契約すると自動売買なしで総額 $1,078 に達し、QuantDeck Pro の約 22 倍・Premium の 5.4 倍になります。一方、単一ブローカーで最小限のチャートしか使わない場合は MT5 や cTrader が $0 です。"
  },
  fig3: {
    title: "図 3. 累積ソフトウェア支出比較（1〜5年、USD）",
    caption: "評価期間を切り替えて、継続サブスクと一回払い買い切りライセンスの累積差を比較できます。",
    horizon_label: "評価期間",
    horizons: { "1": "1 年（12 ヶ月）", "3": "3 年（36 ヶ月）", "5": "5 年（60 ヶ月）" },
    labels: ["QuantDeck Free", "QuantDeck Pro（買い切り）", "QuantDeck Premium（買い切り）", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " {years}年間 計 ${val} USD",
    source: "注：TradingView は公開月額（Essential $14.95、Plus $29.95、Premium $59.95 × 12ヶ月/年）で試算。QuantDeck Pro ($49)・Premium ($199) は一回払い。"
  },
  tbl_tier: {
    headers: ["機能", "Free ($0)", "14日体験", "Pro ($49 一回払い)", "Premium ($199 一回払い)"],
    rows: [
      { cap: "1–16 (24) マルチグリッド、70+描画ツール、統合ペイン", c: ["含む", "含む", "含む", "含む"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC & ローカルティック履歴", c: ["含む", "含む", "含む", "含む"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "拡張ブローカー (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["制限", "14日間", "永久", "永久"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "チャート HUD、指標タイマー & 段階的トレーリングSL", c: ["制限", "14日間", "永久", "永久"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "実 Bid/Ask バックテスト、Optuna & AI Copilot", c: ["制限", "制限", "永久", "永久"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "24/7 自律ボット群 & 4段階自動ニュースガード", c: ["制限", "制限", "制限", "永久 + 6ヶ月サポート"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "セクション 09 · 客観的批評監査",
    h2: "09. 率直な制約事項・摩擦点・構造的トレードオフ",
    tag: "批判的評価",
    footer_tag: "客観的批評監査",
    p1: "誠実な評価には、ローカルファーストの Windows 設計がもたらす現実的な妥協点も明示すべきです。クラウド型プラットフォームから移行する際は、以下の 6 つの検証済み制約を踏まえて検討してください。",
    p2: "制約の大半は軽量さと無料運用を実現するための設計選択と表裏一体であり、クラウド不要で Windows 上に Python と Chromium を動かす代わりに、クロスデバイス連携やモバイル執行、既存コミュニティスクリプト資産を手放しています。"
  },
  audit: [
    { title: "1. Windows 専用 & モバイル非対応", sev: "影響大", desc: "Windows 10/11 (x64) および Chrome/Edge 環境専用です。macOS・Linux・Web クラウド・iOS/Android アプリがないため、外出先の監視や決済にはリモートデスクトップが必須です。" },
    { title: "2. ローカル稼働維持とトークン更新の負担", sev: "影響大", desc: "クラウド型の cTrader Automate 等と異なり、24/7 ボットは自前 PC または VPS で常時稼働が必要です。MT5 のログイン維持（Algo Trading 有効）や cTrader API トークンの定期再認証が求められます。" },
    { title: "3. Pine Script 非互換 & Python サンドボックス制約", sev: "中〜高", desc: 'TradingView の 10万本超の Pine Script は動作せず、import 禁止の ES2020 JS へ移植が必要です。Python 戦略も <span class="mono-inline">pandas</span>・<span class="mono-inline">numpy</span>・<span class="mono-inline">math</span> に限定されます（<span class="mono-inline">TA-Lib</span> 等は非対応）。' },
    { title: "4. SmartScreen 警告とクローズドコア", sev: "中程度", desc: '独立配布の約 5 MB <span class="mono-inline">.exe</span> は SmartScreen 警告が表示されるため SHA-256 検証が必要です。また実行・検証・認証コアは <span class="mono-inline">.pyd/.pyc</span> バイナリ化されており完全なオープンソース監査はできません。' },
    { title: "5. フィード範囲とソーシャル機能の狭さ", sev: "中程度", desc: "主要 FX・ゴールド・暗号資産・Yahoo 株式・タイ SET/TFEX は網羅しますが、海外先物やオプションチェーン、SNS 投稿機能は TradingView より大幅に狭まります。" },
    { title: "6. 体験版における自動化・検証機能の制限", sev: "商用注記", desc: "マルチチャート自体は永久無料ですが、ライブ発注・拡張ブローカー・独自指標は14日後にロックされます。またバックテスト、Optuna、24/7 ボットは14日体験に含まれません。" }
  ],
  f10: {
    kicker: "セクション 10 · 最終統合",
    h2: "10. 導入判断：トレーダー類型別の最適スタック",
    tag: "最終結論",
    footer_tag: "導入判断",
    p1: "QuantDeck Workstation はクラウド面で TradingView に勝つことや機関投資家向け FIX 基盤の代替を目指してはいません。マルチチャート無料・予約注文への段階的SL付与・ブローカー間誤発注ゼロを実現する、実用的な Windows ローカル端末という明確な立ち位置を築いています。",
    p2: "Windows で活動する短期スキャルパー、厳格なドローダウン管理が必要なプロップ挑戦者、月額無料で実 Bid/Ask ティック検証を行いたいクオンツには Free ($0) と Pro ($49) が高い費用対効果を発揮します。一方、macOS やモバイル中心のユーザー、Pine Script 依存層には TradingView 等が適しています。"
  },
  tbl_verdict: {
    headers: ["トレーダー類型", "推奨メイン環境", "客観的根拠"],
    rows: [
      { arch: "プロップ & マルチブローカー短期派 (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "段階的SL・スプレッド保護、%リスク自動ロット、口座分離、指標タイマーで手動執行の遅延を排除。" },
      { arch: "マルチチャート裁量 / SMC 分析派", stack: "QuantDeck Free ($0)", hl: true, why: "16–24 画面、70+描画ツール、Anchored VWAP・出来高プロファイル、統合ペインを月額無料で利用可能。" },
      { arch: "ティック精度クオンツ & ノーコード開発者", stack: "QuantDeck Premium ($199)", hl: true, why: "実 Bid/Ask 検証、Optuna、HMM/GARCH、4段階ニュースガード、未来参照防止 AI SDK を統合（要24/7 PC/VPS）。" },
      { arch: "macOS / モバイル中心のスイング派", stack: "TradingView / cTrader Mobile", hl: false, why: "クラウド同期・マルチOSアプリ・モバイル通知が Windows 専用デスクトップ密度を上回る。" },
      { arch: "単一ブローカー MQL5 / cBot 運用派", stack: "MT5 ネイティブ / cTrader Automate", hl: false, why: "業者公式の VPS・クラウド実行と豊富な EA 市場によりローカル保守負担を回避できる。" }
    ]
  },
  colophon: {
    src_title: "出典および検証根拠",
    src_body: '本ブリーフの全仕様・価格・SDK 制約は QuantDeck Master Blueprint、リリース仕様書（v2.3.46 / v2.4.50 Windows x64 Standalone）、料金・マーケティング資料、インジケーター開発ガイド（<span class="mono-inline">custom_indy.md</span>）、戦略開発ガイド（<span class="mono-inline">custom_strategy.md</span>）に直接基づいています。公式配布・コミュニティは GitHub Releases（<span class="mono-inline">theoris/quantdeck</span>）、Discord、YouTube（<span class="mono-inline">@QuantDeck</span>）、X（<span class="mono-inline">@theoris</span>）です。',
    disc_title: "分析に関する免責事項",
    disc_body: "QuantDeck Workstation はチャート分析・研究・発注補助ツールです。いかなるソフトウェア構成も取引利益を保証したり、スリッページやギャップリスクからレバレッジ資金を保護したりするものではありません。"
  }
};
