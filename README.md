# Ahsan Ali, Portfolio

Personal portfolio of Ahsan Ali, AI/ML and software engineer, Master's student in Computer Science at Sapienza University of Rome.

Live site: https://ahsanportfolio-ali.vercel.app

The hero is a loss landscape drawn as a topographic map. SGD, Momentum and Adam race downhill on load, and visitors can click the map to start their own runs. The thesis section has a drawn rock-art panel with the detection, classification and segmentation pipeline played over it; the figures are hand-built SVG silhouettes, not images from the thesis dataset.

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
- `frontend/src/components/hero/landscape.js`: the loss surface and the three optimizers
- `frontend/src/components/hero/LossLandscape.jsx`: contour map, runs and click handling
- `frontend/src/components/thesis/rockArt.js`: figure silhouettes and their placement for wide and narrow screens
- `frontend/src/components/thesis/RockPanel.jsx`: the painted panel and the detection overlay
- `frontend/src/assets/stone.webp`: rock texture
- `frontend/public/assets/`: resume PDFs
- `frontend/public/og-image.jpg`: link preview image
