# Ahsan Ali, Portfolio

Personal portfolio of Ahsan Ali, AI/ML and software engineer, Master's student in Computer Science at Sapienza University of Rome.

Live site: https://ahsanportfolio-ali.vercel.app

The hero is a drawn rock-art panel with my thesis pipeline played over it: a class-agnostic detector sweep, a classification pass, then segmentation masks. The figures are hand-built SVG silhouettes, not images from the thesis dataset.

## Stack

React 19 with Create React App and CRACO, plain CSS, Archivo (self-hosted variable font). No UI framework and no runtime animation library.

## Run locally

```bash
cd frontend
yarn install
yarn start
```

Production build:

```bash
yarn build
```

## Where things live

- `frontend/src/data/portfolio.js`: all text content (profile, thesis, projects, experience, education, awards, skills)
- `frontend/src/components/hero/rockArt.js`: figure silhouettes and their placement for landscape and portrait screens
- `frontend/src/components/hero/RockPanel.jsx`: the painted panel and the detection overlay
- `frontend/src/assets/stone.webp`: rock texture
- `frontend/public/assets/`: resume PDFs
- `frontend/public/og-image.jpg`: link preview image
