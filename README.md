# Bryan Navarro – Portfolio

A React + Vite portfolio site with dark/light mode and page-load animations.

## Project Structure

```
bryan-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── img/
│       └── incident-tracker.png   ← put your project screenshots here
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── global.css
    ├── hooks/
    │   └── useScrollReveal.js
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── Marquee.jsx
        ├── Projects.jsx
        ├── About.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## Customization

### Adding your photo
In `src/components/About.jsx`, replace the `<span>bn</span>` placeholder with:
```jsx
<img src="/img/bryan.jpg" alt="Bryan Navarro"
     style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
```
Then place your photo at `public/img/bryan.jpg`.

### Adding projects
In `src/components/Projects.jsx`, add to the `PROJECTS` array:
```js
{
  id: 3,
  name: 'your project name',
  tag: 'javascript · react',
  desc: 'A short description of the project.',
  img: '/img/your-screenshot.png',
  href: 'https://github.com/bryandotnav/your-repo',
  featured: false,
}
```

### Updating the section count
The `0{PROJECTS.length} works` label in Projects.jsx updates automatically.

## Features
- ⚛️ React 18 + Vite
- 🌙 Dark / Light mode toggle (lightbulb icon in nav)
- ✨ Page-load curtain animation + staggered hero text reveal
- 👁️ Scroll reveal animations via IntersectionObserver
- 📜 Infinite skills marquee strip
- 📬 Contact form via Formspree
- 📱 Fully responsive
