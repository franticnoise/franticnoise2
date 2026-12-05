import { BookOpen, Download } from "lucide-react"
import { Link } from "react-router-dom"
import cover from "@/assets/production-bible-cover.png"
import bookPdf from "@/assets/production-bible.pdf?url"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { pageLink, pages } from "@/site"

export function ProductionBible() {
  return (
    <Card className="hero-panel">
      <CardContent className="hero-content">
        <p className="eyebrow"><BookOpen aria-hidden="true" /> Production / Frantic Noise</p>
        <Badge variant="secondary" className="hero-badge">Working draft</Badge>
        <h1>{pages["production-bible"].title}</h1>
        <p className="hero-description">
          This book grew out of the workshops I started organizing in 2006 and the lessons I picked up from
          other instructors and artists along the way. It covers rhythm, sampling, sound design, mixing,
          and how to get an idea down in Ableton Live before it disappears.
        </p>
        <section className="book-edition" aria-labelledby="digital-edition">
          <h2 id="digital-edition">Free digital edition</h2>
          <p>Read the working draft in your browser or take it offline as a PDF. No signup needed.</p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link to={pageLink("production-bible-reader")}><BookOpen aria-hidden="true" /> Read online</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={bookPdf} download="Frantic Noise - Production Bible - Draft.pdf">
                <Download aria-hidden="true" /> Download free PDF
              </a>
            </Button>
          </div>
        </section>
        <section className="book-edition" aria-labelledby="hardcover-edition">
          <div className="book-edition-heading">
            <h2 id="hardcover-edition">Hardcover</h2>
            <Badge variant="outline">Coming soon</Badge>
          </div>
          <p>A printed edition is planned. Orders aren’t open yet.</p>
        </section>
      </CardContent>
      <div className="hero-art book-cover">
        <img src={cover} width="596" height="842" alt="The draft’s Student’s Book cover with an audio waveform" />
      </div>
    </Card>
  )
}
