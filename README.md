# Claude-hub
Pepijns Claude omgeving

## Apps

| App | Bestand | Live |
| --- | --- | --- |
| Uit in Haarlem, verhuisd naar culturelogd (levert nog de agenda) | `uitagenda/` | [culturelogd.nl](https://culturelogd.nl/) |
| Floorijn, tegoedmeter voor Floor | `floorijn.html` ([setup](floorijn-setup.md)) | [openen](https://pborgwat.github.io/Claude-hub/floorijn.html) |
| AI conversation tracker | `ai-tracker.html` | [openen](https://pborgwat.github.io/Claude-hub/ai-tracker.html) |
| The Office US quiz | `office-us-quiz.html` | [openen](https://pborgwat.github.io/Claude-hub/office-us-quiz.html) |
| Lichtpad, spel op een lampenwand | `lichtpad.html` ([highscores](lichtpad-setup.md)) | [openen](https://pborgwat.github.io/Claude-hub/lichtpad.html) |
| Teckel vs Appels | `index.html` | [openen](https://pborgwat.github.io/Claude-hub/) |
| Selamat Jalan, offline reisgids Indonesië (schema, omrekenen, uitgaven, woordjes) | `indonesie/` | [openen](https://pborgwat.github.io/Claude-hub/indonesie/) |

## Uit in Haarlem

De app is verhuisd naar [culturelogd.nl](https://culturelogd.nl/); `uitagenda/index.html` stuurt daar automatisch naartoe.
De agenda wordt hier nog wel bijgehouden, want culturelogd leest `uitagenda/events.json`.

- **Verhuisd:** de app stuurt door naar https://culturelogd.nl en het programma wordt sinds 15 december 2026 opgehaald in de repo `culturelogd`. De taak hieronder staat uit.
- `scripts/uitagenda-scrape.mjs` haalde de agenda's op en schreef `uitagenda/events.json`.
  Pathé blokkeert automatisch ophalen, dat programma komt via Filmladder.
- `.github/workflows/uitagenda.yml` draait dat elke 3 uur (en handmatig via *Actions > Run workflow*).
- Lokaal testen: `node scripts/uitagenda-scrape.mjs`
