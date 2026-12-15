# MXI-MemICL project page

Public project website for **MXI-MemICL: Towards In-Context Robot Manipulation through Self-Retrieved Interaction Memory**.

- Website: https://jialong-peng.github.io/mxi-memicl/
- Paper: https://arxiv.org/abs/2611.32564

This repository contains the website, not the research implementation. Research code is forthcoming, as stated in the paper.

## Local preview

Run `python3 -m http.server 8080` in this folder and visit http://localhost:8080.

The site is static HTML, CSS, and JavaScript with no build step. Page views are tracked in the footer via [Vercount](https://vercount.one/) and hidden automatically if the counter service is unavailable. GitHub Pages serves the root of the `main` branch.

## Editing

- `index.html`: paper metadata, narrative, result values, citation, and footer view counter.
- `styles.css`: responsive layouts and light/dark themes.
- `script.js`: section navigation, theme preference, citation copy, and view count formatting.
- `assets/`: web-resolution exports of the paper's figures. Keep scientific content unchanged when replacing exports.
- `citation.bib`: downloadable citation; keep synchronized with the citation in `index.html`.

The reported simulation means cover the five RoboCasa365 and ten RoboTwin 2.0 tasks in the main tables. Additional tasks appear in the supplementary material. Real-robot and ablation values follow arXiv v1 (24 November 2026). All gains are expressed in percentage points.

## Attribution

Research text and figures are from the authors' paper (arXiv:2611.32564). Web figures are faithful raster exports; original figure PDFs are maintained in the manuscript repository. The original website implementation is visually inspired by https://mxiteam.github.io/roboicl/; no source code or media from that site is included.
