# Personal Threat Model Wizard

A small, static, local-only tool inspired by *Praxeology of Privacy*. It walks through a short
questionnaire about your profession, exposure, and adversary concerns, then computes a personal
threat tier (foundation / intermediate / advanced / sovereign-host) and a concrete, checkable list
of named privacy and security tools matched to that tier.

## Privacy

Nothing you enter is sent anywhere. There is no backend and no analytics. Your answers and checklist
state are stored only in your browser's `localStorage`. Clearing your browser data clears them.

## Running locally

No build step or dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the directory with any static file server, e.g.:

  ```
  python3 -m http.server
  ```

  then visit `http://localhost:8000`.

## Project layout

- `index.html` — page shell and script includes
- `css/styles.css` — dark-mode-first styling with a light-mode override and a print stylesheet
- `js/questions.js` — the question bank
- `js/recommendations.js` — the tiered/conditional recommendation content library
- `js/engine.js` — pure scoring function mapping answers to a tier, flags, and recommendation items
- `js/storage.js` — `localStorage` read/write helpers
- `js/export.js` — builds and downloads a Markdown report
- `js/app.js` — view controller (hash-based routing between intro, wizard steps, and results)

## License

MIT — see [LICENSE](LICENSE).
