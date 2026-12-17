# Minjian Zhang

Static academic homepage for [minjian333.github.io](https://minjian333.github.io/). All layout, typography and publication filtering work without external services. No build step is required.

## Local preview

Open `index.html` directly, or serve this folder on the loopback interface for the Clipboard API.

```sh
python3 -m http.server 8147 --bind 127.0.0.1
```

Visit [the local site](http://127.0.0.1:8147/). The development server does not publish any changes.

## Updating the site

- Edit the biography, links and experience in `index.html`. Keep the existing public CV path, `assets/cvMinjianZhang2026.pdf`, to preserve bookmarks.
- Each paper in the `.papers` list has a venue, title, authors, links and a plain-text BibTeX entry in a `template`. Keep the entry with its paper. Mark a paper with `data-group="selected"`, `"published"` or `"preprint"`. The All filter includes every entry. With JavaScript disabled, all papers remain visible.
- `site.js` controls the filters, citation dialog, theme and mobile navigation. The theme preference stays in local storage.
- `styles.css` contains the layout and colors. The portrait is the original site asset.
- Newsreader, DM Sans and Ma Shan Zheng are served locally under the SIL Open Font License. The license files accompany the fonts in `assets/fonts/`. The Ma Shan Zheng subset covers the Chinese name. Other characters fall back to installed fonts.

GitHub Pages serves the repository root on the publishing branch. Review the public PDF and local changes before publishing.
