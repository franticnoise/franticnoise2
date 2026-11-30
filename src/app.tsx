import { useCallback, useEffect, useRef } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { LiveBackground } from "@/components/live-background"
import { SiteHeader } from "@/components/site-header"
import { Catalog, isCatalogPage } from "@/components/catalog"
import { Home, isMediaPage, MediaGallery, SemitoneCalculator, TempoCalculator } from "@/components/pages"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { isPage, pageLink, pages, type Page } from "@/site"

function PageContent({ page, filter }: { page: Page | null; filter: string | null }) {
  if (page === null) {
    return (
      <Card className="section-panel">
        <CardHeader className="section-heading"><h1>Page not found</h1></CardHeader>
        <CardContent><Button asChild><Link to={pageLink("landing")}>Back to home</Link></Button></CardContent>
      </Card>
    )
  }
  if (isCatalogPage(page)) return <Catalog page={page} filter={filter} />
  if (isMediaPage(page)) return <MediaGallery page={page} />
  if (page === "calculator") return <TempoCalculator />
  if (page === "semitone") return <SemitoneCalculator />
  return <Home />
}

export function App() {
  const [query] = useSearchParams()
  const section = query.get("page") || "landing"
  const page = isPage(section) ? section : null
  const main = useRef<HTMLElement>(null)
  const previous = useRef(section)
  const focusContent = useCallback(() => main.current?.focus({ preventScroll: true }), [])

  useEffect(() => {
    document.title = page && page !== "landing" ? `${pages[page].title} | Frantic Noise` : "Frantic Noise"
    if (previous.current === section) return
    previous.current = section
    window.scrollTo(0, 0)
    focusContent()
  }, [focusContent, page, section])

  return (
    <>
      <LiveBackground />
      <div className="site-shell">
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader page={page} focusContent={focusContent} />
        <main className="site-width site-main" id="main" ref={main} tabIndex={-1}>
          <PageContent key={section} page={page} filter={query.get("type")} />
        </main>
        <footer className="site-width site-footer"><strong>Frantic Noise</strong><span>Music & sound design</span></footer>
      </div>
    </>
  )
}
