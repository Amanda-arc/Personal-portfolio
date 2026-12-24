# Shu-Hsuan Chang: architecture portfolio

Static, bilingual (English / Traditional Chinese) portfolio. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Run

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

All links are relative, so the site also works from a sub-folder.

## Structure

    index.html                  Home
    projects/index.html         Project index with filters
    projects/<project>/         One page per project (8)
    about/  contact/
    404.html                    Error page for GitHub Pages
    zh/                         Same tree in Traditional Chinese
    assets/css/                 01-fonts to 12-motion; load order matters
    assets/js/viewer.js         Image viewer: previous / next, captions, swipe
    assets/js/menu.js           Small-screen menu
    assets/js/sections.js       Current-section highlight (project pages)
    assets/js/filters.js        Project filters and list view (project index only)
    assets/js/transition.js     Arch between two pages
    assets/js/motion.js         Opening title, one fade per section
    assets/js/back.js           "Back" link (all pages except home)
    assets/img/<project>/       Images, grouped by project
    assets/img/thumbs/          Thumbnails of the "All projects" strip
    assets/fonts/               Self-hosted Noto Sans and Noto Sans TC

## Editing

- Colours and fonts: `assets/css/02-tokens.css`.
- The header, menu and footer are repeated in each page: apply changes to all 24 files. Exception: the home pages have no footer.
- Add a project: copy a project folder in `projects/` and `zh/projects/`, then update the menu, the project index, and the "All projects" strip and next-project links of the project pages.
- `name-700.webp` is the 700 px version of `name.webp`, used on small screens: update both.

## Before publishing

- Remove `<meta name="robots" content="noindex">` from every page; it blocks search engines.
- Add `og:image` with the full site address, so shared links show a picture.
- Images were extracted from a preview file and are limited to 1400 px on many drawings. Replace them with the originals.
- Noto Sans TC contains only the character ranges used so far; new Chinese text may fall back to a system font.
