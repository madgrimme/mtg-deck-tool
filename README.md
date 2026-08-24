# MTG Deck Tool

Personal deckbuilding tool for MTG Arena, Standard + Alchemy. Built as a
frontend to Claude Sonnet 4.6 — pick a card, tune vibe sliders, get a deck
in Madgrimme's voice.

## Files

- `index.html` — the app (frontend only, no framework)
- `api/generate.js` — Vercel serverless function that proxies Claude API calls
- `scryfall-standard-alchemy.json` — filtered card pool, refreshed when new sets drop
- `style.md` — deckbuilding voice / rules the tool reasons with
- `archetypes.md` — reusable deck patterns and mashup rules

## Local editing

Edit `style.md` or `archetypes.md` in the repo, commit, push. Vercel auto-deploys.
The app fetches these at startup, so changes take effect on the next page load.

## Refreshing the card pool

When a new set drops:

1. Download the latest Scryfall oracle-cards bulk file
2. Run `python filter_scryfall.py <input.jsonl>` (script not in this repo — kept locally)
3. Replace `scryfall-standard-alchemy.json` in this repo
4. Commit and push

## Environment

Requires `ANTHROPIC_API_KEY` set in Vercel's environment variables (Settings →
Environment Variables). This key is server-side only — never exposed to the browser.
