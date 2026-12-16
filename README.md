# Nabila Fauziah · Portfolio

My UI/UX portfolio website, built with Claude Code. The look comes from my Framer portfolio. The content is rewritten for storytelling.

## Structure

- `index.html`: homepage
- `work/`: one page per case study
- `css/site.css`: styles
- `js/site.js`: small interactions (notes toggle, reading progress, image zoom)
- `assets/`: images
- `CONTENT-GUIDE.md`: how the story is structured, and how to keep writing

## Presenting

Yellow notes mark content still to write. Hide them with the **Notes** button, or add `?present` to the address (for example `index.html?present`).

## Edit and publish

```bash
git pull
# edit the files, then:
git add -A
git commit -m "Update portfolio"
git push
```

GitHub Pages republishes the site a minute or two after each push to `main`.
