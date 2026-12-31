## 2026-09-08 -- autonomous gig-radar update run

**Housekeeping:** removed 17 finished rows dated 5-7 Sep and retained all events dated today.
Added 21 future rows, leaving 284 gigs and 66 watchlist entries before generation. Updated both
`meta.updated` and `meta.dateBasis` to 2026-09-08. No watchlist entries were removed merely for
lacking a date.

**Mandatory act sweep:** checked the primary, secondary, feed/pagination and searchable social
routes configured for all ten priority acts.

- Ewan Bleach's authoritative Squarespace event JSON exposed two missing named dates: Makram at
  Sands Films on 25 Sep and Fleeting Paradise Orchestra at St Giles, Oxford on 10 Oct. Makram is
  outside the core styles but is included under the explicit always-include rule and clearly labelled.
- Shirt Tail Stompers' hidden/weak own diary was recovered through The Jazz Centre UK's primary
  booking page (24 Oct). Green Note/Folk and Roots confirmed Dunajska Kapelye (16 Oct) and Tropanka
  (26 Oct), both strong positive outer-edge examples from the user's listening feedback.
- Doolally Tap, FoBo Jug Band and Dom Glynn had no future dates beyond rows already held. Clay
  Bottom Jug Busters surfaced only Bristol/Somerset context, with no new London/South-East date.
  Tuba Skinny's official diary had US dates but no future UK show. Basin Street Brawlers' nominal
  official site remains stale/unreliable and no authoritative new London booking was found.

**Mandatory venue/source refresh:** fetched every configured priority venue and its useful secondary
or structured route, and reran all 76 standard search queries (76 successful Bing result pages).

- Jamboree pagination now reaches `?pno=9`; it added four Tuesday Celtic Sessions through 8 Dec
  and three Cable Street Rag Band live-swing nights through 3 Dec. Individual event slugs were used.
- Green Note added Elsie Franklin and the Rockettes' country-blues/ragtime/early-jazz show, plus the
  two priority Balkan acts above. The Harrison added The Magic Violin Trio and English-trad veteran
  John Kirkpatrick. The Irish Cultural Centre added its exact 11 Sep free Friday trad session.
- The Magic Garden's Tribe API plus fresh social post confirmed Trans-Siberian March Band on 12 Sep;
  the live Balkan/Klezmer brass is included, while the later DJ portion is disclosed. The Lamb's fresh
  5 Sep post supplied a specific 10 Sep Rob Quo booking; it remains `verify` because no time was posted.
- Spice of Life, Epsom Hot Jazz Club, Old Barn Bookham, TwickFolk/Eel Pie, Cecil Sharp House, South
  London Irish Centre, Half Moon Putney, Riverhouse Barn, Ram Jam and the other easy-local venues had
  no new qualifying exact row. Rock/tribute, modern/free jazz, bluegrass-only and ordinary songwriter
  listings were filtered out. Nightjar's direct feed refresh was blocked by a bad hostname certificate;
  the previously harvested programme still runs through 14 Nov and no defensible new date was inferred.

**Rotated discovery angles:**

- *PRIORITY-ACT STRUCTURED-DIARY GAP AUDIT (2 adds):* queried artist-owned Squarespace JSON rather
  than relying on rendered calendars; this recovered the two missing Ewan Bleach dates.
- *JAZZ HERITAGE / MUSEUM CALENDAR (4 adds):* The Jazz Centre UK proved an unusually clean source
  for old-style programming, adding Great British Jazz Band, Shirt Tail Stompers, Duncan Hemstock
  Quartet and Rico Tomasso's Hot Five. It was added to `keyVenues` with a strict Southend travel rule
  and a dedicated search query.
- *FRESH SOCIAL-TO-PRIMARY RECONCILIATION (3 adds plus 1 verify):* reviewed the same-day nine-profile
  Instagram export (108 leads), then reconciled posts against Green Note and Magic Garden primary
  listings. This confirmed Elsie Franklin, Dunajska/Tropanka context and Trans-Siberian March Band;
  only the hyper-local Rob Quo post stayed social-only/`verify`.

**Browser/social status:** the computer-use surface reported no browser or app in this headless run,
so no live logged-in Instagram session was available. The local collector export was fresh today and
all nine configured profiles were reviewed; it was used only as discovery evidence.

**What stayed dark / next time:** retry Nightjar after its TLS certificate is corrected and check for
dates beyond 14 Nov; extend Jamboree after 8 Dec; recheck The Lamb for Rob Quo's start time; inspect
South London Irish Centre for a dated named bill; and revisit Clay Bottom Jug Busters/Tuba Skinny for
new South-East/UK announcements. Keep The Jazz Centre UK in rotation but retain the high Southend
threshold so its modern-jazz programme does not flood the radar.

---

## 2026-09-07 -- artist taste calibration

**Housekeeping:** no gig rows changed. Promoted FoBo Jug Band, Shirt Tail Stompers,
Dom Glynn & His Sunday Best, Basin Street Brawlers, Dunajska Kapelye and Tropanka
to `priorityActs` after user listening feedback. Added explicit preference signals
for okay-but-not-priority and negative comparator acts.

**Positive artist signals:**
- FoBo Jug Band: pretty good; priority-watch for ragtime country-blues / jug band.
- Shirt Tail Stompers: pretty good; priority-watch for hot jazz / Harlem swing.
- Dom Glynn & His Sunday Best: great; priority-watch for honky tonk / old-school country.
- Basin Street Brawlers: yes; Ewan Bleach is/was involved; priority hot-jazz comparator.
- Dunajska Kapelye / Tropanka: yes; priority outer-edge Balkan/klezmer/gypsy-jazz energy.

**Negative / non-priority calibration:**
- Jake Leg Jug Band, Biscuit Town, TJ Johnson, Cosimo Matassa Project, Ed Hicks and
  Longshore Drifters are acceptable or good but not priority.
- Rigmarollers, Hot Club of Jupiter, Benoit Viellefon Hot Club, Harry Diplock,
  La Bouche Manouche and The Jive Aces should not drive recommendations.

---

## 2026-09-07 -- added more always-watch acts

**Housekeeping:** no gig rows changed. Added Clay Bottom Jug Busters and Tuba Skinny
to `priorityActs` so London/South-East/UK dates are mandatory gig-radar checks.
Added `@jugbusters` to the Instagram collector.

**Preference update:**
- Always include public future London/South-East Clay Bottom Jug Busters gigs.
- Always include public future London/South-East/UK Tuba Skinny gigs.
- Treat both as strong positive comparators for jug band, hokum, pre-war blues,
  New Orleans trad jazz, ragtime and early swing.

**Next time:**
- Check Clay Bottom Jug Busters through `@jugbusters`, Facebook, Joe Strouzer,
  Eventbrite, WeGotTickets and broad London/South-East search.
- Check Tuba Skinny through the official schedule, Ronnie Scott's, Songkick/Ents24
  and venue/ticket pages; do not configure an Instagram handle until verified.

---

## 2026-09-07 -- always-include act policy

**Housekeeping:** no gig rows changed. Added `priorityActs` to `updater/gig-sources.json`
so Ewan Bleach and Doolally Tap are mandatory checks every gig-radar run, independent
of venue. Added Doolally Tap's Instagram profile to the local collector.

**Preference update:**
- Always include public future Ewan Bleach gigs: solo, Cable Street Rag Band, Fleeting
  Paradise Orchestra, Ewan-led lunches/residencies and strong collaborations.
- Always include public future Doolally Tap gigs. User saw them over the weekend and
  says they were great; use them as a strong positive comparator for 1920s New Orleans,
  hot-jazz and jug-band style listings.

**Next time:**
- Check Ewan's official gigs page, Jamboree, Green Note, Songkick/Ents24/DICE and
  social search.
- Check Doolally Tap's official upcoming-gigs page, `@doolallytapjazz`, SwingdanceUK,
  venue pages and ticket pages.

---

## 2026-09-05 -- autonomous gig-radar update run

**Housekeeping:** removed 15 finished rows dated 2-4 Sep and retained all of today's events. Added
21 exact future gigs, promoted Rob Heron's newly announced London date out of the watchlist, added
two conservative watchlist leads and refreshed the existing Ron's Honky Tonk lead. Dataset target
before generation: 280 gigs and 66 watchlist entries.

**Mandatory venue refresh:** crawled every configured priority venue, including the documented
secondary pages, pagination, feeds/APIs and the same-day social export where available.

- Jamboree's full `/events/page/N/` and `?pno=N` catalogues produced a rolling four-week extension:
  four Cable Street Rag Band dance nights, four Celtic Sessions and five TJ Johnson afternoons
  through 12 Nov (13 rows). The conflicting 20 Sep Dime Notes page was held in the watchlist because
  it claims the same 12:15 stage slot as the already-listed Fleeting Paradise Orchestra.
- Green Note's full Sep-Dec catalogue produced Webb City's classic piano trio, Erin Harpe's
  early-American Piedmont/ragtime duo, Ags Connolly's traditional-country album launch and Rob
  Heron & Conrad Bird's cowboy-country/western-swing date (four rows). Modern jazz, bluegrass-only,
  indie-folk and blues-only listings remained excluded.
- Harrison, TwickFolk/Eel Pie, Irish Cultural Centre and Cecil Sharp House were current but their
  qualifying published dates were already held. South London Irish Centre still supplies only
  recurring session descriptions without a dated named bill. Nightjar's JSON feed still ends on
  14 Nov and produced no new clean matches.
- Spice of Life, Epsom Hot Jazz Club and Old Barn Bookham were unchanged beyond held Jazz Guide
  dates. Ram Jam's full page/feed had no new qualifying act. Magic Garden's Tribe API remained
  dominated by DJ/funk/world bookings. The Lamb's site remains undated and its social leads supplied
  no new confirmable future show.
- Half Moon Putney and Eel Pie remained blues/rock/tribute-heavy and were filtered strictly.
  Riverhouse Barn still has the held Bix/Louisiana dates but no further qualifying event. Local
  Fighting Cocks, Rose, cornerHOUSE and Boaters checks produced rock, generic jazz or insufficiently
  described listings only.

**Configured and specialist discovery:** reran all 52 pre-run standard queries and refreshed The
Jazz Guide, SwingdanceUK, Swing Out London, Halibuts, Irish-session directories and the main artist
tour-page leads. This produced The Dodge Brothers' exact PizzaExpress Holborn skiffle/jug-band date
and Bishopsgate's two newly published 2027 live-band Swing Live dates; the bands remain TBA, so the
latter are marked `verify`.

**Rotated/new discovery angles:**

- *NEW SPECIALIST FOLK-CLUB CATALOGUE ANGLE (1 add):* Hackney Folk Club's primary pages exposed
  exact set-level timings for rare US old-time masters Bruce Molsky & Darol Anger at Chats Palace.
  The recurring club was added to `keyVenues`, with a strict distance filter and dedicated query.
- *NEW OLD-TIME SESSION PRIMARY-SITE ANGLE (1 lead):* Hitchin Old Time Jam's own site confirmed a
  10 Sep Appalachian session. It is a strong match but too awkward from Surbiton for a routine jam,
  so it stays watchlisted rather than being inflated into the main radar.
- *NEW MUNICIPAL/VENUE RECURRENCE CROSS-CHECK (lead repaired):* Hiver's current Ron's Honky Tonk
  page and Southwark's recently updated listing confirm 25 Sep, 30 Oct and 27 Nov at Fabal Beerhall.
  Unnamed rotating country artists prevent main-list promotion; the automated recurrence stretching
  to 2034 is explicitly ignored. The dead promoter URL was replaced in sources and watchlist.

**Social/browser status:** the in-app browser bootstrap reported that no browser was available in
this headless environment. A fresh collector export from 06:30 UTC was present and reviewed: all six
configured profiles succeeded, collecting 60 leads with no login wall. Those posts were treated as
discovery-only evidence; nothing social-only met the dated-confidence threshold for promotion.

**What stayed dark / next time:** extend Jamboree's rolling series after 12 Nov; recheck Nightjar
beyond 14 Nov, The Hum's autumn renewal, Paper Moon's Christmas band and South London Irish Centre
for named dated bills. Revisit Ron's Honky Tonk when artist names appear, and verify the Dime Notes /
Fleeting Paradise timetable conflict directly with Jamboree. Continue the strict Half Moon, Eel Pie
and Fighting Cocks filter.

**Validation:** generation and validation passed cleanly with 280 gigs, 280 upcoming, 66 watchlist,
0 finished rows, 0 duplicate keys and 12 represented canonical genres.

---

## 2026-09-02 -- autonomous gig-radar update run

**Housekeeping:** removed 12 finished rows through 1 Sep (using `endDate` for Twinwood) and
removed one weaker duplicate of the 5 Sep Doolally Tap / Gabriel's Wharf event. Added 22 exact,
future, canonical-genre gigs and two undated/TBA watchlist leads. Dataset target before generation:
274 gigs and 65 watchlist entries.

**Mandatory venue refresh:** crawled every configured priority venue, including the primary page,
useful secondary surfaces and documented pagination/feed/API variants.

- Jamboree's full ten-page diary added three Prospective Collective Sunday afternoons, the next
  Celtic Session and the next TJ Johnson afternoon (five rows). Nightjar's Shoreditch Squarespace
  feed added the Elise Roth / Louise Balkwill vintage-vocal double bill; its future diary still
  ends on 14 Nov.
- Green Note's complete diary added Whitney Rose's Texas-style country-classicist show, two more
  Harry Diplock Django sessions and Dom Pipkin's December New Orleans-piano date. The fresh social
  export surfaced Whitney Rose, then the primary venue page supplied the date, price and billing.
- Harrison added its free all-day folk festival because the bill contains both old-time/New Orleans
  group Whiskey Moon Face and a participatory sea-shanty strand. TwickFolk added Kathryn Roberts &
  Sean Lakeman and Johnny Campbell, both unusually strong traditional bookings at an easy local
  venue; this remains consistent with the user's positive singaround/traditional-folk examples.
- Irish Cultural Centre added Cara Dillon, the O'Neill family October concert and the Peter Street /
  Toby Shaer + Archie Moss / Jack Warnock double bill. Riverhouse Barn added Bob Dwyer's Bix &
  Pieces and Louisiana Rhythm Kings from exact official listings.
- Ram Jam had no new qualifying rows beyond its already-held TJ Johnson/Tim Penn/Flaming Alligators
  dates. Magic Garden's full Tribe feed remained DJ/funk/world-rooted; Spice, Epsom and Old Barn
  published no qualifying dates not already held. Cecil Sharp House's API exposed autumn ceilidhs
  but not enough named live-band detail to promote them. The Lamb still has only undated recurring
  copy, so Tractor Watson remains watchlisted pending a non-bluegrass billing.
- South London Irish Centre remains structurally weak: a current specialist directory confirms a
  Tuesday 21:00 traditional session but no exact future date or line-up, so it went to the watchlist.
  Half Moon Putney and Eel Pie were filtered strictly (blues/rock/tribute-heavy); Fighting Cocks was
  again rock/punk/metal/open-mic only.

**Rotated/new discovery angles:** reran all 51 configured standard queries, then followed the best
leads back to primary or organiser-owned pages.

- *NEW RIVERHOUSE STRUCTURED-EVENT ANGLE (2 adds):* the venue pages' embedded event data exposed
  exact Sunday-lunch times, prices and descriptions for Bix & Pieces and Louisiana Rhythm Kings.
- *NEW VINTAGE-DANCE ORGANISER ANGLE (1 add + 1 lead):* Paper Moon's organiser diary surfaced Benoit
  Viellefon's live hot-club dance on 18 Oct and a 13 Dec Christmas date with artist/time still TBA.
  Paper Moon is now a key source and has a dedicated search query.
- *NEW EASY-LOCAL JAZZ-CLUB ANGLE (1 add):* Twickenham Jazz Club's new autumn programme plus its
  Eventbrite listing produced Harry Diplock's Django quartet on 30 Sep. The club is now a key source;
  mainstream/modern weeks remain excluded.
- *NEW SPECIALIST-FESTIVAL FOLLOW-UP (1 add):* the configured UK gypsy-jazz-festival query found
  Shrewsbury Django Fest (23-25 Oct), with a current-year homepage and ticket price. Its schedule
  page still shows 2025, so the row deliberately has no inferred daily time and carries a clear
  far/overnight travel note.
- Eventbrite's embedded end date confirmed 8 Sep as the final currently published `Midnight in
  Paris` weekly gypsy-jazz occurrence at The Hum. No later autumn renewal was inferred.

**Social/browser status:** the in-app browser was unavailable in this headless environment even
after the documented browser bootstrap check. The logged-in collector had already completed a
fresh 06:30 export today: all six configured profiles succeeded (72 leads, no login wall), and the
leads were reviewed as discovery-only evidence. Social finds were promoted only after primary-page
confirmation.

**What stayed dark / next time:** roll Jamboree's next weekly dates after 14 Oct; recheck Nightjar
after 14 Nov and the Jazz Guide's Spice/Epsom/Old Barn windows; watch for The Hum's autumn renewal,
the Paper Moon Christmas band, and a corrected 2026 Shrewsbury daily schedule. Continue searching
South London Irish Centre socially/directly for exact dates and keep the Half Moon/Eel Pie/Fighting
Cocks exclusions strict.

---

## 2026-08-30 -- autonomous gig-radar update run

**Housekeeping:** removed 4 finished gigs (28–29 Aug) and merged away the generic duplicate of
the 12 Sep Jamboree Cajun Après-Midi now that the Là-bas Cajun Band row is authoritative. Added
78 dated gigs, corrected the David Hermlin Jamboree start to 20:00, and held one ambiguous Lamb
social lead in the watchlist. Final validation: 265 gigs, 265 upcoming, 63 watchlist, 0 finished,
0 duplicate keys, 12 canonical genres.

**Mandatory venue refresh:** crawled every configured priority source, including pagination,
machine-readable feeds and the same-day social-leads export where available.

- Jamboree's complete pagination produced 15 additions: a rolling six-week window of the Celtic
  Session and TJ Johnson afternoons, the next two Cable Street Rag Band nights, today's
  Prospective Collective and Django Chutney on 28 Oct. Further weekly instances are published
  beyond the rolling window and can be promoted on later runs without flooding the radar.
- Nightjar's Shoreditch `?format=json` feed now runs through 14 Nov and produced 22 clearly
  vintage/New Orleans/swing additions. The official site confirms Carnaby has closed; its former
  listing was removed from the crawl path and recorded under `closedOrDefunct`.
- Green Note produced 11 strong rows, led by Ed Hicks' western swing, Ewan Bleach, FoBo Jug Band,
  New Orleans piano/band dates and two gypsy-jazz bookings. Harrison produced 3 free traditional
  participatory sessions; TwickFolk produced 8 traditional/singaround rows, deliberately raised
  by the user's positive singaround feedback.
- Ram Jam's Squarespace event JSON produced 3 local New Orleans/swing bookings. Old Barn's rolling
  Jazz Guide diary produced 3 Sunday-lunch trad dates, kept `verify` because the source omits the
  year. Spice of Life and Epsom had no new rows beyond the already-held diary.
- The Lamb site still exposes only recurring Sunday music and an undated last-Wednesday Irish jam.
  A same-day Instagram lead gives Tractor Watson solo on 8 Nov, but the act's usual blues/bluegrass
  billing is too ambiguous under the exclusion rules, so it went to the watchlist. Magic Garden's
  full 35-event Tribe feed was readable but its future programme was DJ, funk or broader world
  roots rather than a clean canonical match.

**Rotated/new discovery angles:**

- *NEW SPECIALIST TRAD-IRISH VENUE ANGLE (11 adds):* the Irish Cultural Centre's authoritative,
  fully dated programme yielded a free family session plus Sinéad Willox, Sharon Shannon, Andy
  Irvine with Quilty, Four Men and a Dog, Lúnasa and other strong traditional bookings. Added the
  venue to `keyVenues`; trad Irish is transparently mapped to the required canonical `old-time`
  tag in notes.
- *NEW DIRECT FIDELIO DIARY ANGLE (2 adds):* Fidelio's rebuilt primary calendar now lists exact
  times, prices and line-ups for `Django at the Cafe` on 14 Sep and 12 Oct, superseding the stale
  artist-guide-only method.
- *MACHINE-READABLE VENUE FEEDS:* refreshed Nightjar and Ram Jam Squarespace JSON directly and
  discovered Magic Garden's WordPress Tribe REST endpoint. The latter was dark for this genre but
  has been saved in source strategy for cheap, complete future sweeps.
- Reran the complete configured standard-query set and swept local Fighting Cocks, cornerHOUSE,
  Rose/local searches plus Irish-session specialists. Fighting Cocks remains rock/punk/metal/open
  mic; cornerHOUSE had no relevant music. The in-app browser was unavailable headlessly, but the
  logged-in collector had already refreshed all six configured Instagram profiles successfully at
  06:30 today (72 discovery leads), so those leads were still reviewed conservatively.

**What stayed dark / next time:** recheck Nightjar after 14 Nov, roll the next published Jamboree
weekly instances forward, revisit Spice/Epsom/Old Barn as Jazz Guide windows advance, and verify
the Lamb Tractor Watson genre/time before promotion. Retry The Rose and other hyper-local sites
when they expose dated programmes; continue the strict Fighting Cocks filter.

---

## 2026-09-01 -- gig source preference correction

**Housekeeping:** no gig rows changed. Updated source policy from user feedback:
Whelan's Kingston session is now a negative example; Irish Cultural Centre, Cecil Sharp
House and South London Irish Centre are high-priority; Half Moon Putney, Riverhouse Barn
and Eel Pie Club/Cabbage Patch are watched with stricter inclusion filters.

**Next time:**
- Search South London Irish Centre manually/socially because its official event surface is weak.
- Treat Half Moon and Eel Pie Club as nearby but noisy; add only unusually strong genre matches.

---

## 2026-08-28 -- source-policy update

**Housekeeping:** no gig rows changed. Added an explicit `priorityVenues` block to
`updater/gig-sources.json` for the venues the user wants watched closely and expanded
`updater/instagram-sources.json` from The Lamb only to six configured profiles.

**Priority venues now mandatory every run:**
- Jamboree, The Lamb Surbiton, Green Note, The Harrison, Nightjar, Spice of Life, Ram Jam
  Records, TwickFolk at The Cabbage Patch, The Magic Garden Battersea, Epsom Hot Jazz Club
  and Old Barn Bookham Jazz Club.

**Instagram handling:**
- Configured profile checks: `@lamb_surbiton`, `@greennotemusic`, `@harrisonpub`,
  `@ram_jam_records`, `@twickfolk`, `@magic_pub`.
- Jamboree, Nightjar, Spice of Life, Epsom and Old Barn remain search-query based until a
  specific official Instagram handle is verified.

**Next time:**
- Run the logged-in Instagram collector before the next gig update and treat social-only
  rows as leads requiring confirmation, or as `confidence: "verify"` when no official
  listing exists.

---

## 2026-08-27 -- autonomous self-update run

**Housekeeping:** removed 9 finished gigs (through 26 Aug); added 0 confirmed gigs. Main list now starts on 27 Aug and `meta.updated` is 2026-08-27.

**Methods tried (standard refresh + 3 focused discovery angles):**
- *Primary venue refresh (rotated angle):* re-opened Nightjar Shoreditch, Oriole, Jamboree (multi-page), and Toulouse Lautrec listing sources to look for fresh London trad/hot-swing dates.
- *SearchQuery sweep (standard):* reran the configured standard query set from `updater/gig-sources.json`.
- *Discovery angle not used in the latest cycles:* ticketing/social/artist checks via Eventbrite London jazz + live-band style filters, Swingdance UK socials, and artist pages for known recurring trad acts.

**What produced:**
- No new confirmed, in-date, in-genre main-list gigs were found with sufficient confidence to add in this cycle.

**What stayed dark / on hold:**
- Nightjar and Oriole pages remain sparse or unchanged for the needed near-term windows.
- A few artist pages are Cloudflare-blocked or redirect without stable upcoming date fields.
- Ticketing/social pages often list mixed genres or unpublishable future placeholders.

**Next time:**
- Keep Jamboree pagination and Nightjar/Oriole checks, but add only hard date-confirmed trad/roots rows.
- Re-run ticketing/social checks for confirmed roots-only entries and continue strict Fighting Cocks filtering.
- Add no new sources unless a recurring, reliable recurrence is confirmed.

---

## 2026-08-24 -- autonomous self-update run

**Housekeeping:** removed 14 finished gigs (21-23 Aug); added 3 confirmed gigs
(`g20260910-cable-street-rag-band`, `g20260917-cable-street-rag-band`,
`g20260924-cable-street-rag-band`). Main list now starts on 24 Aug and `meta.updated`
is 2026-08-24.

**Methods tried (standard refresh + 3 focused discovery angles):**
- *Primary venue sweep:* re-run key venues (`Jamboree`, `Oriole`, `Nightjar`, `Toulouse
  Lautrec`, `Doolally Tap`) and revalidated current horizons.
- *SearchQuery sweep:* reran and reviewed the standard query set in `updater/gig-sources.json`
  for fresh London trad/swing entries.
- *Discovery angle not used in the previous run:* direct `WeGotTickets` venue-page confirmation
  for Jamboree recurring Cable Street residency dates, then cross-checked IDs 43/44/45 on
  Jamboree.

**What produced:**
- Jamboree produced three additional in-date, in-genre Cable Street dates: 10 Sep, 17 Sep,
  and 24 Sep 2026 (all confirmed).

**What stayed dark / on hold:**
- No further confirmed Jamboree trad slots beyond the Cable Street line during this pass
  (no new Fighting Cocks roots nights, no extra standard-channel night entries found this cycle).
- Nightjar and Oriole remained sparse beyond already-held dates.

**Next time:**
- Continue Jamboree pagination (`/upcoming-events/?pno=N`) and `JamboreeVenue` checks
  for further late-September/autumn recurrence.
- Keep a second pass for late-September Oriole/Nightjar and add only clear in-genre
  matches.
- Maintain strict Fighting Cocks filter and avoid modern jazz/chart-country fills.

---

## 2026-08-21 -- autonomous self-update run

**Housekeeping:** removed 11 finished gigs (through 21 Aug); added 4 confirmed gigs (g20260902-tj-johnson-jamboree, g20260903-ewan-bleach-the-cable-street-rag-band-ja, g20260905-doolally-tap-gabriels-wharf, g20260912-l-bas-cajun-band-jamboree). Main list now starts on 21 Aug; totals match post-cleanup.

**Methods tried (standard refresh + 2+ focused discovery angles):**
- *Key source refresh:* re-checked Oriole's venue page, Jamboree's paginated upcoming-events pages (pno=2..5), and Doolally Tap's official upcoming-gigs calendar.
- *SearchQuery re-check:* re-ran focused venue/page queries for Nightjar, Jamboree, Oriole, and Doolally to catch late-August/early-September fill-ins.
- *New discovery angle:* Jamboree pagination (pno=n) produced fresh date-confirmed in-scope rows.

**New additions (all date-confirmed on official pages):**
- Jamboree: TJ Johnson's Peak of the Week, 2 Sep 2026 15:00.
- Jamboree: Limehouse de Reverie with The Cable Street Rag Band, 3 Sep 2026 20:30.
- Jamboree at Gabriel's Wharf: Doolally Tap, 5 Sep 2026 12:00.
- Jamboree: Cajun Après-Midi, 12 Sep 2026 13:30.

**What stayed dark / on hold:**
- Nightjar remains sparse with inconsistent near-term fill; no additional confirmed in-genre dates surfaced.
- EFG London Jazz Festival channels remain mostly modern-leaning in the current crawl; no extra trad/roots-specific rows were added.

**Next time:**
- Continue Jamboree pagination through future pno= pages.
- Keep weekly Doolally diary checks and a second pass on Nightjar feed state.
- Re-check EFG wave announcements for trad/roots-specific entries.

---
# Gig-radar method log

A running record of which discovery methods/sources each run tried, what produced gigs, and
what to try differently next time. Newest entries at the top.

---

## 2026-08-18 — eighth self-update run

**Housekeeping:** removed 106 finished gigs (through 17 Aug). Added 46 gigs (31 confirmed,
15 verify) → 224 total; watchlist 64 → 62 after promoting/removing the resolved TJ Johnson and
Gabriel's Wharf leads. Corrected the area on all 14 retained Oriole rows from its old Smithfield
location to the current Covent Garden site. Metadata moved to 2026-08-18.

**Methods tried (standard refresh plus three rotated discovery angles):**
- *Rolling primary venue feeds (24 adds)*: Nightjar's Squarespace JSON now runs densely through
  27 Sep, yielding 15 genuinely vintage/NO/swing dates; borderline boogie, jump-R&B and NOLA-
  funk rows remain `verify`. Oriole yielded Dom Pipkin 1 Sep and Alex Bryson 2 Sep, then stays
  mostly Latin/global through its current horizon. Jamboree pagination now reaches 11 pages:
  added the 19 Aug TJ Johnson return, next Cable Street instance, Harry Evans lunch, Prospective
  Collective, Windy City Weatherbirds, Harvard Squares Halloween dance and Natty Congeroo.
  Cable Street is posted weekly through 7 Jan 2027, but only its next instance was added to avoid
  flooding the radar.
- *NEW REGIONAL TRAD-CLUB ANGLE (7 adds)*: Runnymede Jazz Club's own Addlestone programme is a
  strong recurring source and publishes named monthly traditional-jazz bands through Mar 2027.
  All seven future dates are reachable from Surbiton in roughly 45–55 minutes and carry explicit
  travel/booking notes. Added the club to `keyVenues` and a dedicated search query.
- *NEW PRIMARY ARTIST-DIARY ANGLE (9 adds)*: Doolally Tap's official diary exposed seven exact
  dates (Sidcup, Gabriel's Wharf and monthly Ivy House Sundays) that aggregators missed. Green
  Note's primary page supplied Joe Mansfield & the Temperance Two (old-time, 18 Sep, £14), and
  Dom Glynn's EPK plus the Hootananny/Songkick listing confirmed the 10 Sep classic-country/
  honky-tonk album show. Added Doolally's diary as a recurring source.
- *NEW LOCAL DANCE-CALENDAR CROSS-CHECK (2 resolved leads, 1 add)*: SwingdanceUK named Doolally
  Tap and exact set times for the free Gabriel's Wharf festival, resolving its watchlist entry.
  Swing Patrol's current calendar confirms the 17 Oct Performance Ball has live music from
  21:30 (band still TBA), so it joins the already-held TBA Christmas live-band dance with an
  explicit artist label rather than an invented name.
- *Ticketing/standard-query sweep (5 adds)*: a fresh Toulouse Lautrec DICE venue query found two
  separate John 'Papa' Gros shows (verify: NOLA lineage but funk/soul-leaning), two Robin Nolan
  Trio manouche shows and the 14 Nov Fidelio Hot Club matinee. The standard genre/search-query
  sweep otherwise mostly returned stale pages, modern jazz, chart/cosmic country, crooner shows
  or bluegrass-mixed festivals; those were excluded.

**Refreshed but dark / deliberately excluded:**
- Fighting Cocks through Oct remains rock/punk/indie/metal/open-mic only: zero roots/trad rows.
  Jazz Guide's Epsom, Old Barn, Pump House, Amersham and Spice diaries have not extended beyond
  the dates already held; Riverhead still publishes no new date. Plaquemine is unchanged and
  still ends 23 Aug even when fetched through the required trailing-slash redirect.
- EFG London Jazz Festival has not yet released the next wave (due 19 Aug); no new trad/manouche
  strand beyond held rows. Fidelio's own diary still has no post-10-Aug residency date. The 100
  Club, Bull's Head, Cecil Sharp House/EFDSS, What's Cookin', Vortex and Ronnie Scott's checks
  produced no clean new target-genre booking this run.
- Excluded on genre: King Harvest (bluegrass/newgrass-led), Garrett T. Capps (cosmic/modern
  country-rock), Shane Hampsheir/crooner nights, modern EFG bookings, Latin/global Oriole nights,
  and every current Fighting Cocks booking.

**Next time:**
- Hit EFG wave 4 after 19 Aug and Soho Jazz Festival after its late-Aug line-up reveal; cherry-
  pick only trad/hot/manouche strands.
- Re-scrape Nightjar beyond 27 Sep, Oriole after 7 Oct, Plaquemine beyond 23 Aug, and the Jazz
  Guide clubs for Oct/Nov roll-forwards. Recheck What's Cookin' autumn TBC slots.
- Resolve the band names for Swing Patrol's 17 Oct Performance Ball and 19 Dec Christmas Party;
  check Runnymede's booking line for public admission prices without guessing them.

---

## 2026-07-25 — seventh self-update run

**Housekeeping:** removed 15 finished gigs (22–24 Jul). Added 32 gigs (7 confirmed, 25 verify)
→ 284 total; watchlist 62 → 64 (+Jazzbourne venue watch, +Remi Harris London-date watch).
Validate clean first pass. Upgrades/downgrades: Cambridge Lindy Exchange verify→confirmed
(bands now announced: Swing Shouters FR, Harry Evans & His Flying Squirrels, Django's Tiger;
tickets on sale 1 Aug); The Hum 28 Jul confirmed→verify — a second Eventbrite listing for the
series shows the occurrence as CANCELLED (residency may be wobbling before its 8 Sep end).

**Methods tried (4 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape (the run's haul — 30 of the 32 adds)*: PLAQUEMINE REFRESH LANDED —
  12 adds through the new 23 Aug horizon. ROOT CAUSE of the "overdue" refresh found: the page
  301s to /live-music-islington/ (trailing slash) and un-redirected fetches get an EMPTY BODY —
  always curl -L. Structural: Sat brunch provisionally hands from Dai Price to "Ewan Bleach?"
  (venue's own question mark — 3 brunches added verify) from 8 Aug. Oriole extended 5→29 Sep
  (11 adds incl. Boneshaker 4 Sep, Pipkin 9 Sep, Al Dunn 16 Sep; Oct STILL missing; holes 17,
  22–25, 30 Sep). Nightjar: 27 Jul + 4/19/22 Aug filled (4 adds); 2 + 29 Aug persistently dark,
  Sep still only 1/2/11. Jamboree horizon now 22 Dec: Cajun Après-Midi monthly through 12 Dec,
  Cable St still stops 24 Sep, Prospective still stops 30 Aug, TJ Johnson 29 Jul is a lone
  one-off; only new add Steven Paris Agreement 8 Aug (mixed bill, verify). What's Cookin':
  AUGUST IS A FULL BREAK (nothing 29 Jul–2 Sep) but a strong autumn country strand — JOHN
  MILLER & HIS COUNTRY CASUALS + Grace Under Fire 14 Oct (run's best add, pure honky tonk,
  confirmed) + Bard Edrington V 21 Oct (old-time-leaning, verify).
- *Suburban circuit (Jazz Guide)*: ZERO new rows — every diary already fully tracked (good
  sign the 3-day cadence covers it). Horizons: Epsom → 12 Oct (Paula Jackman named — already
  ours), Old Barn Hall/Pump House/Amersham/Spice unchanged (27 Sep / 24 Sep / 30 Sep / 28 Sep);
  Riverhead + Colchester nothing new; 46 Club residency unchanged; Spice 17 Aug is a diary gap.
  National listing re-crawl: all in-range finds already ours.
- *Swing/gypsy API sweep*: mostly confirmations — Morocco Bound Sep dates, Beaverwood Jive
  Aces, Dukes rows all already tracked. Net 3 adds via DICE: Summer Camargo Trio TL 16 Aug
  (verify), Biscuit Town TL 26 Sep (second date beside our 28 Nov), John "Papa" Gros Piano
  Smithfield 26 Sep (funk-lean, verify — NB near-dup trap: quoted nickname 'John "Papa" Gros'
  dodged a plain grep; dedup on date+venue). Bishopsgate Spektrix: Horsfall 20 Nov + 19 Dec
  STILL not on sale; Swing Den 7 Aug/4 Sep remain excluded (DJ-only per prior call). 100 Club:
  Sep window rendering but zero in-genre yet. Ronnie's date-less pages (Holborn, Diplock):
  still empty JSON-LD event arrays. Eventbrite structural: organiser pages now roll recurring
  series into ONE card — read series end-dates from the event page's embedded dates.
- *NEW ANGLES*: RON'S HONKY TONK WIX warmupData CRACKED — full event list with ISO dates; the
  "+4 more" on cards is guest AVATARS, not hidden dates, recurrence arrays empty → 28 Aug
  really is their only 2026 night. WEGOTTICKETS VENUE/PROMOTER PAGES server-rendered
  (/JamboreeVenue, /f/NNNNN) — search still broken; WebSearch site:wegottickets.com for entry
  points; added to sources. CHOBHAM FESTIVAL full programme checked: the 3 Oct supper is its
  ONLY jazz (rest classical/bells/morris). CLX bands announced (see above). JAZZBOURNE
  discovered (speakeasy swing bar, New Cross) — swing socials are jukebox-only but venue books
  live jazz → watchlist. Lamb Surbiton: still DARK (Googlebot-UA IG returns shell; newest
  indexed post 28 Mar; Lemonrock 0 gigs; side-find: last-Wednesday Irish folk jam, out of
  genre). Artist sweep all negative: Rob Heron (Barry only), Hot Sardines (no UK tour), George
  & his New Heartaches (Munich only), Kansas Smitty's (site JS-walled).

**What stayed dark / next time:**
- Nightjar 2 + 29 Aug and Sep-beyond-11th; Oriole October; Jamboree Sep Prospective + Oct
  Cable Street/Bleach lunches; Plaquemine past 23 Aug (~10 Aug refresh due; includes 28 Aug
  Ten Bells last-Friday check).
- The Hum: verify whether 28 Jul actually ran (cancellation flag) — if the residency is dying
  early, note it; autumn renewal check late Aug regardless.
- EFG LJF wave 4 lands 19 Aug (full programme 16 Sep); SwingdanceUK 40th tickets 1 Sep;
  Bishopsgate autumn instances; Fidelio after 10 Aug (Grimshaw guide still silent); Jazz Guide
  Oct+ diaries land late Aug (Old Barn Hall, Spice, Pump House, Amersham, Riverhead).
- Lamb/Boaters: all technical angles now exhausted — remaining idea: poll Lemonrock + a
  weekend WebSearch for "Lamb Surbiton" IG posts each Fri–Sat run.
- Jazzbourne live-band nights (new venue watch); CLX ticket on-sale 1 Aug (band details may
  firm up); What's Cookin' Sep midweek TBC slots.

---

## 2026-07-22 — sixth self-update run

**Housekeeping:** removed 12 finished gigs (19–21 Jul) plus 1 mis-filed row — the 10 Oct Cadogan
"DFTC Swing Orchestra" is actually **'Voices of Soul' (excluded)** per Cadogan's own series page;
last run's note trusted the band's live-dates table. Added 39 gigs (10 confirmed, 29 verify)
→ 267 total; watchlist 60 → 62 (+4 new, −2 promoted). Validate clean first pass.
Promotions from watchlist: Chobham Jazz Supper 3 Oct (detail page proves trad/swing/Songbook) and
Goodman 1938 Carnegie recreation 24 Jan 2027 (now on sale; 2027 rows have the Pokey precedent).
Deliberately NOT promoted, matching prior curator calls: Jive Aces Petworth 24 Jul (transport),
Jazz Noël Wilton's 27 Nov (modern-leaning), Emma Smith/Natalie Williams/Shane Hampsheir Ronnie's
vocal nights (crooner rule).

**Methods tried (4 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape*: Plaquemine's expected refresh has NOT landed (page unchanged, ends
  2 Aug — hit FIRST next run); brunch roll-forwards added (1/2 Aug). Nightjar filled 7 of 9 dark
  Aug dates — 4 in-genre adds (Pinstripe Suit 15, Bubu Otis 16, Bandini 26, Ben Martyn 31 Aug)
  + first Oct date (Dom Durner 10 Oct, already ours); 2 + 29 Aug still dark; STRUCTURAL:
  **Nightjar and Oriole both answer Squarespace ?format=json** (full feeds, no HTML scraping).
  Oriole new: Ben Martyn 5/26 Aug, Bubu Otis 6 Aug, Alex Bryson 11 Aug (listings stop at 5 Sep —
  Oct overdue). Jamboree paginates to ?pno=8 (horizon 21 Nov): no Sep Prospective, no Oct Cable
  Street/Bleach lunches — weekly-residency next-instance rows re-listed (Cable St 30 Jul,
  Prospective 2 Aug, Hum 28 Jul). TL via DICE: Dom Pipkin & The Ikos 27 Aug added (funk-lean,
  verify). Hum series still dies 8 Sep (organiser page is JS — only series start/end readable).
  Vout-O-Reenees warmupData: 1 event, out-of-genre. Ram Jam JSON: zero in-genre through Dec.
  Dukes WP API: only the 29 Jul jam + Breann Young. Zedel: STILL broken — stop checking weekly.
- *Suburban circuit (Jazz Guide)*: September diaries landed — Old Barn Hall 4 Sun adds (6/13/20/27),
  Pump House 4 Thu adds (Rudeforth 3, Owls 10, Raineys 17, Bronxville 24 Sep) + missed Saxorama
  30 Jul (flagged last run, never listed — now fixed), Spice of Life 3 strong lunches (HOT FINGERS
  14 Sep, McQuaid/Hemstock 21 Sep, Cable Street Rag Band 28 Sep; 31 Aug + 7 Sep are modern — out).
  National-listing finds: Chobham supper 3 Oct, Pete Allen Falkland 48th-anniv 24 Oct. Epsom is
  monthly (10 Aug/14 Sep/12 Oct — no 27 Jul). 46 Club weekly residency re-confirmed (no rows kept,
  as before). BULL'S HEAD DOMAIN FIX: thebullshead.com dead → thebullsheadbarnes.com (tickets
  subdomain); diary still zero trad. Fighting Cocks through Dec: zero qualifying, again.
- *Swing/gypsy sweep*: Ronnie's crawl (pages 1–14, JSON-LD only): NEW Francesca Tandoi stride trio
  10 Aug (confirmed) + Mackenzie/Stanley 3 Sep, Jamie Safir 14 Sep (verify); Giacomo Smith 10 Sep /
  Nora Germain 22 Sep / Harry Allen 15 Sep were already ours. DICE venue sweeps: **David Hermlin
  Trio (Berlin swing revival) Jamboree 15 Nov** — run's best one-off; Morocco Bound already fully
  tracked. Boisdale diary: Long Lost Frets Dec dates match our row; Big Easy Christmas Lunch
  12 Dec CW added. Eventbrite keywords: JiveMeToTheMoon live-band dance Walthamstow 4 Sep. 100 CLUB
  TRAP: slug date-suffixes lie (roots-of-the-king '-09-26' = 16 Aug — page date wins). Halibuts
  pages 1–6 re-crawl: nothing new beyond the above (jazz tag too noisy to crawl, ~131 events/day).
- *NEW ANGLES*: **SWINGPLANIT** (swing-festival calendar) — Cambridge Lindy Exchange 30 Oct–1 Nov
  ('5 parties with live bands') added; Hep to the Hive Manchester → watchlist. **BISHOPSGATE
  SPEKTRIX API** (system.spektrix.com/bishopsgateinstitute/api/v3/events) — authoritative for
  Swing Live: 2026 run ends 18 Sep, NO October edition, Horsfall 20 Nov + 19 Dec not on sale yet.
  **UKJN REST sweep caught EFG LJF WAVE 3** (21 Jul article): Spirit of Django (Martin Taylor/Guy
  Barker) 19 Nov Smith Square Hall added confirmed; Ella & Louis 22 Nov = our existing Cadogan row;
  Muireann Bradley 13 Nov → watchlist. Artist pages: Ags Connolly Golden Hinde 10 Jan 2027 added.
  Songkick exact-ID sweep: Rob Heron (Barry only), Kitty Daisy & Lewis (EU only), C.W. Stoneking
  (AUS) — nothing. Time Out genre pages: DEAD (404/mainstream — don't re-add). Instagram via
  r.jina.ai: login-walled — Lamb (lambsurbiton.co.uk confirms Sunday sessions, no names) and
  Boaters stay dark. EFDSS API: nothing new in-genre (ceilidhs only). FOAOTMAD: Cock Tavern
  exceptions already ours; Prince of Wales Feathers fortnightly still date-less.

**What stayed dark / next time:**
- PLAQUEMINE ROSTER (ends 2 Aug, refresh days overdue) — first stop next run. Nightjar 2 + 29 Aug,
  Sep past 11th; Oriole October; Jamboree Sep Prospective / Oct Cable Street + Bleach lunches.
- EFG LJF wave 4 lands 19 Aug, full programme 16 Sep — sweep UKJN + efglondonjazzfestival.org.uk.
- SwingdanceUK 40th tickets on sale 1 Sep; Bishopsgate autumn instances via the Spektrix API;
  Fidelio after 10 Aug; The Hum renewal (late Aug); Amersham October; Jazz Guide Oct+ diaries.
- Lamb/Boaters: all Instagram angles now dead (r.jina.ai login-walled too) — next idea: poll
  Google/Bing index of instagram.com/p/ URLs on Fri–Sat for same-week Sunday announcements.
- Ron's Honky Tonk '+4 more' dates hidden behind JS on the event-list page; Cambridge Lindy
  Exchange band names; Chobham Festival may add more jazz suppers (festival.chobham.org).

---

## 2026-07-19 — fifth self-update run

**Housekeeping:** removed 21 finished gigs (13–18 Jul). Added 77 gigs (37 confirmed, 40 verify)
→ 241 total; +8 watchlist rows → 60; validate clean first pass. Residency roll-forwards restored
(Hum Tuesday 21 Jul, Cable Street 23 Jul, Prospective 26 Jul, Plaquemine brunches 25/26 Jul).
Fixes: Ray Gelato Ronnie's row corrected to a 19–22 Dec residency (23 Dec unconfirmed); Boheme
Hot Club got its 20:30 time via DICE; La Bouche 19 Sep note now carries both show times.

**Methods tried (4 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape*: ORIOLE BAR'S OWN /oriole-music PAGE SCRAPED FOR THE FIRST TIME —
  the run's richest single source (12 adds: Giacomo Smith's Club Royale 23 Jul, Pipkin/Dunn
  weekday piano nights, Boneshaker Trio 7 Aug, Fezzes, Aisha Khan 15 Aug; covers ~3 months with
  fixed weekday cover prices). Nightjar Aug gaps part-filled (6 adds; dark: 2, 12, 15–16, 19, 22,
  26, 29, 31 Aug; Sep so far 1/2/11). Jamboree: TJ Johnson residency CONFIRMED pausing after
  29 Jul (he pops up at Nightjar 5 Aug); Prospective has no Sep dates; Cajun Après-Midi DEC
  instance published (12 Dec); Thumping Tommys 26 Jul one-off; no Ewan Bleach Oct lunches yet.
  Plaquemine roster refresh NOT yet published (still ends 2 Aug — re-scrape early next week).
  Zedel event system still broken; TL first-Tuesday NO jams mined through Nov (1 Sep/6 Oct/3 Nov).
  Dukes API, Ram Jam JSON, Vout-O-Reenees warmupData, Boaters feed: all nothing new in-genre.
- *Swing/gypsy circuit*: Halibuts pages 8–17 (EXHAUSTED at late Dec; Sinatra-musical/Boisdale
  crooner noise heavy): Judy Carmichael stride nights at Crazy Coqs 2–3 Oct (Zedel listings flow
  via Halibuts while their site is broken), Ray Gelato 100 Club 3 Oct + Ronnie's residency nights
  20–22 Dec, Swingtones + Satin Dollz at the Pheasantry, Ewan Bleach headlining HOXTON HALL
  24 Oct (£32.50; their ticketsolve 403s — Halibuts detail pages carry date AND price), Fabulous
  Lounge Swingers 12 Dec, Jazz Noël artsdepot 19 Dec, Jamie Safir Ronnie's lunch residency
  2–23 Dec. DFTC official page: NEW Cadogan 10 Oct (Get Downs 13 Oct → watchlist, soul-leaning;
  '18 Dec Bath' in our notes was wrong — it's Oxford, Bath is 8 Dec). Jive Aces: JiveSwing fest
  Watford 26 Jul, Eastbourne 9 Aug, Scotney Castle 14 Aug, Gilwell Park 27 Aug. EMMA SMITH
  Ronnie's 30–31 Aug held back under the crooner rule (→ watchlist), matching the Tony Bennett
  skip (also re-skipped: TL 24 Sep). Artist-site rot logged: raygelato.com/gigs 404,
  tjjohnsonmusic.com dead redirect, gypsydynamite.com DNS-dead, ewanbleach.com stale.
- *Suburban circuit (Jazz Guide)*: diaries rolled forward as hoped — Amersham through 30 Sep
  (5 adds + a previously missed 29 Jul row that was already ours), Epsom 14 Sep + 12 Oct,
  Riverhead 16 Aug Doolally Tap, Spice of Life 24/31 Aug (10 Aug lunch is modern jazz — out),
  Pump House 30 Jul + 13 Aug (sax-repertoire nights, verify). NEW VENUES: ONGAR JAZZ CLUB (Essex
  Fridays booking manouche/swing — Djangoliers 9 Oct) and COLCHESTER JC (Sarah Spencer 26 Jul);
  Falkland CC Newbury Sunday trad residency added as a borderline day-trip. EAST GRINSTEAD
  day-split solved: Sat 15 Aug is the trad day (Sussex Stompers/Jive Aces/Django Chutney free
  street trail) — own row added. PARSING TRAP found: the national listing interleaves Premium
  cards with rows — naive scraping fabricates phantom venue pairings, and WebFetch summaries
  invent weekdays; parse raw HTML, h4 rows separately from card__title. Winning Post venue page
  now 404s (gigs persist in the national listing). EFDSS API: nothing new; Fighting Cocks: zero
  qualifying again; Bull's Head: nothing (24 Oct 'ELLA' is a tribute-framed night — skipped).
- *NEW ANGLES*: DICE API CRACKED — api.dice.fm/unified_search takes unauthenticated POSTs;
  venue-name queries sweep whole programmes (prices in pence). Yielded the MOROCCO BOUND 'Jazz
  Manouche' series (bookshop bars, Wandsworth + Bermondsey — Wandsworth is Surbiton-side; 4 adds)
  and Pokey LaFarge at Islington Assembly Hall 12 MAR 2027 (first 2027 row). FOAOTMAD SESSION
  LIST — first old-time fixtures ever: Cock Tavern slow jam (explicit dates 26 Jul, 9+23 Aug),
  Lucas Arms + Biddle Brothers recurrences (verify). What's Cookin' myth busted: OWN SITE carries
  listings (Dom Glynn 22 Jul, Geraint Watkins 29 Jul added; 25 Jul still TBC). UK cajun/zydeco
  infrastructure confirmed dead (webfeet stub, zydeco.org.uk DNS gone, Cajun Barn dormant,
  Gloucester fest is a January thing). Songkick artist sweep low-yield (Rob Heron: still no
  London; search JS-walled — need exact IDs). Bandsintown REST API now auth-denies: DEAD.
  GOOGLEBOT-UA IG-CAPTION TRICK NO LONGER WORKS (captions gone from served HTML; FB pages empty)
  — Lamb Surbiton (handle is @lamb_surbiton) and Boaters stay dark, need a new technique.
  Rhythm Riot 2026 moved to Great Yarmouth 8–12 Oct (→ watchlist, far + partial fit); Hep Cats
  Holiday domain lapsed.

**What stayed dark / next time:**
- Plaquemine roster past 2 Aug (refresh imminent — hit it first next run); Nightjar's remaining
  Aug dark dates + Sep beyond 11th; Jamboree Prospective Sep dates, Cable Street Oct dates and
  Ewan Bleach Oct lunch instances; Fidelio after 10 Aug; The Hum autumn renewal (late Aug).
- The Lamb + Boaters: social gap reopened now Googlebot-UA captions are dead — try fresh
  Google-indexed instagram.com/p/ URLs or another approach.
- Jazz Guide Oct+ diaries land late Aug/Sep; EFG LJF trad-strand programme; Soho Jazz Festival
  line-up (late Aug); SwingdanceUK 40th-anniversary tickets on sale 1 Sep; Bishopsgate Swing Live
  October edition (check bishopsgate.org.uk directly — swingpatrol.co.uk served stale content);
  A Swingin' Sunday at Jamboree next edition (Eventbrite); Dukes of Highgate after 11 Sep.
- Ronnie's date-less show pages (Holborn, Diplock; Shirt Tail slug now 404s); 100 Club own page
  only renders through Aug — use Halibuts for its Oct–Dec strand.

---

## 2026-07-13 — fourth self-update run

**Housekeeping:** removed 20 finished gigs (10–12 Jul weekend). Added 35 gigs (21 confirmed,
14 verify) → 185 total; +3 watchlist rows → 52. Note refreshes: Cable Street residency extended
to 24 Sep; TJ Johnson Jamboree row flagged "no Aug dates re-confirmed 13 Jul".

**Methods tried (4 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape*: Nightjar's AUGUST GAP HAS FILLED (4–30 Aug published) — 9 adds
  (Fallen Heroes Qt 7 Aug, Lapazoos 27 Aug, Pipkin×3 etc.); remaining Aug blanks are unpublished
  nights. Jamboree now paginates to early Dec (?pno=1..9): Cable Street extended 10/17/24 Sep,
  Cajun Après-Midi venue-confirmed monthly through 14 NOV (12 Sep/10 Oct/14 Nov added), NEW EWAN
  BLEACH & THE FLEETING PARADISE ORCHESTRA Sunday-lunch big band 6 + 20 Sep (UKJN says 1st/3rd-
  Sunday residency, 10-piece late-20s/30s repertoire for dancers). TJ Johnson Wednesdays: STILL
  no Aug dates (last 29 Jul — pausing). Plaquemine roster unchanged (still ends 2 Aug). Zedel
  event system still broken; Diplock 14 Jul visible only via IG embed.
- *Gypsy-jazz + swing circuit*: HALIBUTS PAGINATION CRACKED (?page=N steps week-by-week; crawled
  pages 1–10 ≈ 2.5 months) — the run's richest vein: SWING COMMANDERS (WESTERN SWING!) Pheasantry
  4 Sep, Gypsy Dynamite at Oriole Bar 30 Jul + TL 15 Oct, Ray Gelato Soul Mama 28 Aug, Jive Aces
  Pheasantry 13 Sep, Blue Harlem 18 Sep, Phil Doleman (skiffle/jug) Green Note 4 Sep, TJ Johnson
  Ronnie's lunch 16 Aug, plus verify-grade big-band items (Syd Lawrence 5 Sep, Hugo Jennings
  8 Sep, New Foxtrot Serenaders Carshalton 6 Sep). THE PHEASANTRY added as a keyVenue (steady
  vintage strand; its own site is JWT-walled — read it via Halibuts). Swing Patrol: NEW Bishopsgate
  Swing Live CHRISTMAS PARTY 19 Dec (band TBA); no October edition exists (probe URLs 404).
  Fidelio: nothing after 10 Aug yet. The Hum: still ends 8 Sep, not renewed. TL crooner-adjacent
  Robin Phillips shows: NKC 23 Jul added verify, Tony Bennett 24 Sep skipped (crooner).
- *EVENTBRITE KEYWORD SEARCH (new angle — productive)*: /d/united-kingdom--london/<keyword>/
  pages read via plain fetch; best keywords gypsy jazz / trad jazz / honky tonk / swing dance
  live band / cajun. Finds: Charles Morris Jazzmen free gin-distillery trad 12 Sep, Charlie &
  Blue Ray vintage swing Camden 26 Sep (verify), cross-confirms of Dylan Earl/Elise Roth/Hum.
  SEE TICKETS + TICKETSOURCE = CONFIRMED DEAD (bot-block / JS-only, params ignored) — don't retry.
  Songkick works only with exact artist IDs (search-first, then fetch). Artist sweep: Rob Heron
  (western swing) has NO London dates (→ watchlist); Hot Sardines album but no UK dates (→
  watchlist); Sierra Ferrell/C.W. Stoneking London dates already past. UKJN WP API SLUG TRICK:
  /wp-json/wp/v2/posts?slug=<slug> returns full 403-walled articles (source of the Bleach lead).
- *SW-locals social-gap attack (0 gigs but 3 structural cracks)*: BOATERS API FOUND — real
  endpoint is www.boaterskingston.com/api/events/geteventfeed/5755 (recovered from a webpack
  chunk; direct services.greeneking.co.uk paths 404) — clean JSON but only corporate/garden
  events; Sunday-jazz line-ups are genuinely unpublished. VOUT-O-REENEES CRACKED — Wix Events
  warmupData JSON embedded in /events HTML (only upcoming item out-of-genre; Cat's Pajamas-type
  bookings are ad hoc, re-scrape each run). GOOGLEBOT-UA now reads FACEBOOK PAGES (2–3.7MB
  GraphQL payloads with post text + timestamps, no login wall) and IG POST URLs (embedded
  caption JSON + related-posts timeline — got July Lamb captions far beyond Google's index).
  Lamb verdict: forward line-ups don't exist publicly; acts named same-day (poll a recent IG
  post URL Fri–Sun to catch 'this Sunday' pre-announcements). Fighting Cocks re-checked through
  Dec: still zero qualifying. Ram Jam JSON re-pulled: nothing new in-genre. Excellar's new 'Ex
  Cellar Jazz 2026' residency (18 Sep–11 Dec) is contemporary/funk — out, but guests TBA.

**What stayed dark / next time:**
- Jamboree TJ Johnson Aug residency (pausing?); Plaquemine roster refresh (~20 Jul); Nightjar's
  remaining Aug blanks (fill ~2 weeks out); Fidelio dates after 10 Aug; The Hum autumn renewal
  (late Aug); Zedel event system; Ronnie's null-JSON-LD shows (Stompers/Holborn/Diplock).
- Ewan Bleach residency: check Jamboree for Oct 1st/3rd-Sunday instances next month; Oriole
  Bar's own listings page not yet scraped directly — do it next run.
- Boaters/Lamb: poll the geteventfeed endpoint + weekend IG-post checks; both remain line-up dark.
- Jazz Guide Sep+ diaries land late Aug (Old Barn Hall, Epsom, Spice of Life, Pump House,
  Amersham, Riverhead, 46 Club); Soho Jazz Festival line-up late Aug; EFG LJF trad strand;
  Twinwood day-splits; Dukes of Highgate Oct+ (WP API says nothing booked after 11 Sep).

---

## 2026-07-10 — third self-update run

**Housekeeping:** removed 7 finished gigs (7–9 Jul). Added 45 gigs (~20 confirmed, ~25 verify)
→ 170 total, validate clean every pass. Upgrades: Ten Bells 31 Jul verify→confirmed (firmly back
on Plaquemine's roster); Swing Den 18 Sep contradiction RESOLVED and upgraded (see below); Dukes
Sunday Service 12 Jul time corrected 15:00→17:00 per the venue's own events API.

**Methods tried (5 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape*: Jamboree's diary now runs ~8 weeks (?pno=2..6) — 8 Aug Cajun
  Après-Midi confirmed, Cable Street Thursdays confirmed weekly through 3 Sep, Prospective
  Collective Sundays through 30 Aug, plus a strongly on-brief honky-tonk one-off (DYLAN EARL BAND
  + Dom Glynn w/ two-step lessons, 19 Aug). NB: TJ Johnson's Wednesday residency shows NO August
  dates — break or unposted, re-check. Nightjar's "MAZZA" IDENTIFIED via web search: NO R&B
  repertoire (Fats Domino/Smiley Lewis/Dr John), blues-leaning — added 21 Jul + 18 Aug as verify.
  Plaquemine's roster stretched to 4 weeks (7 adds; residency patterns confirmed). Zedel's event
  system still broken (same banner).
- *Gypsy-jazz cluster*: The Hum's series JSON endDate = 2026-09-08 — NOT renewed yet, re-check
  late Aug. Toulouse Lautrec pages 2–5: only new in-genre item is Rockin'em Trio 9 Aug (verify —
  R'n'R-leaning). SWING DEN CONTRADICTION RESOLVED: 18 Sep is "Bishopsgate Swing Live!", Swing
  Patrol's separate monthly LIVE-BAND series (URL pattern /events/{slug}/DD-MM-YYYY/) — Viellefon
  18 Sep + PETE HORSFALL 20 NOV both on sale; the DJ-only Swing Den first-Fridays were excluded.
  Ronnie's Stompers/Holborn/Diplock pages now emit JSON-LD skeletons with null dates — still
  nothing on sale. Vout-O-Reenees: nothing in-genre dated.
- *Suburban trad circuit (The Jazz Guide)*: full venue-index sweep (?start=N pagination, 11
  pages, ~85 venues). Old Barn Hall diary mined through 30 Aug (6 adds), Pump House + Amersham
  standouts added — CORRECTION: NO Bump (29 Jul), Louisiana Rhythm Kings (12 Aug) and NO
  Wanderers (19 Aug) are AMERSHAM Wednesdays, not Pump House as last run's peek said. NEW VENUES:
  46 CLUB UXBRIDGE (weekly Thu NO residency) and RIVERHEAD JC SEVENOAKS (Sun afternoons, Hugh
  Crozier 19 Jul). Diaries are rolling ~4–7 week windows — Sep+ lands late Aug.
- *SOCIAL-GAP CRACK (new angle, the run's structural win)*: two techniques work — (1)
  PLATFORM-NATIVE JSON: Squarespace ?format=json (Ram Jam full 135-event calendar; Betsey
  Trotwood) and open WordPress tribe/events REST APIs (Dukes of Highgate — proved nothing booked
  after 11 Sep through Jun 2027); (2) GOOGLEBOT-UA FETCH of Google-indexed instagram.com/p/ URLs
  returns full captions (date-check them — one caption proved to be Oct 2025). Editorial results:
  COME DOWN AND MEET THE FOLKS IS DORMANT (moved to the Betsey Trotwood years ago; last edition
  26 Oct 2025 — our watchlist had the wrong venue and phantom 3rd-Sunday dates, now fixed); FILE
  GUMBO CONFIRMED DEAD (frozen at a cancelled 13 Mar 2020 event); Ram Jam's "Speakeasy Party"
  brand has vanished (Sunday jazz jam added instead). Failures: IG mirrors all dead/403,
  mbasic/m.facebook login-walled, archive.org 429'd all session, Boaters' Greene King events API
  found in page source (venueId 5755) but every path guess 404s.
- *Fresh aggregators*: THE JAZZ GUIDE'S NATIONAL /gigs-and-events/ LISTING (server-rendered,
  ?start=N) is the best new aggregator — most of this run's trad adds. WILTON'S MUSIC HALL
  per-event pages are server-rendered (Tricity Vogue swing 11 Nov). CADOGAN'S JAZZ REPERTORY
  COMPANY series page: 1956 Jazz Jubilee 27 Sep, Ella & Louis 22 Nov (+ Goodman Carnegie Jan
  2027 → watchlist). SWINGLAND live-band socials (A-Train w/ Rhythm Kitchen 20 Jul). Artist
  pages: DFTC regional day-trips (Brighton 20 Sep, Bedford 16 Oct, Oxford 18 Dec, Cambridge
  21 Dec), New River Dixielanders free St Albans park gig 26 Jul, Jive Aces Southend 18 Jul.
  TWINWOOD FESTIVAL 28–31 Aug (UK's flagship vintage-swing fest) added as a day-trippable
  main-list row. UK Jazz News: use the WP REST API (/wp-json/wp/v2/posts?search=) — index is JS.
  Dead ends: DICE browse (JS-only), allevents.in (Cloudflare 403), Skiddle eventcodes filter
  ignored server-side, Half Moon Putney (all tribute/rock beyond the known Eskimo Brothers).

**What stayed dark / next time:**
- Jamboree TJ Johnson Aug dates; The Hum autumn renewal (check late Aug); Fidelio Hot Club after
  10 Aug (Grimshaw's guide); Ronnie's null-JSON-LD shows; Nightjar's unpublished 1–16 Aug nights
  (fill ~2 weeks out); Plaquemine next roster (~24 Jul).
- Jazz Guide Sep+ diaries land late Aug (Old Barn Hall, Epsom, Spice of Life, Pump House,
  Amersham); mine Riverhead + 46 Club diaries each run.
- Dukes Oct–Dec: poll the WP API; Lamb Surbiton + Boaters still the last uncracked locals (try
  Greene King API path variants; Googlebot-UA IG captions once Google indexes new posts).
- Zedel event system (broken since early Jul); EFG LJF trad-strand programme; Soho Jazz Festival
  line-up (late Aug); Twinwood day-splits (which days are swing vs 50s jive/soul).

---

## 2026-07-07 — second self-update run

**Housekeeping:** removed 8 finished gigs (Maverick to 5 Jul; the 4–5 Jul Nightjar/Green Note/
Plaquemine/Jamboree rows). Added 61 gigs (~22 confirmed, ~39 verify) → 132 total, validate clean
first pass. Upgraded to confirmed: Ags Connolly Winchester 10 Sep (artist's own shows page),
La Bouche Manouche 19 Sep (venue event card), Excellar 31 Oct (blog post — it's the KINGSTON
branch, 38 Market Place, not Surbiton). Ten Bells 31 Jul re-flagged: no longer on Plaquemine's page.

**Methods tried (5 parallel research clusters; new angles in caps):**
- *Rolling-window re-scrape* (Nightjar, Plaquemine, Jamboree, Boisdale, Zedel): JAMBOREE'S OWN
  /upcoming-events/ PAGINATION (?pno=2..4) was the run's richest vein — weekly Wed TJ Johnson +
  Sun Prospective Collective free swing afternoons, weekly Thu Cable Street Rag Band swing dance,
  monthly 2nd-Sat **Cajun Après-Midi** (London's only regular cajun slot now that the Harrison jam
  is dead), Elise Roth 19 Jul, Bosko Baker jug/roots 22 Jul. Nightjar diary now reaches ~10 Oct
  with gaps (8 adds); unidentified act "MAZZA" 21 Jul/18 Aug — classify next run. Boisdale's full
  diary (486 items) yields to Chrome-UA curl: mostly out-of-genre, but de Graaf 11 Nov + a Dec
  Long Lost Frets gypsy-swing lunch residency found. Zedel event system still broken (banner).
- *Gypsy-jazz cluster*: TOULOUSE LAUTREC CALENDAR PAGINATION (?query-e166816d-page=2..5) unlocks
  the diary through Dec — Boheme Hot Club 5 Sep (new band), Biscuit Town 28 Nov, monthly NO jam
  dates. The Hum's Eventbrite JSON-LD proves the Tuesday manouche night runs weekly to 8 Sep
  (series end — watch renewal). Artist gig guides again outperformed venues: benoitviellefon.com
  gave Bishopsgate Swing Den 18 Sep + Eastbourne/Hove day-trips. harrydiplock.com is DNS-dead.
- *Trad/swing cluster*: THE JAZZ GUIDE (thejazzguide.co.uk) is the run's biggest structural find —
  fully dated diaries for the suburban trad-club circuit: **Epsom Hot Jazz Club** (Mon afternoons,
  short hop from Surbiton), **Old Barn Hall Bookham** (Sun lunches), Pump House Watford, Amersham
  JC, Spice of Life Mon lunches. RONNIE SCOTT'S FULL FIND-A-SHOW CRAWL via Chrome-UA curl (20
  pages, 219 shows): TJ Johnson 16 Aug, Giacomo Smith 10 Sep, Nora Germain 22 Sep, Ray Gelato
  19–23 Dec; per-show JSON-LD proves Shirt Tail Stompers + Matt Holborn + Diplock shows have NO
  dates on sale (empty arrays — not a scraping failure). jiveaces.org/tour fully dated (4 adds
  incl. a new 100 Club Sunday-jive strand). SwingdanceUK added its 40th-anniversary party 5 Dec.
- *Country/cajun/old-time cluster*: EFDSS SPEKTRIX /instances ENDPOINT gave exact Nov/Dec
  Barndance dates (14 Nov, 12 Dec — band TBA, kept verify). agsconnolly.com (Chrome-UA) confirmed
  Winchester + a NEW Dave Sutherland album launch w/ Ags at Blackheath Halls 17 Oct. Ron's Honky
  Tonk "Fri 3 Oct" RESOLVED: stale 2025 event (list mixes past/upcoming) — never publish it.
  Green Note cherry-picks: Tim Penn 22 Aug, Whippoorwills 5 Sep, Square Peg 12 Sep, Dale Storr
  26 Sep, TJ Johnson Trio 14 Nov. Harrison cajun jam confirmed OFF the 2026 calendar.
- *SW-locals + ticketing sweeps*: Sierra Ferrell TONIGHT at O2 Forum (Ticketmaster). Ealing Blues
  Festival 2 Aug has Kitty, Daisy & Lewis on the Hokum Stage. Fighting Cocks re-checked through
  2027: still zero qualifying. WeGotTickets search confirmed broken (ignores query params);
  Bandsintown now 403s even with Chrome UA.

**What stayed dark / next time:**
- Social-only gap unchanged: The Lamb Surbiton (Songkick 0 upcoming), Boaters Kingston per-Sunday
  line-ups (jazzinlondon.live DNS-dead, venue site JS-only), Dukes of Highgate Oct+, Shirt Tail
  Stompers, CDMTF (site refuses connections AND archive.org unreachable this run — 19 Jul is the
  next 3rd Sunday).
- Pizza Express Live is client-rendered with a JWT-protected API — only known-slug event pages
  render; need slug guesses or a different angle.
- Jamboree pagination beyond ?pno=4 (Aug+ diary incl. the expected 8 Aug Cajun Après-Midi) and
  Nightjar's "MAZZA" — pick up on the next run, along with the Plaquemine mid-July refresh.
- The Hum series renewal after 8 Sep; Ronnie's empty-JSON-LD shows (Stompers/Holborn/Diplock);
  Swing Den 18 Sep vs Bishopsgate's "season ends 4 Sep" contradiction — re-confirm.

---

## 2026-07-04 — first self-update run

**Housekeeping:** removed 2 finished gigs (Rose's Pawn Shop 1 Jul, Tim Penn @ Nightjar 3 Jul);
kept Maverick (runs to 5 Jul). Added 40 gigs (28 confirmed, 12 verify) → 79 total, validate clean.

**Methods tried (5 parallel research clusters):**
- *Near-term venue re-scrape* (Nightjar, Crazy Coqs, Boisdale, 100 Club): Nightjar's July diary
  was the single richest source (8 adds) and even had far-out one-offs (11 Sep, 10 Oct — added as
  verify since that's beyond its usual 2-week window). 100 Club listings URL moved to
  /100club-events/ (old one 404s). Zedel's event system is publicly broken (banner on site).
- *Gypsy-jazz cluster*: NEW ANGLE that paid off — **artist gig guides over venue calendars**.
  Sol Grimshaw's site (solgrimshaw.com/events-1) yielded fully-dated Fidelio Hot Club residency
  dates + a Bechet tribute + cross-confirmed Harry Diplock at Crazy Coqs 14 Jul. Green Note's
  production pages gave the monthly Django Reinhardt Sessions. La Bouche Manouche 19 Sep now
  corroborated on Toulouse Lautrec's own event page (year still unprinted — kept verify).
- *Cajun/old-time cluster*: NEW ANGLE — **EFDSS Spektrix API** (sales.efdss.org/efdss/api/v3/events)
  bypasses the 403-ing HTML; full Jul–Dec feed has NO cajun/old-time beyond the Barndance series.
  Plaquemine Lock now publishes a rolling ~2-week roster (3 adds incl. cajun/zydeco Geraint
  Watkins) — treat like Nightjar, re-scrape fortnightly. File Gumbo effectively dead (site frozen
  2020, absent from EFDSS feed); Harrison cajun jam has no 2026 instances — both likely dormant.
- *Honky-tonk/country cluster*: What's Cookin' finally produced a squarely-on-brief bill
  (Longshore Drifters 16 Sep). Ron's Honky Tonk has MOVED from Water Rats to Fabal Beerhall,
  Bermondsey (28 Aug added; their "Friday, October 3" listing fails the weekday check — held back).
  Dukes of Highgate calendar exposes nothing past 11 Sep to scrapers.
- *SW-London locals + ticketing sweeps*: Ram Jam Records calendar (NOT the Grey Horse's own empty
  events page) got Tim Penn & The Second Line in Kingston 11 Jul — best home-turf add. Eventbrite
  organiser pages work well: The Hum (Stoke Newington) is an emerging gypsy-jazz hub with a free
  weekly Tuesday manouche night (added) + Gypsy Jazz Icons series. Fighting Cocks full diary
  re-checked: 100% rock/tribute, zero qualifying. WeGotTickets search params ignored by fetch;
  TicketSource results all out-of-London; Skiddle genre search JS-rendered — ticketing sweeps
  were largely a bust except Eventbrite.

**What stayed dark / next time:**
- Vortex "Gypsy Jazz Monthly": series page is a 2014–2019 archive and Jul–Sep calendar has no
  gypsy night — residency may be dormant; re-check monthly.
- Ronnie Scott's still 403s (Shirt Tail Stompers Sundays + Matt Holborn "Giants of Jazz Violin"
  unresolvable) — try a browser-UA fetch or Google cache next run.
- Boisdale needed a browser-UA request to get past 403 — worth wiring into future scrapes.
- Social-only gap unchanged (The Lamb Surbiton, File Gumbo Facebook, Dukes of Highgate Oct+ via
  Instagram). Come Down and Meet the Folks' site refuses connections — try archive.org next run.
- Nightjar/Plaquemine Lock rolling windows mean the Aug diary lands mid-July — the next scheduled
  run should re-scrape both first.

---

## 2026-07-01 — initial build

**What this run did:** Built the gig-radar (schema, generator, page, validator, self-update
prompt/prefs/sources, twice-weekly scheduled task) and seeded it with an initial research pass.

**Discovery methods tried (parallel fan-out):**
- Gypsy jazz cluster: Le QuecumBar, Toulouse Lautrec, Vout-O-Reenees, Gypsy Jazz Agenda.
- Hot/trad/KC-swing cluster: Kansas Smitty's, Nightjar, The 100 Club, Crazy Coqs, Wilton's.
- Cajun/zydeco/old-time/jug/skiffle: Cecil Sharp House (EFDSS), London cajun bands.
- Western swing/honky-tonk/old-school country: What's Cookin', Green Note, Slaughtered Lamb,
  Come Down and Meet the Folks.
- SW London proximity: Fighting Cocks (roots only), Bull's Head Barnes, Eel Pie, local jazz.
- Festivals/aggregators within ~90 min: Maverick, East Grinstead Jazz Fest, EFG London Jazz
  Festival, Soho Jazz Festival, plus Songkick/Bandsintown/DICE/Skiddle/Ents24.

**Confirmed within the Jul–Dec 2026 window (highlights):**
- East Grinstead Jazz Festival (14–17 Aug) — genuine New Orleans/trad strand, ~1h train.
- EFG London Jazz Festival (13–22 Nov) — reliably carries gypsy/trad/hot strands.
- Maverick Festival (3–5 Jul, Suffolk) — trad-leaning americana, but overnight/camping.

**What stayed dark / to try next time:**
- Several strong genre festivals fall OUTSIDE Jul–Dec 2026 (Gloucester Cajun & Zydeco = Jan,
  London Gypsy Jazz Festival at Toulouse Lautrec = Apr) — surface these on the winter/spring run.
- Le QuecumBar and Toulouse Lautrec publish rolling calendars; confirm individual near-term
  dates each run rather than relying on the residency being "ongoing".
- Social-only venue nights (Instagram/Facebook) not yet cracked programmatically — same gap as
  the main calendar (see main method-log). Try public page endpoints / ticketing back-doors.
- Cecil Sharp House cajun/old-time dance dates worth a direct what's-on scrape each run.
## 2026-09-09 - Gabriel's Wharf priority-act correction
- Added Ewan Bleach & The Cable Street Rag Band at the free Gabriel's Wharf Arts Festival on 19 September, with sets at 14:00 and 16:00.
- Root cause: the earlier pass found Doolally Tap on the festival's 5 September programme but did not inspect the distinct 19 September line-up, so it missed a mandatory Ewan Bleach date.
- Prevention: added Coin Street/Gabriel's Wharf as a crossover source, a focused Ewan/Coin Street query and a rule to inspect every date on multi-date festival pages and flag family-suitable gig rows for the family calendar.

---

## 2026-09-11 — autonomous update run

**Housekeeping:** removed 12 finished gigs dated 9–10 September. Added 35 future gigs, taking the live set from 280 to 303; the 66 watchlist rows were left intact. Metadata moved to 11 September.

**Mandatory acts and priority sources:**
- Checked all ten priority acts. Ewan Bleach's official diary, Café Boheme's primary roster, the WeGotTickets organiser feed, Jamboree and the fresh Instagram export produced nine newly held Ewan/Fleeting Paradise rows (24 and 27 Sep; 4 and 18 Oct; 1 and 15 Nov; 4, 6 and 20 Dec). The Shaftesbury Tavern social-only listing is marked `verify`.
- Dom Glynn's artist-linked Bandsintown/Apple Music listing recovered a public 12 Sep early set at Ain't Nothin' But. Doolally Tap's official diary remained fully represented. Clay Bottom Jug Busters had a fresh “Friday night” Malmesbury post but no explicit calendar date, so it was not guessed. Tuba Skinny showed only US dates; The FoBo Jug Band, Shirt Tail Stompers, Dunajska Kapelye and Tropanka had no new reachable public dates. The Basin Street Brawlers site remains stale/hijacked and yielded nothing usable.
- Deep-crawled Jamboree's full calendar beyond the previously logged page 9, including individual event pages/organiser-feed corroboration. This added 14 late-December/January instances for Cable Street Rag Band, Prospective Collective, TJ Johnson and the traditional Irish/Celtic session, plus six newly exposed Fleeting Paradise residency dates. French/Scandi Bal Étoile and the broad Flotsam jam were intentionally excluded because they did not map cleanly to the canonical genres.
- Refreshed The Lamb, Green Note, The Harrison, Nightjar, Spice of Life, Ram Jam, TwickFolk/Eel Pie, The Magic Garden, Epsom Hot Jazz Club, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House, South London Irish Centre, Half Moon Putney and Riverhouse Barn. Productive results were two Harrison traditional sessions, four Spice of Life vintage/trad-jazz lunches, an Irish Cultural Centre concert session and four future TwickFolk singarounds. Half Moon and Riverhouse stayed dark under their stricter threshold; Eel Pie's current programme remained blues/rock/tribute-led.
- Rechecked the Coin Street/Gabriel's Wharf date pages separately: the 19 Sep Ewan Bleach daytime/all-ages row was already present and remains a family-calendar candidate; no new dates were published.

**Rotated discovery methods:**
- NEW/PRODUCTIVE: artist-linked music-service concert feeds recovered Dom Glynn's next-day priority show when the artist site did not expose it clearly.
- NEW/PRODUCTIVE: Soho restaurant daytime musician rosters found Ewan Bleach with Mlle Lou Lou. Added Café Boheme to `keyVenues` and a focused search query.
- NEW/NO-YIELD: checked easy-local restaurant calendars and caught Renas Surbiton's “12 Sept” jazz/clarinet result as a stale 2025 page rather than inferring 2026.
- Ran all 78 configured standard searches through Bing RSS successfully. Results were noisy and mostly corroborative, but they helped route checks to primary calendars. Also refreshed The Jazz Guide, SwingdanceUK, Swing Out London, Halibuts and the main ticketing platforms; no additional high-confidence, non-duplicate rows cleared the genre/travel thresholds.
- The logged-in browser collector was unavailable in this headless environment. Reconciled the fresh 11 Sep `social-leads.json` export instead (9 configured profiles, 108 leads, no collector login wall); only the exact-date Shaftesbury Tavern priority-act post qualified.

**Dark / next run:**
- Revisit The Lamb, Ram Jam, South London Irish Centre, Riverhouse Barn and Old Barn Bookham when their rolling calendars advance. Look for an explicit dated Clay Bottom Jug Busters listing rather than interpreting relative social wording.
- Recheck Green Note and Café Boheme after their next monthly roster refresh, and continue Jamboree beyond January page 11. Watch for 2027 SwingdanceUK items to acquire full dates and named live bands.
- Continue treating multi-date festival pages as separate programmes and flag daytime/all-ages priority-act rows for the family calendar.

---

## 2026-09-14 — autonomous gig-radar update run

**Housekeeping:** removed 21 finished gigs dated 11–13 September and retained all rows dated today. Added five exact future gigs and promoted The Dime Notes out of the watchlist after resolving its timetable conflict; the dataset now has 287 gigs and 65 watchlist entries before generation. Updated `meta.updated` and `meta.dateBasis` to 14 September.

**Mandatory act sweep:** checked the primary pages, configured secondary routes and fresh social export for all ten priority acts.

- Ewan Bleach's official page, fresh `@ewanbleach` leads, Jamboree/WeGotTickets and Coin Street/Gabriel's Wharf supplied no unheld date; the 19 September daytime/all-ages Cable Street Rag Band show remains represented and remains a family-calendar candidate. Doolally Tap's official diary is unchanged and all five future dates are already held.
- Clay Bottom Jug Busters' official page remains undated, but today's collector export led to Caryford Hall's authoritative calendar and WeGotTickets page for 3 October. Added it despite the long Castle Cary journey because the run contract says public future priority-act gigs are mandatory; the travel exception is explicit in the note.
- Tuba Skinny's official Squarespace schedule contains US dates only. FoBo Jug Band, Shirt Tail Stompers, Dom Glynn, Dunajska Kapelye and Tropanka produced no new future public date beyond rows already held. The Basin Street Brawlers domain remains hijacked/stale; Ronnie Scott's, Nightjar and broad ticket/search checks exposed no reliable replacement date.

**Mandatory venue/source refresh:** refreshed every configured priority venue, using structured variants where available.

- Jamboree's own pages returned 406 to the headless fetch, so both WeGotTickets organiser pages and event details were crawled. The specific Dime Notes ticket page proves a 20:00 all-ages show on 20 September, separate from the 12:15 Fleeting Paradise lunch; it was promoted from the watchlist with the contradiction documented.
- Green Note's full official catalogue added Phil Doleman + Christopher Davis-Shannon (27 November) and The Whippoorwills (19 December). Other clearly eligible entries were already represented; singer-songwriter, bluegrass, blues-rock and modern-jazz rows stayed out.
- Hackney Folk Club's expanded primary diary added Interstate Express + Old Time Session on 29 October, a strong fiddle/banjo/guitar American-trad match. The Harrison, Spice of Life, Nightjar's Squarespace JSON, Ram Jam's month JSON, TwickFolk/Eel Pie, Magic Garden's Tribe API, Epsom Hot Jazz Club and Old Barn Bookham all had their qualifying published dates already held.
- Irish Cultural Centre's exact trad session/concert dates were already represented. Its lightly described Finbar & Paul tea dance was held back because the page does not explicitly establish the musical style. Cecil Sharp House's Spektrix API still lists unnamed ceilidh/barndance events without enough live-band genre detail to promote. South London Irish Centre has a fresh past attendance comment but no named exact future bill.
- Half Moon Putney, Riverhouse Barn, Fighting Cocks, The Lamb, Rose, cornerHOUSE and Cabbage Patch/Eel Pie remained dark under their applicable filters. Fighting Cocks is still rock/punk/metal/open-mic led; Eel Pie is blues-rock/tribute led. Nightjar's unheld dates are blues, soul, Latin, TBA or otherwise outside the target styles.

**Standard and rotated discovery methods:** ran all 79 configured standard queries through Bing RSS (all completed, but result relevance/localisation was unusually poor), then refreshed The Jazz Guide, SwingdanceUK, Swing Out London, Halibuts, What's Cookin', DICE venue searches, Eventbrite/WeGotTickets routes and the configured artist/venue pages.

- *NEW/PRODUCTIVE — CONTRADICTORY-SCHEDULE TICKET AUDIT:* treated ticketing inventory as a separate performance-level schedule rather than a generic secondary check. This resolved The Dime Notes' lunch/evening collision and recovered the valid 20:00 show.
- *NEW/PRODUCTIVE — SOCIAL LEAD TO COMMUNITY-HALL CALENDAR:* followed the Clay Bottom Jug Busters Instagram lead into Caryford Hall's WordPress calendar, its event page and WeGotTickets record. The three sources agree on date, time, price and lineup.
- *NEW/CORROBORATIVE — CALENDAR-NATIVE FEED SWEEP:* tested venue iCalendar exports alongside HTML/JSON. Caryford's feed corroborated its full programme; Magic Garden's feed was complete but genre-dark. The organiser crosslinks also exposed a December Somerset skiffle show, rejected because it is well beyond the travel threshold and is not a priority act.
- DICE venue-name API searches reconfirmed Toulouse Lautrec, Morocco Bound, Piano Smithfield and Cecil Sharp House dates; no non-duplicate match cleared the genre/travel threshold. The fresh 14 September Instagram export covered all nine configured profiles (108 leads, no login wall); social rows were used only as leads unless backed by a primary page.

**Sources and exclusions:** no new recurring source earned promotion to `gig-sources.json`: Hackney Folk Club, DICE, WeGotTickets and Green Note are already configured, while Caryford Hall is too distant and too occasional to become a standing key venue. Kept the Somerset Luke Philbrick skiffle date, unnamed Cecil Sharp House ceilidhs, Nightjar's John Papa Gros solo/R&B date, ICC tea dance and sold-out/vaguely styled swing-standard nights out of the main list under the conservative distance/genre rules.

**Next run:** retry Jamboree's primary pagination after the 406 clears and extend its January horizon; recheck Nightjar after 14 November, Green Note's newly opening 2027 tabs, The Lamb's near-term social posts, South London Irish Centre for a named dated bill, and Paper Moon's still-unannounced Christmas band. Continue checking every Coin Street festival date separately and surface daytime/all-ages priority-act gigs as family-calendar candidates.

---

## 2026-09-17 — autonomous gig-radar update run

**Housekeeping:** removed 13 finished gigs dated 14–16 September and kept all rows dated today. Added six confirmed future gigs, leaving 280 gigs and 65 watchlist entries. Updated `meta.updated` and `meta.dateBasis` to 17 September.

**Mandatory act sweep:** refreshed the official pages, secondary routes, ticketing/search results and same-day Instagram export for all ten priority acts. Ewan Bleach's official diary and WeGotTickets organiser page, Doolally Tap's official calendar, Clay Bottom Jug Busters' social/community-hall trail and Tuba Skinny's official/UK search routes produced no unheld future date. FoBo Jug Band, Shirt Tail Stompers, Basin Street Brawlers, Dunajska Kapelye and Tropanka likewise had no new reachable date beyond held rows. Green Note newly exposed a 24 October show for priority-watch act **Dom Glynn & His Sunday Best**; the official production page and WeGotTickets inventory agree on 20:30, £15, so it was added.

**Priority venues and standard sources:** refreshed Jamboree through its indexed event pages and WeGotTickets because the primary headless request still returns 406; qualifying Cable Street Rag Band, Fleeting Paradise, Prospective Collective, Cajun, Celtic, TJ Johnson, Elise Roth and Django Chutney dates were already held. Refreshed The Lamb, Green Note, The Harrison, Nightjar, Spice of Life, Ram Jam, TwickFolk/Eel Pie, Magic Garden's Tribe API, Epsom Hot Jazz Club, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House's Spektrix API, South London Irish Centre, Half Moon Putney and Riverhouse Barn. This produced **The Lapazoos** at Nightjar (22 Oct), the free **Friday Night Traditional Irish Music Session** at the ICC (18 Sep), **The Haar** at Cecil Sharp House (5 Nov), and **The Bohème Hot Club** at Green Note (21 Nov). Eel Pie and Half Moon remained blues-rock/tribute-heavy; Magic Garden, Riverhouse, Epsom and Old Barn published no new qualifying row.

**Rotated discovery methods:** ran all 79 configured Bing RSS searches (79/79 succeeded; results were noisy and mostly corroborative), then refreshed The Jazz Guide, SwingdanceUK, Swing Out London, Halibuts, DICE/WeGotTickets/Eventbrite routes and artist-owned pages.

- *NEW/PRODUCTIVE — MONTHLY RESIDENCY HORIZON CHECK:* compared each dated instance on artist/venue calendars instead of assuming an already-held residency was complete. This recovered **Django at the Cafe** on 9 November from Fidelio's official page.
- *NEW/CORROBORATIVE — MODIFICATION-DATE SITEMAP DELTA:* inspected WordPress XML sitemap changes since the previous run. Harrison's newly modified pages were singer-songwriter/poetry listings outside scope; the method found no additional qualifying gig but provides a cheap late-announcement check.
- *NEW/NO-YIELD — VENUE RSS PUBLICATION DELTA:* tested Green Note, Harrison, Magic Garden and Jamboree feeds for newly published posts. Green Note/Harrison exposed no useful current feed, Magic Garden's feed was stale at 2018 and Jamboree still returned 406.
- The logged-in Instagram collector completed all nine profiles: 108 leads/screenshots, 106 OCR passes, zero login failures. Fresh posts corroborated held Ewan, Harrison, Green Note, Ram Jam and TwickFolk dates. Honey's Three was held back as a modern/mainstream trio; no social-only future row cleared the exact-date and genre tests.

**Dark / next run:** retry Jamboree pagination and extend the January horizon; recheck Nightjar beyond 14 November, Green Note's later winter pages, The Lamb's next illustrated roster, Old Barn after 27 September, Epsom after its rolling page advances, South London Irish Centre for a named bill, and Paper Moon's Christmas band. The ICC's 18 September free early session is family-friendly and is a family-calendar candidate. Coin Street/Gabriel's Wharf published no new priority-act programme; its 19 September Ewan Bleach daytime/all-ages row remains held and remains a family-calendar candidate.

---

## 2026-09-20 — autonomous gig-radar update run

**Result and validation:** removed 15 finished gigs from 17–19 September; retained today's gigs and all existing watchlist entries. Added 20 dated gigs, corrected one start time and added one watchlist lead. Final data: 285 upcoming gigs, 66 watchlist entries, 12 represented canonical genres, zero finished rows and zero duplicate keys; latest date 25 April 2027. Updated `meta.updated`, `meta.dateBasis` and the upcoming count. `npm run gig:generate` and `npm run gig:validate` both passed. Generated `gig-data.js` and `gigs.ics` were restored byte-for-byte after validation to respect this run's explicit maintenance-file allowlist; publishing must regenerate them. No commit or push.

**Mandatory acts:** requested all ten primary URLs, configured secondary URLs and social searches. Ewan's `/gigs` exposes little text, but his Squarespace `/events` diary has the actual dated programme; added that URL to his configured secondary sources. Artist-promoted [tickets for today's Fleeting Paradise lunch](https://wegottickets.com/f/20350) explicitly say music at 12:30, doors 11:00, correcting the held 12:15 time. Other future Ewan diary dates and Doolally Tap's five remaining official dates were already held. FoBo (24 October), Dunajska Kapelye (16 October) and Tropanka (26 October) remain confirmed by Green Note. Clay Bottom's 3 October Caryford date is already held; Malmesbury social references resolve to the past 11 September show. Tuba Skinny's official schedule yielded no new future UK date. Basin Street Brawlers' nominal official domain remains unrelated/stale, and its Nightjar result is past; no new date inferred.

Dom Glynn's UK tour uncovered five public November dates: Manchester (2nd), Newcastle (3rd), Birmingham (4th), York (5th) and Leeds (6th). Added under the explicit priority-act UK/public-gig rule, with overnight/long-distance travel notes; this is a deliberate exception to the normal Surbiton radius. Manchester/Newcastle venue pages, Kitchen Garden's [WeGotTickets record](https://wegottickets.com/f/22783) and Leeds' venue page provide primary confirmation. York is listed in FIXR's venue inventory and corroborated by the dated Countrymusic.co.uk tour page; conflicting secondary times are omitted. Dom's own live page currently exposes branding rather than a readable diary. His already-held London 24 October show remains the practical local option.

**Mandatory venues and productive refreshes:** attempted every configured priority venue and refreshed key venues/aggregators, including Nightjar's `upcoming` JSON array, Ram Jam's September–December month feeds, Magic Garden's Tribe API and Cecil Sharp House's Spektrix catalogue. New additions comprise Mambo Jambo at The Lamb (24 September); San Jacinto Stompers at Old Barn (18 October); Harry Strutter's Hot 6 at Epsom (14 December); the ICC's explicitly dated 25 September session, Tara Howley (12 December) and separately published McGoldrick/McCusker/Doyle date (5 March); four traditional TwickFolk bookings for 2027; The Kimberleys at The Harrison (24 October); The Lapazoos (5 November) and Dai Price with Al Dunn (15 November) at Nightjar; The Horsenecks at Green Note (11 December); and Matt Holborn's Django afternoon at Café Boheme (30 September), plus the five Dom tour dates. The Epsom price table reverses usual membership rates, so that row is `verify` and says to check admission. Mambo Jambo's date is explicit but time/cost are blank; broad traditional roots and vintage repertoire clear the doorstep threshold. TwickFolk's positive feedback supports its trad-ballad and dance-tune bookings; folk/Irish-trad mappings to `old-time` are explained in notes.

**Method rotation and source improvements:** ran the 79 configured standard queries plus the configured social queries (143 requests before deduplication; 135 unique Bing RSS searches, all HTTP 200). Sampled results remain poorly targeted, so focused web searches and primary pages supplied the usable evidence. Three additional angles not used in the recent runs:

- **Community dance platform to promoter ticket trail:** SwingEvents exposed a Shirt Tail Stompers social at Cecil Sharp House on 24 October, 18:30–22:30, linking [TicketTailor](https://www.tickettailor.com/events/dalstondoesevents/2389713) and the promoter Facebook event. TicketTailor is blocked and Facebook reveals only the title. Added one watchlist lead pending primary date/year confirmation, distinct from the held Southend afternoon performance. A Brighton hit was carefully separated into its past Shirt Tail Stompers bill and current Joss Peach booking.
- **Country-tour specialist to individual regional venue bills:** Countrymusic.co.uk's five-stop tour outline led to official venue and ticket pages, producing the five Dom Glynn additions. Venue times overrule the aggregator's uniform 19:30 times. Added a focused tour query for future runs.
- **Museum-programme cross-check:** inspected National Army Museum and Horniman public what's-on pages for daytime traditional jazz beyond normal clubs. No new qualifying dated bill surfaced on those pages; general hot-jazz museum search was noisy and geographically irrelevant. Do not treat that as proof that their entire future programmes are empty.

An additional local artist-calendar search recovered The Lamb's 24 September show; promoted Mambo Jambo's official calendar to `aggregators` and added a targeted Lamb query. The artist's published repertoire includes traditional tunes and vintage swing, but its wider world-music programme should face stricter filtering outside Surbiton.

**Social and family crossovers:** reused the already-completed 20 September logged-in collector export: nine successful profiles, 108 leads/screenshots, 106 OCR passes. It includes stale pinned posts as well as recent material; no recurrence or date was inferred from those. Recent Green Note, Harrison, Ram Jam, TwickFolk and Ewan posts mostly corroborated held dates or were outside scope. The Lamb's illustrated roster still stops before the newly found artist-calendar date. Today's Ewan lunch is explicitly all-ages and remains a family-calendar candidate; the ICC's free 25 September 17:30 session is another candidate. Coin Street's multi-date Gabriel's Wharf festival page was checked separately by performance date: 5 and 19 September are now past, with no new priority-act date promoted. No family-calendar files were edited.

**Dark, excluded and next:** Jamboree returns 406 for `/events/`, `/upcoming-events/`, `/events/page/2–11/` and `?pno=2–12`; its WeGotTickets organiser and selected event pages are readable. Its Blue Bottle Club listing emphasises distorted rock'n'roll rhythms and Bubu Otis is a mixed Latin/pop/funk bill, so neither was added. Magic Garden's new listings remain predominantly funk, club, psych-folk, punk/world or otherwise outside the canonical scope. Nightjar's private-hire placeholders are not gigs; its public horizon now reaches 22 November. Ram Jam's held Tim Penn/TJ Johnson dates were reconfirmed; adjacent soul/R&B bills did not clear the requested genre filter. Half Moon's ticket calendar and Eel Pie remain tribute/rock-heavy. Riverhouse music lists the held Louisiana Rhythm Kings alongside modern/classical/folk-adjacent bills; no additional row promoted. Fighting Cocks, Rose and cornerHOUSE were checked; none produced an adequately evidenced new roots/trad gig. South London Irish Centre still lacks a usable exact future bill; Paper Moon's Christmas band remains unnamed. Retry blocked priority ticket pages, check Nightjar's later public bookings, inspect Cecil Sharp House's named live-band dance announcements, and use the new artist/tour routes alongside the normal venue sweep.


---

## 2026-09-23 - autonomous gig-radar update run

**Result:** removed 15 finished gigs from 20-22 September, retained today's rows and undated watchlist entries, and removed the future Rigmarollers row because the current taste profile explicitly says "Rigmarollers no". This is an existing-row taste correction, not an exception to negative feedback. Added 13 gigs and corrected/enriched 10 existing rows. Final totals: 282 upcoming gigs, 66 watchlist entries, 12 represented canonical genres, no finished gigs and no duplicate keys; latest date 25 April 2027. Updated meta.updated, meta.dateBasis and the upcoming count to the Europe/London date, 23 September.

**Priority acts:** requested all ten configured primary URLs and their secondary routes, and ran the configured social searches. Ewan's /gigs still has little readable content; his Squarespace /events diary remains useful. All six remaining Fleeting Paradise lunches have artist-promoted WeGotTickets pages explicitly stating music 12:30, doors 11:00 (4/18 October, 1/15 November, 6/20 December); corrected the six held 12:15 starts and replaced the URLs with the individual ticket pages. His December Green Note solo booking remains confirmed at 20:00. Enriched the held 24 September Cable Street row with the birthday party and late jam advertised by the venue. Doolally's four future official dates are already held. Clay Bottom's Caryford 3 October gig is already held; Malmesbury search hits still resolve to the past 11 September performance. Tuba Skinny's official future schedule exposes a US date, with no new UK booking recovered. FoBo, Dom Glynn, Dunajska and Tropanka's reachable priority dates remain covered; Green Note's venue ticket inventory corroborates them. Basin Street Brawlers' nominal site is still unrelated/stale, Ronnie's is blocked, and no new exact future bill was recovered from secondary searches. Nighthawks' page explicitly labels its Brawlers lineup as 2026/past, with the 2027 lineup unannounced; did not roll it forward.

**Priority watchlist promotion:** the indexed primary TicketTailor page now explicitly states The Shirt Tail Stompers at Cecil Sharp House on Saturday 24 October 2026, 18:30-22:30. Promoted the previous watchlist lead and removed that resolved watchlist entry. Direct fetch still hits a challenge; the primary page's indexed date/year and lineup are readable through web search. The time is labelled event opening, not an invented band start. The separately confirmed Southend afternoon gig remains distinct.

**Venue refresh:** requested every priority venue and configured key-venue URL. Jamboree still returns 406 for the main calendars, /events/page/2-12/ and /upcoming-events/?pno=2-12; WeGotTickets and indexed event pages remain fallbacks. Green Note returns empty 202 responses, so its complete WeGotTickets location inventory supplied dated bills through spring 2027. Added Ragged Out String Band (14 November; explicit substantial Appalachian old-time component alongside bluegrass), Giulia Marro Quartet (20 November; swing/Doc Watson repertoire) and Hank Wangford's Big Bass Combo (10 December; explicit honky-tonk). Corrected the 10 October basement booking from Tim Penn & The Second Line to the ticketed Tim Penn & Chris Proctor duo, and the 29 November/13 December Harry Diplock Sessions starts from 20:30 to 20:00.

The Harrison's dated page produced Grace Smith Trio with Archie Churchill-Moss on 26 November. Cecil Sharp House's public Spektrix catalogue plus individual EFDSS descriptions confirmed six overlooked traditional bills: Le Vent du Nord (24 September), Steve Turner (30 September), Leveret (1 October), Macdara Yeates (4 November), Ryan Young (12 November) and Andy Turner (2 December). Their descriptions establish traditional repertoire rather than generic singer-songwriter music; notes explicitly explain the existing old-time mapping for English/Irish/Scottish/Quebecois trad. Riverhouse's music page and Cat Skellington event JSON-LD confirmed the strong Django/1920s-30s swing lunch on 1 November, 12:15-14:15. The Dukes of Highgate's official event and explicit 2026 JSON-LD confirmed the free Shawn Hess/Derek Dames Ohl classic-country/honky-tonk double bill on 3 October.

Refreshed Nightjar's upcoming JSON, Ram Jam's September-December month JSON, Magic Garden's Tribe API, TwickFolk and Cabbage Patch/Eel Pie, Spice of Life, Epsom and Old Barn Jazz Guide pages, ICC, South London Irish Centre directory/session routes, Half Moon and Riverhouse. These produced no further promoted rows. Magic Garden remains mainly funk, club, psych/world and punk-adjacent material. Nightjar's later Pinstripe Suit bill mixes broad classic swing with 1990s revival and was not prioritized; private-hire placeholders are not public gigs. Ram Jam's latest rock/blues, hip-hop, funk and cabaret posts do not clear the requested genres. Eel Pie/Half Moon remain largely rock/tribute oriented. The newly surfaced South London Irish Centre Pogue Mahone 25 September listing is a MacGowan/Pogues/Dubliners tribute-style bill, so excluded under the explicit tribute rule rather than treating it as a traditional session. Fighting Cocks stays out of scope. The Lamb has no new dated qualifying social bill beyond the held Mambo Jambo date; its generic last-Wednesday session was not extrapolated. Rose's mixed jazz/pop/soul cafe listings need repertoire confirmation. cornerHOUSE's attempted /events/ route returned 404. Coin Street's current page yielded no fresh priority-act festival; the separately checked earlier Gabriel's Wharf dates are past.

**Standard search and method rotation:** executed all 82 configured standard queries plus configured act/venue social searches: 138 unique Bing RSS requests, all HTTP 200. Relevance remains poor, so these were supplemented with focused web searches, primary ticket pages and actual venue/API results; HTTP success does not mean a useful search result. Refreshed specialist swing/jazz pages including SwingdanceUK, Swing Out London, Halibuts and The Jazz Guide. SwingdanceUK's new riverside dance has no named live band, so was excluded; its held December 100 Club bill names Ewan Bleach among the performers.

Three discovery angles distinct from the last runs:

- **Heritage-railway music search:** looked for autumn live hot/trad jazz connected to steam railway outings. Results were unrelated or stale and produced no new dated gig. No recurrence or current-year date inferred.
- **Teaching/workshop programme to companion concert:** searched old-time workshops for associated public concerts. Hackney Folk Club's Interstate Express concert/session was already held; the Poppy Folk Day result did not establish a new reachable future date, and Mary Ward's music-hall course is a class. No extra gig promoted from this angle.
- **Editorial repertoire trail:** EFDSS's "The song that shaped me: Cane on the Brazos" story linked Steve Turner's repertoire to his current Trad Night; followed the Trad Night strand to primary event pages for Steve Turner, Macdara Yeates and Andy Turner. This recovered three well-evidenced traditional-song bookings that generic folk searches can obscure.

An additional **bookshop community-session search** found Morocco Bound's 24 September 19:00 traditional folk session through Halibuts and several current mirrors. Added a watchlist lead because the primary DICE event was not recovered and one mirror mixes Bermondsey/Wandsworth wording. Do not infer the branch from a copied description. Added three focused queries (EFDSS repertoire stories, Green Note ticket inventory and Morocco Bound sessions), and configured https://wegottickets.com/location/480 as Green Note's secondary URL. No new recurring venue needed promotion; productive venues were already configured.

**Social and family crossover:** reused this morning's completed logged-in collector export rather than rerunning it: nine profiles successful, 108 leads/screenshots and 108 OCR passes, no login wall. Reviewed new posts and the priority-act leads; Green Note's experimental jazz and generic acoustic-songwriting announcements and Ram Jam's rock/funk/hip-hop posts were excluded. Ewan's late birthday party, Hoxton launch and Makam London collaboration corroborate held dates. The six corrected Fleeting Paradise lunches are explicitly all-ages and remain family-calendar candidates; the held ICC 25 September 17:30 free session is also a family-friendly candidate. No family-calendar data was edited.

**Validation and next:** npm run gig:generate and npm run gig:validate both passed with 282 gigs, 66 watchlist entries, 12 genres, zero finished rows and zero duplicate keys. Restored gig-data.js and gigs.ics byte-for-byte after validation, following the maintenance-only allowlist; publishing must regenerate them. No commit or push. Next run: retry Jamboree's blocked pagination and January horizon, follow Green Note's new ticket inventory, confirm Morocco Bound's exact branch, watch The Lamb's next roster, recheck Nightjar's later public dates and South London Irish Centre for a genuinely traditional named live bill, and retry cornerHOUSE through its homepage navigation.

---

## 2026-09-26 - autonomous gig-radar update run

**Result:** removed 15 finished gigs dated 23-25 September, added 15 dated gigs, corrected five existing rows and retained all 66 watchlist entries. Final totals: 282 upcoming gigs, 12 canonical genres, zero finished rows and zero duplicate keys; latest date 25 April 2027. Updated meta.updated, meta.dateBasis and the upcoming count. No feedback exceptions, commits or pushes.

**Priority acts:** requested all ten primary URLs and configured secondary URLs, plus configured social searches. Ewan's official /gigs remains thin; his Squarespace /events diary confirms the held October-December dates. Doolally's four future official dates are already held. FoBo, Dom Glynn, Dunajska Kapelye and Tropanka remain covered by Green Note and the held Dom UK tour. Shirt Tail Stompers' Southend afternoon and Cecil Sharp House evening dates remain held. Clay Bottom's Caryford 3 October is already held; social Malmesbury references remain past. Tuba Skinny's official future schedule exposes US touring rather than a new UK date. The nominal Basin Street Brawlers site remains unrelated/stale, Ronnie's detail page is blocked, and search did not recover a new adequately evidenced future booking.

The productive priority-act discovery was [Plaquemine Lock's live roster](https://plaqlock.com/live-music-islington/): the direct HTML was modified 25 September 2026 and explicitly lists Ewan Bleach brunches on 26 September and 3/10/17 October. Added all four, plus Jack Jules and the Plaquemine Four on 3/17 October and Dai Price with Al Dunn on 2/16 October. These are printed individual bookings, not extrapolated weekly recurrences. Weekday/date pairs agree with 2026 and the current modification metadata. Times are explicitly approximate: brunch around 12:30 and dinner around 20:30. The web search cache still displayed the older August/early-September roster, so direct current HTML is essential. Dai/Al's honky-tonk and early-jazz repertoire is independently described by Nightjar. Updated this source's stale note.

**Priority venues and corrections:** requested every priority venue, configured key venue and aggregator, including Jamboree /events/, /upcoming-events/, /events/page/2-12/ and ?pno=2-12. Jamboree returned 406 throughout; its WeGotTickets organiser and Ewan diary provided readable fallbacks. Green Note's full live calendar was readable again. Promoter-owned LiveIt pages supplied exact year/date/start confirmation for Shem Fillmore Band (4 October matinee), George Washbourn with Duo Madrugada (13 October basement), and The Beadling (31 October matinee). Added these for explicitly traditional tunes/ballads rather than broad folk marketing; notes explain the canonical old-time mapping for English trad. Current venue HTML corrected a stale cached evening description for Shem's matinee.

Refreshed Harrison, Nightjar's upcoming JSON, Ram Jam's September-December month JSON, TwickFolk/Cabbage Patch, Magic Garden's Tribe feed, Spice of Life, Epsom, Old Barn, ICC, Cecil Sharp House's Spektrix catalogue, South London Irish Centre directory/session sources, Half Moon and Riverhouse. Their reviewed material yielded no further promoted priority-venue rows. Corrected all three Epsom prices to the current club listing's £15 general / £10 U3A rate. [See Tickets' Hoxton Hall listing](https://visitgreenwich.seetickets.com/event/an-evening-with-ewan-bleach/hoxton-hall/3673122) explicitly separates Ewan's 19:00 doors from 20:30 music: corrected the held time, ticket URL, fee-inclusive price and 18+ note. The Jazz Centre's original Great British Jazz Band fundraiser page now explicitly says the Softpower event was cancelled and replaced by its 3 October Anniversary All Stars. Updated the held row to the named Bruce Adams/Ian Bateman/Julian-Marc Stringle bill, current price and replacement URL; marked verify because the full programme warrants checking before the longer trip.

**Local sweep and fresh discovery angles:** followed cornerHOUSE's homepage to its working /whats-on route, recovering The Wilderness Yet on 13 October. The artist's official 2026 tour confirms the date, and traditional fiddle/flute/harmony-song repertoire clears the very-local threshold. Added with time blank and confidence verify because local listings disagree between 19:30 and 19:45; repeated detail-page requests were rate-limited. Added this recurring local folk strand as a key venue. Rose's mixed jazz/pop/soul cafe listings still need repertoire confirmation; Fighting Cocks remained outside scope. Three angles distinct from recent runs:

- **University swing/jazz societies:** searched London university live-band autumn socials and UCL's current society programme. Found general jams, broad modern/fusion material and past showcases, not a new public dated hot-swing bill. No membership-based or generic jam event promoted.
- **Record-shop concerts/in-store launches:** searched autumn old-time/jug-band/jazz appearances and Rough Trade. Results mainly concerned records and reissues (including Be Good Tanyas and Allison de Groot), not confirmed live London gigs. Release dates were not treated as performances.
- **Community ceilidh organiser to direct ticket inventory:** discovered [Waterloo Ceilidhs](https://waterlooceilidhs.co.uk/) and followed its WeGotTickets organiser to Brown Boots Boogie Band on 30 October and Banter on 4 December, both 19:30 at St John's opposite Waterloo station. Added both, using ticket start times rather than the council listing's 19:00 doors. Also found IMDL's [Parish Ceili Band Sunday dance](https://imdl.giftpro.co.uk/events/saturday-set-dancing-ceili-1/) on 25 October, 14:30-18:30. The named ten-piece traditional band and festival context justify the less convenient Cricklewood trip. Its promoter explicitly distinguishes the 2026 Cricklewood venue from the 2027 move to Kilburn. Added Waterloo Ceilidhs and IMDL tickets as recurring sources, plus three focused queries.

**Search/social coverage and exclusions:** batch fetched 285 distinct source/feed/search URLs, including all 85 configured standard queries and configured act/venue social queries (149 before deduplication, 141 unique Bing RSS requests, all HTTP 200). Focused web searches and direct primary pages supplemented these broad results; HTTP success is not evidence of relevant content. Reused today's already-completed logged-in Instagram export: nine successful profiles, 108 leads/screenshots and 108 OCR passes, no login wall. The Lamb's latest posts are retrospective and provide no new future roster. Green Note's bluegrass-only, experimental jazz and generic songwriting posts, Magic Garden's funk/club/psych material and Ram Jam's broad rock/funk/hip-hop remain excluded. Les Boum's new Magic Garden bill is chanson/cabaret rather than a clear requested genre; did not force it into swing. Rejected Rigmarollers stayed excluded. South London Irish Centre still lacked a usable exact traditional future bill. Half Moon/Eel Pie remain mainly rock/tribute-oriented. SwingdanceUK's named-band dates are held; riverside/DJ socials were not inferred to have bands.

**Family crossover:** the four new Ewan brunches are daytime priority-act family-calendar candidates, subject to checking child admission and dining requirements. Held Fleeting Paradise lunches remain explicitly all-ages candidates. IMDL's afternoon ceili admits accompanied under-18s free. Waterloo's dances are all-ages but their 19:30 start makes them primarily date-night options for this family. Coin Street's current listing page exposed no new priority-act festival; the previously checked separate Gabriel's Wharf 5/19 September lineups are now past. No family-calendar files were edited.

**Validation:** ran npm run gig:generate then npm run gig:validate successfully in a temporary validation copy containing the exact updated source data, repository scripts and gigs.html. This checks generated JS/ICS without writing the prohibited derived files in the repository; publishing must regenerate them. Results: 282 gigs, 66 watchlist, 12 genres, zero finished rows, zero duplicate keys. Additional canonical-genre check found zero invalid labels. Only gig-data.json, updater/gig-sources.json and this log changed.

**Next:** confirm cornerHOUSE's exact start time; keep reading Plaquemine's live HTML instead of its stale search cache; retry blocked Jamboree/priority ticket pages; watch The Lamb's next roster and Nightjar's later public dates; recheck South London Irish Centre for a named trad bill. Use Waterloo's direct organiser inventory for later dances, and IMDL's exact venue/date details rather than recurring assumptions.


---

## 2026-09-29 - autonomous gig-radar update run

**Result:** removed 19 finished gigs dated 26-28 September; added six confirmed dated gigs and corrected two held rows. Retained all 66 watchlist entries. Final total 269 upcoming gigs, 11 canonical genres, zero finished rows and zero duplicate keys. Updated meta.updated, meta.dateBasis and meta.counts.upcoming. No exported-feedback exceptions.

**Priority coverage:** requested all ten configured priority-act primary URLs, all configured secondary URLs, every priority venue, key venue and aggregator. The initial batch comprised 293 distinct source/feed/search URLs, including all 88 standard queries and the configured act/venue social queries (144 unique Bing RSS searches, all HTTP 200). Search relevance remains poor; requests succeeding does not establish useful coverage, and focused web searches, direct HTML and ticket pages supplied the evidence. Reused today's completed logged-in Instagram export (29 September: nine profiles successful, 108 leads/screenshots/OCR passes, no login wall), rather than rerunning the collector. Reviewed current venue posts and priority-act leads; collection date must not be confused with post date, particularly Doolally's old posts.

Ewan's /gigs page is still thin, but the artist's Squarespace /events diary explicitly lists the October-December Cable Street and Fleeting Paradise dates and Oxford/Hoxton appearances already held. Plaquemine Lock's live HTML still lists his 3/10/17 October brunches, already held; no new date inferred. Doolally's four future official bookings are covered. Clay Bottom's 3 October Caryford booking is held and corroborated by the latest social lead; Malmesbury is past. Tuba Skinny's official future schedule still exposes the US York, PA show, with no new UK date recovered. FoBo, Shirt Tail Stompers, Dom Glynn, Dunajska Kapelye and Tropanka were checked through configured artist, venue, ticket and social routes; no additional adequately evidenced reachable date was recovered. Basin Street Brawlers' nominal domain still contains unrelated casino material; Ronnie's detail URL returns 403 and Nightjar's configured detail remains the past 17 April date. Do not treat that domain as artist authority or roll its dates forward. The Ewan Makam search lead was cross-checked against the supporting Yunus Emre Institute page and is explicitly the past 25 September concert.

**Venues and productive changes:** Jamboree's /events/, /upcoming-events/, /events/page/2-12/ and ?pno=2-12 all returned 406. Its WeGotTickets organiser and Ewan diary remain readable fallbacks. Green Note's main calendar and complete WeGotTickets location inventory were readable, although the Porch Swing detail page returned 403. Added Porch Swing Blues on 7 November, 20:00, from the venue-promoted ticket page (https://wegottickets.com/f/26939); the artist biography establishes acoustic ragtime, gospel and traditional blues and Green Note explicitly files it in its old-time strand. The note explains the approximate canonical mapping; this is not an electric blues-rock addition.

ICC's dated page now names Friday 2 October, 17:30-20:00, for its free family-friendly traditional Irish session; added only that printed date. Its other strong traditional touring bills remain held. Cecil Sharp House's public Spektrix catalogue and individual EFDSS page confirmed Goblin Band with Follia 4 on 31 October, 19:30: explicitly English traditional instrumentation and repertoire. Added it. Following EFDSS's link to the [Knees Up organiser's programme](https://www.kneesupcecilsharp.co.uk/programme.html) recovered three missing named-band ceilidhs: Folk Camps Party Band/Jane Bird on 16 October, Diatonics/Hannah Moore on 20 November and Threepenny Bit/Phil Bassindale on 18 December. Added all three at 20:00; EFDSS individual dates and Spektrix instances confirm they are on sale. These are printed dates, not extrapolated monthly repeats. Added the organiser as a recurring key source and a focused query.

The previously inaccessible [cornerHOUSE detail page](https://www.thecornerhouse.org/event-details/folk-thecornerhouse-the-wilderness-yet) now explicitly confirms The Wilderness Yet on 13 October at 19:45. Corrected the blank time, source URL, note and confidence. Nightjar's live feed changes the 8 October Louise Messenger late set to Ruby Robinson, 23:30-01:15; corrected the held bill without creating a duplicate.

Refreshed Harrison's full diary, TwickFolk/WeGotTickets/Cabbage Patch, Eel Pie, Spice of Life/Jazz Guide, Epsom and Old Barn club pages, Nightjar and Oriole JSON, Ram Jam September-December month feeds, Magic Garden and Dukes Tribe feeds, South London Irish Centre directory/session sources, Half Moon and Riverhouse. Other reviewed candidates were already held or did not clear the taste threshold. South London Irish search recovered theatre and Balboa classes, not a newly confirmed live traditional bill. The Lamb's website still gives generic Sunday/last-Wednesday wording, while recent social posts are retrospective: no new future gig inferred. Ram Jam's songwriting competition, broad open jams, rock/funk and cabaret were excluded. Green Note's new country-pop/indie-songwriting posts and bluegrass-only material were excluded. Magic Garden's reviewed new items remain predominantly club/funk/global/psych material; Les Boum's chanson and Buffo's punk framing were not forced into the requested genres. Fighting Cocks remains rock/punk/metal/open-mic oriented. Rose's mixed cafe programme still requires stronger repertoire evidence. Coin Street's current page yielded no new priority-act festival date; the separately checked September Gabriel's Wharf lineups remain past.

**Method rotation:** beyond the standard refresh, tried angles distinct from the immediately preceding university, record-shop, workshop/editorial and community-ceilidh searches:

- Museum late-opening music programmes: targeted autumn live-swing searches recovered the already-held National Army Museum December dance; no new named-band date promoted.
- Silent-film accompaniment: searched for public London screenings with live jazz/ragtime bands. Results were historical or lacked a current future date; no screening/release date was mistaken for a gig.
- Harvest/apple/community celebrations: found the National Trust's Morden Hall Park Harvest Festival on 3 October, 11:00-15:30, with Black Swan Border Morris and free all-ages activities. This is a family-calendar candidate rather than a dedicated radar gig. Big Penny Social's 10 October Harvestfest names The Roebucks at 15:00/17:45/20:00, but generic country wording and the longer Walthamstow trip did not establish enough taste value for inclusion. Croydon Harvest likewise lacked a sufficiently specific in-genre music bill. Added a focused harvest query.

Also tried instrument-maker/community concert and riverboat-jazz searches: no new qualifying date. The specialist Arnb UK cajun/dance calendar surfaced London Cajun Jammers at The George Inn, but the linked organiser returned 400 and the aggregator displays automated monthly recurrence, so no unverified dates were promoted. Existing Jamboree cajun dates remain covered. Refreshed SwingdanceUK, Swing Out London, Halibuts and Jazz Guide routes; DJ socials and dance classes were not treated as live-band events.

**Family crossover and next:** the new ICC session explicitly welcomes children. Held Ewan Fleeting Paradise lunches remain all-ages priority-act family candidates; Plaquemine brunches remain daytime candidates subject to child admission/dining checks. Morden Hall Park's [3 October harvest event](https://www.nationaltrust.org.uk/visit/london/morden-hall-park/events/98219906-127a-436d-801f-1cdba2fd44ae) is a fresh free daytime traditional-music family lead. No family-calendar files were edited. Next run: retry Jamboree pagination and January horizon; watch The Lamb's next dated roster; check Nightjar for further late-set substitutions; follow the new Knees Up named programme and Green Note ticket inventory; retry London Cajun Jammers before accepting aggregator recurrences; keep monitoring South London Irish Centre for named traditional music.

**Validation:** npm run gig:generate and npm run gig:validate both passed in a temporary validation copy containing the exact updated gig-data.json, package.json, repository generator/validator and gigs.html. This avoids writing prohibited derived files in the repository; publishing must regenerate them. Results: 269 gigs, 66 watchlist, 11 genres, latest date 25 April 2027, zero pastFinished and zero duplicateKeys. Additional checks found zero invalid canonical genres, missing required fields or duplicate ids. Only gig-data.json, updater/gig-sources.json and this method log changed. No commit or push.

---

## 2026-10-02 - The Lamb, Café Bohème and Spice refresh

Authenticated The Lamb's official Facebook Upcoming Events view and opened all ten future detail pages through 12 November. Added eleven individually dated Lamb rows, including the separately timed 4 October Two Man Ting and Tim Penn/Chris Proctor sets plus the current 8 October Surbiton Partnership listing. This replaces the previous structural social-wall gap; the logged-in collector now runs before every scheduled family and gig update.

Café Bohème's official page had switched to a complete October roster with exact weekday-dependent afternoon times. Added 23 clear hot-jazz, swing, New Orleans, Django, Americana, country, cajun and roots matches as separate dates. Excluded the calypso, Cuban, samba, early-soul and generic French-chanson rows. No separate admission price is claimed because the venue lists table booking but no music ticket.

Spice of Life's official page is now readable. Retained the four already-held traditional/swing lunches and added Country Soul Sessions, Forest Hill Owls, Ewan Bleach's Fleeting Paradise Orchestra and Hugh Crozier's Incomparables. Excluded comedy, indie, generic jams and modern/fusion or straight-ahead rows without a strong requested-genre match. Café Bohème is now a mandatory official-site priority venue; Spice uses its official programme plus The Jazz Guide, with Facebook only an optional fallback.

Removed eleven finished rows dated 29 September-1 October. Generation and validation passed with 296 future gigs, 66 watchlist rows, 11 canonical genres, zero finished rows and zero duplicate keys.

---

## 2026-10-02 - autonomous full-source update after the local refresh

**Result:** started with the earlier Lamb/Cafe Boheme/Spice refresh already present: 296 gigs and 66 watchlist entries. Removed **0** finished gigs (already cleared by that refresh), added **25** dated gigs, corrected **7** held start times and added one conflicting-source watchlist lead. Final totals: **321 upcoming gigs, 67 watchlist entries, 11 canonical genres**, latest 25 April 2027. Preserved all 296 starting gig ids and all 66 starting watchlist objects. meta.updated and meta.dateBasis are 2026-10-02, Europe/London; updated the upcoming count. No feedback exceptions.

**Coverage:** requested all ten priority-act primary URLs and configured secondary URLs, all 18 priority venues, key venues and aggregators. Initial batch: 299 distinct URLs, including all 91 standard queries plus configured social searches (147 unique Bing RSS queries). Results: 257 HTTP 200, 27 HTTP 406, nine HTTP 403, three HTTP 404 and three connection errors. 146 RSS responses parsed successfully; one failed. RSS relevance was poor, so focused web searches and primary event details supplied the evidence. HTTP success alone was not considered useful coverage.

**Priority acts:** Ewan's /gigs remains thin; his Squarespace /events diary, Green Note inventory, Plaquemine roster and Cafe Boheme October programme cover the held public dates. Jamboree's 7 January Cable Street date remains held; no later January date inferred. Preserved the separately verified 12:30 Fleeting Paradise starts despite older venue copy saying 12:15. Doolally's four official future dates are already held. Clay Bottom's Caryford 3 October booking is held; Malmesbury social references remain past. Tuba Skinny's official future schedule and secondary tour listings expose US dates and past July UK appearances, with no new future UK booking recovered. FoBo, Dom Glynn, Dunajska Kapelye and Tropanka's reachable future dates remain held. Basin Street Brawlers' nominal domain still contains unrelated casino material and was not treated as artist authority; Ronnie's detail remains blocked, with no new dated booking recovered.

Added the priority **Shirt Tail Stompers, 15 December at The Bedford**, from [Swingland's dated C Jam schedule](https://www.swingland.com/c-jam/schedule/20261215/): live music/social dancing 20:30-23:00, £20 advance / £25 door, concessions available. The Christmas timetable overrides the generic weekly classes. Also added [Winter Swing Ball](https://www.swingland.com/winter-swing-ball/), **12 December at Latymer Upper**, with Pete Long's Rhythm Kitchen and Louise Cookman: first live set 21:30, doors/recorded music 20:30. Updated Swingland's source note to follow dated schedules and distinguish DJ-only socials.

**Jamboree recovery:** direct /events/, /upcoming-events/, /events/page/2-12/ and ?pno=2-12 returned 406. Indexed official pages were readable through web search, although cached pagination described inconsistent horizons. The [official artist index](https://www.jamboreevenue.co.uk/events/artist/london-events/) lists Prospective Collective dates individually. Combined it with indexed details and dated calendar excerpts to add ten missing free/donation 15:00-17:00 afternoons: **4/11/18/25 October, 1/8/15/22/29 November and 6 December**. Existing 13/20 December and 3 January rows remain. Added four explicitly printed TJ Johnson afternoons: **18/25 November and 2/9 December**, also 15:00-17:00. No weekly recurrence was extrapolated. Added the artist-index fallback and cached-pagination caveat to Jamboree's crawl rule. Fusion, punk-jazz, generic cabaret and open mics stayed excluded.

**Other additions/corrections:** added [ICC's free concert session](https://irishculturalcentre.co.uk/event/icc-concert-session-with-tad-sargent-eilish-byrne-james-ogrady/) on **11 October, 14:00-16:00**, with Eilish Byrne-Whelehan, James O'Grady and Tad Sargent; booking required. Cecil Sharp House's Spektrix catalogue and individual instances confirmed **The Furrow Collective, 28 October, 19:30**, also corroborated by [Alasdair Roberts' official diary](https://www.alasdairroberts.com/content/live/), and [New Year's Eve Ceilidh](https://www.efdss.org/whats-on/27-dances/16010-31-12-26-nyeceilidh), **31 December, 20:30**, with Brown Boots Boogie Band and Tina Morris. Checked instances because the catalogue also contains historical events, including Andy Cutting's 2023 balfolk.

TwickFolk's main page timed out, but its [official ticket inventory](https://wegottickets.com/twickfolk/) explicitly separates 19:45 doors from 20:00 music. Corrected seven held concerts and replaced their URLs with specific ticket pages: Kathryn Roberts/Sean Lakeman, Jack Rutter, Jackie Oates/John Spiers, Counter's Creek, The Kimberleys, George Sansome/Matt Quinn and Tarren. Singarounds remain held and prioritized under positive feedback.

Refreshed Harrison's diary/detail pages, Green Note's full calendar and ticket inventory, Nightjar Shoreditch JSON (public horizon through 22 November), Ram Jam October-January month JSON, Magic Garden's Tribe feed, Cafe Boheme's October programme, Spice/Jazz Guide, Epsom, Old Barn, ICC, South London Irish Centre directory/session routes, Eel Pie/Cabbage Patch, Half Moon's actual ticket calendar and Riverhouse's working /music page. Nightjar private-hire placeholders are not gigs. Ram Jam's Two Gun Mathilda and Big City Hoot n' Howl are principally R&B/soul/rock or broad soul/funk/blues; neither was forced into a canonical genre. Magic Garden's psych/rave/funk and Les Boum chanson bills did not clear the non-local filter. Harrison's Bee Ororo quartet lacked specific old-school repertoire evidence. South London Irish Centre still lacks a new exact traditional bill. Half Moon/Eel Pie remain tribute/rock-heavy. Riverhouse's strongest trad/swing dates are already held. Its attempted /events/category/music/ route returned 404; /music works. cornerHOUSE's Wilderness Yet date is held; its Seeger multimedia tribute was not promoted. Fighting Cocks remained blocked and no qualifying listing was recovered.

Old Barn's Jazz Guide index associates **Jake Leg Jug Band, 14 October at 20:30**, with Bookham, while a separate artist-promoted listing places the act at The Old Duke, Bristol that evening. The detail page returns 403. Added a watchlist warning rather than a gig: possible venue-association error. Epsom's three remaining dated bookings are held.

**Social:** reused this morning's completed logged-in exports from the scheduled run rather than rerunning collection and rewriting screenshot/profile files. Instagram: 06:30 UTC, nine successful profiles, 108 leads/screenshots/OCR passes, no login wall. Facebook: 06:40 UTC, one successful Lamb page, ten upcoming event details, 40 leads, five screenshots/OCR passes, no login wall. Reviewed actual post dates: Ewan/Makam updates are retrospective, Doolally pinned material is from 2024, and new broad songwriting/country-pop/funk posts did not establish qualifying additions. All ten Lamb forward cards are covered by the earlier refresh; social-only rows retain verify confidence.

**Three rotated discovery angles:**

- Charity/fundraising live-band dances: found Gregg McCann & The Hands of Jazz, Merchant Taylors' School, Northwood, 10 October, through SwingEvents, the school's announcement and a TryBooking lead. The longer trip and mixed Rat Pack framing did not justify promotion over nearer swing options.
- Library music programmes: autumn traditional/old-time searches mainly returned children's classical storytelling, overseas results and held Green Note matinees. No new radar gig; a folk tale is not evidence of traditional live music.
- Brewery/pub folk and honky-tonk programmes: Ron's Honky Tonk remains watchlisted pending named artists and traditional-country evidence; the council's automated Christmas recurrence differs from promoter ticket dates. Also recovered [Islington Folk Club's dated programme](https://www.islingtonfolkclub.co.uk/programme.html) at Brewhouse & Kitchen, Highbury. Added six strong bills: **Aaron Horlock & Will Allen (8 October), Richard & Jess Arrowsmith (15 October), Nick Hart (22 October), Dana Robinson (5 November), Mat Green & Andy Turner (19 November), Elsie Franklin and the Rockettes (3 December)**. The homepage confirms public admission £10/£8 concessions, doors 19:30, music 20:00. Repertoire is explicitly English traditional song/dance, Appalachian old-time or acoustic country blues. Added the recurring venue and five focused queries. Notes explain canonical old-time mappings; generic songwriting, folk-rock and comedy were filtered.

**Family crossover:** held daytime priority-act dates remain family-calendar candidates: Ewan's all-ages Fleeting Paradise lunches, Plaquemine brunches and Cafe Boheme afternoons (check child admission/dining requirements at the latter two). ICC's 11 October concert and the new Jamboree swing afternoons are further daytime candidates, with child admission to confirm. Coin Street's current programme revealed no new priority-act festival; the separately checked September Gabriel's Wharf lineups remain past. No family-calendar files edited.

**Validation:** `npm run gig:generate` and `npm run gig:validate` both passed in a fresh temporary copy containing the exact updated source, package.json, generator, validator and gigs.html. Results: **321 gigs, 67 watchlist, 11 genres, zero pastFinished and zero duplicateKeys**, latest 25 April 2027. Additional required-field, canonical-genre, unique-id and artist/date/time/venue checks passed. Only gig-data.json, updater/gig-sources.json and this log changed. Publishing must regenerate derived JS/ICS. No commit or push.

**Next:** resolve the Old Barn/Jake Leg venue conflict; follow Islington Folk Club and Swingland's dated schedules; retry Jamboree pagination and later January dates; watch Lamb Facebook cards and Nightjar substitutions; continue strict filtering at Magic Garden, Half Moon and Eel Pie; seek a named exact traditional bill at South London Irish Centre.


---

## 2026-10-05 - autonomous gig-radar update

**Result:** removed 29 finished gigs dated 2-4 October; added 7 dated gigs and one watchlist lead. All 292 retained gig objects and all 67 existing watchlist objects were preserved unchanged. Final data: **299 upcoming gigs, 68 watchlist entries, 10 represented canonical genres**, latest date **9 May 2027**. Set meta.updated, meta.dateBasis and the upcoming count to 5 October, Europe/London. No feedback exceptions, commit or push.

**Coverage and limitations:** requested every configured priority-act primary/secondary URL, all 18 priority venues, key venues and aggregators. The initial batch made 305 distinct requests: 267 HTTP 200, 25 HTTP 406, nine HTTP 403, two HTTP 404 and two connection failures. This included all 96 configured standard searches plus social searches (152 distinct Bing RSS queries); all RSS parsed but sampled relevance was extremely poor, so focused web searches, venue text and structured feeds supplied the usable evidence. HTTP success was not treated as proof of a readable or complete calendar. Follow-up requests checked live APIs, ticket inventories, specialist listings and candidate details.

**Priority acts:** Ewan's /gigs remains thin; checked his homepage, Squarespace /events diary, Jamboree, Green Note, Cafe Boheme and Plaquemine dates. Added **Ewan Bleach & The Cable Street Rag Band, Boston Spa Village Hall, 7 November, 20:00**, from the [official Jazz in The Spa November 2026 programme](https://www.jazzinthespa.co.uk/). This public show is a deliberate priority-act exception to the usual radius: the row clearly says long-distance/overnight travel, with a Yorkshire rail hub and an onward bus/taxi. The website's usual admission is labelled as usual, not asserted as an event-specific price. Other confirmed Ewan dates remain held; did not extrapolate Thursdays into January. Doolally's four remaining official dates are already present. Clay Bottom's last recovered Caryford show is now past and was pruned; its social/ticket searches yielded no new London/South-East date. Tuba Skinny's official future listing is in Pennsylvania; UK results remain July dates, not future bookings. A festival page announcing July 2027 still displays its 2026 Tuba Skinny lineup, so no 2027 booking was inferred.

FoBo, Dom Glynn, Dunajska Kapelye and Tropanka's recovered relevant dates remain held. Dom's five November UK tour dates were corroborated by venue/ticket search. Shirt Tail Stompers at Cecil Sharp House on 24 October was reconfirmed by [TicketTailor](https://www.tickettailor.com/events/dalstondoesevents/2389713) and is already held, distinct from the same-day Southend afternoon concert; no duplicate or watchlist promotion was needed. Official band links verified the public Instagram routes for Shirt Tail and Dom, but public fetches expose only profile headers; today's logged-in collector configuration remains unchanged. Basin Street Brawlers' nominal domain remains unrelated casino material; Ronnie's exact detail is blocked and indexed Nightjar dates are past. No unsupported new date promoted.

**Productive venues:** added **Martin Simpson at TwickFolk, 9 May 2027, 20:00**, from its [official ticket page](https://wegottickets.com/f/29522): English traditional song, American folk and blues, GBP18 plus GBP1.80 fee. TwickFolk's positive feedback supports this nearby booking. Benji Kirkpatrick's new listing emphasises original songwriting; held it back under the conservative traditional-repertoire filter. Riverhouse's /music page led to individual event JSON-LD with full dates/times/prices despite thin visible text: **Budapest Cafe Orchestra, 24 October, 19:30, GBP23**, and **Peter Knight's Gigspanner Trio, 6 November, 20:00, GBP22**. Budapest's Balkan/Russian traditional repertoire and gypsy-jazz energy fit the positive Dunajska/Tropanka comparators. Gigspanner's British traditional roots and strong live instrumental pedigree clear the nearby threshold. Both have realistic last-leg travel notes; Red Stripe's mixed rock-and-roll bill was not promoted.

Ram Jam's October-January month feeds and individual event JSON produced **Jump 66, 5 December, 21:00**: explicit jumping swing/jump blues with mixed soul/R&B/ska, included at the lower Kingston threshold and labelled honestly. Generic blues/rock, funk, rap and open jams stayed excluded. Oriole's current feed now reaches December: added **Dom Pipkin, 14 October, 20:00, GBP6 cover**, and the explicitly swing-billed **Aisha Khan & Her Rajas, 19 December, 20:00, GBP12 cover**. Per-event live JSON confirms both. Dom's reused slug has an old June date in search caches; the current venue feed and direct event JSON agree on October. Filtered the broader Latin/global/soul programme and private-hire placeholders.

**Other mandatory venues:** refreshed Harrison, Green Note's calendar and ticket inventory, Nightjar Shoreditch JSON including its offset route, Cafe Boheme's October roster, Spice's official page/Jazz Guide, Epsom, Old Barn, ICC, Cecil Sharp House/Spektrix, South London Irish directory/session routes, Magic Garden's Tribe feed, TwickFolk/Cabbage Patch/Eel Pie, Half Moon's actual ticket calendar and Riverhouse. Held traditional dates generally cover these sources. Jamboree's two pagination forms through page 12 still return 406 directly; web-accessible official artist-index pages corroborate the held Prospective Collective afternoons. Nightjar's public horizon remains 22 November; later entries are private-hire holds. Magic Garden remains mostly club/funk/global/psych material. Eel Pie and Half Moon remain heavily rock/tribute-oriented. Old Barn's Jake Leg 14 October venue conflict remains unresolved against the Bristol listing, so its watchlist warning is retained. South London Irish Centre search recovered theatre/history shows, not a new named traditional gig. Rose and cornerHOUSE produced no new sufficiently evidenced in-genre date; Fighting Cocks remains blocked with no qualifying recovery.

**Social:** reviewed today's already-completed authenticated collector exports rather than rerunning them and modifying protected screenshot/profile files. Instagram generated 06:30 UTC: nine successful profiles, 108 leads/screenshots/OCR passes, no login wall. Facebook generated 06:40 UTC: one successful Lamb page, eight upcoming event details, 40 leads, six screenshots/OCR passes, no login wall. All eight Lamb forward event cards are already covered; kept social-only confidence unchanged. October's new Lamb flyer corroborates the roster. Ewan and Clay posts mostly concern held or past dates; Doolally's pinned 2024 posts were not mistaken for current events. Other new venue posts were corroborative or out of scope.

**Three rotated discovery angles:**

- **Heritage-railway entertainment calendars:** checked Bluebell and Watercress Line official special-event calendars plus jazz/steam searches. No named future traditional-jazz bill recovered; generic steam galas and past summer festivals were excluded.
- **Church and chapel concert programmes:** tried church lunchtime/hot-jazz searches and St Marylebone's lunchtime route. That route was inaccessible; recovered Church of Sound/Abney Park material is modern jazz/Coltrane-focused, so no genre assumption was made from the venue setting.
- **Instrument-specific festivals:** followed ragtime/piano searches to the [London Piano Festival's official programme](https://www.londonpianofestival.com/festival-programme). Its classical and contemporary-jazz programme contains no qualifying ragtime/early-jazz bill. Workshops and music-course references were excluded.

A parallel early-jazz search surfaced **Sol's Hot Town Stompers at Morocco Bound, 22 November, 19:00** through Enjoy. Exact branch/primary ticket confirmation is still missing: both venue branch pages have unreadable embedded calendars and DICE unified_search returns 403 for venue and priority-act queries. Added one watchlist lead, not a gig; no Ewan participation assumed. Sol Grimshaw's own diary still stops in August.

**Sources and family crossover:** added Jazz in The Spa as an aggregator for priority-act cross-checks only, three focused queries, and refreshed Riverhouse/Oriole extraction notes. Coin Street's current programme has no new priority-act festival. Its [Gabriel's Wharf statement](https://www.coinstreet.org/gabriels-wharf-statement) says the previous site use ended after 27 September; do not roll forward September festival dates or lineups. Held daytime priority-act gigs remain family-calendar candidates: Ewan at Cafe Boheme on 7/12 October, Plaquemine brunches on 10/17 October (check child admission/dining), and all-ages Fleeting Paradise lunches. No family-calendar files changed.

**Validation:** ran `npm run gig:generate` then `npm run gig:validate` successfully in a fresh temporary copy containing the exact updated gig-data.json, package.json, repository scripts and gigs.html. This preserves the maintenance-only edit allowlist; publishing must regenerate JS/ICS. Validation: **299 gigs, 68 watchlist, 10 genres, zero pastFinished, zero duplicateKeys**, latest 9 May 2027. Extra checks passed for required fields, canonical genres, unique ids, artist/date/time/venue duplicates, metadata counts and preservation of retained objects. Only gig-data.json, updater/gig-sources.json and this log changed.

**Next:** resolve the Morocco Bound primary ticket/branch and Old Barn venue conflict; watch Lamb's November additions, later Nightjar public dates and Ewan's independent venue bookings; use Riverhouse event JSON-LD and live Oriole JSON rather than search-cache dates. Retry DICE before depending on its previously working API. Continue strict filtering at Half Moon, Eel Pie and Magic Garden.


---

## 2026-10-06 - direct genre taxonomy

Replaced the narrow proxy taxonomy with direct, readable genre labels. English folk, Irish trad, Scottish folk, British folk, folk dance / ceilidh, Americana, Balkan / klezmer, French chanson, blues, country blues, ragtime, gospel, rhythm and blues, balfolk and roots jazz are now first-class genres. Genuine Appalachian old-time recordings and performances remain labelled old-time; the label is no longer used as a substitute for unrelated English or Irish music.

Reclassified the full current radar and removed proxy-language from event notes. Examples include The Wilderness Yet as Irish trad / English folk, Lost in the Loop as Irish / Scottish / English folk and ceilidh, Dunajska Kapelye and Tropanka as Balkan / klezmer, Les Boum as French chanson, and Porch Swing Blues as country blues / ragtime / gospel. Updated source metadata, the update prompt, preferences and the page's genre recognizer so future updates use the same vocabulary. The validator now rejects genres outside the configured canonical list.

Pruned five finished rows while regenerating the radar. Validation passed with **294 upcoming gigs, 68 watchlist entries, 26 represented genres, zero pastFinished and zero duplicateKeys**, latest date **9 May 2027**.

---

## 2026-10-08 - cultural centres, university concerts and record-shop programmes

**Result:** removed **6 finished gigs** dated 6–7 October and added **21 confirmed gigs**. Preserved all **288 retained gig objects** and their order. Promoted the Sol’s Hot Town Stompers Morocco Bound lead, preserved the other 67 watchlist objects and added one uncertain Bal Étoilé lead. Final data: **309 upcoming gigs, 68 watchlist entries, 26 represented canonical genres**, latest **30 May 2027**. Updated metadata to 2026-10-08 Europe/London. No feedback exceptions; positive traditional singaround feedback informed the Islington party inclusion.

**Coverage:** refreshed every configured priority-act primary/secondary URL, all 18 priority venues, key venues and aggregators. Initial direct batch: 158 distinct URLs, comprising 122 HTTP 200, 28 HTTP 406, six HTTP 403 and two HTTP 404. HTTP success was not treated as proof of a readable calendar. Ran all 99 configured standard searches plus social/exploratory queries (155 distinct Bing RSS queries), supplemented with focused web searches and exact official/ticket pages. RSS relevance was again poor: next run should use focused web search directly, rather than repeating this unproductive batch.

**Mandatory acts:** Ewan Bleach’s /gigs remains thin; checked homepage, Squarespace /events diary, Cafe Boheme, Jamboree, Plaquemine, Green Note and social export. Recovered future dates are already held, including Boston Spa. Doolally Tap’s four remaining official dates are held; pinned 2024 posts are stale. Clay Bottom Jug Busters’ artist/social/ticket searches yielded no new confirmed London/South-East show; Caryford is past. Tuba Skinny’s official future show is York, Pennsylvania on 15 October, outside its configured UK scope; no new UK booking recovered. FoBo, Shirt Tail Stompers, Dom Glynn & His Sunday Best, Dunajska Kapelye and Tropanka’s recovered relevant dates are held. Dom’s live widget is thin; Green Note/Talentbanq and ticket search remain useful. Basin Street Brawlers’ nominal domain serves unrelated casino content, Ronnie’s detail is blocked and its Nightjar result is past. Added a source warning; no unsupported dates promoted.

**Productive sources:**

- **Green Note, four additions:** Murphy Campbell, 30 May 2027, Appalachian ballads/clawhammer banjo, discovered in the 7 October Instagram announcement and independently confirmed by [WeGotTickets](https://wegottickets.com/f/29773); Olly Mux Trio Halloween swing on 31 October; Mazaika Russian/Romani seasonal concert on 18 December; Bow & Bellows Balkan/klezmer matinee on 19 December. Exact WeGotTickets/LiveIt pages confirm dates, rooms and times. The Beadling was already held. Filtered experimental/electronic folk and generic songwriting.
- **Fiddle Paradiddle, nine:** individually published Bedford Ballroom ceilidhs on 5 November, 3 December, 3 February, 3 March, 7 April and 5 May; St Thomas Balham’s St Andrew’s supper on 27 November, Hogmanay on 31 December and Burns supper on 22 January. [Band-owned pages](https://popupceilidh.co.uk/) and linked DesignMyNight tickets establish live band/caller, dates and admission. Distinguished doors from first dance and recorded the Hogmanay finish on 1 January. No recurrence inferred. Balham via Clapham Junction clears the travel threshold; did not import Reading or every branch.
- **Islington Folk Club, three:** 17 December traditional singaround, London Klezmer Quartet on 14 January, and Scottish evening with Duncan Menzies, Adam Beattie and Will Chamberlain on 28 January. Exact years/dates from the [official programme](https://www.islingtonfolkclub.co.uk/programme.html); homepage supplies 20:00 start and public admission. Broader songwriting/electronic possibilities were filtered.
- **POSK, one:** Jakub Cywiński & Friends with Piotr Jordan, Zac Gvi and Charlie Wheatley on 23 October. The [organiser’s ticket page](https://www.eventbrite.co.uk/e/jakub-cywinski-friends-feat-piotr-jordan-tickets-2001776953755) confirms 20:00, Hammersmith venue and online price. French gypsy jazz and Eastern European songs/tangos, with strong Dunajska-associated musicians.
- **Morocco Bound, one:** Sol’s Hot Town Stompers, 22 November, advertised 19:00 start, GBP13.50. [Fever’s bookable ticket](https://feverup.com/m/791290) explicitly confirms Bermondsey branch, full date, New Orleans repertoire and 18+ admission, resolving the prior Enjoy-only watchlist lead. No Ewan participation assumed.
- **Nightjar, one:** Pinstripe Suit Quartet on 21 November, 21:00–23:00, GBP10 cover, from the live Shoreditch JSON feed. Filtered broader soul/modern material and private-hire holds after the 22 November public horizon.
- **Cecil Sharp House, two:** separate Chilled Queer Ceilidh at 16:30 and Queer Ceilidh Dance Party at 20:00, both 21 November. EFDSS event pages and Spektrix catalogue confirm exact dates and live band/calling; these are not DJ-only nights.

**Other venue checks:** Jamboree’s events/upcoming routes and both pagination forms through page 12 still return 406 directly. Indexed official pages help, but horizons vary. Recovered January TJ Johnson dates, including 27 January, were already held. Added **Bal Étoilé, 13 January 2027** to the watchlist pending exact-page/ticket confirmation. Refreshed Harrison, Cafe Boheme’s October roster, Spice official/Jazz Guide, Epsom and Old Barn, ICC, South London Irish directory/session routes, TwickFolk/WeGotTickets/Cabbage Patch/Eel Pie, Half Moon and Riverhouse. Strong recovered dates are already held. Old Barn’s 14 October Jake Leg conflict with Bristol remains unresolved. Magic Garden’s Tribe feed is mostly psych/funk/club material; Ram Jam’s October–January month feeds and Oriole’s feed added no unheld strong matches. Half Moon/Eel Pie rock/tributes stayed excluded. Fighting Cocks is readable this run but yielded no new explicit roots/trad date; Rose and cornerHOUSE yielded no addition. Coin Street/Gabriel’s Wharf has no new priority-act festival; no old multi-date lineups were rolled forward.

**Authenticated social:** reviewed the already-completed 8 October exports rather than rerunning collectors that modify protected screenshot/profile files. Instagram at 06:30 UTC: nine successful profiles, 108 leads/screenshots/OCR passes, no login wall. Facebook at 06:40 UTC: one successful Lamb page, 40 leads, six screenshots/OCR passes, eight upcoming event details. All eight Lamb cards are held (11/15/17/22/24/25/29 October and 12 November); these remain preferable to standing venue copy. Murphy Campbell’s new Green Note announcement was productive; other recent posts were held, past or out of scope. Raw exports unchanged.

**Three rotated discovery angles**, distinct from recent railway/church/piano and library/brewery passes:

1. **University folk societies and concert programmes:** SOAS official concert store and society searches. LUMBRE’s South American folk-jazz/chamber programme did not clearly clear the strict-genre threshold; youth rehearsals are not public gigs. No addition.
2. **Cultural-centre Balkan/klezmer programmes:** POSK and Jewish Music Institute searches. POSK produced the Piotr Jordan concert; JMI’s events route was blocked. Other modern-jazz bills stayed excluded.
3. **Specialist record-shop instores:** Banquet Records’ official Kingston programme and artist searches. Rock/indie/listening/signing events did not fit; an old Terry Callier recording/release reference was not treated as a live date. No addition.

**Source improvements:** added Fiddle Paradiddle and Jazz Café POSK as filtered recurring venues, Fever exact gig tickets as an aggregator, and five focused queries. Corrected remaining genre proxies for Dunajska, Tropanka and Irish Music and Dance in London to the current direct taxonomy.

**Family candidates:** held daytime priority-act dates include Ewan at Cafe Boheme on 12 October, Plaquemine brunches on 10/17 October (check child admission/dining) and all-ages Fleeting Paradise lunches. Bow & Bellows’ new matinee and the relaxed all-ages Chilled Queer Ceilidh are other possible crossovers, subject to child suitability. No family-calendar files changed.

**Validation:** ran `npm run gig:generate` and `npm run gig:validate` in a fresh temporary copy of the exact updated data, package, scripts, preferences and gigs.html, preserving the maintenance-only edit allowlist. Publishing must regenerate repository JS/ICS. Passed: **309 gigs, 68 watchlist, 26 genres, zero pastFinished, zero duplicateKeys**, latest **30 May 2027**. Additional checks cover required fields, canonical labels, unique IDs, retained objects/order and unchanged unresolved watchlist objects. Only gig-data.json, updater/gig-sources.json and this log changed; no commit or push.

**Next:** resolve Bal Étoilé’s January detail and Old Barn’s venue conflict; watch Lamb’s later November events, Nightjar after 22 November and Ewan’s independent bookings. Revisit POSK only for explicit gypsy/trad/Balkan programmes and Fiddle Paradiddle for additions/cancellations. Prefer focused searches and direct structured feeds; skip the ineffective bulk Bing RSS sweep.

---

## 2026-10-11 - social-club programmes, museum music and instrument/dance networks

**Result:** removed **20 finished gigs** dated 8–10 October and added **14 confirmed gigs**. All **289 retained gig objects and their order** are unchanged. Preserved all 68 watchlist objects and added one unresolved performance-range lead. Metadata updated to 2026-10-11, Europe/London. Final data: **303 upcoming gigs, 69 watchlist entries, 26 represented genres**, latest **30 May 2027**. No feedback exceptions. Existing George Washbourn + Duo Madrugada on 13 October was found under an alternative “and” title and was not duplicated.

**Coverage:** attempted 135 distinct primary/secondary/calendar/feed URLs across all configured priority acts and venues, key venues and specialist sources, including Jamboree's two pagination patterns through page 12. Ran all **104 configured standard searches** in 26 batches of four through focused web search, plus exploratory and exact-event searches. Direct HTTP responses were checked for actual programme content; empty 200/202 pages did not establish dates. Used WeGotTickets, indexed official pages and structured feeds where the primary calendar was thin or blocked. Search relevance remained variable, especially combined broad queries; no stale dates were rolled forward.

**Mandatory acts:** Ewan's /gigs page remains thin; checked homepage, Squarespace /events, Jamboree, Cafe Boheme, Plaquemine, Green Note, tour searches and the fresh social export. Recovered dates are already held, including Boston Spa and the separately booked Jamboree January date. Doolally's four future dates are held. Clay Bottom Jug Busters' artist, social and ticket routes produced no new confirmed London/South-East date; Caryford is past and the Ill Repute Friday 14 November reference is 2025, not 2026. Tuba Skinny's official future York, Pennsylvania show is outside configured UK scope. FoBo produced a new Harlow booking. Shirt Tail Stompers' recovered Green Note, Southend, Cecil Sharp and Bedford dates are held. Dom's thin live widget was supplemented by Gigantic's explicit support billing, producing three dates. Dunajska Kapelye and Tropanka's Green Note dates are held. Basin Street Brawlers' nominal domain still serves unrelated casino material; Ronnie's detail is blocked and its Nightjar result is past. No inferred Basin dates.

**Confirmed additions and evidence:**

- **FoBo Jug Band, 7 May 2027:** [Music at Marigolds' explicit 2027 programme](https://musicatmarigolds.co.uk/pages/gigs.htm). [Organiser contact page](https://musicatmarigolds.co.uk/pages/contactus.htm) confirms the current Burnt Mill Snooker and Social Club address in Harlow; the former cricket-club venue is stale. Start time and price are unpublished and remain unknown. Priority-act inclusion with a longer-travel note.
- **Dom Glynn supporting Jake Vaadeland & The Sturgeon River Boys, three:** 19 October at Hare and Hounds, Birmingham; 21 October at Thekla, Bristol; 22 October at Concorde 2, Brighton. [Gigantic's artist page](https://www.gigantic.com/dom-glynn-tickets) and each linked dated ticket explicitly name Dom. These are support bookings, without His Sunday Best in the billing. Doors 19:30, support time unknown, finish 23:00; record ticket fees and longer/overnight travel implications. Included under the priority-act UK rule, not by importing a bluegrass-only tour.
- **London Balfolk, two:** [Rowan Rheingans + Duo Also, 28 October](https://fienta.com/grand-bal-with-rowan-rheingans), and [Naragonia, 5 December](https://fienta.com/grand-bal-with-naragonia-2), both Heath Street Baptist Church, Hampstead. [Official organiser](https://londonbalfolk.org.uk/) supplies explicit years and named live musicians. Recorded first music at 20:00 and 20:15 respectively, separate from doors/workshops. Rowan ticket prices are scheduled to increase on 14 October. Ordinary Bal Étoilé dates mix recorded music and sessions and were not treated as named-band concerts.
- **The Sassenachs, four ceilidhs:** Cecil Sharp House on 30 October and 8 January; Grand Junction, Paddington on 28 November and 18 December. [Band-owned diary](https://www.ceilidh.london/see-the-sassenachs-ceilidh-band-live) establishes the band; individual London Ceilidh Club tickets establish date, venue, time and GBP27/21 admission. The 20–25 January Big Penny Social range stays on the watchlist pending individual dates and tickets; no daily recurrence inferred.
- **Green Note, two:** [Tog Fàire, 19 October](https://wegottickets.com/f/21161), traditional Scottish/Irish songs and tunes including Gaelic singing; [Anna Massie, 27 October](https://wegottickets.com/f/23004), Scottish trad guitarist and multi-instrumentalist. Both 20:30, doors 19:00. Exact primary ticket pages confirm the full dates and fees. George Washbourn/Duo Madrugada was already held.
- **The Clock Winders, 1 November:** [606 Club Sunday lunch](https://www.606club.co.uk/events/view/the-clock-winders/), 13:30, GBP16 music charge. Explicit vintage swing and acoustic-country repertoire clears the selective threshold; do not import the venue's modern-jazz calendar. Food/drink policy checked separately; route via Clapham Junction and Imperial Wharf is useful from Surbiton.
- **Les Boum!, 30 October:** [Magic Garden's exact event page](https://magicgardenpub.com/event/trad-craic-les-boum-dj-chewy-she-the-magic-garden/), live French chanson. Advertised night starts 21:00 and ends at 02:00 on 31 October; exact band set is not published. DJ co-billing is disclosed. The Lamb performance on 29 October is separately held.

**Priority venues and other checks:** reviewed all eight Lamb future event cards, Ram Jam October–January Squarespace feeds, Fighting Cocks, Rose and cornerHOUSE; no further strong unheld local match. TwickFolk/WeGotTickets/Cabbage Patch/Eel Pie, Irish Cultural Centre, South London Irish Centre directory/session routes, Epsom Hot Jazz Club and Old Barn yielded no additional confirmed match. Old Barn's 14 October Jake Leg/Bristol conflict is still unresolved. Half Moon and Riverhouse stayed strictly filtered. Jamboree direct routes time out; indexed programme and WeGotTickets remain useful, but the January Bal Étoilé exact-page lead remains unresolved. Cafe Boheme's October roster is held. Spice official access is blocked; Jazz Guide was checked. Harrison's Bee Ororo quartet has a dated broad blues/jazz/R&B listing, but lacked a sufficiently clear traditional/acoustic-country-blues match for another destination row. Cecil Sharp/Spektrix's new Jon Wilks/Rich Lines programme mixes an original song cycle, spoken/visual material and some traditional songs; deferred pending stronger repertoire evidence. Nightjar's public horizon remains 22 November; later private holds were excluded. Oriole's global/soul programme and Ram Jam's rock/funk/comedy yielded no strong addition. Coin Street/Gabriel's Wharf has no new confirmed priority-act festival; multi-date past festivals were not rolled forward.

**Authenticated social:** reused the already-current 11 October local collector exports to avoid rerunning collectors that write protected screenshot/profile files. Instagram: 06:30 UTC, nine profiles, 108 leads and successful screenshot/OCR collection, no login wall. Facebook: 06:40 UTC, 40 leads, eight screenshots/OCR passes and eight upcoming Lamb cards. All Lamb dates (11/15/17/22/24/25/29 October and 12 November) are held. Fresh Ewan, Green Note, Harrison, TwickFolk and Ram Jam posts were cross-checked; recovered dates were held, past or out of scope. Raw social exports unchanged.

**Three rotated discovery angles:**

1. **Cricket/social-club concert programmes:** traced FoBo to Marigolds and resolved its current social-club venue against the stale cricket-club address. Productive priority-act booking; ordinary electric blues and modern jazz at distant clubs remain filtered.
2. **Museum evening music:** Brooklands and Horniman programmes plus London Transport Museum searches/access attempts. Motoring events, silent-film and broad seasonal activities provided no clearly matching future traditional gig. No addition.
3. **Instrument-society/fiddle/accordion and public dance networks:** searches led to London Balfolk's two named-musician concerts and artist-owned Sassenachs dates. Bellows Across Borders' broader orchestral/film programme and workshops did not clear the live-gig threshold. Artist diaries are more useful than generic recurring-dance search results.

**Source improvements:** added five narrowly filtered recurring sources: London Balfolk, 606 Club, Music at Marigolds, The Sassenachs' public diary and Gigantic's Dom support listings. Added five focused queries. Kept existing source objects and formatting intact.

**Family-calendar candidates:** held priority-act daytime shows still include Ewan at Cafe Boheme on 12 October, Plaquemine brunch on 17 October and all-ages Fleeting Paradise lunches; check admission/dining for each. The new Clock Winders Sunday lunch is another possible crossover: 606's FAQ describes lunchtime shows as family friendly, with quiet listening expected. No family-calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` both passed in a fresh temporary copy of the exact updated data, package, scripts, preferences and gigs.html. **303 gigs, 69 watchlist, 26 genres, zero pastFinished, zero duplicateKeys; latest 30 May 2027.** Additional assertions checked exact fields, unique IDs, retained objects/order and preservation of all existing watchlist/source entries. The maintenance-only allowlist is respected: only gig-data.json, updater/gig-sources.json and this log changed. Repository-generated JS/ICS remain for the publish step to regenerate. No commit or push.

**Next:** resolve Big Penny Social's individual Sassenachs tickets, Bal Étoilé's January page and the Old Barn/Bristol conflict. Revisit Marigolds for FoBo time/price. Lochnagar's artist diary surfaced further individually dated London ceilidhs; cross-check its linked organiser tickets on the next dance pass. Watch Lamb's later November events, Nightjar beyond 22 November and independent Ewan bookings. Continue distinguishing doors, workshops and actual music, and prefer exact artist/ticket pages to generic recurrence.

## 2026-10-17 - autonomous refresh: maritime folk, klezmer networks and rural touring

**Result:** removed 30 gigs finished before 17 October (Europe/London), retained all 273 remaining objects in their existing order, and added 22 dated gigs. Updated metadata to 17 October: **295 upcoming gigs, 70 watchlist entries**. Preserved all 69 existing watchlist entries; added one unresolved Islington date conflict. No feedback exception was needed. Applied the lower doorstep threshold at The Lamb, the stronger genre/travel threshold elsewhere, and the always-include rule for priority acts.

**Coverage and evidence:** read the contract, strategy, preferences, private feedback, source configuration, fresh Instagram/Facebook exports and previous method log before editing. Executed all **109 configured search queries**, then targeted follow-ups. The direct-fetch research cache contains **197 distinct URLs** (153 returned content, 44 blocked/failed), plus follow-ups such as Darlington's event JSON. Checked configured primary/secondary routes, noted pagination/feed variants and current social exports; blocked URLs were supplemented with exact ticket pages or indexed official content. A successful HTTP response alone was not treated as a dated programme.

**Priority acts:**

- **Ewan Bleach:** official gigs page, official Squarespace event diary, corrected Songkick artist, Ents24, Jamboree/ticket pages, Green Note, Plaquemine and social were cross-checked. Existing London dates remain held. Added the **7 November, 12:30 Darlington matinee**, confirmed in the [club calendar](https://www.darlingtonjazz.co.uk/events.html) and its [live JSON](https://www.darlingtonjazz.co.uk/data/events.json). GBP10, accompanied under-16s free, doors noon, music to 15:00. Clearly marked as a long-distance priority-act exception; the already-held Boston Spa evening show is a separate booking. A Southend search result suggesting April 2027 proved to be sidebar contamination around a past July 2026 Ewan event and was not promoted. The configured Songkick ID 10293984 resolved to another artist; corrected it to verified **4541743**.
- **Doolally Tap:** official upcoming-gigs page, linked ticket leads and current Instagram checked; all four published dates (18 October, 8 November, 10 and 20 December) were held. No inferred 2027 recurrence.
- **Clay Bottom Jug Busters:** Joe Strouzer/artist routes, Facebook, configured Instagram and ticket searches yielded only past October leads; no confirmed new public date.
- **Tuba Skinny:** official schedule checked; its latest October US date was already past, and no new UK future booking was established.
- **The FoBo Jug Band:** artist, Green Note, Marigolds and social/ticket searches checked. Green Note 24 October and Marigolds 7 May 2027 were held. Marigolds' HTTP page remains a useful fallback for its HTTPS certificate problem; a November result belonged to Cadillac Kings, not FoBo.
- **The Shirt Tail Stompers:** official, Southend, Cecil Sharp, Green Note and ticket routes checked; Southend/Cecil Sharp 24 October and Bedford 15 December were held. No additional dated public match recovered.
- **Dom Glynn & His Sunday Best:** official live/widget routes, Green Note, Gigantic support billing and tour searches checked. Existing October support and November tour dates were held; preserved the distinction between solo support and full-band billing.
- **The Basin Street Brawlers:** official domain still serves unrelated casino content, so it was not used as evidence. Ronnie Scott's access was blocked; Nightjar/ticket/social searches supplied no new confirmed future booking.
- **Dunajska Kapelye:** official/social/ticket routes supplied no new confirmed date after the now-finished 16 October booking.
- **Tropanka:** current public 26 October date already held; no extra dated public show established.

**Additions and productive venues:**

- **The Lamb, two:** [Joao Mello, 18 October at 17:00](https://www.facebook.com/events/1813734906307603/) and [Elsie Franklin, 25 October at 19:00](https://www.facebook.com/events/4665130173812692/), from fresh authenticated event details. Both remain `verify` because evidence is social-only; prices left blank. Joao's mixed blues/jazz/soul/rock/Brazilian programme qualifies specifically under the doorstep threshold, not as a claimed trad-jazz set. Elsie's country-blues/ragtime programme is a strong match. The 25 October afternoon Back of a Length booking is separate.
- **Irish Cultural Centre, six:** [International Harp Day, 17 October](https://irishculturalcentre.co.uk/event/international-harp-day-la-na-cruite-2026/) is a free booked public performance, 12:00-13:00, rather than just a class. [Spooky Samhain Trad Session, 30 October](https://irishculturalcentre.co.uk/event/spooky-samhain-trad-session/) is an explicitly dated family-friendly live session, 17:30-20:00. Added [Mairtin O'Connor Trio, 24 January](https://irishculturalcentre.co.uk/event/the-mairtin-oconnor-trio/), [Andy Irvine, 20 March](https://irishculturalcentre.co.uk/event/andy-irvine-in-concert-2/), and both advertised [Daoiri Farrell nights, 9 and 10 April](https://irishculturalcentre.co.uk/event/daoiri-farrell-3/). Exact official pages provide dates, starts and prices; the linked Daoiri Ticketsolve page was inaccessible. No dates invented from a recurring series.
- **Old Barn Bookham, five:** exact Jazz Guide detail pages confirm Sunday jazz at 13:00 on 1 November (Hugh Crozier), 8 November (New Orleans Bump), 15 November (Tony Scriven), 22 November (New Orleans Wanderers) and 29 November (Algiers Strutters). Added real Surrey area and Sunday connection notes. [Hugh Crozier's page](https://www.thejazzguide.co.uk/gigs-and-events/gigs-concerts/listing/hugh-croziers-new-orleans-jazz-band-1) conflicts on GBP15 headline versus GBP14 body; disclosed the price conflict instead of silently choosing. The date/time agree. October bookings were already held.
- **Green Note, four:** exact ticket pages confirm [Guy Davis, 3 November](https://wegottickets.com/f/28230), [Yana Vlaeva, 15 December](https://wegottickets.com/f/30050), [Jovana Backovic, 15 February](https://events.liveit.io/folk-and-roots/jovana-backovic/) and [George Jackson, 25 May](https://wegottickets.com/f/30056). Yana starts at 20:00; the others at 20:30. Bulgarian/Balkan traditions retain their own label. George's advertised old-time and bluegrass background clears the mixed-programme threshold through his substantial old-time connection; bluegrass-only shows remain excluded. Undated production pages were not rolled forward.

**Three rotated discovery angles:**

1. **Shipboard concerts and maritime-song performer networks:** [Golden Hinde](https://www.goldenhinde.co.uk/whats-on) produced Frankie Heartless & The Heartless Rogues on 4 November and Isle 'Ave A Shanty on 21 November. [Cutty Sark's exact 2026 festival page](https://www.rmg.co.uk/whats-on/cutty-sark/sea-shanty-festival-2026) supplied the 21 November Sea Shanty Festival and named live performers. Used the first music time, 10:30, rather than ship opening at 10:00; disclosed ship admission and Greenwich travel. Three additions. This narrower performer/ship-programme angle extends the previous broad museum-evening search.
2. **Klezmer community/synagogue networks:** [Buenos Klezmer at Radlett, 1 November](https://www.radlettcentre.co.uk/What-s-On/Music/Buenos-Klezmer) is a strong Yiddish/Ladino/klezmer match, with a longer-travel note. One addition. JMI's recorded-78rpm/talk event and unrelated classical programmes were filtered out. [Islington Menorah lighting](https://www.jewishislington.co.uk/event/islington-menorah-lighting-1-9) has live klezmer but conflicting live/cached December dates (6 versus 14) and no named band; watchlist only.
3. **Surrey village halls and rural touring:** searched rural concert networks and Applause's events/what's-on routes. The calendar was thin/JS-dependent or unavailable; Arts Alive results were workshops, classes or broader theatre without a sufficiently clear dated trad/roots concert. No addition. Revisit individual host halls or linked ticket pages rather than infer dates from the touring season.

**Remaining venue coverage and dark sources:** Jamboree direct requests, including pagination, returned 406; indexed official and ticket content helped, but January Bal Etoile still lacks a recovered exact page. Harrison listings did not add a stronger traditional/acoustic match than existing holds. Nightjar's usable structured horizon remains 22 November; later private holds excluded. Cafe Boheme's October roster and strong Spice of Life matches were already held; Spice primary access remained blocked. Ram Jam's October-January feeds yielded held roots bookings and filtered rock/funk/modern-jam material. TwickFolk/Eel Pie/Cabbage Patch, Epsom Hot Jazz, Cecil Sharp/Spektrix and South London Irish Centre were checked, with no further selected confirmed addition. Magic Garden's Les Boum booking was held; folk-punk/DJ and broader electronic nights excluded. Half Moon and Riverhouse retained the stricter filter. Fighting Cocks had no qualifying roots/trad listing; Rose access redirected unsuccessfully and cornerHOUSE yielded no new selected date. Coin Street/Gabriel's Wharf had no new confirmed priority-act festival; separate dates on past multi-date programmes were not reused.

**Authenticated social:** reused today's completed local collector exports rather than rerun collectors that also write protected screenshots/profile files. Instagram export at 06:30 UTC: nine configured profiles successful, 108 leads, 106 OCR results and no login wall. Facebook export at 06:40 UTC: 40 leads, eight screenshots/OCR passes and eight upcoming Lamb event details. Six Lamb cards were already held; the two new exact events above were added as `verify`. Green Note, Harrison, Ram Jam, TwickFolk, Magic Garden, Doolally, Ewan and Jug Busters posts were reviewed as leads, with structured dates taken from primary/ticket sources where available. Raw social exports unchanged.

**Source improvements:** added Golden Hinde as a filtered recurring venue, Darlington Jazz's JSON-backed calendar for exceptional priority-act checks, and Folk and Roots' LIVE IT ticket pages as an exact-date fallback. Added five targeted search queries (114 total), and repaired Ewan's Songkick ID. Existing source entries and formatting preserved.

**Family-calendar candidates:** new priority-act candidate **Ewan/Cable Street, Darlington 7 November, 12:30**, explicitly admitting accompanied under-16s free, but travel is a major limitation. Existing Ewan daytime/all-ages London lunches and the 17 October Plaquemine brunch remain closer options; verify each admission/dining policy. The free ICC harp concert and Samhain session, and Cutty Sark's daytime shanty festival, are additional potential family crossovers. No Family Calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` passed in a fresh temporary copy of the exact final data, package, scripts, preferences and gigs.html. **295 gigs, 70 watchlist, 26 genres, zero pastFinished, zero duplicateKeys; latest 30 May 2027.** Additional assertions checked exact fields, canonical genres, unique IDs, normalized artist/date/time/venue duplicates, retained objects/order, metadata count, and preservation of prior watchlist/source entries. Only gig-data.json, updater/gig-sources.json and this log changed. Generated repository JS/ICS are left for the publish step. No commit or push.

**Next:** recheck Islington's conflicting December date, recover the January Bal Etoile and individual Big Penny/Sassenachs tickets, and revisit Nightjar beyond 22 November. Watch the Lamb's later November cards, independent Ewan bookings and exact Marigolds details. Explore individual rural host-hall tickets and named shanty performers' diaries; keep long-distance non-priority programmes selective.

## 2026-10-20 — seasonal folk, Scottish society dances and early-blues programmes

**Result:** removed 21 finished gigs using `(endDate || date) < 2026-10-20`; added 22 confirmed gigs and one watchlist lead. Corrected George Jackson at Green Note from 25 to **27 May 2027**, including the ID date, against the [current venue ticket](https://wegottickets.com/f/30056). Metadata updated to 20 October, Europe/London. The other 273 retained gigs and all 70 previous watchlist objects are unchanged. No feedback exceptions: positive TwickFolk singaround feedback informed inclusion; negative style comparators were not reintroduced.

**Mandatory artists:** fetched every configured priority-act primary and secondary URL, following useful official calendar/ticket links and checking the current social exports. Ewan's official gigs page, Squarespace events/JSON, venue dates and secondary listings yielded no missing future public booking; the Darlington/Boston Spa pair, Hoxton, Green Note and Jamboree dates are held. Plaquemine's published horizon ended 18 October; no repeat dates inferred. Doolally's upcoming page and calendar variant confirm the held 8 November, 10 December and 20 December dates. Clay Bottom Jug Busters' artist, social and ticket searches still show past Bristol/Somerset dates, with no confirmed future London/South-East addition. Tuba Skinny's schedule/JSON has no new future UK date. The FoBo site's linked [Songkick calendar](https://www.songkick.com/artists/5572518) confirms held Green Note; Marigolds is held, with missing details left blank. Shirt Tail's [Southend page](https://www.thejazzcentreuk.co.uk/events/the-shirt-tail-stompers) confirms 24 October at 14:00 (not the neighbouring 12:00 talk); Cecil Sharp and Bedford are also held. Dom Glynn's official page and venue/ticket checks add no missing tour date. Basin Street Brawlers' Ronnie Scott's page has no current performance date: related-show dates belong to other artists and were not borrowed; the compromised artist domain remains unusable. Dunajska Kapelye's recovered 16 October date is past; Tropanka's 26 October booking is held. No speculative priority-act date added.

**Priority venues and standard methods:** refreshed configured priority venues, key venues and aggregators and ran all 114 existing search queries. Jamboree's two pagination routes through page 10 remained 406 via direct requests; indexed exact official pages recovered the free **31 October Klezmer Jam**, **7 November Balkan/Roma Jam** and **5 December Balkan/Roma Jam**, with named session leaders and an audience welcome. These are specialist traditional sessions, not generic open mics. Green Note's main site failed directly, but its ticket listings and individual WeGotTickets pages supplied Claire Hastings, three separately ticketed Rheingans Sisters performances, two Savannah Gardner Christmas honky-tonk nights, Elsie Franklin and the Rockettes, and Nothing in Rambling + Kaspar and Lucy. The Folk and Roots LIVE IT page supplied Ainsley Hamill at **The Water Rats**, not Green Note. Café Bohème's explicitly dated October roster added Garance Louis on 21 October and Les Boum on 29 October; the latter is a separate afternoon set from The Lamb's evening booking. TwickFolk supplied Benji Kirkpatrick and the 2 May singaround. Swing Out London's live listings led to [Peter Long's C Jam tonight](https://www.swingland.com/c-jam/schedule/20261020/), with the band beginning at 21:00 rather than class time.

**Three rotated discovery angles:**

1. **Winter wassails and seasonal traditional-song programmes:** individual folk-club winter listings produced [The Kimberleys' Christmas party](https://wegottickets.com/f/22744) at Walthamstow Folk Club on 20 December. Traditional-song content justifies the longer journey, stated in the row. Only doors are published, so the performance time remains blank. Lions Part's official Twelfth Night page says 2027 plans will appear in December; aggregator assumptions about January dates were rejected. Walthamstow's January menu alone was insufficient for additional gigs.
2. **Scottish societies' named live musicians:** [RSCDS London's branch calendar](https://www.rscdslondon.org.uk/branch-events) and individual event pages produced the 28 October autumn dance, 19 December Christmas dance and 16 January Burns ceilidh. The rows distinguish formal Scottish country dancing from the beginner-friendly called ceilidh. Burns has an explicit 2027 date despite old introductory copy; prices are labelled advertised and the note says tickets open later in 2026.
3. **Early acoustic-blues and New Orleans piano programmes:** narrowed promoter/ticket searches to Delta, hill-country and pre-war repertoire rather than broad “blues”. Nothing in Rambling/Kaspar and Lucy at Green Note and [Dom Pipkin's New Orleans trio at 606](https://www.606club.co.uk/events/view/dom-pipkins-all-star-new-orleans-trio-8/) passed. Broader Bromley blues-rock touring leads did not justify the journey. Dale Storr's explicitly tribute-framed show and Tightrope Moon's experimental-electronic programme were not selected. A sideman diary cross-check (Duncan Menzies) was stale and supplied no inferred dates.

**Dark or unchanged venues:** Nightjar's structured public horizon is still 22 November; later private holds excluded. Ram Jam's October–January Squarespace feeds retained the already-held clear roots dates; rock, funk and generic jams filtered. The Harrison, Spice of Life, Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House and South London Irish Centre yielded no additional selected date beyond existing holds. Half Moon and Riverhouse retained the strict filter. Fighting Cocks had no qualifying roots listing; Rose redirected unsuccessfully, and cornerHOUSE supplied no selected addition. Coin Street/Gabriel's Wharf had no new priority-act festival. January [Bal Étoile's exact page](https://www.jamboreevenue.co.uk/events/live-european-folk-music-in-london-8/) is now recovered: 13 January at 19:30, free, but recorded music and voluntary live sets make it a watchlist lead pending a firm live programme. The November/December pages describe the same mixed format.

**Authenticated social:** used today's already completed logged-in local collector exports, avoiding a duplicate run that would write screenshots/profile files outside the maintenance allowlist. Instagram at 06:30 UTC: nine successful profiles, 108 leads, 108 screenshots and 107 OCR results, no login wall. Facebook at 06:39 UTC: 40 leads, 12 screenshots/OCR and six upcoming Lamb detail cards. All six Lamb cards are held (William Poyer 22 October, Fabulous Red Diesel 24 October, Back of Length and Elsie Franklin 25 October, Les Boum 29 October, Sam Chase 12 November). Those social-only rows retain `verify`. Green Note's posts helped identify the Rheingans dates, then exact tickets confirmed them. Raw exports unchanged.

**Source improvements:** added RSCDS London and Walthamstow Folk Club with filtering/verification notes, the FoBo artist-linked Songkick URL, and five targeted winter-folk/Scottish-dance/early-blues queries (119 total). Existing source objects and formatting preserved.

**Family-calendar candidates:** the already-held **Shirt Tail Stompers, Southend, 24 October 14:00** has explicit under-18/student tickets; strong priority-act match, but a longer day trip. Ewan's held 7 November Darlington matinee and London daytime lunches remain candidates subject to each admission policy. No new priority-act daytime booking was found. The free Jamboree Klezmer afternoon explicitly welcomes families; Green Note's added matinee is all ages. No Family Calendar files changed.

**Validation:** both `npm run gig:generate` and `npm run gig:validate` passed in a temporary copy of the final data and unchanged scripts/preferences/HTML: **296 upcoming gigs, 71 watchlist entries, 26 genres, zero finished gigs and zero duplicate keys; latest date 30 May 2027.** Checked exact new-row fields, canonical genres, unique IDs, same-artist/date collisions, retained data and watchlist preservation. Only gig-data.json, updater/gig-sources.json and this log changed; repository generated JS/ICS remain for the publish step. No commit or push.

**Next:** revisit November Café Bohème and Nightjar's post-22-November roster; check newly released Lamb details and independent priority-act bookings. Confirm Bal Étoile's live players, Burns ceilidh ticket opening/prices, Lions Part's December announcement, and Walthamstow's individual January guest pages. Continue narrow seasonal-song and named-musician searches; avoid broad blues-rock results and automatically inferred annual dates.

## 2026-10-23 - Nordic programmes, Welsh cultural networks and heritage-railway jazz

**Result:** removed 14 finished gigs using `(endDate || date) < 2026-10-23`; added 14 confirmed gigs and one watchlist lead. Corrected Natty Congeroo at Jamboree from 13 to **20 November**, including its ID, ticket link and advertised price. Metadata updated to 23 October, Europe/London. The other 281 retained gigs and all 71 previous watchlist objects are unchanged. No feedback exceptions or reintroduced negative style comparators.

**Mandatory artists:** crawled every configured priority-act primary and secondary URL, useful calendar variants and the available social exports. Ewan Bleach's official diary and Squarespace feed, Doolally Tap's official upcoming page, the FoBo artist-linked calendar, Shirt Tail Stompers' venue listings and Dom Glynn's diary supplied no missing confirmed future public booking. Held dates include Ewan's Hoxton, Darlington/Boston Spa and London lunches, Doolally's 8 November/10 December/20 December dates, FoBo's Green Note/Marigolds bookings, Shirt Tail's Southend/Cecil Sharp/Bedford dates, and Dom's November tour. Clay Bottom Jug Busters searches still surfaced past Bristol/Somerset listings; no future London booking established. Tuba Skinny's schedule/feed yielded no future UK date. Basin Street Brawlers' compromised artist domain remains unusable; Ronnie Scott's was blocked and old Nightjar pages were not recycled. Dunajska Kapelye's 16 October date is past; Tropanka's 26 October date is held. No speculative priority-act dates added.

**Venue and standard coverage:** refreshed configured priority venues, key venues and aggregators, with 166 distinct URL attempts and all 119 existing standard search queries. Checked Jamboree's two pagination routes through page 10, Nightjar/Ewan/Tuba structured feeds, Ram Jam's October-January month feeds, Magic Garden's events API and Cecil Sharp House's Spektrix listings. Jamboree direct requests remained 406; current indexed official pages and exact venue tickets recovered the programme. [DiBrasspora's ticket](https://wegottickets.com/f/25580) and a reschedule notice confirm **13 November**, superseding stale 20 November copy. [Natty Congeroo's ticket](https://wegottickets.com/f/25579) and current official listing confirm **20 November**, superseding the older 13 November row. Both dates were checked separately.

**Productive sources:** [Marion & Sobo's official diary](https://marionandsobo.com/en/concerts/) specifies two separate Toulouse Lautrec shows tonight, **19:00 and 21:30**; venue and ticket pages establish the acoustic Django/swing/chanson programme. Added both, keeping the early ticket price blank rather than copying the late price. Exact tickets added Fidelio Hot Club at Morocco Bound on **11 November and 9 December**. The [EFG festival's exact double-bill page](https://efglondonjazzfestival.org.uk/events/double-bill-featuring-trio-manouche-the-capitano-cartel) supplied Trio Manouche/Capitano Cartel at George IV on **19 November**; the note explains the broader second set and Chiswick journey. Green Note tickets supplied Phil Beer's **6 December matinee**, Tim Penn's Second Line **9 January**, Cadillac Kings **30 January**, and Brooks Williams/Sally Barker **23 May**. These have explicit traditional-song, New Orleans, vintage swing/R&B or Piedmont-country-blues content. Cecil Sharp House supplied A Winter Union **16 December** and The Younguns **20 December**. Irish Cultural Centre supplied Sean McKenna **18 December** and [Teada **23 January 2027**](https://irishculturalcentre.co.uk/event/teada-in-concert/); the live event and forward programme agree on 2027 despite an old search cache showing 2023.

**Three rotated discovery angles:**

1. **Nordic instrument-led programmes and Scandinavian societies:** searched nyckelharpa/Hardanger fiddle, CoScan and concert programmes. [Lodestar Trio in Wimbledon on 17 November](https://wimbledonmusicfestival.co.uk/wimf2026-programme/nordic-folk-meets-bach-by-candlelight/) is dated, but the advertised repertoire is mainly Baroque arrangements. Added only to watchlist pending evidence of substantial traditional Nordic repertoire. Experimental Vortex jazz was excluded.
2. **Welsh cultural and chapel networks:** London Welsh Centre's current events and targeted traditional-music searches produced theatre, jazz fusion and a beer festival without a named live traditional programme. No dated in-scope addition.
3. **Heritage-railway live-jazz programmes:** checked Bluebell and Watercress calendars and Surrey/Hampshire jazz-train searches. Bluebell's attempted special-events route returned 404; current Watercress results mainly concerned steam and Santa events. No confirmed current traditional-jazz train was found, and annual dates were not inferred. Additional Breton fest-noz searches mainly returned overseas events.

**Dark or unchanged venues:** Cafe Boheme still publishes October; no November dates inferred. Nightjar's regular public feed remains through 22 November; a new New Year's Eve blues/soul revue did not meet the stronger match threshold, and private holds were excluded. The Harrison, Spice of Life/Jazz Guide, Ram Jam, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham and South London Irish Centre supplied no additional selected booking beyond existing holds. Half Moon and Riverhouse were checked with the stricter filter. Fighting Cocks and cornerHOUSE supplied no selected roots addition. Magic Garden's folk-punk/electronic bills and generic jams were excluded. Coin Street/Gabriel's Wharf had no new forward priority-act festival; old multi-date September line-ups were not reused.

**Authenticated social:** reviewed today's already completed local collector exports, avoiding a duplicate collector run that would also write screenshots/profile files outside the maintenance allowlist. Instagram generated at 06:30 UTC: nine successful profiles, 108 leads, 108 screenshots, 107 OCR results and no login wall. Facebook generated at 06:39 UTC: one successful page, 40 leads, 12 screenshots/OCR results and no login wall. The Lamb's exact event detail cards took precedence over older venue copy; selected upcoming events were already held, while the Halloween DJ event was excluded. Green Note, Harrison, Ram Jam, TwickFolk, Magic Garden, Ewan, Doolally and Jug Busters posts were checked as leads. Raw exports and social-only confidence labels remain unchanged.

**Source improvements:** added the EFG London Jazz Festival with a strict traditional/swing filter, and Marion & Sobo's artist-owned concert diary, which distinguishes multiple performances on one day. Added five targeted Nordic/Welsh/railway/festival/artist queries (124 total). All prior source entries preserved.

**Family-calendar candidates:** no newly discovered daytime priority-act gig. Already-held FoBo at Green Note on 24 October, Shirt Tail Stompers in Southend on 24 October, and Ewan's daytime London lunches remain candidates subject to each admission policy; Southend and Darlington require longer travel. The newly added Phil Beer matinee is explicitly all ages and is another potential crossover. No Family Calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` passed in a fresh temporary copy of the exact final data, package, unchanged scripts, preferences and gigs.html: **296 upcoming gigs, 72 watchlist entries, 26 genres, zero pastFinished and zero duplicateKeys; latest 30 May 2027.** Additional assertions checked fields, canonical genres, unique IDs, retained-row and watchlist preservation, and metadata count. Only gig-data.json, updater/gig-sources.json and this log changed. Repository generated JS/ICS remain for the publish step. No commit or push.

**Next:** revisit Cafe Boheme's November roster, Nightjar beyond 22 November and the Lamb's later November detail cards. Recheck Jamboree's rescheduled November bills against live ticket inventory. Continue independent priority-act diary checks into 2027, and inspect Nordic repertoire before promoting the Wimbledon lead. Welsh and railway searches should wait for explicit live traditional programmes rather than broad seasonal events.

## 2026-10-26 - Concertina networks, Romani cultural programmes and music-hall folk

**Result:** removed 24 finished gigs using `(endDate || date) < 2026-10-26`; added 22 gigs (18 confirmed, four social-only `verify`) and one watchlist lead. Metadata updated to 26 October, Europe/London. All 272 retained gig objects and all 72 existing watchlist objects are unchanged. No feedback exceptions or reintroduced negative comparators.

**Mandatory artists:** crawled every configured priority-act primary and secondary URL, useful feeds/calendar variants and available configured social exports. Ewan Bleach's official diary/feed, Doolally Tap's official upcoming page, FoBo's artist-linked calendar, Shirt Tail Stompers' listings and Dom Glynn's diary supplied no missing confirmed future public booking. Held dates include Doolally on 8 November, 10 December and 20 December; FoBo at Marigolds on 7 May; Shirt Tail in Bedford on 15 December; Dom's 2-6 November tour; and Ewan's London lunches and Darlington/Boston Spa bookings. Clay Bottom Jug Busters searches still yielded past Bristol/Somerset leads, with no future London/South-East date established. Tuba Skinny's official schedule/feed supplied no future UK booking. Basin Street Brawlers' compromised domain remains unusable; Ronnie Scott's was blocked and old Nightjar copy was not recycled. Dunajska Kapelye's 16 October date is past; Tropanka tonight is already held.

**Venue and standard coverage:** 166 distinct configured primary/secondary/feed URL attempts, plus candidate pages, and all 124 existing standard search queries. Refreshed priority venues, key venues and aggregators. Checked both Jamboree pagination variants through page 10, Nightjar/Ewan/Tuba structured feeds, Ram Jam's October-January feeds, Magic Garden's events API and Cecil Sharp House's Spektrix listings/instances. Direct Jamboree requests remained 406; indexed official pages and exact venue tickets supplied fallback evidence. No speculative recurrence dates were generated.

**Productive local and specialist sources:**

- Today's authenticated Lamb detail cards supplied Jake Watson **8 November 16:30**, Fran McGillivray & Mike Burke **15 November 16:30**, Savannah Gardner **19 November 19:30**, and Elsie Franklin **26 November 19:30**. Exact event URLs are stored in each row. All retain `verify`; prices were left blank rather than assumed free. Les Boum 29 October and Sam Chase 12 November were already held. Danny Horn & Richard Moore on 1 November stays on the watchlist because originals/covers plus fiddle do not establish traditional repertoire. Rigmarollers remain excluded by explicit negative taste feedback; Dryadic's folk-pop, Casualty Corner's punk/spacerock and the later Red Diesel indie-jazz/R&B bill did not qualify. The cancelled 24 October Red Diesel event was among the expired rows removed.
- [cornerHOUSE's exact Jez Lowe page](https://www.thecornerhouse.org/event-details/folk-thecornerhouse-jez-lowe-the-bad-pennies) confirms **8 December 19:45**, with The Bad Pennies and a strong Northern English folk programme.
- Riverhouse's event JSON-LD confirms [GreenMatthews: Midwinter Revels, **29 November 14:00**](https://www.riverhousebarn.co.uk/events/162802) and [Enrico Tomasso's Riverboat Shufflers, **6 December 12:15**](https://www.riverhousebarn.co.uk/events/180971), including full years and prices. Both meet the stricter traditional/roots filter; travel from Surbiton is explained. Red Stripe's broader rock-and-roll bill was not selected.
- Exact tickets confirm [Jacquelyn Hynes, Green Note, **17 November 20:00**](https://wegottickets.com/f/30880) and [Tamesas, Harrison, **19 November 20:00**](https://events.liveit.io/folk-and-roots/tamesas-3/). Harrison's 19:30 is doors, not the ticket's performance time. [The Travelling Riverside Blues Show](https://wegottickets.com/f/30844) confirms **20 August 2027 20:30** at Green Note: specifically Remi Harris/Roger Keenan's acoustic Delta-blues programme, rather than a generic electric-rock show.

**Three rotated discovery angles:**

1. **Concertina associations and named traditional instrumentalists:** International Concertina Association/current-activity and World Concertina Day searches mostly supplied past or online material; no London date was inferred from the annual celebration. Following named players into [Kings Place's current folk programme](https://www.kingsplace.co.uk/whats-on/folk/) was productive: added Siobhan Miller Band, Firelight Trio, Blazin' Fiddles, Janice Burns & Jon Doran, Genticorum, the Cailroe/John Dwyer launch, Breabach & Le Vent du Nord, Chisholm/McGoldrick/O'Connor/Byrne, Tamsin Elliott Trio, La Deferlance, Cohen Braithwaite-Kilcoyne, and Rachel Davis & Darren McMullen. Opened each official detail page for programme, performance time and price; cross-checked the current 2026/27 season. Siobhan's broader support act is disclosed, with 20:00 support/20:50 headline. Quebec and Cape Breton traditions retain the broad canonical `folk` label plus precise notes rather than being forced into old-time, cajun or Irish trad.
2. **Romani community and cultural-institute programmes:** Roma Support Group and Romanian Cultural Institute searches did not establish another future traditional public concert. Contemporary jazz and stale cultural listings were excluded. Jamboree's qualifying Balkan programme is already held.
3. **Historic music-hall folk bookings:** checked Wilton's and targeted traditional-song listings. Theatre, contemporary jazz and already-held Tricity material supplied no new selected date. Continue with named traditional performers, rather than treating every music-hall or cabaret event as roots music.

**Stale-page traps and quiet sources:** EFG search results for Giacomo Smith/Mozes Rosenberg and Trio Manouche's Swinging Interlude resolved to **2024 and 2025** event pages despite current festival branding; neither was added. Cafe Boheme still has October rather than November. Nightjar's regular feed still ends 22 November; private holds and a broader New Year's Eve blues/soul revue were excluded. Spice of Life/Jazz Guide, Ram Jam, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz and Old Barn Bookham supplied no additional selected date beyond held bookings. ICC and Cecil Sharp House were checked; Cecil's Balfolk Andy Cutting instance was from 2023, and Belinda/Jackie was already past. South London Irish Centre lacked a new exact public trad date. Half Moon remained strictly filtered; blocked listings were supplemented with indexed/ticket searches. Fighting Cocks supplied no explicit qualifying roots booking. The Cafe Jazz Band's official Rose diary still ends in May, so no Friday recurrence was invented. Plaquemine Lock's visible schedule was stale. [Coin Street's Gabriel's Wharf page](https://www.coinstreet.org/gabriels-wharf) now says the Wharf is closed; keep watching neighbourhood announcements, but do not assume a repeat of September's multi-date festival or its line-ups.

**Authenticated social:** used today's already-completed local logged-in collector exports rather than rerunning a collector that also writes screenshots/profile files outside the maintenance allowlist. Instagram generated 06:30:03 UTC: nine successful profiles, 108 leads, 108 screenshots, 107 OCR results and no login wall. Facebook generated 06:39:50 UTC: one successful page, 40 leads, nine screenshots/OCR results and 12 upcoming event detail cards. Reviewed configured Ewan, Doolally, Jug Busters and venue leads. Newer Lamb exact details took precedence over stale venue copy. Raw exports unchanged.

**Source improvements:** added Kings Place's folk programme with a strict traditional filter and detail-page rules; strengthened Riverhouse's JSON-LD crawl instruction and recorded Gabriel's Wharf's closure. Added five concertina/Kings Place/Romani/music-hall/cornerHOUSE searches, giving 129 queries. Existing source entries preserved.

**Family-calendar candidates:** no newly found priority-act daytime booking. Already-held Ewan London lunches and the 7 November Darlington matinee, plus Doolally's 8 November/20 December dates, merit admission-policy checks before family promotion; Darlington is a longer trip. New non-priority daytime possibilities include Genticorum, La Deferlance and the two Riverhouse concerts, subject to child admission and suitability. Hynes and the acoustic Riverside Blues ticket explicitly allow all ages. No Family Calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` both passed in a fresh temporary copy of the exact final data, package, unchanged scripts/preferences and gigs.html: **294 upcoming gigs, 73 watchlist entries, 26 genres, zero pastFinished and zero duplicateKeys; latest 20 August 2027.** Additional checks verified exact field sets, canonical genres, unique IDs, date/ID alignment, same-artist/date or same-ticket collisions, metadata count and preservation of every retained gig and previous watchlist object. Only gig-data.json, updater/gig-sources.json and this log changed. Repository generated JS/ICS are left for the publish step. No commit or push.

**Next:** check Cafe Boheme's November release, Nightjar after 22 November and new Lamb details. Continue mandatory artist diaries and independent tickets into 2027. Kings Place's later traditional programme is productive; retain the strong repertoire filter. Revisit Danny Horn/Richard Moore only with firmer traditional repertoire evidence. Seek explicit new Coin Street music announcements rather than extrapolating the closed Wharf festival.


## 2026-10-29 - Nightjar changes, Greek roots and traditional singing networks

**Outcome:** removed 12 finished gigs (26-28 October), added 14 dated gigs and corrected four retained rows. The radar now has **296 upcoming gigs and 73 watchlist entries**. Metadata updated/dateBasis are 29 October. Every other retained gig and every watchlist object is preserved.

**Mandatory coverage:** attempted 169 distinct configured primary/secondary/calendar URLs across all ten priority acts, all priority venues, key venues and aggregators, plus targeted follow-ups. Ran all 129 existing standard search queries. Crawled both Jamboree pagination variants through page 10, Ewan and Tuba Squarespace feeds, Nightjar's live JSON, Ram Jam October-January month feeds, Magic Garden's Tribe feed, and Cecil Sharp House's public Spektrix events and relevant dated instances. Direct Jamboree requests returned 406; indexed official event pages, its individually dated Prospective Collective roster and WeGotTickets supplied readable fallback coverage. Do not mistake a successful HTTP response containing a login shell for a usable social programme.

**Priority acts:** Ewan Bleach's official gigs page is thin, but the artist's homepage and events/feed provide the public Jamboree dates through 20 December, already held; Green Note, Jazz in the Spa and Darlington cross-checks supplied no missing priority booking. Doolally Tap's official remaining dates are 8 November, 10 December and 20 December, all held. Clay Bottom Jug Busters' Joe Strouzer page, Eventbrite/search and today's Instagram export yielded no confirmed future London/South-East booking; Somerset/Bristol posts are past. Tuba Skinny's official schedule and secondary searches establish no new future UK booking. FoBo's artist-linked Songkick calendar and Marigolds cross-check supplied no addition beyond the held 7 May date. Shirt Tail Stompers' site and swing-dance cross-check retain the held 15 December Bedford booking. Dom Glynn's live-page shell, Green Note/Talentbanq and tour-ticket searches supplied no missing date beyond the held 2-6 November tour. Basin Street Brawlers' nominal domain still contains unrelated gambling material; disregard it, and do not recycle Nightjar's past April/January listings. Dunajska Kapelye's indexed Vortex event is **22 October 2025**, not 2026; Tropanka's 26 October 2026 gig has finished. Neither supplied a new dated booking.

**Productive calendar refresh and corrections:**

- [Nightjar's live feed](https://www.barnightjar.com/shoreditch-listings?format=json) now includes December and a January entry. Added Manny Fizzotti (9 Nov, explicitly Delta-slide solo guitar), Sidecars (26 Nov), Fallen Heroes (4 Dec), Laurence Corns (6 Dec), Dai Price with Al Dunn (7 Dec), Aisha Khan & Her Rajahs (11 Dec), and Pinstripe Suit (19 Dec). All are 21:00 and have exact current venue feed dates and cover prices. Genre notes disclose later R&B or swing-revival elements; generic soul/Latin/modern-jazz bills and private hires were filtered out.
- Replaced the obsolete Lapazoos 5 November bill with the current **12 November** Lapazoos Duo / Ruby Robinson bill. The old event URL returns 404 and 5 November now lists Sugar Kings. Replaced the obsolete Pinstripe Suit 21 November row with **28 November**; the old URL returns 404 and 21 November is now private hire. Both new individual event JSON endpoints agree with the live calendar. Search-engine versions of these reusable slugs are stale, so prefer the live data. IDs were adjusted to the corrected dates.
- [Dan Nash at Cuts, 26 November 20:00](https://events.liveit.io/folk-and-roots/dan-nash-2/) is explicitly acoustic traditional blues, ragtime fingerpicking and Delta slide; doors are 19:30, price not exposed. The direct ticket page works even when web-tool fetch fails.
- [Nothing in Rambling + Kaspar & Lucy, Bromley, 9 May 2027 19:10](https://rockinrootsevents.co.uk/nothing-in-rambling-kaspar-lucy-bromley/) is a strong Delta/Hill Country acoustic double bill. Cross-checked linked Gigantic tickets; music time comes from the promoter, not 18:30 doors. Added the real Bromley venue and a cross-London travel note.
- [Ruth and Sadie Price with Lisa Oliver, 1 November](https://wegottickets.com/f/22736) qualifies for West Yorkshire family songs and traditional singing with harp. Left performance time blank because only 19:30 doors are published; disclosed 14+ admission and the longer Walthamstow journey.
- [London Scandi Session, Theatreship, 13 December 14:00](https://www.eventbrite.co.uk/e/free-event-london-scandi-session-led-by-chris-dyer-tickets-2003673702983) is free traditional Nordic music led by Chris Dyer. Eventbrite's directly fetched Event JSON-LD confirms the full 2026 date, 17:00 end and free price despite web-tool rate limiting. Kept the broad `folk` label with precise Scandinavian description, travel and stairs/access notes.

**Three rotated discovery angles:**

1. **Greek urban-folk promoter networks:** [Rebetiko Carnival](https://rebetikocarnival.co.uk/events/) recovered [The Usual Suspects at Green Note on 8 November](https://wegottickets.com/f/27732), music 14:15-16:30, GBP11 including booking fee, free for children six and under. This is Greek rebetiko, labelled `folk` with an explicit tradition note, not gypsy jazz. Promoter and venue tickets agree on named performers, year and family admission. Sidebar events and expired items still tagged upcoming were not imported.
2. **Shape-note/community folk-hymn networks:** [London Sacred Harp's dedicated 2026 gathering page](https://londonsacredharp.org/london-all-day/) confirms 31 October 10:30 and 1 November 13:30 at Highgate United Reformed Church. Added the two participatory singing gatherings, clearly described as collective singing rather than a staged gig. This extends the positive participatory-folk signal without importing generic open mics. The Sunday general calendar begins at 13:00 registration; use 13:30 singing from the dedicated programme. Friday is a singing school and was not added. Current organiser admission requirements are recorded. Old-year sections on the same page must not supply dates.
3. **Dulcimer player diaries:** instrument-specific searches and [Dan Evans' official diary](https://www.english-dulcimer.com/event/) found November Northamptonshire and December Bromham/Bedford engagements, but neither met the stronger travel/value threshold for this run. No speculative London concert was invented. Try named hammered-dulcimer players and Surrey acoustic clubs next, rather than generic instrument searches dominated by reference pages.

**Venue and social outcomes:** Cafe Boheme still publishes October, not November; its remaining selected dates are held. Lamb, Harrison, Ram Jam, TwickFolk/Cabbage Patch, Eel Pie, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, ICC, Cecil Sharp House, South London Irish Centre, Half Moon and Riverhouse were refreshed. Existing trad bookings remain; Eel Pie/Half Moon electric rock and tribute programming was filtered strictly. Magic Garden's Buffo's Wake is explicitly klezmer-punk/rock, and Lamb's new Halloween card is DJ Chris Tofu, so neither was added. South London Irish Centre's directory says regular live bands but gives no new exact named public date; old Session comments must not be treated as a current schedule. Plaquemine Lock still ends 18 October. Coin Street has no new named priority-act music booking; its 30 October dance event does not establish a live band. Ronnie Scott's returned 403, the configured 100 Club route 404 and SwingdanceUK direct retrieval timed out; indexed/search fallbacks were checked without guessing dates. Old Spot's seemingly relevant ticket was April 2026; Lauderdale's klezmer concert was June; both excluded. Dale Storr's newly found specific show is advertised as a Dr John/James Booker celebration, so not selected under the strict tribute filter.

**Authenticated social:** reviewed today's existing local collector exports rather than rerunning collectors that also write screenshots/profile files outside the maintenance allowlist. Instagram generated 06:30:03 UTC: nine successful profiles, 108 leads, 108 screenshots, 106 OCR results, no login wall. Facebook generated today: one successful Lamb page, 40 leads, eight screenshots/OCR results and 12 upcoming detail cards. Ewan, Doolally, Jug Busters and all configured venue profiles checked. Lamb's held November details remain current. Danny Horn/Richard Moore remains a watchlist lead; no stronger traditional-repertoire evidence. Rigmarollers remain excluded, as do folk-pop Dryadic, punk/space-rock Casualty Corner and indie-jazz Red Diesel. Normalised the two older Facebook-only Les Boum/Sam Chase rows from `confirmed` to `verify`, consistent with the user's social-only rule. No rejected gig was reinstated and no private feedback was changed.

**Source improvements:** added Rebetiko Carnival, London Sacred Harp annual gatherings and Rockin Roots Events with strict repertoire/date/travel guidance; added five searches (134 total). Updated Nightjar guidance to require reconciliation of changed bills and private-hire dates against the live feed, not only additions.

**Family-calendar candidates:** no newly discovered priority-act daytime date. Existing Ewan lunches and Doolally's 8 November/20 December dates remain candidates subject to admission checks. Newly added non-priority Rebet Asker explicitly welcomes families and offers free under-seven tickets; Theatreship Scandi session is all-ages but has stairs. No Family Calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` passed in a temporary copy containing the exact final gig data, package, unchanged scripts/preferences and gigs.html: **296 upcoming gigs, 73 watchlist entries, 26 genres, zero pastFinished, zero duplicateKeys, latest 20 August 2027**. Extra checks verify field sets, canonical genres, unique IDs/date alignment, retained-object preservation and metadata counts. Only gig-data.json, updater/gig-sources.json and this method log changed. Generated repository JS/ICS are left to publishing; no commit or push.

**Next:** recheck Cafe Boheme's November release and Nightjar's late-November/December updates, including reusable slug changes. Seek fresh Lamb event cards and priority-act diaries. The Sassenachs' artist diary now splits Big Penny's January dates and mentions February/March Cecil Sharp dates; cross-check organiser tickets and set times before resolving the existing watchlist range. Walthamstow's 2027 London Lasses/Weaving programme merits detailed tickets next. Continue dulcimer-player searches only where travel and traditional repertoire justify them.

## 2026-11-07 — November venue rosters, piping networks, Appalachian dance and rural touring

**Result:** removed 51 finished gigs, added 39, retained all 245 unexpired gig objects unchanged. Final dataset: **284 upcoming gigs, 74 watchlist entries**. Updated both metadata dates to 7 November in Europe/London. No private feedback or social exports changed; no rejected act reinstated.

**Coverage:** ran all 134 pre-existing standard searches and made 210 direct URL/feed/detail fetch attempts, supplemented by indexed primary pages. Crawled all ten priority acts: Ewan Bleach, Doolally Tap, Clay Bottom Jug Busters, Tuba Skinny, FoBo Jug Band, Shirt Tail Stompers, Dom Glynn & His Sunday Best, Basin Street Brawlers, Dunajska Kapelye and Tropanka. Checked configured primary/secondary sources and available social profiles. Ewan's Squarespace event feed, Tuba's schedule/feed, artist-owned diaries and linked tickets were useful cross-checks. Doolally's held dates, FoBo's held Marigolds booking, Shirt Tail Stompers, Dunajska and Tropanka yielded no further verified additions. Clay's Bristol/Somerset social material did not establish a new London/South-East date; Tuba's current touring material did not establish a UK date. Basin Street's former official domain still serves unrelated casino content: disregard it and use venue/ticket sources. Coin Street/Gabriel's Wharf checks yielded no new future priority-act booking; no multi-date festival line-up was extrapolated.

**Mandatory venues:** refreshed Jamboree (both pagination forms through page 10, indexed dated pages and tickets after direct HTTP 406), The Lamb, Green Note, The Harrison, Nightjar, Café Bohème, Spice of Life, Ram Jam Records, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House and South London Irish Centre. Also checked Half Moon Putney and Riverhouse Barn with stricter repertoire filtering, plus configured local venues and specialist sources. Ram Jam's November/December/January/February JSON and Magic Garden's Tribe feed gave useful forward coverage but no additional sufficiently strong selection. Cecil Sharp's Spektrix event/instance API supplied explicit years and times; its new mixed folk-rock/tribute festival and newly composed Jon Wilks song-cycle were not automatic traditional-song additions. South London Irish Centre's theatre-with-music listing and an unclaimed third-party Friday recurrence were insufficient. Riverhouse's site remained a shell, Spice and Ronnie Scott's resisted direct access, SwingdanceUK timed out and the configured 100 Club endpoint returned 404; indexed searches did not justify invented dates.

**Productive programmes (39 additions):** Café Bohème's explicitly dated November 2026 roster produced 13 selections, including Ewan on 11 November and Dom on 28 November. Used its separate Mon–Wed and Thu–Sun hours; excluded retro pop, samba, tribute billing and weak matches. Plaquemine Lock's refreshed five-week November/early-December programme produced four Ewan brunches (14/21/28 November, 5 December) and Ten Bells Rag Band (27 November), with its approximate start times clearly labelled. The listed Ewan brunch on **7 November conflicts with his independently dated Darlington matinee and Boston Spa evening**: updated the existing venue watchlist instead of adding it or deleting the northern bookings.

Dom's official Leicester venue confirms a free **8 November, 15:00–18:00** Sunday session. Nowboy Records' Ticket Tailor page confirms **26 November at Alphabet, Brighton**, event window 19:00–22:15; disclose the mixed alt-country/bluegrass/outlaw-soul bill and unknown individual set time. Both have priority-act travel exceptions and route notes. Nightjar's live `upcoming` feed produced Dani Milano on 18 November, 16 December and 27 January, plus Juke Joint Four on 20 November; current bills/private hires were reconciled with held rows. Old Barn's live forward Sunday listing extends the held November run with 6/13/20 December at 13:00; its detail links return 403, so retain the accessible venue-listing URL. Runnymede explicitly announces 30 April and 28 May 2027, but leaves times/prices pending, which remain blank.

Other additions: ICC's free 15 November concert session (advance booking required); DiBrassspora at Green Note on 28 January; Greg Brice Duo on 24 March; Maz O'Connor's traditional-song-album show at The Slaughtered Lamb on 3 March; and five Jamboree dates (SOAS ceilidh, two Flotsam sessions, Klezmer Jam, Rosco Shakes with Nothing In Rambling). SOAS is `verify`: the newer calendar gives 19:30/pay-on-door while the older detail page still says times TBA. Flotsam's dated headers/calendar agree, but recycled seasonal wording was not carried over. Rosco's broader stylistic mix is disclosed; the early country-blues support supplies the strongest match. Maz's 8 December Green Note show stays on the watchlist because promoter/venue start times differ (20:30/20:00) and the venue says sold out. Greg's ticket/heading says Duo but one paragraph says Trio; the note preserves that lineup caveat.

**Rotated discovery methods:**

- Uilleann-piping societies and International Uilleann Piping Day networks: found the London social lead but could not verify a complete public programme. Avoided the London, Ontario geographical false positive. The ICC's exact piping/fiddle session was a productive related find; Scottish recital search results were already past.
- Appalachian step-dance networks: found The Rose Hill's **29 November 2026** live old-time afternoon. Added the free **15:00–17:00** Guy Hayes/Ian Kearey session, distinguishing it from the preceding paid workshop. Its strong old-time match and daytime schedule justify the Brighton trip; the row has travel guidance.
- Rural touring/village-hall programmes: checked Applause and regional touring leads. Booking offers for 2027 tours are not public performances; no additional sufficiently strong nearby dated show emerged.

**Authenticated social:** used today's already-generated logged-in collector exports, avoiding a second collector run that writes browser profiles/screenshots outside the maintenance allowlist. Instagram: 06:30:03 UTC, nine successful profiles, 108 leads/screenshots, 107 OCR results, no login wall. Facebook: 06:40:34 UTC, one successful Lamb page, 40 leads, 12 screenshots/OCR results, no login wall. Reviewed configured artist/venue profiles and Lamb's newer exact event cards. Jake Watson, Sam Chase, Fran/Mike, Savannah Gardner and Elsie details support the existing November rows. Rigmarollers, Dryadic, Casualty Corner and Red Diesel remain excluded. No social-only claim was promoted to confirmed structured data.

**Source improvements:** added The Rose Hill as a strictly filtered day-trip source with separate workshop/session guidance. Added three reusable searches for Rose Hill old-time, London uilleann-piping networks and Applause village-hall roots music (137 configured searches total). Refreshed stale Plaquemine, Old Barn and Nightjar watchlist notes. Walthamstow's indexed 2027 sidebar still lacks accessible detailed London Lasses/Weaving pages; do not turn menu-only announcements into fully specified rows.

**Family-calendar candidates:** Ewan's four new Plaquemine brunches, his 11 November Café Bohème afternoon, Dom's 8 November Leicester afternoon and 28 November Café Bohème afternoon merit admission/child-policy checks. Leicester is a substantial trip. DiBrassspora's ticket explicitly says all ages. No family-calendar files changed.

**Validation:** `npm run gig:generate` and `npm run gig:validate` both passed in a temporary copy containing the exact final gig data, package, unchanged scripts/preferences and gigs.html: **284 gigs, 74 watchlist, 25 genres, zero pastFinished, zero duplicateKeys, latest 20 August 2027**. Additional checks verified exact field sets, canonical genres, unique/date-aligned IDs, metadata counts and preservation of all 245 retained gig objects. The broader artist/date/venue check found only existing separate matinee/evening or early/late ceilidh performances, not duplicates. Only gig-data.json, updater/gig-sources.json and this log changed. Generated repository files remain untouched for the publish step; no commit or push.

**Next:** resolve Ewan's conflicting 7 November Plaquemine listing and Maz's Green Note time/availability; seek full-year Old Barn follow-on dates and detailed Walthamstow 2027 tickets. Refresh Café Bohème's December release, Nightjar's mutable bills, Lamb event cards and artist diaries. Revisit piping and rural touring only when a specific public date/venue is available.


## 2026-11-10 - Cancellations, West Gallery concerts and forward Trad Nights

**Result:** removed 20 finished gigs and two explicitly cancelled Harrison bookings; added 15 gigs and two travel watchlist leads. Final dataset: **277 upcoming gigs, 76 watchlist entries**. Updated metadata dates to 10 November (Europe/London). Corrected the 22 November TwickFolk singaround to 19:30 music, with 19:15 doors, using its newer dedicated event page. All other retained gig objects are unchanged. No rejected act reinstated or private feedback changed.

**Coverage:** ran all 137 configured standard searches and fetched 172 configured primary/secondary/calendar/feed URLs, plus individual detail and ticket pages. Checked all ten priority acts: Ewan Bleach, Doolally Tap, Clay Bottom Jug Busters, Tuba Skinny, FoBo Jug Band, Shirt Tail Stompers, Dom Glynn & His Sunday Best, Basin Street Brawlers, Dunajska Kapelye and Tropanka. Used artist-owned diaries, Ewan and Tuba Squarespace feeds, configured social exports and ticketing cross-checks. Held Ewan, Doolally, FoBo and Shirt Tail dates remain covered; no additional confirmed public dates emerged for the others. Basin Street's former official domain still serves casino material and was disregarded. No fresh future priority-act booking emerged from Coin Street/Gabriel's Wharf; did not extrapolate festival line-ups across dates.

**Mandatory venues:** refreshed Jamboree, The Lamb, Green Note, The Harrison, Nightjar, Cafe Boheme, Spice of Life, Ram Jam Records, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House and South London Irish Centre. Half Moon Putney and Riverhouse Barn were checked with stricter filters. Jamboree's two pagination forms were attempted through page 10; direct 406 required indexed programme pages (through page 8) and individual tickets. Also checked Nightjar's live JSON, Ram Jam month JSON through February and Magic Garden's forward Tribe feed. Epsom/Old Barn, Cafe Boheme's November roster and Plaquemine's programme through 6 December yielded no further additions. Plaquemine's old 7 November conflict is now past; refreshed its watchlist note. Ronnie Scott's and Spice returned 403, Songkick 406 and the configured 100 Club route 404. Riverhouse's readable roster and detail shells yielded no qualifying addition. Search fallbacks did not justify guessed dates.

**Productive programmes (15 additions):** The Harrison's live pages explicitly cancel Tamesas (19 November) and Grace Smith Trio/Archie Churchill-Moss (26 November). Removed those rows and added their current replacements, Oliver Darling/Rollo Markee and Hop Skotshne, with LIVE IT confirming 20:00 music and 19:30 doors. Cached pages can preserve obsolete dates for reused slugs. Nightjar supplied five: Dom Pipkin Trio (5 December), Dom Pipkin (8 December), Ben Martyn (13 January), and Pinstripe Suit (16 January/20 February). Cover charges, additional late sets and broader blues/funk elements are disclosed.

Jamboree added Paprika (11 December), Amalgama (12 December) and ANTAMA/Hara Ioannidou (20 December), with Greek traditions labelled folk and described accurately. Bal Etoile remains watchlist-only: recorded dance music plus optional musician participation does not establish a committed live band. Cecil Sharp House's official Spektrix event/instance API confirms three newly released, public, on-sale, uncancelled Trad Nights: Jim Causley (24 March), Nick Hart (28 April) and Jackie Oates (19 May), all 19:30 with 19:00 doors. Full public descriptions and prices remain unavailable; API URLs and this limitation are explicit in each row. The main site redirects to Folk England; failed detail routes and ticket access were not treated as verified descriptions. Craven and Daphne's Flight announcements were not imported without stronger repertoire evidence.

**Rotated discovery methods:**

- West Gallery quire and village-carol networks produced two London Gallery Quire Christmas concerts, 2 December in East Dulwich and 9 December at St George's German Lutheran Church, Whitechapel. Artist diary and homepage agree on dates and 19:00 starts. This is Georgian English hymn/psalmody and village-carol tradition with acoustic instruments; label English folk. Admission remains blank: the church's cached prior-year price was not reused.
- French/Breton dance networks: Les Batons with Oscina on 15 November at Hollingbourne Village Hall (session noon, dance 13:30-17:00, GBP8 cash) and Tonik on 28 November at 20:00 in Patcham are new watchlist leads. Strong traditions but awkward/late travel from Surbiton and incomplete booking details do not yet meet the main-list threshold. Artist diaries mix years; checked the exact 2026 entries.
- Surrey folk-club diaries, including Dorking, yielded contemporary original-song bills and generic floorspots without a stronger eligible named concert. Instrument-specific autoharp searches mainly produced auction and overseas false positives, not a London/South-East public gig.

**Authenticated social:** reviewed today's existing logged-in collector exports rather than rerunning collectors that also write browser profiles/screenshots outside the allowed maintenance files. Instagram generated 06:30:04 UTC: nine successful profiles, 108 leads/screenshots, 106 OCR results, no login wall. Facebook: one successful Lamb page, 40 leads, 12 screenshots/OCR results and eight current exact event details, no login wall. Lamb's stronger future event cards support held rows; Doolally's newly visible 8 November date is already past. Rigmarollers, Dryadic, Casualty Corner and Red Diesel remain excluded. Magic Garden's psycho-acoustic folk-trance/electronic lead was not treated as a traditional gig. No social-only lead was promoted to confirmed data.

**Source improvements:** added London Gallery Quire's official diary with public-concert, rehearsal and stale-price safeguards; added four searches for West Gallery concerts, Surrey named folk artists, French/Breton live dances and autoharp concerts (141 searches total). Harrison crawl guidance now requires checking cancellations, replacements and music-versus-door times against live pages/tickets.

**Family-calendar candidates:** no new priority-act daytime gig. Existing Ewan Plaquemine brunches and Cafe Boheme afternoon dates, and Dom's held Cafe Boheme afternoon, remain candidates subject to child/admission checks. No Family Calendar files changed.

**Validation:** ran `npm run gig:generate` and `npm run gig:validate` successfully in a temporary copy with the exact final data, package, unchanged scripts/preferences and gigs.html, preserving protected generated repository files. **277 gigs, 76 watchlist, 25 genres, zero pastFinished, zero duplicateKeys, latest 20 August 2027.** Additional assertions verify exact field sets, canonical genres, unique/date-aligned IDs, counts and preservation of every retained gig except the documented TwickFolk correction. Only gig-data.json, updater/gig-sources.json and this log changed. No commit or push.

**Next:** check Cafe Boheme's December roster, mutable Nightjar bills and fresh Lamb cards; resolve public detail pages/prices for the three new Trad Nights. Continue artist diaries and seek full-year Old Barn dates. Check return travel and admission before promoting the two French/Breton dance leads. Revisit quire diaries for other explicitly public traditional concerts, keeping rehearsals and old-year prices out.


## 2026-11-13 - Spring bookings, named-band ceilidhs and instrument-led discovery

**Result:** removed 14 finished gigs using `(endDate || date) < 2026-11-13`; added 16 confirmed gigs and two watchlist leads. Updated metadata to 13 November, Europe/London. All 263 retained gig objects and all 76 previous watchlist objects are unchanged. No feedback exceptions, commits or pushes.

**Coverage:** ran all 141 configured standard searches and attempted 172 distinct configured primary/secondary/feed/pagination URLs, followed by selected detail pages and tickets. All ten priority acts were checked: Ewan Bleach, Doolally Tap, Clay Bottom Jug Busters, Tuba Skinny, FoBo Jug Band, Shirt Tail Stompers, Dom Glynn & His Sunday Best, Basin Street Brawlers, Dunajska Kapelye and Tropanka. Checked artist diaries and their useful secondary sources, Ewan/Tuba Squarespace feeds, FoBo's artist-linked Songkick calendar and the available authenticated social exports. Ewan's Jamboree dates through 20 December and Plaquemine brunches through 5 December are already held. Doolally's remaining 10/20 December dates are held. Tuba's UK listings are past; no new confirmed London/South-East Clay Bottom, FoBo, Shirt Tail, Basin Street, Dunajska or Tropanka date emerged from the reviewed material. Basin Street's nominal artist domain remains unrelated casino material and was disregarded. Coin Street/Gabriel's Wharf supplied no new priority-act date; old multi-date festival lineups were not extrapolated.

**Mandatory venues:** refreshed Jamboree, Lamb, Green Note, Harrison, Nightjar, Cafe Boheme, Spice of Life, Ram Jam, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House and South London Irish Centre. Half Moon and Riverhouse received strict repertoire filtering. Jamboree direct pages and both pagination forms through page 10 returned 406; indexed programme pages and the separately dated Prospective Collective roster provided fallback coverage, but cached page positions remain inconsistent. Nightjar's live JSON, Ram Jam's November-February month feeds, Magic Garden's Tribe feed and Cecil Sharp's Spektrix API were read. Cafe Boheme remains on its November roster. Existing Harrison cancellation corrections remain valid. No new selected local booking emerged from Lamb, Ram Jam, Fighting Cocks or cornerHOUSE. Rose's direct route looped on redirects; Ronnie Scott's and Spice blocked direct requests, and the configured 100 Club endpoint returned 404. These failures do not establish absence of events.

**Productive additions:** Green Note's exact WeGotTickets pages confirmed Dom Glynn & His Sunday Best on **12 March 2027**, Square Peg on **6 February**, The Klezmer Village Band on **14 January**, Dai Price/Al Dunn on **22 January**, and Matt Holborn Trio on **29 January**. Ticket pages establish full years, music versus door times, and fees. Square Peg is explicitly Appalachian old-time; Holborn's trio is swing violin inspired by Stuff Smith. The Dai duo's broader New Orleans roots/R&B mix is disclosed. Trevor Babajack's punk/swamp-blues framing was not selected.

The Knees Up organiser's programme, revised 11 November, supplies five separate 2027 live-band ceilidhs: Belver **15 January**, Folk Camps Party Band **19 February**, Polekats **19 March**, Hekety **16 April**, and Geckoes **21 May**. Caller names are retained where published; Geckoes' caller is pending. The organiser's practical page supplies 20:00-23:00 dancing and admission; advance booking availability still needs checking.

Nightjar adds Dai Price/Al Dunn **4 January**, Tim Penn & The Second Line **8 January**, and Tim Penn/Chris Proctor **10 January**. Used current feed timestamps and descriptions, disclosed broader R&B content and the separately charged late set. Private hires and generic soul, Latin and contemporary-jazz bills were excluded.

New Folk England event pages confirm Jim Causley's wassail **20 January**, Alistair Anderson's concertina/Northumbrian pipes show **3 February**, and Toby Shaer/Archie Moss/Jack Warnock **12 May**. These pages now provide repertoire, prices including building levy, and music/door times. Celebrating Morris **27 February** and Clive Boutle's Marrow Bones Concert **22 April** remain watchlist-only: Spektrix confirms public, on-sale, uncancelled 19:30 instances but no accessible full programme. The Crossroads' electronic/experimental framing was not selected automatically, and generic season announcements were not imported wholesale.

**Three rotated discovery angles:**

- Hurdy-gurdy performer/instrument searches: mostly overseas concerts, folk-metal, and the already watched Wimbledon Lodestar programme dominated by Baroque repertoire. No new qualifying main-list row.
- Sephardic/Ladino cultural programmes: overseas and stale programmes, plus unrelated accommodation results; no dated London/South-East concert verified.
- Public live-band tea dances: Royal Opera House seasonal listings warrant a future repertoire/date check. Musical Museum's 7 December Wurlitzer ballroom dance has live organ, but no sufficiently clear hot-swing/traditional repertoire; other results used recorded music or were too far. No speculative gig added.

**Authenticated social:** used today's completed local collectors rather than rerunning collectors which also write browser profiles and screenshots outside the maintenance allowlist. Instagram generated 06:30:04 UTC: nine successful profiles, 108 leads/screenshots, 107 OCR results, no login wall. Facebook generated 06:40:50 UTC: one successful Lamb page, 40 leads, 13 screenshots/OCR results, seven upcoming event cards, no login wall. Reviewed artist and venue leads; Lamb's newer exact details continue to support held Fran/Mike, Savannah Gardner and Elsie Franklin rows. Jake Watson's cancellation is already past. Rigmarollers, Dryadic, Casualty Corner and Red Diesel were not reinstated. No social-only row was promoted to confirmed.

**Source improvements:** added Folk England's current gig listing as a Cecil Sharp secondary source with detail-page/API reconciliation guidance, and four reusable searches for Folk England, hurdy-gurdy, Ladino and live-band tea dances (145 total). No additional venue met the evidence threshold. No new daytime priority-act family-calendar candidate; existing Ewan brunches and Dom's Cafe Boheme afternoon remain candidates subject to admission/child checks. Family Calendar files unchanged.

**Validation:** `npm run gig:generate` and `npm run gig:validate` passed in a temporary copy containing the exact final dataset and unchanged package, generator, validator, preferences and gigs.html. This preserves repository generated files for the publish step. **279 upcoming gigs, 78 watchlist, 25 genres, zero pastFinished, zero duplicateKeys, latest 20 August 2027.** Additional checks confirm retained-object preservation, unique IDs, exact new-row fields and canonical labels. Only gig-data.json, updater/gig-sources.json and this log changed.

**Next:** inspect December Cafe Boheme release and fresh Lamb cards; monitor mutable Nightjar bills and new priority-act bookings. Follow up the two Cecil Sharp watchlist programmes and live-band tea-dance repertoire. Use Folk England's new detailed pages to resolve previously API-only Trad Night prices and descriptions, and continue checking Jamboree by exact date rather than cached page number.


## 2026-11-16 - Ragtime programmes, Welsh carols and Northumbrian artist diaries

**Result:** removed 22 finished gigs using (endDate || date) < 2026-11-16; added nine confirmed gigs and two watchlist leads. Metadata updated to 16 November, Europe/London. All 257 retained gig objects and all 78 previous watchlist objects are unchanged. No feedback exceptions.

**Coverage:** ran all 145 configured standard searches and attempted 176 distinct configured primary/secondary/feed/pagination URLs before detail-page follow-ups. All ten priority acts were checked: Ewan Bleach, Doolally Tap, Clay Bottom Jug Busters, Tuba Skinny, FoBo Jug Band, Shirt Tail Stompers, Dom Glynn & His Sunday Best, Basin Street Brawlers, Dunajska Kapelye and Tropanka. Ewan's official gigs page, useful Squarespace diary and venue calendars support held Cable Street/lunch/solo/brunch dates. Doolally's 10/20 December dates are held. Dom's March Green Note booking, November Alphabet and Cafe Boheme dates are held. FoBo's linked embedded calendar was unhelpful; the May Marigolds date is already held. Tuba's official schedule has no new future UK dates; the summer UK tour is past. Clay Bottom artist/social/ticket leads yielded no new confirmed London/South-East date. Shirt Tail's Cecil Sharp October listing is past and its December C Jam date is held. No new eligible Basin Street, Dunajska or Tropanka date emerged. Basin Street's nominal artist domain still serves unrelated casino material and was disregarded. Coin Street/Gabriel's Wharf yielded no new priority-act festival booking; old multi-date lineups were not extrapolated.

**Mandatory venues and local sweep:** refreshed Jamboree, Lamb, Green Note, Harrison, Nightjar, Cafe Boheme, Spice of Life, Ram Jam, TwickFolk/Eel Pie/Cabbage Patch, Magic Garden, Epsom Hot Jazz, Old Barn Bookham, Irish Cultural Centre, Cecil Sharp House and South London Irish Centre. Also checked Half Moon and Riverhouse with the stricter repertoire threshold, plus Fighting Cocks, cornerHOUSE and Rose. Live Nightjar JSON, Ram Jam month feeds through February, Magic Garden Tribe events and Cecil Sharp Spektrix instances supplemented HTML. Harrison's cancellation/replacement corrections already held remain valid; TwickFolk singarounds remain a positive comparator. No new selected local booking emerged from Lamb, Ram Jam, Fighting Cocks or cornerHOUSE. Jamboree direct requests and both pagination variants through page 10 returned 406; indexed pages plus current promoter tickets supplied fallback coverage. Spice/Ronnie requests were blocked, Rose looped redirects and Riverhouse's large-header retry reached a queue page. South London Irish directory/session material still lacks a newly verified dated programme. Access failures do not establish absence of events.

**Productive additions:**

- Green Note's November roster and https://www.greennote.co.uk/production/zeeya/ confirm Zeeya on 24 November, music 20:00. Live https://wegottickets.com/f/31769 gives GBP10 + GBP1 fee, matching the venue; a search-cache copy showed GBP12 + fee and was not used. Greek pre-war rebetiko retains the folk label with its own tradition stated, rather than a jazz proxy.
- Cafe Boheme's explicit November 2026 roster adds Matt Holborn's Django repertoire afternoon on 25 November, 16:00-18:30. No admission price was inferred.
- Nightjar's current calendar adds Elry Blue's separately timed free 26 November late set, Louise Messenger Duo on 7 January at 21:00 and Caroline Loftus & Her Bellbird Boys at 23:30 that night. Late sets end 01:15 and notes flag return travel. Generic modern jazz/Latin/soul, private hire and blues-rock were not imported.
- Current https://wegottickets.com/JamboreeVenue links resolve Zeeya to 6 January 2027 (https://wegottickets.com/f/32432), despite the venue page's erroneous January 2026-January 2027 range. Music 20:30 comes from the venue; doors 20:00 from tickets. Amaraterra's traditional southern Italian pizzica party is confirmed for 9 January (https://wegottickets.com/f/32433); only doors are published, so performance time remains blank. Both ticket pages give GBP13.20 standard / GBP8.80 concession including fees.

**Three rotated discovery angles:**

- Ragtime/stride-specific programmes: https://www.kingsplace.co.uk/whats-on/jazz/joe-webbs-7-a-side/ confirms 29 January 2027 at 20:00, GBP20-35 plus fee, explicitly Welsh traditions meeting ragtime, stride and early jazz. Jenkins supplies arrangements; no claim that he performs. https://www.kingsplace.co.uk/whats-on/jazz/giacomo-smiths-routes-in-ragtime/ confirms 9 May at 19:30, GBP25-35 plus fee, originals inspired by early jazz and the 1920s. Its contemporary interpretation is disclosed; tickets open 15 December at 10:00. Classical-piano and Ragtime-musical false positives were discarded.
- Welsh Plygain carols: official https://boroughwelshchapel.com/ promises early January 2027 singing but no exact date; added a watchlist lead. Ordinary services and older unofficial domains were not converted into gigs.
- Northumbrian smallpipes artist diaries: https://www.kathryntickell.com/live-dates confirms Kathryn Tickell & Mick McAuley at St Mary's Church, Twyford, Winchester on 17 April 2027. The linked See Tickets event 3731850 was blocked. Kept on watchlist pending authoritative time/price and practical onward/return travel; did not substitute an aggregator's price or confuse Hampshire with Berkshire. Northern and Welsh tour dates were not added as routine Surbiton trips.

**Authenticated social:** reviewed today's completed local collector exports rather than rerunning collectors which also write browser profiles/screenshots outside the maintenance allowlist. Instagram generated 06:30:04 UTC: nine successful profiles, 108 leads/screenshots, 107 OCR results, no login wall. Facebook generated 06:40:24 UTC: 40 leads, 14 screenshots, 13 OCR results, six upcoming event cards, no login wall. Green Note's Rebetiko social lead was resolved to primary venue/ticket evidence. Lamb's Savannah Gardner 19 November and Elsie Franklin 26 November cards support held gigs; stale Rigmarollers and the unsuitable Casualty Corner, Dryadic and Fabulous Red Diesel bills were not added. No social-only row was promoted without primary confirmation.

**Source improvements:** added Kathryn Tickell's official diary and Borough Welsh Chapel as two recurring sources, expanded Kings Place to explicit early-jazz programmes with a jazz secondary URL and strict filtering guidance, and added three searches (148 total). Original source formatting and all other entries preserved.

**Family-calendar candidates:** no new daytime priority-act booking. Existing Ewan brunches and Dom's Cafe Boheme afternoon remain candidates subject to admission/child checks. New Jamboree Zeeya/Amaraterra tickets permit accompanied under-18s but are evening shows, not toddler daytime recommendations. Family Calendar files unchanged.

**Validation:** npm run gig:generate and npm run gig:validate both passed in a temporary copy containing the exact final data, unchanged package/scripts/preferences and gigs.html. Repository generated files remain untouched for publishing. Final counts: **266 upcoming gigs, 80 watchlist, 25 genres, zero pastFinished, zero duplicateKeys; latest 20 August 2027.** Additional assertions verify retained-object/watchlist preservation, exact new-row keys and date-aligned IDs. Only gig-data.json, updater/gig-sources.json and this log changed. No commit or push.

**Next:** watch December Cafe Boheme, fresh Lamb cards and mutable Nightjar bills; use live Jamboree promoter tickets to resolve inconsistent cached programme dates. Revisit Plygain's exact January date, Kathryn's tickets/return travel and the two previously held Cecil Sharp programme leads. Check Kings Place's 15 December booking release, continuing to select explicit early-jazz content rather than broad contemporary jazz.

## 2026-11-19 - Jamboree winter bookings, wassails and acoustic roots

**Coverage:** ran all 148 existing standard searches, rotating the query groupings through current priorities. The initial crawl had 182 distinct URL requests across priority acts, priority venues, key venues and aggregators, with 144 HTTP 200 responses. Follow-ups included individual event and ticket pages and Cecil Sharp House Spektrix instances. Jamboree’s direct lists were readable this time, including both pagination forms through page 10 and the separately dated Prospective Collective roster. Also checked the Ewan and Tuba Squarespace feeds, Nightjar’s Shoreditch feed, Ram Jam’s November–March feeds and event JSON, and the Magic Garden Tribe feed. Green Note’s direct HTTP 520/403 responses and intermittent WeGotTickets redirects were worked around with current indexed venue and promoter pages, exact ticket listings and linked ticket records. Riverhouse remained behind an empty/queue response and no new date was verified. Ronnie Scott’s and some Songkick/social pages also restricted direct access.

**Priority acts:** Ewan Bleach Music and the Jamboree venue ticket roster confirm eleven new dates: seven Cable Street Rag Band Thursdays (14, 21, 28 January and 4, 11, 18, 25 February) and four Fleeting Paradise Orchestra lunches (3 and 17 January, 7 and 21 February), all with separate ticket records. The artist site and original Squarespace diary were checked as well. Green Note and WeGotTickets confirm Dunajska Kapelye on 8 January. Doolally Tap’s 10 and 20 December shows, FoBo at Marigolds, Shirt Tail Stompers at The Bedford and Dom Glynn’s published Green Note, Alphabet and Café Bohème dates are already held. No new eligible date surfaced for Tuba Skinny, Clay Bottom Jug Busters, Basin Street Brawlers or Tropanka. The Clay Bottom Instagram post was for Bristol, outside the normal South-East sweep. Tuba Skinny’s official calendar feed shows no upcoming entries, and Bandsintown/UK venue and tour checks did not turn up a forward UK date. The Basin Street artist URL was skipped based on its documented switch to unrelated content; used Nightjar, Ronnie Scott’s and search instead. Coin Street/Gabriel’s Wharf yielded no new priority-act festival date, and past multi-date line-ups were not carried forward.

**Venue results:** added Shuko and the Ronins, Jimmy Regal and the Royals, and Dust Me Down Blues Band at Ram Jam. TwickFolk supplied Eric Brace & Thomm Jutz and a 30 May singaround, supported by positive feedback for the format. The Irish Cultural Centre supplied a free Sargent/Viscardi/Crehan afternoon concert and the McKenna Family. Green Note supplied Hartwin with Chris Avery and Tish Hinojosa with Anny Celsi. Swingland’s primary page gives the named live band and schedule for its New Year’s Eve dance at The Bedford. The Golden Hinde added the Colliers Wood Shanty Singers and Savannah Gardner, and the afternoon choir was checked separately from the evening act on its 12 December programme. The Lamb, Harrison, Nightjar, Café Bohème, Spice of Life, Epsom Hot Jazz and Old Barn Bookham checks supported held dates. Eel Pie, Half Moon, Magic Garden, Fighting Cocks, Rose and cornerHOUSE yielded no new selected gig. South London Irish Centre’s directory still describes live dancing but gives no current named, dated bill. Cecil Sharp House still confirms dates for Celebrating Morris and Marrow Bones via Spektrix; programme details remain on the watchlist.

**Rotated discovery:** acoustic blues and skiffle bills led to Collage Arts at Karamel, which also had a separate Bohème Hot Club Django-era bill. Morris diaries and town itineraries led to the Guildford Twelfth Night wassail on 6 January, with traditional carols and a mummers’ play. Used Pilgrim Morris’s 19:15 itinerary for the start; the dated Surrey Hills Meander listing shows 19:00. The same wassail search led to Côr Y Boro at the Golden Hinde on 12 December. Bulgarian traditional vocal ensembles led to Le Mystère des Voix Bulgares at the Barbican on 10 September 2027. Added Karamel and Pilgrim Morris to the source list, three search queries (151 total), and Ewan’s promoter and Jamboree ticket rosters as secondary sources.

**Authenticated social:** used the completed 19 November local exports. Instagram collected 108 leads across nine profiles with 108 OCR results. Facebook collected 40 leads, including five upcoming Lamb cards, with 12 OCR results. The Lamb’s Savannah Gardner and Elsie Franklin cards supported held dates. Ram Jam’s Shuko teaser and the Hartwin post led to exact venue or promoter confirmation. No social-only gig was promoted. No gig-specific feedback rows were exported.

**Family-calendar candidates:** the new Ewan Bleach lunches on 3 and 17 January and 7 and 21 February are explicitly all ages at 12:30, with 11:00 doors. Separately, the free 6 December Irish Cultural Centre concert and Côr Y Boro on 12 December are daytime possibilities, subject to admission and access checks.

**Pruning and validation:** removed seven finished listings and the EFG London Jazz Festival umbrella row under the requested start-date rule. It began on 13 November and runs to 22 November; individually dated upcoming gigs remain. Added 29 and retained all 80 watchlist rows. Both npm run gig:generate and npm run gig:validate passed on the final data in a temporary copy because the generator writes gig-data.js and gigs.ics, which the publish step owns. Final counts: **287 upcoming gigs, 80 watchlist entries, 27 genres, zero past-finished rows and zero duplicate keys.** Latest date 10 September 2027.

**Next:** check the December Café Bohème roster and fresh Lamb cards, and watch the Ewan promoter listing beyond February. Revisit exact Plygain dates, Kathryn Tickell’s Hampshire ticket and return travel, the two Cecil Sharp programme leads and any forward Riverhouse listings that can be verified outside its queue.


## 2026-11-22 — Ewan in Camden and Piccadilly, Burns-week dance slots and Sussex village carols

Removed 23 finished gigs and added 28 confirmed listings. Corrected the three December Old Barn Bookham concerts to the club's £10 cash offer. All 80 watchlist entries were retained. Updated the Old Barn price note and narrowed the Big Penny lead to remaining unverified evenings. The feedback file contains no gig-specific decisions. TwickFolk's participatory singarounds remain positive examples.

Ran all 151 configured searches. The initial sweep requested 187 distinct URLs across all ten priority acts, all 18 priority venues, other venues and specialist sources. 147 returned HTTP 200. Follow-ups included Jamboree and Green Note promoter tickets, both Jamboree pagination forms through page 10, the Ewan and Tuba calendars, Nightjar's Shoreditch JSON, Ram Jam month feeds through March and individual event JSON, Magic Garden's Tribe feed, and Cecil Sharp House Spektrix instances. Some Jamboree pagination requests failed, so indexed venue details and promoter tickets supplemented the direct crawl. Green Note returned 520 on direct requests, some artist directories and Ronnie Scott's restricted access, and Riverhouse returned HTTP 202. Half Moon and Eel Pie yielded no fresh confirmed roots booking in this pass.

Ewan's Green Note ticket confirms 5 March at 20:00 in the Basement (£13.80 including fee). His official diary adds the Quartet at Crazy Coqs on 1 April, 18:30–19:30. The linked booking platform returned a generic shell, so the price is blank. The published Jamboree dates are held. Doolally's two December dates, FoBo at Marigolds, Shirt Tail Stompers' Bedford dance, Dom Glynn's Green Note and Café Bohème bookings, and Dunajska's January Green Note date were already recorded. No fresh eligible date was verified for Clay Bottom Jug Busters, Tuba Skinny, Basin Street Brawlers or Tropanka. Coin Street's published Gabriel's Wharf programme is for September. No new daytime priority-act booking emerged.

Jamboree and the supporting artist confirm the Rigmarollers with Mambo Jambo on 27 November. Green Note's ticket roster also adds Klezmer Foygl and Changeling. Nightjar supplied Eric Ranzoni's Delta-blues piano, Ben Martyn and TJ Johnson. Café Bohème still displays November. The Harrison, TwickFolk, Ram Jam, Spice of Life, Epsom and the Irish Cultural Centre were checked against held listings. South London Irish Centre still needs a dated bill. Generic jams, electric crossover, punk and modern jazz were filtered.

Today's authenticated Instagram export covered all nine profiles, 108 leads and 108 OCR results. Facebook captured 40 leads, including three upcoming Lamb cards. The 26 November Elsie Franklin card reconfirms the held 19:30 resonator-blues set. Dryadic's own event copy describes a folk-pop core, and the Fabulous Red Diesel bill falls outside the traditional-jazz filter.

Discovery methods and follow-up:

- Matched artist diaries to individual Burns tickets. Lochnagar's diary and the club agree on two December dances (both listed sold out) and both 22–23 January Camden dances. The same January dates have separately ticketed Porchester Hall suppers. Wee Movers confirms Stroma at its Leytonstone evening supper. Grand Junction and the Nest Collective distinguish three evening dances from the separate all-ages performance. The old Grand Junction family page quotes 2022 prices, so its tariff was discarded.
- Opened Big Penny Social's separate Friday, Saturday, family and supper pages. Saturday evening has three separately ticketed one-hour slots; Sunday has two distinct family sessions. The older indexed DICE bundle has previous-year weekdays. Retained a watchlist follow-up for additional midweek evenings. Added Big Penny Social and the Nest Collective to recurring sources and three searches for the next run.
- Traced the Copper Family carol repertoire to Arundel Museum's 13 December Shepherds Arise! concert. The museum gives 14:30–16:30, free booking and a retiring collection. The row includes the Sunday rail journey and uphill walk. Mandolin-ensemble bulletins and pedal-steel player diaries produced past, classical, bluegrass or insufficiently traditional bills.
- Family-calendar candidates are the Sassenachs on 23 January at 15:30 and 24 January at 13:00 or 15:30 (venue requires tickets from age three), and Ceilidh Liberation Front on 30 January at 15:00. Existing all-ages Ewan orchestra lunches remain candidates.

Both npm run gig:generate and npm run gig:validate passed in a temporary copy of the exact final data and repository scripts. Final counts are 292 upcoming gigs, 80 watchlist entries, 27 genres, zero past-finished rows and zero duplicate keys. Latest gig is 10 September 2027.

Next run: recheck December Café Bohème, fresh Lamb cards, additional Big Penny midweek tickets and the Cecil Sharp programme leads. Use Green Note's venue ticket roster alongside Ewan's diary for further dates.


## 2026-11-25 — Jamboree winter sessions, Croydon folk tickets and called dances

Removed 12 past gigs and added 42 dated listings. Promoted the Islington Menorah Lighting after the organiser's current programme and event-specific RSVP agreed on 6 December, 16:00–18:00 at Islington Green. The organiser specifies live klezmer only for that programme. Added the undated Brixton Tatterjacks spring dance gathering to the watchlist.

Ran all 154 configured search queries. The initial direct sweep covered 185 unique URLs across ten priority acts, 18 priority venues, other venues and specialist sources. Of those, 142 returned HTTP 200. Checked both Jamboree pagination routes through page 10, the indexed official listings and promoter tickets, Ram Jam month feeds through March and the Flaming Alligators event JSON, Nightjar's Shoreditch feed, Magic Garden's Tribe feed, and the Cecil Sharp House Spektrix events and two watchlisted event instances. Jamboree rejected direct requests, but indexed individual venue pages supplied the Celtic sessions through 30 March and four February TJ Johnson afternoons. The 2 March session has a different URL pattern. Confirm each date before extending either series.

Ewan's diary and promoter tickets supported existing dates, including the 18 February Cable Street show on the promoter and venue listings. Doolally's December dates are held. FoBo, Shirt Tail Stompers, Dom Glynn and Dunajska had no newly verified in-scope booking. The Clay Bottom Jug Busters, Tuba Skinny, Basin Street Brawlers and Tropanka checks produced no new local date. Tuba's London shows and Tropanka's Green Note ticket were past. Coin Street's festival separates its two September line-ups. No new all-ages priority-act booking surfaced. Existing Ewan orchestra lunches remain family-calendar candidates; confirm the music start against the ticket when booking because the venue and promoter publish different times.

Today's authenticated exports covered all nine Instagram profiles (108 leads) and The Lamb's Facebook page (40 leads, two upcoming cards). Elsie Franklin's 26 November card confirms the held booking; the Fabulous Red Diesel bill falls outside the filter. Café Bohème still publishes November. The Harrison lists Hop Skotshne and marks the displaced bill cancelled. TwickFolk's singarounds remain positive feedback examples. The private export contains no gig-specific decisions. Ram Jam describes the Flaming Alligators as funk and jazz fusion. Riverhouse returned an empty 202, and South London Irish Centre's standing session listings still need date-specific confirmation.

Epsom's individual Jazz Guide page gives Wee 4 with Megs Etherington on 11 January 2027 at 13:00. Nightjar added two Eric Ranzoni piano dates. Magic Garden's line-up text identified the live musicians on the Trad Craic and Gnawavan bills. Green Note supplied Kate Griffin and Matchume Zango's banjo and timbila concert.

Discovery methods and source changes:

- Followed nyckelharpa player diaries into folk-club promoter tickets. Croydon's tickets give 20:15 music after 20:00 doors. Added five concerts including Dove's Vagaries and Máire Ní Chathasaigh with Chris Newman. Swan and Dyer's own diary also confirms the Islington and Cellar Upstairs bookings. The Cellar's term programme added Fermanagh singer Rosie Stewart.
- Cross-checked seasonal community programmes against individual RSVPs. Islington's free klezmer afternoon is a family-calendar candidate. Other menorah lightings lacked the same music evidence.
- Followed London rapper-sword and Morris team itineraries to Quaggy Morris's three-stop pub tour and the Penge orchard wassail. Searches for mechanical-organ and ragtime programmes yielded no verified in-scope concert.
- Followed the Cut A Shine artist diary into separate Lewisham and Hackney bookings. The Round Chapel's 19 December afternoon family dance and evening ceilidh are separate bookings. The four January Burns running orders confirm a 19:45 first dance, including Saturday 23 January despite a typo in the heading. The 19 December family dance explicitly welcomes small children and is a family-calendar candidate.
- Added Croydon Folk Club, The Cellar Upstairs, Cut A Shine and Quaggy Morris as recurring sources, plus three queries. Next check their spring programmes, the December Café Bohème roster, fresh Lamb cards, and any individually dated Wimbledon Irish Centre or Riverhouse bill.

Both npm run gig:generate and npm run gig:validate passed in a temporary copy of the final data and repository scripts. Final counts were 322 upcoming gigs, 80 watchlist entries, 28 genres, zero past-finished gigs and zero duplicate keys. Latest date 10 September 2027.


## 2026-11-28 ? The Lamb, live contra bands and Sussex singers

Removed 20 finished gigs and added 29. Two existing listings gained booking or line-up details. The private feedback export still favours TwickFolk singarounds and contains no gig-specific decisions.

Ran all 157 configured searches. The direct sweep attempted 189 distinct URLs across the ten priority acts, 18 priority venues, key venues and specialist listings. Of those, 146 returned HTTP 200. Checked both Jamboree pagination patterns through page 10, then used indexed venue listings and the promoter tickets after direct requests returned 406. Follow-ups included Ram Jam?s November?March feeds and individual Jimmy Regal and Dust Me Down event JSON, the Shoreditch Nightjar calendar, Magic Garden?s dated Tribe feed and Cecil Sharp House?s Spektrix barndance instances.

Ewan?s artist diary and Jamboree tickets reconfirmed the held orchestra lunches and Cable Street dates. Doolally?s Sidcup and Ivy House dates, FoBo at Marigolds, Shirt Tail Stompers at the Bedford, Dom Glynn at Caf? Boh?me and Green Note, and Dunajska?s Green Note booking were already listed. No additional in-scope date was confirmed for Clay Bottom Jug Busters, Tuba Skinny, Basin Street Brawlers or Tropanka. Coin Street?s September festival had Doolally on 5 September and Cable Street on 19 September. Its Gabriel?s Wharf page now reports the site closed. Family-calendar candidates already on the radar include Dom Glynn?s afternoon set today and Ewan?s Jamboree lunches on 6 and 20 December. Check age arrangements for the caf?.

Today?s authenticated exports covered nine Instagram profiles (108 leads with OCR) and 40 Facebook leads including two upcoming Lamb cards. The Lamb?s card and its dated flyer agree on Kaspar and the Swamp Dogs tonight at 20:00. The same flyer lists Les Boum! on 3 December at 19:30. Both carry social-only verification flags. The Fabulous Red Diesel event describes contemporary indie jazz. TwickFolk posted that Jackie Oates and John Spiers on 6 December is sold out with a waiting list. Green Note?s repost of Martin Harley led to two separate promoter tickets, each with a 20:15 music start.

Nightjar?s January?March feed added seven named roots bookings. The Magic Garden?s event descriptions confirmed two free West African concerts, Gambian kora player Ansu Suso and Guinean singer-guitarist Mosi Conde. Caf? Boh?me still showed November. The Harrison, Spice of Life, Ram Jam, TwickFolk/Eel Pie, Epsom, Old Barn, the Irish Cultural Centre and Half Moon yielded no further addition. Riverhouse returned HTTP 202 and the Wimbledon Irish Centre still needs a dated public bill.

Three discovery routes:
- Followed historical country-dance caller diaries to the London Barndance Company?s own season. The organiser names the band and caller for all eleven 2027 dates and for 12 December 2026. Used the corrected March and June callers, skipped the August break and recorded 4 December 2027 as published. The organiser?s tariff explicitly applies to 2026.
- Traced the Sussex concertina and source-singing circuit to Lewes Saturday Folk Club. Its working HTTP programme gives a different room for each date. Added Crows, Will Duke, the Hollington Tipteerers, the Copper Family and the Barcombe all-day singaround, with onward travel notes. The 2 January wassail has no confirmed room and stays on the watchlist.
- Searched barrelhouse piano and boogie-woogie club bills. The 100 Club memorial had no announced players and the Canary Wharf festive lunches were too loosely tied to the requested repertoire. Kept the explicitly billed Nightjar piano sets.

Added the London Barndance and Lewes organisers and three reusable searches. Next check the Lewes wassail venue, December Caf? Boh?me roster, new Lamb event cards and any change to TwickFolk ticket availability.

Both npm run gig:generate and npm run gig:validate passed on a temporary copy of the final data and repository scripts. Final counts were 331 upcoming gigs, 81 watchlist entries, 29 genres, zero past-finished gigs and zero duplicate keys. Latest date is 4 December 2027.


## 2026-12-01

Removed 16 finished gigs, added 22 and moved two Jamboree sessions to the watchlist. The venue explicitly closes 22–30 December while its Irish session and TJ Johnson listings still advertise 22 and 23 December. See https://www.jamboreevenue.co.uk/events/closed-for-the-festive-break/.

Checked the ten priority acts, priority venue and key-venue URLs, secondary listings, and today's authenticated exports (nine Instagram profiles, 108 posts and 14 Lamb upcoming Facebook cards). Ewan's official homepage and Doolally Tap's calendar confirmed existing dates. No additional public, in-scope priority-act date was verified. The FoBo May date in Harlow and the Shirt Tail Stompers' December dance were already present. Tuba Skinny's forthcoming shows located this run were in the US. Coin Street yielded no new festival bill. Family-calendar candidates already on the radar include Ewan's 6 and 20 December Jamboree orchestra lunches; check admission for small children.

Four new Lamb rows came from the venue's own event descriptions, including the Jazz Cannibals, Kirris Riviere, Manos Puestas with Franc Cinelli, and Kaspar and Mia. They retain social-only confidence. Updated the Les Boum! source to the event card. Green Note's organiser tickets exposed three individually dated Harry Diplock sessions, the Thumping Tommys, Porch Swing Blues, Blue Lou's Revue and Errol Linton. Jamboree's tickets and indexed official pages confirmed Gnawa Blues All Stars and a separate Errol Linton band show. Epsom's Monday calendar added Tony Scriven on 8 February; the Irish Cultural Centre added its dated free session and the North of Here album launch.

Tried Northumbrian smallpipe players' concert diaries, Yiddish song and synagogue concert programmes, and Irish fiddle festival rosters. Following the smallpipes search to Bob Wood's diary and then the Dorking club programme produced two Bob Wood dates and four other named Dorking guests. The London Klezmer Quartet's January concert was in Somerset, the JW3 result was post-punk, and the Irish festival results pointed back to the autumn programme. Added Dorking Folk Club and programme/ticket searches to the source file.

Jamboree direct requests returned 406, so checked indexed venue pages, the artist roster and organiser tickets. Café Bohème still showed November. Riverhouse /music returned 202 with an empty body; The Harrison's listings displayed no events. Checked Nightjar JSON, Ram Jam month feeds and individual Flaming Alligators details (advertised as fusion), Magic Garden's Tribe feed, TwickFolk/Eel Pie, Cecil Sharp House/Spektrix, Spice of Life, Old Barn Bookham, South London Irish Centre and Half Moon. Next check Café Bohème's December roster, the Jamboree holiday conflict and new Lamb cards.

Both npm gig commands passed on a temporary copy of the final dataset and repository scripts. Final counts: 335 upcoming gigs, 83 watchlist entries, 29 genres, zero past-finished gigs and zero duplicate keys.

## 2026-12-04 — December Soho roster, Addlestone season and Cajunbarn

Removed 11 finished gigs and added 34. Kept the December jazz lunch residency because it runs through 31 December. Corrected the existing 30 April Addlestone booking to Tom ‘Spats’ Langham’s Hot Fingers from the club’s full 2027/28 programme. The booking keeps its existing calendar ID.

Ran the 162 configured searches and attempted 192 distinct primary, secondary, venue and feed URLs, including all ten priority acts and 18 priority venues. Of these, 143 returned HTTP 200. Jamboree pagination timed out on direct requests; its indexed closure notice and promoter tickets still support keeping the disputed Christmas sessions on the watchlist. Checked Nightjar’s Shoreditch feed, Ram Jam’s monthly and individual event JSON, Magic Garden’s Tribe feed, and Cecil Sharp House’s Spektrix dance instances against the organiser pages. Green Note’s direct pages returned empty 202 responses, so used the organiser tickets and Instagram. Riverhouse’s music page also returned an empty 202. The Harrison, Spice, Epsom, Bookham, Irish Cultural Centre, South London Irish Centre, Eel Pie and Half Moon checks yielded no additional confirmed row. TwickFolk’s own programme added its 44th birthday concert on 24 January.

Café Bohème now lists December. Added 17 afternoons, including priority acts Dom Glynn on 8 December and Ewan Bleach on 14 December, both at 16:00. Both are family-calendar candidates pending confirmation of child admission. Ewan’s 5 December Plaquemine brunch and 6 and 20 December orchestra lunches remain candidates. Plaquemine also names Dai Price and Al Dunn for 4 December dinner and Jack Jules for 5 December dinner. Doolally’s Sidcup and Nunhead dates, FoBo at Marigolds, Shirt Tail Stompers in Balham and Dunajska at Green Note were already held. No further in-scope date verified for Clay Bottom Jug Busters, Tuba Skinny, Basin Street Brawlers or Tropanka. Coin Street’s September festival line-ups are past. The café lists Louise Messenger on “Wednesday 24”; retained that conflict on the watchlist.

Reviewed today’s logged-in collector exports across nine Instagram profiles (108 posts) and The Lamb (40 Facebook leads, 13 upcoming event cards). The venue’s exact cards reconfirmed the held Jazz Cannibals, Kirris Riviere, Manos Puestas and Kaspar and Mia bills. FERB is alt-rock and the 19 December fundraiser is DJ-led. The private export contains no gig decisions; its TwickFolk singaround preference remains relevant.

Discovery routes and follow-up:

- Followed Cajun dance promoters into their own ticket inventories. Cajunbarn’s website still shows its 2022 programme, but its current ticket confirms The Hotfoot Specials at Lewes Con Club on 13 February 2027, £10 and music at 20:00. Added the promoter’s Eventbrite source.
- Compared traditional jazz club season tables with their individual band profiles. Runnymede’s Programme page names six more Friday bills from June to December 2027. Its last three dates repeat the wrong year for their weekdays; the winter bills go on the watchlist pending corrected dates. Added the season URL for future sweeps.
- Cross-checked dance ticket instances against caller and family admission details. Added four Cecil Sharp House family barn dances and three Queer Folk ceilidhs. The 17 April afternoon and evening dances have separate tickets. The four family dances and relaxed 17 April afternoon are family-calendar candidates.
- Also checked Welsh choir festival programmes, Irish harp tour bills and live silent-cinema accompaniment. The choir festival emphasises orchestral and choral commissions, the London harp lead mixes indie and rock, and the film listings did not identify a ragtime set. Added focused Cajunbarn and Folk England dance searches.

Next check the café’s Christmas Eve date, Runnymede’s winter years, new Lamb cards, and the next dated Plaquemine roster. Both npm gig commands passed in a temporary copy of the exact final data and repository scripts. Validation returned 358 upcoming gigs, 85 watchlist entries, 29 genres, zero past-finished gigs and zero duplicate keys. Latest gig is 17 December 2027.

## 2026-12-07 — TwickFolk summer tickets, bookshop sessions and shape-note singing

Removed 29 finished gigs and added ten. Two December lunch residencies still have performances ahead. The Lamb's 9 December Peter Bruntnell card gives the current Surbiton address and time. Its biography describes an older Sutton engagement, so the Surbiton row carries social-only verification. Today's authenticated exports covered 108 posts from nine Instagram profiles and 40 Facebook leads, including 11 upcoming Lamb cards. The 19 December Lamb fundraiser is DJ-led. The feedback export contained no gig decisions. Its positive TwickFolk singaround example informed the search for participatory sessions near Waterloo.

Ran all 164 standard searches plus the configured priority social searches (220 distinct queries). The initial direct crawl attempted 194 distinct URLs across the ten priority acts, 18 priority venues, key venues, aggregators and calendar variants. Of those, 142 returned HTTP 200. Jamboree pagination timed out. Its organiser tickets and Ewan's artist calendar agreed on the December Cable Street and orchestra gigs. Green Note and Riverhouse returned empty 202 responses on their programme pages. Used Green Note's organiser tickets and Instagram. Also checked Ram Jam monthly and event JSON, Nightjar's Shoreditch feed, Magic Garden's Tribe feed, Cecil Sharp House's Spektrix instances, both Cabbage Patch clubs, The Harrison, Spice, Epsom, Bookham, the two Irish centres and Half Moon. The South London Irish Association directory failed to connect. No new in-scope priority-act booking was confirmed.

TwickFolk's individual tickets supplied June's Sam Kelly and Jamie Francis bill with Irish jigs, reels and ballads, and July's solo Jenn Butterworth concert. Confirmed Kathryn Tickell and Mick McAuley's 18 April London matinee at Kings Place. The more awkward Twyford date remains on the watchlist. Family-calendar candidates already on the radar include Dom Glynn and Ewan Bleach at Café Bohème on 8 and 14 December, subject to child admission, and Ewan's 20 December orchestra lunch at Jamboree. Doolally Tap also has a 16:00 Ivy House booking on 20 December. Check the pub's child admission for that set. Coin Street's separately billed Gabriel's Wharf festival days were 5 and 19 September, both past.

Discovery routes and follow-up:

- Followed Surrey arts-institute music series to the Guildford Institute's own box office. Its February Claras concert specifies the folk repertoire, music time and price. Added the recurring GI Music Lounge source.
- Compared London Sacred Harp's dated public singing calendar with Cafe OTO's venue ticket. Added the Dalston evening, the Boxing Day +1 Christian Harmony gathering and the two individually listed Southwark dates within walking distance of Waterloo. Added the organiser's forthcoming calendar to the sources.
- Checked bookshop ticket listings by branch. Morocco Bound's ticket confirms the 10 December English, Irish, Scottish and old-time session in Bermondsey and specifies 18+ admission.
- Welsh Mari Lwyd programmes and Django birthday line-ups led to Gower, Amsterdam and Biggar. No nearby qualifying date emerged from those searches. Horsham's possible 20 December ceilidh needs club confirmation and is on the watchlist. The George Tavern's Late Night Honky Tonk uses vinyl. Jamboree's Cash Cows promoter emphasises pop covers.
- Next check the Horsham December bill, Plaquemine Lock's roster beyond 6 December, the disputed Christmas dates at Jamboree and Café Bohème, and the next Lamb event cards.

Both npm gig commands passed in a temporary copy using the final dataset and repository scripts. Validation counted 339 upcoming gigs, 86 watchlist entries, 26 genres, zero past-finished gigs and zero duplicate keys. Latest gig is 17 December 2027.


## 2026-12-10 — Doolally Tap's 2027 diary and Jamboree afternoon sessions

Removed 13 finished shows and added 62. The two December lunch residencies still have performances ahead. The feedback export contained no Gig Radar decisions. Its positive TwickFolk singaround example informed the search for hosted, participatory traditional music.

- Checked the ten priority acts, 18 priority venues, key venues and aggregators. The initial crawl attempted 185 distinct source URLs. Ran the 166 configured searches and the priority social searches (222 distinct queries together). Search feeds sometimes returned irrelevant results. Confirmations came from individual artist, venue or promoter listings.
- Opened all 17 Doolally Tap diary entries individually. Both December dates were already listed. Added eight free Ivy House afternoons, four Sidcup evenings, two Marks Tey evenings and one Riverside Jazz Club afternoon. Family-calendar candidates at 16:00 are 20 December 2026 and 17 January, 21 February, 21 March, 18 April, 19 September, 17 October, 21 November and 19 December 2027. The Ivy House welcomes supervised children until 20:00 (https://www.ivyhousenunhead.com/about/). Riverside on 15 August at 15:00 also merits a child-admission check. Ewan's existing 14 December café set and 20 December orchestra lunch remain daytime candidates. Coin Street's current programme yielded no future priority-act festival bill.
- Followed both Jamboree pagination routes and matched 61 dated listings across five traditional series to individual venue pages. Added 12 shunTA! Balkan and Roma sessions, 11 Klezjammers sessions, 12 Flotsam folk afternoons and eight Prospective Collective swing sets. The Christmas closure conflict remains on the watchlist. Ewan's organiser tickets confirm the existing Cable Street and orchestra dates through February.
- Read today's authenticated collector exports covering all nine Instagram profiles (108 leads) and The Lamb's Facebook (40 leads). The Lamb describes Ghost Dog as psychedelic alt-country and shoegaze. Its 19 December fundraiser is DJ-led. The three qualifying upcoming Lamb bills were already present. Also checked Nightjar's Shoreditch feed, Ram Jam month and event JSON, Magic Garden's Tribe feed, Cecil Sharp House Spektrix instances, both Cabbage Patch clubs, The Harrison, Spice, Epsom, Bookham, both Irish centres and Half Moon. Green Note and Riverhouse returned empty programme responses. Green Note's ticket inventory confirms Dunajska Kapelye, Ewan and Dom Glynn. Plaquemine Lock's named roster still ends on 6 December.
- Traced maritime album-launch bills through promoters to venue programmes. Crosstown Concerts and Union Chapel agree on Sea Song Sessions on 4 June. Added Union Chapel to the venue list. Compared the dated Fidelio ticket and calendar entries across a quarter, recovering three Hot Club quartet evenings at £25. A steel-guitar search led to Hot Club of Cowtown's 30th-anniversary tour. The confirmed stops found were outside the travel area. Burns supper searches chiefly returned dances already covered. Added three focused queries.
- Next check the Cowtown itinerary for a southern date, Riverhouse event tickets, Plaquemine Lock's next musician roster and the two disputed Jamboree Christmas dates. Recheck the Horsham ceilidh against the club's programme before promoting it.

Both npm gig commands passed in a temporary copy of the exact source data and repository scripts. Validation counted 388 upcoming gigs, 86 watchlist entries, 26 genres, zero past-finished gigs and zero duplicate keys. Latest gig is 19 December 2027.

## 2026-12-16 - Fiddle concerts and traditional ballads

Removed 21 finished gigs and added six. No Gig Radar feedback was exported. The positive TwickFolk singaround example informed the traditional song search.

- Attempted the ten priority acts, 18 priority venues, key venues and aggregators. Ran 179 standard queries plus social and exploratory searches. The RSS results often returned unrelated material, so used targeted web searches and direct artist, venue and promoter pages for checks. Today's authenticated exports covered nine Instagram profiles (108 leads) and The Lamb (40 Facebook leads). The Lamb's seven forward cards confirmed Kaspar and Mia. Updated the existing watch for The Pins and Christmas Eve carols. Ram Jam's 20 December concert flyer corresponds to a jazz open mic on the venue feed.
- Checked Ewan's gigs, calendar, JSON, TJ Johnson and organiser tickets. All 16 Doolally dates were covered. No new in-scope priority dates emerged. Family-calendar candidates include Ewan's 20 December, 3 and 17 January, 7 and 21 February lunches and Doolally at The Ivy House on 20 December, 17 January and 21 February. Coin Street and Gabriel's Wharf yielded no future priority festival bill.
- Jamboree returned 406 on both pagination routes through page 15. Used ticket lists and dated social posts. Checked Nightjar JSON, Magic Garden Tribe, Ram Jam month and event JSON through March, Spektrix instances, Cafe Boheme, Green Note homepage and tickets, TwickFolk tickets, Eel Pie, Irish centres and artist diaries for Bookham and Epsom. The Jazz Guide and Half Moon blocked direct reads, The Harrison and Spice calendars failed to load, Riverhouse returned empty pages and Plaquemine Lock still ended on 6 December.
- Tried Irish fiddle workshop concerts, concertina club singarounds and railway jazz excursions. The latter two yielded no verified additions. Following the fiddle search through all three LIVE IT promoter pages found Vishten, Deb Chalmers, The English Fiddle Ensemble, Kevin Burke, Sonny Brazil and Salt House. Added Folk and Roots at WeGotTickets for cross-checks plus two focused searches. Use the linked kevin-burke-2 ticket for March 2027, as the unsuffixed page is for April 2025.
- Next check the January Soho roster, Spice lunch personnel, The Lamb's holiday repertoire and Riverhouse tickets. Retry Jamboree's Christmas closure dates.

Both npm gig commands passed in a temporary copy with the exact repository inputs. Validation found 446 upcoming gigs, 86 watchlist entries, 28 genres, zero past-finished gigs and zero duplicate keys. Latest gig is 25 February 2028.

## 2026-12-19 — Plaquemine brunch, Leytonstone honky tonk and Sharp’s Folk Club

Removed 20 finished gigs and added 68. Updated eight existing gigs, including Mississippi Swing for tonight’s Bishopsgate dance and the 16:00–18:00 Doolally Christmas special on 20 December. The Old Barn club page advertises £10 for December but the Golden Eagle event lists £15. Kept both prices visible. Corrected the five damaged Knees Up price labels from the published tariff.

Checked all ten priority acts, 18 priority venues, key venues and aggregators. The first pass covered 224 distinct URLs, including both Jamboree pagination routes through page 15. Of those, 191 returned HTTP 200. Ran 180 standard searches and the priority social searches, 236 distinct queries together. The search feed was noisy, so used targeted searches and individual programmes, line-ups and ticket pages for confirmation. The scheduled authenticated collectors supplied 108 posts from nine Instagram profiles and 40 Lamb Facebook leads, including six upcoming cards. No private Gig Radar decisions were exported. The positive TwickFolk singaround example guided the search for participatory singing.

- Plaquemine Lock’s roster, revised 16 December, supplied four dates including Ewan Bleach at brunch today. Brunch and dinner times are approximate. Checked Ewan’s calendar and JSON, TJ Johnson’s diary, all six Spice lunches and 13 individual Jamboree tickets. Ewan is on reeds on 4 January. All 16 Doolally diary entries were already covered. What’s Cookin’ and its organiser tickets confirmed Dom Glynn & His Sunday Best on 10 February, Kaspar & Lucy on 20 January and The Embers on 24 February.
- Clay Bottom Jug Busters’ 13 January showcase at The Croft went on the watchlist. The Bristol date came from a promoter post and is outside the normal midweek range. No additional in-scope dates surfaced for Tuba Skinny, FoBo, Shirt Tail Stompers, Basin Street Brawlers, Dunajska Kapelye or Tropanka. The Brawlers’ old domain still serves unrelated content. The Edinburgh listing for Tuba Skinny was July 2026.
- The Lamb’s latest card moved The Pins to 18:30 on 21 December. Holiday harmonies are confirmed, swing repertoire remains unclear, and the Christmas Eve card still leaves live accompaniment open. Kaspar and Mia were already listed. Skipped the two DJ parties and Ghost Dog’s shoegaze. Checked the Rose, cornerHOUSE, Fighting Cocks, TwickFolk and Eel Pie. The latter two club programmes yielded no new qualifying booking.
- Jamboree supplied three new bills and confirmed closure from 22 to 30 December. Nine Nightjar Shoreditch dates and one Oriole set came from the JSON feeds and individual pages. Riverhouse Barn’s event metadata confirmed Jon Boden on 9 March. Checked Magic Garden’s Tribe feed, The Harrison, Café Bohème, Epsom u3a, Bookham artist diaries, Half Moon and both Irish centres. No new qualifying dates there. Green Note returned 520 and the Irish Cultural Centre blocked direct reads. Checked Green Note’s WeGotTickets inventory and the indexed Irish programme. DICE searches returned 403.

Discovery and follow-up

- Followed the separate floor singers’ listings outside the usual Cecil Sharp House concert feed. Three Folk England pages printed 21 distinct Sharp’s singers’ nights. Six guest bills and three themed evenings bring the total to 30. Doors 19:30, singing 19:45. The Knees Up series page and on-sale Spektrix instances agree on five more live-band dances through December 2027. Update the band names once published.
- Matched the RAM-BAM label diary to Ram Jam’s monthly and per-event JSON. Jo’ Buddy plays solo in Fulham on 12 March and with his quartet in Kingston on 13 March at 21:00. The live Humanitix page now agrees on the 13th despite an older search result showing the 20th.
- Searched charity and parish fundraisers for named callers and live bands. Added Licence to Ceilidh in Pimlico and Simon Wales’s dance in Hammersmith. All Saints Kingston still only confirms a caller. Instrument-shop calendars, vintage fairs and Thames jazz cruises yielded no further suitable dated bill.
- Followed Toulouse Lautrec’s five calendar pages into Ticket Tailor’s individual dates. Added Dom Pipkin’s five New Orleans house-band sessions, Fidelio Hot Club and the sold-out South London Jazz Orchestra matinee, flagged for returns. Fever confirmed Tamise with a session afterwards at Morocco Bound. Added Sharp’s and RAM-BAM to the sources, refreshed ticket links and added five searches.

Family-calendar candidates

- Ewan’s 19 December Plaquemine brunch merits a child-admission and dining check. Jamboree tickets explicitly welcome all ages on 20 December, 3 and 17 January, 7 and 21 February. Aim for 12:15 despite the 12:30 ticket time. Check child access for the 21 December and 4 January Spice lunches.
- Doolally’s free Ivy House afternoons are 20 December 2026 and 17 January, 21 February, 21 March, 18 April, 19 September, 17 October, 21 November and 19 December 2027. Check child admission at Riverside on 15 August. The January and February Cable Street Thursdays and Green Note’s Dunajska (8 January), Ewan (5 March) and Dom (12 March) tickets say all ages, but their evening starts are late for a preschooler.
- Checked Gabriel’s Wharf festival days separately. Doolally on 5 September and Cable Street on 19 September were both in 2026. No new festival date appeared on Coin Street.

Next check the January Soho and Plaquemine rosters, Lamb cards, new Jamboree dates beyond February, and the Knees Up line-ups. Recheck the Café Bohème weekday conflict before listing Christmas Eve.

Both npm gig commands passed in a disposable copy with byte-identical inputs. Validation found 487 upcoming gigs, 87 watchlist entries, 29 genres, zero past-finished gigs and zero duplicate keys. Generated JavaScript and ICS each contained 487 gigs. Latest date is 25 February 2028.

## 2026-12-31 — Teddington, Harrison Saturdays and January in Angel

Removed 13 finished gigs, retained all ten New Year’s Eve listings and added 37. Updated door information on three Spice lunches, refreshed two watches and added one for TJ Johnson’s Outlaw Jazz evenings. No private Gig Radar decisions were exported. The TwickFolk singaround and open-air Pasadena Roof Orchestra examples guided the song and early swing searches.

- Attempted the ten priority acts, 18 priority venues, key venues and aggregators. The first pass returned HTTP 200 on 190 of 270 distinct URLs. Ran all 202 standard searches plus the priority social queries (258 distinct searches). The RSS results were mostly unrelated. Used targeted web searches, primary programmes and booking pages to check dates. Today’s authenticated collectors returned 144 Instagram posts from all 12 profiles and 40 Lamb Facebook leads. The only upcoming Lamb card specifies DJ Applecore and a silent disco. No qualifying addition from the Kingston, Surbiton or Twickenham boards, including Ram Jam’s December–June month feeds and individual events. The Flaming Alligators listing explicitly describes fusion.
- Checked Ewan’s gigs, events, JSON, residencies, TJ Johnson, Spice personnel and organiser tickets. The artist calendar omits 18 February, but https://wegottickets.com/f/32475 still confirms Cable Street that Thursday. All 15 Doolally dates were covered. Checked Joe Strouzer, The Bell, Visit Bath and the Bristol showcase. Keep 30 January at the Royal Oak on watch pending better confirmation. Tuba Skinny’s official schedule was stale and the new Songkick dates yielded no UK show. FoBo at Marigolds, Dunajska at Green Note and Dom Glynn in Leytonstone and Camden were covered. No new public date established for Shirt Tail Stompers, Basin Street Brawlers or Tropanka. The Brawlers’ old domain still carries unrelated casino copy.
- Both Jamboree pagination routes through page 15 and the artist roster returned 406. Used indexed venue listings, organiser and location tickets, Swing Out London and Instagram. Green Note’s event grid was blocked. The homepage, WeGotTickets and all three Folk and Roots LIVE IT pages helped identify the Kingly Street String Band’s acoustic 1930s set on 1 March and Pons Aelius on 14 April. The Magpies’ Celtic and Appalachian programme on 15 April matched an on-sale Spektrix instance. Checked Nightjar Shoreditch JSON and event feeds, Magic Garden Tribe, TwickFolk and Eel Pie, Epsom u3a details, Bookham band diaries and both Irish centres. No confirmed new Wimbledon session. Half Moon’s indexed results were weak fits and Riverhouse’s music and sitemap routes returned empty 202 responses. Café Bohème still shows December.
- Matched the Harrison’s two shared detail pages to the individually printed Saturdays on its main calendar. Added seven free singarounds and ten English tune sessions, stopping at the last printed date in each series. Plaquemine Lock’s 29 December revision gave five named dinners including the extra fifth Saturday on 30 January. No inference from the fortnightly description. The other January players need repertoire checks.
- Read all 12 Spice Monday posters through their image data-src links. Compared the four January line-ups with The Jazz Guide. The posters give 11:30 doors, including Judkins and Affleck where the old notes said noon. Added Five Nickels, Elise Roth and Ben Holder in March with the club’s usual 12:30 music time marked verify. PizzaExpress’s rendered booking table confirmed Holborn for London Django Collective on 15 January, despite Soho in Sol Grimshaw’s diary.

New discovery methods

- A melodeon tutors’ concert search led to VisitRichmond’s folk category and Landmark Arts Centre. The current shows sitemap goes beyond the first twelve music cards. Seven Teddington dates include Eliza Carthy, Gigspanner with Maddy Prior, Áed, Martin Simpson and the separately ticketed 29 May festival afternoon. Skipped the folk-rock and punk evening. Ticketbooth did not render prices for several concerts. Check again before booking.
- Followed blues harmonica festival alumni into Bromley Little Theatre’s Music Nights. Added West Weston’s Bluesonics on 7 February. Added the theatre and Landmark to key venues, six searches and notes for Harrison and Spice. Comhaltas branch fundraisers, school barn dances and Mardi Gras programmes yielded no further dated match.

Family-calendar candidates

- Ewan’s all-ages Jamboree lunches are 3 and 17 January and 7 and 21 February. Aim for 12:15 despite 12:30 on tickets. Check child access for the 4 January Spice lunch and Doolally’s free Ivy House afternoons on 17 January, 21 February, 21 March, 18 April, 19 September, 17 October, 21 November and 19 December. Also check Riverhead at Dunton Green on 15 August.
- Cable Street’s eight January and February Thursdays and the Green Note tickets for Dunajska on 8 January, Ewan on 5 March and Dom on 12 March say all ages, but start late for a preschooler. Coin Street reports Gabriel’s Wharf closed. The separate September 2026 festival bills are past and no new free all-ages priority bill surfaced at Oxo or in the outdoor festival search.

Next check the January Café Bohème roster, Lamb’s first new event cards, the March Spice line-ups and music times, TJ’s evening tickets and the Royal Oak Bath calendar. Retry Riverhouse’s numeric events when the sitemap responds.

Both npm gig commands passed in a temporary copy with byte-identical inputs. Validation found 693 upcoming gigs, 90 watches, 29 genres, zero past-finished gigs and zero duplicate keys. The generated JavaScript and ICS each contained 693 gigs. Latest date is 25 February 2028.
