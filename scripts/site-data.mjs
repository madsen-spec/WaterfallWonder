export const publicDomain = "https://waterfall-wonder.com/";

// This date records a registry maintenance event only. It is not evidence that
// any page, source, or public claim was re-verified on the same date.
export const registryUpdatedOn = {
  iso: "2026-07-29",
  label: "July 29, 2026"
};

// Owner-approved Google Analytics 4 configuration. Only the public
// Measurement ID is deployed to browsers; the numeric Stream ID is retained
// here as an administrative cross-check. Production-host gating prevents local
// editor sessions and Cloudflare preview deployments from entering reports.
export const analytics = {
  provider: "Google Analytics 4",
  streamName: "315 Manchester",
  streamUrl: publicDomain,
  streamId: "15348863484",
  measurementId: "G-VCN2J8QLMM",
  allowedHostnames: ["waterfall-wonder.com", "www.waterfall-wonder.com"],
  approvedOn: "2026-07-29",
  collectionScope: "Default GA4 configuration only; no site-defined custom events, advertising tags, user IDs, or personally identifiable information fields."
};

export const bookingLinks = {
  wanderHome: "https://www.gowanderhome.com/pocono-cabin-rentals/waterfall-wonder-(poconos)",
  airbnb: "https://www.airbnb.com/rooms/1322697503906414464",
  vrbo: "https://www.vrbo.com/4388577",
  instagram: "https://www.instagram.com/winonafalls/"
};

export const guestContact = {
  phoneDisplay: "267-921-1787",
  phoneHref: "+12679211787",
  email: "reservations@gowanderhome.com"
};

export const propertyFacts = {
  name: "Waterfall Wonder",
  alternateName: "Waterfall Wonder (Poconos)",
  location: "Saw Creek Estates, Bushkill, Pennsylvania",
  waterfall: "Winona Falls",
  maximumOccupancy: 12,
  bedrooms: 4,
  bathrooms: 3,
  beds: "2 kings, 4 queens, and a queen sleeper sofa in the Loft",
  airbnbRating: "5.0",
  airbnbReviewCount: 58,
  vrboRating: "9.8"
};

export const pages = [
  {
    file: "index.html",
    path: "",
    title: "Waterfall Wonder | Poconos Cabin Overlooking Winona Falls",
    // The brief's supplied description is 167 characters, so this preserves
    // its key facts while satisfying the same brief's hard 160-character gate.
    description: "A Poconos cabin overlooking Winona Falls — covered hot tub, game room, tiki bar deck, two fireplaces, sleeps 12, dogs by approval. Book via WanderHome.",
    ogTitle: "Waterfall Wonder | Poconos Cabin Overlooking Winona Falls",
    ogDescription: "A Poconos cabin overlooking Winona Falls — covered hot tub, game room, tiki bar deck, two fireplaces, sleeps 12, dogs by approval. Book via WanderHome.",
    ogImage: "assets/images/waterfall-wonder-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "weekly",
    priority: "1.0"
  },
  {
    file: "things-to-do-near-winona-falls/index.html",
    path: "things-to-do-near-winona-falls/",
    title: "Things to Do Near Winona Falls & Bushkill | Waterfall Wonder",
    description: "Plan days around Waterfall Wonder: Bushkill Falls, Delaware Water Gap, Shawnee Mountain, Stroudsburg, Milford, and rainy-day backups near Bushkill, PA.",
    ogTitle: "Things to Do Near Winona Falls & Bushkill | Waterfall Wonder",
    ogDescription: "Plan days around Waterfall Wonder: Bushkill Falls, Delaware Water Gap, Shawnee Mountain, Stroudsburg, Milford, and rainy-day backups near Bushkill, PA.",
    ogImage: "assets/images/guide-things-to-do-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "outdoors/waterfalls-near-winona-falls/index.html",
    path: "outdoors/waterfalls-near-winona-falls/",
    title: "Waterfalls Near Winona Falls | Waterfall Wonder",
    description: "See Winona Falls from Waterfall Wonder, then plan separate public waterfall outings around Bushkill and the Delaware Water Gap.",
    ogTitle: "Waterfalls Near Winona Falls | Waterfall Wonder",
    ogDescription: "See Winona Falls from Waterfall Wonder, then plan separate public waterfall outings around Bushkill and the Delaware Water Gap.",
    ogImage: "assets/images/guide-waterfalls-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "family-fun/index.html",
    path: "family-fun/",
    title: "Family Fun Near Bushkill | Waterfall Wonder",
    description: "Plan family time with nearby outings plus Waterfall Wonder's game room, basketball hoop, pack 'n play, high chair, pools, beach, and playgrounds.",
    ogTitle: "Family Fun Near Bushkill | Waterfall Wonder",
    ogDescription: "Plan family time with nearby outings plus Waterfall Wonder's game room, basketball hoop, pack 'n play, high chair, pools, beach, and playgrounds.",
    ogImage: "assets/images/guide-family-fun-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "winter-fun/index.html",
    path: "winter-fun/",
    title: "Winter Fun Near Bushkill | Waterfall Wonder",
    description: "Plan a winter stay with nearby outings, a covered hot tub, radiant heat, two wood-burning fireplaces, firewood, and Saw Creek's private ski area.",
    ogTitle: "Winter Fun Near Bushkill | Waterfall Wonder",
    ogDescription: "Plan a winter stay with nearby outings, a covered hot tub, radiant heat, two wood-burning fireplaces, firewood, and Saw Creek's private ski area.",
    ogImage: "assets/images/guide-winter-fun-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "guest-guide/rainy-day-plan/index.html",
    path: "guest-guide/rainy-day-plan/",
    title: "Rainy-Day Plans Near Bushkill | Waterfall Wonder",
    description: "Build a rainy-day plan around Waterfall Wonder's game room, covered hot tub, fireplaces, record player, and nearby indoor outings.",
    ogTitle: "Rainy-Day Plans Near Bushkill | Waterfall Wonder",
    ogDescription: "Build a rainy-day plan around Waterfall Wonder's game room, covered hot tub, fireplaces, record player, and nearby indoor outings.",
    ogImage: "assets/images/guide-rainy-day-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "guest-guide/sample-weekend-plan/index.html",
    path: "guest-guide/sample-weekend-plan/",
    title: "Poconos Weekend Plan | Waterfall Wonder",
    description: "Shape a Waterfall Wonder weekend around Winona Falls views, one main outing, group meals, the hot tub, game room, fire pit, and a weather backup.",
    ogTitle: "Poconos Weekend Plan | Waterfall Wonder",
    ogDescription: "Shape a Waterfall Wonder weekend around Winona Falls views, one main outing, group meals, the hot tub, game room, fire pit, and a weather backup.",
    ogImage: "assets/images/guide-weekend-plan-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  },
  {
    file: "guest-guide/safety-and-access-notes/index.html",
    path: "guest-guide/safety-and-access-notes/",
    title: "Safety & Access Notes | Waterfall Wonder",
    description: "What to know before staying at Waterfall Wonder: stairs at every entrance, steep natural terrain at Winona Falls, weather, fire rules, and dog approval.",
    ogTitle: "Safety & Access Notes | Waterfall Wonder",
    ogDescription: "What to know before staying at Waterfall Wonder: stairs at every entrance, steep natural terrain at Winona Falls, weather, fire rules, and dog approval.",
    ogImage: "assets/images/guide-safety-access-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.75"
  },
  {
    file: "pet-friendly-poconos-cabin/index.html",
    path: "pet-friendly-poconos-cabin/",
    title: "Dog-Friendly Poconos Cabin | Waterfall Wonder",
    description: "Dogs are welcome at Waterfall Wonder by approval through WanderHome; a per-dog fee applies, and crates, bowls, treats, and waste bags are provided.",
    ogTitle: "Dog-Friendly Poconos Cabin | Waterfall Wonder",
    ogDescription: "Dogs are welcome at Waterfall Wonder by approval through WanderHome; a per-dog fee applies, and crates, bowls, treats, and waste bags are provided.",
    ogImage: "assets/images/guide-pet-friendly-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.8"
  },
  {
    file: "large-group-poconos-cabin/index.html",
    path: "large-group-poconos-cabin/",
    title: "Poconos Cabin for Groups | Waterfall Wonder",
    description: "Plan a stay for up to 12 with 2 kings, 4 queens, a Loft sleeper sofa, 3 baths, a game room, tiki bar deck, hot tub, and flexible group spaces.",
    ogTitle: "Poconos Cabin for Groups | Waterfall Wonder",
    ogDescription: "Plan a stay for up to 12 with 2 kings, 4 queens, a Loft sleeper sofa, 3 baths, a game room, tiki bar deck, hot tub, and flexible group spaces.",
    ogImage: "assets/images/guide-large-group-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.8"
  },
  {
    file: "sleeping-layout-poconos-cabin/index.html",
    path: "sleeping-layout-poconos-cabin/",
    title: "Sleeping Layout & Bedrooms | Waterfall Wonder, Bushkill PA",
    description: "Where 12 guests sleep at Waterfall Wonder: 2 kings, 4 queens, a queen sleeper sofa in the Loft, and 3 bathrooms across three levels.",
    ogTitle: "Sleeping Layout & Bedrooms | Waterfall Wonder, Bushkill PA",
    ogDescription: "Where 12 guests sleep at Waterfall Wonder: 2 kings, 4 queens, a queen sleeper sofa in the Loft, and 3 bathrooms across three levels.",
    ogImage: "assets/images/guide-large-group-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.8"
  },
  {
    file: "waterfall-cabin-near-bushkill-falls/index.html",
    path: "waterfall-cabin-near-bushkill-falls/",
    title: "Waterfall Cabin Near Bushkill Falls | Waterfall Wonder",
    description: "Waterfall Wonder overlooks Winona Falls in Bushkill; Bushkill Falls and Delaware Water Gap waterfalls are separate public attractions to plan independently.",
    ogTitle: "Waterfall Cabin Near Bushkill Falls | Waterfall Wonder",
    ogDescription: "Waterfall Wonder overlooks Winona Falls in Bushkill; Bushkill Falls and Delaware Water Gap waterfalls are separate public attractions to plan independently.",
    ogImage: "assets/images/guide-bushkill-falls-cabin-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.8"
  },
  {
    file: "food-drink/breweries-wineries-and-date-night/index.html",
    path: "food-drink/breweries-wineries-and-date-night/",
    title: "Food & Drink Near Bushkill | Waterfall Wonder",
    description: "Pair a Waterfall Wonder stay with food, drink, and date-night ideas near Bushkill, then return for the hot tub, fire table, or waterfall-view deck.",
    ogTitle: "Food & Drink Near Bushkill | Waterfall Wonder",
    ogDescription: "Pair a Waterfall Wonder stay with food, drink, and date-night ideas near Bushkill, then return for the hot tub, fire table, or waterfall-view deck.",
    ogImage: "assets/images/guide-food-drink-og.jpg",
    contentModifiedOn: "2026-07-27",
    changefreq: "monthly",
    priority: "0.7"
  }
];

export const officialSources = [
  {
    id: "SRC-001",
    name: "WanderHome Waterfall Wonder",
    url: bookingLinks.wanderHome,
    sourceType: "booking platform",
    topic: "booking calendar, policies, guest rules, room and amenity details",
    claims: "live booking destination, maximum occupancy, sleeping arrangement, dog-fee display, and core amenity details",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "Primary listing loaded with live date, guest, dog, and vehicle controls; it displayed up to 12 guests, the current sleeping arrangement, and the current dog-fee statement. Live price and availability were not copied into the site.",
    nextReview: "monthly and before public launch"
  },
  {
    id: "SRC-002",
    name: "Airbnb Waterfall Wonder",
    url: bookingLinks.airbnb,
    sourceType: "booking platform",
    topic: "public rating, review count, listing layout, house rules",
    claims: "5.0 rating from 58 reviews; the earlier layout and rule snapshot remains separately dated",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "pet-friendly-poconos-cabin/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-27",
    lastVerifiedOn: "2026-07-27",
    verificationNote: "Primary Airbnb listing displayed 5.0 from 58 reviews. No individual review text was readable during this check, so no guest quotes were published. Other listing facts retain their claim-specific evidence dates.",
    nextReview: "monthly and before public launch"
  },
  {
    id: "SRC-003",
    name: "Vrbo Waterfall Wonder",
    url: bookingLinks.vrbo,
    sourceType: "booking platform",
    topic: "public listing rules, fees, registration, access notes",
    claims: "9.8 rating from 159 reviews; the earlier layout, dog-policy, and community snapshot remains separately dated",
    pages: ["index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-27",
    lastVerifiedOn: "2026-07-27",
    verificationNote: "Primary Vrbo listing displayed a 9.8 guest rating from 159 reviews. The public site intentionally omits the Vrbo review total and all exact fee amounts. Other listing facts retain their claim-specific evidence dates.",
    nextReview: "monthly and before public launch"
  },
  {
    id: "SRC-004",
    name: "NPS Delaware Water Gap Current Conditions",
    url: "https://www.nps.gov/dewa/planyourvisit/conditions.htm",
    sourceType: "official public agency",
    topic: "closures, roads, alerts, waterfall access status",
    claims: "current Delaware Water Gap alerts and closure-sensitive waterfall guidance",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html", "things-to-do-near-winona-falls/index.html", "guest-guide/safety-and-access-notes/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "NPS current conditions, last updated May 21, 2026, still listed the Dingmans Falls road, visitor center, and trail closure and the annual May 1-September 30 lower Raymondskill Creek drainage closure; the Raymondskill Falls Trail is excluded from that seasonal closure.",
    nextReview: "before publishing any waterfall or trail guidance"
  },
  {
    id: "SRC-005",
    name: "NPS Dingmans Falls",
    url: "https://www.nps.gov/places/dingmans-falls.htm",
    sourceType: "official public agency",
    topic: "Dingmans Falls planning source",
    claims: "Dingmans Falls attraction description and status source",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The NPS place page still described the boardwalk route, two waterfalls, pet prohibition, and swimming prohibition; current closure status was verified separately against SRC-004.",
    nextReview: "before recommending Dingmans Falls"
  },
  {
    id: "SRC-006",
    name: "NPS Raymondskill Falls",
    url: "https://www.nps.gov/places/raymondskill-falls.htm",
    sourceType: "official public agency",
    topic: "Raymondskill Falls planning source",
    claims: "Raymondskill Falls attraction description and status source",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The NPS place page still described a short, steep, uneven trail with wet/slippery hazards and no pets or swimming; current area restrictions were verified separately against SRC-004.",
    nextReview: "before recommending Raymondskill Falls"
  },
  {
    id: "SRC-007",
    name: "Bushkill Falls",
    url: "https://www.visitbushkillfalls.com/",
    sourceType: "official attraction",
    topic: "ticketed waterfall park status, tickets, hours, trails",
    claims: "public Bushkill Falls distinction from the on-property waterfall setting",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html", "waterfall-cabin-near-bushkill-falls/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The attraction's primary site continued to publish ticket links, trails, seasonal hours, and park information. It states that hours vary and the park is closed December through March.",
    nextReview: "before publishing seasonal or ticket guidance"
  },
  {
    id: "SRC-008",
    name: "Shawnee Mountain",
    url: "https://shawneemt.com/",
    sourceType: "official attraction",
    topic: "ski, tubing, lessons, snow conditions",
    claims: "winter activity planning and advance tubing/session caution",
    pages: ["winter-fun/index.html", "guest-guide/sample-weekend-plan/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary site continued to offer skiing, snow tubing, lift tickets, lessons, rentals, and a snow-report link. No current open-trail or snow-condition claim was verified during the off-season check.",
    nextReview: "before winter-season publication"
  },
  {
    id: "SRC-009",
    name: "Camelback Conditions",
    url: "https://conditions.camelbackresort.com/conditions/",
    sourceType: "official attraction",
    topic: "ski, lift, trail, tubing conditions",
    claims: "current mountain condition source for Camelback planning",
    pages: ["winter-fun/index.html"],
    volatility: "high",
    verificationStatus: "recheck-required",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-05-17",
    verificationNote: "The current-conditions URL returned no readable conditions content in the July 16 automated check. Do not imply a current operating status without a fresh manual check.",
    nextReview: "before recommending Camelback in season"
  },
  {
    id: "SRC-010",
    name: "Camelback Aquatopia",
    url: "https://www.camelbackresort.com/aquatopia-indoor-waterpark",
    sourceType: "official attraction",
    topic: "indoor waterpark passes and policies",
    claims: "indoor waterpark planning source",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary Aquatopia page offered day tickets, fun packs, and twilight tickets. Prices, hours, availability, and attraction schedules remain live-platform details and are not hard-coded.",
    nextReview: "before publishing day-pass or admission guidance"
  },
  {
    id: "SRC-011",
    name: "Great Wolf Lodge Poconos Day Pass",
    url: "https://www.greatwolf.com/poconos/daypass",
    sourceType: "official attraction",
    topic: "indoor waterpark day pass availability and rules",
    claims: "Great Wolf day-pass planning source",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary Poconos page offered full- and half-day passes and stated that passes are subject to availability and can sell out. Prices were not copied.",
    nextReview: "before publishing day-pass guidance"
  },
  {
    id: "SRC-012",
    name: "Kalahari Poconos Day Passes",
    url: "https://www.kalahariresorts.com/pennsylvania/parks-and-passes/day-passes",
    sourceType: "official attraction",
    topic: "indoor waterpark day pass availability and rules",
    claims: "Kalahari limited day-pass planning source",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    volatility: "high",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary Poconos page stated that limited day passes are offered for indoor-waterpark admission. Availability and prices were not copied.",
    nextReview: "before publishing day-pass guidance"
  },
  {
    id: "SRC-013",
    name: "PEEC",
    url: "https://www.peec.org/discover-peec/",
    sourceType: "official attraction",
    topic: "family nature programs and public trails",
    claims: "family nature-program planning source",
    pages: ["family-fun/index.html", "things-to-do-near-winona-falls/index.html"],
    volatility: "medium",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "PEEC's primary site described public programs and free, year-round hiking trails. Individual program schedules and trail conditions remain live-source details.",
    nextReview: "quarterly and before major guide refresh"
  },
  {
    id: "SRC-014",
    name: "Pocono Indian Museum",
    url: "https://poconoindianmuseum.com/",
    sourceType: "official attraction",
    topic: "museum and tour planning",
    claims: "museum/rainy-day planning source",
    pages: ["family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    volatility: "medium",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The museum's primary site continued to offer a narrated tour and gift shop. Exact hours and admission prices remain volatile and are not hard-coded on Waterfall Wonder.",
    nextReview: "quarterly and before major guide refresh"
  },
  {
    id: "SRC-015",
    name: "ShawneeCraft",
    url: "https://www.shawneecraft.com/",
    sourceType: "official food and drink",
    topic: "brewery, taproom, food, events",
    claims: "brewery/date-night planning source",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    volatility: "medium",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary site continued to describe an onsite brewery, taproom, open-air wood-fired kitchen, beer garden, and events. Fixed hours and event dates are not copied.",
    nextReview: "quarterly and before recommending fixed events"
  },
  {
    id: "SRC-016",
    name: "Sango Kura",
    url: "https://sangokurasake.com/",
    sourceType: "official food and drink",
    topic: "sake brewery and Japanese pub",
    claims: "food and drink planning source",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    volatility: "medium",
    verificationStatus: "blocked",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-05-17",
    verificationNote: "The official URL redirected to a hosting-account suspended page. Remove or withhold the recommendation until an owner-approved current primary source is available.",
    nextReview: "quarterly and before recommending fixed events"
  },
  {
    id: "SRC-017",
    name: "Mountain View Vineyard",
    url: "https://www.mountainviewvineyard.com/",
    sourceType: "official food and drink",
    topic: "winery, brewery, distillery, reservations",
    claims: "winery/brewery/distillery planning source",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    volatility: "medium",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary site continued to identify the venue as a winery, brewery, and distillery with food and reservation options. Fixed hours and event details are not copied.",
    nextReview: "quarterly and before recommending fixed events"
  },
  {
    id: "SRC-018",
    name: "Mount Airy Casino Resort",
    url: "https://mountairycasino.com/",
    sourceType: "official attraction",
    topic: "21-plus resort, spa, dining, casino",
    claims: "adult/date-night planning source",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html", "winter-fun/index.html"],
    volatility: "medium",
    verificationStatus: "verified",
    lastCheckedOn: "2026-07-16",
    lastVerifiedOn: "2026-07-16",
    verificationNote: "The primary site continued to identify Mount Airy as a 21-plus adult resort with casino, dining, spa, pool, and hotel offerings. Individual venue hours and availability remain live-source details.",
    nextReview: "quarterly and before recommending fixed events"
  }
];

// One entry represents one publishable claim or one owner-review boundary.
// Volatile claims carry claim/source-specific evidence dates. A check attempt
// is not a verification: lastCheckedOn may advance while lastVerifiedOn stays
// unchanged and the evidence status becomes recheck-required or blocked.
export const claimRegistry = [
  {
    id: "CLM-001",
    stability: "stable-property",
    claim: "Waterfall Wonder is an entire home in Bushkill with on-property waterfall views.",
    publicValue: "Entire home in Bushkill with waterfall views",
    status: "verified",
    cadence: "quarterly and before public launch",
    owner: "owner / WanderHome",
    pages: ["index.html", "waterfall-cabin-near-bushkill-falls/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Primary listing identified Waterfall Wonder in Saw Creek Estates with Winona Falls views." },
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb identified an entire home in Bushkill and described waterfall views." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo identified the entire-home listing in Bushkill and displayed waterfall imagery/details." }
    ]
  },
  {
    id: "CLM-002",
    stability: "owner-only",
    claim: "The owner confirmed that maximum occupancy is 12 guests and that no public copy may state or imply a higher capacity.",
    publicValue: "Maximum occupancy: 12 guests.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief establishes 12 as the canonical maximum occupancy and overrides conflicting listing copy.",
    cadence: "monthly and before public launch",
    owner: "owner / WanderHome",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "WanderHome described a maximum of 12 guests." },
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb displayed 12 guests and a maximum of 12 including children and infants." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo displayed Sleeps 12." }
    ]
  },
  {
    id: "CLM-003",
    stability: "owner-only",
    claim: "The owner confirmed 2 king beds, 4 queen beds, a queen sleeper sofa in the Loft, and 3 bathrooms.",
    publicValue: "2 kings, 4 queens, queen sleeper sofa in the Loft, 3 bathrooms.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the canonical bed and bathroom inventory and overrides conflicting listing text.",
    cadence: "quarterly and before changing sleeping copy",
    owner: "owner / WanderHome",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html"],
    evidence: []
  },
  {
    id: "CLM-004",
    stability: "stable-property",
    claim: "The current listing includes a covered hot tub, game room, fire pit/fireplaces, decks, and dog supplies among its core amenities.",
    publicValue: "Covered hot tub, game room, fire features, decks, and dog supplies",
    status: "verified",
    cadence: "quarterly and before public launch",
    owner: "owner / WanderHome",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "pet-friendly-poconos-cabin/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Core amenity list was present on the primary direct-booking page." },
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb repeated the covered hot tub, game room, fire features, decks, and dog-supply details." }
    ]
  },
  {
    id: "CLM-010",
    stability: "volatile",
    claim: "Airbnb displayed a 5.0 rating from 58 reviews on July 27, 2026.",
    publicValue: "5.0 / 58 reviews",
    status: "verified",
    cadence: "monthly and before public launch",
    owner: "site maintainer",
    pages: ["index.html"],
    stalePublicMarkers: ["5.0 / 52 reviews", "5.0 / 57 reviews", "across 57 Airbnb reviews"],
    evidence: [
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-27", lastVerifiedOn: "2026-07-27", note: "The primary Airbnb page displayed Rated 5.0 out of 5 from 58 reviews." }
    ]
  },
  {
    id: "CLM-011",
    stability: "owner-only",
    claim: "The owner approved a verbatim-or-omit review protocol; because live Airbnb review text was not readable during this build, no individual excerpts are published.",
    publicValue: "Show verified rating text and platform links; omit guest quotes unless readable verbatim from Airbnb during the build.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief authorizes only short verbatim Airbnb excerpts and requires omission when live review text cannot be read.",
    cadence: "before changing review excerpts",
    owner: "owner / site maintainer",
    pages: ["index.html"],
    evidence: []
  },
  {
    id: "CLM-020",
    stability: "volatile",
    claim: "Dogs are allowed only under current approval, fee, limit, and house-rule terms shown by the booking platform; the public site should refer guests to the live booking page rather than hard-code those terms.",
    publicValue: "Dogs by approval through WanderHome; a per-dog fee applies. See the live booking page for current terms and never publish a fee amount.",
    status: "verified",
    cadence: "monthly and before public launch",
    owner: "WanderHome / owner",
    pages: ["index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The direct-booking page exposed dog-count controls and a current fee statement." },
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb displayed dog vetting, a per-dog fee, and a maximum-dog term." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo displayed matching approval, fee, and maximum-dog wording." }
    ]
  },
  {
    id: "CLM-021",
    stability: "volatile",
    claim: "WanderHome is the live destination for dates, estimated pricing, guest/dog/vehicle inputs, and booking details.",
    publicValue: "Opens WanderHome for live dates, fees, policies, and pet approval.",
    status: "verified",
    cadence: "monthly and before public launch",
    owner: "WanderHome / site maintainer",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The primary direct-booking page loaded live booking controls and estimated-price flow." }
    ]
  },
  {
    id: "CLM-022",
    stability: "volatile",
    claim: "Rental-agreement timing, registration charges, amenity-pass terms, early/late fees, and other booking charges are platform-controlled and should not be hard-coded on the public site.",
    publicValue: "Review current terms on the booking platform.",
    status: "verified",
    cadence: "monthly and before public launch",
    owner: "WanderHome / Saw Creek Estates",
    pages: ["index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: [
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb displayed current rental-agreement, community registration, pass, and fee wording." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo displayed current wording with channel-specific presentation differences, supporting a live-link-only public treatment." }
    ]
  },
  {
    id: "CLM-023",
    stability: "volatile",
    claim: "Saw Creek amenity access, schedules, passes, fees, reservations, and availability are community-controlled and subject to change.",
    publicValue: "Saw Creek amenities are subject to current community rules and availability.",
    status: "verified",
    cadence: "monthly and before public launch",
    owner: "Saw Creek Estates / WanderHome",
    pages: ["index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: [
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb expressly stated HOA-controlled availability, operating hours, and reservation requirements can change." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo repeated that HOA-controlled amenity details are subject to change without notice." }
    ]
  },
  {
    id: "CLM-024",
    stability: "owner-only",
    claim: "Winona Falls is a natural feature, not a maintained attraction. The terrain around the falls and creek is steep, and there is no maintained path or staircase to the water.",
    publicValue: "Enjoy Winona Falls from the house, decks, and designated areas, and follow posted guidance and house rules.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the exact approved Winona Falls terrain and access language.",
    cadence: "quarterly and before changing safety copy",
    owner: "owner",
    pages: ["index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: []
  },
  {
    id: "CLM-030",
    stability: "volatile",
    claim: "Dingmans Falls access road, visitor center, and trail remained closed for bridge replacement and trail rehabilitation when checked July 16, 2026.",
    publicValue: "Dingmans Falls remains closure-sensitive; check NPS before visiting.",
    status: "verified",
    cadence: "before every recommendation and before public launch",
    owner: "NPS / site maintainer",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html", "things-to-do-near-winona-falls/index.html"],
    evidence: [
      { sourceId: "SRC-004", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "NPS current conditions continued to list all Dingmans traffic prohibited during the closure." },
      { sourceId: "SRC-005", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The NPS place page supplied stable trail and safety context but was not used alone for closure status." }
    ]
  },
  {
    id: "CLM-031",
    stability: "volatile",
    claim: "Raymondskill Falls has a short, steep, uneven trail; the lower creek drainage is seasonally closed May 1 through September 30, while NPS says that closure does not include the Raymondskill Falls Trail.",
    publicValue: "Check NPS conditions for Raymondskill trail, parking, and area restrictions.",
    status: "verified",
    cadence: "before every recommendation and before public launch",
    owner: "NPS / site maintainer",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html", "things-to-do-near-winona-falls/index.html"],
    evidence: [
      { sourceId: "SRC-004", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "NPS current conditions distinguished the seasonal lower-drainage closure from the Raymondskill Falls Trail." },
      { sourceId: "SRC-006", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The NPS place page described the short, steep, uneven trail and waterfall safety restrictions." }
    ]
  },
  {
    id: "CLM-032",
    stability: "volatile",
    claim: "Bushkill Falls is a separate, ticketed public attraction with seasonal and weather-dependent hours; it is not Waterfall Wonder's on-property waterfall setting.",
    publicValue: "Bushkill Falls is a separate public attraction; check its official site for current hours and tickets.",
    status: "verified",
    cadence: "before seasonal publication and before public launch",
    owner: "Bushkill Falls / site maintainer",
    pages: ["outdoors/waterfalls-near-winona-falls/index.html", "waterfall-cabin-near-bushkill-falls/index.html"],
    evidence: [
      { sourceId: "SRC-007", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The attraction's official site supplied ticket links and stated that hours vary by season, day, and weather." }
    ]
  },
  {
    id: "CLM-040",
    stability: "volatile",
    claim: "Shawnee Mountain offers skiing, snow tubing, rentals, lessons, and condition links, but current operating status must be checked in season.",
    publicValue: "Use Shawnee's official site for current tickets, sessions, and conditions.",
    status: "verified",
    cadence: "before winter-season publication and before each recommendation",
    owner: "Shawnee Mountain / site maintainer",
    pages: ["winter-fun/index.html", "guest-guide/sample-weekend-plan/index.html"],
    evidence: [
      { sourceId: "SRC-008", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official site continued to expose the activity and ticket categories; no in-season operating claim was made." }
    ]
  },
  {
    id: "CLM-041",
    stability: "volatile",
    claim: "Camelback ski, lift, trail, and tubing status requires a fresh readable conditions check.",
    publicValue: "Do not state current Camelback conditions without a fresh manual check.",
    status: "recheck-required",
    cadence: "before every in-season recommendation",
    owner: "Camelback / site maintainer",
    pages: ["winter-fun/index.html"],
    evidence: [
      { sourceId: "SRC-009", status: "recheck-required", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-05-17", note: "The July automated check returned no readable conditions content; the May verification date was intentionally not advanced." }
    ]
  },
  {
    id: "CLM-042",
    stability: "volatile",
    claim: "Aquatopia currently sells day-ticket products; prices, hours, availability, and attraction schedules remain live-source details.",
    publicValue: "Check Aquatopia directly for current tickets and hours.",
    status: "verified",
    cadence: "before publishing day-pass guidance",
    owner: "Camelback / site maintainer",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    evidence: [
      { sourceId: "SRC-010", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official page offered day, fun-pack, and twilight ticket paths." }
    ]
  },
  {
    id: "CLM-043",
    stability: "volatile",
    claim: "Great Wolf Lodge Poconos offers full- and half-day waterpark passes subject to availability and sellouts.",
    publicValue: "Check Great Wolf directly for day-pass availability.",
    status: "verified",
    cadence: "before publishing day-pass guidance",
    owner: "Great Wolf / site maintainer",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    evidence: [
      { sourceId: "SRC-011", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official page offered full- and half-day passes and warned that dates can sell out." }
    ]
  },
  {
    id: "CLM-044",
    stability: "volatile",
    claim: "Kalahari Poconos offers limited indoor-waterpark day passes.",
    publicValue: "Check Kalahari directly for limited day-pass availability.",
    status: "verified",
    cadence: "before publishing day-pass guidance",
    owner: "Kalahari / site maintainer",
    pages: ["winter-fun/index.html", "family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    evidence: [
      { sourceId: "SRC-012", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official page explicitly described the passes as limited." }
    ]
  },
  {
    id: "CLM-045",
    stability: "volatile",
    claim: "PEEC is open to the public, offers programs, and describes its hiking trails as free and available year-round; current programs and conditions still require a live check.",
    publicValue: "PEEC offers public nature programs and trails; check current conditions and schedules.",
    status: "verified",
    cadence: "quarterly and before major guide refresh",
    owner: "PEEC / site maintainer",
    pages: ["family-fun/index.html", "things-to-do-near-winona-falls/index.html"],
    evidence: [
      { sourceId: "SRC-013", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "PEEC's official site stated that it is open to the public and its hiking trails are free and available year-round." }
    ]
  },
  {
    id: "CLM-046",
    stability: "volatile",
    claim: "The Pocono Indian Museum offers a narrated museum tour and gift shop; exact hours and admission should remain on the official site.",
    publicValue: "Check the museum directly for current hours and admission.",
    status: "verified",
    cadence: "quarterly and before major guide refresh",
    owner: "Pocono Indian Museum / site maintainer",
    pages: ["family-fun/index.html", "guest-guide/rainy-day-plan/index.html"],
    evidence: [
      { sourceId: "SRC-014", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official site described the narrated tour and gift shop; volatile price/hour details were not copied." }
    ]
  },
  {
    id: "CLM-047",
    stability: "volatile",
    claim: "ShawneeCraft operates a Poconos brewery and taproom with a wood-fired kitchen, beer garden, and events.",
    publicValue: "Check ShawneeCraft directly for current hours and events.",
    status: "verified",
    cadence: "quarterly and before recommending fixed events",
    owner: "ShawneeCraft / site maintainer",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    evidence: [
      { sourceId: "SRC-015", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official site described the brewery, taproom, kitchen, beer garden, and event program." }
    ]
  },
  {
    id: "CLM-048",
    stability: "volatile",
    claim: "Sango Kura cannot currently be recommended from its recorded official source because that URL is suspended.",
    publicValue: "Withhold until a current owner-approved primary source is available.",
    status: "blocked",
    cadence: "before any recommendation",
    owner: "owner / site maintainer",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    blockedPublicMarkers: ["Sango Kura", "sangokurasake.com"],
    evidence: [
      { sourceId: "SRC-016", status: "blocked", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-05-17", note: "The recorded official URL redirected to a hosting-account suspended page; the prior verification date was intentionally preserved." }
    ]
  },
  {
    id: "CLM-049",
    stability: "volatile",
    claim: "Mountain View Vineyard currently presents itself as a winery, brewery, and distillery with food and reservation options.",
    publicValue: "Check Mountain View directly for current reservations, hours, and events.",
    status: "verified",
    cadence: "quarterly and before recommending fixed events",
    owner: "Mountain View / site maintainer",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html"],
    evidence: [
      { sourceId: "SRC-017", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official site described all three beverage programs, food service, and reservation options." }
    ]
  },
  {
    id: "CLM-050",
    stability: "volatile",
    claim: "Mount Airy is a 21-plus adult resort with casino, dining, spa, pool, and hotel offerings.",
    publicValue: "Mount Airy is 21+; check the resort directly for current venue details.",
    status: "verified",
    cadence: "quarterly and before recommending fixed events",
    owner: "Mount Airy / site maintainer",
    pages: ["food-drink/breweries-wineries-and-date-night/index.html", "winter-fun/index.html"],
    evidence: [
      { sourceId: "SRC-018", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "The official site stated all guests must be at least 21 and listed casino, dining, spa, pool, and hotel offerings." }
    ]
  },
  {
    id: "CLM-060",
    stability: "owner-only",
    claim: "The owner confirmed six named sleeping spaces: the second-floor Master Bedroom has a king, en suite bathroom, and private deck with waterfall views; the second-floor open Loft has a queen plus the queen sleeper sofa, removable privacy wall, skylights, and shared use of the Master bathroom; the main-floor Deer Room has a queen and bathroom directly across; lower-level Bear and Raccoon Rooms each have a queen and the bathroom directly across; and the lower-level open Cove has a king, privacy curtains, skylights, and a bathroom nearby.",
    publicValue: "2 kings, 4 queens, queen sleeper sofa in the Loft; six named sleeping spaces and 3 bathrooms.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the canonical room names, floors, beds, bathroom relationships, privacy features, Loft sofa location, and Master deck views.",
    cadence: "before expanding sleeping or access guidance",
    owner: "owner",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html"],
    evidence: []
  },
  {
    id: "CLM-061",
    stability: "owner-only",
    claim: "The owner directed the site to use neutral third-person language and identify WanderHome as the property's direct manager, primary booking destination, and sole published guest-inquiry contact.",
    publicValue: "Use neutral third-person language; direct booking and guest questions to WanderHome.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief establishes WanderHome as the primary booking and guest-contact path while retaining Airbnb and Vrbo as secondary options.",
    cadence: "before adding host voice",
    owner: "owner / WanderHome",
    pages: pages.map((page) => page.file),
    evidence: []
  },
  {
    id: "CLM-062",
    stability: "owner-only",
    claim: "The owner approved every property image currently used by the public site, including hero, gallery, Open Graph, and sitemap contexts.",
    publicValue: "All property images currently used by the public site are owner-approved for public use.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-22",
    ownerConfirmationNote: "Owner confirmed blanket public-use approval for the property images currently used by the site.",
    cadence: "before public launch and before adding images",
    owner: "owner",
    pages: pages.map((page) => page.file),
    evidence: []
  },
  {
    id: "CLM-063",
    stability: "owner-only",
    claim: "Dogs are welcome by approval through WanderHome and a per-dog fee applies; the public site must not publish the amount or other unsupported pet terms.",
    publicValue: "Dogs by approval through WanderHome; a per-dog fee applies. See the live listing for current terms.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief authorizes the per-dog-fee statement while prohibiting every fee amount.",
    cadence: "before hard-coding pet terms",
    owner: "owner / WanderHome",
    pages: ["index.html", "pet-friendly-poconos-cabin/index.html", "large-group-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: [
      { sourceId: "SRC-001", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Direct-booking fee wording was visible, but channel parity remains an owner decision." },
      { sourceId: "SRC-002", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Airbnb displayed current exact pet terms." },
      { sourceId: "SRC-003", status: "verified", lastCheckedOn: "2026-07-16", lastVerifiedOn: "2026-07-16", note: "Vrbo displayed matching current exact pet terms." }
    ]
  },
  {
    id: "CLM-064",
    stability: "owner-only",
    claim: "The owner authorized a fresh address-safe route check before numerical drive-time estimates are restored; this confirms the workflow only, and the route check remains incomplete.",
    publicValue: "Continue using qualitative outing labels until the approved address-safe route check is complete; never expose the property address or coordinates.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-22",
    ownerConfirmationNote: "Owner authorization confirms only the check and privacy boundary; it does not verify any numerical drive time.",
    cadence: "before changing drive-time language",
    owner: "site maintainer / owner",
    pages: ["things-to-do-near-winona-falls/index.html", "outdoors/waterfalls-near-winona-falls/index.html", "family-fun/index.html", "winter-fun/index.html", "food-drink/breweries-wineries-and-date-night/index.html", "guest-guide/rainy-day-plan/index.html"],
    evidence: []
  },
  {
    id: "CLM-065",
    stability: "owner-only",
    claim: "The home has numerous interior and exterior steps, every entrance requires stairs, and the property is not suitable for guests with mobility impairments. There is no step-free entrance.",
    publicValue: "The home has numerous interior and exterior steps, every entrance requires stairs, and the property is not suitable for guests with mobility impairments. There is no step-free entrance.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the exact approved mobility language.",
    cadence: "before changing access guidance",
    owner: "owner",
    pages: ["sleeping-layout-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: []
  },
  {
    id: "CLM-066",
    stability: "owner-only",
    claim: "The owner confirmed the full outdoor, game-room, interior, kitchen, dog-kit, and safety-equipment inventory supplied in the July 27 site-upgrade brief.",
    publicValue: "Feature only the amenities listed in the approved brief; safety equipment is smoke alarms, carbon monoxide detectors, and fire extinguishers.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief is the canonical amenity inventory for this release.",
    cadence: "before adding, removing, or materially changing amenity copy",
    owner: "owner",
    pages: ["index.html", "family-fun/index.html", "winter-fun/index.html", "large-group-poconos-cabin/index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: []
  },
  {
    id: "CLM-067",
    stability: "owner-only",
    claim: "The owner confirmed the named Saw Creek Estates amenity inventory and required every mention of access to carry the approved rules, registration, passes, seasons, hours, and fees caveat.",
    publicValue: "Name only the approved Saw Creek amenities and always pair them with the approved community-access caveat.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the canonical community amenity list and exact caveat.",
    cadence: "before changing community amenity copy",
    owner: "owner",
    pages: ["index.html", "family-fun/index.html", "winter-fun/index.html", "pet-friendly-poconos-cabin/index.html", "guest-guide/safety-and-access-notes/index.html"],
    evidence: []
  },
  {
    id: "CLM-068",
    stability: "owner-only",
    claim: "WanderHome's published call/text number and reservations email are the only direct guest-contact details approved for the public site.",
    publicValue: "Call or text 267-921-1787, email reservations@gowanderhome.com, or inquire through the WanderHome listing.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies and limits the public guest-contact channels.",
    cadence: "before changing public contact information",
    owner: "owner / WanderHome",
    pages: ["index.html"],
    evidence: []
  },
  {
    id: "CLM-069",
    stability: "owner-only",
    claim: "The living room sectional and ottomans provide flexible lounging or sleeping space but do not increase maximum occupancy above 12 guests.",
    publicValue: "The living room sectional and ottomans give the group extra places to lounge — or crash — but maximum occupancy stays at 12 guests.",
    status: "owner-confirmed",
    ownerConfirmedOn: "2026-07-27",
    ownerConfirmationNote: "The site-upgrade brief supplies the exact approved sectional sentence and occupancy limitation.",
    cadence: "before changing capacity or sectional copy",
    owner: "owner",
    pages: ["index.html", "large-group-poconos-cabin/index.html", "sleeping-layout-poconos-cabin/index.html"],
    evidence: []
  }
];

export const propertyImageRegistry = [
  { file: "assets/images/waterfall-wonder-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-things-to-do-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "things-to-do Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-waterfalls-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "waterfalls Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-family-fun-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "family guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-winter-fun-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "winter guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-rainy-day-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "rainy-day guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-weekend-plan-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "weekend guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-safety-access-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "safety guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-pet-friendly-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "pet guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-large-group-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "large-group and sleeping-guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-bushkill-falls-cabin-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "Bushkill Falls cabin guide Open Graph and Twitter sharing image" },
  { file: "assets/images/guide-food-drink-og.jpg", sourceCategory: "website-created Open Graph composite", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "food and drink guide Open Graph and Twitter sharing image" },
  { file: "assets/images/cabin-waterfall-aerial-1200.jpg", sourceCategory: "owner-provided aerial property photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage hero, gallery, local-guide hero" },
  { file: "assets/images/carousel-house-waterfall-aerial-1200.jpg", sourceCategory: "owner-provided aerial property photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage waterfall carousel" },
  { file: "assets/images/carousel-drone-waterfall-1200.jpg", sourceCategory: "owner-provided waterfall aerial photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage waterfall carousel" },
  { file: "assets/images/waterfall-wide-1200.jpg", sourceCategory: "owner-provided on-property waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and layout showcase" },
  { file: "assets/images/carousel-waterfall-wide-1200.jpg", sourceCategory: "owner-provided on-property waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage waterfall carousel" },
  { file: "assets/images/carousel-waterfall-close-1200.jpg", sourceCategory: "owner-provided on-property waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage waterfall carousel" },
  { file: "assets/images/waterfall-layered-close-1200.jpg", sourceCategory: "owner-provided on-property waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage schema and gallery support" },
  { file: "assets/images/icy-waterfall-close-1200.jpg", sourceCategory: "owner-provided seasonal waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "winter guide and sitemap image support" },
  { file: "assets/images/natural-waterfall-terrain-1200.jpg", sourceCategory: "owner-provided on-property waterfall terrain photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "safety and access guidance" },
  { file: "assets/images/carousel-window-waterfall-view-1200.jpg", sourceCategory: "owner-provided indoor waterfall-view photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage review and waterfall carousel" },
  { file: "assets/images/waterfall-path-lamps-night-1200.jpg", sourceCategory: "owner-provided nighttime waterfall-area photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "night waterfall showcase" },
  { file: "assets/images/waterfall-lit-night-1200.jpg", sourceCategory: "owner-provided nighttime waterfall photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "night waterfall showcase" },
  { file: "assets/images/waterfall-ground-lamps-night-1200.jpg", sourceCategory: "owner-provided nighttime waterfall-area photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "night waterfall showcase" },
  { file: "assets/images/exterior-dusk-decks-1200.jpg", sourceCategory: "owner-provided exterior deck photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and pet-friendly hero" },
  { file: "assets/images/exterior-dusk-side-1200.jpg", sourceCategory: "owner-provided exterior dusk photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage night showcase" },
  { file: "assets/images/deck-fire-table-dusk-1200.jpg", sourceCategory: "owner-provided deck fire-table photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage night showcase" },
  { file: "assets/images/firepit-dusk-cabin-1200.jpg", sourceCategory: "owner-provided fire pit and cabin dusk photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and guide CTAs" },
  { file: "assets/images/firepit-winter-seating-1200.jpg", sourceCategory: "owner-provided fire pit winter seating photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "winter guide and homepage gallery" },
  { file: "assets/images/hot-tub-exterior-1200.jpg", sourceCategory: "owner-provided exterior hot tub photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage schema and amenity support" },
  { file: "assets/images/covered-hot-tub-room-1200.jpg", sourceCategory: "owner-provided hot tub room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "amenity, rainy-day, and room showcase" },
  { file: "assets/images/living-room-window-wall-1200.jpg", sourceCategory: "owner-provided living room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage and layout showcase" },
  { file: "assets/images/game-room-wide-1200.jpg", sourceCategory: "owner-provided game room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and review carousel" },
  { file: "assets/images/game-room-arcade-fireplace-1200.jpg", sourceCategory: "owner-provided game room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "family, rainy-day, large-group, layout showcase" },
  { file: "assets/images/group-dining-kitchen-1200.jpg", sourceCategory: "owner-provided kitchen and dining photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "large-group page hero and homepage schema" },
  { file: "assets/images/dining-room-wide-1200.jpg", sourceCategory: "owner-provided dining room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "large-group and layout showcase" },
  { file: "assets/images/kitchen-island-1200.jpg", sourceCategory: "owner-provided kitchen photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and food planning support" },
  { file: "assets/images/screened-deck-dining-1200.jpg", sourceCategory: "owner-provided screened deck photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "homepage gallery and pet-friendly guide CTA" },
  { file: "assets/images/back-deck-dining-grill-1200.jpg", sourceCategory: "owner-provided back deck photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "weekend and food/drink CTA" },
  { file: "assets/images/primary-bedroom-1200.jpg", sourceCategory: "owner-provided primary bedroom photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/bear-bedroom-1200.jpg", sourceCategory: "owner-provided Bear room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/deer-bedroom-1200.jpg", sourceCategory: "owner-provided Deer room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/raccoon-bedroom-1200.jpg", sourceCategory: "owner-provided Raccoon room photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/cove-sleeping-area-1200.jpg", sourceCategory: "owner-provided Cove sleeping area photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/loft-sleeping-area-1200.jpg", sourceCategory: "owner-provided Loft sleeping area photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout showcase" },
  { file: "assets/images/primary-bathroom-shower-1200.jpg", sourceCategory: "owner-provided primary bathroom photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout room-by-room showcase" },
  { file: "assets/images/main-floor-bathroom-shower-1200.jpg", sourceCategory: "owner-provided main floor bathroom photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout room-by-room showcase" },
  { file: "assets/images/lower-level-bathroom-tub-1200.jpg", sourceCategory: "owner-provided lower level bathroom photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout room-by-room showcase" },
  { file: "assets/images/front-deck-forest-seating-1200.jpg", sourceCategory: "owner-provided front deck photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout outdoor planning showcase" },
  { file: "assets/images/driveway-arrival-parking-1200.jpg", sourceCategory: "owner-provided driveway and exterior photo", status: "owner-approved public derivative", approvedForPublicUse: true, approvedOn: "2026-07-22", use: "sleeping/layout parking and arrival showcase" }
];
