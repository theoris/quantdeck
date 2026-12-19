# QuantDeck v2.4.50 — เวิร์กสเตชันกราฟวิเคราะห์เชิงสถาบันและระบบส่งคำสั่งเทรดหลายโบรกเกอร์พร้อมกัน

> **รวมทุกฟังก์ชันบนเดสก์ท็อปในแอปพลิเคชันเดียว ทั้งการดูกราฟขั้นสูง แบ็กเทสต์กลยุทธ์ และบอทเทรดอัตโนมัติ** ครอบคลุม Forex, ทองคำ (Gold), คริปโตเคอร์เรนซี, ดัชนีระดับโลก, หุ้นสหรัฐฯ รวมถึงหุ้นไทย SET และอนุพันธ์ TFEX  
> เชื่อมต่อ **MT5, cTrader และ SimpleFX** ได้พร้อมกันบนหน้าจอเดียว วาดกราฟด้วยเครื่องมือวิเคราะห์ระดับสถาบันกว่า 70 ชนิด ทำแบ็กเทสต์พร้อมระบบ Optuna Optimizer รันบอทเทรดอัตโนมัติ 24/7 และจัดการความเสี่ยงพอร์ตโฟลิโอผ่าน Execution Toolbox แบบรวมศูนย์

![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20x64-blue)
![Python](https://img.shields.io/badge/runtime-Python%203.12-yellow)
![Languages](https://img.shields.io/badge/UI-9%20languages-green)
![License Tiers](https://img.shields.io/badge/tiers-Free%20%7C%20Trial%20%7C%20Pro%20%7C%20Premium-orange)
![Download Size](https://img.shields.io/badge/download-~4%20MB-brightgreen)
[![GitHub Downloads](https://img.shields.io/github/downloads/theoris/quantdeck/total?color=brightgreen&label=Downloads)](https://github.com/theoris/quantdeck/releases)
[![Discord](https://img.shields.io/badge/Discord-Community-5865F2?logo=discord&logoColor=white)](https://discord.gg/E9ZmQx2u3K)
[![YouTube](https://img.shields.io/badge/YouTube-@QuantDeck-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@QuantDeck)
[![X](https://img.shields.io/badge/X-@theoris-black?logo=x&logoColor=white)](https://x.com/theoris)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Support-yellow?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/quantdeck)

---

> 🌍 **เลือกอ่านเอกสารตามภาษาของคุณ:**  
> [English](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.md) • [ไทย](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.th.md) • [中文](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.zh.md) • [日本語](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.ja.md) • [한국어](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.ko.md) • [Tiếng Việt](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.vi.md) • [Español](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.es.md) • [Deutsch](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.de.md) • [العربية](https://github.com/theoris/quantdeck/blob/main/docs/GITHUB_RELEASE.ar.md)

---

## 🚀 ทำไมต้องเลือก QuantDeck?

| | คุณสมบัติเด่น | ประโยชน์ที่เทรดเดอร์จะได้รับโดยตรง |
| :---: | :--- | :--- |
| ⚡ | **เทรดหลายโบรกเกอร์พร้อมกันในจอเดียว** | เปิดใช้งาน **MetaTrader 5**, **cTrader Open API** และ **SimpleFX** พร้อมกัน โดยแต่ละช่องชาร์ตแยกการเชื่อมต่อไปยังโบรกเกอร์เป้าหมายอย่างอิสระ มั่นใจได้ว่าคำสั่งจะไม่ถูกยิงข้ามโบรกเกอร์ |
| 📈 | **เวิร์กสเตชันกราฟระดับสถาบัน** | ปรับเลย์เอาต์กราฟหลายช่องได้อิสระ (1×1, 2×1, 2×2, 3×1, 4×1) พร้อมซิงก์กากบาทและไทม์เฟรม พร้อมเครื่องมือวาดกว่า **70+ รายการ** (Trendlines, Channels, Pitchforks, Circle Sector, Gann, Fibonacci, Elliott Waves, Harmonic และไม้บรรทัดวัดระยะ PnL) |
| 📊 | **เครื่องมือ Volume และ Order Flow** | **Anchored VWAP** พร้อมแถบเบี่ยงเบนมาตรฐาน (±1σ, ±2σ), **Fixed Range** และ **Anchored Volume Profile** พร้อมคำนวณจุด POC และ Value Area 70% (VAH/VAL) ให้อัตโนมัติ |
| 🎯 | **เทรดสดบนกราฟ & ปรับเส้นแบบ Interactive** | แผง Quick Trade HUD สั่งซื้อขายในคลิกเดียว วางออเดอร์ Pending แบบ Limit/Stop พร้อมลากเส้น SL/TP บนแท่งเทียน และมีปุ่ม `×` สำหรับกดยกเลิก SL/TP ทันที |
| 🧰 | **ระบบจัดการออเดอร์ขั้นสูง (Toolbox)** | **Stepped Trailing SL** (เลื่อนขยับล็อกกำไรแบบขั้นบันไดพร้อม Spread Guard กันโบรกรีเจกต์), **Multi-Target Scale-Out** แบ่งไม้แบ่งปิด TP หลายเป้าหมาย และปุ่มปิดรวดเดียว Close All / Cancel All |
| 💰 | **แสดงสถานะบัญชีและ Margin ตรงตามจริง** | คำนวณค่า Balance, Equity, Margin, Free Margin และ Margin Level โดยตรงจาก API โบรกเกอร์ (รองรับ usedMargin และ Leverage ของ cTrader อย่างแท้จริง) |
| 🧪 | **แบ็กเทสต์ความเร็วสูง & Optuna Optimizer** | แบ็กเทสต์ประมวลผลแบบเวกเตอร์แสดงจุดเข้า/ออกและเส้น Equity Curve บนกราฟ รายงานสถิติเชิงลึกมาตรฐานสถาบันแบบ MT5 และค้นหาค่าพารามิเตอร์ที่ดีที่สุดผ่าน **Optuna Multi-Objective** (ส่งออก HTML, CSV, JSON) |
| 🤖 | **ระบบรันบอทเทรดสดอัตโนมัติ 24/7** | รันบอทเทรดเป็นโปรเซสเบื้องหลังแยกหน้าต่างคอนโซลอย่างอิสระ ไม่ทำให้กราฟค้าง พร้อมติดตามและควบคุมสถานะบอททั้งหมดได้จากแท็บ **Bot Fleet** |
| 🧠 | **ปัญญาประดิษฐ์และ Machine Learning ในตัว** | จำแนกสภาวะตลาดด้วย HMM Regime Model, พยากรณ์ความผันผวนด้วย GARCH, จัดกลุ่มพฤติกรรมราคาด้วย K-Means, ตรวจจับความผิดปกติด้วย Isolation Forest และมี AI Copilot วิเคราะห์ภาพกราฟ |
| 🌐 | **รองรับ 9 แหล่งข้อมูลและเกตเวย์โบรกเกอร์** | MT5 Desktop IPC, cTrader Open API, SimpleFX API, SET/TFEX (Settrade Open API), Yahoo Finance, Binance Spot/Futures, Polygon.io, TwelveData และไฟล์ Tick Archive ในเครื่อง |
| 🌍 | **รองรับภาษาท้องถิ่นเต็มรูปแบบ 9 ภาษา** | ไทย, English, 中文, 日本語, 한국어, Tiếng Việt, Español, Deutsch และ العربية (RTL) |
| 🪶 | **ขนาดเล็กกะทัดรัดและประมวลผลเร็ว** | ไฟล์ดาวน์โหลดเพียง ~4 MB อินดิเคเตอร์ผ่านการ Pre-transpile และโมดูลคำนวณความถี่สูงคอมไพล์เป็นเนทีฟ C/C++ x64 (`.pyd`) ไม่หน่วงเครื่อง |
| 🔒 | **ปลอดภัยและรักษาความเป็นส่วนตัวสูงสุด** | ทำงานบนเครื่องของคุณเองที่ `127.0.0.1:8765` ข้อมูลบัญชีและ API Key ถูกเก็บไว้ในโฟลเดอร์ `config/app_config.json` ภายในเครื่องเท่านั้น ไม่มีการส่งออกภายนอก |

---

## 📦 ตัวเลือกไฟล์สำหรับดาวน์โหลด

| ไฟล์สำหรับติดตั้ง | ขนาด | คำอธิบายและคำแนะนำ |
| :--- | :---: | :--- |
| **`QuantDeck_Standalone_Setup.exe`** | **3.91 MB** | **แนะนำสำหรับผู้ใช้ทั่วไป** เป็นตัวติดตั้งและรันโปรแกรมไฟล์เดียวของ Windows แตกไฟล์และสร้างทางลัดบน Desktop / Start Menu เปิดใช้งานได้ทันทีใน 1 คลิก |
| **`QuantDeck_Standalone_Release.zip`** | **3.84 MB** | **แบบพกพา (Portable)** แตกไฟล์ลงโฟลเดอร์ใดก็ได้ (รวมถึงแฟลชไดรฟ์) และเปิดใช้งานได้ทันทีโดยไม่ต้องติดตั้งระบบ |
| **`SHA256SUMS.txt`** | **~10 KB** | **ไฟล์ตรวจสอบความถูกต้อง (Checksum Manifest)** บรรจุลายเซ็นต์ดิจิทัล SHA-256 ของทุกไฟล์ในเวอร์ชันปล่อย |

### 🔐 ลายนิ้วมือดิจิทัลตรวจสอบความถูกต้อง (SHA-256)

```text
145EB6589ADC251804F9183CCF114F8BBA763A80A6E0EE5973297EB7FABBB514  QuantDeck_Standalone_Release.zip
6BCA2E98653F9870AA726F36F41AE02091B8F2812D209D99D6B6A429B9BCE70E  QuantDeck_Standalone_Setup.exe
```

วิธีตรวจสอบความสมบูรณ์ของไฟล์บน Windows PowerShell:
```powershell
Get-FileHash .\QuantDeck_Standalone_Setup.exe -Algorithm SHA256
```

---

## 💎 ระดับสิทธิ์การใช้งาน (Licensing Tiers)

QuantDeck แบ่งระดับสิทธิ์การใช้งานออกเป็น 4 ระดับ เพื่อตอบโจทย์ตั้งแต่เทรดเดอร์มือใหม่ เทรดเดอร์สายระบบ จนถึงระดับสถาบัน:

```
[ Free Tier ] ────────► [ 14-Day Trial ] ────────► [ Pro Tier ] ────────► [ Premium Tier ]
ดูกราฟพื้นฐาน           ปลดล็อกครบทุกฟังก์ชัน        เทรดสดเต็มรูปแบบ +          บอทเทรดสด 24/7 +
Yahoo / MT5 / Ticks     ทดลองใช้อินดิเคเตอร์/เทรด    แบ็กเทสต์ & Optimizer       ดูแลระบบปรับแต่งกลยุทธ์
```

| ความสามารถของระบบ | Free Tier | 14-Day Hybrid Trial | Pro Tier 💎 | Premium Tier 👑 |
| :--- | :---: | :---: | :---: | :---: |
| **ดูกราฟและข้อมูลพื้นฐาน** *(Yahoo, MT5, Local Tick)* | ✔ | ✔ | ✔ | ✔ |
| **แหล่งข้อมูลขั้นสูง** *(cTrader, SimpleFX, SET, Binance, IBKR)* | 🔒 | ✔ (14 วัน) | ✔ | ✔ |
| **อินดิเคเตอร์กำหนดเองและ ML** *(Footprint, HTF MA, Regime)* | 🔒 | ✔ (14 วัน) | ✔ | ✔ |
| **ส่งคำสั่งซื้อขายสดบนกราฟแบบ One-Click** | 🔒 | ✔ (14 วัน) | ✔ | ✔ |
| **แผงจัดการออเดอร์ Toolbox** *(Positions, Orders, Stepped SL, Multi-TP)* | 🔒 | ✔ (14 วัน) | ✔ | ✔ |
| **ระบบแบ็กเทสต์กลยุทธ์ & รายงานสถิติสถาบันแบบ MT5** | 🔒 | 🔒 | ✔ | ✔ |
| **AI Copilot Studio** *(Prompt Lab & การวิเคราะห์รูปกราฟ)* | 🔒 | 🔒 | ✔ | ✔ |
| **ระบบบอทเทรดสดอัตโนมัติ 24/7** | 🔒 | 🔒 | 🔒 | **✔ ตลอดชีพ (Lifetime)** |
| **บริการปรับแต่งระบบหลังบ้านและโค้ดเฉพาะทาง** | — | — | — | **✔ 6 เดือน** |

> ⏳ **สิทธิ์ทดลองใช้งานฟรีทันที:** ทุกการเปิดใช้งานครั้งแรก ระบบจะเริ่มนับเวลา **14-day Hybrid Trial** ให้อัตโนมัติ โดยปลดล็อกทุกแหล่งข้อมูล อินดิเคเตอร์ขั้นสูง และการส่งคำสั่งซื้อขายให้ทดสอบอย่างเต็มที่

---

## 💳 ขั้นตอนการอัปเกรดและลงทะเบียน License (Pro & Premium)

การอัปเกรดเป็น **Pro** หรือ **Premium** จะปลดล็อกการส่งคำสั่งซื้อขายเต็มรูปแบบ ระบบแบ็กเทสต์ บอทเทรดอัตโนมัติ และฟังก์ชันการวิเคราะห์ระดับสูง

### ขั้นตอนที่ 1: คัดลอก Machine ID ประจำเครื่องของคุณ
1. เปิดโปรแกรม **QuantDeck**
2. คลิกที่ปุ่มแถบ **⏳ Trial / License** บนแถบด้านบนสุด (หรือเปิดเมนู Settings → License)
3. กดปุ่ม **📋 Copy ID** เพื่อคัดลอกรหัสฮาร์ดแวร์ประจำเครื่องของคุณ (เช่น `QD-A1B2C3D4E5F6`)

### ขั้นตอนที่ 2: เลือกช่องทางชำระเงินตามที่คุณสะดวก

#### ช่องทางที่ 1: ชำระด้วยบัตรเครดิตสากล / Apple Pay / PayPal (รวดเร็ว)
- ไปที่หน้าโปรไฟล์อย่างเป็นทางการ: [**buymeacoffee.com/quantdeck**](https://buymeacoffee.com/quantdeck)
- เลือกแพ็กเกจ **Pro** หรือ **Premium** ที่ต้องการ
- ⚠️ **สำคัญ:** กรุณาระบุ **Machine ID** และอีเมลของคุณลงในช่องข้อความ/บันทึกระหว่างทำรายการ

#### ช่องทางที่ 2: โอนเหรียญดิจิทัล (USDT Cryptocurrency) — เป็นส่วนตัวและระดับสากล
- **USDT (TRC-20):** `[รออัปเดตเลขกระเป๋า / สามารถติดต่อขอรับได้ทาง Discord]`
- **USDT (BEP-20 / Arbitrum):** `[รออัปเดตเลขกระเป๋า / สามารถติดต่อขอรับได้ทาง Discord]`
- หลังจากโอนเงินแล้ว กรุณาเปิด Ticket ใน [**Discord Community**](https://discord.gg/E9ZmQx2u3K) หรือส่งข้อความหา [@theoris](https://x.com/theoris) พร้อมแนบ Transaction Hash (TXID) และ Machine ID

#### ช่องทางที่ 3: สแกน Thai QR PromptPay (สำหรับผู้ใช้งานในไทย)
- เข้าร่วม Discord ของเราได้ที่ [**discord.gg/E9ZmQx2u3K**](https://discord.gg/E9ZmQx2u3K)
- เปิดห้องตั๋วในช่อง `#license-ticket` เพื่อขอรับ QR PromptPay สำหรับสแกนโอน
- แนบสลิปการโอนเงินพร้อมแจ้ง **Machine ID** เพื่อให้ทีมงานออก License Key ให้คุณทันที

### ขั้นตอนที่ 3: เปิดใช้งาน License Key
1. เมื่อได้รับการยืนยัน คุณจะได้รับรหัส License Key ประจำเครื่อง
2. นำรหัสไปวางในช่อง **Activate License Key** ในหน้าต่าง License ของ QuantDeck แล้วกด **Activate**
3. ทุกฟังก์ชันจะถูกปลดล็อกทันทีโดยไม่ต้องลงโปรแกรมใหม่และข้อมูลการตั้งค่าเดิมไม่สูญหาย

---

## 🖥️ ความต้องการของระบบ (System Requirements)

- **ระบบปฏิบัติการ:** Windows 10 / 11 (64-bit)
- **สภาพแวดล้อมรันไทม์:** Python **3.12** (x64) หากเครื่องยังไม่มี ตัว Launcher จะมีคำแนะนำช่วยติดตั้งให้อัตโนมัติในการเปิดครั้งแรก
- **เบราว์เซอร์แสดงผล:** Google Chrome หรือ Microsoft Edge (QuantDeck จะเปิดเป็นหน้าต่างแอปพลิเคชันเดสก์ท็อปที่ลื่นไหลไร้แถบกวนใจ)
- **ฮาร์ดแวร์:** หน่วยความจำ RAM ขั้นต่ำ 4 GB (แนะนำ 8 GB ขึ้นไปสำหรับการดูกราฟหลายจอ รันโมเดล ML และทำแบ็กเทสต์ความเร็วสูง)
- **การเชื่อมต่อโบรกเกอร์ (ตามต้องการ):** MetaTrader 5 Terminal, cTrader Open API Credentials, SimpleFX API หรือ Settrade Open API

---

## ⚙️ วิธีการติดตั้งและการเริ่มใช้งานด่วน

### วิธีที่ 1 — ติดตั้งด้วยตัว Setup (`.exe`)
1. ดาวน์โหลดไฟล์ **`QuantDeck_Standalone_Setup.exe`**
2. ดับเบิลคลิกเปิดไฟล์ติดตั้ง
   > *หมายเหตุ:* หาก Windows SmartScreen แสดงข้อความเตือน *"Windows protected your PC"* (เนื่องจากเป็นโปรแกรมที่เพิ่งปล่อยใหม่) ให้คลิกที่ **More info → Run anyway**
3. เลือกโฟลเดอร์ปลายทางที่ต้องการแล้วกด **Install & Launch** ตัวโปรแกรมจะสร้างทางลัดบน Desktop และ Start Menu ให้โดยอัตโนมัติ
4. QuantDeck จะเริ่มสตาร์ทระบบหลังบ้านและเปิดหน้าต่างกราฟขึ้นมาทันที

### วิธีที่ 2 — ใช้งานแบบพกพา (`.zip`)
1. ดาวน์โหลดไฟล์ **`QuantDeck_Standalone_Release.zip`**
2. แตกไฟล์ ZIP ไปยังโฟลเดอร์ที่ต้องการ (เช่น `C:\QuantDeck` หรือ External Drive) *ควรหลีกเลี่ยงโฟลเดอร์ที่มีการจำกัดสิทธิ์ เช่น `C:\Program Files`*
3. ดับเบิลคลิกที่ **`QuantDeck.exe`** (หรือดับเบิลคลิก `run_chart.bat`)
4. ในการเปิดใช้งานครั้งแรก ระบบจะทำการตรวจสอบและเตรียมแพ็กเกจ Python จาก `requirements.txt` เมื่อเสร็จแล้วการเปิดครั้งต่อไปจะเร็วขึ้นในไม่กี่วินาที

### การตั้งค่าเริ่มต้นใน 5 นาที
1. **เลือกภาษา:** สลับภาษาที่ต้องการใช้งานได้ทันทีจากแถบด้านขวาของหน้าจอ
2. **ตั้งค่าแหล่งข้อมูลและโบรกเกอร์:** เปิดเมนู **Source Settings** ที่แถบเมนูด้านบน:
   - **Yahoo Finance:** พร้อมใช้งานทันทีสำหรับหุ้นสหรัฐฯ ดัชนีโลก และทองคำโดยไม่ต้องใส่คีย์ใดๆ
   - **MetaTrader 5:** เพียงเปิดโปรแกรม MT5 ของคุณและล็อกอินบัญชีไว้ QuantDeck จะเชื่อมต่อให้อัตโนมัติผ่าน Local IPC
   - **cTrader:** นำค่า Client ID, Secret และ Token จาก [https://openapi.ctrader.com/](https://openapi.ctrader.com/) มาใส่ จากนั้นกดปุ่ม **🔄 Load Linked Accounts** เพื่อดึงรายชื่อบัญชีเทรดตามเลขที่คุณคุ้นเคยได้ทันที
   - **SimpleFX / Binance / Polygon / SET:** ใส่ข้อมูลบัญชีและกดปุ่ม **Test Connection**
3. **เปิดระบบส่งคำสั่งเทรด (ระบบความปลอดภัย):** ติ๊กถูกที่ช่อง **⚡ Enable Live Trading** ของโบรกเกอร์ที่ต้องการส่งคำสั่ง (ระบบจะปิดไว้เป็นค่าเริ่มต้นเพื่อความปลอดภัยของผู้ใช้)
4. **Toolbox:** ตรวจสอบออเดอร์ ตำแหน่งถือครอง ประวัติการเทรด และสถิติ Margin ได้ที่แผงด้านล่าง

### วิธีการปิดโปรแกรม
สามารถปิดหน้าต่างโปรแกรมได้ตามปกติ หรือดับเบิลคลิกที่ไฟล์ **`Kill_QuantDeck.exe`** เพื่อปิดโปรแกรมและเคลียร์โปรเซสเบื้องหลังทั้งหมดในคลิกเดียว

---

## 📁 โครงสร้างโฟลเดอร์ของโปรแกรม

```text
QuantDeck/
├── QuantDeck.exe              # ▶ ตัวเปิดโปรแกรมหลักของ Windows (ดับเบิลคลิกเพื่อเริ่ม)
├── Kill_QuantDeck.exe         # ■ ตัวปิดโปรแกรมและเคลียร์ Process หลังบ้านทั้งหมด
├── run_chart.bat              # ตัวเปิดโปรแกรมสำรองผ่านคอนโซล
├── kill_all_quantdeck.bat     # ตัวปิดโปรแกรมสำรอง
├── run.py                     # สคริปต์บูตระบบและจัดสรรพอร์ต 8765
├── requirements.txt           # รายการแพ็กเกจไลบรารี Python
├── python_version.txt         # ไฟล์ระบุเวอร์ชัน Python ที่รองรับ (3.12)
├── SHA256SUMS.txt             # ลายเซ็นต์ดิจิทัลตรวจสอบไฟล์ทั้งหมดในชุดโปรแกรม
│
├── backend/                   # เซิร์ฟเวอร์ FastAPI และเครื่องยนต์คำนวณเนทีฟ Cython
│   ├── main.pyc               #   ไฟล์หลักของระบบ API และ WebSocket
│   ├── backtest/              #   ระบบแบ็กเทสต์และ Optuna Optimizer (.pyd / .pyc)
│   ├── data_sources/          #   เกตเวย์ดึงข้อมูล MT5, cTrader, SimpleFX, SET, Yahoo, Binance ฯลฯ
│   ├── execution/             #   ระบบเราเตอร์กระจายออเดอร์และการจัดการความเสี่ยง
│   ├── strategies/            #   โฟลเดอร์จัดการกลยุทธ์การเทรด
│   └── *.pyd                  #   โมดูล C/C++ ความเร็วสูง (Formula Engine, ระบบ License)
│
├── connection/                # ตัวเชื่อมต่อโบรกเกอร์ (MT5, cTrader, SimpleFX, Settrade)
├── frontend/dist/             # หน้าต่างกราฟและส่วนติดต่อผู้ใช้ที่ผ่านการคอมไพล์แล้ว
│
├── config/
│   ├── app_config.json        # ✏️ ไฟล์เก็บการตั้งค่าและ API Keys ของคุณ (เก็บในเครื่องเท่านั้น)
│   └── logo_*.ico / *.png     # โลโก้และไอคอนประจำโปรแกรม
│
├── custom_indicators/         # ✏️ โฟลเดอร์ใส่อินดิเคเตอร์ที่คุณสร้างเอง (.ts / .js / .py)
│   ├── template.ts            #   โค้ดต้นแบบสำหรับการสร้างอินดิเคเตอร์
│   └── *.joblib               #   โมดูล Machine Learning พยากรณ์สภาวะตลาด
│
├── custom_strategies/         # ✏️ โฟลเดอร์ใส่กลยุทธ์สำหรับบอทเทรดและแบ็กเทสต์ (.py / .pyc)
│   └── template_strategy.py   #   โค้ดต้นแบบสำหรับสร้างกลยุทธ์เทรด
│
├── user_data/                 # ✏️ พื้นที่ทำงาน (Workspaces), เทมเพลต, Watchlists, เส้นวาด
├── logs/                      # รายงานผลแบ็กเทสต์ (HTML, CSV, JSON) และบันทึกการทำงานของบอท
├── data_db/                   # ฐานข้อมูลราคาและปัจจัยพื้นฐานหุ้นไทย
├── docs/                      # เอกสารและคู่มือการใช้งาน
├── scripts/                   # สคริปต์อำนวยความสะดวก
└── utils/                     # เครื่องมือสร้างชอร์ตคัต ซิงก์ฐานข้อมูล และรีเฟรชโทเค็น
```

> 💡 **การสำรองข้อมูลสำคัญ:** โฟลเดอร์ที่มีสัญลักษณ์ **✏️** คือส่วนที่เก็บข้อมูลส่วนตัว เส้นวาด กลยุทธ์ และการตั้งค่าของคุณ ควรก๊อบปี้สำรองโฟลเดอร์เหล่านี้ไว้ก่อนอัปเดตโปรแกรมเวอร์ชันใหม่

---

## 🧩 คู่มือการสร้าง Indicator & Strategy ด้วย AI (AI Blueprints)

สามารถส่งไฟล์คู่มือและแม่แบบ Prompt เหล่านี้แนบให้ AI (ChatGPT, Claude, Gemini, Cursor) เพื่อสร้างตัวชี้วัดและบอทเทรดตามมาตรฐาน QuantDeck ได้ทันที (หรือเปิดใช้งานจากโฟลเดอร์ `QuantDeck/docs/` ในเครื่อง):

### 1. คู่มือการทำ Indicator (`custom_indicators/`)
- [`docs/custom_indy.md`](https://github.com/theoris/quantdeck/blob/main/docs/custom_indy.md) — คู่มือสถาปัตยกรรม Custom Indicator SDK ฉบับสมบูรณ์
- [`docs/prompt_indy.md`](https://github.com/theoris/quantdeck/blob/main/docs/prompt_indy.md) — ชุดคำสั่ง Prompt สำหรับสั่ง AI สร้าง Indicator (9 ภาษา)
- [`docs/prompt_indy_nocode.md`](https://github.com/theoris/quantdeck/blob/main/docs/prompt_indy_nocode.md) — แม่แบบ Prompt แบบโต้ตอบถาม-ตอบสำหรับผู้ไม่เขียนโค้ด (No-Code)

### 2. คู่มือการทำ Strategy (`custom_strategies/`)
- [`docs/custom_strategy.md`](https://github.com/theoris/quantdeck/blob/main/docs/custom_strategy.md) — คู่มือสถาปัตยกรรม Python Strategy SDK และกฎ Zero-Lookahead ฉบับสมบูรณ์
- [`docs/prompt_strategy.md`](https://github.com/theoris/quantdeck/blob/main/docs/prompt_strategy.md) — ชุดคำสั่ง Prompt สำหรับสั่ง AI สร้าง Strategy (9 ภาษา)
- [`docs/prompt_strategy_nocode.md`](https://github.com/theoris/quantdeck/blob/main/docs/prompt_strategy_nocode.md) — แม่แบบ Prompt แบบโต้ตอบถาม-ตอบสำหรับผู้ไม่เขียนโค้ด (No-Code)

---

## ⌨️ คีย์ลัดและการสั่งการที่สำคัญ

| คีย์ลัด / การทำงาน | คำอธิบายการใช้งาน |
| :--- | :--- |
| **`F5`** | **รีเฟรชหน้าต่าง / เชื่อมต่อระบบใหม่ทันที:** ใช้กดเมื่อพบอาการค้าง กราฟไม่ขยับ หรือกระตุก ระบบจะรีเฟรชหน้าจอ เชื่อมต่อ WebSocket ใหม่ และดึงข้อมูลออเดอร์ล่าสุดให้ทันที |
| **`Ctrl + N`** | **เปิดหน้าต่างโปรแกรมใหม่:** เปิดหน้าต่าง QuantDeck เพิ่มอีกหนึ่งหน้าต่างอย่างอิสระ เหมาะสำหรับการลากไปใช้งานบนหน้าจอที่ 2 หรือ 3 |
| **`Delete` / `Backspace`** | ลบเส้นวาดหรือเครื่องมือวิเคราะห์ที่กำลังถูกเลือกอยู่บนกราฟ |
| **`Esc`** | ยกเลิกโหมดการวาด หรือคืนค่าเคอร์เซอร์กลับสู่ลูกศรปกติ |
| **`คลิกที่แถวรายการใน Toolbox`** | สลับหน้าจอกราฟหลักไปยังคู่เงินและโบรกเกอร์ของออเดอร์นั้นโดยอัตโนมัติ |
| **`ลากเส้น SL / TP บนกราฟ`** | ลากปรับระดับราคา Stop Loss หรือ Take Profit ได้แบบเรียลไทม์บนกราฟแท่งเทียน |
| **`คลิกปุ่ม '×' บนเส้นกราฟ`** | ยกเลิกหรือล้างค่า Stop Loss / Take Profit ของออเดอร์นั้นทันที |

---

## 🛠️ การแก้ไขปัญหาเบื้องต้น (Troubleshooting)

> [!TIP]
> **หากพบปัญหาหน้าจอค้าง กราฟไม่โหลด หรือการเชื่อมต่อสะดุด?**  
> เพียงกดปุ่ม **`F5`** บนคีย์บอร์ด ระบบจะทำการเชื่อมต่อ WebSocket และดึงข้อมูลใหม่ทันทีโดยที่คุณไม่ต้องรีสตาร์ทโปรแกรมหลังบ้านใหม่

| ปัญหาที่พบ | แนวทางแก้ไข |
| :--- | :--- |
| **กราฟกระตุกหรือราคาไม่ขยับ** | กดปุ่ม **`F5`** เพื่อรีเฟรชและเชื่อมต่อระบบส่งข้อมูลราคาแบบสดใหม่อีกครั้ง |
| **ต้องการดูกราฟแยกหลายหน้าจอ** | กด **`Ctrl + N`** เพื่อเปิดหน้าต่างใหม่แล้วลากไปยังหน้าจอที่สองของคุณได้ทันที |
| **หน้าต่างโปรแกรมไม่เปิดขึ้นมา** | ตรวจสอบว่าในเครื่องมี Google Chrome หรือ Microsoft Edge หรือพิมพ์ `http://127.0.0.1:8765` บนเบราว์เซอร์ด้วยตนเอง |
| **แจ้งเตือน "Port 8765 already in use"** | ดับเบิลคลิกที่ **`Kill_QuantDeck.exe`** เพื่อปิดโปรเซสที่ค้างอยู่ แล้วจึงเปิดโปรแกรมใหม่อีกครั้ง |
| **สถานะ MT5 ขึ้นว่า Disconnected** | ตรวจสอบว่าเปิดโปรแกรม MT5 ล็อกอินบัญชีเรียบร้อย และกดปุ่ม **Algo Trading** บน MT5 แล้วหรือไม่ |
| **cTrader ขึ้นข้อผิดพลาดการยืนยันตัวตน** | โทเค็น cTrader จะมีอายุการใช้งาน ให้ไปที่ Source Settings แล้วกดปุ่ม **🔄 Load Linked Accounts** หรือนำโทเค็นชุดใหม่มาวาง |
| **โบรกเกอร์ปฏิเสธคำสั่งซื้อขาย** | ตรวจสอบว่าได้ติ๊กถูกที่ **⚡ Enable Live Trading** ของโบรกเกอร์นั้นแล้วหรือไม่ และตรวจดูว่าบัญชีมี Free Margin เพียงพอหรือไม่ |

---

## ⚠️ คำเตือนเรื่องความเสี่ยงและข้อควรระวัง

- **ความเสี่ยงทางการเงิน:** การเทรด Forex, CFDs, คริปโตเคอร์เรนซี และตราสารอนุพันธ์มีความเสี่ยงสูงที่จะสูญเสียเงินทุน ควรทดสอบกลยุทธ์บนบัญชีทดลอง (Demo) ให้มั่นใจก่อนใช้เงินจริงเสมอ QuantDeck เป็นเพียงเครื่องมืออำนวยความสะดวกในการวิเคราะห์และส่งคำสั่ง มิได้ให้คำแนะนำทางการเงินใดๆ
- **ความปลอดภัยของข้อมูลบัญชี:** ข้อมูล API Keys และบัญชีเทรดของคุณทั้งหมดถูกบันทึกไว้ในเครื่องของคุณเองที่ `config/app_config.json` ห้ามแชร์หรือส่งไฟล์นี้ให้ผู้อื่นเด็ดขาด
- **การแจ้งเตือนของ Firewall:** ในการเปิดโปรแกรมครั้งแรก ให้กดอนุญาต (Allow) การเข้าถึงเครือข่ายสำหรับ Private Network เพื่อให้หน้าต่างกราฟสามารถติดต่อกับเซิร์ฟเวอร์บนเครื่องที่ `127.0.0.1` ได้

---

## 💬 คอมมูนิตี้และช่องทางติดต่อทีมงาน

ร่วมพูดคุยแลกเปลี่ยนกับกลุ่มเทรดเดอร์ รับชมวิดีโอแนะนำฟังก์ชัน และติดต่อทีมพัฒนาได้ตามช่องทางต่อไปนี้:

- 💬 **Discord Community:** [discord.gg/E9ZmQx2u3K](https://discord.gg/E9ZmQx2u3K) *(ห้องพูดคุย แจกอินดิเคเตอร์ และแจ้งปัญหาการใช้งาน)*
- 📺 **YouTube Channel:** [@QuantDeck](https://www.youtube.com/@QuantDeck) *(วิดีโอสอนการใช้งาน ระบบบอท และการตั้งค่า)*
- 🐦 **X (Twitter):** [@theoris](https://x.com/theoris) *(ข่าวสารการอัปเดตและบทวิเคราะห์เชิงปริมาณ)*
- ☕ **Buy Me a Coffee:** [buymeacoffee.com/quantdeck](https://buymeacoffee.com/quantdeck) *(สนับสนุนผู้พัฒนาและสั่งซื้อแพ็กเกจ License)*
- 🐙 **GitHub Repository:** [github.com/theoris/quantdeck](https://github.com/theoris/quantdeck) *(ดาวน์โหลดเวอร์ชันใหม่และติดตามโค้ด)*

---

**ขอให้ทุกท่านมีความสุขและประสบความสำเร็จในการเทรด! 📈**  
หาก QuantDeck ช่วยพัฒนาการเทรดของคุณให้ดียิ่งขึ้น ฝากกดให้ดาว ⭐ บน [GitHub Repository](https://github.com/theoris/quantdeck) เพื่อเป็นกำลังใจให้ทีมพัฒนาด้วยนะครับ!

