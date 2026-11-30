# web-platform-2xxv7a

[Edit on StackBlitz ⚡️](https://stackblitz.com/edit/web-platform-2xxv7a)

## Run the site

With Node.js 22.12 or later:

```sh
npm ci
npm run dev
```

`npm run build` type-checks the React app and builds the deployable site in `dist`. On Vercel, use the Vite preset and the `dist` output directory.

The site uses shadcn/ui components in `src/components/ui` and its theme in `src/index.css`. The existing `?page=...` and `?page=presets&type=...` URLs still work. Sections now render on the page itself; only third-party media players use iframes. The old landing page's newsletter form was not carried over because it had no working subscription service.

Music Tutorials keeps a direct YouTube link for each video. Browsers without the media codecs required by the embeds (such as the VS Code preview on some platforms) show thumbnails instead.
