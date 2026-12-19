# CYBRIX — Personal Student Portfolio Website

**Building Ideas Into Digital Experiences.**

Personal student portfolio website for **Gaurav Shinde** (First-Year Engineering Student, Computer Science & Data Science), crafted for the **BEAUTY & THE BUG UI Design Competition** under **BEAUTY_04 – Best UI: Personal Student Portfolio Page**.

---

## Highlights & Design Directions

CYBRIX uses the **Refined Sky Blue & Deep Navy** identity across both themes via a smooth, persistent toggle:

- **Dark Sky Blue (Default):** Deep navy background (`#0B1220`), secondary navy (`#111C2E`), elevated card surfaces (`#16243A`), sky blue accents (`#38BDF8` / `#7DD3FC`), and crisp `#F8FAFC` / `#B8C5D6` typography.
- **Light Sky Minimal:** Clean ice surface (`#F4F8FC`), crisp white cards (`#FFFFFF`), accessible sky-blue accents (`#0284C7`), and slate typography (`#0F172A`).

---

## Sections

1. **Home / Hero** — Personal portrait frame, `CYBRIX` branding, headline, animated typing roles, primary CTAs, copy-email shortcut, and social links.
2. **About Me** — Animated statistics counters, personal narrative, quick profile card, and 3 engineering focus pillars.
3. **Skills & Technologies** — Programming (`Python`, `C`, `C++`), Web Development (`HTML`, `CSS`, `JavaScript`, `Node.js`), and Other Skills (`GitHub`, `UI/UX Design`, `Data Science`, `AI / Prompt Engineering`) with category filters and a **live interactive inspector panel**.
4. **Projects Showcase** — 4 featured projects with category/status filtering and an accessible **Project Detail Modal** (keyboard arrows, `Escape`, focus trap):
   - Tours & Travelling Website
   - Cafe Ordering Website
   - Smart Study Assistant
   - AI Reference Video Editing Software
5. **Education & Learning Journey** — Scroll-tracked animated vertical timeline with expandable milestone cards.
6. **Contact** — Email with Copy button, GitHub, Instagram, LinkedIn slot, and a **validated contact form** with accessible inline errors and direct `mailto:` handoff.
7. **Footer** — CYBRIX branding, quick navigation, social links, dynamic copyright, and Back-to-Top button.

---

## World-Class Features

1. **Dual Themes:** Dark Premium (default) & Light Minimal, persisted via `localStorage`
2. **Real-Time 3D Hero Stage:** Zero-dependency Canvas 3D engine (`Core` / `Cube` / `Helix`) with drag-to-spin inertia + multi-plane portrait depth & specular glare
3. **Command Palette (`Ctrl+K` / `Cmd+K`):** Searchable keyboard launcher for navigation, projects, themes, 3D modes, resume, print view, sharing & Easter egg
4. **Portfolio FAQ Assistant:** Clearly labeled local rule-based FAQ guide backed strictly by `js/data.js` (no fake AI claims or exposed keys)
5. **Honest Skills Ecosystem:** Qualitative learning stages (`Exploring` → `Foundations` → `Practicing` → `Actively Using`) + 3-layer Technology Ecosystem map (zero fabricated percentages)
6. **Intelligent Project Showcase:** Real-time search, category/status filtering, sorting (`Featured`, `A → Z`, `By Status`), Case Study modal tabs (`Overview`, `Challenge & Solution`, `Features`), gallery focus switcher, and deep-linked share URLs (`#project=<id>`)
7. **Education, Competition & Verified Roadmap:** Scroll-tracked timeline, expandable milestones, `BEAUTY_04` competition entry & honest certifications roadmap
8. **Tasteful Extras:** Fast preloader, magnetic CTAs, Konami / 5-click logo Easter egg, Web Share API, custom `404.html`, PWA manifest + service worker, JSON-LD SEO, honeypot spam guard & `@media print` resume styles
9. **Fully Verified Contact Flow:** Accessible validation + honeypot + direct `mailto:` handoff, Copy Email button, Resume PDF download & responsive mobile navigation

---

## Project Structure

```text
cybrix-portfolio/
├── index.html
├── favicon.svg
├── vercel.json
├── README.md
├── css/
│   ├── tokens.css        # Three-layer design tokens (Dark & Light themes)
│   ├── styles.css        # Responsive layout, components, modals
│   ├── animations.css    # Keyframes, scroll reveals, cursor, reduced-motion
│   └── effects3d.css     # Multi-plane 3D portrait stage, specular glare, 3D modal & tilt
├── js/
│   ├── data.js           # Single source of truth for easy future updates
│   ├── canvas.js         # Hero constellation particle network
│   ├── scene3d.js        # Zero-dependency 3D projection engine (Core / Cube / Helix)
│   └── main.js           # All interactive features & validation logic
└── assets/
    ├── images/           # Portrait & project showcase artwork
    └── Gaurav-Shinde-Resume.pdf
```

---

## Easy Customization

Most content updates only require editing **`js/data.js`**:
- Add your **LinkedIn URL** in `profile.linkedin`.
- Add live demo URLs (`demoUrl`) or specific repository links (`githubUrl`) to each project.
- Swap `assets/images/profile.jpg` with your own real headshot anytime (square 1:1 crop recommended).
- Replace `assets/Gaurav-Shinde-Resume.pdf` whenever you update your CV.

---

## Local Preview & Deployment

### Local Preview
Open `index.html` directly in a browser, or run a simple local static server:
```bash
npx serve .
```

### Deploy to Vercel
1. Push this folder to a new GitHub repository under `gauravshinde8275-pixel`.
2. Import the repository into [Vercel](https://vercel.com/).
3. Framework preset: **Other** (static HTML/CSS/JS), Root directory: `./`.
4. Click **Deploy** — `vercel.json` is already configured.

---

© 2026 **CYBRIX** · Gaurav Shinde · Built for **BEAUTY & THE BUG (BEAUTY_04)**
