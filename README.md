# news-image-20261127 — Sum up 27 November's world news in one image

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/farah2222/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/farah2222/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page — **THE WORLD TODAY, Friday, 27 November 2026** — summing up the day's six most consequential stories, first reported on 27 November 2026:

1. **Middle East (lead):** An Iranian drone strike in Kuwait killed two Italian workers; Iran denied responsibility. (BBC, The New York Times, Reuters)
2. **Disaster:** Mount Mayon erupted in the Philippines, sending an ash cloud 3,000 metres high. (The Munich Eye / news wires)
3. **Weather:** A major Thanksgiving storm forced New York to postpone the 100th Macy's parade for the first time ever, cut power to 500,000+ homes and cancelled hundreds of flights. (BBC, Newstalk ZB)
4. **Courts:** French actor Gérard Depardieu was ordered to stand trial over an alleged rape in 2018. (BBC)
5. **Sport:** Gukesh and Sindarov drew a marathon Game 3 of the World Chess Championship; the match stayed level. (India Today, The Hindu)
6. **Politics:** UK net migration fell to its lowest level since 1997, excluding the pandemic years. (The New York Times)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` — drawn with PIL by `build_image.py` — to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), verifying the PNG magic, the full sha256 of the copy, and the 1 MiB size limit. The output is deterministic: two runs write byte-identical files.

## The image

`entry.png` — 1024×1024, 106,787 bytes. One clear newspaper composition: masthead, the date in red, a lead story with an illustration, and five more stories with flat-colour icons, each with a short headline and a one- or two-line summary, legible at ~300 px across.
