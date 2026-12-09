export const storeUrl = "https://franticnoise.gumroad.com"
export const releaseUrl = "https://pleiadianrecords.bandcamp.com/album/ruminative"
export const spotifyArtistUrl = "https://open.spotify.com/intl-es/artist/3HH7JaVMNY6xpoL3hriQeI"
export const discogsArtistUrl = "https://www.discogs.com/es/artist/394081-Frantic-Noise"
export const fidgetSpinnaUrl = "https://fidget-spinna.vercel.app/"

export const pages = {
  landing: { title: "Home" },
  bandcamp: { title: "Released Music" },
  videos: { title: "Party Videos" },
  soundcloud: { title: "SoundCloud Mixes" },
  presets: { title: "Synth Presets" },
  instrumentracks: { title: "Instrument Racks" },
  libraries: { title: "Libraries & Wavetables" },
  templates: { title: "Remix Packs & Templates" },
  maxforlive: { title: "Max for Live Devices" },
  courses: { title: "Courses & Webinars" },
  memberships: { title: "Monthly Memberships" },
  tutorials: { title: "Music Tutorials" },
  "production-bible": { title: "Production Bible" },
  "production-bible-reader": { title: "Read Production Bible" },
  calculator: { title: "BPM Calculator" },
  semitone: { title: "Semitone Calculator" },
}

export type Page = keyof typeof pages

export function isPage(value: string): value is Page {
  return Object.hasOwn(pages, value)
}

export function pageLink(page: Page, type?: string) {
  const query = new URLSearchParams()
  if (page !== "landing") query.set("page", page)
  if (type) query.set("type", type)
  return { pathname: "/", search: query.toString() }
}
