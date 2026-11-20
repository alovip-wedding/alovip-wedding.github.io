# Wedding Customization Plan — Hữu Lập & Bích Tiên

## Baseline

- Canonical repo: `lap.nguyen/thiepcuoi-huulap-bichtien` on `git.dotb.cloud`.
- Dev preview: `http://100.68.69.150:8080/` on dotb-dev3.
- Original couple data, photos, QR images and account numbers have been removed from the new baseline.
- Current project remains a static HTML/CSS/JS wedding invitation with guest-specific URLs, RSVP, wishes, album, music and vi/en/zh i18n capability.

## Audit by section

| Section | Current baseline | Required customization |
|---|---|---|
| SEO / social preview | Hữu Lập & Bích Tiên names retained; no final event metadata/OG image | Final title, description, canonical URL, OG image, event date |
| Cover | Names changed; photo/date are placeholders | Couple hero photo/chibi, final date, guest salutation, opening copy |
| Invitation hero | Names changed; generic invitation wording | Final wording and preferred honorific style |
| Couple | Names changed; family/address placeholders | Parents/family wording, hometown/address, individual portraits |
| Events | Date/time/location/map placeholders | Build actual ceremony/reception schedule; support multiple events if needed |
| Countdown | Disabled until a real wedding datetime exists | Set timezone-aware ceremony datetime and post-event state |
| Love story | Milestones sanitized to placeholders | Real timeline, dates, captions and story photos |
| Album | Eight slots point to placeholder image | Replace with optimized WebP/JPEG photos; fix lightbox index mapping |
| Guest wishes | UI available; no real backend configured | Connect private backend, remove fake/demo data, moderation/rate-limit rules |
| Wedding gift | Old QR/bank section removed | Rebuild only if desired, using Hữu Lập/Bích Tiên QR and explicit privacy choice |
| RSVP | UI available; guest-specific link behavior preserved | Private guest registry, RSVP deadline, party-size rules, optional dietary/note field |
| Footer / language / music | Names changed; date pending; vi/en/zh engine kept; current music retained | Final date, decide languages, choose licensed/personal music |

## Implementation roadmap

1. **Identity & content lock:** collect final wedding date/time, venue(s), map links, family wording, invitation wording, languages, RSVP deadline and whether online gift is enabled. Create a single `wedding-config.js/json` source of truth so names/dates/locations are not duplicated across HTML and translations.
2. **Visual assets:** replace placeholder with couple cover photo, bride/groom portraits, love-story images and 8–12 album photos; generate responsive derivatives, lazy-load non-critical images, add a real social-preview image.
3. **Event experience:** support one or multiple events (Vu Quy / Thành Hôn / Reception as applicable), clear date/time cards, one-tap Google Maps, add-to-calendar and an accurate countdown in `Asia/Ho_Chi_Minh`.
4. **Guest personalization:** keep `/invite-token` URLs but use long random tokens rather than guessable names. Show personalized salutation and pre-fill RSVP without exposing the full guest list to the browser.
5. **RSVP + wishes backend:** do not use a publicly readable Google Sheet for phone numbers or RSVP data. Keep the Sheet private and expose only minimal Apps Script/API endpoints for guest lookup, RSVP and wishes; validate input, rate-limit submissions and return explicit success/error states.
6. **Optional wedding gift:** if enabled, add Hữu Lập/Bích Tiên QR cards behind a deliberate “Mừng cưới” action; never commit obsolete third-party account data; show copy confirmation and mobile-safe QR sizing.
7. **UX polish:** keep the mobile-first invitation feel but improve desktop behavior beyond the 430px phone mockup, fix album lightbox indices, verify music controls/autoplay fallback, accessibility labels, keyboard support, loading/error/404 states and reduced-motion support.
8. **Languages:** after Vietnamese copy is approved, finalize English/Chinese translations or remove unused languages. All strings must come from i18n/config rather than duplicated hard-coded text.
9. **QA & release:** test iPhone/Android/desktop Chrome/Safari, guest link/no-ID/invalid-ID flows, RSVP re-edit, wishes, slow network, broken images, maps, countdown and social sharing. Deploy tagged release to Dev3 first, then production domain + HTTPS.

## Inputs needed before content implementation

Wedding date and times; venue/address/map links; parents/family wording; actual love-story milestones; cover/couple/story/album photos; chosen song; RSVP deadline and guest rules; whether to keep Vietnamese/English/Chinese; whether wedding-gift QR should be enabled; final public domain.

## Acceptance criteria

The final site contains no previous-couple personal data; every displayed identity/date/location comes from the Hữu Lập & Bích Tiên configuration; guest data is not publicly enumerable; all guest-specific links, RSVP, wishes, maps, countdown, album, music and mobile/desktop layouts pass smoke tests before production release.
