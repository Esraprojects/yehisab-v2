# 🇪🇹 Ye-Hisab Bét v2 · የሂሳብ ቤት
### AI-Powered Ethiopian Math Learning Platform with Qemer AI Tutor

> **Qemer (ቀመር = "formula")** — an AI tutor powered by **Groq's free LLaMA 3 70B model**.
> He has a personality, a sense of humor, knows what you asked, and adapts to your mood.
> **Total running cost: $0**

---

## 📁 Complete Project Structure

```
yehisab-v2/
│
├── README.md                        ← You are here
├── package.json                     ← Root scripts (runs both apps together)
├── .gitignore
│
├── backend/                         ← Node.js + Express API server
│   ├── server.js                    ← App entry point, all middleware
│   ├── package.json                 ← Backend dependencies
│   ├── .env                         ← YOUR secrets (never commit this!)
│   ├── .env.example                 ← Safe template — shows what .env needs
│   ├── railway.json                 ← Railway auto-deploy config
│   ├── routes/
│   │   ├── ai.js                    ← /api/ai/* — all Qemer endpoints
│   │   ├── questions.js             ← /api/questions/* — 44 questions, 5 topics
│   │   └── progress.js              ← /api/progress/* — XP and mastery tracking
│   └── services/
│       └── qemer.js                 ← Full Qemer AI: personality, humor,
│                                       context-awareness, Groq + OpenRouter
│
└── frontend/                        ← React 18 + Vite + Tailwind CSS
    ├── index.html
    ├── package.json
    ├── vite.config.js               ← Dev server + API proxy
    ├── tailwind.config.js           ← Ethiopian color tokens + animations
    ├── postcss.config.js
    ├── vercel.json                  ← Vercel auto-deploy config
    └── src/
        ├── main.jsx                 ← React entry point
        ├── App.jsx                  ← Router — 5 pages
        ├── styles/
        │   └── index.css            ← Global styles, Ethiopian cross-grid bg
        ├── lib/
        │   ├── store.js             ← Zustand state (XP, badges, mastery)
        │   └── api.js               ← All API calls + SSE streaming
        ├── components/
        │   ├── layout/
        │   │   ├── Layout.jsx       ← Top nav, sidebar, Qemer slide panel
        │   │   └── Sidebar.jsx      ← Topic selector + streak stats
        │   ├── ai/
        │   │   └── QemerPanel.jsx   ← Full streaming AI chat panel
        │   ├── game/
        │   │   └── QuestionCard.jsx ← Answer choices + confetti + Qemer hints
        │   ├── animations/
        │   │   ├── XPPop.jsx        ← Floating "+20 XP" animation
        │   │   ├── AnswerParticles.jsx ← Canvas 2D particle burst
        │   │   ├── MasteryRing.jsx  ← Animated SVG progress ring
        │   │   └── EthiopianLoader.jsx ← Spinning Lalibela cross loader
        │   └── ui/
        │       └── Toast.jsx        ← Achievement notification
        └── pages/
            ├── WelcomePage.jsx      ← Name + avatar + language picker
            ├── LearnPage.jsx        ← Main question practice
            ├── GamePage.jsx         ← 3 Ethiopian-themed interactive games:
            │                           Merkato Market, Blue Nile Race, Aksum Builder
            ├── DashboardPage.jsx    ← XP, mastery rings, badges, accuracy
            ├── StoryPage.jsx        ← 4 Ethiopian history narrative chapters
            └── SettingsPage.jsx     ← Profile, backend status, API key guide
```

---

## 🧠 What Makes Qemer Special

Qemer uses **LLaMA 3 70B via Groq** — a genuinely capable large model (same class as GPT-4).

**Qemer knows:**
- What topic the student is on right now
- What the current question is
- What wrong answer the student gave and WHY it was wrong
- Whether the student sounds frustrated, confident, or confused
- How to make a joke that is actually funny (Ethiopian context: "Math is like injera — once you understand the layers, it all makes sense!")
- When to celebrate vs when to be gentle

**Qemer adapts to:**
- Wrong answer → empathy first, then targeted explanation
- Hint request → smallest possible nudge, not the answer
- Frustration → radical simplification with analogies
- Correct answer → genuine celebration + harder follow-up
- Amharic message → responds in Amharic
- Game mode → game-show-host energy

---

## 🎮 Games (Interactive 2D, Ethiopian-Themed)

### 1. Merkato Market 🏪
Answer correctly to sell goods (teff, coffee, avocado) before the customer walks away. Timer adds urgency. Combo multiplier rewards streaks.

### 2. Blue Nile Race 🌊
Your boat moves upstream with every correct answer. 2D animated water waves. Race to the finish flag before time runs out.

### 3. Aksum Builder 🏛
Build the Aksum Obelisk block by block. Each correct answer adds a stone. Full obelisk = game won. Animated SVG construction.

All games feature:
- 20-second timer per question
- Combo multiplier (×2, ×3...) for streaks
- Qemer live commentary after each answer
- Particle burst animations for correct answers
- Full score breakdown at the end

---

## 🚀 DEPLOYMENT MANUAL

**Read every step. Do not skip any. Do them in order.**

---

## PART 1 — Install Required Software

### Step 1.1 — Install Node.js (the engine that runs everything)

Open a terminal on Ubuntu with **Ctrl + Alt + T**, then type:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Wait for it to finish (about 1 minute). Then check it worked:

```bash
node --version
npm --version
```

You should see numbers like `v20.11.0` and `10.2.4`. If you see these, Node.js is installed.

**If you see "command not found":** the install failed. Try again — copy and paste the commands exactly.

---

### Step 1.2 — Install Git (for saving code to GitHub)

```bash
sudo apt-get install -y git
```

Check it worked:
```bash
git --version
```
You should see `git version 2.x.x`.

---

### Step 1.3 — Tell Git your name and email

Replace with your real name and email:
```bash
git config --global user.name "Your Full Name"
git config --global user.email "youremail@example.com"
git config --global init.defaultBranch main
```

---

## PART 2 — Set Up the Project

### Step 2.1 — Move the project to the right place

You downloaded `yehisab-v2.zip`. Extract it and move it:

```bash
cd ~
unzip ~/Downloads/yehisab-v2.zip
cd yehisab-v2
```

Check the files are there:
```bash
ls
```
You should see: `backend/  frontend/  package.json  README.md`

---

### Step 2.2 — Install backend dependencies

```bash
cd ~/yehisab-v2/backend
npm install
```

This downloads all backend libraries. Takes 1–3 minutes. Normal to see yellow text — only red errors matter.

---

### Step 2.3 — Install frontend dependencies

```bash
cd ~/yehisab-v2/frontend
npm install
```

This downloads React and all frontend libraries. Takes 2–5 minutes.

---

### Step 2.4 — Get your FREE Groq API key

Groq gives you free access to LLaMA 3 70B. No credit card needed.

1. Open your browser and go to: **https://console.groq.com**
2. Click **"Sign Up"** — you can use Google or email
3. Once logged in, click **"API Keys"** in the left sidebar
4. Click **"Create API Key"**
5. Name it `yehisab` and click **Create**
6. A key appears — it starts with `gsk_`. **Copy it now — you only see it once!**
7. If you miss it: delete it and create a new one — takes 10 seconds

---

### Step 2.5 — Add your API key to the project

The backend reads its secrets from a file called `.env`.

Open it:
```bash
gedit ~/yehisab-v2/backend/.env
```

If gedit is not installed, use nano:
```bash
nano ~/yehisab-v2/backend/.env
```

You will see this line:
```
GROQ_API_KEY=your_groq_api_key_here
```

Change it to your actual key:
```
GROQ_API_KEY=gsk_abc123YourActualKeyHere456789
```

Also make sure this line says `llama3-70b-8192` (best free model):
```
GROQ_MODEL=llama3-70b-8192
```

Save:
- **gedit:** press Ctrl+S, then close the window
- **nano:** press Ctrl+X, then Y, then Enter

---

## PART 3 — Run the App on Your Computer

You need **two terminal windows open at the same time**.

### Step 3.1 — Open Terminal 1 and start the backend

```bash
cd ~/yehisab-v2/backend
npm run dev
```

Wait until you see:
```
🇪🇹  Ye-Hisab Bét v2 → http://localhost:3001
     AI: groq / llama3-70b-8192
     Key set: ✅ YES
```

If you see `Key set: ⚠️ NO` — your API key is not saved correctly. Go back to Step 2.5.

**Leave this terminal open. Do NOT close it.**

---

### Step 3.2 — Open Terminal 2 and start the frontend

Press **Ctrl+Alt+T** to open a new terminal:

```bash
cd ~/yehisab-v2/frontend
npm run dev
```

Wait until you see:
```
  VITE v5.x.x  ready in 600ms
  ➜  Local:   http://localhost:5173/
```

**Leave this open too.**

---

### Step 3.3 — Open the app

Open your browser and go to:
```
http://localhost:5173
```

You will see the welcome screen. Enter your name, pick an avatar, click **Start Learning**.

**Test Qemer works:**
1. Go to Learn
2. Click **"Ask Qemer"** on any question
3. Qemer should reply within 3 seconds with a hint

**Test the games:**
1. Click **Game** in the top nav
2. Pick any Ethiopian game
3. Answer questions — watch the animations!

If Qemer does not respond, check your backend terminal for error messages.

---

## PART 4 — Deploy Live to the Internet (Free)

This makes your app accessible to anyone worldwide.
Backend → **Railway** (free). Frontend → **Vercel** (free).

---

### Step 4.1 — Create a GitHub account

1. Go to **https://github.com**
2. Click **Sign Up**, choose a username, verify your email
3. Choose the **free plan**

---

### Step 4.2 — Create a GitHub repository

1. Log into GitHub
2. Click the **+** icon at top right → **New repository**
3. Name: `yehisab-v2`
4. Set to **Public**
5. Do NOT tick "Add README" — we have our own
6. Click **Create repository**

Keep this page open — you need the URL.

---

### Step 4.3 — Push your code to GitHub

In a terminal:

```bash
cd ~/yehisab-v2
git init
git add .
git commit -m "feat: Ye-Hisab Bet v2 - full stack Ethiopian math platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/yehisab-v2.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

When asked for a password, use a **Personal Access Token** — not your GitHub password:
1. GitHub → profile photo → **Settings** → scroll to bottom → **Developer settings**
2. **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)**
3. Note: `yehisab deploy`, Expiration: 90 days, tick **repo**
4. **Generate token** → copy it immediately
5. Paste it when git asks for password

---

### Step 4.4 — Deploy backend to Railway

1. Go to **https://railway.app**
2. Click **Start a New Project** → **Sign in with GitHub** → Authorise
3. Click **Deploy from GitHub repo** → select `yehisab-v2`
4. Railway detects the project and creates a service

Configure the backend service:
1. Click the service Railway created
2. Click **Settings** tab
3. **Root Directory:** type `backend`
4. **Start Command:** type `node server.js`
5. Click **Save**

Add your environment variables (click **Variables** tab, then **Add Variable** for each):

| Variable Name | Value |
|---|---|
| `PORT` | `3001` |
| `NODE_ENV` | `production` |
| `GROQ_API_KEY` | your key starting with `gsk_` |
| `GROQ_MODEL` | `llama3-70b-8192` |
| `AI_PROVIDER` | `groq` |
| `SESSION_SECRET` | any random text like `MySecret789XYZ` |
| `FRONTEND_URL` | leave blank for now |

Click **Deploy**.

Once deployed, click **Domains** tab → copy your URL.
It looks like: `yehisab-v2-production.up.railway.app`

**Save this URL — you need it in the next step.**

---

### Step 4.5 — Deploy frontend to Vercel

1. Go to **https://vercel.com**
2. Click **Sign Up** → **Continue with GitHub** → Authorise
3. Click **Add New Project** → find and import `yehisab-v2`
4. Under **Root Directory** click Edit → type `frontend`
5. **Framework Preset:** select **Vite**
6. Expand **Environment Variables** → add:

| Name | Value |
|---|---|
| `VITE_API_URL` | `https://YOUR-RAILWAY-URL.up.railway.app` |

Replace with your actual Railway URL from Step 4.4.

7. Click **Deploy** → wait 2 minutes

Vercel gives you a URL like `yehisab-v2.vercel.app`.

---

### Step 4.6 — Connect backend to frontend

Go back to Railway:
1. Open your service → **Variables** tab
2. Find `FRONTEND_URL` → set it to your Vercel URL: `https://yehisab-v2.vercel.app`
3. Click **Save** → Railway redeploys automatically

---

### Step 4.7 — Test your live app

Open `https://yehisab-v2.vercel.app` in your browser.

Test everything:
- ✅ Welcome screen loads
- ✅ Learn page shows questions
- ✅ "Ask Qemer" returns a real AI response
- ✅ Game page — all 3 games work
- ✅ Dashboard shows XP and mastery rings
- ✅ Story chapters open

---

## PART 5 — Updating the App

Whenever you change code and want to update the live site:

```bash
cd ~/yehisab-v2
git add .
git commit -m "describe your change"
git push
```

Railway and Vercel watch GitHub and **auto-redeploy within 2 minutes**.

---

## PART 6 — Troubleshooting

| Problem | Fix |
|---|---|
| "command not found: node" | Run `source ~/.bashrc` or open a new terminal |
| "Cannot find module" | Run `npm install` inside that folder |
| Qemer says "Backend not reachable" | Check backend terminal is running; verify API key in `.env` |
| "CORS error" in browser | `FRONTEND_URL` in Railway doesn't match your Vercel URL exactly |
| Questions don't load | Backend not running — start it with `npm run dev` |
| Railway build fails | Check you set Root Directory to `backend` in Railway settings |
| Vercel build fails | Check you set Root Directory to `frontend` in Vercel settings |
| Key set: ⚠️ NO on startup | API key is wrong in `.env` — check for typos, no extra spaces |
| `gsk_` key not working | Go to console.groq.com, delete the old key, create a new one |

---

## PART 7 — Cost Breakdown

| Service | Purpose | Cost |
|---|---|---|
| Groq API | Powers Qemer (LLaMA 3 70B) | Free: 14,400 req/day |
| Railway | Hosts Node.js backend | Free: $5/month credit |
| Vercel | Hosts React frontend | Free forever (hobby) |
| GitHub | Stores code | Free forever |
| **Total** | | **$0 / month** |

---

*Ye-Hisab Bét v2 · የሂሳብ ቤት · House of Numbers*
*Built for Ethiopian students. Powered by free AI. $0 cost.*
