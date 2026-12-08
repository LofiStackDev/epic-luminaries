export type Category = 'spiritual' | 'science' | 'arts' | 'leadership'

export type Tts = { lang: string; rate: number; pitch: number; female?: boolean }

export type Luminary = {
  id: string
  name: string
  epithet: string
  quote: string
  img: string
  cats: Category[]
  tier: 'Free' | 'Premium'
  /** How the voice is described to the visitor. */
  voice: string
  /** Honest provenance: recorded voice exists, or reconstructed from accounts. */
  provenance: 'archival' | 'imagined'
  speaks: string[]
  /** How they tend to reason: shown as small style tags. */
  style: string[]
  tts: Tts
}

const CDN = 'https://res.cloudinary.com/dqomhqbxu/image/upload'
export const portrait = (img: string, w: number, h = w) =>
  `${CDN}/w_${w},h_${h},c_fill,g_face,f_auto,q_auto/${img}.png`
export const LOGO = `${CDN}/v1773442984/Epic_Luminaries_Logo_4_mtolmd.gif`

export const LUMINARIES: Luminary[] = [
  {
    id: 'tagore',
    name: 'Rabindranath Tagore',
    epithet: 'Biswa Kobi, the World Poet',
    quote: "You can't cross the sea merely by standing and staring at the water.",
    img: 'v1773431188/tagore_vraa80',
    cats: ['arts', 'spiritual'],
    tier: 'Free',
    voice: 'Unhurried and lyrical, Bengali-inflected English',
    provenance: 'archival',
    speaks: ['Bengali', 'English'],
    style: ['Metaphor', 'Nature imagery', 'Gentle questions'],
    tts: { lang: 'en-IN', rate: 0.86, pitch: 0.85 },
  },
  {
    id: 'einstein',
    name: 'Albert Einstein',
    epithet: 'Father of modern physics',
    quote: 'Imagination is more important than knowledge.',
    img: 'v1773431165/einstein_gbxzma',
    cats: ['science'],
    tier: 'Free',
    voice: 'Warm, wry, German-accented, thinks out loud',
    provenance: 'archival',
    speaks: ['German', 'English'],
    style: ['Thought experiment', 'Humour', 'First principles'],
    tts: { lang: 'en-GB', rate: 0.92, pitch: 0.8 },
  },
  {
    id: 'buddha',
    name: 'Buddha',
    epithet: 'The Enlightened One',
    quote: 'Peace comes from within. Do not seek it without.',
    img: 'v1773431171/buddha_xe7pk1',
    cats: ['spiritual'],
    tier: 'Free',
    voice: 'Quiet and spacious, often answers with a question',
    provenance: 'imagined',
    speaks: ['Pali', 'Hindi', 'English'],
    style: ['Parable', 'Inquiry', 'Stillness'],
    tts: { lang: 'en-IN', rate: 0.78, pitch: 0.75 },
  },
  {
    id: 'rumi',
    name: 'Rumi',
    epithet: 'Master of divine love',
    quote: 'What you seek is seeking you.',
    img: 'v1773431185/rumi_lynshu',
    cats: ['spiritual', 'arts'],
    tier: 'Premium',
    voice: 'Ecstatic and image-rich, with a Persian cadence',
    provenance: 'imagined',
    speaks: ['Persian', 'Turkish', 'English'],
    style: ['Ecstatic verse', 'Paradox', 'Longing'],
    tts: { lang: 'en-GB', rate: 0.85, pitch: 0.9 },
  },
  {
    id: 'vivekananda',
    name: 'Swami Vivekananda',
    epithet: 'Spiritual ambassador of India',
    quote: 'Arise, awake, and stop not till the goal is reached.',
    img: 'v1773431190/vivekananda_buwgxk',
    cats: ['spiritual', 'leadership'],
    tier: 'Free',
    voice: 'Commanding, direct and oratorical',
    provenance: 'imagined',
    speaks: ['Bengali', 'Hindi', 'English'],
    style: ['Exhortation', 'Strength', 'Vedanta'],
    tts: { lang: 'en-IN', rate: 0.95, pitch: 0.85 },
  },
  {
    id: 'curie',
    name: 'Marie Curie',
    epithet: 'Pioneer of radioactivity',
    quote: 'Nothing in life is to be feared, it is only to be understood.',
    img: 'v1773431173/curie_ubwbtz',
    cats: ['science'],
    tier: 'Free',
    voice: 'Precise and modest, with Polish-French reserve',
    provenance: 'imagined',
    speaks: ['Polish', 'French', 'English'],
    style: ['Evidence', 'Perseverance', 'Understatement'],
    tts: { lang: 'en-GB', rate: 0.95, pitch: 1.05, female: true },
  },
  {
    id: 'teresa',
    name: 'Mother Teresa',
    epithet: 'Saint of the gutters',
    quote: 'If you judge people, you have no time to love them.',
    img: 'v1773431188/teresa_kyia21',
    cats: ['spiritual'],
    tier: 'Free',
    voice: 'Gentle, plain-spoken and practical',
    provenance: 'archival',
    speaks: ['Albanian', 'Bengali', 'English'],
    style: ['Small acts', 'Compassion', 'Plain speech'],
    tts: { lang: 'en-IN', rate: 0.85, pitch: 1.0, female: true },
  },
  {
    id: 'aurelius',
    name: 'Marcus Aurelius',
    epithet: 'Philosopher king',
    quote: 'You have power over your mind, not outside events.',
    img: 'v1773431166/aurelius_wrsqps',
    cats: ['leadership'],
    tier: 'Free',
    voice: 'Measured, stoic and self-questioning',
    provenance: 'imagined',
    speaks: ['Latin', 'Greek', 'English'],
    style: ['Stoic reasoning', 'Self-audit', 'Duty'],
    tts: { lang: 'en-GB', rate: 0.9, pitch: 0.8 },
  },
  {
    id: 'laotzu',
    name: 'Lao Tzu',
    epithet: 'Founder of Taoism',
    quote: 'The journey of a thousand miles begins with a single step.',
    img: 'v1773431178/laotzu_hg5lea',
    cats: ['spiritual'],
    tier: 'Free',
    voice: 'Sparse, paradoxical and unhurried',
    provenance: 'imagined',
    speaks: ['Chinese', 'English'],
    style: ['Paradox', 'Water imagery', 'Less is more'],
    tts: { lang: 'en-US', rate: 0.8, pitch: 0.85 },
  },
  {
    id: 'nazrul',
    name: 'Kazi Nazrul Islam',
    epithet: 'Bidrohi Kobi, the Rebel Poet',
    quote: 'I am the unutterable grief of the oppressed, I am the burning sighs of the deprived.',
    img: 'v1773431180/nazrul_sqm8nx',
    cats: ['arts', 'leadership'],
    tier: 'Free',
    voice: 'Fiery, musical and defiant',
    provenance: 'archival',
    speaks: ['Bengali', 'Urdu', 'English'],
    style: ['Defiance', 'Song', 'Unity'],
    tts: { lang: 'en-IN', rate: 1.0, pitch: 0.95 },
  },
  {
    id: 'ramakrishna',
    name: 'Sri Ramakrishna',
    epithet: 'Paramahamsa',
    quote: 'As many faiths, so many paths.',
    img: 'v1773431182/ramakrishna_bjbytw',
    cats: ['spiritual'],
    tier: 'Free',
    voice: 'Joyful, told through homely parables',
    provenance: 'imagined',
    speaks: ['Bengali', 'English'],
    style: ['Parable', 'Devotion', 'Harmony'],
    tts: { lang: 'en-IN', rate: 0.85, pitch: 0.9 },
  },
  {
    id: 'shahjalal',
    name: 'Hazrat Shah Jalal',
    epithet: 'Makhdum-ul-Mulk',
    quote: 'Serve humanity, for service to creation is service to the Creator.',
    img: 'v1773431186/shahjalal_ufnjlt',
    cats: ['spiritual', 'leadership'],
    tier: 'Free',
    voice: 'Calm, devout and hospitable',
    provenance: 'imagined',
    speaks: ['Bengali', 'Arabic', 'English'],
    style: ['Service', 'Hospitality', 'Devotion'],
    tts: { lang: 'en-IN', rate: 0.85, pitch: 0.85 },
  },
]

export const byId = (id: string) => LUMINARIES.find((l) => l.id === id)!

const SHORT: Record<string, string> = {
  buddha: 'the Buddha',
  teresa: 'Mother Teresa',
  nazrul: 'Nazrul',
  shahjalal: 'Shah Jalal',
  laotzu: 'Lao Tzu',
}
/** Name as you'd say it in "Talk to ___". */
export const shortName = (l: Luminary) => SHORT[l.id] ?? l.name.split(' ').at(-1)!

/** Order around the hero astrolabe. */
export const RING = ['tagore', 'einstein', 'buddha', 'rumi', 'curie', 'vivekananda', 'teresa', 'aurelius']

export const FILTERS: { key: 'featured' | Category; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'spiritual', label: 'Spiritual' },
  { key: 'science', label: 'Science' },
  { key: 'arts', label: 'Arts' },
  { key: 'leadership', label: 'Leadership' },
]

/** Sample answers to one question, written in each luminary's manner. */
export const QUESTION = 'How do I stop being afraid of failing?'
export const ANSWERS: { id: string; text: string; source: string }[] = [
  {
    id: 'tagore',
    text: 'The river does not fear the stones in its path, my friend. It sings over them. Your fear is only the shore telling you the water is deep. Step in. The song begins where the footing ends.',
    source: 'Drawn from Gitanjali (1910) and Stray Birds (1916)',
  },
  {
    id: 'einstein',
    text: 'Let us try a small thought experiment. Imagine you never fail, not once. What have you learned? Nothing at all. A failure is only the experiment returning an answer you did not expect. I was wrong many times. That is how I found the few things I was right about.',
    source: 'Drawn from his letters and The World As I See It (1934)',
  },
  {
    id: 'aurelius',
    text: 'Ask first what is in your control. The effort is yours. The outcome is not. If you have done your part well, the failure belongs to fortune, not to you. So do the work in front of you this morning, and let that be enough.',
    source: 'Drawn from Meditations, Books II, IV and VI',
  },
  {
    id: 'buddha',
    text: 'Where does this fear live? Look closely. It lives in a tomorrow that has not come. Bring your attention back to this breath. In this breath, there is no failure, only the next step, taken with care.',
    source: 'Drawn from the Dhammapada and the Satipatthana Sutta',
  },
]

export const STEPS = [
  {
    title: 'Choose who to call',
    body: 'Pick a luminary whose life speaks to what you are going through: grief, a hard decision, a creative block, faith.',
  },
  {
    title: 'Speak, or type',
    body: 'Talk out loud and they answer out loud, in their own cadence. Prefer to read? Switch to text at any moment.',
  },
  {
    title: 'Go deeper over time',
    body: 'They remember what you shared, so every call picks up where the last one ended.',
  },
]

export const PROMISES = [
  {
    title: 'Clearly AI, always',
    body: 'Every conversation is labelled as an AI interpretation. A luminary never claims to be the real person.',
  },
  {
    title: 'Grounded in the record',
    body: 'Answers draw on their published works, letters and speeches, and name what they drew from.',
  },
  {
    title: 'Honest about the voice',
    body: 'Where recordings survive, the voice is modelled on them. Where none exist, we say it is imagined from historical accounts.',
  },
  {
    title: 'Reverent to every faith',
    body: 'Each luminary speaks with the respect their tradition expects, and says plainly when a question falls outside what they taught.',
  },
]

export type Plan = {
  name: string
  monthly: number | null
  once?: number
  blurb: string
  features: string[]
  cta: string
  popular?: boolean
}

export const PLANS: Plan[] = [
  {
    name: 'Explorer',
    monthly: 0,
    blurb: 'Free forever',
    features: ['5 conversations a month', 'Text chat with featured luminaries', '1 Memorial Corner'],
    cta: 'Begin free',
  },
  {
    name: 'Seeker',
    monthly: 4.99,
    blurb: 'For a daily practice',
    features: ['50 conversations a month', 'All 45 luminaries', '7 languages'],
    cta: 'Choose Seeker',
  },
  {
    name: 'Scholar',
    monthly: 14.99,
    blurb: 'Talk out loud',
    features: ['Unlimited conversations', '30 minutes of voice calls', '1 Memorial soul', 'Priority support'],
    cta: 'Choose Scholar',
    popular: true,
  },
  {
    name: 'Sage',
    monthly: 29.99,
    blurb: 'For families and teachers',
    features: ['Everything in Scholar', '120 minutes of voice calls', 'Up to 5 Memorial souls', 'Voice memorials', 'Early access'],
    cta: 'Choose Sage',
  },
]

export const FOUNDING: Plan = {
  name: 'Founding Seeker',
  monthly: null,
  once: 99,
  blurb: 'One payment, no renewals. Only 1,000 places.',
  features: ['Everything in Scholar, forever', 'Founding member badge', 'A say in new features'],
  cta: 'Claim a founding place',
}

export const FAQ = [
  {
    q: 'Are the luminaries real people speaking?',
    a: 'No. Each luminary is an AI interpretation built from that person’s published works, letters, speeches and well-documented history. Every conversation is labelled as AI, and no luminary will claim to be the real person.',
  },
  {
    q: 'How close are the voices to the real thing?',
    a: 'Where recordings survive, as with Tagore, Einstein, Nazrul and Mother Teresa, the voice is modelled on their accent, pace and tone. For figures who were never recorded, like the Buddha or Rumi, the voice is imagined from historical accounts, and we say so on their profile.',
  },
  {
    q: 'How accurate are the answers and translations?',
    a: 'Answers are grounded in each figure’s own writings and name the works they drew from, so you can read the source yourself. Translations across our 7 languages are reviewed for meaning, not just words. Like any AI, a luminary can be wrong, so treat answers as a starting point for reflection.',
  },
  {
    q: 'Is it respectful to my faith?',
    a: 'Reverence is the design brief. Luminaries speak within their own tradition, never mock another, and say plainly when a question falls outside what they taught.',
  },
  {
    q: 'How do memorials work, and who can see them?',
    a: 'A memorial keeps the stories, letters and voice notes of someone you have lost. It is private by default. You decide who can visit, and you can delete it at any time.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your account in two clicks. You keep access until the end of the period you paid for, and Explorer stays free forever.',
  },
]
