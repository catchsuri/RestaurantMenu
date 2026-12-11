# Recipe Secrets: Restaurant Website Specification

Version 1.0. Hand this file to Claude Code together with the prompt at the end.

---

## 1. Overview

**Business name:** Recipe Secrets
**Type:** Restaurant (dine-in, with optional takeaway)
**Purpose:** A fast, mobile-first marketing site that shows the menu, tells the restaurant's story, and makes it easy for visitors to find, contact, and book the restaurant.

**Goals**
- Visitors can find the menu, opening hours, and location within 10 seconds on a phone.
- Visitors can call, get directions, or request a reservation in one tap or click.
- The site ranks for local searches such as "Recipe Secrets [city]" and "[cuisine] restaurant [city]".

**Out of scope for v1:** Online payments, a full ordering cart, user accounts, and a staff admin panel. The menu is managed through a data file (see Section 6), so the owner can edit it without coding.

---

## 2. Placeholders to fill in before building

Claude Code should use clearly marked placeholder values until the owner supplies real content. Never invent reviews, awards, or prices.

| Item | Placeholder value |
|---|---|
| Restaurant name | Recipe Secrets |
| Tagline | [Tagline] |
| Address | [Street, City, Postcode, Country] |
| Phone | [+XX XXX XXX XXXX] |
| Email | [info@example.com] |
| Opening hours | [Mon–Sun, lunch and dinner times] |
| Cuisine style | [e.g. Indian, Italian, Fusion] |
| Reservation link | [e.g. OpenTable URL, or "phone only"] |
| Order link | [e.g. delivery platform URL, or "none"] |
| Instagram / Facebook / Google Business URLs | [URLs] |
| Logo and brand colours | [Provide files or hex codes] |
| Hero and gallery photos | [Provide image files] |

---

## 3. Recommended tech stack

- **Framework:** Next.js (App Router) with static export, or Astro. Both produce fast static pages that are easy to host.
- **Styling:** Tailwind CSS.
- **Content:** Menu and opening hours stored as JSON or Markdown files in `/content`.
- **Contact and reservation forms:** Formspree or a similar form service, with a `FORM_ENDPOINT` environment variable. No database in v1.
- **Map:** Google Maps embed using only the address string (no API key needed for a basic embed).
- **Hosting:** Vercel, Netlify, or GitHub Pages.
- **Images:** Optimised with the framework's image component, in WebP or AVIF format.

---

## 4. Sitemap

```
/                 Home
/menu             Menu (full menu, with category filters)
/about            Our story
/gallery          Photo gallery
/reviews          Customer reviews (only real, permitted quotes)
/events           Private dining and catering enquiries
/contact          Contact details, map, hours, and contact form
/reservations     Reservation form or external booking link
/blog             Recipes and cooking tips (optional for launch, see Section 5)
/blog/[slug]      Individual article
/privacy          Privacy policy
/terms            Terms of use
/404              Custom "page not found" page
```

**Navigation:** A header with Home, Menu, About, Gallery, Events, Contact, and a prominent "Book a Table" button. Mobile uses a hamburger menu. The footer repeats the address, hours, phone, social links, and the privacy and terms links.

---

## 5. Page requirements

### 5.1 Home (`/`)
- Full-width hero image with the restaurant name, tagline, and two buttons: "View Menu" and "Book a Table".
- Short introduction (2–3 sentences) about the restaurant.
- "Signature dishes" section: 3–4 featured menu items with photo, name, and short description.
- "Opening hours and location" strip showing today's status (Open now / Closed), the address, and a "Get Directions" link.
- Reviews teaser: 2–3 quotes, with a link to `/reviews`. Hide this section if no approved quotes exist.
- Footer call to action: "Join our newsletter" (optional) or "Call us".

### 5.2 Menu (`/menu`)
- Menu grouped by category (Starters, Mains, Desserts, Drinks, and so on), generated from the data file.
- Each item shows: name, description, price, and dietary icons (V vegetarian, VG vegan, GF gluten-free, spicy level 1–3).
- Category filter buttons and a dietary filter (for example, "Show vegetarian only").
- Items marked `available: false` are hidden or shown as "Sold out".
- "Download PDF menu" button linking to `/public/menu.pdf`.
- Note at the bottom: "Please inform our staff of any allergies."

### 5.3 About (`/about`)
- Owner or chef story, with a photo.
- Philosophy or cooking approach, in 2–4 short paragraphs.
- Optional team section with photos and roles.

### 5.4 Gallery (`/gallery`)
- Responsive masonry or grid layout of photos (food, interior, team).
- Click opens a lightbox with previous and next buttons, and keyboard support (Esc to close, arrow keys to navigate).
- Lazy-loaded images with alt text. Alt text is required for every image.

### 5.5 Reviews (`/reviews`)
- Only real customer quotes that the owner has approved, shown with a first name or initial and the date.
- Link to the Google Business Profile and TripAdvisor (if applicable) to read all reviews.
- Do not generate or embed fake reviews.

### 5.6 Events and catering (`/events`)
- Description of private dining, parties, and catering options.
- Enquiry form: name, email, phone, event date, number of guests, event type, message.
- Confirmation message after submission.

### 5.7 Contact (`/contact`)
- Address, phone (tap to call on mobile), email (mailto link), and opening hours table.
- Embedded Google Map centred on the address.
- Contact form: name, email, phone (optional), subject dropdown (General, Reservation, Catering, Feedback), message, and a consent checkbox for the privacy policy.
- Validation on the client side and the server side. Show clear error messages.
- Spam protection: honeypot field and a CAPTCHA or Turnstile check.

### 5.8 Reservations (`/reservations`)
- If a booking provider is used, show a "Book Now" button linking to it, and a note on the phone number as a fallback.
- If built in-house, a form with: name, email, phone, date, time, number of guests, special requests. Show available time slots from a configuration file in v1 (no live availability).
- Confirmation message: "Thank you. We'll confirm your booking by email or phone."

### 5.9 Blog (`/blog`) (optional for launch)
- Index page listing articles with image, title, date, and summary.
- Article page with title, date, author, reading time, body, and "Back to blog" link.
- Articles are Markdown files in `/content/blog`.
- Each article has its own meta title and description.

### 5.10 Privacy, terms, and 404
- Privacy policy: explain what data the contact and reservation forms collect and how it is used. Include placeholder text the owner must review.
- Terms of use: placeholder text the owner must review.
- 404 page: friendly message with links to Home and Menu.

---

## 6. Content data model

Store menu data in `/content/menu.json`. Example structure:

```json
{
  "categories": [
    {
      "id": "starters",
      "name": "Starters",
      "items": [
        {
          "id": "sample-starter-1",
          "name": "[Dish name]",
          "description": "[Short description]",
          "price": 0.00,
          "currency": "[SGD/USD/etc.]",
          "image": "/images/menu/[file].webp",
          "dietary": ["vegetarian", "gluten-free"],
          "spiceLevel": 0,
          "available": true,
          "featured": false
        }
      ]
    }
  ]
}
```

Store opening hours in `/content/hours.json`, with a `specialHours` array for holidays. Store site settings (name, address, phone, social links, and `FORM_ENDPOINT`) in `/content/site.json` or environment variables.

---

## 7. Design requirements

- **Mobile-first:** Layouts work from 360px wide upwards. Test at 360, 768, 1024, and 1440px.
- **Look and feel:** Warm, appetising, and uncluttered. Use the owner's brand colours, with at least a 4.5:1 contrast ratio for text.
- **Typography:** One display font for headings and one readable font for body text. Body text at least 16px.
- **Components:** Header, footer, button (primary and secondary), card, menu item, hours table, form fields with labels and error states, lightbox, and toast or inline confirmation messages.
- **Dark mode:** Not required for v1.
- **Animations:** Subtle only. Respect `prefers-reduced-motion`.

---

## 8. Functional requirements

1. Navigation works on all pages and is keyboard accessible.
2. "Open now" status on the home page is calculated from the opening hours data and the visitor's local time.
3. Menu filters update the list without a page reload.
4. Forms validate input, show errors next to fields, and send data to `FORM_ENDPOINT`. A success message appears on success, and a retry message on failure.
5. Phone numbers use `tel:` links. Email addresses use `mailto:` links.
6. Map and external links open in a new tab with `rel="noopener noreferrer"`.
7. The site works without JavaScript for core content (home, menu, contact details).
8. A cookie or consent notice appears only if analytics is enabled.

---

## 9. SEO and performance

- Unique `<title>` and meta description for each page, including the restaurant name and location.
- Open Graph and Twitter card tags, with a share image.
- `LocalBusiness` schema (JSON-LD) on the home and contact pages: name, address, phone, opening hours, cuisine, and menu URL.
- `Restaurant` or `Menu` schema on the menu page where appropriate.
- Auto-generated `sitemap.xml` and `robots.txt`.
- Clean, human-readable URLs.
- Targets: Lighthouse score of 90+ for Performance, Accessibility, Best Practices, and SEO on mobile.
- Images compressed and sized. No layout shift from images (set width and height).

---

## 10. Analytics and tracking (optional)

- Google Analytics 4 or Plausible, enabled only when `ANALYTICS_ID` is set.
- Track events: click on "Book a Table", click on phone number, click on "Get Directions", menu PDF download, form submissions.

---

## 11. Accessibility

- WCAG 2.1 AA as the target.
- Semantic HTML (header, nav, main, footer, headings in order).
- Skip-to-content link.
- Visible focus states.
- Alt text for all meaningful images; empty alt for decorative images.
- Form labels linked to inputs; errors announced to screen readers.

---

## 12. Security and privacy

- Use HTTPS only.
- Sanitise and validate all form input on the server or form service side.
- Do not store personal data beyond what the form service requires.
- Do not expose API keys or endpoint secrets in client code (use environment variables where needed).
- Keep dependencies up to date.

---

## 13. Deliverables from Claude Code

1. Working source code in a Git repository, with a clear folder structure.
2. `README.md` with setup, run, build, and deploy instructions.
3. `.env.example` listing all required environment variables.
4. Content files filled with placeholder data, clearly marked.
5. A deployment-ready build (`npm run build`) with no errors or warnings.
6. Basic tests for form validation and the "Open now" logic.

---

## 14. Acceptance criteria

- [ ] All pages in Section 4 exist and load without errors.
- [ ] Menu displays from `menu.json`; filters and PDF download work.
- [ ] Contact, reservation, and event forms validate, submit, and show confirmation.
- [ ] Phone, email, directions, and booking links work on mobile.
- [ ] "Open now" status is correct against `hours.json`.
- [ ] Site is fully responsive at 360, 768, 1024, and 1440px.
- [ ] Lighthouse mobile score is 90+ across the four categories on the home and menu pages.
- [ ] Every image has alt text.
- [ ] Keyboard navigation works across the site.
- [ ] `LocalBusiness` schema validates in Google's Rich Results Test.
- [ ] No fake reviews, awards, or prices appear in the code.
- [ ] `npm run build` completes with no errors.

---

## 15. Open questions for the owner

1. Which city and country is the restaurant in? (Affects currency, date format, and SEO.)
2. Do you take reservations? If so, through which provider?
3. Do you offer takeaway or delivery? Which platforms?
4. Do you host private events or catering?
5. Do you want a blog for recipes at launch?
6. Which languages should the site support?
7. Who will update the menu, and how often?
