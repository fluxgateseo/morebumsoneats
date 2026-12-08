/**
 * Global site configuration.
 * Business details live here so every page, component and
 * structured-data block reads from a single source of truth.
 */
export const site = {
  name: 'More Bums on Seats',
  shortName: 'MBOS',
  url: 'https://morebumsonseats.com',
  locale: 'en_US',
  lang: 'en',
  tagline: 'Fill more tables. Grow revenue.',
  description:
    'Restaurant marketing agency helping restaurants, bars and dining venues fill more tables with tailored campaigns that boost bookings and revenue.',
  themeColor: '#1466F5',
  contact: {
    email: 'hello@morebumsonseats.com',
    /** Australian WhatsApp number in international format, digits only (e.g. 61400000000). Empty hides the buttons. */
    whatsapp: '61424987759',
    /** Phone shown on the site (display) and used in tel: links. */
    phone: '+61 424 987 759',
    phoneHref: 'tel:+61424987759',
  },
  tracking: {
    /** Google Tag Manager container. GA4 (G-GNZS8JENC8) and the Meta pixel are configured inside GTM. */
    gtmId: 'GTM-MFRQGVC5',
  },
  forms: {
    /**
     * Inbox that receives contact and newsletter submissions via FormSubmit.
     * After activating the form, you can replace this with the random alias
     * FormSubmit emails you, so the real address isn't visible in the HTML.
     */
    recipient: 'seoforestaurants@gmail.com',
  },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    x: 'https://x.com/',
    tiktok: 'https://tiktok.com/',
  },
  defaultOgImage: 'photo-1414235077428-338989a2e8c0',
} as const;

export type Site = typeof site;
