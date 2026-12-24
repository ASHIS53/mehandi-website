import gallery from '../data/gallery.json'
export const IMAGES = gallery
export const byId = Object.fromEntries(gallery.map((g) => [g.id, g]))
const pick = (g, w) => g.widths.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a))
export const src = (id, w = 800) => `img/${id}-${pick(byId[id], w)}.webp`
export const srcSet = (id) => byId[id].widths.map((w) => `img/${id}-${w}.webp ${w}w`).join(', ')
