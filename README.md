# Ahsan Ali, Portfolio

Personal portfolio of Ahsan Ali, AI/ML and software engineer, Master's student in Computer Science at Sapienza University of Rome.

Live site: https://ahsanportfolio-ali.vercel.app

The hero is a WebGL particle cloud that morphs between a brain and a code symbol and reacts to the cursor. The thesis section has a drawn rock-art panel with the detection, classification and segmentation pipeline played over it; the figures are hand-built SVG silhouettes, not images from the thesis dataset.

## Stack

React 19 with Create React App and CRACO, plain CSS, raw WebGL for the hero, Archivo (self-hosted variable font). No UI framework and no animation library.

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

- `frontend/src/data/portfolio.js`: all text content (profile, what I do, thesis, projects, experience, education)
- `frontend/src/components/hero/shapes.js`: point clouds for the hero (brain, code glyph, starting nebula)
- `frontend/src/components/hero/NeuralForm.jsx`: WebGL renderer and morph timeline
- `frontend/src/components/viz.jsx`: the animated network and service diagrams in What I do
- `frontend/src/components/ProjectArt.jsx`: line illustrations on the project cards
- `frontend/src/components/thesis/rockArt.js`: figure silhouettes and their placement for wide and narrow screens
- `frontend/src/components/thesis/RockPanel.jsx`: the painted panel and the detection overlay
- `frontend/src/assets/stone.webp`: rock texture
- `frontend/public/assets/`: resume PDFs
- `frontend/public/og-image.jpg`: link preview image
