type Credit = {
  title: string
  artist: string
  release?: string
  label: string
  year: number
  url: string
} & (
  | { platform: "Bandcamp"; embed: { kind: "album" | "track"; id: number } }
  | { platform: "MusicBrainz" | "SoundCloud" | "Spotify"; embed?: never }
)

export const franticNoiseTrackCredits: readonly Credit[] = [
  {
    title: "432 Hz", artist: "Extraterrestrial & Frantic Noise", release: "The 7th Sister", label: "Pleiadian Records", year: 2026,
    url: "https://pleiadianrecords.bandcamp.com/track/extraterrestrial-frantic-noise-432-hz", platform: "Bandcamp", embed: { kind: "track", id: 2772070561 },
  },
  {
    title: "Voices", artist: "Frantic Noise", release: "Unknown Dosage", label: "Namo Records", year: 2026,
    url: "https://namorecords.bandcamp.com/track/frantic-noise-voices", platform: "Bandcamp", embed: { kind: "track", id: 2535022231 },
  },
  {
    title: "Insomnia", artist: "Frantic Noise", release: "Unknown Dosage", label: "Namo Records", year: 2026,
    url: "https://namorecords.bandcamp.com/track/frantic-noise-insomnia", platform: "Bandcamp", embed: { kind: "track", id: 3311133779 },
  },
  {
    title: "Supernovae", artist: "Frantic Noise & Audioscream", release: "Star Beings 3", label: "Pleiadian Records", year: 2023,
    url: "https://pleiadianrecords.bandcamp.com/track/supernovae", platform: "Bandcamp", embed: { kind: "track", id: 1485817153 },
  },
  {
    title: "Mental Nebula", artist: "Frantic Noise & Audiopathik", release: "Star Beings 3", label: "Pleiadian Records", year: 2023,
    url: "https://pleiadianrecords.bandcamp.com/track/mental-nebula", platform: "Bandcamp", embed: { kind: "track", id: 2228611279 },
  },
  {
    title: "2Step Hitech", artist: "Virtuanoise & Frantic Noise", release: "Together To Get There", label: "Azimov Records", year: 2022,
    url: "https://azimovrecords.bandcamp.com/track/2step-hitech", platform: "Bandcamp", embed: { kind: "track", id: 4118174687 },
  },
  {
    title: "Nasa V2", artist: "Frantic Noise", release: "Spirit Gust", label: "Lyserjunks Productions", year: 2021,
    url: "https://lyserjunksproductions.bandcamp.com/track/cd201-frantic-noise-nasa-v2-163-bpm", platform: "Bandcamp", embed: { kind: "track", id: 474379988 },
  },
  {
    title: "People are Strange", artist: "SEV feat. Frantic Noise", release: "Reborn", label: "Isotropic Sounds Records", year: 2021,
    url: "https://isotropicsoundsrecords.bandcamp.com/track/people-are-strange-frantic-noise-rmx", platform: "Bandcamp", embed: { kind: "track", id: 959929481 },
  },
  {
    title: "Master Psykedelia", artist: "SEV feat. Frantic Noise", release: "Reborn", label: "Isotropic Sounds Records", year: 2021,
    url: "https://isotropicsoundsrecords.bandcamp.com/track/master-psykedelia-feat-frantic-noise", platform: "Bandcamp", embed: { kind: "track", id: 544746429 },
  },
  {
    title: "Sidereal", artist: "Quantum Mechanica & Frantic Noise", release: "Star Beings 2", label: "Pleiadian Records", year: 2020,
    url: "https://pleiadianrecords.bandcamp.com/track/sidereal", platform: "Bandcamp", embed: { kind: "track", id: 1524054793 },
  },
  {
    title: "Alien Devices", artist: "Tyamat & Frantic Noise", release: "Cosmic Encounters I", label: "Tyamat", year: 2020,
    url: "https://tyamat.bandcamp.com/track/tyamat-frantic-noise-alien-devices-175-bpm", platform: "Bandcamp", embed: { kind: "track", id: 3982376202 },
  },
  {
    title: "Cachorros do Mangue", artist: "Kayros & Frantic Noise & Alpscore", release: "Milkshake Overdose", label: "Black Out Records", year: 2019,
    url: "https://blackoutrec.bandcamp.com/track/cachorros-do-mangue-174", platform: "Bandcamp", embed: { kind: "track", id: 3767815889 },
  },
  {
    title: "Golden Brown", artist: "Frantic Noise & The Pan Piper", release: "Lankavatara Sutra", label: "Atman Records", year: 2018,
    url: "https://atman-records.bandcamp.com/track/frantic-noise-the-pan-piper-golden-brown", platform: "Bandcamp", embed: { kind: "track", id: 3942952321 },
  },
  {
    title: "Psychedelic Trance", artist: "Frantic Noise & Orestis (feat. Silly Twit)", release: "Up Psy Down", label: "Sonic Loom", year: 2017,
    url: "https://sonicloom.bandcamp.com/track/psychedelic-trance", platform: "Bandcamp", embed: { kind: "track", id: 4091147648 },
  },
  {
    title: "Forgotten Language", artist: "Frantic Noise", release: "Dinner for Freaks", label: "Freak Records", year: 2015,
    url: "https://freakrecords.bandcamp.com/track/forgotten-language", platform: "Bandcamp", embed: { kind: "track", id: 1257691047 },
  },
  {
    title: "My First Memory", artist: "Frantic Noise vs. Will O' Wisp", release: "From Psycrowdelica With Love", label: "Psycrowdelica", year: 2014,
    url: "https://psycrowdelica.bandcamp.com/track/my-first-memory-151", platform: "Bandcamp", embed: { kind: "track", id: 2536517793 },
  },
  {
    title: "Goa Spirit", artist: "Frantic Noise", release: "Leisha", label: "Omveda Records", year: 2010,
    url: "https://omvedarecords.bandcamp.com/track/frantic-noise-goa-spirit-2", platform: "Bandcamp", embed: { kind: "track", id: 1391243493 },
  },
  {
    title: "The Premise of the Show", artist: "Frantic Noise", release: "Never Ends", label: "Kamino Records", year: 2009,
    url: "https://franticnoise.bandcamp.com/track/the-premise-of-the-show", platform: "Bandcamp", embed: { kind: "track", id: 2187942622 },
  },
  {
    title: "Melting Pot", artist: "Karash & Frantic Noise", release: "Remedy", label: "Urban Antidote Records", year: 2009,
    url: "https://urbanantidoterecords.bandcamp.com/track/karash-frantic-noise-melting-pot", platform: "Bandcamp", embed: { kind: "track", id: 1212706440 },
  },
  {
    title: "Zen Skies", artist: "Frantic Noise & Sattwa", release: "Remedy", label: "Urban Antidote Records", year: 2009,
    url: "https://urbanantidoterecords.bandcamp.com/track/frantic-noise-sattwa-zen-skies", platform: "Bandcamp", embed: { kind: "track", id: 437029354 },
  },
  {
    title: "Conciencia Forest", artist: "Frantic Noise", release: "The Void: Disintegration", label: "Dark Prisma Records", year: 2008,
    url: "https://darkprisma.bandcamp.com/track/frantic-noise-conciencia-forest", platform: "Bandcamp", embed: { kind: "track", id: 526029524 },
  },
  {
    title: "Charlie Box", artist: "Frantic Noise", release: "Dropland", label: "Kagdila Records", year: 2008,
    url: "https://beatspace-kagdila.bandcamp.com/track/frantic-noise-charlie-box", platform: "Bandcamp", embed: { kind: "track", id: 3834463045 },
  },
  {
    title: "Blues Brothers (Twist Remix)", artist: "Frantic Noise", release: "Amalgama", label: "Dark Prisma Records", year: 2005,
    url: "https://open.spotify.com/track/6DWipUbBvoTXTjf42rMVWN", platform: "Spotify",
  },
  {
    title: "Balada Hardtrance", artist: "Frantic Noise & Pragmatix", release: "Amalgama", label: "Dark Prisma Records", year: 2005,
    url: "https://open.spotify.com/track/7oXmrGSUBiDpa7kCBqjMUt", platform: "Spotify",
  },
]

export const projectCredits: readonly { name: string; credits: readonly Credit[] }[] = [
  {
    name: "Megalopsy",
    credits: [
      {
        title: "The Abstract Machine", artist: "Megalopsy", label: "Trishula Records", year: 2005,
        url: "https://megalopsy.bandcamp.com/album/the-abstract-machine", platform: "Bandcamp", embed: { kind: "album", id: 2374128084 },
      },
      {
        title: "Zactltopsitl", artist: "Megalopsy", release: "Ignis Fatuus", label: "Trishula Records", year: 2004,
        url: "https://beatspace-trishula.bandcamp.com/track/megalopsy-zactltopsitl", platform: "Bandcamp", embed: { kind: "track", id: 1638561675 },
      },
      {
        title: "Zalig", artist: "Megalopsy", release: "On The Right Path", label: "Psylife Records", year: 2007,
        url: "https://psylife.bandcamp.com/track/zalig", platform: "Bandcamp", embed: { kind: "track", id: 3076396806 },
      },
      {
        title: "Melting Ink", artist: "Megalopsy", release: "Psycrowdelica (Home Edition Psycrowded)", label: "Mindwaves Music", year: 2008,
        url: "https://open.spotify.com/track/4kccXAojn1udaLBaQh7pR9", platform: "Spotify",
      },
      {
        title: "Maleficio - Original Mix", artist: "Megalopsy", release: "Knowledge of Darkology", label: "Plutonic Records", year: 2007,
        url: "https://open.spotify.com/track/54J1EfHlhSE0xRKPe33q3m", platform: "Spotify",
      },
      {
        title: "Derrames", artist: "Megalopsy", release: "Forest Frequencies", label: "Lost Theory Records", year: 2009,
        url: "https://losttheoryrecords.bandcamp.com/track/megalopsy-derrames", platform: "Bandcamp", embed: { kind: "track", id: 1909535001 },
      },
      {
        title: "Der Verloren Ziel", artist: "Megalopsy", release: "Sanaton Audio Trips #6", label: "Sanaton Records", year: 2012,
        url: "https://musicbrainz.org/release/6081725e-c50b-4cf3-be67-a0851f3f8c06", platform: "MusicBrainz",
      },
      {
        title: "Zasas (Rmx)", artist: "Megalopsy", release: "From Psycrowdelica With Love", label: "Psycrowdelica", year: 2014,
        url: "https://psycrowdelica.bandcamp.com/track/zasas-rmx-150", platform: "Bandcamp", embed: { kind: "track", id: 3511832620 },
      },
      {
        title: "Megalupis", artist: "Megalopsy", release: "Amalgama", label: "Dark Prisma Records", year: 2005,
        url: "https://open.spotify.com/track/6S76nzpcjDtbtJxXm3QFdi", platform: "Spotify",
      },
    ],
  },
  {
    name: "Fractal Gauchos",
    credits: [
      {
        title: "Tanetsveta", artist: "Psykovsky, Kashyyyk & Fractal Gauchos", release: "Tanetsveta", label: "Tantrumm Records", year: 2010,
        url: "https://soundcloud.com/fractalgauchos/psykovsky-kashyyyk-and-fractal", platform: "SoundCloud",
      },
      {
        title: "El Fua", artist: "Fractal Gauchos & Arcek", release: "Traversable Wormholes", label: "Fractal Nebula Records", year: 2017,
        url: "https://fractalnebularecords.bandcamp.com/track/fractal-gauchos-vs-arcek-el-fua-158", platform: "Bandcamp", embed: { kind: "track", id: 1700980954 },
      },
      {
        title: "The Southcoast Drifters", artist: "Quantum Mechanica & Fractal Gauchos", release: "T.R.A", label: "Dark Prisma Records", year: 2019,
        url: "https://beatspacedarkprisma.bandcamp.com/track/the-southcoast-drifters", platform: "Bandcamp", embed: { kind: "track", id: 154967772 },
      },
    ],
  },
  {
    name: "Marauders",
    credits: [
      {
        title: "OMG", artist: "Marauders & Audiopathik", release: "Star Beings 2", label: "Pleiadian Records", year: 2020,
        url: "https://pleiadianrecords.bandcamp.com/track/omg", platform: "Bandcamp", embed: { kind: "track", id: 1041509840 },
      },
      {
        title: "Thoughts Into Music", artist: "Marauders", release: "Unknown Dosage", label: "Namo Records", year: 2026,
        url: "https://namorecords.bandcamp.com/track/marauders-8-thoughts-into-music", platform: "Bandcamp", embed: { kind: "track", id: 2581852156 },
      },
    ],
  },
]
