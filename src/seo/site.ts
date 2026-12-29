// Single source of truth for technical SEO, icons and social share images.
// Change the domain here ONCE and every canonical link, sitemap entry and share
// tag follows it. Keep public/sitemap.xml and public/robots.txt in sync if it changes.

export const SITE = {
  name: 'Crowned Women and Family Community Services',
  shortName: 'CWFCS',
  tagline: 'Empowering Women. Strengthening Families. Building Community.',
  // Canonical host. No trailing slash. The live host must match this exactly.
  domain: 'https://crownedwomenandfamilycommunityservices.org',
  email: 'crownedwomencommunityservices@gmail.com',
  street: '6850 Milcreek Drive, Suite 101C',
  city: 'Mississauga',
  region: 'ON',
  country: 'CA',
  areaServed: ['Peel Region', 'Mississauga', 'Brampton', 'Caledon'],
  themeColor: '#35200B',
  backgroundColor: '#35200B',
  locale: 'en_CA',
  localeAlt: 'fr_CA',

  // Logo is the official client mark, in the sizes each use needs (public/media/brand/).
  logoOriginal: '/media/photos/croned-logo-zfvshh.webp',
  // On-page mark, displayed in the header, footer and 404 page.
  logoMark: '/media/photos/croned-logo-zfvshh-160x160.webp',
  // 512 x 512 square used by Organization structured data + app icons.
  icon512: '/media/brand/croned-logo-zfvshh-512-pad.png',
  icon192: '/media/brand/croned-logo-zfvshh-192-pad.png',
  icon180: '/media/brand/croned-logo-zfvshh-180-pad.png',
  icon32: '/media/brand/croned-logo-zfvshh-32-pad.png',
  icon16: '/media/brand/croned-logo-zfvshh-16-pad.png',
  // Branded 1200 x 630 share card: logo centred on the brand background.
  shareImage: 'https://crownedwomenandfamilycommunityservices.org/media/share/croned-logo-zfvshh-1200x630.jpg',
  shareImageSquare: 'https://crownedwomenandfamilycommunityservices.org/media/share/croned-logo-zfvshh-1200x1200.jpg',
  shareImageAlt: 'Crowned Women and Family Community Services logo on a deep plum background',
} as const;

/** Absolute URL for a site path, e.g. absoluteUrl('/about') -> https://crownedwomenandfamilycommunityservices.org/about */
export function absoluteUrl(path: string): string {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  return `${SITE.domain}${clean}`;
}

export interface PageSeo {
  /** Real route path, used for the canonical URL and the sitemap. */
  path: string;
  /** Optional 1200 x 630 share picture for this page (defaults to SITE.shareImage). */
  image?: string;
  imageAlt?: string;
  /** schema.org type for the page-level WebPage node. */
  type: string;
  robots: string;
  priority: string;
}

/** Share pictures (1200 x 630) of this repository: public/media/share/ */
const photo = (name: string) => `${SITE.domain}/media/share/${name}-1200x630.jpg`;

const INDEXABLE = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

// One entry per public route. Keys match the i18n `meta.*` keys.
export const PAGES: Record<string, PageSeo> = {
  home: { path: '/', type: 'WebPage', robots: INDEXABLE, priority: '1.0' },
  about: { path: '/about', image: photo('marita-ex-dir-w2dmin'), imageAlt: 'Marita, Executive Director of Crowned Women and Family Community Services', type: 'AboutPage', robots: INDEXABLE, priority: '0.8' },
  services: { path: '/services', image: photo('whatsapp-image-2026-11-08-at-17-49-10-1-qhwznh'), imageAlt: 'Volunteers sorting groceries at the Crowned Table', type: 'CollectionPage', robots: INDEXABLE, priority: '0.9' },
  cgirls: { path: '/cgirls', type: 'WebPage', robots: INDEXABLE, priority: '0.9' },
  events: { path: '/events', type: 'CollectionPage', robots: INDEXABLE, priority: '0.7' },
  partners: { path: '/partners', type: 'CollectionPage', robots: INDEXABLE, priority: '0.7' },
  involved: { path: '/get-involved', image: photo('whatsapp-image-2026-11-08-at-17-49-10-4-ae71yl'), imageAlt: 'A smiling volunteer at the Crowned Table', type: 'WebPage', robots: INDEXABLE, priority: '0.8' },
  gallery: { path: '/gallery', image: photo('whatsapp-image-2026-11-08-at-17-49-10-1-qhwznh'), imageAlt: 'Volunteers sorting groceries at the Crowned Table', type: 'CollectionPage', robots: INDEXABLE, priority: '0.7' },
  contact: { path: '/contact', type: 'ContactPage', robots: INDEXABLE, priority: '0.8' },
  notFound: { path: '/404', type: 'WebPage', robots: 'noindex, follow', priority: '0' },
};