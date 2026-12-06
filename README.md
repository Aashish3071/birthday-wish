# 🎂 Online Birthday Card

A single-page birthday card with an opening envelope, a 3D photo carousel, background music, a typewriter letter, confetti and a cake whose candles she can blow out.

## Personalise it (all in `js/config.js`)

1. **Name & message:** edit `name`, `from`, `envelopeText` and the `message` paragraphs.
2. **Photos:** put her pictures (jpg/png/webp) in `photos/` and list them in `photos` with captions. Any number works. Portrait photos (4:5) look best.
3. **Song:** save an mp3 as `music/song.mp3`, or point `song` at another file. If no song file is found, a soft music-box "Happy Birthday" plays instead.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Share it online (free)

Push to GitHub → repo **Settings → Pages** → deploy from your branch, root folder.
You get a link like `https://<user>.github.io/birthday-wish/` that you can send to her.
