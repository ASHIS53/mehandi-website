// Verified business details supplied by the owner. Do not invent anything else.
export const SITE = {
  name: 'Raj Mehndi Artist',
  tagline: 'Every Design Has a Story, Every Occasion Deserves Beautiful Mehndi.',
  callNumber: '7416514948',
  whatsappNumber: '8193914948',
  email: 'rajmehndiartist90@gmail.com',
  availability: 'Available 24 × 7, all seven days',
  availabilityHi: '24 घंटे, सातों दिन उपलब्ध',
  url: 'https://ashis53.github.io/mehandi-website',
}
export const wa = (text = '') => `https://wa.me/91${SITE.whatsappNumber}${text ? '?text=' + encodeURIComponent(text) : ''}`
export const tel = `tel:+91${SITE.callNumber}`
export const mail = `mailto:${SITE.email}`
export const fmt = (n) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`
// Social profiles: leave empty until real URLs are known. Links render only when set.
export const SOCIAL = { instagram: '', facebook: '', maps: '' }
