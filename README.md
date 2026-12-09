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

The site header uses the [Frantic Noise logo](./img/newlogoFrantic.png).

[Fidget Spinna](https://fidget-spinna.vercel.app/) launches directly from the homepage and Production menu. It runs on its own site, not inside an embed.

Catalog cards use the `title` in [the Gumroad catalog data](./src/gumroad.json). When adding a product, use its display name and make sure the artwork and Gumroad code match that listing.

Music Tutorials keeps a direct YouTube link for each video. Browsers without the media codecs required by the embeds (such as the VS Code preview on some platforms) show thumbnails instead.

The Music menu links directly to the Frantic Noise artist profile on Spotify. The Released Music header has compact links to the Discogs and Spotify artist profiles.

Released Music (`/?page=bandcamp`) keeps the existing album grid and lists selected tracks and collaborations from [the discography data](./src/content/discography.ts). Each heading shows the number of entries in its section. The **Other projects** section shows Megalopsy, Fractal Gauchos, and Marauders in one shared grid, newest releases first. Credit cards use Bandcamp's default small player for 40px cover thumbnails; omit the `artwork` parameter for this layout. Use a track-specific Bandcamp ID for compilation appearances, remixes, and features, and include a direct listening or credit link when no Bandcamp player is available.

## Production Bible

The book page is at `/?page=production-bible` under **Production**. The [manuscript](./src/content/production-bible.md) and its [illustrations](./src/content/production-bible-images/) are the source for both the online reader and the downloadable PDF. Use `##` for chapter headings and `###` and below for headings within a chapter. Reference figures using relative paths such as `./production-bible-images/costa-rica-2008.jpg`.

The reader uses the current manuscript at build time. After editing, regenerate the [downloadable PDF](./src/assets/production-bible.pdf), then rebuild the site:

```sh
npx playwright install chromium # one-time setup
npm run book:pdf
npm run build
```

If Chrome is already installed, `BOOK_PDF_BROWSER=chrome npm run book:pdf` can use it instead. The PDF export uses the reader’s print layout; the site build does not need a browser. The original workshop PDF and older previews are archival, not sources for new exports.

The hardcover is an announcement only; add a real checkout link to [the book page component](./src/components/production-bible.tsx) when orders open.