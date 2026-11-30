import { ArrowUpRight, SlidersHorizontal } from "lucide-react"
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { pageLink, pages, storeUrl } from "@/site"
import data from "@/gumroad.json"
import abletonRacks from "../../img/Ableton-Live-Instrument-Rack.png"
import coursesArtwork from "../../img/workshopmasters.jpg"
import maxForLiveArtwork from "../../img/maxforlive.jpg"
import studentReview from "../../img/147197028_141610631127819_7386312210166532991_n.jpg"

const synths = [
  ["VITAL", "Vital"], ["SERUM", "Serum"], ["PHASE PLANT", "Phase Plant"],
  ["PIGMENTS", "Pigments"], ["MASSIVE", "Massive"], ["VIRUS TI", "Virus TI"],
  ["KICK2", "Kick 2"], ["VCV RACK", "VCV Rack"],
] as const

const categories = {
  presets: ["presets", "Handcrafted sound banks for Vital, Serum, Phase Plant, and more."],
  instrumentracks: ["instrumentracks", "Instrument and audio effect racks ready to drop into your Ableton Live projects."],
  libraries: ["libraries", "Psychedelic samples, sound libraries, and wavetables."],
  templates: ["templates", "Start your next psytrance session with remix packs and production templates."],
  maxforlive: ["max4live", "Custom devices for Ableton Live. Get the latest version from Ableton."],
  courses: ["courses", "More than 120 hours of recorded courses and production workshops."],
  memberships: ["membership", "Stream the course library and explore monthly presets and member benefits."],
} as const

export type CatalogPage = keyof typeof categories
export function isCatalogPage(page: string): page is CatalogPage {
  return Object.hasOwn(categories, page)
}

const titles: Record<string, string> = {
  unbleachedvol1: "Unbleached Vol. 1",
  epicultravol2: "Epic Ultra Vol. 2",
  epicultravol1: "Epic Ultra Vol. 1",
  kicksvol2: "Kicks Vol. 2",
  HITECHSNARESTOOLKIT: "Hi-Tech Snares Toolkit",
  FMGigaSynth: "FM Giga Synth",
  xAmTU: "Gold Membership",
  HMMSm: "Silver Membership",
  RACKEDUP: "Racked Up",
}

const extras = {
  instrumentracks: { image: abletonRacks, title: "Instrument racks in Ableton Live" },
  maxforlive: { image: maxForLiveArtwork, title: "Max for Live devices" },
  courses: { image: coursesArtwork, title: "Frantic Noise production workshops" },
  memberships: { image: studentReview, title: "A review from a student" },
}

const packImages = import.meta.glob<string>("../../img/*.{png,webp}", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
})

export function Catalog({ page, filter }: { page: CatalogPage; filter: string | null }) {
  const [category, description] = categories[page]
  const isPresets = page === "presets"
  const requested = filter?.toUpperCase()
  const selected = synths.find(([key]) => key === requested)?.[0] ?? "ALL"
  const items = data.gumroad.filter((item) => item.cat === category)
  const extra = page in extras ? extras[page as keyof typeof extras] : undefined
  const products = items
    .map((item, index) => {
      const synth = synths.find(([key]) => key === item.synth)?.[1]
      const productName = titles[item.code] ?? (synth ? `${synth} bank ${items.slice(0, index + 1).filter(({ synth }) => synth === item.synth).length}` : `Pack ${index + 1}`)
      return { item, productName, synth }
    })
    .filter(({ item }) => !isPresets || selected === "ALL" || item.synth === selected)
  const selectedLabel = synths.find(([key]) => key === selected)?.[1]

  return (
    <Card className="section-panel catalog-panel">
      <CardHeader className="section-heading">
        <p className="eyebrow"><SlidersHorizontal aria-hidden="true" /> Sound design / {isPresets ? "Preset library" : "Production"}</p>
        <h1>{pages[page].title}</h1>
        <p className="section-description">{description}</p>
        {page === "maxforlive" && <a className="inline-link" href="https://www.ableton.com/en/live/max-for-live/">Max for Live on Ableton <ArrowUpRight aria-hidden="true" /></a>}
      </CardHeader>
      <CardContent className="catalog-body">
        {isPresets && (
          <div className="filter-toolbar">
            <p className="filter-label" id="filter-label">Filter by synth</p>
            <nav className="filters" aria-labelledby="filter-label">
              {([["ALL", "All banks"], ...synths] as const).map(([key, label]) => {
                const count = key === "ALL" ? items.length : items.filter((item) => item.synth === key).length
                return (
                  <Button key={key} variant="outline" size="sm" className="filter-chip" asChild>
                    <Link
                      to={pageLink("presets", key)}
                      aria-current={key === selected ? "true" : undefined}
                      title={data.tooltips.find((tooltip) => tooltip.synth === key)?.tooltip}
                    >
                      {label} <span className="filter-count">({count})</span>
                    </Link>
                  </Button>
                )
              })}
            </nav>
          </div>
        )}
        <p className="result-count" role="status">{products.length} {isPresets ? "preset banks" : "products"}{selectedLabel && isPresets ? ` for ${selectedLabel}` : ""}</p>
        <div className="catalog-grid">
          {products.map(({ item, productName, synth }, index) => (
            <Card key={item.img} className="product-card">
              <img
                src={packImages[`../../img/${item.img}`]}
                alt={`${productName} product artwork`}
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
                className="product-art"
              />
              <CardContent className="product-details">
                {synth && <Badge variant="secondary">{synth}</Badge>}
                <h2>{productName}</h2>
              </CardContent>
              <CardFooter className="product-footer">
                <Button variant="outline" className="product-action" asChild>
                  <a href={`${storeUrl}/l/${item.code}`} aria-label={`View ${productName} on Gumroad`}>
                    View on Gumroad <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        {page === "libraries" && (
          <div className="catalog-demo">
            <h2>Sound library demo</h2>
            <iframe className="video-player" src="https://www.youtube.com/embed/JyS-DUehBeQ" loading="lazy"
              title="Sound library demo" allow="encrypted-media; picture-in-picture" allowFullScreen />
          </div>
        )}
        {extra && (
          <div className="catalog-demo">
            <h2>{extra.title}</h2>
            <img className="catalog-extra" src={extra.image} alt={extra.title} loading="lazy" decoding="async" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
