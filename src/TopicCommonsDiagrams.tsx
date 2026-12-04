import { useState } from 'react'
import { Image, ExternalLink, Search, LoaderCircle, AlertCircle } from 'lucide-react'

type CommonsImage = {
  title: string
  thumb: string
  page: string
  license: string
  licenseUrl: string
  artist: string
}

type CommonsApiPage = {
  title?: string
  imageinfo?: Array<{
    thumburl?: string
    url?: string
    descriptionurl?: string
    extmetadata?: Record<string, { value?: string }>
  }>
}

const clean = (value = '') => value.replace(/<[^>]*>/g, ' ').replace(/&#039;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

const reusableLicense = (license: string) => {
  const value = license.toLowerCase()
  return value.includes('public domain') || value === 'cc0' || /^cc by(-sa)?( |$)/.test(value) || value.includes('gnu free documentation') || value.includes('free art license')
}

export default function TopicCommonsDiagrams({ topic }: { topic: string }) {
  const [images, setImages] = useState<CommonsImage[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')

  const findDiagrams = async () => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        action: 'query',
        format: 'json',
        origin: '*',
        generator: 'search',
        gsrsearch: `filetype:bitmap "${topic}" diagram`,
        gsrnamespace: '6',
        gsrlimit: '12',
        prop: 'imageinfo',
        iiprop: 'url|extmetadata',
        iiurlwidth: '1100'
      })
      const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`)
      if (!response.ok) throw new Error('Wikimedia Commons could not be reached. Please try again.')
      const data = await response.json() as { query?: { pages?: Record<string, CommonsApiPage> } }
      const found = Object.values(data.query?.pages ?? {}).flatMap(page => {
        const info = page.imageinfo?.[0]
        const meta = info?.extmetadata ?? {}
        const license = clean(meta.LicenseShortName?.value ?? '')
        const thumb = info?.thumburl ?? info?.url
        if (!thumb || !info?.descriptionurl || !reusableLicense(license)) return []
        return [{
          title: (page.title ?? '').replace(/^File:/, ''),
          thumb,
          page: info.descriptionurl,
          license,
          licenseUrl: meta.LicenseUrl?.value ?? info.descriptionurl,
          artist: clean(meta.Artist?.value ?? meta.Credit?.value ?? 'Creator not listed')
        }]
      }).slice(0, 6)
      setImages(found)
      setSearched(true)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to search Wikimedia Commons right now.')
    } finally {
      setLoading(false)
    }
  }

  return <section className="commons-diagrams">
    <div className="commons-diagrams-head">
      <div className="commons-diagrams-title"><Image size={17}/><div><b>Reference diagrams</b><small>Find reusable educational images from Wikimedia Commons</small></div></div>
      <button type="button" onClick={findDiagrams} disabled={loading}>
        {loading ? <LoaderCircle size={15} className="commons-spin"/> : <Search size={15}/>}
        {loading ? 'Searching…' : searched ? 'Search again' : 'Find diagrams'}
      </button>
    </div>
    {error && <p className="commons-diagrams-message"><AlertCircle size={15}/>{error}</p>}
    {searched && !error && images.length === 0 && <p className="commons-diagrams-message">No suitable openly licensed diagram was found for this topic. Try a broader search on Wikimedia Commons.</p>}
    {images.length > 0 && <div className="commons-diagrams-grid">{images.map((item, index) => <article key={item.page + index}>
      <a className="commons-diagram-image" href={item.page} target="_blank" rel="noopener noreferrer"><img src={item.thumb} loading="lazy" alt={item.title}/><span><ExternalLink size={13}/> View source</span></a>
      <div className="commons-diagram-credit"><b>{item.title}</b><small>Creator: {item.artist}</small><small>License: <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{item.license}</a></small></div>
    </article>)}</div>}
    <p className="commons-diagrams-foot">Only images with recognised reuse licences are shown. Check the source page for the full licence terms and attribution before reusing or redistributing an image.</p>
  </section>
}
