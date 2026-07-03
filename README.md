# Premium Apology Website

A frontend-only cinematic apology website built with HTML, CSS, and vanilla JavaScript.

## Pages

- `index.html` - private entrance page.
- `apology.html` - main apology letter, memories, lessons, and promises.
- `future.html` - final hopeful message with confetti.

## Password

The private entrance password is stored in `js/login.js`.

Default answer:

```text
forgive me
```

Change `SPECIAL_ANSWER` in `js/login.js` to personalize it.

## Notes

- No framework or backend is required.
- The image gallery uses lazy-loaded remote editorial photos because no local image generation tool was available in this environment.
- The CSS now prefers Codec font names first. If you have Codec font files, place `CodecPro-Regular.woff2` and `CodecPro-Bold.woff2` in `assets/fonts/`.
- Open `index.html` in a browser to begin.
