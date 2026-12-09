import { useId, useState, type FormEvent, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, AudioLines, Calculator, Gamepad2, Minus, PackageOpen, Plus } from "lucide-react"
import releaseArt from "../../img/a1070211540_10.jpg"
import storeArt from "../../img/gumroadlading.png"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { franticNoiseTrackCredits, projectCredits } from "@/content/discography"
import { fidgetSpinnaUrl, pageLink, pages, releaseUrl, spotifyArtistUrl, storeUrl } from "@/site"

function MediaFrame({ src, title, className }: { src: string; title: string; className: string }) {
  return <iframe src={src} title={title} className={className} loading="lazy"
    allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
}

function bandcampPlayer(kind: "album" | "track", id: number, layout: "large" | "compact" | "thumbnail" = "large") {
  const size = layout === "large" ? "large" : "small"
  // The default small player shows a cover; artwork=small hides it at this size.
  const options = layout === "large" ? "minimal=true/" : layout === "compact" ? "artwork=none/" : ""
  return `https://bandcamp.com/EmbeddedPlayer/${kind}=${id}/size=${size}/bgcol=333333/linkcol=fe7eaf/${options}transparent=true/`
}

export function Home() {
  return (
    <div className="home-layout">
      <Card className="hero-panel">
        <CardContent className="hero-content">
          <p className="eyebrow"><AudioLines aria-hidden="true" /> Featured release</p>
          <Badge variant="secondary" className="hero-badge">Pleiadian Records · 2022</Badge>
          <div>
            <h1>Ruminative<span>.</span></h1>
            <p className="release-byline">Frantic Noise / 4-track EP</p>
          </div>
          <p className="hero-description">
            Four psychedelic tracks built for the dancefloor and the questions that linger after it.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <a href={releaseUrl}>Listen on Bandcamp <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to={pageLink("bandcamp")}>More releases <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <MediaFrame src={bandcampPlayer("album", 91420019, "compact")}
            title="Play Ruminative on Bandcamp" className="release-player" />
        </CardContent>
        <a className="hero-art" href={releaseUrl} aria-label="Ruminative EP on Bandcamp">
          <img src={releaseArt} width="1200" height="1200" fetchPriority="high" alt="Cover art for the Ruminative EP" />
        </a>
      </Card>
      <Card className="section-panel app-panel">
        <CardHeader className="section-heading">
          <p className="eyebrow"><Gamepad2 aria-hidden="true" /> Playable synth</p>
          <h2>Fidget Spinna</h2>
          <p className="section-description">A fidget spinner you can play. Spin it to drive a synth arpeggio, then hold the center and drag up or down to change key.</p>
          <div>
            <Button asChild>
              <a href={fidgetSpinnaUrl}>Play Fidget Spinna <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </CardHeader>
      </Card>
      <Card className="store-panel">
        <CardContent className="store-copy">
          <p className="eyebrow"><PackageOpen aria-hidden="true" /> For producers</p>
          <h2>Build your sound.</h2>
          <p>Explore synth banks, Ableton racks, templates, and production courses.</p>
          <div className="hero-actions">
            <Button asChild><Link to={pageLink("presets")}>Explore preset banks <ArrowRight aria-hidden="true" /></Link></Button>
            <Button variant="outline" asChild><a href={storeUrl}>Visit the store <ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </CardContent>
        <img src={storeArt} width="2775" height="771" loading="lazy" decoding="async" alt="A selection of Frantic Noise sound packs" />
      </Card>
    </div>
  )
}

const albumIds = [91420019, 661838934, 2748225599, 1953394912, 3528784085, 37931158, 604197700, 1031489454]
const otherProjectCredits = projectCredits.flatMap(({ credits }) => credits).sort((a, b) => b.year - a.year)

function CreditList({ credits }: { credits: typeof franticNoiseTrackCredits }) {
  return (
    <ul className="release-credits">
      {credits.map(({ title, artist, release, label, year, url, platform, embed }) => (
        <li className="release-credit" key={title}>
          <strong title={title}>{title}</strong>
          <p title={artist}>{artist}</p>
          <p title={[release, label, year].filter(Boolean).join(" · ")}>
            {release && <><cite>{release}</cite> · </>}{label} · {year}
          </p>
          {embed && (
            <MediaFrame src={bandcampPlayer(embed.kind, embed.id, "thumbnail")} title={`Play ${title} by ${artist} on Bandcamp`}
              className="release-player" />
          )}
          <a className="inline-link" href={url} aria-label={`${title} on ${platform}`}>
            {platform} <ArrowUpRight aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function Discography() {
  return (
    <Card className="section-panel">
      <CardHeader className="section-heading">
        <p className="eyebrow"><AudioLines aria-hidden="true" /> Music</p>
        <h1>{pages.bandcamp.title}</h1>
        <div className="release-links">
          <a className="inline-link" href="https://www.discogs.com/es/artist/394081-Frantic-Noise">Discogs</a>
          <a className="inline-link" href={spotifyArtistUrl}>Spotify</a>
        </div>
        <nav className="release-nav" aria-label="Released music sections">
          <a className="inline-link" href="#release-albums">Albums &amp; EPs</a>
          <a className="inline-link" href="#release-compilations">Tracks &amp; collaborations</a>
          <a className="inline-link" href="#release-projects">Other projects</a>
        </nav>
      </CardHeader>
      <CardContent className="release-sections">
        <section id="release-albums" aria-labelledby="release-albums-title">
          <h2 id="release-albums-title">
            Albums &amp; EPs{" "}
            <Badge variant="secondary" className="release-count">{albumIds.length}<span className="sr-only"> releases</span></Badge>
          </h2>
          <div className="media-grid album-grid">
            {albumIds.map((id, index) => (
              <MediaFrame key={id} src={bandcampPlayer("album", id)} title={`Released Music ${index + 1}`} className="album-player" />
            ))}
          </div>
        </section>
        <section id="release-compilations" aria-labelledby="release-compilations-title">
          <h2 id="release-compilations-title">
            Frantic Noise tracks &amp; collaborations{" "}
            <Badge variant="secondary" className="release-count">{franticNoiseTrackCredits.length}<span className="sr-only"> tracks</span></Badge>
          </h2>
          <CreditList credits={franticNoiseTrackCredits} />
        </section>
        <section id="release-projects" aria-labelledby="release-projects-title">
          <h2 id="release-projects-title">
            Other projects{" "}
            <Badge variant="secondary" className="release-count">{otherProjectCredits.length}<span className="sr-only"> credits</span></Badge>
          </h2>
          <p className="section-description release-project-names">{projectCredits.map(({ name }) => name).join(" · ")}</p>
          <CreditList credits={otherProjectCredits} />
        </section>
      </CardContent>
    </Card>
  )
}

const media = {
  videos: {
    ids: ["2kRfHfbx1dM", "vSIs9DxuEzE", "NzxsqsU5x_4", "_rnSHTN0nRo"],
    description: <>Live sets and party footage. See more on <a href="https://www.youtube.com/z1priano">YouTube</a>.</>,
    url: (id: string) => `https://www.youtube.com/embed/${id}`,
    frame: "video-player",
  },
  soundcloud: {
    ids: [1368097705, 224303366, 660207311, 466712427, 849755113],
    description: <>Listen to Frantic Noise mixes, or find more on <a href="https://www.soundcloud.com/franticnoise">SoundCloud</a>.</>,
    url: (id: number) => `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${id}&color=%23da91f2&auto_play=false&visual=true`,
    frame: "mix-player",
  },
}

const tutorials = [
  { id: "1exuqtHhkN4", title: "Vital 1.5.1: New Features" },
  { id: "9ZOUbMcgmT8", title: "VCV Rack Magic: Multivoice Generative Patch" },
  { id: "t2fUqVcYpIo", title: "Incredibly Nasty Leads: Preset Bank Walkthrough" },
  { id: "zIofCbXHGVU", title: "Serum Psy Vol. 4: Preset Bank Walkthrough" },
]

function supportsYouTubePlayback() {
  const video = document.createElement("video")
  return Boolean(
    video.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') ||
    video.canPlayType('video/webm; codecs="vp9, opus"'),
  )
}

function Tutorials() {
  const [canPlay] = useState(supportsYouTubePlayback)

  return (
    <Card className="section-panel">
      <CardHeader className="section-heading">
        <p className="eyebrow"><AudioLines aria-hidden="true" /> Production</p>
        <h1>{pages.tutorials.title}</h1>
        <p className="section-description">
          Music production tutorials from the <a href="https://www.youtube.com/hacerruido">Hacer Ruido channel</a>.
        </p>
        {!canPlay && <p className="section-description">This browser can’t play the embedded videos. Use the links below to watch them on YouTube.</p>}
      </CardHeader>
      <CardContent className="media-grid">
        {tutorials.map(({ id, title }) => (
          <Card key={id} className="tutorial-card">
            {canPlay ? (
              <MediaFrame src={`https://www.youtube.com/embed/${id}`} title={title} className="video-player" />
            ) : (
              <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy"
                className="video-player tutorial-thumbnail" />
            )}
            <CardContent className="tutorial-details">
              <h2>{title}</h2>
              <Button variant="outline" asChild>
                <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener"
                  aria-label={`Watch ${title} on YouTube`}>
                  Watch on YouTube <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  )
}

export type MediaPage = keyof typeof media | "bandcamp" | "tutorials"
export function isMediaPage(page: string): page is MediaPage {
  return page === "bandcamp" || page === "tutorials" || Object.hasOwn(media, page)
}

function mediaItems(page: keyof typeof media) {
  if (page === "soundcloud") {
    const { ids, url } = media[page]
    return ids.map(url)
  }
  const { ids, url } = media[page]
  return ids.map(url)
}

export function MediaGallery({ page }: { page: MediaPage }) {
  if (page === "tutorials") return <Tutorials />
  if (page === "bandcamp") return <Discography />
  const { description, frame } = media[page]
  return (
    <Card className="section-panel">
      <CardHeader className="section-heading">
        <p className="eyebrow"><AudioLines aria-hidden="true" /> Music</p>
        <h1>{pages[page].title}</h1>
        <p className="section-description">{description}</p>
      </CardHeader>
      <CardContent className="media-grid">
        {mediaItems(page).map((src, index) => (
          <MediaFrame key={src} src={src} title={`${pages[page].title} ${index + 1}`} className={frame} />
        ))}
      </CardContent>
    </Card>
  )
}

const divisions = [
  ["1/2", 2], ["1/4", 1], ["1/4 triplet", 2 / 3], ["1/8", 1 / 2], ["1/8 triplet", 1 / 3],
  ["1/16", 1 / 4], ["1/16 triplet", 1 / 6], ["1/32", 1 / 8], ["1/32 triplet", 1 / 12], ["1/64", 1 / 16],
] as const

function BpmField({ id, label, initial }: { id: string; label: string; initial: number }) {
  return (
    <div className="bpm-field">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type="number" defaultValue={initial} min="1" step="any" inputMode="decimal" required />
    </div>
  )
}

function ToolPanel({ page, description, children }: { page: "calculator" | "semitone"; description: string; children: ReactNode }) {
  return (
    <Card className="section-panel tool-panel">
      <CardHeader className="section-heading">
        <p className="eyebrow"><Calculator aria-hidden="true" /> Production tools</p>
        <h1>{pages[page].title}</h1>
        <p className="section-description">{description}</p>
      </CardHeader>
      <CardContent className="tool-content">{children}</CardContent>
    </Card>
  )
}

export function TempoCalculator() {
  const [input, setInput] = useState("150")
  const [tempo, setTempo] = useState(150)
  const tempoId = useId()

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTempo(Number(input))
  }

  function adjustTempo(amount: number) {
    const newTempo = Math.max(1, Number(input || tempo) + amount)
    if (!Number.isFinite(newTempo)) return
    setInput(String(newTempo))
    setTempo(newTempo)
  }

  return (
    <ToolPanel page="calculator" description="Convert your track's tempo to milliseconds for synced delays and other effects.">
      <form className="tool-form" onSubmit={calculate}>
        <div className="tempo-field">
          <Label htmlFor={tempoId}>Tempo (BPM)</Label>
          <div className="tempo-control">
            <Button type="button" size="icon" variant="outline" aria-label="Decrease tempo by 1 BPM" onClick={() => adjustTempo(-1)}><Minus /></Button>
            <Input id={tempoId} type="number" value={input} onChange={(event) => setInput(event.currentTarget.value)}
              min="1" step="any" inputMode="decimal" required />
            <Button type="button" size="icon" variant="outline" aria-label="Increase tempo by 1 BPM" onClick={() => adjustTempo(1)}><Plus /></Button>
          </div>
        </div>
        <Button type="submit">Calculate</Button>
      </form>
      <div className="tool-results" role="status">
        <dl className="tempo-results" aria-label={`Delay times at ${tempo} BPM`}>
          {divisions.map(([label, multiplier]) => (
            <div key={label}><dt>{label}</dt><dd>{Number((60_000 / tempo * multiplier).toFixed(1))} ms</dd></div>
          ))}
        </dl>
      </div>
    </ToolPanel>
  )
}

export function SemitoneCalculator() {
  const [result, setResult] = useState<string>()

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const from = Number(values.get("from"))
    const to = Number(values.get("to"))
    const shift = Math.round(1200 * Math.log2(to / from)) / 100
    setResult(`${from} to ${to} BPM: ${shift > 0 ? "+" : ""}${shift} semitones`)
  }

  return (
    <ToolPanel page="semitone" description="Find the pitch shift when you change the playback speed of a track without time stretching.">
      <form className="tool-form" onSubmit={calculate}>
        <BpmField id="from" label="Original BPM" initial={150} />
        <BpmField id="to" label="New BPM" initial={180} />
        <Button type="submit">Calculate</Button>
      </form>
      <div className="tool-results" role="status">{result && <p className="semitone-result">{result}</p>}</div>
    </ToolPanel>
  )
}
