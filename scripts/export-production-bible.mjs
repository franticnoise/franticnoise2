import { rename, rm } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import { createServer } from "vite"

const root = fileURLToPath(new URL("../", import.meta.url))
const output = fileURLToPath(new URL("../src/assets/production-bible.pdf", import.meta.url))
const temporary = `${output}.tmp`
const server = await createServer({
  root,
  optimizeDeps: { entries: ["index.html"], include: ["react-markdown", "remark-gfm"] },
  server: { host: "127.0.0.1", port: 0 },
})
let browser

try {
  await server.listen()
  const address = server.httpServer.address()
  if (!address || typeof address === "string") throw new Error("Cannot find the local Vite port.")

  const origin = `http://127.0.0.1:${address.port}`
  browser = await chromium.launch(process.env.BOOK_PDF_BROWSER ? { channel: process.env.BOOK_PDF_BROWSER } : {})
  const page = await browser.newPage({ reducedMotion: "reduce" })
  await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort())
  await page.emulateMedia({ media: "print" })
  await page.goto(`${origin}/?page=production-bible-reader&print=1`)
  await page.locator(".reader-chapter").first().waitFor()
  const figures = await page.locator(".reader-chapter img").evaluateAll(async images => {
    await Promise.all(images.map(image => image.decode()))
    return images.length
  })
  const missing = await page.locator(".reader-missing-image").allTextContents()
  if (missing.length) throw new Error(missing.join("\n"))
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: temporary, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })
  await rename(temporary, output)
  console.log(`Exported Production Bible to ${output} (${figures} figures).`)
} finally {
  await browser?.close()
  await server.close()
  await rm(temporary, { force: true })
}
