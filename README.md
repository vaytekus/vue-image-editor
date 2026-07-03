# Image Editor

A lightweight, browser-based image editor built with Vue 3, TypeScript, and Vuetify. All processing happens client-side on a canvas — no server, no upload.

## Features

- **Crop** — powered by [Cropper.js](https://github.com/fengyuanchen/cropperjs)
- **Adjust** — brightness, contrast, saturation
- **Filters** — grayscale, sepia
- **Original / Edited toggle** — instantly compare before/after
- **Export** — download the edited image, or export the edit history as a JSON manifest and re-apply it later to the same source image

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the codebase |
| `npm run lint:fix` | Lint and auto-fix |

## Tech stack

- [Vue 3](https://vuejs.org/) (`<script setup>`)
- [Vuetify 3](https://vuetifyjs.com/)
- [Pinia](https://pinia.vuejs.org/) for state management
- [Vite](https://vitejs.dev/)
- [Cropper.js](https://github.com/fengyuanchen/cropperjs)
