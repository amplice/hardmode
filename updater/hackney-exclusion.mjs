// Use neighbourhood and venue names; a council borough can span several destinations.
export function isHackneyVenue(event) {
  return /\b(hackney central|hackney downs|london fields|homerton|chat['’]?s palace|round chapel)\b/i.test(
    [event.venue, event.area].join(' ')
  );
}
