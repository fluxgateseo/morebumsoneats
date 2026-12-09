/**
 * Long-form detail for each case study page (DRAFT, awaiting owner approval).
 *
 * Rewritten in our own words from the full write-ups on seoforestaurants.com
 * (`sourceUrl` in case-studies.ts) so the two sites don't carry duplicate text.
 * Figures match the headline metrics already shown on each page; where the
 * source page contradicts itself, only the headline figure is used.
 */
export interface CaseStudyDetail {
  /** Who the venue is and what it's known for. */
  venue: string;
  /** Where things stood before the work started. */
  starting: string[];
  /** What we did, step by step. */
  approach: { title: string; text: string }[];
  /** One short paragraph per headline metric, in the same order as `metrics`. */
  resultsDetail: string[];
  /** What other venues can take from this. */
  lessons: string[];
}

const omarVenueLessons = [
  'Word of mouth stops growing on its own once nearby venues show up first on Google. Being easy to find is now part of the service.',
  'One clear, accurate Google listing and a fast website that takes bookings do more than a scatter of half-finished profiles.',
  'Look past your own suburb. Diners searching from the next postcode are often one good listing away from booking.',
];

export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  'cosi-bar-ristorante': {
    venue:
      'Cosi Bar Ristorante is an Italian restaurant in South Yarra run by owner Omar El Deek. Its regulars come back for the food, the service and the warm, family-style welcome.',
    starting: [
      'Cosi was spared the long dine-in shutdowns that hit other venues, but it had almost nothing online. There was no strong website, no well-kept Google listing and no simple way for new diners to find it or book.',
      'Nearby restaurants were already using search and social to stay front of mind. Cosi was still relying on walk-ins and word of mouth, and it was losing ground to venues that were simply easier to find.',
    ],
    approach: [
      {
        title: 'A full audit first',
        text: 'We mapped every place Cosi appeared online, from its Google listing to directories and its old site, to see where diners were dropping off before they booked.',
      },
      {
        title: 'Google listing and local search',
        text: 'We rebuilt the Google Business Profile and made the name, address and phone number match everywhere. Then we targeted the searches locals actually use in South Yarra, Prahran, Richmond, Windsor and the CBD.',
      },
      {
        title: 'Rebrand and a new website',
        text: 'Working with the team, we refreshed the brand and rebuilt the website around the food and the room, with fresh professional photos and a clear path to call or book.',
      },
      {
        title: 'Content and steady tuning',
        text: 'Regular content kept the site fresh, and we tracked calls, bookings and orders month by month, adjusting what was working.',
      },
    ],
    resultsDetail: [
      'Revenue rose 44% between August 2023 and February 2024, compared with January to July 2023.',
      'Phone calls, table bookings and takeaway orders together grew by 152.14%, as diners from South Yarra and the surrounding suburbs started finding Cosi first.',
      'The share of website visitors who went on to call or book rose by 157.97%. The new site turned interest into bookings far more often than the old one.',
    ],
    lessons: omarVenueLessons,
  },

  vaporetto: {
    venue:
      'Vaporetto Bar & Eatery is a Hawthorn venue from owner and chef Omar El Deek, built on good food, sharp service and genuine hospitality.',
    starting: [
      'Like its sister venues, Vaporetto had a loyal crowd but a thin online presence. Without a strong website or an active Google listing, it was hard for new diners to discover and hard for regulars to stay in touch.',
      'Competitors in the area were winning searches that Vaporetto never showed up for, so every new booking depended on people already knowing the name.',
    ],
    approach: [
      {
        title: 'A home page built for Hawthorn',
        text: 'We rewrote the main landing page around Hawthorn and the suburbs that feed it: Kew, Camberwell, Balwyn, Malvern, Mont Albert, Glen Iris, Clifton Hill and the CBD.',
      },
      {
        title: 'Google listing and local rankings',
        text: 'We optimised the Google Business Profile and the keywords Vaporetto targets, so it appears in local results and on Maps when people nearby search for dinner.',
      },
      {
        title: 'Rebrand and website redesign',
        text: 'A refreshed brand and a redesigned website put the menu, the room and the events offer up front, with booking one tap away.',
      },
    ],
    resultsDetail: [
      'Revenue rose 63% between August 2023 and February 2024, compared with January to July 2023.',
      'Phone calls, bookings and takeaway orders grew by 173.17%, including more enquiries for private events as well as everyday dining.',
      'The website’s conversion rate rose by 196.1%, so far more of the people who found Vaporetto online went on to book.',
    ],
    lessons: omarVenueLessons,
  },

  cucinetta: {
    venue:
      'Cucinetta is an Italian restaurant in South Yarra, also led by Omar El Deek, known for its food, its service and the warmth of its team.',
    starting: [
      'Cucinetta faced the same problem as its sister venues: plenty of goodwill offline, very little online. It had no strong digital channels to reach new diners or keep regulars coming back.',
      'Meanwhile, other South Yarra restaurants were investing in search and social and catching the diners Cucinetta was missing.',
    ],
    approach: [
      {
        title: 'Local search across the inner south-east',
        text: 'We built Cucinetta’s local search around South Yarra and the neighbouring areas it draws from: Prahran, Windsor, Richmond, Albert Park and the CBD.',
      },
      {
        title: 'Rebrand and website rebuild',
        text: 'A rebrand and a rebuilt website gave diners a clear picture of the food and an easy way to book, call or order.',
      },
      {
        title: 'Events and everyday dining',
        text: 'Local SEO work promoted both regular dining and special events, so Cucinetta could fill tables on quiet nights and for functions.',
      },
    ],
    resultsDetail: [
      'Revenue rose 31% between August 2023 and February 2024, compared with January to July 2023.',
      'Phone calls, bookings and takeaway orders grew by 188.43%, with new and returning diners finding Cucinetta more easily.',
      'The conversion rate rose by 277.09%. A simpler booking path meant far more visitors turned into confirmed bookings.',
    ],
    lessons: omarVenueLessons,
  },

  '48h-pizza-e-gnocchi-bar': {
    venue:
      '48h Pizza e Gnocchi Bar serves traditional Italian recipes made with quality ingredients from two Melbourne venues, in South Yarra and Elsternwick.',
    starting: [
      'The restaurant had loyal regulars but needed new diners from the surrounding suburbs. The market was crowded, tastes kept shifting and competitors were using fresh marketing ideas to stand out.',
      'To keep growing, 48h needed to be far more visible online without losing the authentic, quality-first identity its regulars love.',
    ],
    approach: [
      {
        title: 'Two venues, one local strategy',
        text: 'We set up local search for both locations and the suburbs around them, including Richmond, Toorak, Prahran, Malvern, St Kilda East, South Melbourne, Elwood, Ripponlea, Caulfield and Brighton.',
      },
      {
        title: 'Rebrand and a new website',
        text: 'A refreshed brand and a redeveloped website put the recipes and the quality of the ingredients front and centre, with an easy path to book or order.',
      },
      {
        title: 'Awareness for dining and events',
        text: 'Ongoing local SEO raised awareness with new diners while keeping regulars engaged, and positioned 48h for both everyday meals and special occasions.',
      },
    ],
    resultsDetail: [
      'Revenue rose 33% in January and February 2024, compared with January to December 2023.',
      'Phone calls, bookings and delivery orders grew by 42.5%, driven by stronger visibility in the targeted suburbs.',
      'The conversion rate rose by 12.4%, as the new website made it simpler to go from browsing to booking.',
    ],
    lessons: [
      'With more than one venue, each location needs its own local presence. Diners search near where they are, not for your brand.',
      'You can modernise how you look online without changing what makes you authentic.',
      'Delivery and table bookings grow together when the website makes both easy.',
    ],
  },

  'piccolino-pizza': {
    venue:
      'Piccolino is a neighbourhood trattoria and pizzeria in Fitzroy North. Head Chef and Partner Andrea Fioriti cooks to a “what’s fresh today” philosophy inspired by his Italian home.',
    starting: [
      'In 2020, Melbourne’s lockdowns closed dining rooms and revenue fell sharply. Rather than wait it out, Piccolino invested in SEO, local SEO and social media campaigns to stay visible and be ready for reopening.',
    ],
    approach: [
      {
        title: 'Local search around Fitzroy North',
        text: 'We targeted Fitzroy North and the suburbs around it: Carlton, Collingwood, Clifton Hill, Thornbury, Abbotsford and Northcote.',
      },
      {
        title: 'Rebrand and website rebuild',
        text: 'A refreshed brand and a rebuilt website brought the food, the room and the booking options together in one place.',
      },
      {
        title: 'Tables and functions',
        text: 'Local SEO work promoted both everyday tables and functions, so the venue could fill the room more often.',
      },
    ],
    resultsDetail: [
      'Revenue rose 58% from May 2021 to February 2024, compared with April 2020 to April 2021.',
      'Phone calls, bookings and takeaway orders grew by 201.96%. Takeaway carried the venue through lockdown, and calls and bookings took off once the room reopened.',
      'The conversion rate rose by 355.55%, so many more website visitors went on to call or book. With revenue growing steadily, the team chose to cut opening days from six to five.',
    ],
    lessons: [
      'Visibility built during a slow period pays off when demand comes back.',
      'Strong local search can grow revenue enough to trade hours for a better work-life balance.',
      'Takeaway and dine-in can support each other when diners know where to find you.',
    ],
  },

  'cafe-nate': {
    venue:
      'Cafe Nate is a café in Roseville, New South Wales. Owner Peach runs it with a flavour-packed menu, great coffee and a space that feels like home.',
    starting: [
      'Cafe Nate serves two very different crowds: loyal older regulars and younger guests who drop in less often. Marketing has to speak to both, and the menu needs to stay fresh to keep them coming back.',
      'As a small business, the team also had to balance the time and cost of online marketing with running the café day to day.',
    ],
    approach: [
      {
        title: 'Content for both crowds',
        text: 'We planned content that speaks to both groups: signature dishes for the regulars and new menu items for younger guests.',
      },
      {
        title: 'Google listing and local keywords',
        text: 'We claimed and optimised the café’s Google listing with accurate details and the local searches that matter in Roseville.',
      },
      {
        title: 'Menu and reviews',
        text: 'We optimised the website menu and kept it up to date, and encouraged happy guests to leave reviews, answering them promptly.',
      },
    ],
    resultsDetail: [
      'Revenue rose 19.7% from February to May 2024, compared with October 2023 to January 2024.',
      'Phone calls and bookings grew by 24.8%, as more locals found the café online.',
      'The conversion rate rose by 35.9%, so more of the people who visited the website went on to call or book.',
    ],
    lessons: [
      'Small venues see results quickly when the Google listing and menu are accurate and up to date.',
      'Reviews are marketing. Asking for them and replying builds trust with new guests.',
      'Different guests need different messages, even on the same menu.',
    ],
  },
};
