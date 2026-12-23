# Tanya: warranty replacement voice agent

Tanya is an AI voice agent, built on Bolna, that verifies a caller, checks their warranty and books a replacement pickup in one call. When she cannot solve something, she raises a ticket and a specialist calls back.

Case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by boAt.

**Talk to Tanya:** https://tanya-working-call-page.vercel.app

## What is here

| File | What it is |
|---|---|
| [docs/README.md](docs/README.md) | One-pager |
| [docs/tanya-system-prompt.md](docs/tanya-system-prompt.md) | The agent's script |
| [docs/boat-tools.json](docs/boat-tools.json) | The six API tools. The key is removed on purpose. |
| [docs/test-log.md](docs/test-log.md) | Test results, also in [docs/eval-set.xlsx](docs/eval-set.xlsx) |
| [docs/pitch-deck-brief.md](docs/pitch-deck-brief.md) | Pitch deck content and sources |
| [docs/web-page-design-brief.md](docs/web-page-design-brief.md) | Design brief for the call page |
| [index.html](index.html), [api/config.js](api/config.js) | The web page for talking to Tanya |

## Agent setup

| Part | Used |
|---|---|
| Agent ID | `e91831d0-bec3-4369-b7c9-e0ac15f0b7e6` |
| Speech to text | Deepgram nova-3 |
| Language model | Gemma 4 26B, temperature 0.2 |
| Voice | ElevenLabs Turbo v2.5 |

## Run the call page on Vercel

1. Import this repo in Vercel. Keep the default settings.
2. Add an environment variable, `BOLNA_PUBLIC_KEY`, holding a Bolna **widget** key. It starts with `pk_` and comes from Developers > Web Widget.
3. Add the page's address to that key's allowed domains in Bolna.
4. Redeploy.

Never put the secret Bolna API key (`bn-`) in this repo or on the page.
