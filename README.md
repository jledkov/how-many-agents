# How Many Agents

A 13-question quiz for designers, developers and managers. Find your step on Boris Cherny's AI ladder and what to do next. Answers stay in your browser.

A PWA built on [LEDS](https://github.com/jledkov/ledkov-design/tree/main/leds): plain HTML and CSS, no build step.

## Run

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Data

Language, theme, quiz progress and result history stay in this browser (`localStorage` and `sessionStorage`, keys start with `how-many-agents.`). Settings can delete that data. Vercel Web Analytics records page views; quiz answers are not sent.

## Release

Bump the version in `CHANGELOG.md` and Settings, bump `CACHE` in `sw.js`, run the LEDS PWA check, deploy to `https://how-many-agents.ledkov.design/`.

## License

MIT
