# Shas Mehandi Website

The website uses separate HTML pages for its page-specific content and a shared
client-side layout for the site header and footer.

## Shared Header and Footer

`js/site-layout.js` contains the single source for the top bar, navigation, and
footer. The main pages provide `#site-header` and `#site-footer` placeholders and
load this file before `js/script.js`. It inserts the shared layout synchronously
when each page loads, so the existing page URLs and navigation remain unchanged.

To update the header or footer, edit `js/site-layout.js`. Do not copy the markup
into the individual HTML pages.

## Pages

- `index.html` - Homepage
- `gallery.html` - Henna gallery
- `offers.html` - Redirects to the homepage Offers section
- `contact.html` - Contact form and details
- `about.html` - Redirects to the homepage About section

Page-specific content stays in its HTML file; links between pages remain regular
HTML links. The shared navigation links to the homepage Services and Offers
sections, the About section, and the FAQs. The legacy `offers.html` URL
redirects to the Offers section.

## Homepage and Contact Experience

- The homepage brings together Achievements, Services, About, client feedback,
  Offers, Service Areas, FAQs, and booking calls to action.
- The About section highlights mehndi's role in many celebrations and Aisha's
  15+ years of experience.
- The homepage uses a consistent charcoal-and-orange theme, with tighter
  section spacing and separators.
- A dismissible Current Offers teaser stays visible while browsing the
  homepage, links to the Contact page, and hides while the footer is visible.
- The Contact form uses a responsive two-column layout on wider screens and a
  single-column layout on mobile.

## Current Offers and Future Management Plan

Offers are currently hard-coded in `index.html`, both in the Current Offers
section and in the sticky teaser. Updating offer details currently requires
editing the page and deploying the site.

A CMS or API-backed offer editor is a future plan, not currently implemented.
The goal is to edit offers without changing page code and have both homepage
displays use the same source of data. The future solution should support:

- Creating, editing, and turning offers on or off.
- Offer titles, descriptions, and optional start/end dates.
- Keeping the full Offers section and sticky teaser in sync.
- Retaining the Enquire Now link to the Contact page.
- Appropriate access control if offer updates are managed through an online
  dashboard.

A Git-backed CMS could fit the current static-site approach, although changes
may trigger a deployment. A hosted CMS or API could publish updates without a
site redeployment, but would require additional service and access-control
setup.
