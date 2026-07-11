9618 A Level Revision — static site (no install, no server, no internet needed)

To preview locally: open index.html in any browser (double-click it).

Everything works offline from this folder — search, flashcards, dark mode and the
interactive widgets included. Only your light/dark choice is remembered by the
browser; nothing else is stored.

To publish online: upload this whole folder to any static host (GitHub Pages,
Netlify, etc.) as-is.

Rebuilding after content edits: the generator lives in ..\_build\site-builder\
(run: node build.mjs). Source content is in ..\_build\content\.
