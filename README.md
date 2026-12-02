# Juan Francisco Pirez — Engineering portfolio

Personal portfolio for electronics engineering, embedded systems, IoT, control, and teaching.

Static HTML, CSS, and JavaScript, compatible with GitHub Pages. No package installation or build step is required.

- `index.html`: page content, nine projects, and accessible native project dialogs.
- `assets/css/portfolio.css`: responsive light design with burgundy (#6C151E) and green (#0F3D3A) accents, typography, and reduced-motion support.
- `assets/js/portfolio.js`: project filters, mobile navigation, and dialog interactions.
- `assets/js/i18n.js`: English/Spanish switch. English stays in the HTML; elements marked with `data-i18n="key"` (content) or `data-i18n-attr="alt:key"` (attributes) take their Spanish text from the `ES` object in this file. When you add or change text, update both.
- Cache: GitHub Pages lets browsers keep CSS, JS and images for 10 minutes. The HTML loads them with `?v=YYYYMMDD`; change that number in both HTML pages whenever you edit those files, so visitors get the new copy straight away.
- `assets/images/`: original portfolio diagrams and portrait, plus a custom PCB trace and SMD illustration and favicon.
- `socpa/`: thesis project page (SOCPA, predictive control for water wells). Diagrams are inline SVG so their labels can be translated; `assets/images/socpa/card.svg` is the same hero drawing without text. Figures (SCADA, 48 h plots) were exported from the thesis PDF.
- `docs/design-review.txt`: redesign audit, alternatives, references, and validation notes.

Serve the repository with any static HTTP server to preview it. Edit the project cards and matching dialogs together when updating project content. The existing template license is retained in `LICENSE`.
