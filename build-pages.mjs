// GitHub Pages serves one static HTML document per portfolio route.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'

const origin = 'https://waldemarhansson.com'
const template = readFileSync('dist/index.html', 'utf8')
const person = {
  '@type': 'Person', '@id': origin + '/#waldemar', name: 'Waldemar Hansson',
  url: origin + '/', jobTitle: ['Filmmaker', 'Director', 'Photographer'],
  workLocation: { '@type': 'City', name: 'Stockholm' },
  sameAs: ['https://www.instagram.com/waldemarhansson/']
}
const website = {
  '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/',
  name: person.name, inLanguage: 'en', author: { '@id': person['@id'] }
}
const pages = [
  {
    path: '/', title: 'Waldemar Hansson — Filmmaker & Photographer',
    description: 'Stockholm-based filmmaker and photographer Waldemar Hansson directs documentaries and commercials, combining interviews with dramatised scenes.',
    image: 'kentaro.jpg', source: 'video-posters/kentaro.jpg',
    alt: 'Close-up from Kentaro – Diary of a Broken Heart',
    type: 'WebPage'
  },
  {
    path: '/film/', title: 'Documentary & Commercial Films — Waldemar Hansson',
    description: 'Watch films by Stockholm-based director Waldemar Hansson, including ARK True Stories with Josefin Hellgren and campaigns for Memira, Berluti and Svenska Spel.',
    image: 'ark-true-stories.jpg', source: 'thumb-2.jpg',
    alt: 'Josefin Hellgren at sunset in ARK True Stories', type: 'CollectionPage'
  },
  {
    path: '/stills/', title: 'Photography — Waldemar Hansson | Stockholm',
    description: 'Explore portraits, fashion, sports and commercial photography by Waldemar Hansson, a photographer and filmmaker based in Stockholm.',
    image: 'runner.jpg', source: 'optimized/93f4278de462-1422.jpg',
    alt: 'Runner leaping between rocks at dusk', type: 'ImageGallery'
  }
]
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
mkdirSync('dist/share', {recursive:true})
// Render the reel outside React. The browser selects one source and owns playback.
const reel = `<section id="section0" class="firstVideo">
  <video autoplay muted loop playsinline preload="auto" class="video-element" aria-label="Waldemar Hansson showreel">
    <source media="(max-width: 767.98px)" src="https://vz-4ed57984-317.b-cdn.net/4f56d099-b80a-475e-9d87-b702da59c448/play_1080p.mp4" type="video/mp4">
    <source src="https://vz-4ed57984-317.b-cdn.net/1ced6082-f097-4cde-9b21-5cf9f3b29764/play_1080p.mp4" type="video/mp4">
  </video>
</section>`
for (const page of pages) {
  const {path, title, description, image, source, alt, type} = page
  const url = origin + path
  const photo = origin + '/share/' + image
  copyFileSync('src/assets/' + source, 'dist/share/' + image)
  const data = {'@context':'https://schema.org', '@graph':[person, website, {
    '@type':type, '@id':url+'#page', url, name:title, description, image:photo,
    isPartOf:{'@id':website['@id']}, author:{'@id':person['@id']}, inLanguage:'en'
  }]}
  const meta = {
    description, 'og:type':'website', 'og:title':title, 'og:site_name':person.name,
    'og:url':url, 'og:description':description, 'og:image':photo, 'og:image:alt':alt,
    'twitter:card':'summary_large_image', 'twitter:image':photo, 'twitter:image:alt':alt
  }
  const head = [
    ...(path === '/' ? ['<link rel="preconnect" href="https://vz-4ed57984-317.b-cdn.net">'] : []),
    '<title>'+escape(title)+'</title>',
    '<link rel="canonical" href="'+url+'">',
    ...Object.entries(meta).map(([k,v]) => '<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+escape(v)+'">'),
    '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>'
  ].join('\n  ')
  const fallback = `<style>@keyframes showIntro{from{opacity:0}to{opacity:1}} #root>main.portfolio-intro{animation:showIntro .15s .45s backwards}</style><main class="portfolio-intro" style="color:white;margin:6vw;max-width:42rem;font:1rem/1.5 sans-serif">
    <h1>${escape(title)}</h1><p>${escape(description)}</p>
    <nav><a style="color:inherit" href="/">Home</a> · <a style="color:inherit" href="/film/">Film</a> · <a style="color:inherit" href="/stills/">Stills</a></nav>
    <noscript><p>Enable JavaScript to view the full portfolio.</p></noscript>
    <p><a style="color:inherit" href="mailto:info@waldemarhansson.com">info@waldemarhansson.com</a></p>
  </main>`
  if (!template.includes('<div id="root"></div>') || !template.includes('<title>')) throw Error('Check HTML template')
  mkdirSync('dist'+path, {recursive:true})
  writeFileSync('dist'+path+'index.html', template.replace(/<title>.*?<\/title>/,head)
    .replace('<div id="root"></div>', (path === '/' ? reel : '')+'<div id="root">'+fallback+'</div>'))
}
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(({path})=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n')
