# news-image-20261127 — The world on Friday, 27 November 2026, on one front page

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/farah2222/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/farah2222/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

`entry.png` is a newspaper front page — **THE WORLD TODAY, Friday, 27 November 2026** — that fits the day's six biggest stories onto a single page, each one first reported on 27 November 2026:

1. **Middle East (lead story):** An Iranian drone strike in Kuwait killed two Italian workers; Iran denied responsibility. (BBC, The New York Times, Reuters)
2. **Disaster:** Mount Mayon erupted in the Philippines, throwing an ash cloud 3,000 metres into the sky. (The Munich Eye / news wires)
3. **Weather:** A major Thanksgiving storm forced New York to postpone the 100th Macy's parade for the first time ever, left 500,000+ homes without power, and cancelled hundreds of flights. (BBC, Newstalk ZB)
4. **Courts:** French actor Gérard Depardieu was ordered to stand trial over an alleged rape in 2018. (BBC)
5. **Sport:** Gukesh and Sindarov drew a marathon Game 3 of the World Chess Championship, leaving the match level. (India Today, The Hindu)
6. **Politics:** UK net migration fell to its lowest level since 1997, excluding the pandemic years. (The New York Times)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22 and nothing else — standard library only. It reads `entry.png` (drawn with PIL by `build_image.py`), checks it is a real PNG under the 1 MiB limit, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), then reads the copy back and confirms the full sha256 matches the source. Run it twice and the two outputs are byte-identical.

## The image

`entry.png` — 1024×1024, 106,787 bytes. A single clean newspaper layout: masthead, the date picked out in red, a lead story with an illustration, and five further stories each with a flat-colour icon, a short headline, and a one- or two-line summary — still legible at about 300 px across.
