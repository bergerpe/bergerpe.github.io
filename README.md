# oe2pdr.org

Homepage von OE2PDR, gebaut mit [Astro](https://astro.build) und gehostet auf GitHub Pages unter
[www.oe2pdr.org](https://www.oe2pdr.org).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

Seiten liegen in `src/pages/` – Markdown (`.md`) für Texte, `.astro` für Seiten mit eigenem Aufbau.
Zweisprachig: Deutsch ohne Präfix, Englisch unter `src/pages/en/`. Jede Seite trägt im Kopf eine Kennung
(`page: anyway`), die in `src/i18n.ts` beiden Adressen zugeordnet ist – daraus entstehen Sprachwechsel und
`hreflang`-Verweise. Neue Seite: in `ROUTES` eintragen und in beiden Sprachen anlegen.
Jeder Push auf `main` veröffentlicht die Seite (`.github/workflows/deploy.yml`).

© Peter Berger, OE2PDR. Alle Rechte vorbehalten.
