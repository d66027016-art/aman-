export interface NavLink {
  label: string;
  href: string;
}

export const siteContent = {
  brandName: 'Viwix Media',
  domain: 'https://viwixmedia.in',
  location: 'Jaipur, India',
  logo: {
    src: '/logo.png',
    smallSrc: '/logo-96.png',
    alt: 'Viwix Media logo',
  },
  navLinks: [
    { label: 'Home', href: '/#home' },
    { label: 'Services', href: '/#services' },
    { label: 'Our Work', href: '/#work' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ] satisfies NavLink[],
  headerCta: {
    label: 'Contact',
    href: '/contact',
  },
  contactInfo: {
    email: 'r3llax.freelancing@gmail.com',
    emailHref: 'mailto:r3llax.freelancing@gmail.com',
    whatsappNumber: '919001896645',
    whatsappDisplay: '+91 9001896645',
    whatsappUrl: 'https://wa.me/919001896645',
    instagramHandle: '@viwixmedia.in',
    instagramUrl: 'https://instagram.com/viwixmedia.in',
  },
  footer: {
    description:
      'A creative media studio based in Jaipur, India — crafting script writing, video shoots, editing, motion video, and AI-powered video production for brands that want to stand out.',
    copyrightPrefix: 'Viwix Media. All rights reserved.',
    locationLine: 'Jaipur, Rajasthan, India',
  },
} as const;
