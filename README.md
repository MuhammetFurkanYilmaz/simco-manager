# SimCo Manager — Sim Companies Browser Extension for Chrome & Firefox

[![SimCo Manager](https://img.shields.io/chrome-web-store/v/mhfcldjjadgfcjbnijcdnfndbeemnahn?style=for-the-badge&label=SimCo%20Manager&color=blue)](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-brightgreen?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/)
[![SimCo Manager Web](https://img.shields.io/badge/Web-Use_on_your_phone-16A34A?style=for-the-badge)](https://api.simcomanager.dpdns.org/web/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green?style=for-the-badge)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![12 Languages](https://img.shields.io/badge/Languages-12-orange?style=for-the-badge)](#-supported-languages)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](https://github.com/MuhammetFurkanYilmaz/simco-manager/blob/main/LICENSE)
[![Reddit](https://img.shields.io/badge/Reddit-Community-FF4500?style=for-the-badge&logo=reddit&logoColor=white)](https://www.reddit.com/r/SimCompanies/comments/1y0ul3m/simco_manager_is_now_on_the_chrome_web_store_and/)

**SimCo Manager is a Sim Companies extension for Chrome, Edge, Brave, Opera, Vivaldi and Firefox that adds profit calculators, market price analysis and alerts directly inside the game.**

> **SimCo Manager** is an all-in-one companion extension for [Sim Companies](https://www.simcompanies.com/) — the popular online business simulation game. It injects **20+ powerful tools** directly into the game interface: real-time profit calculators, a full financial dashboard, VWAP market analysis, smart contract ranking, building alarms, chat intelligence, executive headhunter search, and much more — all in **12 languages**, with the core tools **free**.

[🇬🇧 English](#features) · [🇹🇷 Türkçe](#türkçe)

---

## ⚡ Why use a Sim Companies extension?

Most Sim Companies players rely on **spreadsheets, calculators, and manual math** to run their business. SimCo Manager eliminates that overhead entirely — it injects **real-time analysis tools directly into the game UI**, giving you an unfair advantage:

| What you get | Without SimCo Manager | With SimCo Manager |
|---|---|---|
| **Profit Analysis** | Manual spreadsheet calculations | 📊 Instant P&L dashboard with 8 KPI cards |
| **Market Pricing** | Check prices one by one | 📈 VWAP badges on every listing — see "Cheap" / "Expensive" at a glance |
| **Contract Decisions** | Guess which contract is best | 🏅 Gold / Silver / Bronze auto-ranking with ROI % |
| **Retail Optimization** | Trial and error | 🏆 Top 10 most profitable items calculated instantly |
| **Production Planning** | Estimate costs manually | 🏭 Break-even prices + upgrade projections in one click |
| **Market Monitoring** | Refresh the page constantly | 🔔 Price alerts + chat keyword alerts running in the background |
| **Executive Hiring** | Browse one by one | 🔍 Global headhunter search across the entire realm |
| **Building Timers** | Set your own phone alarm | ⏰ Browser notification when production finishes |
| **Chat Deals** | Scroll through hundreds of messages | 💬 Filter buying/selling messages by product name |
| **Selling Items** | Type chat messages manually | 📦 One-click sales/purchase message builder |

> **20+ features** · **12 languages** · **Chrome & Firefox** · **Free core tools** · **Privacy-first (reports opt-in)**

---

<a id="features"></a>

## 📱 On your phone: SimCo Manager Web

Playing in the Play Store app or a phone browser? Extensions can't run there, so the same tools are on the web: **[api.simcomanager.dpdns.org/web](https://api.simcomanager.dpdns.org/web/)**. Nothing to install; you type your company values once. Using the extension too? Feedback panel → **"Link my phone"**, then type the code on your phone.

## 🧩 Features at a Glance: Sim Companies Tools and Calculators

Guides: [Sim Companies retail calculator](sim-companies-retail-calculator.md) · [Sim Companies production calculator](sim-companies-production-calculator.md) · [Sim Companies market prices](sim-companies-market-prices.md)

### 📋 Sidebar Menu

The extension adds a slim **icon rail** to the side of Sim Companies. Each icon opens one tool panel next to the game — only one panel is open at a time, so the game stays visible. Helpers that belong to the page you are on (for example Production Helper on a production building) are highlighted automatically. Toggle the rail with the **Alt+H** keyboard shortcut; your layout persists across sessions.

<p align="center">
  <img src="assets/menu.png" alt="SimCo Manager icon rail with one tool panel open next to the Sim Companies game" width="260">
</p>

---

### 🏭 Production Helper — Sim Companies Production Profit Calculator

Analyze production costs, profit margins, and break-even prices **before you start producing**. The panel opens with a short summary (is it profitable, profit per hour, upgrade payback) and keeps the full breakdown one click away.

- ✅ Summary first: profitable or not, market profit per hour, and whether contract or market selling earns more
- ✅ Cost per unit and total production cost breakdown
- ✅ Profit analysis for **Market Sell** (full transport + 4% fee) and **Contract Sell** (50% transport, no fee)
- ✅ Break-even price thresholds for both scenarios
- ✅ **Building upgrade projection** with the upgrade's payback time

<p align="center">
  <img src="assets/production-helper-summary.png" alt="Sim Companies production helper summary showing a profitable production, market profit per hour, and upgrade payback in days" width="320">
  &nbsp;&nbsp;
  <img src="assets/production-helper-details.png" alt="Sim Companies production helper details with production costs, market and contract profit, break-even prices, and building upgrade projection" width="320">
</p>

---

### 🔗 Production Chain <sup>🆕</sup>

Plan **vertical integration**: pick a product and see which of its inputs are cheaper to make yourself than to buy, and how many building levels the whole chain needs.

- ✅ Profit per day per building level, using your own mines' abundance and the game's quality rule
- ✅ **Optimum level** — how many levels of which building to add, and the whole levels each input building needs, before the extra admin overhead of the whole chain eats the gain; held to 20% of yesterday's exchange volume
- ✅ Make or buy for every input, with the saving per unit; tap to switch
- ✅ Speaks the game's language and names the building that makes each input

<p align="center">
  <img src="assets/production-chain.png" alt="Sim Companies production chain planner showing profit per building level, the optimum level, and make or buy for every input" width="320">
</p>

---

### 🛒 Retail Helper — Sim Companies Retail Profit Calculator

Real-time retail profitability calculator. Shows **profit per minute**, per hour, and per day — plus live **Market Pulse** data with saturation and average retail price trends.

- ✅ Profit per minute / hour / day calculations
- ✅ Retail vs. Market sell comparison — instantly see which method wins
- ✅ **Market Pulse indicator** — Hot, Recovery, Crowded, Falling, Stable
- ✅ Saturation percentage with trend direction
- ✅ Average retail price with change percentage
- ✅ CMO in-training warning (retail margin may be reduced)
- ✅ **Daily Supply Calculator** — daily supply need from your total levels, which are auto-filled from your own buildings of the same type

<p align="center">
  <img src="assets/retail-helper.png" alt="Sim Companies retail calculator displaying profit per minute, Market Pulse stability indicator, and saturation data" width="320">
</p>

---

### 🏆 Top Retail Calculator

Find the **most profitable retail products** for any store type. Calculates the top 10 items ranked by **PPHPL** (Profit Per Hour Per Level) — the gold standard metric for retail optimization.

- ✅ **10 store types** — Grocery, Gas Station, Fashion, Car Dealership, Electronics, Hardware, Xmas market, Spring market, Halloween market, Beach market
- ✅ Quality sweep (Q0–Q9) for maximum accuracy
- ✅ **Auto-filled from your company** — Economy Phase, Admin Overhead % (including your COO's effect), Sales Bonus % (including your CMO's effect, read from the "Team impact" on your Executives page) and total levels for the selected building type
- ✅ **"Auto-fill from my company"** button to refresh the values; type into any field to use your own number instead
- ✅ Metrics: Profit/Day, Revenue/Day, Units/Hr, Units/Day, Cost, Price, PPHPL
- ✅ Click any result row to auto-load it in Retail Helper

<p align="center">
  <img src="assets/top-retail-calculator.png" alt="Sim Companies top retail PPHPL calculator showing most profitable products ranked by profit per hour per level for grocery store" width="320">
</p>

---

### 🎛️ Products Simulator

Compare **every product a store can sell** side by side. Pick a building type, economy phase and total levels, and the simulator lists each product with its **best quality and profit/day** right in the row — expand a product to see every quality with Unit Cost, Selling Price, Units/Hr, Units/Day, Gross Revenue, Profit/Day and PPHPL.

- ✅ Same **auto-fill** as Top Retail (phase, admin overhead, sales bonus, total levels) with manual override
- ✅ Edit cost or selling price per quality to test your own scenarios; **Reset All** brings back the defaults
- ✅ Optional discount % for what-if pricing

<p align="center">
  <img src="assets/products-simulator.png" alt="Sim Companies products simulator listing each product with its best quality and profit per day, with an expanded per-quality table" width="320">
</p>

---

### 💰 Financials Helper — Full P&L Dashboard

The most comprehensive **financial dashboard** available for Sim Companies. A complete P&L statement, cash flow tracking, balance sheet snapshot, financial health ratios, and intelligent alerts — all in one panel.

- ✅ **8 KPI cards**: Revenue, Gross Profit, Operating Profit, Net Profit, Cash Change, Cash Balance, A/R Estimate, Inventory
- ✅ **Period selection**: Current (the game's accounting day so far), Day, Week, Month — with period-over-period comparison (delta + %)
- ✅ **Compact vs. Expanded view** toggle
- ✅ **Expanded view** includes:
  - P&L Summary with Direct Costs, Operating Overhead, Non-Operating
  - Sales Channels breakdown (Retail, Contracts, Market, Other)
  - Cost Buckets breakdown (Production, Wages, Market Buy, Fees, Construction)
  - Cash Movement (Inflows, Outflows, Opening/Closing)
  - Balance Sheet Snapshot (Assets, Equity, Liabilities, Rank)
  - Financial Health Ratios (Gross/Operating/Net Margin, Current Ratio, Debt/Assets)
  - Top Drivers analysis (biggest income/expense changes)
  - Recent Transaction history with filter
- ✅ **Smart Alerts** (cash drain, liquidity warnings, operating loss, high inventory)
- ✅ Copy dashboard to clipboard
- ✅ Auto-refreshes every 5 minutes

<p align="center">
  <img src="assets/financials-helper.png" alt="Sim Companies financial dashboard showing Revenue, Gross Profit, Operating Profit, Net Profit, Cash Change, Cash Balance, A/R estimate, Inventory value, and smart alert system" width="320">
</p>

---

### 📈 VWAP Market Analysis — Sim Companies Market Prices

See instantly whether a market listing is **overpriced or underpriced** compared to the Volume-Weighted Average Price (VWAP). Color-coded badges appear directly on exchange listings.

- ✅ **"Expensive +X%"** (red) and **"Cheap -X%"** (green) badges on every listing
- ✅ Click any badge to see a detailed popover: Selling Price, Quality-specific VWAP Average, and Difference %
- ✅ Data sourced from SimcoTools API for accuracy
- ✅ Works on all exchange/market pages
- ✅ Updates automatically when you browse different products

<p align="center">
  <img src="assets/vwap-market-analysis.png" alt="Sim Companies exchange page showing VWAP market analysis with Expensive and Cheap badges next to listing prices with detailed popover showing selling price vs quality-specific VWAP average" width="600">
</p>

---

### 🔨 Building Auction Valuator <sup>🆕</sup>

Know what an auctioned building is worth before you bid. Every card in the auction list shows **what it would cost to build yourself and how long that takes**, and the auction page adds a full valuation.

- ✅ Badges in the auction list: build cost and build time for each building
- ✅ Your bid compared with scrap value and the cost of building it yourself
- ✅ Time saved and worst-case loss at your max bid
- ✅ **Retail payback** — how many days the store needs to earn back your bid, using your Products Simulator settings

<p align="center">
  <img src="assets/auction-list.png" alt="Sim Companies building auctions list with build cost and build time badges on every building" width="600">
  &nbsp;&nbsp;
  <img src="assets/auction-valuator.png" alt="Sim Companies building auction valuator comparing the bid with scrap value and build cost, with time saved and retail payback in days" width="420">
</p>

---

### 🏛️ Government Orders <sup>🆕</sup>

See the week's government orders in one panel: what each order needs, the delivery deadline, and what the goods are worth on the exchange compared with the government's base value.

<p align="center">
  <img src="assets/government-orders.png" alt="Sim Companies government orders panel listing each order's required goods, delivery deadline, and exchange value" width="320">
</p>

---

### 🔔 Market Alerts

Set price alerts for any product and quality level. The extension monitors market prices **in the background** and notifies you when prices drop below your target.

- ✅ Monitor up to **2 products** simultaneously
- ✅ Select specific quality levels (Q0–Q5)
- ✅ Live current price tracking with last-checked timestamps
- ✅ States: Monitoring, Triggered, Stopped
- ✅ Checks every 2 minutes automatically
- ✅ Persisted across sessions

<p align="center">
  <img src="assets/market-alerts.png" alt="Sim Companies market price alerts monitoring products with target prices and current market prices with live tracking" width="320">
</p>

---

### ⏰ Building Alarms

Never miss a production cycle again. Set alarms for any building and receive a **browser notification** the moment production finishes — no need to keep checking the game.

- ✅ **🔔 button** injected directly on the map next to building timers
- ✅ Chrome notification when production completes
- ✅ View and manage all active alarms in the sidebar
- ✅ Cancel alarms individually with one click
- ✅ Auto-cleanup of expired alarms

<p align="center">
  <img src="assets/building-alarms-map.png" alt="Sim Companies map view with building alarm bell button next to production timer for instant alarm setting" width="320">
  &nbsp;&nbsp;
  <img src="assets/building-alarms-sidebar.png" alt="Sim Companies building alarms sidebar panel showing active alarms list with building names, finish times, and cancel buttons" width="220">
</p>

---

### 💬 Chat Filter — Search & Alerts

#### 🔍 Chat Search

Search the global chat rooms for **buying** or **selling** messages by product name and quality. Scans up to **500 messages** or **8 hours** of chat history to find the best deals.

<p align="center">
  <img src="assets/chat-filter-search-buying.png" alt="Sim Companies chat filter search mode filtering buying messages for products in Sales chat room" width="320">
  &nbsp;&nbsp;
  <img src="assets/chat-filter-search-selling.png" alt="Sim Companies chat filter search mode filtering selling messages for products" width="320">
</p>

#### ⚡ Chat Alerts

Set keyword-based alerts on specific chat rooms. Get notified when someone posts a message matching your keywords — **never miss a deal again**. Supports up to 2 simultaneous alerts with company name filtering.

<p align="center">
  <img src="assets/chat-filter-alerts.png" alt="Sim Companies chat filter alerts mode showing triggered alert for buying keyword in Sales chat room" width="320">
</p>

---

### 👔 Executive Helper

Track your **Organic Growth timer** and see which executives are eligible for the next roll — all without navigating away from your current page.

- ✅ Organic Growth countdown timer (14:00 UTC daily)
- ✅ Eligible executives list
- ✅ Skills breakdown (Management, Communication, Technology)
- ✅ HR assessment with detailed skill analysis
- ✅ Training status awareness (COO/CMO effects)

<p align="center">
  <img src="assets/executive-helper.png" alt="Sim Companies executive helper showing Organic Growth countdown timer and eligible executives with skill breakdown" width="320">
</p>

---

### 🔍 Global Executive Search (Headhunter)

Search for executives across the **entire realm** without leaving the game. Find the perfect COO, CFO, CMO, or CTO for your company with advanced filtering and sorting.

- ✅ Search by **name**, **position** (COO/CFO/CMO/CTO/Staff), and **max age**
- ✅ Sort by age (oldest/youngest) or name
- ✅ Paginated results (50 per page)
- ✅ Shows current employer for each executive
- ✅ Injected directly on the Executives page

<p align="center">
  <img src="assets/headhunter.png" alt="Sim Companies global executive headhunter search panel showing filters for name, position, max age, and paginated results table with executive details" width="600">
</p>

---

### 🤝 Smart Contract Management

#### Incoming Contracts — Intelligent Ranking

Incoming contracts are automatically ranked with **Gold ⭐, Silver, and Bronze** badges based on profitability. Stop guessing — see at a glance which contracts are worth accepting.

- ✅ Price comparison (cheaper / same / more expensive with %), against the VWAP or the lowest market price — click the badge to switch
- ✅ Retail Gross profit estimate (quality-adjusted)
- ✅ ROI percentage and Daily Profit estimation
- ✅ "Accept Recommended" badge on rank #1
- ✅ Insufficient cash warning

<p align="center">
  <img src="assets/incoming-contracts.png" alt="Sim Companies incoming contracts ranked with gold, silver, and bronze badges showing market price comparison, retail gross, and ROI percentage">
</p>

#### Outgoing Contracts — Profit Calculator

When sending contracts, the extension injects a **profit calculator** directly into the contract dialog. Set a market discount, auto-fill the price, and see all financials instantly.

- ✅ Market discount % input with auto-price fill
- ✅ **Last contract price** you sent at the same quality, with a Fill button
- ✅ Revenue, Sourcing, Transport, Profit, and Profit Margin display

<p align="center">
  <img src="assets/outgoing-contracts.png" alt="Sim Companies outgoing contract dialog with injected profit calculator showing Revenue, Sourcing, Transport costs, and Profit with margin percentage">
</p>

---

### 📦 Message Builders

#### Warehouse & Sales Message Builder

Select products from your warehouse, set a margin percentage, and generate a **ready-to-paste sales message** for the chat — with product emoji codes, quantities, quality, and prices. Includes live market price checking.

<p align="center">
  <img src="assets/warehouse-and-sales-message-builder.png" alt="Sim Companies warehouse page with Sales Message Builder showing selected products, margin settings, and generated sales chat message">
</p>

#### Purchase Builder

Select products you want to buy, set quantities, quality, and price — then generate a formatted purchase message. Includes market price lookup and contract toggle (buyer pays no transport fee).

<p align="center">
  <img src="assets/buying-message-builder.png" alt="Sim Companies Purchase Builder with product selection, quantity and quality settings, margin control, and generated buying chat message">
</p>

#### Building Upgrade Message Builder

When upgrading buildings, the extension shows the **exchange purchase cost**, warehouse resource usage, cost savings, and generates a ready-to-paste buying message for all missing resources. Pick a **target level** to plan several upgrades at once: materials and total downtime are added up for you.

<p align="center">
  <img src="assets/building-upgrade-message-builder.png" alt="Sim Companies building upgrade dialog showing required resources, exchange prices, cost comparison, and generated buying message">
</p>

---

### ⏱️ Time-to-Level-Up Calculator

See your **XP/hour**, remaining XP, and estimated time to reach the next level — displayed directly in the game's top bar. Never wonder "how long until I level up?" again.

<p align="center">
  <img src="assets/time-to-level-up-calculator.png" alt="Sim Companies level up calculator showing XP per hour rate, remaining XP, and estimated hours to level up">
</p>

---

### 🏗️ Realm Stats

View **building distribution statistics** for your entire realm, right from the landscape (map) page. See which buildings are most and least popular, and check the current economy phase at a glance.

- ✅ Total buildings count for the realm
- ✅ **Economy phase badge** — Boom 🚀, Normal ⚖️, or Recession 📉
- ✅ Building distribution with proportional bar charts
- ✅ Search filter + sort (Most Built, Least Built, Name A-Z, Z-A)

<p align="center">
  <img src="assets/realm-stats.png" alt="Sim Companies realm stats panel on landscape page showing building distribution bar charts, total building count, and economy phase indicator" width="500">
</p>

---

### 🎨 Dark & Light Mode Support

SimCo Manager **automatically adapts** to your Sim Companies theme. Whether you prefer dark mode or light mode, every panel, badge, and tooltip looks perfect.

<p align="center">
  <img src="assets/dark-mode.png" alt="SimCo Manager in dark mode showing sidebar and financial dashboard with full dark theme compatibility" width="420">
  &nbsp;&nbsp;
  <img src="assets/light-mode.png" alt="SimCo Manager in light mode showing sidebar and financial dashboard with full light theme compatibility" width="420">
</p>

---

### 👑 Supporter Theme (free)

Like the extension? Paste a short line about SimCo Manager into your **Company Description**, press **"Verify & Unlock Supporter Theme"** under your description, and an exclusive Supporter Theme is unlocked — for free. Keep the text in your description to keep the theme. The support text also earns **free Pro days**: every 4 days the text is seen on your profile give you one free Pro day. To count those days, the SimCo Manager server reads your company's public profile (the same page every player can open) about once a day. Paid support on Patreon is optional.

---

### 🔄 Update Notifications

- **Automatic updates** — The Chrome Web Store and Firefox Add-ons keep SimCo Manager up to date for you.
- **What's New card** — After updating, a card lists what's **New**, **Improved** and **Fixed**, with a link to the full release notes.

---

## 🌍 Supported Languages

SimCo Manager supports **12 languages** with full UI translation. The extension **automatically detects** your Sim Companies language setting — no configuration needed.

| Language | Code | Language | Code |
|----------|------|----------|------|
| 🇬🇧 English | `en` | 🇪🇸 Spanish | `es` |
| 🇹🇷 Turkish | `tr` | 🇵🇹 Portuguese | `pt` |
| 🇩🇪 German | `de` | 🇵🇱 Polish | `pl` |
| 🇫🇷 French | `fr` | 🇨🇿 Czech | `cs` |
| 🇮🇹 Italian | `it` | 🇯🇵 Japanese | `ja` |
| 🇨🇳 Chinese (Simplified) | `zh_CN` | 🇹🇼 Chinese (Traditional) | `zh_TW` |

---

## 📥 Install the Sim Companies Extension (Chrome & Firefox)

> 📦 SimCo Manager is on the official stores. Install it from there and it updates itself.

| Browser | Install |
| :--- | :--- |
| Chrome, Edge, Brave, Opera, Vivaldi | **[Chrome Web Store](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn)** |
| Firefox (desktop) | **[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/)** |

One link for every browser: **[api.simcomanager.dpdns.org/get](https://api.simcomanager.dpdns.org/get)** sends you to the right store.

After installing, go to [simcompanies.com](https://www.simcompanies.com/): you'll see the SimCo Manager icon rail on the side!

### Coming from the GitHub version?

GitHub downloads ended with v1.1.34. To switch:

1. **Remove the old version** so you don't run two copies: `chrome://extensions` (or `about:debugging` in Firefox) → SimCo Manager → **Remove**.
2. **Install from the store** link above.
3. **Set it up again:** the store version is a new install, so settings, alerts and saved data don't carry over. Patreon supporters press **Link my Patreon** once more; the support text only needs to be verified again on your company profile.

---

## 🔒 Permissions & Security Explained

To provide the most advanced analytical experience, SimCo Manager utilizes specific browser permissions and industry-standard security practices. We believe in absolute transparency:

- **`storage`**: Your settings (Dark/Light theme, market alert thresholds, layouts), alarms and caches are saved in the browser's extension storage on your device.
- **`alarms` / `notifications`**: Building Alarms remind you when a construction or production finishes.
- **Host permissions**: only `simcompanies.com` (the game), `api.simcotools.com` (community market data) and `api.simcomanager.dpdns.org` (the extension's own server for calculations, premium and feedback).
- **Domain Specific Content Scripts (`simcompanies.com`)**: The extension injects its UI overlay scripts ONLY into `simcompanies.com` (the main game). **No other websites are injected or tracked.**
- **Server-side calculations**: the formulas of the paid panels run on the SimCo Manager server; the extension sends the game numbers a calculation needs and gets numbers back (no remote code). See the privacy policy for exactly what is sent.
- **Reads, never plays** — the extension reads the game pages you open and the game's own API at `simcompanies.com`, using your existing login in the browser (your own company data plus public game data). It does **not** automate any gameplay actions.
- **Opt-in reports** — error reports and anonymous usage statistics are off until you turn them on; feedback is sent only when you press Send. Your cookies and passwords are never sent anywhere. Full details: **[privacy policy](https://api.simcomanager.dpdns.org/privacy)**.

---

## 💬 Community & Support

- 🗨️ **Reddit** — [Join the discussion on r/SimCompanies](https://www.reddit.com/r/SimCompanies/comments/1y0ul3m/simco_manager_is_now_on_the_chrome_web_store_and/)
- 🐛 **Bug Reports** — use the feedback panel in the extension (or [open an issue on GitHub](https://github.com/MuhammetFurkanYilmaz/simco-manager/issues))
- ❤️ **Support Development** — [Support on Patreon](https://patreon.com/Furkan1)

---

## ❓ FAQ

<details>
<summary><strong>What is SimCo Manager?</strong></summary>
<br>
SimCo Manager is a feature-rich browser extension for Sim Companies — the online business simulation game. It adds 20+ analysis tools directly into the game interface, including profit calculators, a financial dashboard, market VWAP analysis, contract ranking, chat filters, building alarms, and more. The core tools are free. It is the most comprehensive Sim Companies extension available, supporting 12 languages and both Chrome and Firefox browsers.
</details>

<details>
<summary><strong>What is the best browser extension for Sim Companies?</strong></summary>
<br>
SimCo Manager is an all-in-one Sim Companies extension with 20+ tools covering production, retail, finance, market prices, contracts, chat, executives and buildings in one package. It runs on Chrome, Edge, Brave, Opera, Vivaldi and Firefox, supports 12 languages, and its core tools are free. Install it from the <a href="https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn">Chrome Web Store</a> or <a href="https://addons.mozilla.org/en-US/firefox/addon/simco-manager/">Firefox Add-ons</a>.
</details>

<details>
<summary><strong>Is there a profit calculator for Sim Companies?</strong></summary>
<br>
Yes. SimCo Manager adds a production profit calculator (cost per unit, market vs. contract profit, break-even prices and upgrade payback) on every production building, and a retail profit calculator that shows profit per minute, hour and day on every store. The Top Retail Calculator ranks the 10 most profitable products for each store type by profit per hour per level (PPHPL).
</details>

<details>
<summary><strong>How can I track Sim Companies market prices?</strong></summary>
<br>
SimCo Manager shows a "Cheap" or "Expensive" badge on every exchange listing, compared with the volume-weighted average price (VWAP) for that product and quality. Market Alerts watch a product and quality in the background and send a browser notification when the price drops below your target. Chat alerts notify you when someone posts a matching buy or sell message in chat.
</details>

<details>
<summary><strong>Is SimCo Manager free?</strong></summary>
<br>
The basic tools are free. Some calculations need a <strong>Plus</strong> or <strong>Pro</strong> plan, which you can unlock on <a href="https://patreon.com/Furkan1">Patreon</a> or with the support text in your company profile: every 4 days the text is seen give you one free Pro day. It is a proprietary (closed-source) project; downloading and installing it costs nothing.
</details>

<details>
<summary><strong>Does it work on Firefox?</strong></summary>
<br>
Yes! Install it from <a href="https://addons.mozilla.org/en-US/firefox/addon/simco-manager/">Firefox Add-ons</a> (desktop Firefox).
</details>

<details>
<summary><strong>Does it work on Chrome, Edge, Brave, Opera, and Vivaldi?</strong></summary>
<br>
Yes! SimCo Manager supports all Chromium-based browsers. Install it from the <a href="https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn">Chrome Web Store</a>.
</details>

<details>
<summary><strong>Is it against Sim Companies rules?</strong></summary>
<br>
SimCo Manager only reads data: the game pages you open and the game's own API, using your existing login (your own company data plus public game data). It does not automate any gameplay actions. It is a passive analysis tool, similar to using a calculator or spreadsheet alongside the game. It does not click buttons, submit forms, or perform any automated actions on your behalf.
</details>

<details>
<summary><strong>Does it collect my data?</strong></summary>
<br>
Your settings and game data stay in your browser. A few panels are calculated on the SimCo Manager server, which gets only the numbers that calculation needs, with an anonymous install id. Error reports and anonymous usage statistics are off unless you turn them on, and feedback is sent only when you press Send. Your cookies and passwords are never sent anywhere. Details: <a href="https://api.simcomanager.dpdns.org/privacy">privacy policy</a>.
</details>

<details>
<summary><strong>What is VWAP and how does it help?</strong></summary>
<br>
VWAP stands for Volume-Weighted Average Price. SimCo Manager compares every exchange listing against the VWAP for that product and quality level, showing "Expensive" or "Cheap" badges. This helps you instantly identify overpriced and underpriced listings without manual research.
</details>

<details>
<summary><strong>What is PPHPL?</strong></summary>
<br>
PPHPL stands for Profit Per Hour Per Level — it's the standard metric for comparing retail profitability across different products and building levels in Sim Companies. The Top Retail Calculator ranks products by PPHPL so you can find the most efficient items to sell.
</details>

<details>
<summary><strong>How do I report a bug or request a feature?</strong></summary>
<br>
Use the feedback panel in the extension — replies show up in its inbox — or open an <a href="https://github.com/MuhammetFurkanYilmaz/simco-manager/issues">issue on GitHub</a> with a description of the problem and steps to reproduce it. Feature requests are also welcome!
</details>

<details>
<summary><strong>Which Sim Companies realms are supported?</strong></summary>
<br>
Both <strong>Magnates (Realm 0)</strong> and <strong>Entrepreneurs (Realm 1)</strong> are fully supported. The extension auto-detects your current realm.
</details>

---

## © Copyright & License

This software is developed by **Furkan** and all rights are reserved. This is a **closed-source (proprietary)** project. Modifying, redistributing, or using it for commercial purposes is **strictly prohibited**. See the [LICENSE](LICENSE) file for full details.

---

---

<a id="türkçe"></a>

# 🇹🇷 Türkçe

# SimCo Manager — Sim Companies İçin En Kapsamlı Tarayıcı Eklentisi

> **SimCo Manager**, popüler online iş simülasyonu oyunu [Sim Companies](https://www.simcompanies.com/) için geliştirilmiş, **20'den fazla güçlü araç** içeren bir yardımcı eklentidir. Gerçek zamanlı kâr hesaplayıcıları, kapsamlı finansal kontrol paneli, VWAP piyasa analizi, akıllı kontrat sıralama, bina alarmları, sohbet istihbaratı, yönetici arama ve çok daha fazlası — tamamını oyun arayüzünden ayrılmadan, **12 dilde** kullanın; temel araçlar **ücretsiz**.

---

## ⚡ Neden SimCo Manager?

Sim Companies oyuncularının çoğu işlerini yönetmek için **hesap tabloları ve manuel hesaplamalar** kullanır. SimCo Manager bu ihtiyacı tamamen ortadan kaldırır — **20'den fazla gerçek zamanlı analiz aracını** doğrudan oyun arayüzüne yerleştirerek size rekabet avantajı sağlar:

- 📊 **Anlık finansal kontrol paneli** — 8 KPI kartı: Gelir, Brüt Kâr, Faaliyet Kârı, Net Kâr ve daha fazlası
- 📈 **VWAP piyasa analizi** — Her listede "Ucuz" / "Pahalı" rozetleri ile anlık fiyat değerlendirmesi
- 🏷️ **Akıllı kontrat sıralama** — Gelen kontratlara Altın / Gümüş / Bronz rozetler
- 🏆 **En kârlı perakende ürünleri** — PPHPL bazında Top 10 ürün hesaplama
- 🔔 **Piyasa fiyat alarmları** — Hedef fiyata ulaşıldığında bildirim
- ⏰ **Bina alarmları** — Üretim bittiğinde tarayıcı bildirimi
- 🏭 **Üretim analizi** — Üretmeden önce kâr marjları, başabaş fiyatları ve yükseltme projeksiyonları
- 💬 **Sohbet istihbaratı** — Global sohbeti alım/satım fırsatları için tarayın ve anahtar kelime alarmları kurun
- 🔍 **Yönetici avcısı (Headhunter)** — Tüm realm'deki yöneticileri isim, pozisyon ve yaşa göre arayın
- 🏗️ **Realm istatistikleri** — Bina dağılımı ve ekonomi fazı göstergesi
- 🌍 **12 dil desteği** — Türkçe, İngilizce, Almanca, Fransızca, İspanyolca ve daha fazlası
- 🎨 **Koyu/Açık tema** — Oyunun temasına otomatik uyum

---

## 🧩 Özellikler

### 📋 Kenar Çubuğu (İkon Şeridi)
Eklenti, oyunun yanına ince bir **ikon şeridi** ekler. Her ikon bir araç panelini oyunun yanında açar — aynı anda tek panel açık kalır, oyun görünür kalır. Bulunduğunuz sayfaya ait yardımcılar (ör. üretim binasında Üretim Yardımcısı) otomatik öne çıkar. **Alt+H** kısayoluyla şeridi gizleyip gösterebilirsiniz.

<p align="center">
  <img src="assets/menu.png" alt="SimCo Manager ikon şeridi ve oyunun yanında açık bir araç paneli" width="260">
</p>

### 🏭 Üretim Yardımcısı (Production Helper)
Üretim maliyetlerini, kâr marjlarını ve başabaş fiyatlarını analiz edin. Panel önce kısa bir özet gösterir (kârlı mı, saatlik kâr, yükseltmenin kendini kaç günde ödediği); ayrıntılar bir tık uzakta. **Bina yükseltme projeksiyonu** ile bir sonraki yükseltmenin kârlılığınızı nasıl etkileyeceğini görün.

<p align="center">
  <img src="assets/production-helper-summary.png" alt="Üretim Yardımcısı özeti: kârlı üretim, saatlik piyasa kârı ve yükseltmenin geri dönüş süresi" width="320">
  &nbsp;&nbsp;
  <img src="assets/production-helper-details.png" alt="Üretim Yardımcısı ayrıntıları: üretim maliyeti, piyasa ve kontrat kârı, başabaş fiyatları ve yükseltme projeksiyonu" width="320">
</p>

### 🔗 Üretim Zinciri (Production Chain) <sup>🆕</sup>
**Dikey entegrasyon** planlayın: bir ürün seçin, girdilerinden hangilerini kendiniz üretmenin satın almaktan ucuz olduğunu ve tüm zincirin kaç bina seviyesi gerektirdiğini görün. Kendi madenlerinizin verimini ve oyunun kalite kuralını kullanır; tüm zincirin ek admin yükü kazancı yemeden önce hangi binaya kaç seviye eklemeniz gerektiğini ve girdi binalarının kaç seviye alacağını (**en uygun seviye**) gösterir; öneri dünkü borsa hacminin %20'siyle sınırlıdır.

<p align="center">
  <img src="assets/production-chain.png" alt="Üretim Zinciri: seviye başına kâr, en uygun seviye ve her girdi için üret ya da satın al" width="320">
</p>

### 🛒 Perakende Yardımcısı (Retail Helper)
Gerçek zamanlı perakende kârlılık hesaplayıcısı. **Dakika/saat/gün başına kâr** ve canlı **Piyasa Nabzı** verileri. **Günlük Tedarik Hesaplayıcısı**, aynı türdeki kendi binalarınızdan otomatik doldurulan toplam seviyeyle günlük tedarik ihtiyacını gösterir.

<p align="center">
  <img src="assets/retail-helper.png" alt="Perakende Yardımcısı: dakikada kâr, Piyasa Nabzı göstergesi, doygunluk verileri" width="320">
</p>

### 🏆 En Kârlı Perakende Hesaplayıcı (Top Retail)
Her mağaza türü için PPHPL bazında en kârlı 10 ürünü hesaplayın: Market, Benzin İstasyonu, Moda, Otomobil Galerisi, Elektronik, Hırdavat, Xmas market, Spring market, Halloween market ve Beach market.

**Şirketinizden otomatik doldurma:** Ekonomi Fazı, Admin Overhead (COO etkisi dahil), Satış Bonusu (CMO etkisi dahil — Yöneticiler sayfasındaki "Team impact" bölümünden okunur) ve seçili bina türündeki toplam seviyeleriniz otomatik gelir. **"Auto-fill from my company"** butonuyla yenileyebilir, herhangi bir alana kendi değerinizi yazarak elle değiştirebilirsiniz.

<p align="center">
  <img src="assets/top-retail-calculator.png" alt="En Kârlı Perakende Hesaplayıcı: mağaza türüne göre PPHPL sıralamasıyla en kârlı ürünler" width="320">
</p>

### 🎛️ Ürün Simülatörü (Products Simulator)
Bir mağazanın satabileceği tüm ürünleri yan yana karşılaştırın. Bina türü, ekonomi fazı ve toplam seviyeyi seçin; her ürünün satırında **en iyi kalite ve günlük kâr** görünür. Ürünü açınca her kalite için Birim Maliyet, Satış Fiyatı, Birim/Saat, Birim/Gün, Brüt Gelir, Kâr/Gün ve PPHPL listelenir. Top Retail ile aynı otomatik doldurma ve elle değiştirme desteği vardır; maliyet ve fiyatları kalite bazında düzenleyip **Reset All** ile sıfırlayabilirsiniz.

<p align="center">
  <img src="assets/products-simulator.png" alt="Ürün Simülatörü: her ürün için en iyi kalite ve günlük kâr, açılmış kalite tablosu" width="320">
</p>

### 💰 Finansal Yardımcı (Financials Helper)
Gelir tablosu, nakit akışı takibi, bilanço verileri, finansal oranlar ve akıllı uyarılar içeren **tam kapsamlı finansal kontrol paneli**.

<p align="center">
  <img src="assets/financials-helper.png" alt="Finansal Yardımcı: Gelir, Brüt Kâr, Faaliyet Kârı, Net Kâr, Nakit Değişim, Nakit Bakiye ve uyarı sistemi" width="320">
</p>

### 📈 VWAP Piyasa Analizi
Borsadaki her listede "Pahalı" veya "Ucuz" rozetleri görerek fiyatları anında değerlendirin. VWAP (Hacim Ağırlıklı Ortalama Fiyat) ile karşılaştırma.

<p align="center">
  <img src="assets/vwap-market-analysis.png" alt="VWAP Piyasa Analizi: Pahalı ve Ucuz rozetleri ile detaylı popover" width="600">
</p>

### 🔨 Bina Müzayedesi Değerleyici <sup>🆕</sup>
Teklif vermeden önce binanın değerini bilin. Müzayede listesindeki her kartta binayı kendiniz kurmanın maliyeti ve satın alarak kazandığınız süre görünür. Müzayede sayfasında teklifiniz hurda değeri ve kurma maliyetiyle karşılaştırılır; mağazalar için teklifinizin kaç günde geri döneceği Ürün Simülatörü ayarlarınızla hesaplanır.

<p align="center">
  <img src="assets/auction-list.png" alt="Müzayede listesi: her binada kurma maliyeti ve süre rozeti" width="600">
  &nbsp;&nbsp;
  <img src="assets/auction-valuator.png" alt="Müzayede değerleyici: teklif, hurda değeri, kurma maliyeti ve perakende geri dönüş süresi" width="420">
</p>

### 🏛️ Hükümet Siparişleri (Government Orders) <sup>🆕</sup>
Haftanın hükümet siparişleri tek panelde: her siparişin istediği mallar, teslim tarihi ve malların borsadaki değeri ile hükümetin taban değeri.

<p align="center">
  <img src="assets/government-orders.png" alt="Hükümet Siparişleri: gereken mallar, teslim tarihi ve borsa değeri" width="320">
</p>

### 🔔 Piyasa Alarmları (Market Alerts)
Herhangi bir ürün ve kalite seviyesi için fiyat alarmları kurun. Eklenti arka planda fiyatları izler ve hedef fiyatınızın altına düştüğünde sizi bilgilendirir.

<p align="center">
  <img src="assets/market-alerts.png" alt="Piyasa Alarmları: hedef fiyat ve mevcut piyasa fiyatı izleme" width="320">
</p>

### ⏰ Bina Alarmları
Üretim döngünüzü kaçırmayın. Haritada binaların yanına 🔔 butonu eklenir, tıklayınca üretim bittiğinde tarayıcı bildirimi alırsınız.

<p align="center">
  <img src="assets/building-alarms-map.png" alt="Bina Alarmları: harita üzerinde alarm butonu" width="320">
  &nbsp;&nbsp;
  <img src="assets/building-alarms-sidebar.png" alt="Bina Alarmları: aktif alarmlar listesi" width="220">
</p>

### 💬 Sohbet Filtresi (Chat Filter)
Global sohbet odalarını **alım** veya **satım** mesajlarına göre arayın. Anahtar kelime alarmları kurun ve fırsatları kaçırmayın. 500 mesaj veya 8 saatlik geçmişi tarar.

<p align="center">
  <img src="assets/chat-filter-search-buying.png" alt="Sohbet Filtresi: alım mesajları araması" width="320">
  &nbsp;&nbsp;
  <img src="assets/chat-filter-alerts.png" alt="Sohbet Filtresi: anahtar kelime alarmı" width="320">
</p>

### 👔 Yönetici Yardımcısı (Executive Helper)
Organik büyüme zamanlayıcınızı ve müdür atama uygunluğunu takip edin. Beceri analizi ve HR değerlendirmesi dahil.

<p align="center">
  <img src="assets/executive-helper.png" alt="Yönetici Yardımcısı: Organik Büyüme geri sayım zamanlayıcısı" width="320">
</p>

### 🔍 Yönetici Avcısı (Headhunter)
Tüm realm'deki yöneticileri isim, pozisyon ve yaşa göre arayın. Doğrudan oyun içinden global yönetici araması.

<p align="center">
  <img src="assets/headhunter.png" alt="Yönetici Avcısı: global yönetici arama paneli" width="600">
</p>

### 🤝 Akıllı Kontrat Yönetimi
Gelen kontratlar otomatik olarak kârlılık bazında **Altın, Gümüş, Bronz** rozetleriyle sıralanır. Fiyat rozeti kontratı VWAP'a ya da en düşük piyasa fiyatına göre karşılaştırır; rozete tıklayarak ikisi arasında geçebilirsiniz. Giden kontratlar için doğrudan sözleşme ekranına entegre kâr hesaplayıcı; aynı kalitede gönderdiğiniz son kontrat fiyatı da orada görünür.

<p align="center">
  <img src="assets/incoming-contracts.png" alt="Gelen kontratlar: altın, gümüş ve bronz rozetlerle sıralama, ROI yüzdesi">
</p>

<p align="center">
  <img src="assets/outgoing-contracts.png" alt="Giden kontrat: kâr hesaplayıcı ve aynı kalitedeki son kontrat fiyatı">
</p>

### 📦 Mesaj Oluşturucular
Depodan satış mesajı, alım mesajı ve bina yükseltme kaynak listesi oluşturun — tek tıkla sohbete yapıştırmaya hazır. Yükseltme penceresinde bir **hedef seviye** seçerek birkaç yükseltmeyi birden planlayabilirsiniz; malzemeler ve toplam bekleme süresi toplanır.

<p align="center">
  <img src="assets/warehouse-and-sales-message-builder.png" alt="Depo ve Satış Mesaj Oluşturucu">
</p>

<p align="center">
  <img src="assets/building-upgrade-message-builder.png" alt="Bina yükseltme: gereken malzemeler, borsa maliyeti, hedef seviye ve alım mesajı" width="420">
</p>

### ⏱️ Seviye Atlama Hesaplayıcısı
**XP/saat** hızınızı, kalan XP'nizi ve tahmini seviye atlama süresini oyunun üst çubuğunda görün.

<p align="center">
  <img src="assets/time-to-level-up-calculator.png" alt="Seviye atlama hesaplayıcısı">
</p>

### 🏗️ Realm İstatistikleri
Harita sayfasında bina dağılım istatistikleri ve ekonomi fazı göstergesi.

<p align="center">
  <img src="assets/realm-stats.png" alt="Realm istatistikleri: bina dağılım grafikleri ve ekonomi fazı" width="500">
</p>

### 🎨 Koyu / Açık Tema Desteği
Oyunun temasına otomatik uyum — her iki modda da mükemmel görünüm.

<p align="center">
  <img src="assets/dark-mode.png" alt="SimCo Manager koyu tema" width="420">
  &nbsp;&nbsp;
  <img src="assets/light-mode.png" alt="SimCo Manager açık tema" width="420">
</p>

### 👑 Destekçi Teması (Supporter Theme — ücretsiz)
Eklentiyi beğendiyseniz SimCo Manager hakkındaki kısa bir metni **Şirket Açıklamanıza** yapıştırın, açıklamanın altındaki **"Verify & Unlock Supporter Theme"** butonuna basın ve özel Destekçi Temasını ücretsiz açın. Metin açıklamada kaldığı sürece tema aktif kalır. Destek metni ayrıca **ücretsiz Pro günleri** kazandırır: metin profilinizde 4 gün görüldükçe bir ücretsiz Pro günü alırsınız. Bu günleri saymak için SimCo Manager sunucusu şirketinizin herkese açık profilini (her oyuncunun açabildiği sayfa) günde yaklaşık bir kez okur. Patreon desteği isteğe bağlıdır.

### 🔄 Güncelleme Bildirimleri
- **Otomatik güncelleme** — Chrome Web Mağazası ve Firefox Eklentileri SimCo Manager'ı sizin için güncel tutar.
- **Yenilikler (What's New) kartı** — Güncellemeden sonra **Yeni**, **İyileştirildi** ve **Düzeltildi** başlıklarıyla nelerin değiştiğini, tam sürüm notlarına bağlantıyla gösterir.

---

## 📥 Sim Companies Eklentisini Kurun (Chrome ve Firefox)

> 📦 SimCo Manager resmi mağazalarda. Oradan kurun, kendiliğinden güncellenir.

| Tarayıcı | Kurulum |
| :--- | :--- |
| Chrome, Edge, Brave, Opera, Vivaldi | **[Chrome Web Mağazası](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn)** |
| Firefox (masaüstü) | **[Firefox Eklentileri](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/)** |

Tüm tarayıcılar için tek bağlantı: **[api.simcomanager.dpdns.org/get](https://api.simcomanager.dpdns.org/get)** sizi doğru mağazaya götürür.

Kurduktan sonra [simcompanies.com](https://www.simcompanies.com/) adresine gidin: kenarda SimCo Manager ikon şeridini göreceksiniz!

### GitHub sürümünden mi geçiyorsunuz?

GitHub'dan indirme v1.1.34 ile sona erdi. Geçmek için:

1. **Eski sürümü kaldırın**, yoksa iki kopya birlikte çalışır: `chrome://extensions` (Firefox'ta `about:debugging`) → SimCo Manager → **Kaldır**.
2. Yukarıdaki bağlantıdan **mağaza sürümünü kurun**.
3. **Yeniden ayarlayın:** mağaza sürümü yeni bir kurulum olduğu için ayarlar, alarmlar ve kayıtlı veriler taşınmaz. Patreon destekçileri **Link my Patreon**'a bir kez daha basar; destek metninin yalnız şirket profilinizde yeniden doğrulanması yeterli.

---

## 🔒 İzinler ve Güvenlik Açıklaması

SimCo Manager, en gelişmiş analiz deneyimini sunmak için belirli tarayıcı izinlerini ve endüstri standardı güvenlik uygulamalarını kullanır. Şeffaflığa önem veriyoruz:

- **`storage`**: Ayarlarınız (Koyu/Açık tema, piyasa alarm sınırları, düzenler), alarmlarınız ve önbellekler cihazınızda, tarayıcının eklenti deposunda saklanır.
- **`alarms` / `notifications`**: Bina Alarmları, bir inşaat ya da üretim bittiğinde size hatırlatır.
- **Ana bilgisayar izinleri**: yalnız `simcompanies.com` (oyun), `api.simcotools.com` (topluluk piyasa verisi) ve `api.simcomanager.dpdns.org` (hesaplar, premium ve geri bildirim için eklentinin kendi sunucusu).
- **Etki Alanına Özgü İçerik Komut Dosyaları (`simcompanies.com`)**: Eklenti, UI katman betiklerini SADECE `simcompanies.com` (ana oyun) içine yerleştirir. **Başka hiçbir web sitesine kod enjekte edilmez veya izlenmez.**
- **Sunucuda yapılan hesaplar**: ücretli panellerin formülleri SimCo Manager sunucusunda çalışır; eklenti hesabın gerektirdiği oyun sayılarını gönderir ve sayı geri alır (uzaktan kod yok). Tam olarak neyin gönderildiği gizlilik politikasında yazar.
- **Okur, oynamaz** — eklenti açtığınız oyun sayfalarını ve oyunun kendi API'sini (`simcompanies.com`) tarayıcıdaki mevcut oturumunuzla okur (kendi şirket verileriniz ve herkese açık oyun verileri). Oyun içi hiçbir işlemi otomatik **yapmaz**.
- **İsteğe bağlı raporlar** — hata raporları ve anonim kullanım istatistiği siz açana kadar kapalıdır; geri bildirim yalnız Gönder'e bastığınızda gider. Çerezleriniz ve şifreleriniz hiçbir yere gönderilmez. Tüm ayrıntılar: **[gizlilik politikası](https://api.simcomanager.dpdns.org/privacy)**.

---

## 💬 Topluluk ve Destek

- 🗨️ **Reddit** — [r/SimCompanies'da tartışmaya katılın](https://www.reddit.com/r/SimCompanies/comments/1y0ul3m/simco_manager_is_now_on_the_chrome_web_store_and/)
- 🐛 **Hata Bildirimi** — eklentideki geri bildirim panelini kullanın (ya da [GitHub'da issue açın](https://github.com/MuhammetFurkanYilmaz/simco-manager/issues))
- ❤️ **Geliştirmeyi Destekle** — [Patreon'da destek ol](https://patreon.com/Furkan1)

---

## ❓ Sık Sorulan Sorular

<details>
<summary><strong>SimCo Manager ücretsiz mi?</strong></summary>
<br>
Temel araçlar ücretsizdir. Bazı hesaplar <strong>Plus</strong> ya da <strong>Pro</strong> plan ister; bunları <a href="https://patreon.com/Furkan1">Patreon</a> üzerinden ya da şirket profilinizdeki destek metniyle açabilirsiniz: metin 4 gün görüldükçe bir ücretsiz Pro günü kazanırsınız. Kapalı kaynak bir projedir; indirip kurmak ücretsizdir.
</details>

<details>
<summary><strong>Verilerimi topluyor mu?</strong></summary>
<br>
Ayarlarınız ve oyun verileriniz tarayıcınızda kalır. Birkaç panel SimCo Manager sunucusunda hesaplanır; sunucu yalnız o hesabın gerektirdiği sayıları anonim bir kurulum kimliğiyle alır ve saklamaz. Hata raporları ve anonim kullanım istatistiği siz açmadıkça kapalıdır, geri bildirim yalnız Gönder'e bastığınızda gider. Çerezleriniz ve şifreleriniz hiçbir yere gönderilmez. Ayrıntılar: <a href="https://api.simcomanager.dpdns.org/privacy">gizlilik politikası</a>.
</details>

<details>
<summary><strong>Sim Companies için en iyi eklenti hangisi?</strong></summary>
<br>
SimCo Manager; üretim, perakende, finans, piyasa fiyatları, kontratlar, sohbet, yöneticiler ve binalar için 20'den fazla aracı tek pakette sunan bir Sim Companies eklentisidir. Chrome, Edge, Brave, Opera, Vivaldi ve Firefox'ta çalışır, 12 dili destekler ve temel araçları ücretsizdir. <a href="https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn">Chrome Web Mağazası</a> ya da <a href="https://addons.mozilla.org/en-US/firefox/addon/simco-manager/">Firefox Eklentileri</a>'nden kurabilirsiniz.
</details>

<details>
<summary><strong>Sim Companies için kâr hesaplayıcı var mı?</strong></summary>
<br>
Evet. SimCo Manager her üretim binasına bir üretim kâr hesaplayıcısı (birim maliyet, piyasa ve kontrat kârı, başabaş fiyatları, yükseltmenin geri dönüşü), her mağazaya da dakika, saat ve gün başına kârı gösteren bir perakende kâr hesaplayıcısı ekler. En Kârlı Perakende Hesaplayıcı, her mağaza türü için en kârlı 10 ürünü PPHPL'ye (seviye başına saatlik kâr) göre sıralar.
</details>

<details>
<summary><strong>Sim Companies piyasa fiyatlarını nasıl takip ederim?</strong></summary>
<br>
SimCo Manager borsadaki her ilanda, o ürün ve kalitenin hacim ağırlıklı ortalama fiyatına (VWAP) göre "Ucuz" ya da "Pahalı" rozeti gösterir. Piyasa Alarmları bir ürünü ve kaliteyi arka planda izler, fiyat hedefinizin altına düşünce tarayıcı bildirimi gönderir. Sohbet alarmları da biri eşleşen bir alım ya da satım mesajı yazdığında haber verir.
</details>

<details>
<summary><strong>Sim Companies kurallarına aykırı mı?</strong></summary>
<br>
SimCo Manager yalnız veri okur: açtığınız oyun sayfalarını ve oyunun kendi API'sini mevcut oturumunuzla (kendi şirket verileriniz ve herkese açık oyun verileri). Buton tıklamaz, form göndermez, sizin yerinize hiçbir işlem yapmaz; oyunun yanında hesap makinesi ya da tablo kullanmak gibidir.
</details>

<details>
<summary><strong>Hatayı nasıl bildiririm ya da özellik isterim?</strong></summary>
<br>
Eklentideki geri bildirim panelini kullanın — yanıtlar panelin gelen kutusunda görünür — ya da <a href="https://github.com/MuhammetFurkanYilmaz/simco-manager/issues">GitHub'da issue açın</a>.
</details>

---

## © Telif Hakkı ve Lisans

Bu yazılım **Furkan** tarafından geliştirilmiştir ve tüm hakları saklıdır. Bu proje **kapalı kaynak (proprietary)** bir yazılımdır. Değiştirilmesi, yeniden dağıtılması ve ticari amaçlarla kullanılması **kesinlikle yasaktır**. Detaylar için [LICENSE](LICENSE) dosyasına bakın.
