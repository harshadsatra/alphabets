# ABC Garden

A touch-friendly tracing app for English capitals and lowercase letters, Hindi, Gujarati, and Marathi. Choose a letter, follow the green dot, then trace with a finger, Apple Pencil, or mouse. Tap **Demo** to replay the strokes or **Listen** to hear the letter.

## Run locally

Serve this folder with a static web server. No build step or package installation is required.

```sh
python3 -m http.server 8077 --bind 127.0.0.1
```

Open [ABC Garden](http://127.0.0.1:8077/) on the same computer. For an iPad, use a web address reachable from Safari. The loopback address above only works on the computer running the server.

## Sound and progress

- Browser speech uses the voices installed on the device. The app looks for recognized female voices. For example, Samantha supports English and Lekha supports Hindi. Gujarati and Marathi can fall back to a Hindi approximation. Pronunciation varies by device.
- Private recordings in the local voice folder are excluded from Git. Local previews can use them in place of browser speech.
- Stars stay in this browser’s local storage. The reset button clears only the selected alphabet after confirmation. Drawings are temporary.
- The tracing routes are practice suggestions. Hindi, Gujarati and Marathi letter forms and stroke order should be reviewed by a fluent teacher before classroom use.

## Project files

- `index.html` and `style.css` define the screens and layout.
- `letters.js` and `strokes.js` contain the alphabets and writing paths. A vertical bar separates pen strokes.
- `app.js` handles navigation, audio, drawing, and saved stars.
- `demo.js` draws the guides, animates the demo, and creates confetti.
- `icons.js`, `sky.svg`, and `garden.svg` contain the artwork.

## License

Copyright (c) 2027 Shwez Studio LLP. All rights reserved.
No permission is granted to copy, modify or distribute this code without written consent.

See [LICENSE](LICENSE). The bundled Fredoka font is separately licensed under the [SIL Open Font License 1.1](OFL.txt).

## Publish to alphabet.shwez.in

Run `python3 package_site.py` from the project folder. Extract the contents of
`alphabet.shwez.in.zip` directly into the subdomain's web root. Keep the Git
directory, local voice clips and development files off the web server.

1. Point the subdomain to the host, enable HTTPS and redirect HTTP to HTTPS.
2. Serve `index.html` at the root. Configure missing paths to serve `404.html` with HTTP status 404. Disable directory listings.
3. Check `/robots.txt`, `/sitemap.xml`, `/share.png` and `/site.webmanifest` over HTTPS. Use revalidation for unversioned HTML, CSS and JavaScript.
4. Check speech on iPad Safari, the feedback email in For parents, and the social preview. Submit the sitemap in the verified Google Search Console property.

The main page is the only indexable URL. Letters are in-page activities. The
footer, parent notes, studio link and email are hidden while tracing.
