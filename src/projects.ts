export const img = (seed: string, w = 1600, h = 1100) => `https://picsum.photos/seed/${seed}/${w}/${h}`

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=2000`

// shortcut: galleries are picsum placeholders, swap in real screenshots per project.
const gallery = (id: string) => [1, 2, 3, 4].map((n) => img(`${id}-${n}`, 1400, 1000))

// Menu and hero buttons. Ids match the section ids on the home page.
export const sections = [
  { id: 'home', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'skills', title: 'Skills' },
  { id: 'work', title: 'Work' },
  { id: 'contact', title: 'Contact' },
]

export type Project = { id: string; title: string; stack: string; intro: string; hero: string; github: string; live?: string; gallery: string[] }

// Exactly three: the home page's layered section has three slots. The first is the large featured tile.
export const projects: Project[] = [
  { id: 'neighbour-andy', title: 'Neighbour Andy', stack: 'React · Node.js · Sanity CMS · Shopify',
    intro: 'A website for the band Neighbour Andy, built with React, Node.js, Sanity CMS, and Shopify.',
    hero: img('neighbour-andy', 1600, 1600), github: 'https://github.com/joshsig/neighbour-andy-website', live: 'https://neighbourandy.com', gallery: gallery('andy') },
  { id: 'pebble-beach-crafts', title: 'Pebble Beach Crafts', stack: 'Next.js · TypeScript · PostgreSQL · Cloudinary · Prisma',
    intro: 'A full-stack e-commerce solution built with Next.js and TypeScript, including a gallery of woodworking items for sale.',
    hero: u('1678027973817-f97d53e98914'), github: 'https://github.com/joshsig/pebble-beach-crafts', live: 'https://pebble-beach-crafts.vercel.app/', gallery: gallery('pebble') },
  { id: 'topogchamp', title: 'TopogChamp', stack: 'Python · JavaScript · HTML · CSS · vis.js · Flask',
    intro: 'An educational web game that visualizes device connections and DNS interactions to teach network topologies.',
    hero: u('1674027444485-cec3da58eef4'), github: 'https://github.com/joshsig/topogchamp', gallery: gallery('topog') },
]
