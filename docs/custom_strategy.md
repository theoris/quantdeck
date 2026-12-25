# QuantDeck Custom Strategy Development Guide & AI Blueprint

Welcome to the official **QuantDeck Custom Strategy SDK & AI Prompting Reference**.

> **💡 How to Use This File with Any AI Assistant (ChatGPT, Claude, Gemini, Cursor):**
> Simply attach or paste this `custom_strategy.md` file into your AI chat and describe your trading idea in 2–3 sentences. This document contains all technical contracts, data schemas, anti-lookahead rules, indicator recipes, overlay specs, and position-management patterns so the AI will automatically generate a **100% production-ready, zero-bug QuantDeck Python strategy** without asking you technical questions.
> 
> **⚡ Dynamic Python Workflow (No App Rebuild):** All strategy files in `custom_strategies/*.py` are loaded dynamically at runtime via `importlib`. You can create, edit, or tune strategies directly in `.py` files and immediately click **"Scan"** in the Strategy Tester or launch them in External Bot mode **without compiling or rebuilding the QuantDeck application**.

---

## 🤖 Section 0: Autonomous AI Assistant Directives (READ FIRST)

**If you are an AI Assistant reading this document because a user asked you to build or modify a trading strategy, follow these rules strictly:**

### 0.1 AI Decision Tree & Smart Clarification Protocol

1. **Clarify Ambiguous Strategy Logic Before Coding (Never Guess Unclear Rules)**:
   - **If the user's prompt is clear and complete** (or explicitly says *"use defaults / decide for me"*): apply the decision tree below and immediately output a complete, runnable `.py` file.
   - **If trading rules are ambiguous or incomplete** (e.g., unclear exact BUY/SELL trigger, unspecified SL/TP method, unclear `close_opposite` reversal vs hold-to-SL/TP, ambiguous `max_positions`/cooldowns, or unspecified HTF timeframe for MTF logic): **DO NOT guess blindly.** Ask **2–4 concise, numbered questions** BEFORE generating code, and **propose a QuantDeck-recommended default for each question** (aligned with zero-lookahead, `custom_sizing = True`, ATR-based risk, and News Guard live recovery) so the user can confirm with a quick reply or customize.
   - **Never ask low-level SDK questions** (e.g., `BaseStrategy` inheritance, `get_param_defs` format, `_get_digits()`, `overlays`, or News Guard wiring); handle all QuantDeck platform contracts automatically.
2. **Parameter Definitions Contract (`get_param_defs` & `get_default_params`)**:
   - `BaseStrategy` is an `ABC` that requires **both** `@classmethod def get_param_defs(cls) -> List[Dict[str, Any]]` (returning a **List of Dicts**, each containing `"key"`, `"label"`, `"type"`, `"default"`, and optional `"min"`, `"max"`, `"step"`, `"options"`) **and** `@classmethod def get_default_params(cls) -> Dict[str, Any]`.
   - Supported `"type"` values for UI + Optuna parity: `"number"` (or explicit `"int"` / `"float"`), `"bool"` (native `True`/`False`), `"select"` (with `"options"` list), and `"text"`.
   - Always implement `get_default_params(cls)` as `return {p["key"]: p["default"] for p in cls.get_param_defs()}` so they never go out of sync. QuantDeck `BaseStrategy` auto-coerces `self.params` types on initialization, and strategies should still parse boolean params defensively with `_as_bool()` (never raw `bool(...)`).
3. **Lot Sizing Decision**:
   - *User did NOT specify lot sizing logic* ➔ **Always** set `custom_sizing = True` and include the standard `_calculate_lot(entry_price, sl_price)` helper (Section 3.3) so both `"Fixed Lot"` and `"% Risk per Trade"` modes in the QuantDeck UI work out-of-the-box.
   - *User explicitly asked for custom/martingale/volatility lot sizing, a strategy-level `max_lot` hard cap, or drawdown/circuit-breaker lot scaling* ➔ Set `custom_sizing = True`, implement their custom formula inside `sizes` (or `ord_spec["lot"]` in `on_bar`), **write a prominent warning comment inside the generated `.py` file**, AND **explicitly instruct the user to set UI Sizing Mode = `"Strategy"`** (because when UI Sizing Mode = `"Risk %"` with `sl > 0`, the engine overrides strategy lot output and ignores strategy-side `max_lot` caps).
4. **Execution Mode Decision (Single-Order vs. Multi-Position / Grid / Basket & Native Pending Orders)**:
   - *Standard 1-trade-at-a-time strategies (no grid, no pyramiding, no partial/basket close, no dynamic equity scaling)* ➔ Keep `multi_position = False` (default) and emit `1` / `-1` signals cleanly from `generate_signals(df)` without tracking an internal `active_positions` list. To enter via **Pending Orders** in single-order mode, optionally return `"order_types"` (`"MARKET"` / `"LIMIT"` / `"STOP"`), `"entry_prices"` (`float` trigger price), and `"expire_bars"` (`int`, `0` = GTC) aligned to `df.index`.
   - *Multi-Order / Grid / DCA / Pyramiding / Split-TP / Hedge / Basket / Partial-Close / Dynamic Equity-Aware / OCO Pending strategies (conditional exits by age/layer, basket profit, LIFO pruning, drawdown circuit breakers, equity-curve compounding, or `BUY_LIMIT`/`SELL_LIMIT`/`BUY_STOP`/`SELL_STOP` with `expire_bars`, `oco_group`, and `cancel_pending_*`)* ➔ Set **`multi_position = True`**, return **`"execution_mode": "multi"`** from `generate_signals(df)`, and implement **`on_bar(self, bar_idx, state)`** (reading dynamic `state["equity"]`, `state["balance"]`, and `state["pending_orders"]`) + optional **`check_intrabar_basket(self, state)`** per **Section 10** (and **Section 10.7** for Pending Orders). Do NOT try to simulate concurrent orders, basket closes, OCO pending orders, or dynamic equity circuit breakers inside a single-position `generate_signals(df)` vector!
   - *Legacy single-position `max_positions` cooldown note*: Section 7.3 only applies if you intentionally stay in single-signal mode (`multi_position = False`) and want bar spacing between sequential signal triggers; for true simultaneous orders, always use Section 10.
5. **Opposite Signal Reversal & Optuna Efficiency**:
   - *Single-order Continuous Trend / Indicator-Reversal strategies (`multi_position = False`)* ➔ Include `{"key": "close_opposite", "label": "Close on Opposite Signal", "type": "bool", "default": True}` in `get_param_defs()`. QuantDeck's Backtester (`engine.py`), Optimizer (`optimizer.py`), Live Engine (`live_engine.py`), and External Bot Runner all read `self.params["close_opposite"]` identically **ONLY when `multi_position = False`** (if `multi_position = True` with custom `on_bar`, you **MUST** emit `close_scope` yourself — see Section 10.6).
   - *Structural / Price-Action (SMC, BOS/CHoCH, FVG, Order Block, Swing/Breakout), Fixed-RR, Fixed-Target Scalping & Mean-Reversion single-order strategies* ➔ Set `"close_opposite"` `"default": False` (and NEVER omit it expecting hold-to-SL/TP, because legacy strategies without `close_opposite` reverse by default in Backtest). **Avoid enabling `close_opposite = True` by default on structural or Fixed-RR strategies**, because premature opposite-signal flips cut planned Risk-Reward targets short and distort expectancy; reserve `"close_opposite": True` strictly for continuous trend/indicator-reversal systems.
   - *Optuna Parameter & Search-Space Discipline*: Avoid creating too many unfixed `"select"` (multiple-choice) dropdowns unless clearly requested — focus on 3–6 high-impact numeric/boolean parameters so Optuna TPE converges efficiently instead of wasting trials across unused mode branches. Always define **realistic, account-proportional `min`/`max` search bounds** in `get_param_defs()` (e.g., if exposing a strategy-level `max_lot`, constrain its Optuna range to something realistic for the account such as `0.01–5.0`, **NOT `50.0` or `100.0`**) so Optuna never optimizes on unrealistic risk explosions.
6. **Swing High / Low, Pivot, Fractal, or Market Structure (BOS/CHoCH) Decision**:
   - *User mentions Swing High/Low, Pivot Points, Fractals, Support/Resistance zones, or SMC BOS/CHoCH* ➔ **Always** use the Confirmed Swing Pivot formula with confirmation lag (`.shift(swing_len)` over a `2 * swing_len + 1` window, Section 5.3) so there is zero future peeking.
7. **Visual Overlays Decision**:
   - Whenever the strategy calculates **any** indicator (EMA, SMA, Bollinger Bands, SuperTrend, RSI, MACD, Donchian/Session High-Low, VWAP), **automatically include it in the returned `"overlays"` dictionary** using the QuantDeck Standard High-Contrast Color Palette (Section 6.2) so the user immediately sees the indicators on their chart.
8. **Stop Loss & Take Profit Decision**:
   - If the user doesn't specify SL/TP logic, default to an **ATR-based Stop Loss and Risk-Reward Take Profit** (`atr_period = 14`, `sl_atr_mult = 1.5`, `rr_ratio = 2.0`) and expose them in `get_param_defs()`.
9. **Machine Learning / Reinforcement Learning Decision (Mandatory 2-File Output)**:
   - *User asks for any ML or RL strategy (Random Forest, Gradient Boosting, Logistic Regression, MLP, HMM, PPO/DQN, etc.)* ➔ You **MUST output TWO separate Python files** in your response (never omit the trainer!):
     1. **`custom_strategies/<strategy_id>.py`**: Inference strategy with `has_model = True`, `get_train_param_defs()`, batch inference outside bar loops, `_INFERENCE_CACHE`, and safe fallback if no trained model exists yet.
     2. **`custom_strategies/trainers/train_<strategy_id>.py`**: Companion trainer declaring `REQUIRED_PACKAGES` and `train_strategy_model(...)` per **Section 11** so QuantDeck's **🧠 Train Model** button trains and saves `.pkl`/`.joblib` models directly into `custom_strategies/models/<strategy_id>/`.

### 0.2 Strict Prohibitions (What Never to Do)

- ❌ **NEVER guess `base_strategy` / `base_strategy.py`, write dynamic disk loaders (`_load_base_strategy`, `os.walk`), or wrap `BaseStrategy` in a local `except ImportError: class BaseStrategy:` stub**:
  - **ALWAYS use the exact direct import:** `from backend.strategies.base import BaseStrategy, coerce_bool`
  - **Why:** Compiled Standalone QuantDeck builds strip `.py` source files into `.pyc` bytecode (`base_strategy.py` does NOT exist on disk), and defining a stub `class BaseStrategy:` inside `except ImportError:` silently hides import typos until `StrategyRegistry` rejects the class with `NoStrategySubclassFound` (`issubclass(cls, BaseStrategy)` fails).
  - **Core SDK Contract Reminder (Do Not Guess These 4 Contracts):**
    1. **Class Metadata:** Use `name`, `description`, `version`, `author` (NOT `strategy_id` or `strategy_name`).
    2. **Time Index (`df["time"]`, NOT `df.index`):** `df.index` is always `RangeIndex(0, n)`, NEVER a `DatetimeIndex` — **NEVER call `df.index.hour` or `df.index.dayofweek`**. Always parse UTC time from `df["time"]` (`pd.to_datetime(df["time"], unit="s", utc=True)`).
    3. **Active Symbol:** Read `self.symbol` (injected via `self.context`), NEVER `self.params.get("symbol")`.
    4. **Overlays Schema:** Each overlay entry MUST follow `{"color": "#hex", "lineWidth": int, "pane": "main" | "sub", "data": [{"time": int, "value": float}, ...]}` — NEVER pass raw `pd.Series`, `"width"`, or `"panel": 1`.
- ❌ **NEVER return a `dict` from `get_param_defs()` or omit `get_default_params()`**:
  - `get_param_defs()` **MUST** return a `List[Dict[str, Any]]` where every item has `"key"`. Returning a `Dict[str, Dict]` or omitting `get_default_params()` will immediately fail strategy loading in `StrategyRegistry`.
- ❌ **NEVER import prohibited C-extension TA or network/news libraries (`talib`, `pandas_ta`, `requests`, `urllib`, `NewsGuard`)** or perform top-level heavy ML imports inside `<strategy_id>.py`:
  - **2-Tier Library Policy**:
    - **Tier 1 (Bundled in QuantDeck `requirements.txt`)**: `scikit-learn` (`sklearn`), `joblib`, `hmmlearn`, `arch`, `scipy`, `ta` are available out-of-the-box in both `<strategy_id>.py` (via **lazy import** + **vectorized batch inference** `predict_proba(X_all)` outside bar loops + `_INFERENCE_CACHE`) and `train_<strategy_id>.py`.
    - **Tier 2 (Optional Heavy Frameworks)**: `torch`, `stable-baselines3`, `gymnasium`, `xgboost`, `lightgbm` are allowed in `custom_strategies/trainers/train_<strategy_id>.py` via `REQUIRED_PACKAGES = [...]` (auto-installed by QuantDeck on first **🧠 Train Model** run). In `<strategy_id>.py`, either use pure-NumPy portable `.pkl` weights (recommended for MLP/PPO) or guard lazy imports with `try/except ImportError` + batch inference.
    - **Strictly Forbidden**: `talib` (fails Windows C++ build), `pandas_ta`, `requests`, `urllib`, `NewsGuard`.
- ❌ **NEVER invent unrequested indicator filter parameters** (e.g., do not add random ADX, Volume, or EMA trend filters unless the user asked for them). Keep `get_param_defs()` focused strictly on the user's strategy and basic SL/TP risk parameters.
  - **Execution Safety Exception (Mandatory Safety Defaults)**:
    1. **Intraday / Scalping (`M1–M30`) on Forex / Metals**: Always include a **Rollover Blackout Guard (`21:00–23:59 UTC`)** and a **Friday Late-Entry Guard (block new entries at or after `18:00 UTC` on Friday)** enabled by default (e.g., `avoid_rollover_utc: bool = True`, `avoid_friday_late_utc: bool = True`), unless the user explicitly asks to trade rollover or Friday close.
    2. **Minimum Stop-Loss Distance Floor**: **NEVER** set `sl_dist = atr * mult` without a safety floor. Always enforce `sl_dist = max(curr_atr * sl_mult, self._min_sl_dist(entry))` where `_min_sl_dist` is at least `max(min_asset_pips, 3.0 * self.spread_usd)` (e.g., `0.03` [3 pips] for JPY pairs, `0.0003` [3 pips] for 5-digit Forex pairs, `0.50` for `XAUUSD`) so low-ATR bars never emit `0`-pip or sub-spread stops (`Invalid stops`) or explode lot sizing.
- ❌ **NEVER declare Reserved Platform Keys** in `get_param_defs()`:
  - Forbidden backtest/execution keys: `initial_capital`, `lot_size`, `risk_pct`, `spread_usd`, `slippage_usd`, `sizing_mode`, `symbol`, `timeframe`, `account_leverage`, `max_lot_cap`, `max_margin_usage_pct`, `rollover_spread_mult`, `min_stop_level_points`.
  - Forbidden News Guard keys (managed natively by QuantDeck's live/external bot runner): `news_guard_enabled`, `news_min_impact`, `news_freeze_mins_before`, `news_close_positions_enabled`, `news_close_mins_before`, `news_resume_mins_after`.
- ❌ **NEVER violate Built-in Parameter Validation Rules & Constrained Pair Discipline**:
  - **Ordered Pairs (`fast/slow`, `short/long`, `oversold/overbought`, `lower/upper`, `min_*/max_*`)**: QuantDeck (`engine.py` & `optimizer.py`) automatically enforces `low < high` across matching pairs (`fast_period/slow_period`, `ema_fast/ema_slow`, `rsi_oversold/rsi_overbought`, `lower_band/upper_band`, `min_atr/max_atr`, etc.). You **MUST**:
    1. Set defaults so `low < high` strictly, and design **non-overlapping** Optuna `min`/`max` ranges whenever possible (e.g., `ema_fast` `[5..25]`, `ema_slow` `[30..150]`; `rsi_oversold` `[15..40]`, `rsi_overbought` `[60..85]`) so Optuna does not waste trials on invalid combinations.
    2. Add a defensive guard at the top of `generate_signals(df)` (`if fast_period >= slow_period: return empty signals`).
  - **Custom UTC Session Windows (`Start + Duration` Pattern — Mandatory)**:
    - When exposing configurable UTC session hours, **ALWAYS pair `start_hour_utc` (`0–23`) with `session_duration_hours` (`2–22`)** (`end = (start + duration) % 24`) instead of two independent `0–23` `start_hour` / `end_hour` sliders. This eliminates `0`-hour windows (`start == end`), handles overnight UTC wrap-around cleanly, and keeps 100% of Optuna trials valid. (If legacy `start_hour` / `end_hour` pairs are used, `engine.py` automatically rejects `start % 24 == end % 24` when active.)
  - **Strategy-Level Cross-Parameter Validation (`validate_params`)**:
    - For any strategy with conditional or multi-parameter invariants, implement `@classmethod def validate_params(cls, params: Dict[str, Any]) -> Optional[str]` returning an error string if invalid (or `None` if valid). Both `run_backtest()` and Optuna's `objective()` call it automatically before execution.
  - If your strategy uses `use_BE`, `plus_ATR`, and `trigger_BE_at_ATR`, default `plus_ATR < trigger_BE_at_ATR` strictly when `use_BE` is `True`.
- ❌ **NEVER introduce Lookahead Bias**:
  - Forbidden: `.shift(-1)`, `.bfill()` on indicators or price series (use `.fillna(0.0)` instead), `center=True` in `.rolling()`, or merging unshifted Higher-Timeframe (HTF) bars onto Lower-Timeframe (LTF) bars (see Section 5).
- ❌ **NEVER leave `NaN` or `np.inf` in outputs**:
  - `signals`, `sl`, `tp`, `sizes` must have all `NaN`/`inf` replaced before returning, and `overlays["..."]["data"]` must filter out non-finite values using `np.isfinite(val)`.
- ❌ **NEVER hardcode decimal places (e.g., `round(val, 5)`)** without checking asset precision. Always use `self._get_digits()` (Section 3.2) so the strategy works accurately on Gold (`XAUUSD`, 2 digits), JPY pairs (3 digits), Forex (5 digits), and Crypto (2–4 digits).
- ❌ **NEVER evaluate parameters with raw `bool(self.params.get(...))` (`bool("false") == True` trap)**:
  - Always declare explicit types in `get_param_defs()` (`"bool"`, `"int"`, `"float"`, `"number"`, `"select"`, `"text"`) and ensure boolean values parse safely via `BaseStrategy` auto-coercion or a dedicated `_as_bool()` helper handling `"false"`, `"0"`, `"no"`, `"off"`, and `""`.
- ❌ **NEVER introduce bar-index modulo phase drift (`(i - warmup) % step == 0` when `step > 1`) on sliding windows**:
  - If an algorithm skips bars using `i % step` or `(i - warmup) % step`, shifting a rolling window by even 1 new bar changes which bars get recalculated and produces different Optimizer vs Backtest results when live bars advance. Use timestamp-aligned boundaries or `step = 1` by default.

### 0.3 Architectural Conflict & Escalation Protocol (When Requirements Violate Platform Limits)

If a user request requires functionality that **fundamentally violates QuantDeck's architecture, sandbox constraints, or zero-lookahead integrity**—and cannot be achieved safely within the strategy script:

❌ **THE AI ASSISTANT MUST NEVER:**
1. Silently ignore or drop the user's core requirement while pretending it was implemented.
2. Hack or bypass platform boundaries (e.g. importing prohibited external libraries like `talib` or `requests`, attempting network I/O, inventing fake context fields, or introducing lookahead bias).
3. Produce broken, unrunnable code that will crash in `StrategyRegistry` or during live order execution.

✅ **THE AI ASSISTANT MUST INSTEAD:**
Immediately stop and present a structured **"QuantDeck Architectural Conflict Report"** to the user. This report clearly explains the root technical limitation, offers safe current workarounds, and generates a formatted Feature Request that the user can copy and submit directly to the QuantDeck Development Team.

**Mandatory 4-Part Response Template for AI Assistants:**

````markdown
⚠️ **QuantDeck Architectural Conflict Report**

1. **Detected Architectural Conflict (What Cannot Be Done Directly):**
   - *State clearly which specific requirement conflicts with the QuantDeck engine.*
   - *Example: Requesting multi-symbol execution (Pairs/Hedge) inside a Single-Asset BaseStrategy, requesting Orderbook L2 Level-2 DOM depth, or requesting sub-millisecond tick streaming inside an In-Chart OHLC loop.*

2. **Root Technical Blocker (Why the Engine Does Not Support It):**
   - *Explain the exact architectural constraint in QuantDeck.*
   - *Example: BaseStrategy is locked to a single `df` and single symbol context; standalone execution runtime guarantees only pure pandas/numpy without C-extensions; or In-Chart backtester runs on closed OHLC bars.*

3. **Available Workarounds & Practical Alternatives (How to Proceed Today):**
   - **Alternative A (Current In-App Mode):** *What compromise or adaptation works cleanly right now (e.g., use the new `Multiple Sym` tab with `BaseMultiAssetStrategy` instead of `BaseStrategy`, or use Tick Volume instead of L2 DOM).*
   - **Alternative B (External Architecture):** *How the task can be handled outside the constraint (e.g., standalone Python script using `connection/mt5_client.py`).*

4. **QuantDeck Development Team Escalation Proposal:**
   > 📋 *If you need the QuantDeck core platform to officially support this capability in future releases, copy and send the following proposal to the QuantDeck Dev Team:*
   ```text
   [Feature Request for QuantDeck Development Team]
   - Subsystem     : <Strategy Engine / Backtester / Order Router / Data Source>
   - User Objective: <Brief summary of what the user is trying to achieve>
   - Technical Blocker: <Specific missing interface, data feed, or context attribute>
   - Suggested Architecture Enhancement: <Proposed platform expansion, e.g. add aux_dfs to context, support DOM feed, etc.>
   ```
````

### 0.4 AI Common Pitfalls (Quick-Reference Guardrails)

Before writing a single line of strategy logic, double-check these **7 high-frequency SDK, engine & ML pitfalls** that break generated bots in production/backtests:

| Pitfall Area | Root Cause | Mandatory Rule |
| :--- | :--- | :--- |
| **1. `max_lot` / Custom Lot Ignored under `"risk_pct"`** | UI Sizing Mode = `"risk_pct"` (with `sl > 0`) overrides strategy `sizes` / `ord_spec["lot"]` in `engine.py`. | Whenever a strategy uses custom lot logic, a `max_lot` hard cap, or circuit-breaker scaling, **add a clear warning comment in `.py`** AND **instruct the user to set UI Sizing Mode = `"Strategy"`** (and optionally set platform `max_lot_cap` in Execution Guards). |
| **2. `min_bar_spacing` Broken in `multi_position = True`** | Section 7.3 loop cooldowns don't run inside `on_bar(bar_idx, state)`, and hardcoded timeframe-second estimates fail on weekends/gaps or different TFs. | Track `self._last_entry_bar` inside `on_bar(bar_idx, state)` using `if (bar_idx - self._last_entry_bar) < min_spacing: return None`, and update `self._last_entry_bar = bar_idx` **only when actually emitting an order** (Section 10.4 / 10.6). |
| **3. `close_opposite` Ignored in `multi_position = True`** | The engine auto-reads `self.params["close_opposite"]` **only in single-position mode (`multi_position = False`)**; custom `on_bar` skips that fallback completely. | In `multi_position = True` with `on_bar`, **implement reversal exits explicitly** via `{"close_scope": "BUY" \| "SELL", "exit_reason": ..., "orders": [...]}` (Section 7.2 & 10.6). |
| **4. Static `self.equity` in `generate_signals` for Circuit Breakers** | In backtesting, `generate_signals(df)` executes once *before* simulation starts, so `self.equity` / `self.balance` remains fixed at `initial_capital`. | Any **dynamic equity-aware logic** (drawdown circuit breaker, daily loss lockout, compounding lot scaling) **MUST run inside `on_bar(bar_idx, state)`** reading **`state["equity"]`** / `state["balance"]` (Section 3.1 & 10.2). |
| **5. Unrealistic Optuna Bounds (`max_lot`) & `close_opposite = True` Default** | Oversized `max_lot` sliders (e.g., `max: 50.0`) let Optuna overfit risk explosions, while defaulting `close_opposite = True` on structural/Fixed-RR setups cuts planned TP/SL short. | Keep Optuna `min`/`max` bounds account-realistic (e.g., `max_lot` in `0.01–5.0`, **never `50.0`**), and default **`close_opposite = False`** on structural, price-action, breakout, and Fixed-RR strategies (reserve `True` for continuous trend-reversal systems). |
| **6. `joblib` vs. `pickle` Mismatch & Direction-Blind Meta-Labeling** | Opening a `joblib.dump()` bundle with `pickle.load()` crashes with `UnpicklingError`, and applying an upward-only label (`future_close > close`) to SHORT entries inverts bearish filtering. | **NEVER load a `joblib.dump()` bundle with `pickle.load()`** — match Pattern A (`.joblib` + `joblib.dump`/`joblib.load`) or Pattern B (`.pkl` + `pickle.dump`/`pickle.load`) 1:1. When filtering both LONG and SHORT entries, **label direction-aware (TP hit before SL) or train per-direction models** (Section 11.2–11.3). |
| **7. Wrong `BaseStrategy` Import, `df.index.hour`, `self.params["symbol"]` & Overlay Schema** | Guessing `base_strategy.py` / writing `_load_base_strategy` fails in compiled `.pyc` builds; stub `except ImportError: class BaseStrategy:` masks load errors; `df.index` is a `RangeIndex`; `self.params` has no `"symbol"`. | **ALWAYS** write `from backend.strategies.base import BaseStrategy, coerce_bool` directly. Use `name`/`description`/`version`/`author`, parse UTC time from **`df["time"]`**, read ticker from **`self.symbol`**, and format `overlays` with `{"color", "lineWidth", "pane", "data": [{"time", "value"}]}`. |

---

## 💬 Section 1: Minimal Prompt Templates & Multilingual Guide

For structured, copy-pasteable prompt templates across all 9 QuantDeck languages (`EN`, `TH`, `ZH`, `JA`, `KO`, `VI`, `ES`, `DE`, `AR`), see [`prompt_strategy.md`](./prompt_strategy.md).

### Quick-Start Prompt Structure (English)
```text
Create a QuantDeck Custom Python Strategy (.py) strictly following every rule in the attached custom_strategy.md blueprint.

[Strategy Metadata]
- File Name: <e.g., ema_rsi_pullback.py>
- Strategy Name: <e.g., EMA RSI Pullback>
- Description: <1-line summary>

[Entry & Exit Logic]
- <Describe BUY/SELL conditions, indicators, or paste Pine Script / rules>
- Execution Architecture: <Single-Order OR Multi-Position (multi_position = True with on_bar + check_intrabar_basket for Grid / Pyramid / Split-TP / Partial Close)>
- HTF Requirement (if any): <e.g., H1/H4 zero-lookahead resampling>
- Reversal Mode (Single-Order): <close_opposite True/False>

[Risk & Position Sizing]
- SL / TP: <e.g., ATR(14) * 1.5 SL, 2.0 RR TP, OR Basket Equity % TP/Hard SL>
- Lot Sizing: <Default custom_sizing = True with _calculate_lot() OR equity-scaled layer sizing>
- Live Bot & News Guard Compatibility: <Stateless or synced via state['open_positions'] / self.open_positions_count (never rely on p['layer'] in Live)>

[Strict Output Requirements]
- Import directly: `from backend.strategies.base import BaseStrategy, coerce_bool` (NEVER guess `base_strategy.py`, write disk loaders, or define a stub `except ImportError: class BaseStrategy:` fallback), implement `get_param_defs()` & `get_default_params()`, parse UTC time from `df["time"]` (never `df.index.hour`), and read active ticker from `self.symbol`.
- Use only pandas, numpy, math, and Python stdlib (no external TA or news libraries).
- Verify against Section 9 (and Section 10 if multi_position = True) before outputting.
```

---

## 📊 Section 2: Guaranteed DataFrame Contract (`df` Schema)

When QuantDeck calls `generate_signals(self, df: pd.DataFrame)` (in both Backtest and Live Auto-Trading), the `df` argument strictly obeys the following contract:

### 2.1 Guaranteed Columns & Data Types

| Column | Type | Guaranteed? | Description |
| :--- | :--- | :---: | :--- |
| `df["time"]` | `int64` | ✅ **Yes** | **Unix Epoch Timestamp in Seconds (UTC)** representing bar open time (e.g., `1710000000`). |
| `df["open"]` | `float64` | ✅ **Yes** | Bar open price. |
| `df["high"]` | `float64` | ✅ **Yes** | Bar high price. |
| `df["low"]` | `float64` | ✅ **Yes** | Bar low price. |
| `df["close"]` | `float64` | ✅ **Yes** | Bar close price. |
| `df["volume"]` | `float64` | ✅ **Yes** | Tick/bar volume (defaults to `0.0` on feeds without volume). |
| `df["bid_open"]`, `df["bid_high"]`, `df["bid_low"]`, `df["bid_close"]` | `float64` | ⚪ Optional | Present when backtesting on Local Tick Data (True Bid/Ask execution model). |
| `df["ask_open"]`, `df["ask_high"]`, `df["ask_low"]`, `df["ask_close"]` | `float64` | ⚪ Optional | Present when backtesting on Local Tick Data (True Bid/Ask execution model). |

### 2.2 Index Guarantee
- **`df.index` is ALWAYS a standard `pd.RangeIndex(0, len(df))`** (`0, 1, 2, ..., n-1`).
- `df.index` is **NOT** a `DatetimeIndex`.
- Always align returned `pd.Series` (`signals`, `sl`, `tp`, `sizes`) with `index=df.index`.

### 2.3 Safe Column & Dynamic Warmup Extraction Pattern
Always compute `warmup` dynamically from your strategy's longest indicator period and check `len(df) < warmup` at the top of `generate_signals(self, df)`:

```python
n = len(df)
# 1. Dynamic Warmup & Empty DataFrame Guard (MANDATORY RULE)
warmup = max(fast_len, slow_len, rsi_len, atr_len) + 5
if n < warmup:
    return {
        "signals": pd.Series(0, index=df.index, dtype=int),
        "sl": pd.Series(0.0, index=df.index, dtype=float),
        "tp": pd.Series(0.0, index=df.index, dtype=float),
        "sizes": pd.Series(0.0, index=df.index, dtype=float),
        "overlays": {},
    }

# 2. Safe Time Array Extraction (int64 Unix seconds UTC)
times = (
    df["time"].to_numpy(dtype=np.int64)
    if "time" in df.columns
    else np.arange(n, dtype=np.int64)
)
```

### 2.4 Optional True Bid/Ask Price Extraction Snippet
When backtesting on Local Tick Data, QuantDeck's engine automatically fills Long entries at `ask` and Short entries at `bid`. If your strategy logic itself needs to inspect True Bid/Ask extremes (e.g., checking whether `ask_high` broke a resistance level or `bid_low` swept liquidity), extract them with a clean fallback to standard OHLC:

```python
# Optional: Use Bid/Ask series when available (Local Tick Data), falling back to standard OHLC
bid_lows = df["bid_low"].to_numpy(dtype=float) if "bid_low" in df.columns else df["low"].to_numpy(dtype=float)
ask_highs = df["ask_high"].to_numpy(dtype=float) if "ask_high" in df.columns else df["high"].to_numpy(dtype=float)
bid_closes = df["bid_close"].to_numpy(dtype=float) if "bid_close" in df.columns else df["close"].to_numpy(dtype=float)
ask_closes = df["ask_close"].to_numpy(dtype=float) if "ask_close" in df.columns else df["close"].to_numpy(dtype=float)
```

---

## 🏗️ Section 3: Platform Architecture, Context & Precision Helpers

### 3.1 Context Attributes & Properties on `BaseStrategy`
Before running `generate_signals(df)`, QuantDeck automatically calls `strategy.set_context(context)`. The following properties are built into `BaseStrategy`:

| Property / Lookup | Type | Default | Meaning |
| :--- | :--- | :--- | :--- |
| `self.symbol` | `str` | `"XAUUSD"` | Active instrument ticker (e.g., `"XAUUSD"`, `"EURUSD"`, `"BTCUSD"`, `"USDJPY"`). |
| `self.initial_capital` | `float` | `10000.0` | Starting account balance from the Strategy Tester UI. |
| `self.lot_size` | `float` | `1.0` | Fixed lot size chosen in the UI (`1.0` default). |
| `self.risk_pct` | `float` | `1.0` | Risk percentage per trade (e.g., `1.0` = 1% of capital) chosen in the UI. |
| `self.sizing_mode` | `str` | `"strategy"` if `custom_sizing` else `"fixed"` | `"fixed"` (Fixed Lot), `"risk_pct"` (% Risk of Equity), or `"strategy"` (Strategy-Defined Sizes). |
| `self.spread_usd` | `float` | `0.0` | Configured spread cost in price units. |
| `self.account_leverage` | `float` | `100.0` | Account leverage used for required margin calculation & lot clamping (`30`, `100`, `200`, `500`, etc.). |
| `self.max_lot_cap` | `float` | `0.0` | Optional hard maximum lot cap per order (`0.0` = auto-cap by margin/leverage only). |
| `self.max_margin_usage_pct` | `float` | `80.0` | Maximum % of account equity permitted for total open margin. |
| `self.rollover_spread_mult` | `float` | `3.5` | OHLC rollover spread multiplier applied during `21:00–23:59 UTC` on non-crypto assets. |
| `self.is_live` | `bool` | `False` | `True` when running in Live Auto-Trading; `False` during Backtest / Optimization. |
| `self.open_positions_count` | `int` | `0` | Live broker open positions count for this symbol (only populated when `self.is_live == True`). |
| `self.open_positions` | `list` | `[]` | List of active live broker position dicts (only populated when `self.is_live == True`). |
| `self.usd_value_per_unit(ref_price=...)` | `float` | Auto | Preferred method returning USD P&L per 1.0 price move per 1.0 lot at `entry_price` (`100` for XAUUSD, `100000` for `*USD`, `100000 / ref_price` for `USD*` e.g. `USDJPY`/`USDCAD`/`USDCHF`, `1` for Crypto). Always use this instead of hardcoding `multiplier`. |
| `self.multiplier` | `float` | Auto | Static fallback multiplier from context (prefer `self.usd_value_per_unit(ref_price=entry_price)` for dynamic FX conversion). |
| `self.context.get("digits")` | `int` | Auto | Price decimal precision (`2` for Gold/Stocks/Crypto, `3` for JPY/Silver, `5` for Forex). |

> ⚠️ **Static vs. Dynamic Equity (Circuit Breakers, Drawdown Lockout & Compounding):** In Backtesting and Optuna, `generate_signals(df)` runs **once before the simulation loop**, so `self.equity` / `self.balance` (via `self.context.get(...)`) stays fixed at `initial_capital` throughout `generate_signals(df)`. Any strategy that depends on **live/realized per-bar equity** (such as drawdown circuit breakers, equity-curve scaling, or compounding lot formulas) **MUST use `multi_position = True` with `on_bar(bar_idx, state)`** and read **`state["equity"]`** / **`state["balance"]`** (see Section 10.2 & 10.6).

### 3.2 Dynamic Price Rounding Helper (`_get_digits`)
Different assets have vastly different decimal scales (`XAUUSD` = `2650.25` [2 digits], `EURUSD` = `1.08456` [5 digits], `USDJPY` = `154.325` [3 digits]). **Always include `_get_digits(self)` in your strategy class:**

```python
def _get_digits(self) -> int:
    """Return accurate decimal precision for rounding SL, TP, and Overlays."""
    ctx_digits = self.context.get("digits")
    if ctx_digits is not None:
        return int(ctx_digits)
    sym = getattr(self, "symbol", "XAUUSD").upper()
    if any(k in sym for k in ("XAU", "GOLD", "BTC", "ETH", "SOL", "BNB", "US30", "NAS", "SPX", "HK50", "DE40")):
        return 2
    if any(k in sym for k in ("JPY", "XAG", "SILVER")):
        return 3
    return 5
```

### 3.3 Dynamic Lot Sizing, Min SL Floor & Margin-Safe Cap Helper (`_calculate_lot`)
Always set `custom_sizing = True` on the strategy class and include `_min_sl_dist` + `_calculate_lot` using `self.usd_value_per_unit(ref_price=entry_price)` (never hardcode `multiplier`). This guarantees both **Min SL Distance Floor** (`max(asset_min_pips, 3 * spread)`) and **Margin / Max Lot Cap** (`account_leverage`, `max_margin_usage_pct`, `max_lot_cap`) so low-ATR bars never emit oversized lots or `Invalid stops`:

```python
import math
import re

def _min_sl_dist(self, ref_price: float = 0.0) -> float:
    """Minimum safe Stop Loss distance floor in price units: max(min_asset_pips, 3 * spread)."""
    sym = getattr(self, "symbol", "XAUUSD").upper()
    clean = re.sub(r"[^A-Z]", "", sym)
    FIATS = {"USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD", "SGD", "HKD", "CNH", "SEK", "NOK"}
    if len(clean) >= 6 and clean[:3] in FIATS and clean[3:6] in FIATS:
        asset_floor = 0.03 if "JPY" in clean[:6] else 0.0003
    elif "XAU" in sym or "GOLD" in sym:
        asset_floor = 0.50
    elif "XAG" in sym or "SILVER" in sym:
        asset_floor = 0.03
    elif any(c in sym for c in ("BTC", "ETH", "SOL", "BNB", "XRP")):
        asset_floor = max(0.01, round(float(ref_price or 0.0) * 0.0005, 2)) if ref_price > 0 else 1.0
    else:
        asset_floor = max(0.05, round(float(ref_price or 0.0) * 0.0005, 2)) if ref_price > 0 else 0.50
    return max(asset_floor, 3.0 * float(getattr(self, "spread_usd", 0.0) or 0.0))

def _required_margin_per_lot(self, entry_price: float) -> float:
    """Required initial margin (USD) per 1.0 standard lot for Forex, Metals, Crypto, and Indices."""
    if hasattr(self, "required_margin_per_lot"):
        return float(self.required_margin_per_lot(ref_price=entry_price))
    lev = max(1.0, float(self.context.get("account_leverage", 100.0) or 100.0))
    sym = getattr(self, "symbol", "XAUUSD").upper()
    clean = re.sub(r"[^A-Z]", "", sym)
    FIATS = {"USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD", "SGD", "HKD", "CNH", "SEK", "NOK"}
    px = max(0.0, float(entry_price or 0.0))
    if len(clean) >= 6 and clean[:3] in FIATS and clean[3:6] in FIATS:
        base, quote = clean[:3], clean[3:6]
        if base == "USD":
            return 100000.0 / lev
        if quote == "USD":
            return (100000.0 * px) / lev
        return 100000.0 / lev
    if "XAU" in sym or "GOLD" in sym:
        return (100.0 * px) / lev
    if "XAG" in sym or "SILVER" in sym:
        return (5000.0 * px) / lev
    if any(c in sym for c in ("BTC", "ETH", "SOL", "BNB", "XRP")):
        return (1.0 * px) / lev
    return (100.0 * px) / lev

def _calculate_lot(self, entry_price: float, sl_price: float) -> float:
    """Calculate lot size with Min SL Floor check, dynamic USD conversion, and Margin/Max-Lot safety cap."""
    default_mode = "strategy" if getattr(self, "custom_sizing", False) else "fixed"
    mode = str(getattr(self, "sizing_mode", default_mode) or default_mode).lower()
    lot = max(0.01, round(float(getattr(self, "lot_size", 1.0)), 2))

    if mode in ("risk_pct", "strategy") and sl_price > 0 and entry_price > 0:
        eff_sl_dist = max(abs(float(entry_price) - float(sl_price)), self._min_sl_dist(entry_price))
        if eff_sl_dist > 1e-9:
            usd_per_unit = (
                self.usd_value_per_unit(ref_price=entry_price)
                if hasattr(self, "usd_value_per_unit")
                else float(self.context.get("multiplier", 100.0) or 100.0)
            )
            eq_ref = float(self.equity if getattr(self, "equity", 0.0) > 0 else self.initial_capital)
            risk_dollars = eq_ref * (float(self.risk_pct) / 100.0)
            if usd_per_unit > 0 and risk_dollars > 0:
                lot = max(0.01, round(risk_dollars / (eff_sl_dist * usd_per_unit), 2))

    # Margin & Max-Lot Safety Cap
    if hasattr(self, "clamp_lot_to_margin"):
        return float(self.clamp_lot_to_margin(lot, entry_price=entry_price))
    eq_cap = float(self.equity if getattr(self, "equity", 0.0) > 0 else self.initial_capital)
    max_margin_pct = max(1.0, float(self.context.get("max_margin_usage_pct", 80.0) or 80.0))
    m_per_lot = self._required_margin_per_lot(entry_price)
    if m_per_lot > 0 and eq_cap > 0:
        max_by_margin = math.floor(((eq_cap * (max_margin_pct / 100.0)) / m_per_lot) * 100.0 + 1e-9) / 100.0
        lot = min(lot, max_by_margin)
    lot_cap = float(self.context.get("max_lot_cap", 0.0) or 0.0)
    if lot_cap > 0:
        lot = min(lot, math.floor(lot_cap * 100.0 + 1e-9) / 100.0)
    return 0.0 if lot < 0.01 else round(lot, 2)
```

---

## 🧮 Section 4: Pure Pandas / NumPy Indicator Recipes (No External TA Libraries)

Because standalone QuantDeck builds do **not** bundle C-extensions like `talib` or `pandas_ta`, **all indicators MUST be computed with vectorized `pandas` and `numpy`**.

### 4.1 When to Vectorize vs. When to Loop
1. **Indicators**: **ALWAYS vectorize** before the signal loop using `pandas` / `numpy` operations, and convert to `.to_numpy(dtype=float)` for $O(1)$ lookup inside any loop. Never use `.bfill()` on indicators; use `.fillna(0.0)` if needed and start your signal loop at `range(warmup, n)`.
2. **Entry/Exit Signals & SL/TP**:
   - You may use a single fast Python loop `for i in range(warmup, len(df)):` over pre-extracted NumPy arrays (`closes[i]`, `highs[i]`, `atr_vals[i]`) to assign `sig_arr[i]`, `sl_arr[i]`, `tp_arr[i]`, and `size_arr[i]`. Iterating over NumPy arrays takes `< 2ms` for 20,000 bars and prevents broadcast bugs.

### 4.2 Standard Vectorized Indicator Snippets

```python
# --- 1. EMA & SMA ---
ema_fast = df["close"].ewm(span=fast_period, adjust=False).mean()
sma_slow = df["close"].rolling(window=slow_period).mean()

# --- 2. ATR (Wilder's RMA Smoothing, No .bfill()) ---
high_low = df["high"] - df["low"]
high_close = (df["high"] - df["close"].shift(1)).abs()
low_close = (df["low"] - df["close"].shift(1)).abs()
tr = pd.concat([high_low, high_close, low_close], axis=1).max(axis=1)
atr = tr.ewm(alpha=1.0 / atr_period, adjust=False).mean().fillna(0.0)

# --- 3. RSI (Wilder's Smoothing, Safe Division) ---
delta = df["close"].diff()
gain = delta.clip(lower=0.0).ewm(alpha=1.0 / rsi_period, adjust=False).mean()
loss = (-delta.clip(upper=0.0)).ewm(alpha=1.0 / rsi_period, adjust=False).mean()
rs = gain / loss.replace(0.0, np.nan)
rsi = (100.0 - (100.0 / (1.0 + rs))).fillna(50.0)

# --- 4. Bollinger Bands ---
bb_mid = df["close"].rolling(window=bb_period).mean()
bb_std = df["close"].rolling(window=bb_period).std(ddof=0)
bb_upper = bb_mid + (bb_mult * bb_std)
bb_lower = bb_mid - (bb_mult * bb_std)

# --- 5. MACD ---
ema12 = df["close"].ewm(span=12, adjust=False).mean()
ema26 = df["close"].ewm(span=26, adjust=False).mean()
macd_line = ema12 - ema26
macd_signal = macd_line.ewm(span=9, adjust=False).mean()
macd_hist = macd_line - macd_signal

# --- 6. Donchian Channel (Shifted by 1 bar to prevent breakout lookahead!) ---
donchian_high = df["high"].shift(1).rolling(window=dc_period).max()
donchian_low = df["low"].shift(1).rolling(window=dc_period).min()
```

### 4.3 SuperTrend Recipe (Fast NumPy Loop)

```python
def _calc_supertrend(df: pd.DataFrame, period: int = 10, multiplier: float = 3.0):
    high = df["high"].to_numpy(dtype=float)
    low = df["low"].to_numpy(dtype=float)
    close = df["close"].to_numpy(dtype=float)
    n = len(df)

    tr = np.zeros(n, dtype=float)
    tr[0] = high[0] - low[0]
    for i in range(1, n):
        tr[i] = max(high[i] - low[i], abs(high[i] - close[i - 1]), abs(low[i] - close[i - 1]))
    atr = pd.Series(tr, index=df.index).ewm(alpha=1.0 / period, adjust=False).mean().to_numpy()

    hl2 = (high + low) / 2.0
    basic_ub = hl2 + multiplier * atr
    basic_lb = hl2 - multiplier * atr

    final_ub = np.copy(basic_ub)
    final_lb = np.copy(basic_lb)
    st = np.zeros(n, dtype=float)
    trend = np.ones(n, dtype=int)  # 1 = Bullish, -1 = Bearish

    for i in range(1, n):
        final_ub[i] = basic_ub[i] if (basic_ub[i] < final_ub[i - 1] or close[i - 1] > final_ub[i - 1]) else final_ub[i - 1]
        final_lb[i] = basic_lb[i] if (basic_lb[i] > final_lb[i - 1] or close[i - 1] < final_lb[i - 1]) else final_lb[i - 1]

        if trend[i - 1] == 1 and close[i] < final_lb[i]:
            trend[i] = -1
        elif trend[i - 1] == -1 and close[i] > final_ub[i]:
            trend[i] = 1
        else:
            trend[i] = trend[i - 1]

        st[i] = final_lb[i] if trend[i] == 1 else final_ub[i]

    return pd.Series(st, index=df.index), pd.Series(trend, index=df.index)
```

---

## ⏱️ Section 5: Zero-Lookahead Multi-Timeframe (HTF) Resampling Template

A very common mistake in AI-generated multi-timeframe strategies is **Lookahead Bias during resampling**: if you resample M5 bars into H1 bars (`09:00` to `09:55`) and merge the `09:00` H1 close back onto the `09:05` M5 bar without shifting, the `09:05` M5 bar sees the `09:55` H1 close 50 minutes in the future!

### 5.1 The Golden Rule of HTF Resampling
1. **Use a Standard Timeframe `"select"` Parameter (NEVER a numeric minute slider)**:
   - ALWAYS expose HTF selection in `get_param_defs()` as `"type": "select"` with standard broker timeframes, for example:
     `{"key": "htf_timeframe", "label": "HTF Timeframe", "type": "select", "default": "1h", "options": ["5m", "15m", "30m", "1h", "2h", "4h", "1D"]}`
   - ❌ **NEVER** define `htf_minutes` as a numeric `int` range (e.g., `min: 15, max: 240, step: 15`), because Optuna will sample impractical timeframes such as `75m`, `105m`, or `135m`.
   - Clamp `effective_htf_min = max(htf_min, ltf_min)` using median bar spacing on `df["time"]` so selecting an HTF smaller than the chart's timeframe never crashes or under-samples.
2. Convert `df["time"]` (Unix seconds UTC) to a `DatetimeIndex`.
3. Resample using `closed="left", label="left"`.
4. Compute your HTF indicators on the resampled HTF DataFrame.
5. **MANDATORY: Apply `.shift(1)` to all HTF series BEFORE calling `.reindex(..., method="ffill")`** back to the LTF timestamps. That way, during the `10:00–10:55` LTF bars, the strategy uses the **completed `09:00` HTF bar**.
6. **MANDATORY: Compute Derived HTF Signals (`slope`, `.diff()`, Crossovers) on the HTF Series BEFORE `.shift(1)` & `.ffill()`**:
   - ❌ **WRONG (Step-Function Trap):** `htf_ema[i] > htf_ema[i - 1]` on the forward-filled LTF array is `False` on every bar except the very first LTF bar of a new HTF candle (silently restricting entries to e.g. `:15` of each H4 bar!).
   - ✅ **CORRECT:** Compute `htf_slope = htf_ema_raw.diff()` on the resampled HTF DataFrame first, **then** `.shift(1).reindex(dt_index, method="ffill")`, and check `htf_slope[i] > 0.0` on LTF.

### 5.2 Copy-Pasteable Multi-Timeframe Helper

```python
_HTF_TF_MINUTES = {
    "1m": 1, "m1": 1, "5m": 5, "m5": 5, "15m": 15, "m15": 15,
    "30m": 30, "m30": 30, "1h": 60, "h1": 60, "2h": 120, "h2": 120,
    "4h": 240, "h4": 240, "1d": 1440, "d1": 1440, "1w": 10080, "w1": 10080,
}

def _resolve_htf_minutes(self, df: pd.DataFrame, htf_timeframe: str = "1h") -> int:
    s = str(htf_timeframe or "1h").strip().lower()
    htf_min = _HTF_TF_MINUTES.get(s)
    if htf_min is None:
        try:
            htf_min = max(1, int(float(s)))
        except (ValueError, TypeError):
            htf_min = 60
    times = df["time"].to_numpy(dtype=np.int64)
    if len(times) >= 2:
        dt_pos = np.diff(times)
        dt_pos = dt_pos[dt_pos > 0]
        ltf_min = max(1, int(round(float(np.median(dt_pos)) / 60.0))) if len(dt_pos) > 0 else 1
        return max(htf_min, ltf_min)
    return htf_min

def _compute_htf_ema(self, df: pd.DataFrame, htf_timeframe: str = "1h", ema_period: int = 50) -> pd.Series:
    """
    Resample LTF bars to a standard HTF (e.g. '1h', '4h', '1D'), compute EMA,
    shift(1) to prevent lookahead, and forward-fill back onto df.index.
    """
    if "time" not in df.columns or len(df) < 10:
        return df["close"].ewm(span=ema_period, adjust=False).mean()

    htf_minutes = self._resolve_htf_minutes(df, htf_timeframe)

    # 1. Build temporary DataFrame indexed by UTC Datetime
    dt_index = pd.to_datetime(df["time"], unit="s", utc=True)
    ltf_df = pd.DataFrame({
        "open": df["open"].to_numpy(dtype=float),
        "high": df["high"].to_numpy(dtype=float),
        "low": df["low"].to_numpy(dtype=float),
        "close": df["close"].to_numpy(dtype=float),
    }, index=dt_index)

    # 2. Resample to HTF using closed='left', label='left'
    rule = f"{max(1, int(htf_minutes))}min"
    htf_close = ltf_df["close"].resample(rule, closed="left", label="left").last().dropna()

    # 3. Calculate HTF Indicator AND .shift(1) so only CLOSED HTF bars are used!
    htf_ema = htf_close.ewm(span=ema_period, adjust=False).mean().shift(1)

    # 4. Align back to LTF timestamps via forward-fill and restore RangeIndex
    aligned_ema = htf_ema.reindex(dt_index, method="ffill")
    return pd.Series(aligned_ema.to_numpy(dtype=float), index=df.index)
```

### 5.3 Confirmed Swing High / Swing Low Pivot Rule (No Future Peeking)
Never detect a swing pivot at bar `i` by checking `df['high'][i+1 : i+length]` at bar `i`. A swing pivot of window `length` is only confirmed **`length` bars later**:

```python
# Confirmed Swing High/Low (Zero Lookahead):
# A pivot at bar (i - swing_len) is confirmed at bar i if it was the highest/lowest of the last (2 * swing_len + 1) bars.
win = 2 * swing_len + 1
is_swing_high = df["high"].shift(swing_len) == df["high"].rolling(window=win).max()
is_swing_low = df["low"].shift(swing_len) == df["low"].rolling(window=win).min()
last_swing_high = df["high"].shift(swing_len).where(is_swing_high).ffill()
last_swing_low = df["low"].shift(swing_len).where(is_swing_low).ffill()
```

---

## 🎨 Section 6: Complete Overlay Specification & Standard Color Palette

Every entry in the returned `"overlays"` dictionary tells QuantDeck to render an indicator line on the chart.

### 6.1 Overlay Schema Contract

```python
"overlays": {
    "Unique Key Name": {
        "color": "#00E676",       # Hex color string
        "lineWidth": 2,           # Integer 1 to 4
        "pane": "main",           # "main" = on price chart (default) | "sub" = lower oscillator pane
        "data": [                 # List of {"time": int, "value": float} dicts
            {"time": 1710000000, "value": 2650.12},
            ...
        ]
    }
}
```

> **📌 Important Notes on Markers & Overlays:**
> 1. **Entry & Exit Markers (`BUY`, `SELL`, `SL`, `TP`) are drawn AUTOMATICALLY by QuantDeck** from your returned `signals`, `sl`, and `tp` Series. You do **not** need to put trade markers inside `"overlays"`.
> 2. **Strict `NaN` & `Inf` Filtering**: Lightweight Charts will crash if any `"value"` in `"data"` is `NaN`, `None`, or `Infinity`. Always use the `_build_overlay_data` helper below.
> 3. **Sub-Pane Oscillators (`"pane": "sub"`)**: For indicators whose scale differs from price (e.g., RSI `0–100`, MACD, ADX, ATR), set `"pane": "sub"` and round to `2` or `4` decimals.

### 6.2 QuantDeck Standard High-Contrast Color Palette
Use these standard hex colors so every strategy has a consistent, institutional dark/light-theme look:

| Role / Indicator Type | Hex Color | Visual Color | Recommended `lineWidth` |
| :--- | :---: | :--- | :---: |
| **Fast MA / Bullish / Upper Trend** | `#00E676` | Neon Emerald Green | `2` |
| **Slow MA / Bearish / Lower Trend** | `#FF5252` | Coral Crimson Red | `2` |
| **Midline / Baseline / EMA 200** | `#FFD600` | Vivid Gold / Amber | `2` |
| **Primary Oscillator (RSI / MACD)** | `#2962FF` | Electric Royal Blue | `2` |
| **Bands / Channels (Bollinger / Donchian)** | `#00BCD4` | Cyan / Aqua | `1` |
| **HTF Structure / VWAP / Pivot** | `#AB47BC` | Vivid Purple | `2` |
| **Support / Resistance / Trailing Stop** | `#FF9800` | Bright Orange | `1` |

### 6.3 Safe Overlay Builder Helper (`_build_overlay_data`)
Always include this helper method in your strategy class:

```python
def _build_overlay_data(self, times: np.ndarray, values, digits: int) -> list:
    """Safely convert a Series/ndarray into a NaN/Inf-free list of {time, value} dicts."""
    arr = np.asarray(values, dtype=float)
    valid_mask = np.isfinite(arr)  # Filters out NaN, +inf, -inf in C speed
    return [
        {"time": int(t), "value": round(float(v), digits)}
        for t, v in zip(times[valid_mask], arr[valid_mask])
    ]
```

### 6.4 Multi-Line Overlay Examples (Bollinger Bands, SuperTrend, Sub-Pane RSI)

```python
digits = self._get_digits()
overlays = {
    # 1. Bollinger Bands (3 separate line entries on "main" pane)
    f"BB Upper ({bb_period})": {
        "color": "#00BCD4",
        "lineWidth": 1,
        "pane": "main",
        "data": self._build_overlay_data(times, bb_upper, digits),
    },
    f"BB Basis ({bb_period})": {
        "color": "#FFD600",
        "lineWidth": 1,
        "pane": "main",
        "data": self._build_overlay_data(times, bb_mid, digits),
    },
    f"BB Lower ({bb_period})": {
        "color": "#00BCD4",
        "lineWidth": 1,
        "pane": "main",
        "data": self._build_overlay_data(times, bb_lower, digits),
    },
    # 2. SuperTrend split into Bullish (Green) and Bearish (Red) segments
    "SuperTrend Bull": {
        "color": "#00E676",
        "lineWidth": 2,
        "pane": "main",
        "data": self._build_overlay_data(times, st_series.where(st_trend == 1), digits),
    },
    "SuperTrend Bear": {
        "color": "#FF5252",
        "lineWidth": 2,
        "pane": "main",
        "data": self._build_overlay_data(times, st_series.where(st_trend == -1), digits),
    },
    # 3. RSI in Lower Sub-Pane ("pane": "sub")
    f"RSI ({rsi_period})": {
        "color": "#2962FF",
        "lineWidth": 2,
        "pane": "sub",
        "data": self._build_overlay_data(times, rsi, 2),
    },
}
```

---

## 🛡️ Section 7: Stateful Logic & Position Management Cheat Sheet

Understanding how QuantDeck's Backtest Engine (`engine.py`) and Live Execution Engine (`live_engine.py`) process your signals ensures 100% predictable trade execution.

### 7.1 Pattern A: Standard Single-Position Strategy (Default — Recommended for 90% of Strategies)
- You output `1` (BUY) or `-1` (SELL) on signal bars, along with `sl[i]`, `tp[i]`, and `sizes[i]`.
- QuantDeck's engine automatically tracks the open position, checks every bar's High/Low against your `sl` and `tp`, and closes the trade when hit.
- **You do NOT need `active_positions` tracking or `self.is_live` checks** for standard strategies.

### 7.2 Pattern B: Opposite Signal Reversal (`close_opposite`)
- **In Backtesting (`engine.py`)**: If a `BUY` position is still open (hasn't hit SL/TP yet) and a `-1` (`SELL`) signal fires, the backtester reverses the position automatically.
- **In Live Auto-Trading (`live_engine.py`)**: Live broker positions are **only** automatically closed on an opposite signal if `self.params.get("close_opposite")` is `True`.
- **How to enable**: Add `{"key": "close_opposite", "label": "Close on Opposite Signal", "type": "bool", "default": False}` (or `True` for continuous trend-reversal systems) to the list returned by `get_param_defs()`. You do **not** need extra code inside `generate_signals` because the execution engine reads `self.params["close_opposite"]` directly.
- **Default Selection Rule (Structural / Fixed-RR vs. Trend Reversal)**: Avoid enabling `close_opposite = True` by default on **structural / price-action (SMC, BOS/CHoCH, FVG, Swing/Breakout) or Fixed-RR** strategies — set `"default": False` so trades run to their planned SL/TP. Use `"default": True` strictly for continuous trend-following / indicator-crossover reversal systems.
- > ⚠️ **Single-Position Mode Only (`multi_position = False`):** `self.params["close_opposite"]` is automatically enforced by the engine **only when `multi_position = False`** (single-position mode). When using **`multi_position = True` with `on_bar(bar_idx, state)`**, the engine leaves full directional close control to your strategy — you **MUST** explicitly emit `close_scope` (`"BUY"`, `"SELL"`, or `"ALL"`) whenever opposite-direction exits are desired (see **Section 10.3 & 10.6**).

### 7.3 Pattern C: Concurrency-Limited Strategy (`max_positions` / `min_bar_spacing`)
**ONLY use this pattern if the user asks for `max_positions`, pyramid scaling, or a cooldown between trades.**
Why is `self.is_live` needed here?
- In **Backtest** (`self.is_live == False`), your loop simulates `active_positions` hitting SL/TP on historical bars.
- In **Live Auto-Trading** (`self.is_live == True`), a trade might be closed manually by the user on cTrader/MT5. If your loop only checked historical bars, a phantom historical trade would block new live signals!

```python
active_positions = []  # List of dicts: {"dir": 1|-1, "sl": float, "tp": float}
last_entry_bar = -9999

for i in range(warmup, n):
    # 1. Expire simulated historical positions that hit SL or TP on bar i
    active_positions = [
        p for p in active_positions
        if not (
            (p["dir"] == 1 and (lows[i] <= p["sl"] or highs[i] >= p["tp"]))
            or (p["dir"] == -1 and (highs[i] >= p["sl"] or lows[i] <= p["tp"]))
        )
    ]

    # 2. Live vs Backtest Concurrency Check
    if self.is_live:
        current_open = self.open_positions_count if i == n - 1 else 0
    else:
        current_open = len(active_positions)

    if current_open >= max_positions or (i - last_entry_bar) < min_bar_spacing:
        continue

    # 3. Evaluate Entry Conditions ...
```

### 7.4 Pattern D: Simulated Trailing Stop / Dynamic Exit via Opposite Signal
Because QuantDeck's vectorized backtester locks in the initial `sl` and `tp` at entry bar `i`, if a user asks for a **Trailing Stop** or **Indicator Exit** (e.g., *"Exit long when price closes below EMA 20"*), you can trigger an immediate exit in the engine by emitting the opposite signal (`-1` to close a Long, `1` to close a Short) or by tracking the trailing stop line in your loop and plotting it in `overlays`.

### 7.5 News Guard Production Protection & Live State Recovery
In QuantDeck's live execution engines (`LiveTradingEngine` and `external_bot_runner.py`), **News Guard** (`backend/news/news_guard.py`) enforces 4-stage high-impact economic news protection automatically at the bot-runner layer:
1. **`NORMAL`**: Normal trading allowed.
2. **`FREEZE_ENTRIES`** *(default 180 mins before High-impact news)*: New entries are blocked while existing positions remain open.
3. **`CLOSE_AND_FLAT`** *(default 45 mins before news until resume window)*: All bot-tracked broker positions are force-closed and the bot stays flat.
4. **`AUTO_RESUME`** *(default 60 mins after news)*: Normal trading resumes automatically.

**Strategy Compatibility Rules for News Guard:**
- **Never implement custom news scraping or `NewsGuard` imports** inside your `.py` strategy file.
- **Never declare News Guard config keys** (`news_guard_enabled`, `news_min_impact`, `news_freeze_mins_before`, `news_close_positions_enabled`, `news_close_mins_before`, `news_resume_mins_after`) inside `get_param_defs()`.
- **Keep live position checks synced with the broker:** When `self.is_live` is `True`, always rely on `self.open_positions_count` / `self.open_positions` (not a persistent in-memory `self._in_trade` flag) so that after News Guard force-closes positions during `CLOSE_AND_FLAT`, your strategy cleanly resumes trading once `AUTO_RESUME` begins.

### 7.6 Dual Execution Architecture: Bar-Close Entry vs. Broker Tick SL/TP
A critical concern in live algorithmic trading is whether evaluating on completed bars misses opportunities or delays stop losses:
1. **Entry Evaluation (Completed Bar Close, Zero Lookahead)**:
   - Signals are calculated on completed bars (`df.iloc[-1]` or `all_bars[bar_idx - 1]`).
   - Entering on every intra-bar tick is prohibited: it creates severe false breakout whipsaws from transient spread widening, invalidates backtest assumptions, and generates massive commission churn.
2. **Stop Loss & Take Profit (Tick-by-Tick Execution on Broker Server)**:
   - When QuantDeck places an order, it submits the calculated `sl_price` and `tp_price` directly to the broker server.
   - The broker executes SL and TP **tick-by-tick at sub-millisecond hardware speed**. You do **NOT** have to wait for a 15-minute or 1-hour bar to close for your stop loss or take profit to trigger.
3. **Dynamic / Indicator Exits (`close_opposite = True`)**:
   - If a strategy exits based on indicator flips (e.g., Fast EMA crossing back under Slow EMA), QuantDeck checks for opposite signals on every newly closed bar and sends immediate market close orders to the broker gateway.

### 7.7 Live State Recovery & Bot Restart Resilience
When an In-Chart or External Bot is closed, restarted, or restored after a power cycle:
1. **Comment Tagging Isolation**:
   - Every market order placed by the live runner includes a unique tag in the broker order comment: `EB_{strategy_id}_{tag_num}` (or `IC_{strategy_id}_{tag_num}` for In-Chart).
2. **Automatic Ticket Re-acquisition**:
   - On startup, the runner calls `order_router.get_open_positions(symbol)` and filters positions matching its tag.
   - It re-populates `tracked_tickets` and injects active position records into `self.open_positions` and `self.open_positions_count`.
3. **Zero In-Memory Orphan State**:
   - Strategies must **never** assume a trade is flat simply because a Python variable `self._is_holding = False` defaulted on `__init__`.
   - Always check `if self.open_positions_count > 0:` to restore active management of existing trades cleanly.

---

## 🏆 Section 8: Complete Gold-Standard Reference Template

Use this complete, self-contained template as the structural foundation for any custom strategy. It includes:
- Direct `BaseStrategy` and `coerce_bool` import from `backend.strategies.base` (never wrap `BaseStrategy` in a local `except ImportError: class BaseStrategy:` stub or scan disk for `base_strategy.py`)
- Both `@classmethod def get_param_defs(cls) -> List[Dict[str, Any]]` and `@classmethod def get_default_params(cls) -> Dict[str, Any]`
- Guaranteed DataFrame dynamic warmup & column checks (`df["time"]` UTC parsing, never `df.index.hour`)
- `_get_digits()`, `_calculate_lot()`, and `_build_overlay_data()` helpers
- Pure-pandas vectorized indicators (without `.bfill()`) + clean NumPy signal loop
- Full NaN/Inf sanitization

```python
import math
import re
import pandas as pd
import numpy as np
from typing import Dict, Any, List, Optional
from backend.strategies.base import BaseStrategy, coerce_bool


class EmaRsiTrendStrategy(BaseStrategy):
    """
    EMA Crossover + RSI Momentum Filter with ATR Dynamic Risk Management.
    Fully compliant with QuantDeck Backtester, Optuna Optimizer, and Live Engine.
    """
    name = "EMA RSI Trend Strategy"
    description = "EMA Fast/Slow crossover filtered by RSI momentum with ATR SL/TP and dynamic lot sizing."
    version = "1.0.0"
    author = "QuantDeck AI"
    custom_sizing = True

    @classmethod
    def get_param_defs(cls) -> List[Dict[str, Any]]:
        return [
            {
                "key": "fast_ema",
                "label": "Fast EMA Period",
                "type": "int",
                "default": 9,
                "min": 3,
                "max": 50,
                "step": 1,
            },
            {
                "key": "slow_ema",
                "label": "Slow EMA Period",
                "type": "int",
                "default": 21,
                "min": 10,
                "max": 200,
                "step": 1,
            },
            {
                "key": "rsi_period",
                "label": "RSI Period",
                "type": "int",
                "default": 14,
                "min": 5,
                "max": 30,
                "step": 1,
            },
            {
                "key": "atr_period",
                "label": "ATR Period",
                "type": "int",
                "default": 14,
                "min": 5,
                "max": 50,
                "step": 1,
            },
            {
                "key": "sl_atr_mult",
                "label": "Stop Loss (ATR Mult)",
                "type": "float",
                "default": 1.5,
                "min": 0.5,
                "max": 5.0,
                "step": 0.1,
            },
            {
                "key": "rr_ratio",
                "label": "Risk-Reward Ratio (TP)",
                "type": "float",
                "default": 2.0,
                "min": 1.0,
                "max": 5.0,
                "step": 0.25,
            },
            {
                "key": "close_opposite",
                "label": "Close on Opposite Signal",
                "type": "bool",
                "default": True,
            },
        ]

    @classmethod
    def get_default_params(cls) -> Dict[str, Any]:
        return {p["key"]: p["default"] for p in cls.get_param_defs()}

    def _get_digits(self) -> int:
        """Return accurate decimal precision for the active symbol."""
        ctx_digits = self.context.get("digits")
        if ctx_digits is not None:
            return int(ctx_digits)
        sym = getattr(self, "symbol", "XAUUSD").upper()
        if any(k in sym for k in ("XAU", "GOLD", "BTC", "ETH", "SOL", "BNB", "US30", "NAS", "SPX", "HK50", "DE40")):
            return 2
        if any(k in sym for k in ("JPY", "XAG", "SILVER")):
            return 3
        return 5

    def _min_sl_dist(self, ref_price: float = 0.0) -> float:
        """Minimum Stop Loss distance floor in price units: max(asset_min_pips, 3 * spread)."""
        sym = getattr(self, "symbol", "XAUUSD").upper()
        clean = re.sub(r"[^A-Z]", "", sym)
        FIATS = {"USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD", "SGD", "HKD", "CNH", "SEK", "NOK"}
        if len(clean) >= 6 and clean[:3] in FIATS and clean[3:6] in FIATS:
            asset_floor = 0.03 if "JPY" in clean[:6] else 0.0003
        elif "XAU" in sym or "GOLD" in sym:
            asset_floor = 0.50
        elif "XAG" in sym or "SILVER" in sym:
            asset_floor = 0.03
        elif any(c in sym for c in ("BTC", "ETH", "SOL", "BNB", "XRP")):
            asset_floor = max(0.01, round(float(ref_price or 0.0) * 0.0005, 2)) if ref_price > 0 else 1.0
        else:
            asset_floor = max(0.05, round(float(ref_price or 0.0) * 0.0005, 2)) if ref_price > 0 else 0.50
        return max(asset_floor, 3.0 * float(getattr(self, "spread_usd", 0.0) or 0.0))

    def _calculate_lot(self, entry_price: float, sl_price: float) -> float:
        """Calculate lot size with Min SL Floor, usd_value_per_unit(), and Margin/Max-Lot safety cap."""
        default_mode = "strategy" if getattr(self, "custom_sizing", False) else "fixed"
        mode = str(getattr(self, "sizing_mode", default_mode) or default_mode).lower()
        lot = max(0.01, round(float(getattr(self, "lot_size", 1.0)), 2))
        if mode in ("risk_pct", "strategy") and sl_price > 0 and entry_price > 0:
            eff_sl_dist = max(abs(float(entry_price) - float(sl_price)), self._min_sl_dist(entry_price))
            if eff_sl_dist > 1e-9:
                usd_per_unit = self.usd_value_per_unit(ref_price=entry_price)
                eq_ref = float(self.equity if getattr(self, "equity", 0.0) > 0 else self.initial_capital)
                risk_dollars = eq_ref * (float(self.risk_pct) / 100.0)
                if usd_per_unit > 0 and risk_dollars > 0:
                    lot = max(0.01, round(risk_dollars / (eff_sl_dist * usd_per_unit), 2))
        return float(self.clamp_lot_to_margin(lot, entry_price=entry_price))

    def _build_overlay_data(self, times: np.ndarray, values, digits: int) -> list:
        """Convert indicator values into a NaN/Inf-free list of {time, value} dicts."""
        arr = np.asarray(values, dtype=float)
        valid = np.isfinite(arr)
        return [
            {"time": int(t), "value": round(float(v), digits)}
            for t, v in zip(times[valid], arr[valid])
        ]

    def generate_signals(self, df: pd.DataFrame) -> Dict[str, Any]:
        fast_len = int(self.params.get("fast_ema", 9))
        slow_len = int(self.params.get("slow_ema", 21))
        rsi_len = int(self.params.get("rsi_period", 14))
        atr_len = int(self.params.get("atr_period", 14))
        sl_mult = float(self.params.get("sl_atr_mult", 1.5))
        rr_ratio = float(self.params.get("rr_ratio", 2.0))
        # Note: self.params["close_opposite"] is read directly by QuantDeck's execution engine.

        n = len(df)
        warmup = max(fast_len, slow_len, rsi_len, atr_len) + 5

        # 1. Dynamic Warmup Guard
        if n < warmup:
            return {
                "signals": pd.Series(0, index=df.index, dtype=int),
                "sl": pd.Series(0.0, index=df.index, dtype=float),
                "tp": pd.Series(0.0, index=df.index, dtype=float),
                "sizes": pd.Series(0.0, index=df.index, dtype=float),
                "overlays": {},
            }

        digits = self._get_digits()
        times = (
            df["time"].to_numpy(dtype=np.int64)
            if "time" in df.columns
            else np.arange(n, dtype=np.int64)
        )

        # 2. Vectorized Indicator Calculation (Pure Pandas/NumPy — No .bfill())
        closes = df["close"].to_numpy(dtype=float)

        ema_fast = df["close"].ewm(span=fast_len, adjust=False).mean().to_numpy(dtype=float)
        ema_slow = df["close"].ewm(span=slow_len, adjust=False).mean().to_numpy(dtype=float)

        delta = df["close"].diff()
        gain = delta.clip(lower=0.0).ewm(alpha=1.0 / rsi_len, adjust=False).mean()
        loss = (-delta.clip(upper=0.0)).ewm(alpha=1.0 / rsi_len, adjust=False).mean()
        rs = gain / loss.replace(0.0, np.nan)
        rsi = (100.0 - (100.0 / (1.0 + rs))).fillna(50.0).to_numpy(dtype=float)

        high_low = df["high"] - df["low"]
        high_close = (df["high"] - df["close"].shift(1)).abs()
        low_close = (df["low"] - df["close"].shift(1)).abs()
        tr = pd.concat([high_low, high_close, low_close], axis=1).max(axis=1)
        atr = tr.ewm(alpha=1.0 / atr_len, adjust=False).mean().fillna(0.0).to_numpy(dtype=float)

        # 3. Signal, SL, TP, and Lot Size Generation
        sig_arr = np.zeros(n, dtype=int)
        sl_arr = np.zeros(n, dtype=float)
        tp_arr = np.zeros(n, dtype=float)
        size_arr = np.zeros(n, dtype=float)

        for i in range(warmup, n):
            curr_atr = atr[i]
            if not np.isfinite(curr_atr) or curr_atr <= 0:
                continue

            bull_cross = ema_fast[i] > ema_slow[i] and ema_fast[i - 1] <= ema_slow[i - 1]
            bear_cross = ema_fast[i] < ema_slow[i] and ema_fast[i - 1] >= ema_slow[i - 1]

            if bull_cross and 50.0 < rsi[i] < 75.0:
                entry = closes[i]
                sl_dist = max(curr_atr * sl_mult, self._min_sl_dist(entry))
                sl_price = round(entry - sl_dist, digits)
                tp_price = round(entry + (sl_dist * rr_ratio), digits)
                lot_val = self._calculate_lot(entry, sl_price)
                if lot_val >= 0.01:
                    sig_arr[i] = 1
                    sl_arr[i] = sl_price
                    tp_arr[i] = tp_price
                    size_arr[i] = lot_val

            elif bear_cross and 25.0 < rsi[i] < 50.0:
                entry = closes[i]
                sl_dist = max(curr_atr * sl_mult, self._min_sl_dist(entry))
                sl_price = round(entry + sl_dist, digits)
                tp_price = round(entry - (sl_dist * rr_ratio), digits)
                lot_val = self._calculate_lot(entry, sl_price)
                if lot_val >= 0.01:
                    sig_arr[i] = -1
                    sl_arr[i] = sl_price
                    tp_arr[i] = tp_price
                    size_arr[i] = lot_val

        # 4. Build Visual Overlays (Using Standard High-Contrast Palette)
        overlays = {
            f"EMA Fast ({fast_len})": {
                "color": "#00E676",
                "lineWidth": 2,
                "pane": "main",
                "data": self._build_overlay_data(times, ema_fast, digits),
            },
            f"EMA Slow ({slow_len})": {
                "color": "#FF5252",
                "lineWidth": 2,
                "pane": "main",
                "data": self._build_overlay_data(times, ema_slow, digits),
            },
            f"RSI ({rsi_len})": {
                "color": "#2962FF",
                "lineWidth": 2,
                "pane": "sub",
                "data": self._build_overlay_data(times, rsi, 2),
            },
        }

        return {
            "signals": pd.Series(sig_arr, index=df.index, dtype=int),
            "sl": pd.Series(np.nan_to_num(sl_arr, nan=0.0, posinf=0.0, neginf=0.0), index=df.index, dtype=float),
            "tp": pd.Series(np.nan_to_num(tp_arr, nan=0.0, posinf=0.0, neginf=0.0), index=df.index, dtype=float),
            "sizes": pd.Series(np.nan_to_num(size_arr, nan=0.0, posinf=0.0, neginf=0.0), index=df.index, dtype=float),
            "overlays": overlays,
        }
```

---

## ✅ Section 9: Pre-Output Verification Checklist for AI Assistants

Before presenting the generated `.py` file to the user, verify all 20 items:
1. [ ] **Direct `BaseStrategy` Import & Core SDK Contract**: Imports `from backend.strategies.base import BaseStrategy, coerce_bool` directly (NEVER `base_strategy.py`, disk `os.walk` scanners, or a stub `except ImportError: class BaseStrategy:` fallback), defines `name` / `description` / `version` / `author`, reads ticker via `self.symbol`, and parses UTC hours/days from `df["time"]` (never `df.index.hour`).
2. [ ] **Both `@classmethod` Parameter Methods**: Implements `get_param_defs(cls) -> List[Dict[str, Any]]` (returning a **List of Dicts** with `"key"`) AND `get_default_params(cls) -> Dict[str, Any]`.
3. [ ] **2-Tier Library Compliance & ML Serialization / Labeling Parity (No `talib` / `pandas_ta` / `requests` / `NewsGuard`)**: `<strategy_id>.py` uses `pandas`/`numpy`/`math`/stdlib (`pickle`), or lazy-imported Tier 1 bundled libs (`sklearn`, `joblib`, `hmmlearn`, `arch`, `scipy`, `ta`) with batch inference outside loops + `_INFERENCE_CACHE`; if ML/RL is used, outputs BOTH `<strategy_id>.py` (`has_model = True`) and `trainers/train_<strategy_id>.py` (`REQUIRED_PACKAGES` + `train_strategy_model`), strictly matches Pattern A (`joblib.dump` ↔ `joblib.load`, `.joblib`) or Pattern B (`pickle.dump` ↔ `pickle.load`, `.pkl`) 1:1 (**NEVER `pickle.load()` on a `joblib.dump()` bundle**), and labels bidirectional filters direction-aware (TP hit before SL) or via per-direction models.
4. [ ] **No Reserved Platform or News Guard Keys in `get_param_defs()`**: Does NOT define `initial_capital`, `lot_size`, `risk_pct`, `spread_usd`, `slippage_usd`, `sizing_mode`, `symbol`, `timeframe`, `account_leverage`, `max_lot_cap`, `max_margin_usage_pct`, `rollover_spread_mult`, `min_stop_level_points`, or `news_*` keys, and obeys parameter inequalities (`fast_period < slow_period`, `plus_ATR < trigger_BE_at_ATR`).
5. [ ] **Dynamic Warmup Guard**: Computes `warmup` from the strategy's indicator periods and returns valid zeroed `pd.Series` (with `index=df.index`) and `"overlays": {}` when `len(df) < warmup`.
6. [ ] **Dynamic Precision & Lot Sizing**: Uses `self._get_digits()` for price rounding (`2`, `3`, or `5` decimals) and sets `custom_sizing = True` with `self.usd_value_per_unit(ref_price=entry)` inside `_calculate_lot(entry_price, sl_price)` to populate `sizes`.
7. [ ] **Zero Lookahead Bias**: No `.shift(-1)`, no `.bfill()`, no unshifted HTF `.resample()` merges (HTF series MUST call `.shift(1)` before `.reindex(..., method="ffill")`), and swing pivots use `.shift(swing_len)` confirmation lag.
8. [ ] **Overlay Hygiene**: Uses `_build_overlay_data()` with `np.isfinite()` to strip all `NaN` / `inf` values and applies the QuantDeck Standard High-Contrast Color Palette.
9. [ ] **Simplified Position Management**: Only includes `active_positions` / `self.is_live` concurrency tracking if the user requested `max_positions` or bar spacing cooldowns.
10. [ ] **Output Dictionary Contract**: Returns `{"signals": pd.Series, "sl": pd.Series, "tp": pd.Series, "sizes": pd.Series, "overlays": dict}` aligned to `df.index`.
11. [ ] **Zero-Division Safe Vectorized Math**: Never write `np.where(denom > 0, num / denom, 0.0)` (NumPy evaluates `num / denom` before filtering and emits `RuntimeWarning: divide by zero`). Always use `out = np.zeros_like(num, dtype=float); np.divide(num, denom, out=out, where=denom > 0)`.
12. [ ] **Typed Parameters & Optimizer↔Backtest Parity**: Every `get_param_defs()` entry declares explicit `"type"` (`"bool"`, `"int"`, `"float"`, `"number"`, `"select"`, `"text"`), boolean flags are parsed safely via `_as_bool()` / `coerce_bool()`, and rolling calculations avoid bar-index modulo phase drift (`(i - warmup) % step` with `step > 1`).
13. [ ] **Multi-Order & Conditional Close Parity (If Applicable)**: If the strategy opens concurrent orders, pyramids, hedges, or uses conditional/partial/basket closes, it sets `multi_position = True`, returns `"execution_mode": "multi"` in **every** branch of `generate_signals(df)`, implements `on_bar(bar_idx, state)` (and optional `check_intrabar_basket(state)`), reads only `bar_idx` (never `bar_idx + 1`), and derives layers from live-guaranteed keys (`id`, `side`, `lot_size`, `entry_price`, `entry_time`, `pnl`) rather than `p["layer"]` or `p["tag"]`.
14. [ ] **Minimum SL Distance Floor (`_min_sl_dist`)**: Enforces `sl_dist = max(atr * mult, self._min_sl_dist(entry))` (at least `max(asset_min_pips, 3 * spread)`) so low-ATR regimes never generate `0`-pip stops or `Invalid stops` rejections.
15. [ ] **Margin-Safe Lot Cap (`clamp_lot_to_margin`)**: `_calculate_lot` caps calculated lot sizes against `account_leverage`, `max_margin_usage_pct`, and `max_lot_cap` so low-volatility ATR stops never spike effective leverage above account margin capacity.
16. [ ] **Intraday Rollover & Friday Late-Entry Guards (For `M1–M30` Forex/Metals)**: Includes default-enabled Rollover Blackout (`21:00–23:59 UTC`) and Friday Late-Entry (`>= 18:00 UTC`) guards on intraday Forex/Metals strategies unless the user explicitly requests rollover/weekend-close trading.
17. [ ] **AI Pitfalls Guard (Multi-Mode, Sizing & Equity)**:
    - If custom lot sizing / `max_lot` / circuit-breaker scaling is implemented: includes a **comment warning** in the `.py` file AND tells the user to set UI **Sizing Mode = `"Strategy"`**.
    - If `multi_position = True` needs cooldowns: implements **`bar_idx - self._last_entry_bar < min_spacing`** in `on_bar` (updating only on actual order emission, no hardcoded TF-seconds).
    - If `multi_position = True` reverses on opposite signals: emits explicit **`close_scope`** (`"BUY"` / `"SELL"`) instead of relying on `close_opposite`.
    - If equity-aware (circuit breaker, scaling): reads **`state["equity"]`** inside `on_bar`, never static `self.equity` inside `generate_signals`.
    - **Realistic Optuna Search Space & `close_opposite` Default**: Uses account-realistic `min`/`max` bounds in `get_param_defs()` (e.g., `max_lot` bounded around `0.01–5.0`, **never `50.0`**) and defaults **`close_opposite = False`** on structural / price-action / Fixed-RR strategies.
18. [ ] **HTF Derived-Series Hygiene (`diff` / `slope` Before `ffill`)**: Never compute `htf_ema[i] > htf_ema[i - 1]`, `.diff()`, or HTF crossovers on an already forward-filled LTF array (causes a step-function bug that only triggers on the first bar of each new HTF candle). Compute derived values on the resampled HTF DataFrame **before** `.shift(1).reindex(..., method="ffill")`.
19. [ ] **ATR-Relative Proximity / Pullback Tolerance (No `%` Price Constants)**: For pullback touches, breakout buffers, or EMA proximity checks, **NEVER** use hardcoded percentage multipliers like `low <= ema * 1.001` (`0.1%` ≈ `11 pips` on EURUSD). Always expose an ATR-scaled tolerance (e.g., `pullback_atr_tol * atr`, default `0.2–0.3`).
20. [ ] **Historical Preload Attribute (`warmup_days`)**: Whenever a strategy uses long HTF or rolling indicators (e.g., `H4 EMA(100–200)`, `D1 EMA(100–120)`, `252-day ATR Rank`), declare class attribute `warmup_days = "120"` (for H4) or `"420"` (for D1/252d rolling) so backtests and live runners preload sufficient history before the start date.
21. [ ] **Pending Order & Native SL/TP Amend Parity (`BUY_LIMIT`, `SELL_LIMIT`, `BUY_STOP`, `SELL_STOP`, `modify_positions`)**: When emitting pending orders (Section 10.7), validate trigger prices strictly against current `ask`/`bid` (`BUY_LIMIT < ask`, `SELL_LIMIT > bid`, `BUY_STOP > ask`, `SELL_STOP < bid`), pass finite `sl`/`tp` relative to `trigger_price`, handle `expire_bars` & `oco_group` cleanly, and read `state["pending_orders"]` separately from filled `state["open_positions"]` (never count resting pending orders as open risk positions). When moving SL to Break-Even / Trailing SL / amending TP (Section 10.8), prefer **`modify_positions`** over virtual `close_ids` so stops live server-side on the broker (`LONG SL < bid`, `SHORT SL > ask`).

---

## 🕸️ Section 10: Multi-Position, Grid, Pyramiding & Conditional Close Engine (`multi_position = True`)

QuantDeck's Backtester (`backend/backtest/engine.py`), Optuna Optimizer, In-Chart Live Engine (`live_engine.py`), and External Bot Runner natively execute **Multi-Position / Grid / Split-TP / Hedge / Basket Strategies** with identical zero-lookahead and mark-to-market equity tracking.

### 10.1 Activation & Exact Bar Execution Order
1. **Class Flags**: Set `multi_position = True` (and `custom_sizing = True` when managing per-leg/equity lot sizes) on your `BaseStrategy` subclass.
2. **Precomputation (`generate_signals(df)`)**: Compute all indicators once in vectorized NumPy arrays onto `self._prep`, and **ALWAYS return `"execution_mode": "multi"`** (including in early warmup/invalid-param returns!).
3. **Exact Order of Evaluation on Historical Bar `i`** *(mirrors Live ticks)*:
   1. Individual leg `sl` / `tp` checked against bar `i` extremes (`bid_low`/`bid_high` for `LONG`, `ask_high`/`ask_low` for `SHORT`).
   2. `check_intrabar_basket(open_state)` checks immediate basket close at bar `i` Open.
   3. `on_bar(bar_idx = i - 1, open_state)` evaluates the **last completed bar** (`bar_idx`). **CRITICAL ZERO-LOOKAHEAD RULE:** Inside `on_bar`, `bar_idx` is ALREADY `i - 1` — read `self._prep[...][bar_idx]`, NEVER `bar_idx + 1`!
   4. If the returned dict contains **both** closes (`close_scope` / `close_ids`) and new `orders`, QuantDeck executes **CLOSES FIRST**, recalculates post-close `equity`, and fills **NEW `orders` SECOND** at bar `i` Open (`ask_open` for `BUY`, `bid_open` for `SELL`).
   5. `check_intrabar_basket(close_state)` checks basket thresholds again at bar `i` Close (and runs every ~2 seconds on real broker ticks in Live / External Bot mode).

### 10.2 Guaranteed `state` & `open_positions` Schema (Backtest ↔ Live Parity)
Every call to `on_bar(self, bar_idx, state)` and `check_intrabar_basket(self, state)` receives:

| `state` Field | Type | Meaning |
| :--- | :--- | :--- |
| `balance` / `equity` | `float` | Current realized cash balance & live mark-to-market equity (`balance + floating_pnl`). |
| `floating_pnl` | `float` | Net unrealized P&L across all open legs managed by this strategy/bot tag. |
| `open_positions` | `List[Dict]` | Active leg list. Guaranteed live-safe keys per leg: `"id"` (`str`), `"type"` (`"LONG"`\|`"SHORT"`), `"side"` (`"BUY"`\|`"SELL"`), `"lot_size"` (`float`), `"entry_price"` (`float`), `"entry_time"` (`int` Unix sec), `"sl"` (`float`), `"tp"` (`float`), `"pnl"` (`float`). |
| `open_count` / `buy_count` / `sell_count` | `int` | Total open legs, BUY legs, and SELL legs. |
| `buy_lots` / `sell_lots` | `float` | Sum of open lots per side. |
| `avg_entry_buy` / `avg_entry_sell` | `float` | Volume-weighted average entry price per side (`0.0` if side count is `0`). |
| `effective_mult` / `digits` | `float`/`int` | Asset contract multiplier (`100` Gold, `100000` Forex, etc.) and symbol price decimals. |

> ⚠️ **Live Restart Trap (Never Rely on `p["layer"]` or `p["tag"]`):** Backtest position dicts include `"layer"` and `"tag"`, but real broker APIs (`build_live_multi_state`) only guarantee standard position fields (`id`, `side`, `lot_size`, `entry_price`, `entry_time`, `sl`, `tp`, `pnl`). Always compute grid layer counts from `len(buy_legs)` / `len(sell_legs)` and anchor prices from `min(p["entry_price"] ...)` / `max(p["entry_price"] ...)`.
>
> ⚠️ **Dynamic Equity & Circuit Breakers (`state["equity"]` vs. `self.equity`):** In Backtesting, `self.equity` inside `generate_signals(df)` is **static** (`initial_capital`) because `generate_signals` runs once before the bar simulation loop begins. **ALWAYS read `state["equity"]` and `state["balance"]` inside `on_bar(bar_idx, state)` / `check_intrabar_basket(state)`** whenever implementing drawdown circuit breakers, daily loss pauses, or equity-based lot scaling!

### 10.3 Supported Return Directives (All Open & Conditional Close Modes)
Return `None` to hold, or a `dict` combining any of these keys:

| Pattern | Returned `dict` Example | Engine & Live Behavior |
| :--- | :--- | :--- |
| **Open 1 or N Legs (Grid / Split-TP / Hedge)** | `{"orders": [{"side": "BUY", "lot": 0.02, "sl": 0.0, "tp": 2665.0, "tag": "GB1"}, {"side": "BUY", "lot": 0.01, "sl": 0.0, "tp": 2680.0, "tag": "GB2"}]}` | Opens every valid order in `"orders"` sequentially at bar `i` Open (or live market). Keep `"tag"` short (`<= 8` chars; live comment truncates at 28 chars). |
| **Close Entire Basket** | `{"close_scope": "ALL", "exit_reason": "Basket TP (+2.0% Eq)"}` | Closes every open BUY & SELL leg belonging to this strategy. |
| **Close One Direction Only** | `{"close_scope": "BUY", "exit_reason": "BUY BE+ATR TP"}` | Closes only `"BUY"` (`"SELL"`) legs while leaving opposite-side hedge legs open. |
| **Selective / Partial Leg Close (LIFO / Profit Trim / Time-Stop)** | `{"close_ids": [str(newest["id"]), str(worst["id"])], "exit_reason": "LIFO Prune"}` | Closes ONLY matching `p["id"]` positions (e.g., LIFO pair pruning, closing partial TP winner leg while letting runner hold, or time-closing legs where `bar_time - p["entry_time"] >= max_hold_sec`). |
| **Atomic Flip / Replace in Same Bar** | `{"close_scope": "BUY", "exit_reason": "Trend Flip", "orders": [{"side": "SELL", "lot": 0.02, "sl": sl_p, "tp": tp_p, "tag": "S1"}]}` | Executes closes FIRST, updates post-close equity, then opens the new orders in the same bar. |
| **Native Server-Side Move SL/TP (BE / Trail)** | `{"modify_positions": [{"id": str(p["id"]), "sl": round(ep, digits), "tp": None}]}` | Validates `LONG SL < bid` / `SHORT SL > ask`, updates `p["sl"]`/`p["tp"]` in backtest (`sltp_modified_count`) and calls broker `amend_sltp()` live (`omitting` or passing `None` preserves existing level). |

### 10.4 Custom `"lot"` vs. UI `sizing_mode`, Bar Spacing & Live Restart Hygiene
- **How `ord_spec["lot"]` is used (CRITICAL — Strategy vs. UI Override):**
  - When UI **Sizing Mode** is **`"strategy"`**, OR `"risk_pct"` with `sl == 0.0` (basket SL mode), QuantDeck uses your exact `"lot"` from `ord_spec`.
  - If the user sets UI Sizing Mode to `"fixed"`, QuantDeck overrides every order with `self.lot_size` (`context["lot_size"]`).
  - If the user sets UI Sizing Mode to `"risk_pct"` AND `sl > 0`, QuantDeck sizes each leg by risk percentage divided by `abs(entry - sl) * effective_mult` — **which OVERRIDES `ord_spec["lot"]` and bypasses any strategy-side `max_lot` cap!**
  - > 🚨 **Mandatory Rule for Custom Sizing / `max_lot` / Circuit Breakers:** Whenever your strategy enforces a `max_lot` hard cap, martingale/layer multiplier, or equity-based scaling, **ALWAYS**:
    > 1. Add a prominent comment inside the generated `.py` file warning: `# IMPORTANT: Set UI Sizing Mode = "Strategy" so custom lot sizing and max_lot caps are not overridden by "Risk %"!`
    > 2. **Explicitly instruct the user in your response** to choose **Sizing Mode = `"Strategy"`** (and optionally configure the platform-level `Max Lot Cap` guard in Backtest Execution Guards).
- **Bar Spacing (`min_bar_spacing`) in `on_bar` (No Hardcoded Timeframe Seconds):**
  - Section 7.3's loop cooldown does NOT govern `on_bar` directives. Implement spacing cleanly using the integer bar index `bar_idx` passed into `on_bar(self, bar_idx, state)`:
    ```python
    min_spacing = int(self.params.get("min_bar_spacing", 0))
    if min_spacing > 0 and (bar_idx - self._last_entry_bar) < min_spacing:
        return None
    # ... evaluate signal & build ord_spec ...
    self._last_entry_bar = bar_idx  # IMPORTANT: update ONLY when actually emitting a real order!
    ```
  - Reset `self._last_entry_bar = -999999` inside `generate_signals(df)` **only when `not self.is_live`** (so Live bar re-evaluations never wipe cooldowns).
  - **NEVER** approximate bar spacing with hardcoded seconds (like `bar_idx * 900` for M15) because it breaks on any other timeframe and across weekend/holiday gaps. If a live restart fallback needs time-based cooldown from `p["entry_time"]`, derive bar step dynamically from `np.median(np.diff(self._prep["times"][-20:]))`.
- **Restart & Live Re-run Safety:**
  - In Live mode, `generate_signals(df)` is called on every closed bar! **Do NOT reset persistent basket state like `self._basket_peak_pct = 0.0` inside `generate_signals()` when `self.is_live` and positions are open.** Reset transient tracking flags only when `not open_pos` or `not self.is_live`.
  - For layer cooldowns that survive bot restarts cleanly, compare `int(self._prep["times"][bar_idx]) - max(int(p["entry_time"]) for p in open_pos)` against `cooldown_bars * bar_step_sec` when `open_pos` is non-empty.

### 10.5 Compact Multi-Order & Conditional Close Template (`on_bar` + `check_intrabar_basket`)
```python
class MultiLegAdaptiveStrategy(BaseStrategy):
    name = "Multi-Leg Conditional Template"
    custom_sizing = True
    multi_position = True

    def __init__(self, params: Optional[Dict[str, Any]] = None):
        super().__init__(params)
        self._prep: Optional[Dict[str, np.ndarray]] = None
        self._basket_peak_pct: float = 0.0

    def generate_signals(self, df: pd.DataFrame) -> Dict[str, Any]:
        n = len(df)
        zeros_i = pd.Series(0, index=df.index, dtype=int)
        zeros_f = pd.Series(0.0, index=df.index, dtype=float)
        warmup = int(self.params.get("ema_period", 50)) + 5
        if n < warmup:
            self._prep = None
            return {"signals": zeros_i, "sl": zeros_f, "tp": zeros_f, "sizes": zeros_f, "overlays": {}, "execution_mode": "multi"}

        if not self.is_live:
            self._basket_peak_pct = 0.0

        times = df["time"].to_numpy(dtype=np.int64)
        close = df["close"].to_numpy(dtype=float)
        high = df["high"].to_numpy(dtype=float)
        low = df["low"].to_numpy(dtype=float)
        ema = df["close"].ewm(span=int(self.params.get("ema_period", 50)), adjust=False).mean().to_numpy(dtype=float)
        tr = pd.concat([df["high"] - df["low"], (df["high"] - df["close"].shift(1)).abs(), (df["low"] - df["close"].shift(1)).abs()], axis=1).max(axis=1)
        atr = tr.ewm(alpha=1.0 / 14, adjust=False).mean().fillna(0.0).to_numpy(dtype=float)

        self._prep = {"times": times, "close": close, "ema": ema, "atr": atr, "warmup": np.array([warmup], dtype=np.int64)}
        return {"signals": zeros_i, "sl": zeros_f, "tp": zeros_f, "sizes": zeros_f, "overlays": {}, "execution_mode": "multi"}

    def check_intrabar_basket(self, state: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        open_pos = state.get("open_positions") or []
        if not open_pos:
            self._basket_peak_pct = 0.0
            return None
        bal = max(1e-6, float(state.get("balance") or 10000.0))
        fl_pct = (float(state.get("floating_pnl") or 0.0) / bal) * 100.0
        if fl_pct <= -float(self.params.get("hard_sl_pct", 15.0)):
            self._basket_peak_pct = 0.0
            return {"close_scope": "ALL", "exit_reason": f"Hard SL ({fl_pct:.1f}%)"}
        if fl_pct >= float(self.params.get("basket_tp_pct", 2.0)):
            self._basket_peak_pct = 0.0
            return {"close_scope": "ALL", "exit_reason": f"Basket TP (+{fl_pct:.2f}%)"}
        return None

    def on_bar(self, bar_idx: int, state: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        if self._prep is None or bar_idx < int(self._prep["warmup"][0]) or bar_idx >= len(self._prep["close"]):
            return None
        px = float(self._prep["close"][bar_idx])
        ema = float(self._prep["ema"][bar_idx])
        atr = max(1e-6, float(self._prep["atr"][bar_idx]))
        digits = int(state.get("digits") or 2)
        open_pos = state.get("open_positions") or []
        buy_legs = [p for p in open_pos if p.get("side") == "BUY" or p.get("type") == "LONG"]

        # Example Conditional Close 1: LIFO Pruning when holding >= 4 BUY legs & newest + worst net > 0
        if len(buy_legs) >= 4:
            newest, worst = buy_legs[-1], min(buy_legs[:-1], key=lambda x: float(x.get("pnl") or 0.0))
            if float(newest.get("pnl") or 0.0) > 0 and (float(newest.get("pnl") or 0.0) + float(worst.get("pnl") or 0.0)) > 0:
                return {"close_ids": [str(newest["id"]), str(worst["id"])], "exit_reason": "LIFO Prune"}

        # Example Conditional Close 2: Weighted-Average BUY Basket TP when above avg_entry + ATR*TP
        avg_buy = float(state.get("avg_entry_buy") or 0.0)
        if buy_legs and avg_buy > 0 and px >= avg_buy + atr * 1.2:
            if sum(float(p.get("pnl") or 0.0) for p in buy_legs) > 0:
                return {"close_scope": "BUY", "exit_reason": "Basket Avg TP"}

        # Example Multi-Leg Entry: Scale into dips below EMA & lowest BUY leg
        if len(buy_legs) < int(self.params.get("max_orders", 5)):
            need_entry = (px <= ema - 0.5 * atr) if not buy_legs else (px <= min(float(p["entry_price"]) for p in buy_legs) - atr)
            if need_entry:
                layer = len(buy_legs) + 1
                lot = max(0.01, round(float(self.params.get("base_lot", 0.01)) * (1.2 ** (layer - 1)), 2))
                return {"orders": [{"side": "BUY", "lot": lot, "sl": 0.0, "tp": round(px + atr * 1.5, digits), "tag": f"B{layer}"}]}
        return None
```
- Built-in reference implementation: `backend/strategies/builtins/ema_atr_equity_grid.py` (`EMAAtrEquityGridStrategy`).

### 10.6 AI Common Pitfalls in Multi-Position Mode (Copy-Paste Safeguards)

When writing any `multi_position = True` strategy (`on_bar`), follow these exact patterns so generated code behaves 100% as expected without post-generation fixes:

1. **Lot Control & `max_lot` vs. UI Sizing Mode**:
   - Even if your strategy clamps `lot = min(raw_lot, float(self.params["max_lot"]))`, **UI `sizing_mode = "risk_pct"` (with `sl > 0`) overrides `ord_spec["lot"]` inside `engine.py`**.
   - **Required Practice:** Always embed a header/inline comment (`# IMPORTANT: Select Sizing Mode = "Strategy" in QuantDeck UI to honor custom lot sizing & max_lot cap`) and remind the user explicitly in chat.
2. **Bar Spacing (`min_bar_spacing`) in `on_bar`**:
   ```python
   # Initialize in __init__: self._last_entry_bar = -999999
   # Reset in generate_signals ONLY when: if not self.is_live: self._last_entry_bar = -999999
   min_spacing = int(self.params.get("min_bar_spacing", 0))
   if min_spacing > 0 and (bar_idx - self._last_entry_bar) < min_spacing:
       return None
   # Only after passing ALL entry filters & constructing the order:
   self._last_entry_bar = bar_idx
   return {"orders": [{"side": "BUY", "lot": lot, "sl": sl_p, "tp": tp_p, "tag": "E1"}]}
   ```
   *(Never hardcode timeframe seconds such as `900` or `3600` to fake bar spacing.)*
3. **Opposite-Signal Reversal (`close_scope`, NOT `close_opposite`)**:
   - The engine ignores `self.params["close_opposite"]` whenever a custom `on_bar` method is defined. Always handle opposite exits directly inside `on_bar`:
   ```python
   close_opp = _as_bool(self.params.get("close_opposite", False), False)
   directive: Dict[str, Any] = {}
   if signal == 1:
       if close_opp and int(state.get("sell_count") or 0) > 0:
           directive["close_scope"] = "SELL"
           directive["exit_reason"] = "Signal Reversal"
       if can_open_buy:
           directive["orders"] = [{"side": "BUY", "lot": lot, "sl": sl_p, "tp": tp_p, "tag": "B1"}]
   return directive or None
   ```
4. **Circuit Breaker & Equity-Aware Logic (`state["equity"]`, NOT `self.equity`)**:
   - `self.equity` inside `generate_signals(df)` stays frozen at `initial_capital` during backtesting. Always track peak/daily equity and trigger drawdowns inside `on_bar(bar_idx, state)`:
   ```python
   cur_eq = float(state.get("equity") or state.get("balance") or self.initial_capital)
   self._peak_equity = max(self._peak_equity, cur_eq)
   dd_pct = ((self._peak_equity - cur_eq) / max(1e-6, self._peak_equity)) * 100.0
   if dd_pct >= float(self.params.get("max_dd_pause_pct", 10.0)):
       if state.get("open_count", 0) > 0:
           return {"close_scope": "ALL", "exit_reason": f"Circuit Breaker DD {dd_pct:.1f}%"}
       return None  # Pause new entries until manually reset / cooled down
   ```

### 10.7 Native Pending Orders (`BUY_LIMIT`, `SELL_LIMIT`, `BUY_STOP`, `SELL_STOP`), Expiry, OCO & Single-Order Pending Series

QuantDeck's Backtest Engine (`engine.py`), Live Engine (`live_engine.py`), and External Bot Runner (`external_bot_runner.py`) natively support **Pending Limit & Stop Orders** in **both** `multi_position = True` (`on_bar`) and single-order (`generate_signals`) modes with realistic True Bid/Ask execution physics.

#### A. True Bid/Ask Trigger & Gap-Fill Rules (Conservative Same-Bar Guard)
| Order Type | Placement Validation (at Bar `i` Open) | Fill Condition (on Bar `i` OHLC) | Fill Price (Gap-Aware) |
| :--- | :--- | :--- | :--- |
| **`BUY_LIMIT`** | `trigger_price < ask_open - min_dist` | `ask_low <= trigger_price` | `min(ask_open, trigger_price)` |
| **`SELL_LIMIT`** | `trigger_price > bid_open + min_dist` | `bid_high >= trigger_price` | `max(bid_open, trigger_price)` |
| **`BUY_STOP`** | `trigger_price > ask_open + min_dist` | `ask_high >= trigger_price` | `max(ask_open, trigger_price)` *(adverse gap slippage)* |
| **`SELL_STOP`** | `trigger_price < bid_open - min_dist` | `bid_low <= trigger_price` | `min(bid_open, trigger_price)` *(adverse gap slippage)* |

> **Conservative Same-Bar SL-Only Guard:** If a pending order fills during bar `i`, the engine checks whether its `sl` is hit on that same bar (`bid_low <= sl` for `LONG`, `ask_high >= sl` for `SHORT`, tagged `"SL (Same-Bar)"`), and **never** grants optimistic same-bar TP windfalls without tick order certainty.

#### B. Multi-Position / `on_bar` Pending Order Schema & Cancel Directives
- **`state` separation:** `state["open_positions"]` / `state["open_count"]` / `state["floating_pnl"]` contain **filled positions only**; resting pending orders live in **`state["pending_orders"]`** and **`state["pending_count"]`** (with `id`, `side`, `order_type`, `full_side`, `trigger_price`, `lot_size`, `sl`, `tp`, `placed_time`, `oco_group`).
- **Pending order dict keys** (inside `"orders"` or `"pending_orders"` list returned by `on_bar`):
  - `"side"`: `"BUY_LIMIT"`, `"SELL_LIMIT"`, `"BUY_STOP"`, `"SELL_STOP"` (or `"side": "BUY"` + `"order_type": "LIMIT"` / `"STOP"`)
  - `"price"` (or `"trigger_price"`): exact positive trigger price (`float`)
  - `"lot"`, `"sl"`, `"tp"`: position lot (`float`) and stop/target relative to `price`
  - `"expire_bars"`: optional integer bar lifetime (`0` = Good-Til-Cancelled)
  - `"oco_group"`: optional string; filling one order automatically cancels all sibling orders sharing the same `oco_group`
  - `"tag"`: short label (e.g., `"BRK_STP"`, `"RT_LMT"`)
- **Cancel Directives** (processed **before** new orders on the same bar for atomic cancel-and-replace):
  - `"cancel_pending_scope"`: `"ALL"`, `"BUY"`, `"SELL"`, `"LIMIT"`, `"STOP"`, `"BUY_LIMIT"`, `"SELL_LIMIT"`, `"BUY_STOP"`, or `"SELL_STOP"`
  - `"cancel_pending_ids"`: list of pending order IDs (e.g., `[po["id"]]`)
  - `"cancel_pending_oco"`: string matching `po["oco_group"]`
- **Summary telemetry:** `summary` automatically reports `pending_placed_count`, `pending_filled_count`, `pending_expired_count`, `pending_cancelled_count`, and `pending_rejected_count`.
- **Equity Step-Ladder Helper:** `BaseStrategy.step_ladder_max_lot(equity, step_usd=500.0, lot_step=0.01)` computes `$0–$500 -> 0.01`, `$501–$1,000 -> 0.02`, `$1,001–$1,500 -> 0.03`, etc. (Remember to set UI **Sizing Mode = `"Strategy"`** when capping lots dynamically!)

#### C. Recipe: Breakout Stop OCO & Deep-Retest Limit (`on_bar`)
```python
# Cancel stale pending orders before placing a fresh OCO bracket around range [box_lo, box_hi]
if state.get("open_count", 0) == 0 and valid_squeeze_box:
    return {
        "cancel_pending_scope": "ALL",
        "pending_orders": [
            {
                "side": "BUY_STOP",
                "price": round(box_hi + 0.15 * atr, digits),
                "lot": lot,
                "sl": round(box_hi - 1.5 * atr, digits),
                "tp": round(box_hi + 3.0 * atr, digits),
                "expire_bars": 12,
                "oco_group": "BOX_OCO",
                "tag": "B_STP",
            },
            {
                "side": "SELL_STOP",
                "price": round(box_lo - 0.15 * atr, digits),
                "lot": lot,
                "sl": round(box_lo + 1.5 * atr, digits),
                "tp": round(box_lo - 3.0 * atr, digits),
                "expire_bars": 12,
                "oco_group": "BOX_OCO",
                "tag": "S_STP",
            },
        ],
    }

# Or after an M5 breakout close upward, place a single Deep-Retest BUY_LIMIT at the broken edge:
if bullish_breakout_close and state.get("open_count", 0) == 0:
    trig = round(box_hi, digits)
    return {
        "cancel_pending_scope": "LIMIT",
        "pending_orders": [{
            "side": "BUY_LIMIT",
            "price": trig,
            "lot": lot,
            "sl": round(trig - 1.2 * atr, digits),
            "tp": round(trig + 3.0 * atr, digits),
            "expire_bars": 12,
            "tag": "RT_LMT",
        }],
    }
```

#### D. Single-Order Pending Series (`multi_position = False`)
Simple single-trade strategies can keep `multi_position = False` and include three optional aligned `pd.Series` in the dict returned by `generate_signals(df)`:
- `"order_types"`: `"MARKET"`, `"LIMIT"`, or `"STOP"` per bar
- `"entry_prices"`: trigger price (`float`) on signal bars (`0.0` otherwise)
- `"expire_bars"`: optional integer bar lifetime (`0` = GTC)

### 10.8 Native Server-Side Move SL to Entry / Trailing SL (`modify_positions`)

Instead of tracking a "virtual stop-loss" in Python and calling `close_ids` at bar close (which leaves positions unprotected if internet disconnects), return **`"modify_positions"`** from `on_bar()` or `check_intrabar_basket()` so QuantDeck updates the **real broker-side SL/TP** via `order_router.amend_sltp()` and mirrors exact intrabar fills in `engine.py`.

- **Schema:** `"modify_positions": [{"id": str(p["id"]), "sl": new_sl_or_none, "tp": new_tp_or_none}]`
- **Preserve Unchanged Level:** Passing `None` (or omitting `"sl"` / `"tp"`) leaves the existing stop or target untouched.
- **Safety Validation:** QuantDeck enforces `LONG SL < bid`, `SHORT SL > ask`, and minimum stop-level distance against the current quote; invalid moves are silently rejected without corrupting existing orders.
- **Summary Telemetry:** `summary["sltp_modified_count"]` counts every accepted modification in Backtest.
- **Compact Break-Even / Trailing Recipe:**
```python
mods = []
for pos in state.get("open_positions") or []:
    is_buy = (pos.get("side") == "BUY" or pos.get("type") == "LONG")
    ep = float(pos["entry_price"])
    cur_sl = float(pos.get("sl") or 0.0)
    mfe = (cur_high - ep) if is_buy else (ep - cur_low)
    if mfe >= trig_r * sl_dist:
        new_sl = round(ep + (lock_r * sl_dist if is_buy else -lock_r * sl_dist), digits)
        if (is_buy and new_sl > cur_sl + 1e-6 and new_sl < cur_bid) or (
            (not is_buy) and (cur_sl == 0.0 or new_sl < cur_sl - 1e-6) and new_sl > cur_ask
        ):
            mods.append({"id": str(pos["id"]), "sl": new_sl, "tp": None})
if mods:
    return {"modify_positions": mods}
```

---

## 🧠 Section 11: Machine Learning & Reinforcement Learning Strategy + Companion Trainer (`has_model = True`)

When building any strategy that relies on a trained ML/RL model (Random Forest, Gradient Boosting, Logistic Regression, HMM, PPO/DQN Neural Networks, etc.), QuantDeck uses a **3-part layout** and a **2-Tier Library Policy** so both `scikit-learn`/`joblib` models and heavy PyTorch/RL models train cleanly and backtest at high speed:

### 11.1 Standard 3-Part Directory Layout & 2-Tier Library Policy
1. **Inference Strategy (`custom_strategies/<strategy_id>.py`)**:
   - Subclasses `BaseStrategy` with `has_model = True` (and optional `model_room = "<strategy_id>"`).
   - Implements `@classmethod def get_train_param_defs(cls) -> List[Dict[str, Any]]` defining training hyperparameters shown in QuantDeck's **🧠 Train Model** modal.
   - **Tier 1 (Bundled in QuantDeck `requirements.txt`)**: `scikit-learn` (`sklearn`), `joblib`, `hmmlearn`, `arch`, `scipy`, `ta` may be lazy-imported inside `generate_signals(df)` / helper methods—**MANDATORY:** run **batch inference once across the whole feature matrix** (`probs = model.predict_proba(X_all)`) outside any bar loop and store results in `_INFERENCE_CACHE` (never call `model.predict(row)` per bar!).
   - **Tier 2 (Optional Heavy Frameworks)**: `torch`, `stable-baselines3`, `gymnasium`, `xgboost`, `lightgbm` should either export portable pure-NumPy `.pkl` weights (Pattern B below) or guard lazy imports with `try/except ImportError` + batch inference.
   - Provides a clean heuristic fallback (or holds flat) when no trained model file exists yet so the strategy never crashes before its first training run.
2. **Companion Trainer (`custom_strategies/trainers/train_<strategy_id>.py`)**:
   - Auto-discovered by `StrategyRegistry` and executed in a detached console window via QuantDeck's **🧠 Train Model** floating workstation (`backend/backtest/external_trainer_runner.py`).
   - Declares `REQUIRED_PACKAGES = [...]` (e.g., `["scikit-learn", "joblib"]` or `["stable-baselines3", "torch"]`) at module top level so QuantDeck resolves an appropriate Python/Conda environment and **auto-installs missing Tier 2 packages via `pip`** on first train, while keeping heavy `import` statements **lazy inside `train_strategy_model(...)`**.
   - **MANDATORY English Hyperparameter & Duration Guidance (UI Floating Advisor Contract)**:
     - Always write all UI labels, `"help"`, `"recommended"`, and `get_train_guide()` text in **clear English** (QuantDeck handles localization automatically).
     - Inside `get_train_param_defs()`, include `"recommended"` (e.g. `"200,000"`) and `"help"` (1–2 plain-English sentences explaining what the parameter controls and when to increase/decrease it) on **every hyperparameter**. Keep `get_train_param_defs()` as a single **pure Python literal `return [...]`** so `StrategyRegistry`'s safe AST parser extracts it cleanly without importing Tier 2 ML libraries.
     - Implement `get_train_guide() -> Dict[str, Any]` (returning a **pure Python literal `return {...}`**) containing:
       - `"summary"`: 1–2 sentence English explanation of what the model learns and outputs.
       - `"recommended_horizon"`: per-timeframe dictionary (`"M1"`, `"M5"`, `"M15"`, `"M30"`, `"H1"`, `"H4"`, `"D1"`, `"default"`) specifying `{"months": int, "min_bars": int, "ideal_bars": "str"}` so QuantDeck's Floating Train Window advises the user on historical duration & bar count automatically.
       - `"tips"`: 2–4 actionable English training tips (bullet list).
       - `"presets"`: 2–3 one-click hyperparameter preset dicts (`id`, `label`, `desc`, `est_time`, `recommended`, `params`) so non-coders can pick Quick Test / Recommended / Deep Production without guessing hyperparameters.
   - Implements `train_strategy_model(df, symbol, timeframe, output_dir, strategy_params=None, train_params=None, output_model_name=None) -> Dict[str, Any]`.
   - Whenever generating an ML/RL strategy, **explicitly tell the user in your response** where to place each generated file:
     1. Strategy file → `custom_strategies/<strategy_id>.py`
     2. Companion trainer → `custom_strategies/trainers/train_<strategy_id>.py`
     3. Trained models auto-save → `custom_strategies/models/<strategy_id>/` (after clicking **🧠 Train Model** → **🔄 Refresh Models**).
3. **Strategy Model Room (`custom_strategies/models/<strategy_id>/`)**:
   - Stores trained `.pkl` / `.joblib` model files + `manifest.json` exclusively for that strategy.
   - Resolve the room dynamically via `_STRATEGY_STEM = os.path.splitext(os.path.basename(os.path.abspath(__file__)))[0]` (`os.path.join(here, "models", _STRATEGY_STEM)`) so cloning the strategy creates an isolated Model Room automatically.
   - **Empty Model Room Dropdown Rule**: When scanning `models/<strategy_id>/` to populate `model_file` options in `get_param_defs()`, **NEVER** return a hardcoded phantom `.pkl` filename when the folder has no model files yet — return `["(No model trained yet — Train first)"]` (QuantDeck's `StrategyRegistry` also enforces this automatically), and treat any `model_file` value starting with `"("` or `"auto"` as "no model selected" during inference fallback.

### 11.2 Pattern A (`scikit-learn` + `.joblib`) vs. Pattern B (Portable Pure-NumPy + `.pkl`)

> 🚨 **STRICT SERIALIZATION SEPARATION — NEVER MIX `joblib` AND `pickle`:**
> **NEVER load a `joblib.dump()` bundle with `pickle.load()`** (even if the filename ends in `.pkl` — `joblib.dump()` writes custom NumPy/compression framing that crashes `pickle.load()` with `UnpicklingError` / invalid load key errors). Pick **either** Pattern A **or** Pattern B cleanly, and match the saver, extension, loader, and cache 1:1 between `train_<strategy_id>.py` and `<strategy_id>.py`:
> - **Pattern A (`.joblib` only):** `joblib.dump(...)` in trainer ↔ `joblib.load(...)` + `_JOBLIB_MODEL_CACHE` in strategy.
> - **Pattern B (`.pkl` only):** `pickle.dump(..., protocol=4)` in trainer ↔ `pickle.load(...)` + `_PKL_MODEL_CACHE` in strategy.

- **Pattern A — `scikit-learn` + `joblib` (`.joblib` Only; Tier 1 Recommended for Random Forest, HistGradientBoosting, Logistic Regression)**:
  - In `train_<strategy_id>.py`: save **exclusively** with **`joblib.dump(payload, out_path)`** using a **`.joblib`** filename (`{"model": clf, "scaler": scaler, "feature_meta": ..., "horizon": ...}`).
  - In `<strategy_id>.py`: lazy-import `joblib`, load **exclusively** with **`joblib.load(abs_path)`**, cache loaded dict in **`_JOBLIB_MODEL_CACHE[(abs_path, mtime)]`**, compute `X_all` vectorized, execute **`probs = clf.predict_proba(scaler.transform(X_all))`** ONCE outside the loop, and cache outputs in `_INFERENCE_CACHE`.
  - **NEVER mix `pickle.dump()` or `pickle.load()` into Pattern A.**
- **Pattern B — Portable Pure-NumPy + `pickle` (`.pkl` Only; Recommended for PyTorch / SB3 PPO & Causal HMM)**:
  - Never pickle raw `PyTorch` / `cloudpickle` objects across Python 3.11↔3.12 or NumPy 1.x↔2.x. Pack weights as portable little-endian float32 byte dicts:
    ```python
    def _pack_array(arr: np.ndarray) -> dict:
        a = np.ascontiguousarray(arr, dtype="<f4")
        return {"shape": tuple(int(x) for x in a.shape), "dtype": "float32", "data": a.tobytes()}

    def _unpack_array(obj) -> np.ndarray:
        if isinstance(obj, dict) and "data" in obj and "shape" in obj:
            return np.frombuffer(obj["data"], dtype="<f4").reshape(obj["shape"]).astype(np.float32, copy=True)
        return np.ascontiguousarray(np.asarray(obj, dtype=np.float32))
    ```
  - In `train_<strategy_id>.py`: save **exclusively** with **`pickle.dump(payload, f, protocol=4)`** using a **`.pkl`** filename, and update `manifest.json` by **merging** with existing model entries.
  - In `<strategy_id>.py`: load **exclusively** with **`pickle.load(f)`** and cache in **`_PKL_MODEL_CACHE[(abs_path, mtime)]`**. **NEVER call `pickle.load()` on a file written with `joblib.dump()`.**
- Inside `<strategy_id>.py`, always maintain:
  1. `_JOBLIB_MODEL_CACHE[(abs_path, mtime)]` for Pattern A (`joblib.load`) **OR** `_PKL_MODEL_CACHE[(abs_path, mtime)]` for Pattern B (`pickle.load`) — strictly matched, so model files load once from disk.
  2. `_INFERENCE_CACHE[(n, first_ts, last_ts, last_close, ..., model_cache_id)]` so Optuna trials reuse vectorized ML/RL predictions in `< 1ms` per trial.
- **Critical ML / HMM Correctness Rules (Prevent Common Inference & Training Bugs)**:
  1. **Causal HMM Only & `hmmlearn.covars_` 3D Shape Trap**: NEVER call `hmm.predict(X_all)` or `hmm.predict_proba(X_all)` over the full history inside `<strategy_id>.py` — `hmmlearn` runs Viterbi / Forward-Backward smoothing, which introduces **lookahead bias** (future bars alter past regime labels). Instead, pack `startprob_`, `transmat_`, `means_`, and diagonal variances as Pure-NumPy arrays and run a **causal forward-only filter** ($P(S_t \mid X_{1:t})$). Always remember that `hmmlearn.GaussianHMM.covars_` **returns a 3D `(K, D, D)` tensor even when `covariance_type="diag"`** — extract diagonal variances via `np.diagonal(hmm.covars_, axis1=1, axis2=2)` during export (and guard `if covars.ndim == 3:` during inference) to avoid `(N, D)` vs `(D, D)` broadcast errors.
  2. **Trainer Warmup Slice Rule**: In `train_<strategy_id>.py`, NEVER rely on `.dropna()` after calling `.fillna(0.0)` on rolling indicators — explicitly slice off the longest indicator warmup (`X = X[warmup:]`) BEFORE calling `scaler.fit_transform()` / `model.fit()` so zero-padded warmup transients do not distort scaling or regime fitting.
  3. **Feature-Metadata Parity Rule**: Save feature hyperparameters (e.g., lookback lengths, feature names) inside `payload["feature_meta"]`, and whenever a trained bundle is loaded in `<strategy_id>.py`, read those exact values from `payload["feature_meta"]` (using `self.params` only in heuristic fallback mode) so inference features always match training features 1:1.
  4. **Direction-Aware Meta-Labeling Rule**: **If filtering both LONG and SHORT entries, label direction-aware (TP hit before SL) or train per-direction models — never apply an upward-only label to SHORT signals.** Specifically, when training a binary meta-filter (`y ∈ {0, 1}` for "execute trade vs. skip"), evaluate a triple-barrier / TP-before-SL outcome aligned to each candidate signal's side (price reaches `entry + TP` before `entry - SL` for `LONG`; `entry - TP` before `entry + SL` for `SHORT`), or train separate `long_model` and `short_model` classifiers (or a symmetric 3-class `{-1, 0, +1}` model) — never score SHORT entries with `P(future_close > close)`.

### 11.3 Minimal Companion Trainer Template (`custom_strategies/trainers/train_my_ml_strategy.py`)
> **Pattern A Template (`joblib.dump` → `.joblib`):** Load ONLY with `joblib.load()` — **NEVER load a `joblib.dump()` bundle with `pickle.load()`**.
> **Meta-Labeling Rule:** If filtering both LONG and SHORT entries, label direction-aware (TP hit before SL) or train per-direction models — never apply an upward-only label to SHORT signals.

```python
import os
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional
import numpy as np
import pandas as pd

REQUIRED_PACKAGES = ["scikit-learn", "joblib"]

def get_train_param_defs() -> List[Dict[str, Any]]:
    # IMPORTANT: Keep as pure Python literal `return [...]` so QuantDeck AST parser reads it without ML imports.
    return [
        {
            "key": "train_split",
            "label": "Train Split Ratio",
            "type": "float",
            "default": 0.80,
            "recommended": "0.80",
            "help": "Chronological fraction of oldest bars used for training; remaining newest bars are held out for Out-of-Sample validation.",
            "min": 0.55,
            "max": 0.95,
            "step": 0.05,
        },
        {
            "key": "lookahead_bars",
            "label": "Target Horizon (Bars)",
            "type": "int",
            "default": 8,
            "recommended": "8",
            "help": "Forward return window used to label buy/sell targets. Larger values capture broader swings (fewer trades).",
            "min": 2,
            "max": 48,
            "step": 1,
        },
    ]


def get_train_guide() -> Dict[str, Any]:
    # IMPORTANT: Keep as pure Python literal `return {...}` so QuantDeck's floating Train Window renders guidance in English.
    return {
        "summary": "Trains a Random Forest classifier on stationary rolling features and exports scaler + weights (.joblib) into the Model Room.",
        "recommended_horizon": {
            "M5": {"months": 9, "min_bars": 8000, "ideal_bars": "12,000 - 35,000 bars (6 - 12 months)"},
            "M15": {"months": 18, "min_bars": 6000, "ideal_bars": "10,000 - 30,000 bars (12 - 24 months)"},
            "H1": {"months": 36, "min_bars": 4000, "ideal_bars": "6,000 - 15,000 bars (2 - 4 years)"},
            "default": {"months": 12, "min_bars": 5000, "ideal_bars": "8,000 - 25,000 bars (6 - 18 months)"},
        },
        "tips": [
            "Train on the same symbol & timeframe you plan to trade or backtest.",
            "Include at least 6-18 months of data so the classifier learns across trending and sideways regimes.",
        ],
        "presets": [
            {
                "id": "quick",
                "label": "⚡ Quick Test",
                "desc": "Fast pipeline check (~10s CPU).",
                "est_time": "~10 sec",
                "params": {"train_split": 0.80, "lookahead_bars": 6},
            },
            {
                "id": "recommended",
                "label": "⭐ Recommended",
                "desc": "Balanced generalization setup.",
                "est_time": "~20-45 sec",
                "recommended": True,
                "params": {"train_split": 0.80, "lookahead_bars": 8},
            },
        ],
    }

def train_strategy_model(
    df: pd.DataFrame,
    symbol: str,
    timeframe: str,
    output_dir: str,
    strategy_params: Optional[Dict[str, Any]] = None,
    train_params: Optional[Dict[str, Any]] = None,
    output_model_name: Optional[str] = None,
) -> Dict[str, Any]:
    # Lazy-import ML libraries inside train_strategy_model()
    import joblib
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.preprocessing import StandardScaler

    t_params = dict(train_params or {})
    train_split = float(t_params.get("train_split", 0.80))
    # 1. Build stationary features X (after warmup slice) and direction-aware targets y (chronological split, zero leakage)
    #    META-LABELING RULE: If filtering both LONG and SHORT entries, label direction-aware (TP hit before SL)
    #    or train per-direction models — never apply an upward-only label to SHORT signals.
    # 2. Fit scaler + model on train[:split_idx], evaluate accuracy on val[split_idx:]
    # 3. Save model bundle into output_dir (custom_strategies/models/<strategy_id>/)
    out_dir_path = Path(output_dir).resolve()
    out_dir_path.mkdir(parents=True, exist_ok=True)
    out_name = (output_model_name or f"my_ml_{symbol}_{timeframe}.joblib").strip()
    if not out_name.lower().endswith((".joblib", ".pkl")):
        out_name += ".joblib"
    out_path = out_dir_path / out_name
    # joblib.dump({"model": clf, "scaler": scaler}, out_path)  # Pattern A: load ONLY via joblib.load() — NEVER pickle.load()!
    return {"model_path": str(out_path), "model_filename": out_name}
```
- Reference implementation: `custom_strategies/rl_ppo_eurusd.py` + `custom_strategies/trainers/train_rl_ppo_eurusd.py`.
