import { university } from './profile'

const photo = (file, title, alt, source, dimensions = {}) => ({
  src: `/images/${file}`,
  title,
  alt,
  source: `${university}${source}`,
  ...dimensions,
})

export const photos = {
  heroPortrait: {
    src: '/images/hero-portrait.png',
    alt: 'Dr. Pushpendra Singh Gautam with his hands clasped',
    width: 1024,
    height: 1536,
  },
  portrait: photo('portrait.webp', 'Chairman’s portrait', 'Dr. Pushpendra Singh Gautam', '/chairman-welcome-message', { width: 948, height: 960 }),
  about: {
    src: '/images/about2.webp',
    alt: 'Dr. Pushpendra Singh Gautam wearing a black cap and white shirt',
    width: 387,
    height: 516,
  },
  campus: photo('univeristy.webp', 'University campus', 'Main campus of Shri Krishna University', '/', { width: 876, height: 584 }),
  aryavartCampus: {
    src: '/images/aryavart-university-campus.png',
    alt: 'Front of the Aryavart University campus in daylight',
    width: 1916,
    height: 821,
  },
  campusEast: photo('campus-east.webp', 'Academic buildings', 'Academic buildings at Shri Krishna University', '/', { width: 876, height: 584 }),
  campusWest: photo('campus-west.webp', 'Campus grounds', 'Grounds of Shri Krishna University', '/', { width: 876, height: 584 }),
  library: photo('library.webp', 'Academic library', 'Academic library at Shri Krishna University', '/library', {
    width: 1200, height: 650, srcSet: '/images/library-560.webp 560w, /images/library.webp 1200w',
  }),
  reading: photo('reading.webp', 'Library learning centre', 'Library learning centre at Shri Krishna University', '/library', {
    width: 1500, height: 620, srcSet: '/images/reading-560.webp 560w, /images/reading.webp 1500w',
  }),
  lab: photo('lab.jpg', 'Computer laboratory', 'Computer laboratory at Shri Krishna University', '/Internet', { width: 800, height: 533 }),
}

export const gallery = [
  photos.campusEast, photos.library, photos.lab, photos.campusWest, photos.reading,
]

function event(file, title, album, height) {
  const item = photo(file, title, `${title} at Shri Krishna University`, `/picture-album/${album}`, { width: 1080, height })
  return { ...item, href: item.source }
}

export const media = [
  event('event-a.webp', 'Talent Hunt Exam', 87, 611),
  event('event-b.webp', 'National Talent Search recognition', 86, 611),
  event('workshop.webp', 'Career and placement workshop', 83, 608),
]
