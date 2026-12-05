# ASA project website

A standalone academic project homepage, following the presentation style of [EDD](https://github.com/XZPKU/edd.github.io). All page assets are local; no build step or JavaScript framework is required.

## Preview

Open `index.html` directly, or serve this directory:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000` on the same machine.

## Files

```text
clean_website/
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── method.png
│   ├── vis_three.pdf
│   ├── area.png
│   ├── center_compare.png
│   ├── qualitative_comparison.webp
│   ├── table1_*.png
│   └── favicon.svg
└── .nojekyll
```

## Before publishing

- The Paper button intentionally has an empty `href` in `index.html` (`id="paper-link"`). Fill in the public paper URL when available; the script will enable the button automatically. The manuscript is not included in this directory.
- Add a public code link when one is available.
- Dataset, crop-bank, and model links point to the existing ASA Hugging Face repositories, which currently require access to private repositories.
- The Table 1 benchmark comparisons are cropped from the manuscript and shown in a two-benchmark horizontal carousel. The qualitative comparison graphic is rendered from `assets/vis_three.pdf`.

To use GitHub Pages, publish this directory's contents as the site root. This local preparation does not deploy or publish the website.
