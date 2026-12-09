# More Bums on Seats: operations log

Living notes on how morebumsonseats.com is set up and why. Read this before
changing tracking, forms, email or deploys. Last updated: 9 December 2026.

## Brand

- More Bums on Seats is a Melbourne restaurant marketing agency and a sister
  brand of SEO for Restaurants (seoforestaurants.com). Owner: Andrea Abbondanza.
- Tone: playful, hospitality-only, "fill more tables". Main promise: busier
  quiet nights through local Google campaigns, social media and events.
- Contacts: hello@morebumsonseats.com, +61 424 987 759 (also WhatsApp),
  12 Yeneda St, Balwyn North VIC 3104.
- Case study figures come from seoforestaurants.com. Always rewrite them in our
  own words (no duplicate text). If a source page contradicts itself, use the
  headline metric only. Known contradictions: Vaporetto revenue (+63% headline,
  +32% in text) and Cafe Nate (+19.7% / +24.8% headline, +17% / +1.28% in text).
- Michele & Fabio (48h Pizza e Gnocchi Bar) were removed from the home page
  carousel and testimonials at the owner's request. The 48h case study page
  still quotes them: ask before changing it.

## Deploy

- Repo: github.com/fluxgateseo/morebumsoneats (Astro, static).
- Hosting: Cloudflare Workers (static assets), project `morebumsoneats`,
  account fluxgateseo@gmail.com. Workers Builds deploys every push to the
  production branch `claude/gallant-einstein-igw5j6` (about 1 minute).
- Other branches do not get preview URLs. Drafts live on `draft/*` branches.
- If pushes stop deploying: check Settings → Builds. On 9 Dec 2026 the fix was
  giving the "Cloudflare Workers and Pages" GitHub App access to this repo
  (github.com/settings/installations) and creating a new build API token.

## Tracking

| Tool | ID / where | Notes |
| --- | --- | --- |
| Google Tag Manager | GTM-MFRQGVC5 (account "More Bums on Seats", seoforestaurants@gmail.com) | The only container on the site. GTM-WL7J9HRP exists in another Google account, also points at the same GA4: do not install it. |
| GA4 | G-GNZS8JENC8, property 568325765 (account "Morebumsonseats") | Linked to Search Console. Key events: phone_click, whatsapp_click, booking_click. generate_lead to mark once it appears in Admin → Events → Recent events. |
| Microsoft Clarity | project zq236d0zxc, profile "Seo for Restaurants" | Loaded by GTM (Custom HTML, All Pages). A second GTM tag sends `clarity('event')` + `clarity('upgrade')` on every conversion event. Smart events still to create once API events show up. |
| Search Console | Domain property morebumsonseats.com (seoforestaurants@gmail.com) | Sitemap sitemap-index.xml submitted. |
| Bing Webmaster Tools | http://morebumsonseats.com/ (signed in with Google, seoforestaurants@gmail.com) | Imported from Search Console, sitemap submitted. |

Data layer events pushed by `src/scripts/modules/tracking.ts` and
`lead-forms.ts`: `generate_lead`, `whatsapp_click`, `phone_click`,
`booking_click`, `email_click`. GTM trigger "CE - Conversion events" catches
them for GA4 and Clarity. The Content Security Policy in `public/_headers`
must allow any new tracking domain.

## Forms and email

- All forms post to FormSubmit (`src/lib/forms.ts`). Recipient:
  seoforestaurants@gmail.com (activated). Every submission is copied to
  andrea@seoforestaurants.com via `_cc` (`site.forms.cc`). FormSubmit can take
  about 20 seconds to answer.
- Main calls to action: the contact form and WhatsApp. Both appear on the home
  page ("Empty tables on a Tuesday?" section) and on /contact/ ("Quiet nights?
  Let's fill them." plus the "Rather just chat?" WhatsApp card). Floating
  WhatsApp button on every page.
- Domain email stays on Hostinger (decided 8 Dec 2026, better deliverability
  for sending as hello@ from Gmail). MX: mx1/mx2.hostinger.com. Cloudflare
  Email Routing is intentionally off.
- Hostinger forwarder hello@morebumsonseats.com → andrea@seoforestaurants.com
  (copies kept), created and confirmed 9 Dec 2026.
- Gmail filters in andrea@seoforestaurants.com (9 Dec 2026), because form
  notifications and Hostinger emails were landing in Spam:
  1. `{from:formsubmit.co to:hello@morebumsonseats.com deliveredto:hello@morebumsonseats.com}`
     → never Spam, always important, category Primary.
  2. `{to:hospitalityuniversityacademy@gmail.com deliveredto:hospitalityuniversityacademy@gmail.com "hospitality club" hospclub_hq}`
     → never Spam (Hospitality Club / Hospitality University Academy, Teachable).
- Test submission on 9 Dec 2026 from /contact/ reached seoforestaurants@gmail.com
  and fired generate_lead.
- The free Hostinger business email plan for the domain shows an expiry date of
  19 Dec 2026 (auto-renew on).

## Booking

- TidyCal team "More Bums on Seats" (tidycal.com/team/more-bums-on-seats),
  session "Free 30-Minute Table-Filling Session", free, Google Meet, embedded
  on /booking/. Agenda: empty seats, how locals find you, leaks, table-filling
  plan.
- A disabled copy of the SEO for Restaurants session ("… (copy)") sits in the
  SEO for Restaurants team and can be deleted.

## SEO decisions

- /free-january/ is noindex and out of the sitemap (time-limited offer).
- Home title: "Restaurant Marketing Agency Melbourne | More Bums on Seats".
- Organization schema includes phone, address and areaServed Australia.

## Open items (9 Dec 2026)

1. Check that the _cc copy of form notifications reaches andrea@ (first test landed in Spam before the filter).
2. Mark generate_lead as a GA4 key event; create Clarity Smart events.
3. Publish the expanded case studies (branch `draft/case-studies-full-story`)
   after approval.
4. Bing Places import from Google Business Profile, only if the brand has a
   GBP listing.
5. New Meta pixel for More Bums on Seats, then add it to GTM.
