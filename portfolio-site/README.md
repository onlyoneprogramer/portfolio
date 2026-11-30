# Portfolio Website

Static, responsive bilingual portfolio website built with HTML, CSS, and vanilla JavaScript.

## Preview locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Deploy to Vercel

1. Import this repository into Vercel.
2. Set the **Root Directory** to `portfolio-site`.
3. Leave the Framework Preset as **Other**.
4. Leave Build Command empty.
5. Set Output Directory to `.`.
6. Deploy.

If you already have a Vercel project connected to this repository, update its Root Directory to `portfolio-site` so the portfolio is served instead of the existing ActiNova site.

## Structure

- `index.html` — page content and metadata
- `assets/css/style.css` — responsive dark theme and visual system
- `assets/js/main.js` — language toggle and mobile navigation

## Content policy

Project descriptions intentionally distinguish research/design, proof-of-concept work, and application development. Replace or expand any project detail only after confirming the exact implementation scope and evidence. Company-owned MES/SRM details and confidential security engagements are not disclosed here.

## Customization

- Update the hero identity and contact destinations in `index.html`.
- Korean and English strings use `data-ko` and `data-en` attributes.
- Colors and typography are defined as CSS variables in `assets/css/style.css`.
