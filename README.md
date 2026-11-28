# 🍽️ LocalEats (`{ 05 } #Local_Eats`)

> **Real-Time Campus Canteen Pulse & Crowdsourced Queue Engine**  
> *Never waste a 15-minute lecture break standing in a 25-minute food court line. Real-time wait tags, honest campus menus, and peer-reported kitchen conditions.*

---

## ⚡ The Problem & The Solution

During peak lunch hours (12:30 PM – 2:15 PM), thousands of university students spill into campus dining halls with tight 15-to-30 minute lecture breaks. Traditional food ordering systems require expensive counter POS hardware, queue cameras, or vendor-side manual updates that canteen staff are too overwhelmed to maintain during rushes.

**LocalEats** solves this through **crowdsourced campus intelligence**:
- **Zero Hardware Required:** Completely powered by student peer check-ins and verified scouts.
- **Recency-Weighted Queue Estimations:** Dynamic mathematical decay formula weighting recent reports over older data.
- **Break-Fit Recommender:** Instantly filters campus menus by matching `(canteen_wait + item_prep_time) <= available_break_minutes` and your wallet budget.
- **Cloud-Synced Realtime Backend:** Backed by **Supabase Realtime Channels & Database** with seamless offline fallback.

---

## 🌟 Key Features & Experience Design

### 1. 🕒 Hero Experience & "Time & Budget Quick-Pick"
- **Atmospheric Background:** Looping golden-hour campus kitchen visuals with soft editorial overlay.
- **Interactive Cursor-Follow Card:** Multi-layered dish preview card that cycles every 300px of mouse velocity.
- **Quick-Pick Filter Bar:** Students select their break window (`5m`, `15m`, `30m`) and budget (`₹40`, `₹80`, `₹150`), and the engine instantly surfaces the fastest, most affordable meal within walking distance.
- **Kinetic Food Ticker:** Full-width campus food marquee running continuously across the screen that flips scroll direction reactively based on user velocity.

### 2. 🎴 Pinned 3D Canteen Stack (`#canteens`)
- **Scroll-Peeling 3D Deck:** Two-column pinned stage on desktop where a 3D stacked deck of 5 campus canteen cards peels down card-by-card as you scroll into view.
- **Interactive Mouse Tilt:** 3D perspective transforms responding dynamically to cursor position across the stage.
- **Full-Bleed Editorial Food Photography:** Dedicated 16:9 golden-hour photographs for all 5 campus food spots:
  1. **Main Food Court:** Sunlit campus thali with paneer tikka roll, masala chole, naan, and fresh lime soda.
  2. **Nescafé & Maggi Hub:** Steaming bowl of double masala Maggi noodles topped with melted cheese & iced mocha.
  3. **Bakery & Patisserie:** Flaky golden butter croissants, warm paneer puffs, and fudgy brownies.
  4. **South Express Corner:** Crispy golden masala dosa with coconut chutney, hot sambar, and brass filter coffee.
  5. **Night Mess & Tandoor:** Sizzling chilli paneer bowl, butter garlic naan, and spiced chaas.
- **Live Status Badges:** Visual density pills (`• CHILL • 3M`, `• MODERATE • 12M`, `• PACKED • 24M`) and real-time counter tags (`⚡ Fresh Batch Just Out`, `⚡ Long Billing Queue`).

### 3. 📢 3-Step Live Crowd Broadcast Drawer
- **Step 1 — Wait & Crowd Density:** 5 granular wait tags (`EMPTY ~1m`, `CHILL ~4m`, `MODERATE ~12m`, `BUSY ~18m`, `PACKED ~25+m`).
- **Step 2 — Cafeteria Scene Multi-Select Chips:** Students report real conditions in one tap:
  - `Plenty of Seats`
  - `Standing Room Only`
  - `Fast Counter Moving`
  - `Long Billing Queue`
  - `Fresh Batch Just Out`
  - `Popular Items Low`
- **Step 3 — Optional Live Tip & Broadcast CTA:** 60-character student note (e.g., *"Cold coffee counter has zero queue right now!"*) and high-contrast broadcast button.
- **Live Student Broadcast Feed:** Displays the 3 latest peer check-ins with timestamps, condition badges, and tips.
- **Mathematical Recency Formula:**
  $$\text{Wait}_{\text{new}} = \operatorname{round}\left(\text{Wait}_{\text{current}} \times 0.45 + \text{Wait}_{\text{reported}} \times 0.55\right)$$

### 4. ⚡ Supabase Real-Time Crowd Sync Engine
- **Instant Cloud Sync:** Submits check-ins to Supabase `canteen_reports` and broadcasts across active listeners over `localeats-crowd-sync` channels.
- **Live Peer Updates:** When any student submits a report, all other connected student screens update badges, tags, and wait times in real time without refreshing.
- **Resilient Offline Architecture:** If offline or if the database is in standby, the app automatically falls back to local cache (`localStorage`), keeping the UI 100% functional and crash-free.

### 5. 🎓 Campus Student Login & Scout Profile
- **Campus Quick Pass:** Zero-friction sign-in with Student Name, Campus Roll No / ID, and Department.
- **Supabase Authentication:** Secure email/password login and account registration via `supabaseClient.auth`.
- **Scout Gamification System:**
  - Awards `+20 Scout Pts` on joining the scout network.
  - Awards `+10 Scout Pts` for every verified canteen report.
  - Dynamic ranks: `Campus Scout Lvl 1` &rarr; `Lead Food Scout` &rarr; `Senior Food Scout`.
- **Navbar Profile Badge:** Top-right pill updates to display the active student's avatar, first name, and current scout score.

### 6. 🎨 "Campus Cravings & Crowd Pulse" (`#cravings`)
- **Parallax Dish Gallery:** 12 floating food stickers and wait tags floating past at varying parallax speeds.
- **InertiaPlugin Physics:** Flick-and-spring momentum hover physics on stickers.
- **Warm Editorial Tone:** Consistent warm cream (`#faf3e4`), dark ink (`#141110`), and tomato (`#ef4a23`) palette across all sections.

---

## 🛠️ Tech Stack & Libraries

| Layer | Technology | Description |
|---|---|---|
| **Core** | HTML5 / CSS3 / Vanilla JavaScript | Single-file architecture with zero heavy framework bloat |
| **Motion & Animation** | GSAP 3.13.0 | Core animation timelines, 3D card peels, and loading sequence |
| **Scroll Trigger** | ScrollTrigger 3.13.0 | Pinned stage scrubbing and entrance reveals |
| **Smooth Scrolling** | Lenis 1.3.17 | Momentum-based, buttery smooth scroll experience |
| **Typography Reveal** | SplitText 3.13.0 | Variable condensed grotesque letter reveals |
| **Physics** | InertiaPlugin 3.13.0 | Momentum flick and spring physics for stickers |
| **SVG Choreography** | DrawSVGPlugin 3.13.0 | Wipe overlay and nav underline path rendering |
| **Backend & Realtime** | Supabase JS v2 | Realtime broadcast channels, Postgres storage & Auth |
| **Deployment** | Vercel | Automatic CI/CD with dynamic environment variable injection |

---

## 📂 Project Architecture

```
e:\GDG\
├── .env                  # Local Supabase credentials
├── .env.example          # Environment variables template for Vercel
├── api\
│   └── config.js         # Vercel Serverless Function for runtime config
├── assets\               # Editorial 16:9 food photography
│   ├── bakery.png
│   ├── food-court.png
│   ├── maggi-hub.png
│   ├── night-mess.png
│   └── south-express.png
├── build.js              # Build script injecting Vercel env vars into config.js
├── CHAT_HISTORY.md       # Complete recorded conversation and build specifications
├── config.js             # Client-side environment configuration object
├── index.html            # Main LocalEats web application
├── package.json          # Node project manifest & Vercel build script
├── README.md             # Project documentation
└── vercel.json           # Vercel deployment configuration
```

---

## 🚀 Deployment Guide (Vercel)

This repository is pre-configured for one-click deployment on **Vercel**:

1. Fork or push this repository to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/), click **Add New Project** and import `local-eats`.
3. In **Project Settings** &rarr; **Environment Variables**, add:
   - `SUPABASE_URL`: `https://mtvmyilggzcgiimxsdti.supabase.co`
   - `SUPABASE_ANON_KEY`: `Ysb_publishable_bbctDyumeo4kQBGlxPvhMA_va1fYWhm`
4. Click **Deploy**. Vercel will automatically run `node build.js` to compile `config.js` with your production keys.

---

## 💻 Local Development Setup

To test LocalEats locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Pratyush-Panda-2006/local-eats.git
   cd local-eats
   ```

2. **Generate local configuration:**
   ```bash
   node build.js
   ```

3. **Serve the project:**
   Using any lightweight static server:
   ```bash
   # Using npx serve:
   npx serve .

   # Or Python 3:
   python -m http.server 3000
   ```

4. Open `http://localhost:3000` in any modern web browser.

---

## 👥 Campus Scout Guidelines

- **Accuracy Matters:** Submit wait times based on actual counter observations.
- **Context is King:** Adding condition tags like `Plenty of Seats` or `Long Billing Queue` helps fellow students make informed lunch decisions.
- **Scout Rewards:** Verified check-ins earn scout points toward higher community ranks on campus.

---

## 📄 License & Attribution

Built for the **{ 05 } #Local_Eats** campus food tracking challenge (2026).  
Crafted with warm golden-hour aesthetics, typography, and motion choreography.
