// ------------------------------------------------------------
// Edit this file to change text / add images.
// To use a real image in any slot, drop the file into /public/work
// and set its `img` below to e.g. "work/your-file.jpg"
// ------------------------------------------------------------

// CV lives in /public. Swap the file (keep the name) to update it.
export const cvFile = 'Favour-Nyong-CV.pdf'

// Placeholder reel used across the work slots until per-brand links arrive.
// To change one later, pass a different url to <ReelEmbed url="..." />.
export const reelUrl = 'https://www.instagram.com/reel/DgE-ddBBOpN/'

// Her own photos (in public/assets). These are pictures of HER —
// used in the hero, about and contact. NOT in the work/case slots.
export const photos = {
  hero:    'assets/WhatsApp Image 2026-12-08 at 5.45.55 PM.jpeg',
  about:   'assets/WhatsApp Image 2026-12-08 at 5.45.55 PM (1).jpeg',
  contact: 'assets/WhatsApp Image 2026-12-08 at 5.45.54 PM.jpeg',
}

export const profile = {
  // NOTE: resume says "Favour Nyong"; your intro note said "Favour Kelvin".
  // Change this one line to whichever you use professionally.
  name: 'Favour Nyong',
  title: 'Social Media Manager / Creative Strategist',
  email: 'favournyong100@gmail.com',
  phone: '+234 915 655 8177',
  location: 'Suleja · Abuja, Nigeria',
  instagram: '#',   // paste your IG profile link
  tiktok: '#',       // paste your TikTok link
}

export const about = {
  lead: 'A creative and digital enthusiast with an interest in branding, social media, storytelling and the business behind building memorable brands.',
  paragraphs: [
    'I enjoy exploring ideas, identifying what makes a brand stand out and finding creative ways to communicate its value to the right audience.',
    'My experience includes social media management, content planning, digital marketing and creating content that helps brands connect with their audiences. I’ve worked with brands in the beauty, fragrance and lifestyle space, contributing to their online presence and promotional campaigns.',
    'I’m particularly drawn to the intersection of creativity and strategy — where good ideas meet intentional execution. Naturally curious and observant, I’m always looking for new ways to approach things. Good marketing should do more than fill a content calendar; it should give people a reason to pay attention.',
  ],
  philosophy: 'I don’t just want to create content that looks good. I want to create work that makes people stop, pay attention and remember the brand behind it.',
}

export const services = [
  'Social Media Management',
  'Content Strategy & Planning',
  'Content Calendar Development',
  'Copywriting & Caption Writing',
  'Social Media Campaign Development',
  'Content Creation & Direction',
  'Reels & Short-Form Video Concepts',
  'Brand Storytelling',
  'Community Management',
  'Social Media Marketing',
]

export const cases = [
  {
    index: '01',
    name: 'Tife’s Hub',
    tag: 'Fragrance, personal care & lifestyle',
    brand: 'Tife’s Hub is a lifestyle and fragrance brand offering fragrances, personal-care products and home-scenting essentials — for customers who appreciate quality scents, personal expression and beautiful experiences through fragrance.',
    contributions: [
      'Managed and created content across the brand’s social platforms, developing ideas and concepts to grow engagement.',
      'Wrote captions, promotional copy and product descriptions, and built marketing content for launches and sales.',
      'Developed promotional campaigns — including the 20% end-of-year sales campaign — and showcased products through creative reels and visual storytelling.',
    ],
    reels: [
      { url: 'https://www.instagram.com/reel/DghihbNtE32/', type: 'Promotional' },
      { url: 'https://www.instagram.com/reel/DgfIkD6tYuo/', type: 'Promotional' },
      { url: 'https://www.instagram.com/reel/Df9bd3axZg0/', type: 'Promotional and UGC' },
      { url: 'https://www.instagram.com/reel/Df7jIarRQo2/', type: 'Trend post' },
      { url: 'https://www.instagram.com/reel/Df2ZAtiR8LB/', type: 'Talking head' },
    ],
    // Drop campaign graphics in public/work and list them here, e.g. 'work/tifes-1.jpg'
    graphics: [],
  },
  {
    index: '02',
    name: 'Gifts n Boxes',
    tag: 'Gifting, hampers & celebrations',
    brand: 'Gifts n Boxes is a gifting brand specialising in thoughtfully curated gift boxes, hampers and personalised gifting experiences — helping people and organisations celebrate occasions and create memorable moments.',
    contributions: [
      'Managed the brand’s social content and online presence, building creative ideas around gifting, celebrations and special occasions.',
      'Wrote engaging captions and promotional copy, and created content showcasing hampers, boxes and available products.',
      'Developed seasonal marketing for Christmas and other celebrations, with promotional concepts that drove enquiries and conversions.',
    ],
    reels: [
      { url: 'https://www.instagram.com/reel/DgsglH7O-Om/', type: 'UGC' },
      { url: 'https://www.instagram.com/reel/Dgh_WBHuH4T/', type: 'UGC' },
      { url: 'https://www.instagram.com/reel/DgE-ddBBOpN/', type: 'Promotional' },
    ],
    // Drop campaign graphics in public/work and list them here, e.g. 'work/tifes-1.jpg'
    graphics: [],
  },
]

export const contentTypes = [
  { t: 'Promotional', m: 'Promotional', d: 'Product and sales content built to sell: launches, offers and seasonal campaigns.', brands: [0, 1] },
  { t: 'UGC', m: 'UGC', d: 'Creator-style videos that feel like a real customer recommending the product.', brands: [0, 1] },
  { t: 'Trend posts', m: 'Trend', d: 'Trending formats and sounds adapted so the brand shows up where people already are.', brands: [0] },
  { t: 'Talking head', m: 'Talking head', d: 'Face-to-camera videos that explain, recommend and build trust.', brands: [0] },
]

export const stats = [
  { n: '↑', l: 'Reach & Impressions' },
  { n: '↑', l: 'Engagement' },
  { n: '↑', l: 'Audience Growth' },
  { n: '↑', l: 'Profile Visits' },
]

export const process = [
  { num: '01', t: 'Research & Discovery', d: 'Understanding the brand, audience and market before anything is created.' },
  { num: '02', t: 'Strategy & Planning', d: 'Shaping goals, messaging and a content calendar with intent.' },
  { num: '03', t: 'Creative Development', d: 'Turning strategy into concepts, hooks and visual directions.' },
  { num: '04', t: 'Content Creation & Direction', d: 'Producing and directing posts, reels and campaign creatives.' },
  { num: '05', t: 'Publishing & Engagement', d: 'Scheduling, posting and actively managing the community.' },
  { num: '06', t: 'Review & Improvement', d: 'Reading the analytics and refining what comes next.' },
]

export const tools = [
  { ico: 'Cc', nm: 'CapCut' },
  { ico: 'Ca', nm: 'Canva' },
  { ico: 'In', nm: 'InShot' },
  { ico: 'Cl', nm: 'Claude' },
  { ico: 'Ig', nm: 'Instagram' },
  { ico: 'Tt', nm: 'TikTok' },
]
