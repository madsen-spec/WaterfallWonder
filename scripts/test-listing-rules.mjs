import { strict as assert } from "node:assert";
import { propertyFacts } from "./site-data.mjs";
import { validateListing } from "./listing-rules.mjs";

const permit = "Lehman Township short-term rental permit " + propertyFacts.permit.number;
const check = (text, markup = "", facts = propertyFacts) =>
  validateListing("guide/index.html", markup, text + " " + permit, facts);
let count = 0;
for (const copy of [
  "Sleeps up to 12.", "Groups of twelve", "Maximum occupancy 10", "13 guests", "Guest limit: 12",
  "Up to 3 dogs", "Three pet dogs", "six fobs", "5 amenity fobs", "queen sleeper sofa",
  "lounge or crash", "Ms. Pac-Man", "Faster approval", "Lower costs", "firewood provided"
]) {
  assert.ok(check(copy).length, "Stale claim passed: " + copy);
  count++;
}
for (const html of [
  '<meta property="og:description" content="Sleeps up to 12">',
  '<script type="application/ld+json">{"occupancy":{"maxValue":12}}</script>',
  '<script type="application/ld+json">{"text":"Twelve guests"}</script>',
  '<img alt="Room for 12">',
  '<button data-caption="Ms. Pac-Man"></button>'
]) {
  assert.ok(check("Cabin", html).length, "Stale hidden claim passed: " + html);
  count++;
}
assert.ok(validateListing("guide/index.html", "", "Rooms", propertyFacts).length);
assert.ok(check("Rooms", "", { ...propertyFacts, maximumOccupancy: 12 }).length);
assert.deepEqual(check("4 bedrooms, 3 bathrooms. Up to two pet dogs. Confirm hot tub availability."), []);
const ratingDate = new Date(propertyFacts.ratingsObservedOn + "T00:00:00Z").toLocaleDateString("en-US", {year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});
const snapshot = [
  "Ratings as of " + ratingDate, propertyFacts.airbnbRating + "/5 · " + propertyFacts.airbnbReviewCount + " reviews",
  propertyFacts.vrboRating + "/10", "Airbnb " + propertyFacts.airbnbRating, "Vrbo " + propertyFacts.vrboRating,
  "Confirm availability with WanderHome.", permit
].join(" ");
const home = copy => validateListing("index.html", "", copy, propertyFacts);
assert.deepEqual(home(snapshot), []);
for (const stale of [
  snapshot.replace(propertyFacts.airbnbReviewCount + " reviews", "58 reviews"),
  snapshot.replace(ratingDate, "July 27, 2026"), snapshot + " 58 Airbnb reviews",
  snapshot.replace("Confirm availability", "Enjoy the hot tub"), snapshot.replace("Vrbo ", "Legacy ")
]) {
  assert.ok(home(stale).length);
  count++;
}
console.log("Listing checks passed. Rejected " + (count + 2) + " stale or unapproved examples and accepted 2 controls.");
