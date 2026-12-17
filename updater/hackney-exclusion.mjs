// Match the venue location only: touring artists and promoters can play elsewhere.
export function isHackneyVenue(event) {
  return /\b(hackney|clapton|dalston|stoke newington|homerton|haggerston|hoxton|london fields|de beauvoir town|round chapel|caf[eé] oto|vortex jazz club|nightjar shoreditch)\b/i.test([event.area, event.venue].join(' ')) ||
    (/\bnightjar\b/i.test(event.venue) && /shoreditch/i.test([event.area, event.url].join(' ')));
}
