import Blog_Data from './assets/blog_data'

export const SITE_URL = 'https://davidvu.ca'

const SHARE_IMAGE = '/share.jpg'

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#david`,
  name: 'David Vu',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${SHARE_IMAGE}`,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Toronto' },
  sameAs: ['https://github.com/Davidvu1', 'https://www.linkedin.com/in/vudavid2/'],
}

const pages = {
  '/': {
    title: 'David Vu | Software Engineer, University of Toronto',
    description:
      'David Vu is a 3rd year computer science student at the University of Toronto interested in distributed systems, with software internships at IBM, CIBC and Sendo Farm.',
    image: SHARE_IMAGE,
    largeImage: true,
    type: 'website',
    jsonLd: [
      { '@type': 'WebSite', name: 'David Vu', url: `${SITE_URL}/` },
      person,
    ],
  },
  '/blog': {
    title: 'YapSection, a blog by David Vu',
    description:
      'Posts by David Vu about learning things in tech, like NATS, and things outside of it, like competitive Overwatch.',
    image: SHARE_IMAGE,
    largeImage: true,
    type: 'website',
  },
}

Blog_Data.forEach((post) => {
  const description = post.b_excerpt.trim()
  const date = new Date(`${post.b_date} UTC`)
  const published = Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10)
  // Vite inlines very small images, and those can't be used as a share image
  const image = post.b_image?.startsWith('/') ? post.b_image : SHARE_IMAGE

  pages[`/blog/${post.b_slug}`] = {
    title: `${post.b_title} | David Vu`,
    description,
    image,
    type: 'article',
    published,
    jsonLd: [
      {
        '@type': 'BlogPosting',
        headline: post.b_title,
        description,
        datePublished: published,
        image: `${SITE_URL}${image}`,
        author: person,
      },
    ],
  }
})

const notFound = {
  title: 'Page not found | David Vu',
  description: 'This page does not exist.',
}

export const routes = Object.keys(pages)

export const getPageMeta = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages[path] ? { ...pages[path], url: `${SITE_URL}${path}` } : notFound
}
