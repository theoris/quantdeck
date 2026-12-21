window.QD_RESEARCH_I18N = window.QD_RESEARCH_I18N || {};
window.QD_RESEARCH_I18N.es = {
  meta_title: "QuantDeck Workstation — Informe de Investigación Cuantitativa y Auditoría Competitiva",
  back_home: "← Volver a QuantDeck",
  kicker: "Revisión de Sistemas Cuantitativos · Monografía N.º 14",
  masthead_meta: "ISSN 2998-410X · DICIEMBRE 2026 · ARQUITECTURA LOCAL-FIRST",
  h1: 'QuantDeck Workstation: <span class="headline-accent">Auditoría Arquitectónica y Competitiva Objetiva</span>',
  standfirst: "Evaluación independiente de una estación de escritorio Windows de menos de 5 MB que une ejecución multi-broker, Stepped Trailing SL, backtesting vectorizado True Bid/Ask y extensibilidad IA sin código — comparada con TradingView, MetaTrader 5 y cTrader.",
  byline_scope_label: "Alcance de revisión",
  byline_scope_val: "QuantDeck Workstation v2.3.46–v2.4.50",
  byline_method_label: "Metodología",
  byline_method_val: "Inspección de contrato SDK, Matriz de funciones y Modelo TCO",
  tel: [
    { label: "Tamaño del instalador", val: "4.96–5.04 MB", note: "Python 3.12 + C/C++ .pyd" },
    { label: "Gráficos simultáneos", val: "16–24 Espacios", note: "Incluido en Gratis" },
    { label: "Licencia de por vida", val: "$49 / $199", note: "Pro y Premium pago único" },
    { label: "Feeds y brokers", val: "9 Pasarelas", note: "127.0.0.1:8765 Local" }
  ],
  nav_label: "Secciones",
  nav_btns: ["01 Tesis", "02 Multi-Broker", "03 Gráficos", "04 Stepped-SL", "05 Backtesting", "06 Planos IA", "07 Matriz", "08 Modelo TCO", "09 Límites", "10 Veredicto"],
  footer_brand: "QuantDeck Workstation · Informe de Investigación Cuantitativa",
  f01: {
    kicker: "Sección 01 · Premisa Arquitectónica",
    h2: "01. Tesis Ejecutiva y el Problema de la Fragmentación",
    tag: "Arquitectura del Sistema",
    footer_tag: "Premisa Arquitectónica",
    p1: "Los traders minoristas y de cuentas fondeadas (Prop-Firm) operan en una pila fragmentada: el análisis gráfico ocurre en TradingView (con cuotas de $14.95 a $59.95/mes solo para ver 2 a 8 gráficos), la ejecución manual se realiza en MetaTrader 5 (MT5) o cTrader, y el backtesting cuantitativo vive en cuadernos de Python aislados del spread real.",
    p2: 'QuantDeck Workstation unifica gráficos, ejecución, backtesting y bots dentro de un solo entorno local en <span class="mono-inline">127.0.0.1:8765</span>. En lugar de revender datos de terceros, se conecta directamente a las credenciales que el trader ya posee o a pasarelas gratuitas como Yahoo Finance y MT5 IPC.',
    p3: '<span class="run-in">Rendimiento local compilado.</span> Mientras la interfaz usa Lightweight Charts v4 sobre Chromium/Edge, las rutinas pesadas se compilan a código nativo x64 C/C++ (<span class="mono-inline">.pyd</span>) sobre Python 3.12 FastAPI. El instalador ocupa 4.96–5.04 MB y guarda las claves API en <span class="mono-inline">config/app_config.json</span> sin telemetría en la nube.',
    quote: "“Al desacoplar la ergonomía gráfica de la renta mensual en la nube, QuantDeck convierte la multigráfica en una utilidad local gratuita.”",
    quote_cite: "Premisa de Diseño · Evaluación Arquitectónica"
  },
  f02: {
    kicker: "Sección 02 · Conectividad y Aislamiento",
    h2: "02. Ejecución Multi-Broker Simultánea y Aislamiento por Celda",
    tag: "Enrutamiento",
    footer_tag: "Conectividad y Aislamiento",
    p1: "Los traders multicuentas alternan entre scalping de oro en MT5, pares mayores en cTrader y cripto CFD en SimpleFX. Abrir tres terminales separados multiplica la carga mental y el riesgo de error humano en alta volatilidad.",
    p2: 'QuantDeck emplea <span class="run-in">enrutamiento aislado por celda</span>. Cada gráfico mantiene su propia conexión de broker: Celda 1 ejecuta XAUUSD por MT5 IPC, Celda 2 ejecuta EURUSD vía cTrader Open API y Celda 3 opera BTCUSD vía SimpleFX API, sin cruce accidental de órdenes.',
    p3: '<span class="run-in">9 pasarelas verificadas y margen real.</span> Además integra Yahoo Finance, Binance, Settrade (SET/TFEX), Polygon.io, TwelveData y archivos de ticks locales. La caja de ejecución calcula Balance, Equity y Margin con métricas reales del broker como <span class="mono-inline">usedMargin</span>.'
  },
  fig1: {
    title: "Figura 1. Topología Multi-Broker Local-First y Aislamiento",
    caption: "Las conexiones independientes por gráfico evitan cruces de órdenes y mantienen las claves en localhost.",
    source: "Fuente: Especificaciones técnicas QuantDeck Workstation v2.3.46–v2.4.50.",
    svg_chart_hdr: "ESPACIO GRÁFICO (LIGHTWEIGHT v4)",
    svg_s1_sub: "Canal IPC aislado",
    svg_s2_sub: "Sesión Open API aislada",
    svg_s3_sub: "Flujo REST/WS aislado",
    svg_eng_hdr: "MOTOR LOCAL · 127.0.0.1:8765",
    svg_eng_sub: "FastAPI + C/C++ nativo (.pyd)",
    svg_e1: "• Stepped-SL y Spread-Guard",
    svg_e2: "• Auto-Lote dinámico % Riesgo",
    svg_e3: "• News Guard automático 4 etapas",
    svg_e4: "• Backtester Bid/Ask vectorizado",
    svg_vault_h: "BÓVEDA LOCAL: config/app_config.json",
    svg_vault_s: "Cero transmisión en la nube",
    svg_b1: "BROKERS DE EJECUCIÓN",
    svg_b2: "MERCADOS Y FEEDS",
    svg_b3: "TICKS LOCALES Y ML"
  },
  f03: {
    kicker: "Sección 03 · Economía de Gráficos",
    h2: "03. Paneles Unificados y Capacidad Multigráfica",
    tag: "Gráficos",
    footer_tag: "Economía de Gráficos",
    p1: "MT5 ancla los gráficos rígidamente sin sincronización fluida y cTrader consume más CPU en paneles múltiples. TradingView es fluido pero cobra por multigráfica: 1 gratis, 2 Essential, 4 Plus y 8 Premium (~$719/año).",
    p2: 'QuantDeck ofrece de <span class="run-in">1 a 16 gráficos simultáneos</span> gratis (hasta 24 en modo Freestyle como <span class="mono-inline">1,3,2</span>). Con más de 6 gráficos, ampliar uno activa <span class="run-in">Smart Compute Pause</span> para pausar el renderizado oculto.',
    p3: '<span class="run-in">Herramientas institucionales sin scroll anidado.</span> Unifica la escala temporal en un solo eje X inferior, permite reordenar indicadores con <span class="mono-inline">▲ / ▼</span> y desbloquea más de 70 herramientas (45°, XABCD, Anchored VWAP, Perfil de Volumen y gráficos Spread) sin cuota mensual.'
  },
  fig2: {
    title: "Figura 2. Capacidad Máxima de Gráficos vs. Costo Anual",
    caption: "Comparación de gráficos simultáneos permitidos por pestaña entre TradingView y QuantDeck Gratis.",
    source: "Fuente: QuantDeck Blueprint y tarifas públicas de TradingView.",
    labels: [
      "TradingView Free ($0/año)",
      "TradingView Essential ($179/año)",
      "TradingView Plus ($359/año)",
      "TradingView Premium ($719/año)",
      "QuantDeck Free Estándar ($0/año)",
      "QuantDeck Free Freestyle ($0/año)"
    ],
    tooltip_suffix: " gráficos simultáneos",
    x_title: "GRÁFICOS SIMULTÁNEOS EN UNA PANTALLA"
  },
  f04: {
    kicker: "Sección 04 · Gestión de Riesgo",
    h2: "04. Stepped Trailing SL Pre-armado y News Guard Automático",
    tag: "Control de Riesgo",
    footer_tag: "Gestión de Riesgo",
    p1: "El trailing stop de MT5 avanza linealmente tick a tick —provocando salidas prematuras— y no puede adjuntarse a órdenes pendientes antes de llenarse sin un EA externo.",
    p2: 'QuantDeck incorpora <span class="run-in">Pre-Armed Stepped Trailing SL</span> por escalones sin retroceso. Permite guardar plantillas (ej. <span class="mono-inline">XAUUSD_SafeLadder</span>), aplica <span class="run-in">Spread-Guard</span> (<span class="mono-inline">≥ 1.5× Spread + StopsLevel</span>) y calcula el lote automático por <span class="run-in">% Riesgo</span> o pérdida máxima en dólares.',
    p3: '<span class="run-in">Cuenta regresiva y News Guard de 4 etapas.</span> El ticket manual muestra minutos restantes hasta noticias clave (CPI, NFP, FOMC). Los bots Premium ejecutan 4 etapas: Normal ➔ Congelar (180m antes) ➔ Cerrar todo (45m antes) ➔ Reanudar (60m después).'
  },
  sim: {
    title: "Modelo Interactivo 1. Simulador de Escalera Stepped-SL y Spread-Guard",
    caption: "Elige una plantilla y mueve la excursión favorable simulada (pips) para ver cómo el SL avanza sin retroceder.",
    preset_label: "Plantilla guardada",
    presets: {
      xau: "XAUUSD_SafeLadder (Oro 3 escalones)",
      fx: "FX_Swing_5Steps (Pares mayores 5 escalones)",
      crypto: "Crypto_Volatile_Ladder (Búfer amplio)"
    },
    exc_label: "Excursión Favorable Simulada (Pips)",
    spread_label: "Spread Actual del Broker (Pips)",
    m_step: "Escalón Activo",
    m_locked: "Piso de Ganancia Asegurado",
    m_guard: "Búfer Mínimo Spread-Guard",
    m_clear: "Holgura de Ejecución",
    unarmed: "SL Inicial (Sin armar)",
    initial_sl: "SL de riesgo inicial",
    armed_fmt: "{label} Armado",
    awaiting_fmt: "Esperando +{trigger} {unit}",
    cleared_fmt: "Válido (distancia {dist}p)",
    clamped_fmt: "Limitado ({dist}p < {guard}p)",
    locked_badge: "ASEGURADO",
    pending_badge: "PENDIENTE",
    at_fmt: "En +{trigger} {unit} → SL +{lock} {unit}",
    step_word: "Paso"
  },
  f05: {
    kicker: "Sección 05 · Validación Cuantitativa",
    h2: "05. Backtesting Vectorizado True Bid/Ask y Optuna",
    tag: "Motor Empírico",
    footer_tag: "Validación Cuantitativa",
    p1: 'Las simulaciones con precio medio sobreestiman estrategias de scalping al ignorar el spread. El motor vectorizado de QuantDeck evalúa ticks locales en esquema <span class="run-in">True Bid/Ask</span> (<span class="mono-inline">ask_*</span> para compras, <span class="mono-inline">bid_*</span> para ventas) graficando entradas y curva de capital directamente en el gráfico.',
    p2: 'La búsqueda de parámetros usa <span class="run-in">Optuna multi-objetivo</span> mediante un <span class="mono-inline">custom_score</span> que equilibra Sharpe, Profit Factor, Drawdown, Win Rate y retorno neto. Incluye estadísticas estilo MT5, reportes HTML/CSV/JSON y modelos HMM, GARCH, K-Means e Isolation Forest.'
  },
  tbl1: {
    title: "Tabla 1. Capacidades del Pipeline Cuantitativo y Automatización",
    caption: "Resumen de validación, optimización y aprendizaje automático en QuantDeck.",
    headers: ["Subsistema", "Motor / Método", "Salvaguarda Anti-Lookahead", "Salida / Artefacto"],
    rows: [
      ["<strong>Motor Backtest</strong>", 'Python vectorizado + C/C++ <span class="mono-inline">.pyd</span>', "Columnas True Bid/Ask sobre ticks locales", "Marcadores, Equity, HTML / CSV / JSON"],
      ["<strong>Búsqueda Parámetros</strong>", "Muestreador Multi-Objetivo Optuna", '<span class="mono-inline">custom_score</span> y reglas (<span class="mono-inline">fast &lt; slow</span>)', "Sets equilibrados de Sharpe, PF, DD, Win Rate"],
      ["<strong>Suite ML / Régimen</strong>", 'HMM (<span class="mono-inline">.joblib</span>), GARCH, K-Means, Isolation Forest', "Entrenador flotante y Vision Copilot", "Etiquetas de régimen, volatilidad y anomalías"],
      ["<strong>Flota de Bots 24/7</strong>", "Procesos autónomos en segundo plano", 'News Guard 4 etapas + sync <span class="mono-inline">open_positions_count</span>', "Consola Bot Fleet y registros de auditoría"]
    ]
  },
  f06: {
    kicker: "Sección 06 · Ingeniería AI SDK",
    h2: "06. Planos IA sin Código y Contratos Anti-Lookahead",
    tag: "Extensibilidad",
    footer_tag: "Ingeniería AI SDK",
    p1: 'Al pedir código Pine Script o MQL5 a modelos LLM genéricos surgen dos fallos: errores de sintaxis y sesgo de anticipación (lookahead). QuantDeck estandariza la creación con <span class="mono-inline">custom_indy.md</span>, <span class="mono-inline">custom_strategy.md</span> y plantillas en 9 idiomas.',
    p2: 'Los indicadores (<span class="mono-inline">.ts</span>) se cargan por Blob URL exigiendo ES2020 JavaScript puro sin imports, saneamiento con <span class="mono-inline">MathUtils.sanitizeSeriesData()</span> y referencia estricta <span class="mono-inline">htfIdx - 1</span>.',
    p3: '<span class="run-in">Protecciones en Python.</span> Las estrategias (<span class="mono-inline">.py</span>) prohíben <span class="mono-inline">.shift(-1)</span>, <span class="mono-inline">.bfill()</span> y <span class="mono-inline">center=True</span>, obligando a usar <span class="mono-inline">.shift(1)</span> y retardo <span class="mono-inline">.shift(swing_len)</span> en pivotes y SMC.'
  },
  f07: {
    kicker: "Sección 07 · Benchmark Multiplataforma",
    h2: "07. Matriz Comparativa: QuantDeck vs. Líderes del Mercado",
    tag: "Auditoría Competitiva",
    footer_tag: "Benchmark Multiplataforma",
    p1: "Comparación directa frente a TradingView, MetaTrader 5 y cTrader Desktop. Filtra por categoría para evaluar ventajas y concesiones.",
    p2: "Ninguna plataforma domina todos los ejes. QuantDeck destaca en multigráfica gratuita, aislamiento multi-broker y Stepped-SL; TradingView en nube y scripts; MT5/cTrader en hosting nativo de brokers."
  },
  matrix: {
    filter_label: "Filtrar criterios",
    filters: { all: "Todos (11)", charting: "Gráficos y UX", execution: "Ejecución y Riesgo", quant: "Quant y Arquitectura" },
    headers: ["Dimensión", "QuantDeck Workstation", "TradingView (Pro / Prem)", "MetaTrader 5 (Nativo)", "cTrader Desktop"],
    source: "Fuente: Matriz competitiva QuantDeck, tarifas y documentación SDK.",
    rows: [
      { cat: "quant", dim: "Modelo de precios", qd: "$0 Gratis siempre; Pro $49 / Premium $199 único", tv: "$14.95–$59.95+/mes ($179–$719+/año)", mt5: "Gratis vía broker", ct: "Gratis vía broker" },
      { cat: "charting", dim: "Gráficos simultáneos", qd: "1–16 (Freestyle hasta 24) gratis; Smart Pause", tv: "De pago: 1 (Free), 2 (Ess.), 4 (Plus), 8 (Prem.)", mt5: "Ventanas rígidas sin sync crosshair", ct: "Multiventana, mayor consumo CPU/RAM" },
      { cat: "charting", dim: "Paneles y dibujo", qd: "70+ herramientas, eje X único, orden ▲/▼", tv: "Estándar web y 100+ herramientas", mt5: "Objetos MQL básicos, escala anticuada", ct: "UI fluida, menos plantillas SMC" },
      { cat: "execution", dim: "Enrutamiento multi-broker", qd: "Sí — MT5, cTrader y SimpleFX aislados en 1 pantalla", tv: "1 sesión de broker por conexión", mt5: "1 terminal por login de broker", ct: "1 cTrader ID por terminal" },
      { cat: "execution", dim: "Stepped-SL en pendientes", qd: "Pre-armado nativo + plantillas + Spread-Guard 1.5×", tv: "No nativo", mt5: "Solo trailing lineal; requiere EA", ct: "Solo trailing/BE básico" },
      { cat: "execution", dim: "Tamaño de lote y noticias", qd: "Auto-lote % Riesgo / $ + cuenta regresiva", tv: "Cálculo manual; calendario aparte", mt5: "Entrada manual de lotes", ct: "Ticket R:R sin temporizador de noticias" },
      { cat: "quant", dim: "Fidelidad de Backtest", qd: "True Bid/Ask vectorizado + Optuna", tv: "Precio medio por barra (Deep de pago)", mt5: "Preciso en ticks, interfaz lenta", ct: "Ticks vía C# Automate" },
      { cat: "quant", dim: "Indicadores y bots", qd: "ES2020 .ts + Python + Planos IA", tv: "Pine Script v5/v6 + 100k+ scripts", mt5: "MQL5 + gran mercado EA", ct: "C# (.NET) cBots + Automate" },
      { cat: "quant", dim: "ML y régimen integrados", qd: "HMM, GARCH, K-Means, Isolation Forest + UI", tv: "No nativo", mt5: "Requiere ONNX / puente Python", ct: "Librerías externas en C#" },
      { cat: "quant", dim: "Portabilidad y nube", qd: "Solo Windows 10/11 x64; local", tv: "Web, macOS, Windows, Linux, iOS, Android", mt5: "Windows, Web, iOS, Android", ct: "Windows, macOS, Web, iOS, Android" },
      { cat: "quant", dim: "Privacidad y hosting", qd: "100% local (127.0.0.1:8765); PC/VPS 24/7", tv: "Nube + webhooks", mt5: "Terminal local + MQL5 VPS", ct: "Nube cTID + cTrader Cloud" }
    ]
  },
  f08: {
    kicker: "Sección 08 · Licencias y Costo",
    h2: "08. Niveles de Licencia y Costo Total de Propiedad (TCO)",
    tag: "Economía de Costos",
    footer_tag: "Licencias y Costo",
    p1: 'QuantDeck ofrece 4 niveles encabezados por <span class="run-in">Community Free ($0 siempre)</span> y prueba híbrida de 14 días. Ejecución manual, multi-broker, Stepped-SL, Optuna y AI Copilot se desbloquean en <span class="run-in">Pro ($49 único)</span>; los bots 24/7 y News Guard de 4 etapas requieren <span class="run-in">Premium ($199 único)</span>.',
    p2: "A varios años, las cuotas SaaS divergen drásticamente: TradingView Plus ($29.95/mes) cuesta $1,078 en 3 años sin automatización — casi 22× el precio de QuantDeck Pro y 5.4× Premium. Si solo usas un broker básico, MT5 o cTrader siguen siendo $0."
  },
  fig3: {
    title: "Figura 3. Gasto Acumulado de Software (1 a 5 Años, USD)",
    caption: "Ajusta el horizonte para comparar suscripciones mensuales frente a licencias de pago único.",
    horizon_label: "Horizonte de evaluación",
    horizons: { "1": "1 Año (12 meses)", "3": "3 Años (36 meses)", "5": "5 Años (60 meses)" },
    labels: ["QuantDeck Gratis", "QuantDeck Pro (Vitalicio)", "QuantDeck Premium (Vitalicio)", "TradingView Essential", "TradingView Plus", "TradingView Premium"],
    tooltip_fmt: " ${val} USD en {years} año(s)",
    source: "Nota: TradingView calculado con tarifas mensuales publicadas ($14.95, $29.95, $59.95 × 12 meses/año). QuantDeck Pro ($49) y Premium ($199) son pagos únicos."
  },
  tbl_tier: {
    headers: ["Capacidad", "Gratis ($0)", "Prueba 14 días", "Pro ($49 Único)", "Premium ($199 Único)"],
    rows: [
      { cap: "1–16 (24) Multigráfica, 70+ herramientas, Paneles unificados", c: ["Incluido", "Incluido", "Incluido", "Incluido"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Yahoo, MT5 IPC y archivos Tick locales", c: ["Incluido", "Incluido", "Incluido", "Incluido"], s: ["pro", "pro", "pro", "pro"] },
      { cap: "Brokers extendidos (cTrader, SimpleFX, SET/TFEX, Binance)", c: ["Bloqueado", "14 Días", "Vitalicio", "Vitalicio"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "HUD Gráfico, Cuenta regresiva y Stepped Trailing SL", c: ["Bloqueado", "14 Días", "Vitalicio", "Vitalicio"], s: ["gap", "pro", "pro", "pro"] },
      { cap: "Backtester Bid/Ask, Optuna y AI Copilot Studio", c: ["Bloqueado", "Bloqueado", "Vitalicio", "Vitalicio"], s: ["gap", "gap", "pro", "pro"] },
      { cap: "Flota de Bots 24/7 y News Guard 4 etapas", c: ["Bloqueado", "Bloqueado", "Bloqueado", "Vitalicio + 6m soporte"], s: ["gap", "gap", "gap", "pro"] }
    ]
  },
  f09: {
    kicker: "Sección 09 · Auditoría Crítica",
    h2: "09. Limitaciones Reales, Puntos de Fricción y Compromisos",
    tag: "Evaluación Crítica",
    footer_tag: "Auditoría Crítica",
    p1: "Una evaluación honesta debe exponer dónde la arquitectura local Windows impone compromisos reales. Evalúa estos 6 puntos antes de comprometer capital real.",
    p2: "La mayoría de limitaciones nacen de las mismas decisiones que logran el bajo peso y cero cuotas mensuales: ejecutar Python y Chromium localmente sin servidores en la nube sacrifica continuidad móvil y biblioteca Pine."
  },
  audit: [
    { title: "1. Solo Windows y sin app móvil", sev: "Alto Impacto", desc: "Solo Windows 10/11 (x64) con Chrome/Edge. Sin macOS, Linux, web nube ni apps iOS/Android." },
    { title: "2. Mantenimiento de encendido 24/7 y tokens", sev: "Alto Impacto", desc: "Los bots corren en tu PC o VPS Windows. MT5 debe seguir abierto y los tokens cTrader caducan periódicamente." },
    { title: "3. Sin Pine Script y sandbox Python limitado", sev: "Moderado–Alto", desc: 'Los scripts Pine no corren de forma nativa; las estrategias Python se limitan a <span class="mono-inline">pandas</span>, <span class="mono-inline">numpy</span> y <span class="mono-inline">math</span>.' },
    { title: "4. Avisos SmartScreen y núcleo cerrado", sev: "Moderado", desc: 'El <span class="mono-inline">.exe</span> independiente activa avisos SmartScreen y los módulos clave se distribuyen compilados (<span class="mono-inline">.pyd/.pyc</span>).' },
    { title: "5. Ecosistema de datos y social más reducido", sev: "Moderado", desc: "Menor cobertura de futuros y opciones internacionales que TradingView y sin feed social integrado." },
    { title: "6. Restricción de prueba en automatización", sev: "Nota Comercial", desc: "Gráficos siguen gratis, pero ejecución y cTrader/SimpleFX se bloquean tras 14 días. Backtester, Optuna y Bots 24/7 no están en la prueba." }
  ],
  f10: {
    kicker: "Sección 10 · Síntesis Final",
    h2: "10. Veredicto: Qué Plataforma Encaja con Cada Trader",
    tag: "Veredicto Final",
    footer_tag: "Síntesis de Decisión",
    p1: "QuantDeck no busca reemplazar la nube de TradingView ni infraestructura FIX institucional. Ocupa un nicho claro: una estación Windows local con multigráfica gratuita, Stepped-SL pre-armado y multi-broker sin cruce de órdenes.",
    p2: "Para scalpers en Windows, traders de Prop-Firm y quants que valoran backtesting Bid/Ask sin suscripciones, Free ($0) y Pro ($49) ofrecen gran apalancamiento. Usuarios de macOS, móvil o Pine Script seguirán mejor en TradingView."
  },
  tbl_verdict: {
    headers: ["Perfil de Trader", "Stack Recomendado", "Razón Objetiva"],
    rows: [
      { arch: "Scalper Prop-Firm y Multi-Broker (Windows)", stack: "QuantDeck Pro ($49)", hl: true, why: "Stepped-SL + Spread-Guard, auto-lote % riesgo, aislamiento MT5/cTrader/SFX y cuenta regresiva." },
      { arch: "Analista Price Action / SMC Multigráfico", stack: "QuantDeck Free ($0)", hl: true, why: "16–24 gráficos, 70+ herramientas, VWAP/Perfil de Volumen sin cuotas junto a MT5." },
      { arch: "Quant de Ticks y Creador de Bots No-Code", stack: "QuantDeck Premium ($199)", hl: true, why: "Backtest Bid/Ask vectorizado, Optuna, HMM/GARCH, News Guard 4 etapas y SDK IA (PC/VPS 24/7)." },
      { arch: "Swing Trader macOS / Móvil", stack: "TradingView / cTrader Mobile", hl: false, why: "Sincronización en la nube, apps nativas y alertas móviles pesan más." },
      { arch: "Usuario MQL5 / cBot de un solo broker", stack: "MT5 / cTrader Automate", hl: false, why: "VPS/nube del broker y marketplaces maduros evitan mantenimiento local." }
    ]
  },
  colophon: {
    src_title: "Fuentes y Base de Verificación",
    src_body: 'Basado en QuantDeck Master Blueprint, especificaciones v2.3.46 y v2.4.50, brief de precios, <span class="mono-inline">custom_indy.md</span> y <span class="mono-inline">custom_strategy.md</span>. Canales oficiales: GitHub (<span class="mono-inline">theoris/quantdeck</span>), Discord, YouTube (<span class="mono-inline">@QuantDeck</span>) y X (<span class="mono-inline">@theoris</span>).',
    disc_title: "Divulgación Analítica",
    disc_body: "QuantDeck Workstation es una herramienta de análisis, investigación y ejecución; ninguna arquitectura garantiza rentabilidad ni protege el capital apalancado contra deslizamiento o gaps."
  }
};
