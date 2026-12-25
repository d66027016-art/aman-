import { siteContent } from '../content/site';
import { homeContent } from '../content/home';
import { contactPageContent } from '../content/contact';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderHeadTags(pathname: string): string {
  const isContact = pathname === '/contact' || pathname === '/contact/';
  const seo = isContact ? contactPageContent.seo : homeContent.seo;

  const jsonLd = isContact
    ? {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: seo.title,
        description: seo.description,
        url: seo.url,
        mainEntity: {
          '@type': 'Organization',
          name: siteContent.brandName,
          url: siteContent.domain,
          email: siteContent.contactInfo.email,
          telephone: '+91-9001896645',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jaipur',
            addressRegion: 'Rajasthan',
            addressCountry: 'IN',
          },
          sameAs: [siteContent.contactInfo.instagramUrl],
        },
      }
    : [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteContent.brandName,
          url: siteContent.domain,
          description: seo.description,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteContent.brandName,
          url: siteContent.domain,
          logo: `${siteContent.domain}${siteContent.logo.src}`,
          email: siteContent.contactInfo.email,
          telephone: '+91-9001896645',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jaipur',
            addressRegion: 'Rajasthan',
            addressCountry: 'IN',
          },
          sameAs: [siteContent.contactInfo.instagramUrl],
        },
      ];

  const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return `
    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <link rel="canonical" href="${escapeHtml(seo.url)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(siteContent.brandName)}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:url" content="${escapeHtml(seo.url)}" />
    <meta property="og:image" content="${escapeHtml(seo.ogImage)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />
    <script type="application/ld+json">${serializedJsonLd}</script>
  `.trim();
}
