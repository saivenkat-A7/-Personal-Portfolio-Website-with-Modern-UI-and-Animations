# Sai Venkat — Personal Portfolio

> **Live Site:** [https://my-protfolio-venkat-a7.netlify.app/](https://my-protfolio-venkat-a7.netlify.app/)

A fully responsive, animated personal portfolio website built with **React + Vite**, **Framer Motion**, and **react-scroll-parallax**. Showcases projects, skills, and contact information for **Sai Venkat Kankipati** — Full Stack Developer & ML Engineer.

---

## 👤 Author

**Sai Venkat Kankipati**
- GitHub: [github.com/saivenkat-A7](https://github.com/saivenkat-A7)
- LinkedIn: [Sai Venkat Kankipati](https://in.linkedin.com/in/sai-venkat-kankipati-527a462a6)
- LeetCode: [saivenkat_A7](https://leetcode.com/u/saivenkat_A7/)

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Animations | Framer Motion 11 |
| Parallax | react-scroll-parallax |
| Styling | CSS Modules + CSS Variables |
| Fonts | Syne (headings) + DM Sans (body) via Google Fonts |
| Deployment | Netlify (CI/CD via GitHub) |

---

## ✨ Features

- ✅ Fully responsive — mobile (375px), tablet (768px), desktop (1280px)
- ✅ Parallax scrolling effect on hero background orbs
- ✅ 3+ on-scroll animations using Framer Motion `useInView`
- ✅ Functional hamburger mobile navigation with AnimatePresence
- ✅ `prefers-reduced-motion` accessibility support in global CSS
- ✅ Semantic HTML with ARIA labels and non-empty alt attributes
- ✅ Projects rendered from a JavaScript data array (not hardcoded HTML)
- ✅ Contact section with clickable email, GitHub, and LinkedIn links
- ✅ Typed text animation in hero (custom React hook, no library)
- ✅ SEO: proper `<title>`, `<meta name="description">`, `<meta name="viewport">`

---

## 🚀 Local Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/saivenkat-A7/protfolio.git
cd protfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# → Opens at http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / Navbar.module.css
│   ├── Hero.jsx   / Hero.module.css
│   ├── About.jsx  / About.module.css
│   ├── Skills.jsx / Skills.module.css
│   ├── Projects.jsx / Projects.module.css
│   ├── Contact.jsx  / Contact.module.css
│   ├── Footer.jsx   / Footer.module.css
│   └── useScrollReveal.js
├── data/
│   └── index.js        ← all project & skill data
├── App.jsx
├── App.css
├── main.jsx
└── index.css           ← global styles + prefers-reduced-motion
```

---

## 📦 Deployment (Netlify)

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Select your repository
4. Build settings (auto-detected by Vite):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy** — every push to `main` triggers a new deploy automatically
