# news-3-dec-2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ItzSudhan/news-3-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ItzSudhan/news-3-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The world's news of Thursday 3 December 2026 in one image: an illustrated atlas page with 27 stories from 6 continents, the lead stories drawn as vignettes on their places (the AI encryption scare that sank bitcoin, the Kyiv mall strike, a Houthi missile over Riyadh, Gaza's flooded camps, India's 850-seat parliament plan, Ethiopia's switch to a presidential system), plus markets at the close. Every label is set large enough to read with the image shrunk to 300 px. Every story and its source is listed in [stories.md](stories.md).

`entry.png` is rendered from `layout/map.html` (HTML, CSS and inline SVG; the map is a Miller projection drawn from hand-entered coastlines) by `render.sh` with headless Chrome. `main.ts` copies the committed image to the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1pww8frk&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
