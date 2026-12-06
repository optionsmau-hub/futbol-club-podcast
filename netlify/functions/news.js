// Agrega titulares de futbol desde RSS publicos (BBC Sport, ESPN, Marca)
// y los clasifica en "fichajes" o "general" por palabras clave en el
// titulo. Devuelve solo titulo + link + fuente + fecha: nunca el cuerpo de
// la nota, para no reproducir contenido de terceros, al estilo de
// cualquier agregador de RSS.
//
// No requiere API key. Si una fuente falla (feed caido, timeout), se
// omite y se sigue con las demas.

import { XMLParser } from 'fast-xml-parser'

const FEEDS = [
  { source: 'BBC Sport', url: 'http://feeds.bbci.co.uk/sport/football/rss.xml' },
  { source: 'ESPN', url: 'https://www.espn.com/espn/rss/soccer/news' },
  { source: 'Marca', url: 'https://e00-marca.uecdn.es/rss/futbol/portada.xml' },
]

const TRANSFER_KEYWORDS = [
  'transfer', 'signs', 'signing', 'sign for', 'loan', 'move to', 'deal',
  'fichaje', 'traspaso', 'cede', 'firma', 'ficha',
]

function categorize(title) {
  const lower = title.toLowerCase()
  return TRANSFER_KEYWORDS.some((kw) => lower.includes(kw)) ? 'fichajes' : 'general'
}

const parser = new XMLParser({ ignoreAttributes: false })

async function fetchFeed({ source, url }) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; FutbolClubPodcastBot/1.0)' },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`${source} respondio ${res.status}`)
  const xml = await res.text()
  const parsed = parser.parse(xml)
  const items = parsed?.rss?.channel?.item ?? []
  const list = Array.isArray(items) ? items : [items]

  return list.slice(0, 8).map((item) => ({
    title: typeof item.title === 'string' ? item.title : item.title?.['#text'] ?? '',
    link: typeof item.link === 'string' ? item.link : item.link?.['#text'] ?? '',
    pubDate: item.pubDate ?? null,
    source,
    category: categorize(typeof item.title === 'string' ? item.title : ''),
  }))
}

export default async () => {
  const results = await Promise.allSettled(FEEDS.map(fetchFeed))

  const headlines = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)
    .filter((item) => item.title && item.link)
    .sort((a, b) => new Date(b.pubDate ?? 0) - new Date(a.pubDate ?? 0))
    .slice(0, 20)

  return Response.json(
    { headlines },
    { headers: { 'Cache-Control': 'public, max-age=600, stale-while-revalidate=1800' } },
  )
}
