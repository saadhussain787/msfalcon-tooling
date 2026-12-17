# MS Falcon Tooling (`https://msfalcon.ca/`) — Before & After Client Snapshot

**Captured:** 2026-12-16  
**Original URL:** https://msfalcon.ca/  
**Rebuild Location:** `clients/msfalcon/`

---

## 1. "Before" Snapshot (Live `msfalcon.ca` Audit)
- **Overall Site Health Score:** 73 / 100 (Lowest pages: `/services/` at 68/100, `/contact/` at 69/100)
- **Measured Server Response (TTFB):** 1,254 ms (over 1.2 seconds just to start loading)
- **Broken / Unfinished Items Found:**
  1. **Unfinished Footer Notice:** Live site still displays `"Beta Version, Images used for Development Purpose"` in the footer.
  2. **Typo in Core Services:** Lists `"Gigs and Fixtures"` instead of **Jigs and Fixtures**.
  3. **Missing Homepage `<h1>`:** No main `<h1>` headline tag on the homepage, hurting Google & AI search rankings.
  4. **Duplicate Pages:** `/contact/`, `/Contact`, and `/Contact/` all exist as separate duplicate URLs with the same title tag.
  5. **Overlong Meta Descriptions:** 301–400 characters (Google cuts them off around 155–160 characters).
  6. **Thin Copy on Key Pages:** `/contact/` only has 52 words; `/services/` only has 179 words.
  7. **Missing Image `alt` Tags:** Images on `/services/` and `/contact/` lack descriptive `alt` text.
  8. **Unclickable Phone Numbers & Math Captcha Friction:** Phone numbers aren't tap-to-call (`tel:`) links on mobile, and the quote form uses a math captcha (`12+49=?`) instead of a smooth RFQ flow.
  9. **Stock Watermark Image:** Uses an `istockphoto` image on `/services/`.
  10. **No Local SEO / Clear Location in Hero:** Doesn't highlight **Scarborough, Ontario** or their **Bureau Veritas / CAMSC** & **Magna / ABC Group / Inoac** credibility right at the top.

---

## 2. "After" Rebuild (`clients/msfalcon/`)
- **Fast Static Architecture:** Sub-100ms local/edge load (no heavy WordPress plugins or bloated theme scripts).
- **Clean, Industrial Look:** Custom dark slate + warm brass/amber + crisp white cards designed specifically for precision tooling & injection molding.
- **Zero Bugs / Zero Slop:** Fixed `"Jigs & Fixtures"`, removed `"Beta Version"` text, consolidated all 5 pages cleanly (`index.html`, `services.html`, `about.html`, `why-us.html`, `contact.html`).
- **Interactive Features:**
  - Clickable 9-part **Custom-Molded Components** lightbox gallery.
  - Interactive **Service Division Tabs** (`All Capabilities`, `Precision Machining`, `Injection Molding`).
  - Tap-to-call phone numbers (`+1-416-264-6472`, `+1-647-887-4715`) in the header, utility bar, and footer.
  - Accessible **Request a Quote (RFQ)** form with CAD/STEP file attachment UI, service & volume fields, and instant quote reference summary.
- **SEO & AI Search Ready:** Unique `<title>`, 140–160 char meta descriptions, one `<h1>` per page, `LocalBusiness` + `FAQPage` Schema.org JSON-LD, `robots.txt`, and `sitemap.xml`.
