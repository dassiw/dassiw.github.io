<div align="center">

[![GitHub Pages](https://img.shields.io/badge/Live-dassiw.github.io-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://dassiw.github.io)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](styles.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](script.js)

# dassiw.github.io

**Personal CS & Engineering Portfolio — Daniil (Daniel) Yugai**

[Live Site](https://dassiw.github.io) · [Routes](#-routes) · [How It Works](#-how-it-works) · [Quick Start](#-quick-start) · [Structure](#-project-structure)

</div>

> Year 1 BEng Intelligent Manufacturing Engineering student at **City University of Hong Kong (CityU HK)** — focused on Autonomous UAVs, Edge Computer Vision, and Full-Stack Software.

A minimal, `whitesmoke` editorial portfolio with a fixed dashed-border sidebar, two-column visual work grid, blur-reveal hover captions, and hash-based routing (`#/`). No build pipeline, no frameworks, and zero runtime dependencies.

---

## How It Works

```text
Browser ──► GitHub Pages (dassiw.github.io)
               │
               ├──► index.html   (fixed left sidebar + hash-router mount)
               ├──► styles.css   (whitesmoke canvas, dashed rules, blur hover)
               ├──► script.js    (client-side #/ router & project views)
               ├──► assets/      (project photos, screenshots & SVGs)
               └──► CV_YUGAI_Daniil.pdf  (direct CV download)
```

---

## Routes

| Route | What's Inside |
| --- | --- |
| `#/` | **Work** — 2-column visual project grid with blur-reveal hover captions |
| `#/<project-id>` | **Project Details** — full prose, gallery images, highlights, stack & links (`horixon`, `hanflow`, `purikura`, `perform`, `yt-subtitles`, `sye2066`) |
| `#/info` | **Info** — bio, CV & GitHub links, click-to-copy emails, skills, languages, interests & colophon |
| `#/experience` | **Experience** — leadership, research, tutoring & engineering timeline |
| `#/credentials` | **Credentials** — CityU HK & NIS education, certifications, hackathons & olympiads |

---

## Quick Start

Serve locally (recommended):

```bash
# Using Python
python -m http.server 8000
# open http://localhost:8000

# Or using Node
npx serve .
```

---

## Project Structure

```text
dassiw.github.io/
├── index.html             # Sidebar shell & main mount point
├── styles.css             # Editorial whitesmoke theme & responsive rules
├── script.js              # Hash router, project data & view renderers
├── assets/projects/       # Project photos, screenshots & SVGs
├── CV_YUGAI_Daniil.pdf    # Downloadable resume
└── README.md
```

---

## Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — zero build step, instant loads
- **Typography** — IBM Plex Sans, Courier Prime, and Pixelify Sans via Google Fonts
- **Hosting** — GitHub Pages (`main` branch)
