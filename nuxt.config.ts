import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://espresso-the-cafe.vercel.app'
const SITE_TITLE = 'Espresso, The Cafe | SE Division Coffee Bar'
const SITE_DESCRIPTION =
  'Espresso roasts washed Colombian coffee every Tuesday on SE Division and pulls 18g shots on a Linea PB. Sourdough croissants leave the oven at 6:30 AM.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: SITE_TITLE,
      meta: [
        { name: 'description', content: SITE_DESCRIPTION },
        { name: 'theme-color', content: '#14100E' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Espresso, The Cafe' },
        { property: 'og:url', content: `${SITE_URL}/` },
        { property: 'og:title', content: SITE_TITLE },
        { property: 'og:description', content: SITE_DESCRIPTION },
        { property: 'og:image', content: `${SITE_URL}/images/hero-cafe.jpg` },
        { property: 'og:image:width', content: '1344' },
        { property: 'og:image:height', content: '756' },
        {
          property: 'og:image:alt',
          content: 'Cortado in a glass and double espresso in stoneware on a travertine bar counter',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: SITE_TITLE },
        { name: 'twitter:description', content: SITE_DESCRIPTION },
        { name: 'twitter:image', content: `${SITE_URL}/images/hero-cafe.jpg` },
      ],
      link: [
        { rel: 'canonical', href: `${SITE_URL}/` },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
})
