# syntheticmess.xyz

Archivio flat e tipografico dei progetti *vibecoded*.

- **Zero dipendenze, zero bordi, zero ombre** — puro HTML5 + CSS3 + ES Modules, pronto per il deploy istantaneo su **Vercel**.
- **Dettagli interattivi:** selettore palette flat in tempo reale (`#bf7dff`, `#ff2e93`, `#ccff00`, `#00e5ff`), tema Dark/Light, scramble tipografico sull'hero, highlight sweep sui titoli, cursore magnetico desktop `OPEN LIVE ↗`, responsive mobile-first.

## Come aggiungere un nuovo progetto

1. Salva lo screenshot del progetto in `screenshots/<nome>.png` (consigliato 16:10, es. `1440×900`).
2. Aggiungi una voce nell'array `PROJECTS` in `projects.js`:

```js
{
  id: 'mio-progetto',
  name: 'Mio Progetto',
  url: 'https://esempio.xyz',
  displayUrl: 'esempio.xyz',
  createdAt: '2026-12-30',
  dateLabel: '30 DIC 2026',
  description: 'Descrizione sintetica di cosa fa il progetto.',
  screenshot: './screenshots/mio-progetto.png',
  tags: ['Stack 1', 'Stack 2'],
}
```

3. Fai `git push` su `main` → Vercel aggiorna automaticamente **`syntheticmess.xyz`**.
