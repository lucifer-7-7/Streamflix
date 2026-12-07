# STREAMFLIX

A premium streaming-platform portfolio project inspired by modern OTT experiences, redesigned as a polished, responsive movie and TV browsing interface.

![Status](https://img.shields.io/badge/Status-Live-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)


## Overview

STREAMFLIX is a portfolio-focused streaming UI built with plain HTML, CSS, and vanilla JavaScript. It uses local poster assets, responsive layouts, and interactive UI patterns to create a premium dark entertainment experience without depending on a backend or external API key.

This project is intentionally designed as a frontend showcase and is not affiliated with Netflix.

## Highlights

- cinematic hero carousel with slide navigation
- responsive header and mobile-friendly navigation
- movie and TV carousels with horizontal scrolling
- interactive search overlay and filters
- detail modal with genres, cast, and recommendations
- trailer modal with fallback state
- My List functionality using localStorage
- polished loading, empty, and error states
- accessible focus states and keyboard support
- GitHub Pages deployment-ready static setup

## Tech Stack

- HTML5
- CSS3 with reusable design tokens and responsive rules
- Vanilla JavaScript
- Local static assets
- GitHub Pages via GitHub Actions

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── images/
│   └── *.PNG
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
├── .nojekyll
└── LICENSE
```

## Run Locally

```bash
cd Netflixclone
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## GitHub Pages Deployment

This project is configured for GitHub Pages using a GitHub Actions deployment workflow.

1. Push the project to GitHub.
2. Open the repository in GitHub.
3. Go to Settings → Pages.
4. Under Build and deployment, select GitHub Actions.
5. The workflow in `.github/workflows/deploy-pages.yml` will publish the site automatically.

The site is designed to work as a static front-end project without server-side routing.

## Portfolio Notes

This project demonstrates:

- frontend design and UI/UX thinking
- responsive interface implementation
- reusable component patterns in plain JavaScript
- accessible interactions and polished motion
- clean static deployment workflow for GitHub Pages

## Disclaimer

This is a portfolio project created for demonstration purposes and is not affiliated with Netflix, TMDB, or any commercial streaming service.
