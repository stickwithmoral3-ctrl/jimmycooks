# Something for My Love

## Personalise it
All the words and photos are in **`src/content.ts`**. Replace everything in `[square brackets]` with real, specific details.

**Photos:** put images in `public/photos/` and set `src: "/photos/your-file.jpg"` in `content.ts`.
To preview photos quickly, open the site with `?edit` at the end of the URL and tap a frame to upload. Those uploads are only saved in your own browser.

**Music:** set to "Baby" by Joeboy, played through a hidden YouTube player (see `music` in `content.ts`). To use an mp3 instead, put it in `public/music/` and set `music.file` (e.g. `"/music/baby.mp3"`). If the song can't load, a soft built-in tune plays instead. Music only plays when she presses play.

**Her answer:** set `contact.whatsapp` to your number (e.g. `2348012345678`). A "let him know" button will then appear after she answers.

**Hidden message:** the tiny heart next to "Made with love" in the footer opens a secret note. Edit it under `hiddenNote`.

## Deploy
Push to GitHub, then import the repo on vercel.com. The defaults work: build is `npm run build` and the output folder is `dist`.
