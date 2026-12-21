window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.de = {
  meta_title: "QuantDeck Workstation — Quantitativer Forschungsbericht & Wettbewerbsaudit",
  back_home: "← Zurück zu QuantDeck",
  kicker: "Review Quantitativer Handelssysteme · Monografie Nr. 14",
  masthead_meta: "ISSN 2998-410X · DEZEMBER 2026 · LOCAL-FIRST-ARCHITEKTUR",
  h1: 'QuantDeck Workstation: <span class="headline-accent">Objektives Architektur- &amp; Wettbewerbsaudit</span>',
  standfirst: "Unabhängige Bewertung einer unter 5 MB großen Windows-Desktop-Workstation, die Multi-Broker-Ausführung, Stepped Trailing SL, vektorisiertes True Bid/Ask-Backtesting und No-Code-KI-Erweiterbarkeit vereint — offen verglichen mit TradingView, MetaTrader 5 und cTrader.",
  byline_scope_label: "Prüfungsumfang",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "Methodik",
  byline_method_val: "SDK-Vertragsprüfung, Feature-Matrix & TCO-Modellierung",
  tel: [
    { label: "Installer-Größe", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "Gleichzeitige Charts", val: "16–24 Slots", note: "Kostenlos enthalten" },
    { label: "Lifetime-Lizenz", val: "$49 / $199", note: "Pro & Premium Einmalzahlung" },
    { label: "Daten- & Broker-Feeds", val: "9 Gateways", note: "127.0.0.1:8765 Lokal" }
  ],
  nav_label: "Kapitel",
  nav_btns: ["01 These", "02 Multi-Broker", "03 Chart-Stack", "04 Stepped-SL", "05 Backtesting", "06 KI-Blueprints", "07 Matrix", "08 TCO-Modell", "09 Grenzen", "10 Fazit"],
  footer_brand: "QuantDeck Workstation · Quantitativer Forschungsbericht",
  f01: {
    kicker: "Abschnitt 01 · Architekturprämisse",
    h2: "01. Kernaussage & das Problem fragmentierter Terminals",
    tag: "Systemarchitektur",
    footer_tag: "Architekturprämisse",
    p1: "Moderne Retail- und Prop-Firm-Trader arbeiten in einer zersplitterten Softwarelandschaft: Chartanalyse findet in TradingView statt ($14.95–$59.95/Monat allein für 2–8 Charts), Orders laufen manuell über MetaTrader 5 (MT5) oder ressourcenintensives cTrader, und Backtests liegen getrennt in Python-Notebooks.",
    p2: 'QuantDeck Workstation bündelt Charting, Ausführung, Backtesting und Bots in einer einzigen lokalen Laufzeitumgebung unter <span class="mono-inline">127.0.0.1:8765</span>. Statt Drittanbieter-Daten weiterzuverkaufen, verbindet es sich direkt mit bestehenden Broker-Konten oder kostenlosen Gateways wie Yahoo Finance und MT5 IPC.',
    p3: '<span class="run-in">Kompilierte lokale Leistung.</span> Die Oberfläche basiert auf Lightweight Charts v4 in Chromium/Edge, rechenintensive Routinen sind jedoch als nativer x64 C/C++-Code (<span class="mono-inline">.pyd</span>) auf Python 3.12 FastAPI kompiliert. Der Installer misst 4.96–5.04 MB, API-Keys bleiben strikt lokal in <span class="mono-inline">config/app_config.json</span>.',
    quote: "„Durch die Trennung von Chart-Ergonomie und laufender Cloud-Datenmiete wird Multi-Grid-Analyse zum kostenlosen lokalen Werkzeug.“",
    quote_cite: "Designprämisse · Architekturbewertung"
  },
  f02: {
    kicker: "Abschnitt 02 · Konnektivität & Isolation",
    h2: "02. Simultane Multi-Broker-Ausführung & Slot-Isolation",
    tag: "Order-Routing",
    footer_tag: "Konnektivität & Isolation",
    p1: "Multi-Account-Trader handeln oft Gold auf MT5, Hauptwährungen auf cTrader und Krypto-CFDs auf SimpleFX. Drei separate Terminals erhöhen die Fehleranfälligkeit bei hoher Volatilität.",
    p2: 'QuantDeck nutzt <span class="run-in">Slot-isoliertes Routing</span>: Jede Chart-Zelle hält eine eigene Broker-Bindung — Slot 1 handelt XAUUSD via MT5 IPC, Slot 2 EURUSD via cTrader Open API, Slot 3 BTCUSD via SimpleFX API ohne Kreuzfehler.',
    p3: '<span class="run-in">9 Daten-Gateways &amp; reale Margin.</span> Zusätzlich integriert sind Yahoo Finance, Binance, Settrade (SET/TFEX), Polygon.io, TwelveData und lokale Ticks. Die Execution Toolbox berechnet Kontowerte anhand echter Broker-Parameter wie <span class="mono-inline">usedMargin</span>.'
  },
  fig1: {
    title: "Abbildung 1. Lokale Multi-Broker-Topologie & Slot-Isolation",
    caption: "Unabhängige Broker-Bindungen je Chart verhindern Fehlorders und halten Schlüssel auf localhost.",
    source: "Quelle: Technische Spezifikationen QuantDeck Workstation v2.3.46–v2.4.50.",
    svg_chart_hdr: "CHART-WORKSPACE (LIGHTWEIGHT v4)",
    svg_s1_sub: "Isolierter IPC-Orderkanal",
    svg_s2_sub: "Isolierte Open-API-Sitzung",
    svg_s3_sub: "Isolierter REST/WS-Stream",
    svg_eng_hdr: "LOKALE ENGINE · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + Natives C/C++ (.pyd)",
    svg_e1: "• Stepped-SL & Spread-Guard",
    svg_e2: "• Dynamisches % Risiko Auto-Lot",
    svg_e3: "• 4-Stufen-News-Guard",
    svg_e4: "• Vektor-Bid/Ask-Backtester",
    svg_vault_h: "LOKALER TRESOR: config/app_config.json",
    svg_vault_s: "Keine Cloud-Schlüsselübertragung",
    svg_b1: "AUSFÜHRUNGSBROKER",
    svg_b2: "BÖRSEN & MARKTFEEDS",
    svg_b3: "LOKALE ARCHIVE & ML"
  },
  f03: {
    kicker: "Abschnitt 03 · Chart-Ökonomie",
    h2: "03. Einheitliche Panes & Multi-Grid-Kapazität",
    tag: "Chart-Stack",
    footer_tag: "Chart-Ökonomie",
    p1: "MT5 ordnet Charts starr ohne Crosshair-Sync an, cTrader benötigt bei vielen Panels mehr CPU. TradingView ist flüssig, begrenzt Multi-Charts aber per Paywall (1 Free, 2 Essential, 4 Plus, 8 Premium ~ $719/Jahr).",
    p2: 'QuantDeck bietet kostenlos <span class="run-in">1 bis 16 Charts gleichzeitig</span> (bis 24 per Freestyle wie <span class="mono-inline">1,3,2</span>). Bei mehr als 6 Charts pausiert <span class="run-in">Smart Compute Pause</span> verdeckte Panels beim Maximieren.',
    p3: '<span class="run-in">Institutionelle Tools ohne verschachtelte Scrollbars.</span> Eine gemeinsame untere X-Achse, Umsortierung per <span class="mono-inline">▲ / ▼</span> und 70+ Zeichenwerkzeuge (45°, XABCD, Anchored VWAP, Volume Profile, Spread-Charts) sind gratis enthalten.'
  },
  fig2: {
    title: "Abbildung 2. Maximale Chart-Kapazität vs. Jahresgebühr",
    caption: "Vergleich der gleichzeitigen Charts pro Workspace-Tab zwischen TradingView und QuantDeck Free.",
    source: "Quelle: QuantDeck Blueprint & öffentliche TradingView-Tarife.",
    labels: [
      "TradingView Free ($0/Jahr)",
      "TradingView Essential ($179/Jahr)",
      "TradingView Plus ($359/Jahr)",
      "TradingView Premium ($719/Jahr)",
      "QuantDeck Free Standard ($0/Jahr)",
      "QuantDeck Free Freestyle ($0/Jahr)"
    ],
    tooltip_suffix: " gleichzeitige Charts",
    x_title: "GLEICHZEITIGE CHARTS PRO BILDSCHIRM"
  },
  f04: {
    kicker: "Abschnitt 04 · Risiko- & Execution-Tools",
    h2: "04. Vorgewählter Stepped Trailing SL & Automatischer News Guard",
    tag: "Risikokontrolle",
    footer_tag: "Risiko- & Execution-Tools",
    p1: "MT5-Standard-Trailing-Stops rücken linear tickweise nach und können ohne EA nicht vorab an Pending Orders geheftet werden.",
    p2: 'QuantDeck nutzt einen <span class="run-in">Pre-Armed Stepped Trailing SL</span> ohne Rückschritt. Vorlagen (z. B. <span class="mono-inline">XAUUSD_SafeLadder</span>), ein <span class="run-in">Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) und 1-Klick-<span class="run-in">% Risiko</span>-Lotberechnung sorgen für präzise Ausführung.',
    p3: '<span class="run-in">News-Countdown &amp; 4-Stufen-Guard.</span> Das manuelle Ticket zählt Minuten bis Top-News (CPI, NFP, FOMC) herunter. Premium-Bots schalten automatisch: Normal ➔ Freeze (180m vorher) ➔ Close &amp; Flat (45m vorher) ➔ Resume (60m danach).'
  },
  sim: {
    title: "Interaktives Modell 1. Stepped-SL Gewinnleiter & Spread-Guard Simulator",
    caption: "Wähle eine Vorlage und ziehe den simulierten Buchgewinn (Pips), um das Nachziehen ohne Rückfall zu prüfen.",
    preset_label: "Gespeicherte Vorlage",
    presets: {
      xau: "XAUUSD_SafeLadder (Gold 3 Stufen)",
      fx: "FX_Swing_5Steps (Majors 5 Stufen)",
      crypto: "Crypto_Volatile_Ladder (Weiter Puffer)"
    },
    exc_label: "Simulierter Maximalgewinn (Pips)",
    spread_label: "Live Broker-Spread (Pips)",
    m_step: "Aktive Stufe",
    m_locked: "Gesicherter Gewinn",
    m_guard: "Min. Spread-Guard Puffer",
    m_clear: "Ausführungsabstand",
    unarmed: "Initialer SL (Inaktiv)",
    initial_sl: "Initialer Risiko-SL",
    armed_fmt: "{label} Aktiv",
    awaiting_fmt: "Wartet auf +{trigger} {unit}",
    cleared_fmt: "OK ({dist}p Abstand)",
    clamped_fmt: "Begrenzt ({dist}p < {guard}p)",
    locked_badge: "GESPERRT",
    pending_badge: "OFFEN",
    at_fmt: "Bei +{trigger} {unit} → SL +{lock} {unit}",
    step_word: "Stufe"
  },
  f05: {
    kicker: "Abschnitt 05 · Quantitative Validierung",
    h2: "05. Vektorisiertes True Bid/Ask-Backtesting & Optuna",
    tag: "Empirische Engine",
    footer_tag: "Quantitative Validierung",
    p1: 'Mid-Price-Simulationen überschätzen Scalping-Ergebnisse wegen ignorierter Spreads. QuantDeck nutzt ein <span class="run-in">True Bid/Ask-Schema</span> (<span class="mono-inline">ask_*</span> für Longs, <span class="mono-inline">bid_*</span> für Shorts) direkt auf lokalen Tick-Archiven.',
    p2: 'Die Optimierung erfolgt via <span class="run-in">Optuna Multi-Objective</span> mit kombiniertem <span class="mono-inline">custom_score</span> (Sharpe, PF, Drawdown, Win Rate, Return). Dazu kommen MT5-Statistiken, HTML/CSV/JSON-Exporte sowie HMM, GARCH, K-Means und Isolation Forest.'
  },
  tbl1: {
    title: "Tabelle 1. Quantitative Forschungs- & Automationspipeline",
    caption: "Architekturübersicht zu Validierung, Optimierung und ML-Stack in QuantDeck.",
    headers: ["Subsystem", "Engine / Methode", "Anti-Lookahead & Treue", "Ausgabe / Artefakt"],
    rows: [
      ["<strong>Backtest-Engine</strong>", 'Vektor-Python + C/C++ <span class="mono-inline">.pyd</span>', "True Bid/Ask auf lokalen Ticks", "Marker, Equity-Kurve, HTML / CSV / JSON"],
      ["<strong>Parametersuche</strong>", "Optuna Multi-Objective Sampler", '<span class="mono-inline">custom_score</span> &amp; Constraints (<span class="mono-inline">fast &lt; slow</span>)', "Pareto-optimale Parameter-Sets"],
      ["<strong>ML / Regime-Suite</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "Trainer-UI &amp; Vision Copilot", "Regime-Labels, Volatilität, Anomalien"],
      ["<strong>24/7 Bot-Flotte</strong>", "Autonome Hintergrundprozesse", '4-Stufen-News-Guard + <span class="mono-inline">open_positions_count</span>', "Bot-Fleet-Konsole &amp; Audit-Logs"]
    ]
  },
  f06: {
    kicker: "Abschnitt 06 · KI-SDK-Engineering",
    h2: "06. No-Code KI-Blueprints & Anti-Lookahead-Verträge",
    tag: "Erweiterbarkeit",
    footer_tag: "KI-SDK-Engineering",
    p1: 'Allgemeine LLMs erzeugen bei Pine Script oder MQL5 oft Syntaxfehler und Lookahead-Bias. QuantDeck standardisiert dies über <span class="mono-inline">custom_indy.md</span>, <span class="mono-inline">custom_strategy.md</span> und 9-Sprachen-Prompts.',
    p2: 'Indikatoren (<span class="mono-inline">.ts</span>) laden per Blob-URL in reinem ES2020-JS ohne Imports, erzwingen <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> und nutzen strikt <span class="mono-inline">htfIdx - 1</span>.',
    p3: '<span class="run-in">Python-Leitplanken.</span> Strategien (<span class="mono-inline">.py</span>) verbieten <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span> sowie <span class="mono-inline">center=True</span> und verlangen <span class="mono-inline">.shift(1)</span> bzw. <span class="mono-inline">.shift(swing_len)</span>.'
  },
  f07: {
    kicker: "Abschnitt 07 · Plattform-Benchmark",
    h2: "07. Vergleichsmatrix: QuantDeck vs. Marktführer",
    tag: "Wettbewerbsaudit",
    footer_tag: "Plattform-Benchmark",
    p1: "Direkter Vergleich mit TradingView, MetaTrader 5 und cTrader Desktop. Filtere nach Domain für gezielte Auswertung.",
    p2: "QuantDeck führt bei kostenlosen Multi-Grids, Broker-Isolation und Stepped-SL; TradingView bei Cloud & Community-Skripten; MT5/cTrader beim nativen Broker-Hosting."
  },
  matrix: {
    filter_label: "Kriterien filtern",
    filters: { all: "Alle (11)", charting: "Charting & UX", execution: "Execution & Risiko", quant: "Quant & Architektur" },
    headers: ["Dimension", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (Nativ)", "cTrader Desktop"],
    source: "Quelle: QuantDeck Battlecard Matrix, Tarifübersicht & SDK-Doku.",
    rows: [
      { cat: "quant", dim: "Preismodell", qd: "$0 Gratis; Pro $49 / Premium $199 einmalig", tv: "$14.95–$59.95+/Monat ($179–$719+/Jahr)", mt5: "Gratis via Broker", ct: "Gratis via Broker" },
      { cat: "charting", dim: "Gleichzeitige Charts", qd: "1–16 (Freestyle bis 24) gratis; Smart Pause", tv: "Paywall: 1 / 2 / 4 / 8 Charts", mt5: "Starre Fenster ohne Sync", ct: "Mehr CPU/RAM bei vielen Grids" },
      { cat: "charting", dim: "Pane- & Zeichenkomfort", qd: "70+ Tools, gemeinsame X-Achse, ▲/▼ Sortierung", tv: "Web-Standard & 100+ Tools", mt5: "Einfache MQL-Objekte", ct: "Moderne UI, weniger SMC-Vorlagen" },
      { cat: "execution", dim: "Multi-Broker-Routing", qd: "Ja — MT5, cTrader & SimpleFX isoliert", tv: "1 Broker pro Verbindung", mt5: "1 Terminal pro Login", ct: "1 cTrader ID pro Terminal" },
      { cat: "execution", dim: "Stepped-SL auf Pending", qd: "Nativ + Vorlagen + 1.5× Spread-Guard", tv: "Nicht nativ", mt5: "Nur linear; EA nötig", ct: "Nur Basis-Trailing/BE" },
      { cat: "execution", dim: "Sizing & News-Countdown", qd: "Auto-Lot % Risiko / $ + Countdown", tv: "Manuell; Kalender separat", mt5: "Manuelle Loteingabe", ct: "R:R-Ticket ohne News-Timer" },
      { cat: "quant", dim: "Backtest-Treue", qd: "True Bid/Ask Vektor + Optuna", tv: "Mid-Price auf Bars (Deep kostenpflichtig)", mt5: "Gute Ticks, langsame UI", ct: "C# Automate Ticks" },
      { cat: "quant", dim: "Skript-Ökosystem", qd: "ES2020 .ts + Python + KI-Blueprints", tv: "Pine Script + 100k+ Skripte", mt5: "MQL5 + großer EA-Markt", ct: "C# cBots + Automate" },
      { cat: "quant", dim: "Integriertes ML", qd: "HMM, GARCH, K-Means, Isolation Forest", tv: "Nicht nativ", mt5: "ONNX / Python-Bridge", ct: "Externe C#-Bibliotheken" },
      { cat: "quant", dim: "OS & Cloud-Sync", qd: "Nur Windows 10/11 x64; lokal", tv: "Web, macOS, Win, Linux, iOS, Android", mt5: "Windows, Web, iOS, Android", ct: "Win, macOS, Web, iOS, Android" },
      { cat: "quant", dim: "Datenschutz & Hosting", qd: "100% lokal; PC/VPS für 24/7", tv: "Cloud & Webhooks", mt5: "Lokal + MQL5 VPS", ct: "cTID + cTrader Cloud" }
    ]
  },
  f08: {
    kicker: "Abschnitt 08 · Lizenzen & Kosten",
    h2: "08. Lizenzstufen & Mehrjahres-TCO",
    tag: "Kostenökonomie",
    footer_tag: "Lizenzen & Kosten",
    p1: 'Vier Stufen starten bei <span class="run-in">Community Free ($0 dauerhaft)</span> und 14-Tage-Testphase. Manuelle Execution, Multi-Broker, Stepped-SL, Optuna und AI Copilot schaltet <span class="run-in">Pro ($49 einmalig)</span> frei; 24/7-Bots und 4-Stufen-News-Guard erfordern <span class="run-in">Premium ($199 einmalig)</span>.',
    p2: "Über 3 Jahre summiert sich TradingView Plus ($29.95/Monat) auf $1,078 ohne Automatisierung — rund 22× QuantDeck Pro und 5.4× Premium. Wer nur einen einzelnen Broker nutzt, bleibt mit MT5/cTrader bei $0."
  },
  fig3: {
    title: "Abbildung 3. Kumulierte Softwarekosten (1–5 Jahre, USD)",
    caption: "Vergleiche laufende SaaS-Abos mit einmaligen Lifetime-Lizenzen über deinen Zeithorizont.",
    horizon_label: "Zeithorizont",
    horizons: { "1": "1 Jahr (12 Monate)", "3": "3 Jahre (36 Monate)", "5": "5 Jahre (60 Monate)" },
    labels: ["QuantDeck Free", "QuantDeck Pro (Lifetime)", "QuantDeck Premium (Lifetime)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD über {years} Jahr(e)",
    source: "Hinweis: TradingView basiert auf öffentlichen Monatsraten ($14.95, $29.95, $59.95 × 12 Monate/Jahr). QuantDeck Pro ($49) & Premium ($199) sind Einmalzahlungen."
  },
  tbl_tier: {
    headers: ["Funktion", "Free ($0)", "14-Tage-Test", "Pro ($49 Einmalig)", "Premium ($199 Einmalig)"],
    rows: [
      { cap: "1–16 (24) Multi-Grid, 70+ Tools, Unified Panes", c: ["Enthalten", "Enthalten", "Enthalten", "Enthalten"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC & lokale Ticks", c: ["Enthalten", "Enthalten", "Enthalten", "Enthalten"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Erweiterte Broker (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["Gesperrt", "14 Tage", "Lifetime", "Lifetime"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Chart HUD, News-Countdown & Stepped SL", c: ["Gesperrt", "14 Tage", "Lifetime", "Lifetime"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Bid/Ask Backtester, Optuna & AI Copilot", c: ["Gesperrt", "Gesperrt", "Lifetime", "Lifetime"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "24/7 Bot Fleet & 4-Stufen News Guard", c: ["Gesperrt", "Gesperrt", "Gesperrt", "Lifetime + 6M Support"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "Abschnitt 09 · Kritisches Audit",
    h2: "09. Ehrliche Grenzen, Reibungspunkte & Trade-offs",
    tag: "Kritische Prüfung",
    footer_tag: "Kritisches Audit",
    p1: "Eine ehrliche Prüfung zeigt, wo die lokale Windows-Architektur reale Kompromisse fordert. Prüfe diese 6 Punkte vor dem Produktiveinsatz.",
    p2: "Die meisten Einschränkungen folgen direkt aus dem schlanken, abofreien Design ohne Cloud-Server."
  },
  audit: [
    { title: "1. Nur Windows & keine Mobile-App", sev: "Hoher Einfluss", desc: "Ausschließlich Windows 10/11 (x64) mit Chrome/Edge. Kein macOS, Linux, Web oder iOS/Android." },
    { title: "2. Lokaler Dauerbetrieb & Token-Pflege", sev: "Hoher Einfluss", desc: "24/7-Bots laufen auf eigenem PC/VPS; MT5 muss aktiv bleiben und cTrader-Tokens laufen regelmäßig ab." },
    { title: "3. Kein Pine Script & Python-Sandbox", sev: "Mittel–Hoch", desc: 'Pine-Skripte sind inkompatibel; Python-Strategien sind auf <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span> und <span class="mono-inline">math</span> beschränkt.' },
    { title: "4. SmartScreen & geschlossener Kern", sev: "Mittel", desc: 'Die ~5 MB <span class="mono-inline">.exe</span> triggert SmartScreen-Warnungen; Kernmodule sind als <span class="mono-inline">.pyd/.pyc</span> kompiliert.' },
    { title: "5. Schmaleres Feed- & Social-Angebot", sev: "Mittel", desc: "Weniger internationale Futures/Optionen als bei TradingView und kein integriertes Social-Feed." },
    { title: "6. Testphasen-Limits bei Automation", sev: "Hinweis", desc: "Multi-Chart bleibt gratis; Live-Handel sperrt nach 14 Tagen. Backtester, Optuna und Bots 24/7 sind vom Test ausgeschlossen." }
  ],
  f10: {
    kicker: "Abschnitt 10 · Schlussfazit",
    h2: "10. Fazit: Welche Plattform passt zu welchem Trader?",
    tag: "Endurteil",
    footer_tag: "Entscheidungssynthese",
    p1: "QuantDeck will weder TradingViews Cloud ersetzen noch FIX-Systeme ablösen. Es besetzt eine präzise Nische: lokales Windows-Trading mit kostenlosen Multi-Grids, Stepped-SL und isolierten Multi-Broker-Slots.",
    p2: "Für Windows-Scalper, Prop-Firm-Kandidaten und Quants bieten Free ($0) und Pro ($49) starke Hebelwirkung. macOS-, Mobile- und Pine-Nutzer bleiben bei TradingView besser aufgehoben."
  },
  tbl_verdict: {
    headers: ["Trader-Typ", "Empfohlener Stack", "Objektive Begründung"],
    rows: [
      { arch: "Prop-Firm & Multi-Broker Scalper (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Stepped-SL, Spread-Guard, Auto-Lot % Risiko, isolierte Slots und News-Countdown." },
      { arch: "Multi-Chart Price-Action / SMC Analyst", stack: "QuantDeck Free ($0)", hl: true, why: "16–24 Grids, 70+ Tools, Anchored VWAP/Volume Profile gratis neben MT5." },
      { arch: "Tick-Quant & No-Code Bot Builder", stack: "QuantDeck Premium ($199)", hl: true, why: "True Bid/Ask Backtester, Optuna, HMM/GARCH, 4-Stufen News Guard (24/7 PC/VPS)." },
      { arch: "macOS / Mobile Swing Trader", stack: "TradingView / cTrader Mobile", hl: false, why: "Cloud-Sync, native Apps und Push-Alarme überwiegen." },
      { arch: "Einzel-Broker MQL5 / cBot Nutzer", stack: "MT5 / cTrader Automate", hl: false, why: "Broker-VPS/Cloud und große Marktplätze vermeiden lokalen Aufwand." }
    ]
  },
  colophon: {
    src_title: "Quellen & Prüfgrundlage",
    src_body: 'Basiert auf QuantDeck Master Blueprint, Spezifikationen v2.3.46 &amp; v2.4.50, Preis-Brief, <span class="mono-inline">custom_indy.md</span> und <span class="mono-inline">custom_strategy.md</span>. Offizielle Kanäle: GitHub (<span class="mono-inline">theoris/quantdeck</span>), Discord, YouTube (<span class="mono-inline">@QuantDeck</span>) und X (<span class="mono-inline">@theoris</span>).',
    disc_title: "Analytischer Hinweis",
    disc_body: "QuantDeck Workstation ist ein Analyse- und Ausführungswerkzeug; keine Softwarearchitektur garantiert Handelsgewinne oder schützt vor Slippage und Gap-Risiko."
  }
};
