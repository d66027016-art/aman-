export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: [string, string, string, string];
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export const homeContent = {
  seo: {
    title: 'Viwix Media — Creative Media Studio in Jaipur, India',
    description:
      'Viwix Media is a creative studio based in Jaipur, India offering script writing, video shoots, video editing, motion video, and AI video production for modern brands.',
    ogImage: 'https://viwixmedia.in/logo.png',
    url: 'https://viwixmedia.in/',
  },
  hero: {
    eyebrow: 'Creative media studio — Jaipur, India',
    headline: 'Make Your Brand Matter.',
    subtitle:
      'We partner with ambitious founders and growing businesses to write sharp scripts, shoot and edit high-retention video, craft motion visuals, and produce next-gen AI videos.',
    primaryCta: {
      label: 'Start a Project',
      href: '/contact',
    },
    secondaryCta: {
      label: 'Explore Our Work',
      href: '/#work',
    },
  },
  services: {
    eyebrow: '01 / What We Do',
    heading: 'Disciplines built for modern attention.',
    intro:
      'End-to-end video and creative production — from script writing and on-location shoots to editing, motion video, and AI-crafted visuals.',
    items: [
      {
        number: '01',
        title: 'Script Writing & Video Shoot',
        description:
          'Strong hooks, structured storytelling, and clean camera production that capture your brand authentically.',
        capabilities: [
          'Hook-driven script writing & concepts',
          'Storyboarding & shot-list planning',
          'On-location video shoots in Jaipur',
          'Lighting, framing & direction',
        ],
      },
      {
        number: '02',
        title: 'Editing & Motion Video',
        description:
          'Paced, story-driven edits with crisp sound design and dynamic motion graphics that keep viewers watching.',
        capabilities: [
          'Short-form Reels, Shorts & vertical cuts',
          'Long-form YouTube & brand storytelling',
          'Motion video & kinetic typography',
          'Color grading & clean sound design',
        ],
      },
      {
        number: '03',
        title: 'AI Video & Content Creation',
        description:
          'Next-generation AI video production paired with creative direction to turn passive scrollers into loyal audiences.',
        capabilities: [
          'Videos made with AI for brands & ads',
          'AI-assisted visual concepts & scenes',
          'Content strategy & creative direction',
          'Platform-native launch campaigns',
        ],
      },
    ] satisfies ServiceItem[],
  },
  work: {
    eyebrow: '02 / Selected Work',
    title: 'Our Creative Work Is Coming Soon',
    description:
      'We are currently curating case studies from our studio archive. In the meantime, reach out to see relevant samples or discuss your upcoming project.',
    cta: {
      label: 'Start a Project',
      href: '/contact',
    },
  },
  about: {
    eyebrow: '03 / About Us',
    heading: 'We Make Brands Hard to Ignore.',
    paragraphs: [
      'Viwix Media is an independent creative studio built on a simple conviction: good design and sharp storytelling are unfair advantages.',
      'We strip away the noise, focus on craft, and deliver visuals and video that feel intentional from the very first frame.',
    ],
    quote:
      'Every pixel, cut, and caption should do one thing — make your audience remember why your brand exists.',
    locationBadge: 'Based in Jaipur, India.',
  },
  whyChooseUs: {
    eyebrow: '04 / Why Choose Us',
    heading: 'Built on craft, clarity, and consistency.',
    items: [
      {
        number: '01',
        title: 'Creative Approach',
        description:
          'Fresh, original concepts shaped around your brand personality rather than recycled templates.',
      },
      {
        number: '02',
        title: 'Attention to Detail',
        description:
          'From typography kerning to frame-accurate audio cuts, the small details are never an afterthought.',
      },
      {
        number: '03',
        title: 'Quality-Focused Work',
        description:
          'We prioritize thoughtful execution over rushed volume so every deliverable meets a high editorial bar.',
      },
      {
        number: '04',
        title: 'Reliable Communication',
        description:
          'Clear timelines, direct feedback loops, and transparent updates from kickoff to final export.',
      },
      {
        number: '05',
        title: 'Brand-Focused Solutions',
        description:
          'Every graphic, edit, and content piece is aligned with your positioning and long-term growth.',
      },
    ] satisfies WhyChooseUsItem[],
  },
  contactSection: {
    eyebrow: '05 / Get In Touch',
    heading: 'Ready to build something memorable?',
    subtitle:
      'Reach out directly on any of the channels below, or send us a project brief.',
    cards: [
      {
        label: 'Email',
        value: 'r3llax.freelancing@gmail.com',
        hint: 'For briefs & proposals',
        href: 'mailto:r3llax.freelancing@gmail.com',
        external: false,
      },
      {
        label: 'WhatsApp',
        value: '+91 9001896645',
        hint: 'Quick chat & project enquiries',
        href: 'https://wa.me/919001896645',
        external: true,
      },
      {
        label: 'Instagram',
        value: '@viwixmedia.in',
        hint: 'Follow our studio updates',
        href: 'https://instagram.com/viwixmedia.in',
        external: true,
      },
    ],
  },
} as const;
