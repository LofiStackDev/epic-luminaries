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
    cats: ['spiritual', 'arts'],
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
    cats: ['spiritual'],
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
    cats: ['spiritual', 'leadership'],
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
    cats: ['arts'],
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
    cats: ['spiritual'],
    tier: 'Free',
    voice: 'Calm, devout and hospitable',
    provenance: 'imagined',
    speaks: ['Bengali', 'Arabic', 'English'],
    style: ['Service', 'Hospitality', 'Devotion'],
    tts: { lang: 'en-IN', rate: 0.85, pitch: 0.85 },
  },
]

export const byId = (id: string) => LUMINARIES.find((l) => l.id === id)!

/** Lifetime and the works each luminary is grounded in (shown as HUD readouts). */
/** Lifespans for the lifeline (traditional dates; `approx` where history is uncertain). */
export const LIFESPAN: Record<string, { from: number; to: number; approx?: boolean }> = {
  tagore: { from: 1861, to: 1941 },
  einstein: { from: 1879, to: 1955 },
  buddha: { from: -563, to: -483, approx: true },
  rumi: { from: 1207, to: 1273 },
  vivekananda: { from: 1863, to: 1902 },
  curie: { from: 1867, to: 1934 },
  teresa: { from: 1910, to: 1997 },
  aurelius: { from: 121, to: 180 },
  laotzu: { from: -600, to: -500, approx: true },
  nazrul: { from: 1899, to: 1976 },
  ramakrishna: { from: 1836, to: 1886 },
  shahjalal: { from: 1271, to: 1346 },
}

export const META: Record<string, { era: string; corpus: string }> = {
  tagore: { era: '1861 to 1941', corpus: 'Gitanjali, Gora, 2,000+ songs' },
  einstein: { era: '1879 to 1955', corpus: 'Relativity papers, letters, essays' },
  buddha: { era: 'c. 5th century BCE', corpus: 'Dhammapada, Pali Canon' },
  rumi: { era: '1207 to 1273', corpus: 'Masnavi, Divan-e Shams' },
  vivekananda: { era: '1863 to 1902', corpus: 'Chicago addresses, Raja Yoga, letters' },
  curie: { era: '1867 to 1934', corpus: 'Pierre Curie (1923), lectures, notebooks' },
  teresa: { era: '1910 to 1997', corpus: 'Letters, speeches, Come Be My Light' },
  aurelius: { era: '121 to 180', corpus: 'Meditations, letters to Fronto' },
  laotzu: { era: 'c. 6th century BCE', corpus: 'Tao Te Ching' },
  nazrul: { era: '1899 to 1976', corpus: 'Agnibeena, Bidrohi, Nazrul Geeti' },
  ramakrishna: { era: '1836 to 1886', corpus: 'The Gospel of Sri Ramakrishna' },
  shahjalal: { era: '1271 to 1346', corpus: 'Sylhet tradition, Ibn Battuta’s account' },
}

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

export type FilterKey = 'featured' | 'all' | Category
export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'spiritual', label: 'Spiritual' },
  { key: 'science', label: 'Science' },
  { key: 'arts', label: 'Arts' },
  { key: 'leadership', label: 'Leadership' },
  { key: 'all', label: 'All 45' },
]

/* ------------------------------------------------------------------ */
/* Verified destinations (from the current Epic Luminaries site).      */
/* ------------------------------------------------------------------ */
const REF = 'https://sayan30082000.github.io/Epic-Luminaries'
export const LINKS = {
  app: 'https://epic-luminaries.asktechguy.com/',
  signIn: 'https://epic-luminaries.asktechguy.com/login',
  pricing: 'https://epic-luminaries.asktechguy.com/pricing',
  about: `${REF}/about.html`,
  help: `${REF}/help.html`,
  privacy: `${REF}/privacy.html`,
  terms: `${REF}/terms.html`,
  refund: `${REF}/refund.html`,
  maker: 'https://lofistack.com/',
}

/* ------------------------------------------------------------------ */
/* Seasonal event: Talk to Santa (santa.epicluminaries.online).        */
/* Set `on` to false after the season to hide the section and the     */
/* menu link. Copy mirrors the Santa site itself.                      */
/* ------------------------------------------------------------------ */
export const SANTA_EVENT = {
  on: true,
  url: 'https://santa.epicluminaries.online/chat/santa',
  tag: 'Christmas special',
  status: 'Santa is taking calls from Christmas Eve',
  lede: 'Knock on Santa’s door for two free minutes. Talk out loud or type, in your own language, then meet the 45 luminaries who stay on the line all year.',
  facts: [
    { k: '2 min', v: 'Free to start' },
    { k: '+2 min', v: 'Free with your email' },
    { k: 'Any', v: 'Language you speak' },
  ],
  asks: ['What are your reindeer’s names?', 'How do you visit every home in one night?', 'Who was the real St. Nicholas?'],
  role: 'Guest luminary · North Pole',
  epithet: 'Keeper of the Nice List',
  quote: 'Ask me about the elves, the reindeer or the wish at the top of your list.',
  note: 'Santa is an AI character made by Epic Luminaries and never asks for personal details. Grown-ups, please stay close to little ones.',
}

/* ------------------------------------------------------------------ */
/* Live demo: sample questions, answered in each luminary's manner.    */
/* These are written samples for the preview, not live AI output.      */
/* ------------------------------------------------------------------ */
export const DEMO_IDS = ['tagore', 'einstein', 'aurelius', 'buddha']
export const DEMO_QUESTIONS = ['How do I stop being afraid of failing?', 'How do I find peace when everything feels uncertain?']
export const DEMO_ANSWERS: Record<string, string[]> = {
  tagore: [
    'The river does not fear the stones in its path, my friend. It sings over them. Your fear is only the shore telling you the water is deep. Step in. The song begins where the footing ends.',
    'Peace is not a harbour you reach after the storm. It is the stillness at the centre of the storm, the way a lamp keeps its flame inside the glass. Shelter your small flame, and let the wind do as it pleases.',
  ],
  einstein: [
    'Let us try a small thought experiment. Imagine you never fail, not once. What have you learned? Nothing at all. A failure is only the experiment returning an answer you did not expect. I was wrong many times. That is how I found the few things I was right about.',
    'Uncertainty is the natural condition of anyone who is still curious. I lived through two wars and a great deal of upheaval, and what steadied me was wonder. When the world feels unsteady, study something beautiful. The mind settles when it has a mystery worth its attention.',
  ],
  aurelius: [
    'Ask first what is in your control. The effort is yours. The outcome is not. If you have done your part well, the failure belongs to fortune, not to you. So do the work in front of you this morning, and let that be enough.',
    'You are disturbed not by events, but by your judgement of them, and that judgement you can revise at any hour. Retreat into yourself. There is no quieter place than your own mind, if you keep it in order.',
  ],
  buddha: [
    'Where does this fear live? Look closely. It lives in a tomorrow that has not come. Bring your attention back to this breath. In this breath, there is no failure, only the next step, taken with care.',
    'Everything that arises also passes away. The uncertainty you feel is the nature of all things, seen clearly for a moment. Do not grasp at what is changing. Sit with it, breathe with it, and you will find a stillness that does not depend on the world holding still.',
  ],
}

/* ------------------------------------------------------------------ */
/* Section content                                                     */
/* ------------------------------------------------------------------ */
export const VALUES = [
  { k: '45', v: 'Luminaries across 2,500 years' },
  { k: '7', v: 'Languages with Seeker' },
  { k: 'Voice', v: 'or text, switch any time' },
  { k: 'Free', v: '5 conversations a month, no card' },
]

/** How a conversation flows. A real sequence, so it is numbered. */
export const FLOW = [
  { title: 'You ask', body: 'Speak out loud or type. Ask about a decision, grief, purpose or anything on your mind.' },
  { title: 'They listen', body: 'Your question is understood in your language. Seeker adds 7 languages.' },
  { title: 'They reflect', body: 'Each luminary answers from their own life, writings and era, not from a generic script.' },
  { title: 'They answer', body: 'In their own voice and cadence on a voice call, or in their own words by text.' },
  { title: 'They remember', body: 'Your conversations stay with you, so every visit picks up where you left off.' },
]

export const CAPABILITIES = [
  {
    key: 'voice',
    title: 'Voice calls with luminaries',
    body: 'Talk out loud and hear them answer. Voice calls come with Scholar (30 min) and Sage (120 min).',
  },
  {
    key: 'text',
    title: 'Text conversations',
    body: 'Prefer to read and reflect? Every luminary is a message away, at your own pace.',
  },
  {
    key: 'lang',
    title: '7 languages',
    body: 'Ask in the language you think in. 7 languages come with the Seeker plan.',
  },
  {
    key: 'memory',
    title: 'Conversations that remember',
    body: 'Pick up where you left off, so a conversation can grow into a practice.',
  },
  {
    key: 'memorial',
    title: 'Memorial Corner',
    body: 'Keep someone you have lost close, with a photo, memories and optional voice recordings.',
  },
  {
    key: 'private',
    title: 'Private by default',
    body: 'Conversations and memorials are encrypted, never shared, and yours to delete at any time.',
  },
]

/** Example conversation shown in the chat section (written sample). */
export const CONVERSATION = {
  id: 'rumi',
  turns: [
    { who: 'you', text: 'How do I know if what I feel is really love?' },
    {
      who: 'lum',
      text: 'Do not ask the lamp whether it is burning. Look at what it lights. If your love makes you kinder to strangers, it is love. If it makes the whole world smaller than one face, it is still only longing, and longing is the doorway.',
    },
    { who: 'you', text: 'And if it fades?' },
    {
      who: 'lum',
      text: 'Then it was teaching you its shape so you would recognise it again. Nothing that has truly opened your heart is ever lost. It only changes the room it is sitting in.',
    },
  ],
}

export const PROMISES = [
  {
    title: 'Every faith, equally',
    body: 'Every tradition is presented side by side, with the same care and respect. None leads, none is ranked.',
  },
  {
    title: 'A guide, not an authority',
    body: 'Luminaries help you think. They do not issue religious rulings. For those, turn to your community and teachers.',
  },
  {
    title: 'Honest about what they are',
    body: 'Every luminary is an AI character built from a life and its work. A way to explore ideas, never the real person speaking.',
  },
  {
    title: 'Private by default',
    body: 'Your conversations and memorials are encrypted and never shared. Only you can see them.',
  },
]

export type Plan = {
  name: string
  monthly: number | null
  once?: number
  blurb: string
  features: string[]
  cta: string
  href: string
  popular?: boolean
}

export const PLANS: Plan[] = [
  {
    name: 'Explorer',
    monthly: 0,
    blurb: 'Free forever',
    features: ['5 AI conversations a month', 'Basic Luminary profiles', '1 Memorial Corner'],
    cta: 'Begin free',
    href: LINKS.app,
  },
  {
    name: 'Seeker',
    monthly: 4.99,
    blurb: 'For a daily practice',
    features: ['50 AI conversations a month', 'All 45 Luminaries', '7 languages'],
    cta: 'Choose Seeker',
    href: LINKS.pricing,
  },
  {
    name: 'Scholar',
    monthly: 14.99,
    blurb: 'Talk out loud',
    features: ['Unlimited conversations', 'Voice calls with Luminaries (30 min)', '1 Memorial soul', 'Priority support'],
    cta: 'Choose Scholar',
    href: LINKS.pricing,
    popular: true,
  },
  {
    name: 'Sage',
    monthly: 29.99,
    blurb: 'The full experience',
    features: ['Everything in Scholar', 'Voice calls (120 min)', 'Up to 5 Memorial souls', 'Voice memorials', 'Early access'],
    cta: 'Choose Sage',
    href: LINKS.pricing,
  },
]

export const FOUNDING: Plan = {
  name: 'Founding Seeker',
  monthly: null,
  once: 99,
  blurb: 'One payment, no renewals. Only 1,000 places.',
  features: ['Everything in Scholar, forever', 'Founding member badge', 'A say in new features'],
  cta: 'Claim a founding place',
  href: LINKS.pricing,
}

/** From the current site's FAQ and Help page. */
export const FAQ = [
  {
    q: 'Are the Luminaries real people speaking?',
    a: 'No. Each Luminary is an AI character built from that person’s life, writings and era. They are a way to explore ideas, not the real person.',
  },
  {
    q: 'How accurate are the answers?',
    a: 'Each Luminary draws on their life, writings and era, but AI can make mistakes. Treat their answers as a companion for reflection, not as an authority.',
  },
  {
    q: 'Is it respectful to my faith?',
    a: 'Every tradition is presented with reverence and the same care. If something feels wrong, report it from the conversation and it will be reviewed.',
  },
  {
    q: 'Can I talk to them out loud?',
    a: 'Yes. Voice calls with Luminaries come with the Scholar plan (30 min) and the Sage plan (120 min). Every plan includes text conversations.',
  },
  {
    q: 'How do memorials work, and who can see them?',
    a: 'You add a photo, memories and optional voice recordings. The memorial is private to your account, encrypted, and can be deleted at any time. A memorial is a way to remember, not a replacement for the person or for grief support.',
  },
  {
    q: 'What is included for free?',
    a: 'The Explorer plan is free forever, with no credit card: 5 AI conversations a month, basic Luminary profiles and 1 Memorial Corner.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your profile in a few taps, no questions asked. You keep your plan until the end of the period you have paid for.',
  },
  {
    q: 'How do I delete my conversations or my account?',
    a: 'You can delete any conversation or memorial at any time from the app. To delete your whole account, see the Privacy Policy.',
  },
]
