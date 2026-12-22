# Third-party notices

This project depends on open source software. Runtime dependency licenses are checked against the npm v3 lockfile and installed manifests by `npm run license:check`. Multi-license expressions and the existing sax entry are matched by exact package, version and declared expression in [the checker](scripts/check-licenses.mjs). Recheck their upstream notices before updating versions.

| Component | Purpose | License |
|---|---|---|
| Vue, Vue Router, Pinia | Application framework and routing | MIT |
| Reka UI | Accessible, unstyled Vue primitives | MIT |
| VeeValidate | Form state management | MIT |
| Zod | Runtime schemas and shared types | MIT |
| VueUse | Session storage and debounce composables | MIT |
| Anime.js | Declarative animation timeline playback | MIT |
| @lucide/vue | Interface icons | ISC |
| Fontsource / Noto Serif SC | Self-hosted Chinese serif fallback | MIT / OFL-1.1 |
| KaTeX | Local LaTeX rendering, mathematical fonts and MathML for Word equations | MIT |
| @xmldom/xmldom | Parse generated MathML for native Word equation conversion | MIT |
| Express, cors, dotenv | HTTP service and configuration | MIT |
| lowdb | Local JSON persistence | MIT |
| openai-node | OpenAI-compatible provider client | Apache-2.0 |
| docx | Editable Word document generation | MIT |
| JSZip | ZIP archive generation | MIT OR GPL-3.0-or-later; this project uses the MIT option |
| pako 1.0.11 | DEFLATE support for JSZip | MIT AND Zlib |
| sax 1.6.1 | XML parsing used through xml-js | BlueOak-1.0.0 |
| type-fest 4.41.0 | Types | MIT OR CC0-1.0 |

Full license texts remain available in each installed package and its linked upstream repository.

SimSun and Times New Roman are referenced as locally installed system fonts. Their font files are not redistributed by this repository.
