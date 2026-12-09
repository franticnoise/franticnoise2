import { useRef } from "react"
import { ArrowUpRight, AudioLines, ChevronDown, Globe2, SlidersHorizontal, Wrench } from "lucide-react"
import { Link } from "react-router-dom"
import logo from "../../img/newlogoFrantic.png"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { discogsArtistUrl, fidgetSpinnaUrl, pageLink, pages, spotifyArtistUrl, storeUrl, type Page } from "@/site"

const music = ["bandcamp", "videos", "soundcloud"] as const
const production = [
  "production-bible", "instrumentracks", "libraries", "templates", "maxforlive", "courses",
  "memberships", "tutorials", "calculator", "semitone",
] as const
const socials = [
  ["Instagram", "https://www.instagram.com/franticnoise"],
  ["YouTube", "https://www.youtube.com/hacerruido"],
  ["SoundCloud", "https://www.soundcloud.com/franticnoise"],
  ["Facebook", "https://www.facebook.com/franticnoise"],
  ["Twitch", "https://www.twitch.tv/franticnoise"],
  ["Discord", "https://discord.gg/mkzpR8NgxR"],
] as const

function SectionMenu({
  label, icon: Icon, links, externalLinks = [], page, focusContent,
}: {
  label: string
  icon: typeof AudioLines
  links: readonly Page[]
  externalLinks?: readonly { label: string; href: string }[]
  page: Page | null
  focusContent: () => void
}) {
  const pageAtOpen = useRef(page)

  return (
    <DropdownMenu onOpenChange={(open) => {
      if (open) pageAtOpen.current = page
    }}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="nav-control" data-current={page !== null && links.includes(page)}>
          <Icon className="nav-icon" aria-hidden="true" />
          {label}
          <ChevronDown className="nav-chevron" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" collisionPadding={12} className="site-menu"
        onCloseAutoFocus={(event) => {
          if (pageAtOpen.current === page) return
          event.preventDefault()
          focusContent()
        }}
      >
        {links.map((link) => (
          <DropdownMenuItem key={link} asChild>
            <Link to={pageLink(link)} aria-current={page === link ? "page" : undefined}>
              {pages[link].title}
            </Link>
          </DropdownMenuItem>
        ))}
        {externalLinks.map(({ label, href }) => (
          <DropdownMenuItem key={href} asChild>
            <a href={href}>{label}<ArrowUpRight className="ml-auto" aria-hidden="true" /></a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function SiteHeader({ page, focusContent }: { page: Page | null; focusContent: () => void }) {
  return (
    <header className="site-header">
      <div className="site-width header-layout">
        <Link className="brand" to={pageLink("landing")} aria-label="Frantic Noise home">
          <img src={logo} alt="" width="572" height="572" />
          <span>
            <strong>Frantic Noise</strong>
            <small>Music / Sound design</small>
          </span>
        </Link>
        <div className="header-actions">
          <Button variant="outline" asChild>
            <a href={spotifyArtistUrl}>Spotify <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button variant="outline" asChild>
            <a href={storeUrl}>Gumroad <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <Button variant="ghost" className="nav-control" asChild>
            <Link to={pageLink("landing")} aria-current={page === "landing" ? "page" : undefined}>Home</Link>
          </Button>
          <SectionMenu label="Music" icon={AudioLines} links={music}
            externalLinks={[{ label: "Spotify", href: spotifyArtistUrl }, { label: "Discogs", href: discogsArtistUrl }]}
            page={page} focusContent={focusContent} />
          <Button variant="ghost" className="nav-control" asChild>
            <Link to={pageLink("presets")} aria-current={page === "presets" ? "page" : undefined}>
              <SlidersHorizontal className="nav-icon" aria-hidden="true" /> Presets
            </Link>
          </Button>
          <SectionMenu label="Production" icon={Wrench} links={production}
            externalLinks={[{ label: "Fidget Spinna", href: fidgetSpinnaUrl }]}
            page={page === "production-bible-reader" ? "production-bible" : page} focusContent={focusContent} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="nav-control">
                <Globe2 className="nav-icon" aria-hidden="true" /> Social
                <ChevronDown className="nav-chevron" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" collisionPadding={12} className="site-menu">
              {socials.map(([name, url]) => (
                <DropdownMenuItem key={name} asChild>
                  <a href={url}>{name}<ArrowUpRight className="ml-auto" aria-hidden="true" /></a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
    </header>
  )
}
