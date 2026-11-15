# Carousel Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/carousel-animation-swiper/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the 11.33-second screen recording.

## What appears in the video
- Dark header with gold title: **Carousel Animation**
- White carousel area
- Six dark navy rounded cards labelled `SLIDE 1` through `SLIDE 6`
- Three cards visible at a time on desktop
- Six orange pagination dots; active dot is brighter
- Automatic horizontal sliding with wrap-around looping

## Run
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or use VS Code Live Server.
3. Internet connection is required because the video visibly references Swiper's CDN stylesheet and this project loads Swiper 11 from jsDelivr.
4. The carousel auto-plays; hover over the carousel to pause. Click a pagination dot to jump to a slide.

## Visible source evidence
The video shows a Swiper CDN stylesheet URL beginning with:
`https://cdn.jsdelivr.net/npm/swiper@.../swiper-bundle.min.css`

It also shows the HTML carousel root:
`<div class="swiper caseSwiper">`

The source editor reveals six slides and pagination dots in the rendered page. The project uses Swiper 11, six slide elements, three slides per view on desktop, autoplay, loop, and clickable pagination to recreate the observed behavior. Some original JavaScript options are not legible in the recording, so the exact original config cannot be guaranteed.

## Files
- `index.html` — title, six slides, Swiper CDN imports
- `style.css` — black/gold title bar, white canvas, navy cards, orange pagination
- `script.js` — Swiper autoplay, loop, breakpoints, pagination

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
