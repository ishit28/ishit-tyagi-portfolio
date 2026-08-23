# Ishit Tyagi — Portfolio

A premium, animated portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

Design concept: an engineering **blueprint / schematic sheet** — grid lines, crop-mark
corners, section labels like `FIG. 01`, a skills table styled as a SQL query result, and a
live "system log" footer — all tying back to your DBMS + IT-systems background.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd ishit-tyagi-portfolio
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`). Changes save live.

---

## 2. Edit your content

Everything text-based (name, bio, skills, projects, experience, certifications, contact
links) lives in **one file**:

```
src/data.js
```

Open it and edit the values — no need to touch any component file. Two things worth doing
before you launch:

- Add your real **GitHub profile URL** (`profile.github`) — used in the footer and the
  Contact section.
- Add **live links / GitHub repo links** for each project in the `projects` array
  (`link` and `repo` fields). Leave them as empty strings `''` to hide the buttons.

---

## 3. The "one-click contact" button

Gmail (and email in general) doesn't let a website send mail on your behalf without a
backend — that's a security restriction, not a limitation of this build. This site uses
the standard, zero-setup solution: a **`mailto:` link**. One click opens the visitor's own
email app with your address, subject, and a greeting already filled in — they just hit
send.

**Want it to feel even more "one click"** (visitor never leaves the page, message goes
straight to your inbox)? Upgrade to [EmailJS](https://www.emailjs.com) (free tier, no
backend needed):

1. Create a free EmailJS account and connect your Gmail.
2. Install it: `npm install @emailjs/browser`
3. In `src/components/Contact.jsx`, replace the `mailto:` anchor with a small form that
   calls `emailjs.send(...)` on submit using your Service ID, Template ID, and Public Key
   from the EmailJS dashboard.

The current mailto version works everywhere with zero configuration, so it's a safe
default to launch with.

---

## 4. The visitor counter & location panel

The footer "VISITOR_LOG" panel calls two free, keyless public APIs **from each visitor's
own browser**:

- [`countapi.xyz`](https://countapi.xyz) — increments a simple hit counter
- [`ipapi.co`](https://ipapi.co) — resolves an approximate **city/country** from IP
  (never an exact address)

Both are best-effort: ad blockers or the free-tier rate limit can occasionally block one
or both. When that happens the panel shows neutral fallback text instead of an error, so
the site never looks broken.

If you outgrow the free tier, swap the two `fetch` calls in
`src/hooks/useVisitorTelemetry.js` for any counter/geolocation API you prefer — the rest
of the component doesn't need to change.

---

## 5. Get emailed a visitor report (Google Analytics 4)

A static site has no server, so it can't send you an email every time
someone visits — that needs a backend. The free, zero-maintenance way to
get what you actually want (who visits, roughly where from, how long they
stayed) is **Google Analytics 4**, which can also **email you scheduled
reports** automatically.

**Set it up (takes ~5 minutes):**

1. Go to [analytics.google.com](https://analytics.google.com) → create a
   free account → create a **Property** for your portfolio → choose **Web**
   as the platform and enter your site's URL.
2. Analytics gives you a **Measurement ID** that looks like `G-XXXXXXXXXX`.
3. Open `index.html` in this project and replace **both** occurrences of
   `G-XXXXXXXXXX` with your real ID.
4. Rebuild and redeploy (`npm run deploy`). That's it — GA4 is now live on
   your site.

**What you'll see in GA4:**
- Visitor count, new vs. returning, device, and approximate city/country —
  **Reports → Realtime** and **Reports → Acquisition**
- **Average engagement time** per visitor — **Reports → Engagement →
  Overview** (this is GA4's built-in "time spent on site")
- A precise per-visit duration via a custom `time_on_page` event, already
  wired up in this project (`src/hooks/useTimeOnPageTracking.js`) — find it
  under **Reports → Engagement → Events → time_on_page**

**To get it emailed to you automatically:**
1. Open any report you like (e.g. Engagement → Overview).
2. Click **Share this report** (top right) → **Schedule email delivery**.
3. Set the frequency (daily / weekly / monthly) and your Gmail address.

GA4 will now email you a report on that schedule — no server, no cost, no
API keys to manage.

**If you outgrow this later:** a fully custom setup (a live table of every
visit — city, entry time, exact seconds spent — emailed to you daily) is
possible, but needs a small backend (a database + a scheduled function +
an email-sending service). It's a bigger, separate project with its own
free accounts to create; ask if you'd like that built out instead.

---

## 6. Deploy to GitHub Pages

**Step 1 — create the repo.** On GitHub, create a new repository, e.g. named
`ishit-tyagi-portfolio`.

**Step 2 — set the base path.** Open `vite.config.js` and make sure `base` matches your
repo name exactly:

```js
base: '/ishit-tyagi-portfolio/',
```

Also update `homepage` in `package.json` to your actual GitHub username.

**Step 3 — push your code.**

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ishit-tyagi-portfolio.git
git push -u origin main
```

**Step 4 — deploy.**

```bash
npm install
npm run deploy
```

This builds the site and pushes it to a `gh-pages` branch automatically (via the
`gh-pages` package already in `package.json`).

**Step 5 — turn on Pages.** In your GitHub repo: **Settings → Pages → Source → Deploy
from a branch → `gh-pages` / `root`**. Save. Your site goes live at:

```
https://YOUR-USERNAME.github.io/ishit-tyagi-portfolio/
```

Every time you change content and want to update the live site, just run
`npm run deploy` again.

---

## 7. Project structure

```
src/
  data.js               ← all editable content lives here
  App.jsx               ← page layout / section order
  components/
    Nav.jsx              Hero.jsx            About.jsx
    SkillsMatrix.jsx      Experience.jsx      Projects.jsx
    Certifications.jsx    Contact.jsx         VisitorLog.jsx
    Footer.jsx            GridBackdrop.jsx    Reveal.jsx
    SectionLabel.jsx
  hooks/
    useVisitorTelemetry.js
    useTimeOnPageTracking.js
```

---

## 8. Tech stack

- **React 18** + **Vite** — fast dev server & build
- **Tailwind CSS** — utility-first styling, custom blueprint color/type tokens in
  `tailwind.config.js`
- **Framer Motion** — scroll reveals, hero draw-in animation, hover/tap micro-interactions
- **Lucide React** — icon set
- **Google Analytics 4** (optional, opt-in) — visitor count, location, and
  time-on-site, with scheduled email reports
- Zero backend required — fully static, deploys anywhere (GitHub Pages,
  Vercel, Netlify).

Accessibility & performance notes: keyboard focus is visible on all interactive elements,
animations respect `prefers-reduced-motion`, and the layout is responsive from mobile up.
