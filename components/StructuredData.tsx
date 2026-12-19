import type { Metadata } from 'next';

// Dati strutturati schema.org (JSON-LD).
// Organization e WebSite stanno nel layout (una volta per pagina);
// WebPage va su ogni pagina e si collega ai due tramite @id.

export const SITE_URL = 'https://perseo.biz';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#lorenzo-curia`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function SiteJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: 'Perseo',
            alternateName: 'Perseo - Digital & Growth',
            url: `${SITE_URL}/`,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/logo-perseo-orizzontale.png`,
            },
            email: 'info@perseo.biz',
            description:
              'Consulenza di digital marketing: SEO, Google Ads e Meta Ads per aziende e professionisti.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Cosenza',
              addressRegion: 'CS',
              postalCode: '87100',
              addressCountry: 'IT',
            },
            founder: { '@id': PERSON_ID },
            sameAs: ['https://www.linkedin.com/company/perseoalsud/'],
            knowsAbout: ['SEO', 'Google Ads', 'Meta Ads', 'Digital Marketing'],
          },
          {
            '@type': 'Person',
            '@id': PERSON_ID,
            name: 'Lorenzo Curia',
            url: `${SITE_URL}/chi-sono/`,
            jobTitle: 'Digital Strategist',
            worksFor: { '@id': ORG_ID },
          },
          {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            url: `${SITE_URL}/`,
            name: 'Perseo',
            inLanguage: 'it-IT',
            publisher: { '@id': ORG_ID },
          },
        ],
      }}
    />
  );
}

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

interface WebPageJsonLdProps {
  path: string; // es. "/contatti/" (con slash finale, come i permalink)
  metadata?: Metadata;
  name?: string;
  description?: string;
  type?: PageType;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

export function WebPageJsonLd({
  path,
  metadata,
  name,
  description,
  type = 'WebPage',
  image,
  datePublished,
  dateModified,
}: WebPageJsonLdProps) {
  const url = `${SITE_URL}${path}`;
  const pageName = name ?? (typeof metadata?.title === 'string' ? metadata.title : undefined);
  const pageDescription = description ?? metadata?.description ?? undefined;

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        ...(pageName && { name: pageName }),
        ...(pageDescription && { description: pageDescription }),
        inLanguage: 'it-IT',
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORG_ID },
        ...(type === 'AboutPage' && { mainEntity: { '@id': PERSON_ID } }),
        ...(image && {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: image.startsWith('http') ? image : `${SITE_URL}${image}`,
          },
        }),
        ...(datePublished && { datePublished }),
        ...(dateModified && { dateModified }),
      }}
    />
  );
}
