# Tom Perry — portfolio

A static personal site for Tom Perry, imaging informatics and medical imaging AI. Plain HTML, CSS, and JavaScript. No build step and no dependencies. It is meant to be published at the root of a GitHub user site, [tomperry507.github.io](https://tomperry507.github.io/).

Paths are relative, and `.nojekyll` is included so GitHub Pages will not run Jekyll.

## Preview locally

From this directory:

```bash
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/). Use a local server. Opening `index.html` as a file will not load `data/site.json` or `data/projects.json`.

## Edit the content

| What you want to change | Where |
| --- | --- |
| Name, tagline, about, skills, footer, page title, social preview text | `index.html` |
| Canonical URL, Open Graph URL, and preview image URL | `<head>` in `index.html`, plus `robots.txt` and `sitemap.xml` |
| Email, LinkedIn, GitHub, resume path | `data/site.json` |
| Project cards, metrics, figures, links | `data/projects.json` |
| Colors and type | `css/styles.css` |
| Theme, menu, resume check, card rendering | `js/main.js` |

The first visit follows the operating system’s light or dark setting. The header control switches themes and remembers the choice in this browser.

### Contact — `data/site.json`

One file holds the public contact details.

- `email` — leave `""` and the page says “Available on request.” Set a real address you control, such as `"you@example.com"`, and that row becomes a `mailto:` link. There is no form and no backend.
- `linkedin` — leave `""` to hide the row. Set a full URL, such as `"https://www.linkedin.com/in/your-handle"`, to show it.
- `github` — profile URL. The header does not use this; the contact list does.
- `resume` — path to the PDF, relative to the site root. The default is `assets/resume.pdf`.

Do not put a placeholder address you do not own into `email`. An empty string is the placeholder.

### Projects — `data/projects.json`

The Work section reads the `projects` array. Order in the file is order on the page. `status` is `"published"` or `"coming-soon"`. Set `"featured": true` on at most one published project; that card is the large one. Coming-soon cards show the label **Coming soon** and are not featured even if the flag is set.

Add a card by appending an object:

```json
{
  "id": "short-id",
  "title": "Project title",
  "status": "published",
  "summary": "One short paragraph.",
  "links": [
    { "label": "View on GitHub", "href": "https://github.com/TomPerry507/your-repo" }
  ]
}
```

Optional fields used by the chest X-ray card: `disclaimer`, `features` (array of strings), `metrics` (`label` / `value`), `testNote`, `figures` (`src`, `width`, `height`, `alt`, `caption`, `wide`), `attribution`, and `credits` (`label` / `href`).

`href` values must be `http`, `https`, or an in-page hash such as `#work`. Figure `src` must be a relative path like `assets/figures/name.png`, with no `..` segment. Put a real `alt` on every figure.

The two cards titled “External validation & modality gate” and “MONAI segmentation” are placeholders. Edit or replace them in this file.

A short note under Work is the no-JavaScript fallback in `index.html` (`<noscript>`). Update that sentence if the featured project’s GitHub link changes.

The chest X-ray project is a portfolio sample. **Not for clinical use.**

## Add the resume PDF

`assets/resume.pdf` is a **placeholder**, not a resume. Opening it shows that, and the file contains the marker `RESUME_PLACEHOLDER_NOT_A_RESUME`. While that marker is present, the Resume section says **Resume available on request.** `assets/RESUME_PLACEHOLDER.txt` says the same thing in plain text.

1. Export your PDF.
2. Replace `assets/resume.pdf` with it (same filename, unless you change `resume` in `data/site.json`).
3. Reload the site.

Your PDF will not contain that marker, so the section shows **Download resume**. If the file is missing, or the server returns a web page instead of a PDF, the section keeps **Resume available on request.** The button is not shown until a real file is in place, so it does not link to a 404.

Leave `RESUME_PLACEHOLDER.txt` in place.

## Deploy to GitHub Pages

This site is built for a **user site** at the repository root, not a project site in a subfolder.

1. On GitHub, create a repository named `TomPerry507.github.io`. The name has to match the account: `https://github.com/TomPerry507/TomPerry507.github.io`.
2. Push this project to the default branch (`main`) with the files at the **root** of that repository. `index.html` and `.nojekyll` sit next to each other, not inside a `docs/` folder.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Branch: `main`. Folder: **`/ (root)`**. Save.
5. Wait for the Pages build to finish. The site is then at [https://tomperry507.github.io/](https://tomperry507.github.io/).

`.nojekyll` tells Pages not to run Jekyll, so files are copied as-is. Relative paths (`css/styles.css`, `data/projects.json`, `assets/...`) resolve on that host without a `<base>` tag.

If you publish at a different URL, update the canonical link and the `og:url`, `og:image`, and `twitter:image` values in `index.html`, and the sitemap URL in `robots.txt` and `sitemap.xml`.

## Licenses

Site text is © 2026 Tom Perry. Third-party assets keep their own licenses. Do not strip these notices when you copy the site.

| Asset | License | Where |
| --- | --- | --- |
| [Fraunces](https://github.com/undercasetype/Fraunces) | SIL Open Font License 1.1 | `assets/fonts/fraunces-*.woff2`, `assets/fonts/Fraunces-OFL.txt` |
| [Inter](https://github.com/rsms/inter) | SIL Open Font License 1.1 | `assets/fonts/inter-latin.woff2`, `assets/fonts/Inter-OFL.txt` |
| [IBM Plex Mono](https://github.com/IBM/plex) | SIL Open Font License 1.1 | `assets/fonts/ibmplexmono-*-latin.woff2`, `assets/fonts/IBMPlexMono-OFL.txt` |
| [Lucide](https://github.com/lucide-icons/lucide) 0.468.0 (menu, close, sun, moon, arrow, mail, download) | ISC | Inlined in `index.html` and `js/main.js`. `assets/licenses/Lucide-ISC.txt` |
| [Simple Icons](https://github.com/simple-icons/simple-icons) GitHub and LinkedIn paths | CC0 1.0 | `js/main.js`. `assets/licenses/Simple-Icons-CC0.txt` |
| Figure PNGs from [chest-xray-pneumonia](https://github.com/TomPerry507/chest-xray-pneumonia) | MIT, © 2026 Tom Perry | `assets/figures/`. `LICENSE.txt` and `NOTICE.txt` in that folder |
| Chest X-ray pixels in `gradcam_examples.png` | CC BY 4.0, Kermany et al. via PneumoniaMNIST | Credited beside the figures and in `assets/figures/NOTICE.txt` |

The favicon and the social preview image (`assets/og.png`) are original marks made for this site, not stock photos.

Fonts are self-hosted (Latin subset). The page does not call Google Fonts, a form service, or an analytics host.
