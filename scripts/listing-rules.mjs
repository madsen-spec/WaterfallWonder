// Keep the public pages, social preview fields, FAQ markup and text summary
// free of unconfirmed claims even when edited outside the copy editor.
const guestNumber = String.raw`(?:\d+|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen)`;
const numericOccupancy = new RegExp(
  String.raw`\b(?:sleeps?|sleeps?\s+up\s+to|room\s+for|groups?\s+(?:of|up\s+to)|(?:maximum\s+)?occupancy|guest\s+limit|up\s+to)\s*[:–-]?\s*${guestNumber}\b|\b${guestNumber}[ \t-]+(?:overnight\s+)?(?:people|guests?|persons?|occupants?)\b`,
  "i"
);

export function validateListing(file, markup, visible, facts) {
  const errors = [];
  const fail = (message) => errors.push(file + ": " + message);
  const meta = [...markup.matchAll(/<meta\b[^>]*\bcontent="([^"]*)"/gi)].map(match => match[1]);
  const json = [...markup.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
  const alt = [...markup.matchAll(/\b(?:alt|aria-label|data-caption)="([^"]*)"/gi)].map(match => match[1]);
  const copy = [visible, ...meta, ...json, ...alt].join("\n").replace(/&nbsp;|&#160;/gi," ");
  if (facts.maximumOccupancy !== null || numericOccupancy.test(copy) ||
      /"(?:occupancy|maximumAttendeeCapacity)"\s*:/i.test(copy)) {
    fail("Guest limit requires a reconciled approval before publishing a count.");
  }
  if (/(?:or crash|sleep on the sectional|queen sleeper sofa|double sleeper sofa|open sleeping areas?)/i.test(copy)) {
    fail("Unconfirmed sleeping arrangement.");
  }
  if (facts.petDogLimit !== 2 || /\b(?:[3-9]|three|four|five)\s+(?:pet dogs?|dogs?|pets)\b/i.test(copy)) {
    fail("Pet terms conflict with the community rule.");
  }
  if (/lower costs|faster approval|ms\.? pac[- ]?man|firewood (?:is )?provided|complimentary (?:soft|hard) beverages/i.test(copy)) {
    fail("Unverified price, timing or inventory promise.");
  }
  if (/\b(?:five|six|5|6)\s+(?:amenity\s+)?fobs\b/i.test(copy)) fail("Do not promise a fob count.");
  if (!/^[0-9]+-[A-Z]+$/.test(facts.permit.number) ||
      !visible.includes("Lehman Township short-term rental permit " + facts.permit.number)) {
    fail("Rental permit number missing or inconsistent.");
  }
  if (file === "pet-friendly-poconos-cabin/index.html" && !/two pet dogs/i.test(visible)) fail("Missing pet limit.");
  if (file === "index.html") {
    const date = new Date(facts.ratingsObservedOn + "T00:00:00Z");
    const when = date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    if (!Number.isSafeInteger(facts.airbnbReviewCount) || facts.airbnbReviewCount < 1 ||
        !visible.includes("Ratings as of " + when) ||
        !visible.includes(facts.airbnbRating + "/5 · " + facts.airbnbReviewCount + " reviews") ||
        !visible.includes(facts.vrboRating + "/10") ||
        !visible.includes("Airbnb " + facts.airbnbRating) || !visible.includes("Vrbo " + facts.vrboRating)) {
      fail("Rating panels must match the observed scores, date and review count.");
    }
    for (const match of visible.matchAll(/\b(\d+)\s+(?:Airbnb\s+)?reviews\b/gi)) {
      if (Number(match[1]) !== facts.airbnbReviewCount) fail("Conflicting review count.");
    }
    if (!/confirm (?:the )?(?:hot tub )?availability/i.test(visible)) fail("Hot tub photo needs a service-status caveat.");
  }
  return errors;
}
