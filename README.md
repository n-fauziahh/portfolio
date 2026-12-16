# Nabila Fauziah · Portfolio Presentation

My UI/UX portfolio as an interactive HTML presentation, built with Claude Code.
The look and content come from my Framer portfolio (nabilaportfolio.framer.website).

## Files

- `index.html`: all slides and their content
- `styles.css`: colors, fonts and layout
- `deck.js`: slide navigation (keyboard, swipe, overview, zoom)
- `assets/`: images, one folder per case study

## Present it

| Key | Action |
| --- | --- |
| `→` / `Space` | next slide |
| `←` | previous slide |
| `G` | overview of all slides |
| `F` | fullscreen |
| `Home` / `End` | first / last slide |

Link to a slide with `#number`, for example `index.html#8`.
To export a PDF, open the page in Chrome, print (Ctrl/Cmd + P), and choose **Save as PDF**.

## Edit and publish

```bash
git pull
# edit index.html, then:
git add -A
git commit -m "Update portfolio"
git push
```

GitHub Pages republishes the site a minute or two after each push to `main`.
