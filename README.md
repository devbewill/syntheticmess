# syntheticmess.xyz

Flat, borderless typographic archive of *vibecoded* projects.

- **Zero dependencies, zero borders, zero shadows** — pure HTML5 + CSS3 + ES Modules, ready for instant static deploys on **Vercel**.
- **Interactive touches:** live flat accent switcher (`#bf7dff`, `#ff2e93`, `#ccff00`, `#00e5ff`), Dark/Light toggle, hero kinetic scramble, sweeping title highlights, desktop magnetic cursor `OPEN LIVE ↗`, mobile-first layout.

## Adding a new project

1. Save a 16:10 screenshot in `screenshots/<slug>.png` (e.g. `1440×900`).
2. Append an entry to `PROJECTS` in `projects.js`:

```js
{
  id: 'my-project',
  name: 'My Project',
  url: 'https://example.xyz',
  displayUrl: 'example.xyz',
  createdAt: '2026-12-30',
  dateLabel: '30 DEC 2026',
  description: 'Short description of what the project does.',
  screenshot: './screenshots/my-project.png',
  tags: ['Stack 1', 'Stack 2'],
}
```

3. `git push` to `main` → Vercel updates **`syntheticmess.xyz`** automatically.
