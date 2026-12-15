// Sample content shown until you connect Sanity (your admin panel).
// Once connected, everything comes from the admin instead and this file is ignored.

const block = (text, style = 'normal') => ({
  _type: 'block', _key: Math.random().toString(36).slice(2), style, markDefs: [],
  children: [{ _type: 'span', _key: 's', text, marks: [] }],
})

export const sampleSettings = {
  name: 'Alex Ligal',
  role: 'Independent designer — Identity, Interface, Type',
  statement: 'I make things that look quiet and stay with you.',
  accentWord: 'quiet',
  intro: '[One or two sentences about what you do and who you do it for. Keep it plain and specific.]',
  disciplines: ['Brand identity', 'Interface design', 'Type & editorial', 'Art direction', 'Packaging', 'Motion'],
  availabilityStatus: 'open',
  location: 'Kathmandu, NP',
  timezone: 'Asia/Kathmandu',
  about: '[A short, human paragraph: where you are from, how you think about design, what you are curious about. Write it the way you would say it.]',
  aboutLong: [
    block('[The longer story. How you got into design, what you care about, how you like to work with people.]'),
    block('[A second paragraph about your process, or the kind of projects you want more of.]'),
  ],
  services: ['Brand identity', 'Interface design', 'Type & editorial', 'Art direction'],
  clients: ['[Client one]', '[Client two]', '[Client three]', '[Client four]'],
  recognition: ['[Award or feature]', '[Award or feature]'],
  email: 'alexligal101@gmail.com',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
    { label: 'Behance', url: 'https://behance.net' },
  ],
}

const projectBase = [
  ['project-one', '[Project one]', 'Brand identity', '2026'],
  ['project-two', '[Project two]', 'Interface', '2025'],
  ['project-three', '[Project three]', 'Type & editorial', '2025'],
  ['project-four', '[Project four]', 'Art direction', '2024'],
  ['project-five', '[Project five]', 'Packaging', '2023'],
]

export const sampleProjects = projectBase.map(([slug, title, discipline, year]) => ({
  slug, title, discipline, year,
  client: '[Client name]',
  role: '[Your role]',
  featured: true,
  cover: null,
  intro: '[What the project was, the problem you were solving, and the one idea that made it work. Two or three sentences.]',
  gallery: [
    { _type: 'fullImage', _key: 'a', image: null, caption: '[Caption]' },
    { _type: 'textBlock', _key: 'b', heading: 'The idea', body: '[Explain the key decision. Why this direction and not another?]' },
    { _type: 'imagePair', _key: 'c', left: null, right: null },
    { _type: 'textBlock', _key: 'd', heading: 'Outcome', body: '[What happened after launch. Keep it honest and specific.]' },
    { _type: 'fullImage', _key: 'e', image: null, caption: '' },
  ],
}))

export const samplePosts = [
  {
    slug: 'first-post', title: '[Your first journal post]', publishedAt: '2026-12-01', tags: ['Process'],
    excerpt: '[A one-line summary of the post.]', cover: null,
    body: [block('[Write about process, side projects, things you are learning. Short posts are fine.]'), block('A subheading', 'h2'), block('[More text here.]')],
  },
  {
    slug: 'second-post', title: '[Notes on a recent project]', publishedAt: '2026-11-12', tags: ['Notes'],
    excerpt: '[A one-line summary of the post.]', cover: null,
    body: [block('[Body text.]')],
  },
]
