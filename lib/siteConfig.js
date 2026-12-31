/**
 * Centralized Site Configuration for 13 Dreams Consultants
 * Guarantees production canonical URLs, structured data, and business facts.
 */

export const siteConfig = {
  siteName: '13 Dreams Consultants Private Limited',
  shortName: '13 Dreams',
  tagline: 'Best Study Abroad Consultants & Visa Experts in India',
  siteUrl: 'https://www.13dreamsconsultants.com', // Strict canonical production URL (matches Vercel primary domain)
  phone: '+91 84454 95805',
  phoneAlt: '+91 95206 67842',
  whatsapp: '+91 97590 53463',
  email: 'contact@13dreamsconsultants.com',
  director: 'Mr. Harpreet Singh',
  foundingYear: 2011,
  googleRating: '4.8',
  googleReviewCount: '116',
  googleMapsUrl: 'https://maps.google.com/maps?cid=0x39a0073e0285cc55:0xc22bb507faa8a382',
  offices: [
    {
      city: 'Bareilly',
      name: '13 Dreams Consultants - Bareilly Head Office',
      streetAddress: '2nd Floor, Luthra Tower, C-56, Opp. LIC Building, below Diago Cafe, Ekta Nagar',
      addressLocality: 'Bareilly',
      addressRegion: 'Uttar Pradesh',
      postalCode: '243122',
      addressCountry: 'IN',
      telephone: '+91 84454 95805',
      latitude: '28.3670',
      longitude: '79.4304',
      openingHours: 'Mo-Sa 09:30-18:00',
    },
    {
      city: 'Khatima',
      name: '13 Dreams Consultants - Khatima Branch',
      streetAddress: 'Near Toll Plaza, Nanakmatta–Khatima Road, Banusi',
      addressLocality: 'Khatima',
      addressRegion: 'Uttarakhand',
      postalCode: '262308',
      addressCountry: 'IN',
      telephone: '+91 95206 67842',
      latitude: '28.9213',
      longitude: '79.9678',
      openingHours: 'Mo-Sa 09:30-18:00',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/13dreamsconsultants/',
    youtube: 'https://www.youtube.com/channel/UC2ysHlAkujP6vUzpn7ZE-tA/featured',
    facebook: 'https://www.facebook.com/13Dreamsconsultants',
    whatsapp: 'https://wa.me/+919759053463',
  },
};

/**
 * Returns an absolute URL based on the canonical domain
 * @param {string} path 
 * @returns {string}
 */
export function getCanonicalUrl(path = '') {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') return siteConfig.siteUrl;
  return `${siteConfig.siteUrl}${cleanPath.replace(/\/$/, '')}`;
}

/**
 * Strips any trailing brand suffix so Next.js title.template never doubles it.
 * @param {string} title
 * @returns {string}
 */
export function stripBrandSuffix(title = '') {
  return String(title)
    .replace(/\s*[|\-–—]\s*13\s*Dreams(?:\s*Consultants?(?:\s*Bareilly)?)?\s*$/i, '')
    .trim();
}
