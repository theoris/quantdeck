# QuantDeck Custom Indicator — No-Code Guided Prompt Templates (`prompt_indy_nocode.md`)

> **For Non-Coders / Beginners:** You do **not** need any programming knowledge. Simply attach [`custom_indy.md`](./custom_indy.md) to your AI chat (ChatGPT, Claude, Gemini, Cursor), copy the template below in your language, and write **1–2 sentences** describing what you want to see on your chart.
>
> The AI will **analyze your idea first**, ask you **3–4 easy multiple-choice questions with smart recommendations** (no coding jargon), and then build the ready-to-use `.ts` indicator file for `custom_indicators/` once you confirm.

---

## 🇺🇸 English (EN)

```text
I do NOT know how to code. Please help me design and build a QuantDeck Custom Indicator (.ts) strictly following the attached custom_indy.md guide.

[My Idea (In Plain Words)]
- What I want the indicator to help me see or decide: <e.g., "Show me when the trend is clearly up or down, and mark good buy/sell entry points without cluttering the chart.">
- Market / Timeframe I trade most: <e.g., "Gold (XAUUSD) on M15" or "Any">

[How I Want You (the AI) to Help Me]
1. First, analyze my idea and DO NOT generate code yet.
2. Explain your plan in simple, non-technical trading terms (no programming jargon).
3. Ask me 3–4 short, easy questions with Recommended options (A / B / C) so I can choose:
   - Where to show it (on the price chart vs. a separate bottom window)
   - Visual style (lines, colored zones/boxes, buy/sell arrows, or a summary HUD panel)
   - Sensitivity / signal frequency (fast scalping vs. smooth swing trend)
   - What settings I should be able to adjust later
4. Once I reply with my choices (or say "use recommended"), generate the complete, crash-free .ts file following all technical rules in custom_indy.md (keep any price/level labels cleanly to the right of the latest candle without covering new bars per Section 5.5; if ML/HMM weights are used, apply Section 12 with `this.hasModel = true`, `this.modelSource`, `this.engine.fetchModelWeights()`, a Heuristic Fallback, and a companion `custom_indicators/trainers/train_<id>.py` if not sharing a strategy room).
```

---

## 🇹🇭 ไทย (TH)

```text
ฉันไม่รู้เรื่องการเขียนโค้ดเลย โปรดช่วยออกแบบและสร้าง QuantDeck Custom Indicator (.ts) โดยปฏิบัติตามคู่มือ custom_indy.md ที่แนบมานี้อย่างเคร่งครัด

[สิ่งที่ฉันอยากได้ (อธิบายด้วยภาษาธรรมดา)]
- อยากให้ตัวชี้วัดนี้ช่วยดูอะไร หรือช่วยตัดสินใจเรื่องอะไร: <เช่น "อยากให้ช่วยดูเทรนด์ขาขึ้น/ขาลงแบบชัดๆ และชี้จุดที่น่าเข้า Buy/Sell โดยไม่ให้กราฟรก">
- สินค้า / Timeframe ที่เทรดประจำ: <เช่น "ทองคำ XAUUSD กราฟ M15" หรือ "ใช้ได้ทั่วไป">

[ขั้นตอนที่อยากให้ AI ช่วย]
1. ให้วิเคราะห์ไอเดียของฉันก่อน และ **ยังไม่ต้องเขียนโค้ดทันที**
2. สรุปแนวคิดการทำงานเป็นภาษาคนเทรดที่เข้าใจง่าย (ไม่ต้องใช้ศัพท์เทคนิคโค้ด)
3. ตั้งคำถามสั้นๆ 3–4 ข้อ พร้อม **ตัวเลือกแนะนำ (A / B / C)** ให้ฉันเลือกง่ายๆ ได้แก่:
   - ตำแหน่งที่แสดงผล (ทับบนกราฟราคา หรือ แยกหน้าต่างด้านล่าง)
   - รูปแบบที่แสดงบนกราฟ (เส้น, โซนสี/กล่อง, ลูกศร Buy/Sell, หรือตารางสรุปมุมจอ)
   - ความไวของสัญญาณ (จับจังหวะเร็วสำหรับ Scalping หรือ กรองสัญญาณให้นิ่งสำหรับดูเทรนด์)
   - ค่าที่อยากให้ปรับแต่งได้เองในหน้า Settings
4. เมื่อฉันตอบเลือกตัวเลือกแล้ว (หรือบอกว่า "ใช้ตามที่แนะนำได้เลย") ให้สร้างไฟล์ .ts ที่สมบูรณ์พร้อมใช้งานตามกฎทั้งหมดใน custom_indy.md ทันที (ให้วางป้ายระดับราคา/คำสั่งฝั่งขวาของแท่งล่าสุดและไม่ซ้อนทับแท่งเทียนใหม่ตาม Section 5.5; หากใช้ ML/HMM ให้ทำตาม Section 12 โดยใส่ `this.hasModel = true`, `this.modelSource`, โหลด weights ผ่าน `this.engine.fetchModelWeights()`, มีสูตรสำรอง Heuristic Fallback และสร้าง `custom_indicators/trainers/train_<id>.py` คู่กันกรณีไม่ได้แชร์ห้องโมเดลกับ Strategy)
```

---

## 🇨🇳 中文 (CN / ZH)

```text
我不懂任何编程。请严格按照附件 custom_indy.md 的规范，帮我设计并生成一个 QuantDeck 自定义指标（.ts）。

[我的想法（用通俗语言描述）]
- 我希望这个指标帮我看到什么或辅助什么决策: <例如："帮我清楚判断多空趋势，并在图表上标出合适的买卖参考点，同时保持画面简洁。">
- 我常交易的品种 / 周期: <例如："黄金 XAUUSD M15" 或 "通用">

[我希望 AI 按以下步骤协助我]
1. 请先分析我的想法，**暂时不要直接生成代码**。
2. 用交易员能听懂的通俗语言概括你的设计方案（不要使用编程术语）。
3. 向我提出 3–4 个简短易懂的选择题，并为每题提供 **推荐选项 (A / B / C)** 供我挑选：
   - 显示位置（叠加在主图K线上，还是单独显示在下方副图窗口）
   - 图表视觉样式（线条、色块区域、买卖箭头，或角落状态看板）
   - 信号灵敏度（偏短线高频，还是过滤杂波的稳健趋势）
   - 希望在设置界面保留哪些常用可调参数
4. 当我回复选择结果后（或回复"按推荐方案生成"），请严格依据 custom_indy.md 生成完整、可直接使用的 .ts 文件。
```

---

## 🇯🇵 日本語 (JP / JA)

```text
私はプログラミングの知識がありません。添付の custom_indy.md に厳密に従って、QuantDeck カスタムインジケーター（.ts）の設計と作成を手伝ってください。

[やりたいこと（普段の言葉で）]
- チャート上で何を見たいか・どんな判断に役立てたいか: <例：「トレンドの上昇・下降を分かりやすく表示し、画面がごちゃごちゃしない形で売買の目安矢印を出したい」>
- 主に取引する銘柄 / 時間足: <例：「ゴールド XAUUSD 15分足」または「汎用」>

[AI へのお願い（進め方）]
1. まず私のアイデアを分析し、**まだコードは書かないでください**。
2. 専門的なプログラム用語を使わず、トレーダー向けの分かりやすい言葉で提案をまとめてください。
3. 私が選びやすいように、**おすすめ案付きの選択式質問（A / B / C）を 3〜4 個** 出してください：
   - 表示場所（価格チャート上に重ねる / 下の別ウィンドウに表示）
   - 見た目のスタイル（ライン、色付きゾーン/ボックス、売買矢印、または HUD サマリーパネル）
   - 反応の速さ（スキャルピング向けの敏感な設定 / ダマシを減らしたトレンド向け設定）
   - 後から設定画面で調整できるようにしたい項目
4. 私が選択肢を返信したら（または「おすすめで作成して」と伝えたら）、custom_indy.md のルール通りに完成版の .ts ファイルを出力してください。
```

---

## 🇰🇷 한국어 (KR / KO)

```text
저는 코딩을 전혀 모릅니다. 첨부된 custom_indy.md 규칙을 엄격히 따라 QuantDeck 커스텀 지표(.ts)를 설계하고 만들어 주세요.

[원하는 아이디어 (쉬운 말로 설명)]
- 이 지표가 차트에서 무엇을 보여주거나 어떤 판단을 도와주길 원하는지: <예: "상승/하락 추세를 한눈에 보기 쉽게 표시하고, 차트가 지저분하지 않게 매수/매도 참고 화살표를 띄워주고 싶어요.">
- 주로 매매하는 종목 / 타임프레임: <예: "골드(XAUUSD) 15분봉" 또는 "범용">

[AI 진행 방식 요청]
1. 먼저 제 아이디어를 분석하고 **아직 코드를 바로 작성하지 마세요**.
2. 코딩 전문 용어 없이 트레이더가 이해하기 쉬운 말로 설계 계획을 설명해 주세요.
3. 제가 고르기 쉽도록 **추천 옵션(A / B / C)이 포함된 간단한 질문 3~4개**를 해주세요:
   - 표시 위치 (가격 차트 위 겹치기 vs 하단 별도 창)
   - 시각화 스타일 (라인, 색상 박스/존, 매수/매도 화살표, 또는 화면 모서리 요약 패널)
   - 신호 민감도 (빠른 단타용 vs 노이즈를 줄인 스윙 추세용)
   - 나중에 설정 창에서 직접 조절할 수 있게 할 항목
4. 제가 선택을 답변하면(또는 "추천대로 만들어 줘"라고 하면) custom_indy.md의 모든 규칙에 맞춰 바로 쓸 수 있는 완성형 .ts 파일을 생성해 주세요.
```

---

## 🇻🇳 Tiếng Việt (VN / VI)

```text
Tôi KHÔNG biết lập trình. Hãy giúp tôi thiết kế và tạo một QuantDeck Custom Indicator (.ts) tuân thủ nghiêm ngặt hướng dẫn custom_indy.md đính kèm.

[Ý tưởng của tôi (bằng ngôn ngữ thông thường)]
- Tôi muốn chỉ báo giúp nhìn thấy hoặc quyết định điều gì: <ví dụ: "Giúp tôi thấy rõ xu hướng tăng/giảm và đánh dấu điểm tham khảo Mua/Bán mà không làm rối biểu đồ.">
- Cặp tiền / Khung thời gian hay giao dịch: <ví dụ: "Vàng XAUUSD khung M15" hoặc "Dùng chung">

[Cách tôi muốn AI hỗ trợ]
1. Trước tiên hãy phân tích ý tưởng của tôi và **CHƯA viết mã ngay**.
2. Giải thích phương án đề xuất bằng ngôn ngữ giao dịch dễ hiểu (không dùng thuật ngữ lập trình).
3. Hỏi tôi 3–4 câu ngắn gọn kèm **gợi ý lựa chọn (A / B / C)** để tôi chọn:
   - Vị trí hiển thị (trực tiếp trên biểu đồ giá hay khung riêng bên dưới)
   - Kiểu hiển thị (đường kẻ, vùng màu/hộp, mũi tên Mua/Bán, hay bảng tóm tắt góc màn hình)
   - Độ nhạy tín hiệu (nhanh cho lướt sóng hay mượt để lọc nhiễu theo xu hướng)
   - Các thông số nên cho phép tùy chỉnh trong Settings
4. Sau khi tôi chọn xong (hoặc nói "làm theo gợi ý"), hãy tạo tệp .ts hoàn chỉnh theo đúng mọi quy tắc trong custom_indy.md.
```

---

## 🇪🇸 Español (ES)

```text
NO sé programar. Por favor ayúdame a diseñar y crear un Indicador Personalizado de QuantDeck (.ts) siguiendo estrictamente la guía custom_indy.md adjunta.

[Mi Idea (En Palabras Sencillas)]
- Qué quiero que el indicador me ayude a ver o decidir: <ej., "Quiero ver claramente si la tendencia es alcista o bajista y marcar puntos de entrada Compra/Venta sin recargar el gráfico.">
- Mercado / Temporalidad que opero más: <ej., "Oro XAUUSD en M15" o "Cualquiera">

[Cómo Quiero Que Me Ayudes]
1. Primero analiza mi idea y **NO generes código todavía**.
2. Explica tu propuesta en términos sencillos de trading (sin jerga técnica de programación).
3. Hazme 3–4 preguntas cortas con **opciones recomendadas (A / B / C)** para elegir:
   - Dónde mostrarlo (encima del gráfico de precios o en una ventana inferior separada)
   - Estilo visual (líneas, zonas/cajas de color, flechas de Compra/Venta o panel resumen HUD)
   - Sensibilidad (rápido para scalping o filtrado y suave para tendencia)
   - Qué ajustes debería poder cambiar después en la configuración
4. Cuando te responda mis elecciones (o te diga "usa lo recomendado"), genera el archivo .ts completo y listo para usar según todas las reglas de custom_indy.md.
```

---

## 🇩🇪 Deutsch (DE)

```text
Ich kann NICHT programmieren. Bitte hilf mir, einen QuantDeck Custom Indicator (.ts) strikt nach der beigefügten Anleitung custom_indy.md zu entwerfen und zu erstellen.

[Meine Idee (In einfachen Worten)]
- Was der Indikator mir zeigen oder bei welcher Entscheidung er helfen soll: <z. B. „Ich möchte klar erkennen, ob ein Aufwärts- oder Abwärtstrend vorliegt, und gute Kauf-/Verkaufspunkte sehen, ohne dass der Chart überladen wirkt.“>
- Markt / Zeiteinheit, die ich meistens handle: <z. B. „Gold XAUUSD auf M15“ oder „Allgemein“>

[Wie du mir dabei helfen sollst]
1. Analysiere zuerst meine Idee und **erstelle noch keinen Code**.
2. Erkläre deinen Vorschlag in verständlicher Trading-Sprache (ohne Programmier-Fachjargon).
3. Stelle mir 3–4 kurze Fragen mit **empfohlenen Auswahlmöglichkeiten (A / B / C)**:
   - Wo soll er angezeigt werden (direkt im Preischart oder in einem separaten Fenster darunter)
   - Visueller Stil (Linien, farbige Zonen/Boxen, Kauf-/Verkaufspfeile oder ein HUD-Infopanel)
   - Signal-Empfindlichkeit (schnell für Scalping oder geglättet für ruhige Trendfolge)
   - Welche Einstellungen ich später im Menü anpassen können möchte
4. Sobald ich meine Auswahl antworte (oder „nimm deine Empfehlung“ sage), erstelle die vollständige, fehlerfreie .ts-Datei nach allen Regeln aus custom_indy.md.
```

---

## 🇸🇦 العربية (AE / AR)

```text
أنا لا أعرف البرمجة إطلاقًا. أرجو مساعدتي في تصميم وبناء مؤشر مخصص لـ QuantDeck بصيغة (.ts) مع الالتزام التام بدليل custom_indy.md المرفق.

[فكرتي (بكلمات بسيطة)]
- ما الذي أريد أن يساعدني المؤشر في رؤيته أو اتخاذ القرار بشأنه: <مثال: "أريد رؤية الاتجاه الصاعد أو الهابط بوضوح وتحديد نقاط شراء/بيع مناسبة دون ازدحام الشارت.">
- السوق / الإطار الزمني الذي أتداوله غالبًا: <مثال: "الذهب XAUUSD على فريم M15" أو "عام">

[كيف أريدك أن تساعدني]
1. حلّل فكرتي أولًا و**لا تكتب أي كود برمجي بعد**.
2. اشرح خطتك بلغة تداول بسيطة وواضحة (بدون مصطلحات برمجية معقدة).
3. اسألني 3–4 أسئلة قصيرة مع **خيارات مقترحة (A / B / C)** لأختار منها:
   - مكان العرض (فوق الشموع على الشارت الرئيسي أم في نافذة منفصلة بالأسفل)
   - الشكل المرئي (خطوط، مناطق/مربعات ملونة، أسهم شراء/بيع، أم لوحة ملخص HUD)
   - حساسية الإشارات (سريعة للسكالبينج أم مفلترة للاتجاه العام)
   - الإعدادات التي يفضل أن أتمكن من تعديلها لاحقًا
4. بمجرد أن أختار (أو أقول "استخدم التوصية")، قم بإنشاء ملف .ts الكامل والجاهز للعمل وفق جميع قواعد custom_indy.md.
```
