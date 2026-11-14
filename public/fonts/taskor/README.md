# Taskor Webfont Directory

Place the licensed webfont files for **Taskor** (by Salamahtype) in this directory:
- Reference: https://salamahtype.com/product/taskor/

Supported file formats:
- `taskor.woff2` (Recommended modern web format)
- `taskor.woff`
- `taskor.otf`
- `taskor.ttf`

When added, the `@font-face` definition in `app/globals.css` and the CSS variable `--font-brand` will automatically load and render Taskor for:
- KISHORE.DEV brand marks
- Main hero headline name (KISHORE S)
- Large refractive footer wordmark (KISHORE)
- Selected short uppercase display labels

If the files are not yet present, the system automatically falls back to the geometric display font stack (`Sora`, `Space Grotesk`, `ui-sans-serif`).

