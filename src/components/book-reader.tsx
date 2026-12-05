import { useEffect } from "react"
import { ArrowLeft, Download } from "lucide-react"
import Markdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Link } from "react-router-dom"
import bookPdf from "@/assets/production-bible.pdf?url"
import manuscript from "@/content/production-bible.md?raw"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { pageLink } from "@/site"
import "./book-reader.css"

const images = import.meta.glob<string>("../content/production-bible-images/*.{jpg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
})

const [titleBlock, ...chapterBlocks] = manuscript.trim().split(/^## /m)
if (!titleBlock?.startsWith("# ") || chapterBlocks.length === 0) {
  throw new Error("Production Bible needs a title and at least one chapter heading.")
}
const title = titleBlock.slice(2).trim()
const chapters = chapterBlocks.map(block => {
  const [heading = "", ...lines] = block.split("\n")
  const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  if (!id) throw new Error(`Invalid Production Bible chapter heading: ${heading}`)
  return { heading, id, body: lines.join("\n").trim() }
})
if (new Set(chapters.map(chapter => chapter.id)).size !== chapters.length) {
  throw new Error("Production Bible chapter headings must have unique anchors.")
}

export default function BookReader({ printBook }: { printBook: boolean }) {
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <article className="book-reader">
      <header className="reader-header">
        <Link className="inline-link reader-controls" to={pageLink("production-bible")}><ArrowLeft aria-hidden="true" /> Back to the book page</Link>
        <p className="eyebrow">Frantic Noise / Production workshop</p>
        <Badge variant="secondary">Working draft</Badge>
        <h1>{title}</h1>
        <p>A workshop guide to making electronic music, from the first sound to a finished track.</p>
        <Button className="reader-controls" asChild variant="outline">
          <a href={bookPdf} download="Frantic Noise - Production Bible - Draft.pdf"><Download aria-hidden="true" /> Download free PDF</a>
        </Button>
      </header>
      <div className="reader-layout">
        <nav id="book-contents" className="reader-contents" aria-labelledby="book-contents-title" tabIndex={-1}>
          <h2 id="book-contents-title">Contents</h2>
          <ul>
            {chapters.map(({ id, heading }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}
          </ul>
        </nav>
        <div className="reader-text">
          {chapters.map(({ id, heading, body }) => (
            <section key={id} id={id} className="reader-chapter" aria-labelledby={`${id}-title`} tabIndex={-1}>
              <h2 id={`${id}-title`}>{heading}</h2>
              <Markdown remarkPlugins={[remarkGfm]} skipHtml components={{
                img: ({ src, alt }) => {
                  const url = src?.startsWith("./production-bible-images/") ? images[`../content/${src.slice(2)}`] : undefined
                  if (!url) return <span className="reader-missing-image" role="status">Image unavailable: {alt || src}</span>
                  return <img src={url} alt={alt || ""} loading={printBook ? "eager" : "lazy"} />
                },
                table: ({ children }) => <div className="reader-table"><table>{children}</table></div>,
              }}>{body}</Markdown>
              <a className="inline-link reader-controls reader-return" href="#book-contents">Back to contents ↑</a>
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
