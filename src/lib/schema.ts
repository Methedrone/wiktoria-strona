import type { CollectionEntry } from 'astro:content';
import strona from '../content/strona.json';

export const SITE_URL = 'https://wiktoria.mahawir.pl';
export const SITE_NAME = 'Wiktoria Waszkiewicz — psycholog dziecięcy';
export const PERSON_ID = `${SITE_URL}/#wiktoria`;
export const BUSINESS_ID = `${SITE_URL}/#gabinet`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Plac Bohaterów 15',
  postalCode: '69-100',
  addressLocality: 'Słubice',
  addressRegion: 'lubuskie',
  addressCountry: 'PL',
};

export const absolute = (path: string) => new URL(path, SITE_URL).href;

function person() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'mgr Wiktoria Waszkiewicz',
    givenName: 'Wiktoria',
    familyName: 'Waszkiewicz',
    jobTitle: 'Psycholog dziecięcy',
    description: strona.seo.description,
    url: `${SITE_URL}/`,
    image: absolute('/images/wiktoria-waszkiewicz-480.jpg'),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Uniwersytet Wrocławski',
      url: 'https://www.uni.wroc.pl/',
    },
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Poradnia Psychologiczno-Pedagogiczna w Słubicach',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'ul. Sienkiewicza 28',
          postalCode: '69-100',
          addressLocality: 'Słubice',
          addressCountry: 'PL',
        },
      },
      {
        '@type': 'Organization',
        name: 'Przedszkole Samorządowe nr 4 „Krasnal Hałabała”',
        address: { '@type': 'PostalAddress', addressLocality: 'Słubice', addressCountry: 'PL' },
      },
      {
        '@type': 'MedicalBusiness',
        name: 'Gabinet GABLENKA',
        url: 'https://www.gablenka.com/',
        address: postalAddress,
      },
    ],
    knowsAbout: [
      'psychologia dziecięca',
      'psychologia rozwojowa',
      'diagnoza psychologiczna dzieci i młodzieży',
      'trudności emocjonalne',
      'lęk separacyjny',
      'spektrum autyzmu (ASD)',
      'ADHD',
      'niepełnosprawność intelektualna',
      'interwencja kryzysowa',
      'wsparcie rodziców',
      'konsultacje psychologiczne dla dorosłych',
    ],
    sameAs: [
      'https://www.linkedin.com/in/wiktoria-waszkiewicz-a0424a44b',
      'https://www.gablenka.com/',
    ],
  };
}

function business() {
  return {
    '@type': 'MedicalBusiness',
    '@id': BUSINESS_ID,
    name: 'mgr Wiktoria Waszkiewicz — psycholog dziecięcy',
    description:
      'Konsultacje psychologiczne dla dzieci, młodzieży i rodziców w Słubicach. Gabinet GABLENKA, Plac Bohaterów 15.',
    url: `${SITE_URL}/`,
    image: absolute('/og-image.png'),
    telephone: '+48535426017',
    priceRange: '190 zł',
    address: postalAddress,
    founder: { '@id': PERSON_ID },
    areaServed: [
      { '@type': 'City', name: 'Słubice' },
      { '@type': 'City', name: 'Górzyca' },
      { '@type': 'City', name: 'Rzepin' },
      { '@type': 'City', name: 'Cybinka' },
      { '@type': 'City', name: 'Ośno Lubuskie' },
      { '@type': 'City', name: 'Kostrzyn nad Odrą' },
    ],
  };
}

function faqPage() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: strona.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'pl-PL',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: strona.seo.title,
        description: strona.seo.description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        inLanguage: 'pl-PL',
      },
      person(),
      business(),
      faqPage(),
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function blogIndexJsonLd(posts: CollectionEntry<'blog'>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/blog/#webpage`,
        url: `${SITE_URL}/blog/`,
        name: 'Blog — psycholog dziecięcy w Słubicach',
        description:
          'Teksty o emocjach dzieci, lęku separacyjnym, pierwszej wizycie u psychologa i wspieraniu rozwoju dziecka.',
        isPartOf: { '@id': WEBSITE_ID },
        inLanguage: 'pl-PL',
        author: { '@id': PERSON_ID },
        hasPart: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.data.title,
          url: absolute(`/blog/${post.id}/`),
          datePublished: post.data.pubDate.toISOString(),
        })),
      },
      breadcrumbs([
        { name: 'Strona główna', path: '/' },
        { name: 'Blog', path: '/blog/' },
      ]),
    ],
  };
}

export function blogPostJsonLd(post: CollectionEntry<'blog'>) {
  const url = absolute(`/blog/${post.id}/`);
  const modified = post.data.updatedDate ?? post.data.pubDate;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.data.title,
        description: post.data.description,
        datePublished: post.data.pubDate.toISOString(),
        dateModified: modified.toISOString(),
        inLanguage: 'pl-PL',
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
        image: absolute('/og-image.png'),
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        isPartOf: { '@id': WEBSITE_ID },
        keywords: post.data.tags.join(', '),
      },
      breadcrumbs([
        { name: 'Strona główna', path: '/' },
        { name: 'Blog', path: '/blog/' },
        { name: post.data.title, path: `/blog/${post.id}/` },
      ]),
    ],
  };
}
