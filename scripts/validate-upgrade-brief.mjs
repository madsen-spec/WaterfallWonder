import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { analytics, bookingLinks, pages, propertyFacts, publicDomain } from "./site-data.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const publicPageFiles = pages.map((page) => page.file);
const allHtmlFiles = [...publicPageFiles, "404.html"];

function normalize(value) {
  return String(value).replace(/\r\n?/g, "\n").trim();
}

function decodeEntities(value) {
  const named = new Map([
    ["amp", "&"], ["lt", "<"], ["gt", ">"], ["quot", "\""], ["apos", "'"],
    ["nbsp", " "], ["middot", "·"], ["rsquo", "’"], ["lsquo", "‘"],
    ["rdquo", "”"], ["ldquo", "“"], ["ndash", "–"], ["mdash", "—"]
  ]);
  return String(value).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, key) => {
    if (key.startsWith("#")) {
      const radix = key[1]?.toLowerCase() === "x" ? 16 : 10;
      const digits = radix === 16 ? key.slice(2) : key.slice(1);
      const codePoint = Number.parseInt(digits, radix);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : entity;
    }
    return named.get(key.toLowerCase()) ?? entity;
  });
}

function withoutScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, " ")
    .replace(/<template\b[^>]*>[\s\S]*?<\/template\s*>/gi, " ");
}

function visibleText(markup) {
  return decodeEntities(withoutScriptsAndStyles(markup).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function inlineText(markup) {
  return decodeEntities(String(markup).replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
  return decodeEntities(match?.[1] ?? match?.[2] ?? "");
}

function metaContent(html, attributeName, attributeValue) {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((candidate) => attribute(candidate, attributeName).toLowerCase() === attributeValue.toLowerCase());
  return tag ? attribute(tag, "content") : "";
}

function jsonLdObjects(html, file) {
  const objects = [];
  for (const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)) {
    try {
      objects.push(JSON.parse(block[1]));
    } catch (error) {
      errors.push(`Invalid JSON-LD in ${file}: ${error.message}`);
    }
  }
  return objects;
}

function collectTyped(value, type, results = []) {
  if (!value || typeof value !== "object") return results;
  if (Array.isArray(value)) {
    value.forEach((item) => collectTyped(item, type, results));
    return results;
  }
  const valueTypes = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
  if (valueTypes.includes(type)) results.push(value);
  Object.values(value).forEach((child) => collectTyped(child, type, results));
  return results;
}

function prohibitedSchemaPaths(value, trail = [], results = []) {
  const prohibitedKeys = new Set(["aggregateRating", "priceRange", "offers", "streetAddress", "geo", "telephone"]);
  if (!value || typeof value !== "object") return results;
  if (Array.isArray(value)) {
    value.forEach((item, index) => prohibitedSchemaPaths(item, [...trail, index], results));
    return results;
  }
  for (const [key, child] of Object.entries(value)) {
    if (prohibitedKeys.has(key)) results.push([...trail, key].join("."));
    if (key === "@type" && (child === "Review" || (Array.isArray(child) && child.includes("Review")))) {
      results.push([...trail, "@type=Review"].join("."));
    }
    prohibitedSchemaPaths(child, [...trail, key], results);
  }
  return results;
}

function faqItems(html) {
  const result = [];
  for (const details of html.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details\s*>/gi)) {
    const question = details[1].match(/<summary\b[^>]*>([\s\S]*?)<\/summary\s*>/i)?.[1];
    const answer = details[1].match(/<p\b[^>]*>([\s\S]*?)<\/p\s*>/i)?.[1];
    if (question && answer) result.push({ name: inlineText(question), text: inlineText(answer) });
  }
  return result;
}

function vacationRentalExpected() {
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: "Waterfall Wonder",
    alternateName: "Waterfall Wonder (Poconos)",
    url: "https://waterfall-wonder.com/",
    image: ["https://waterfall-wonder.com/assets/images/cabin-waterfall-aerial-1800.jpg"],
    description: "Poconos vacation cabin overlooking Winona Falls in Saw Creek Estates, Bushkill, PA. Sleeps up to 12 with 2 kings, 4 queens, and a queen sleeper sofa; covered hot tub, game room, tiki bar deck, two wood-burning fireplaces, and dogs by approval.",
    address: { "@type": "PostalAddress", addressLocality: "Bushkill", addressRegion: "PA", addressCountry: "US" },
    petsAllowed: "Dogs by approval; per-dog fee applies",
    numberOfBedrooms: 4,
    numberOfBathroomsTotal: 3,
    occupancy: { "@type": "QuantitativeValue", maxValue: 12 },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Covered hot tub", value: true },
      { "@type": "LocationFeatureSpecification", name: "Waterfall views (Winona Falls)", value: true },
      { "@type": "LocationFeatureSpecification", name: "Game room with pool table, arcade machines, and VR", value: true },
      { "@type": "LocationFeatureSpecification", name: "Tiki bar deck with TV and gas grill", value: true },
      { "@type": "LocationFeatureSpecification", name: "Fire pit and fire table", value: true },
      { "@type": "LocationFeatureSpecification", name: "Two wood-burning fireplaces", value: true },
      { "@type": "LocationFeatureSpecification", name: "High-speed Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Washer and dryer", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dog-friendly by approval", value: true }
    ],
    sameAs: [bookingLinks.airbnb, bookingLinks.vrbo, bookingLinks.instagram, bookingLinks.wanderHome]
  };
}

const expectedRobots = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://waterfall-wonder.com/sitemap.xml`;

const expectedLlms = `# Waterfall Wonder
> Private Poconos vacation rental overlooking Winona Falls in Saw Creek Estates, Bushkill, Pennsylvania. Sleeps up to 12.

## Facts
- Sleeps: up to 12 guests (maximum occupancy 12)
- Beds: 2 kings, 4 queens, and a queen sleeper sofa (Loft); 3 bathrooms
- Sleeping spaces: Master (king, en suite, private deck), Deer (queen), Bear (queen), Raccoon (queen), Cove open area (king), Loft open area (queen + queen sleeper sofa)
- Amenities: covered hot tub; game room with pool table, arcade machines, Oculus VR, and Xbox; tiki bar deck with TV and gas grill; fire pit and fire table; two wood-burning fireplaces (firewood provided); telescope; hammock; waterfall-view swing; seasonal outdoor shower; basketball hoop; sunroom; record player; work desk; washer/dryer; high-speed Wi-Fi; Roku TVs throughout; pack 'n play and high chair
- Dogs: welcome by approval through WanderHome; per-dog fee applies; crates, bowls, treats, and waste bags provided
- Access: numerous steps at every entrance; not suitable for guests with mobility impairments
- Waterfall: Winona Falls is a natural feature with steep terrain and no maintained path to the water
- Community: Saw Creek Estates (private ski area, pools, lakes, beach, courts, fitness center — subject to community rules and fees)
- Pricing: live rates only at the WanderHome listing

## Booking
- Book/check dates: https://www.gowanderhome.com/pocono-cabin-rentals/waterfall-wonder-(poconos)
- Airbnb: https://www.airbnb.com/rooms/1322697503906414464
- Vrbo: https://www.vrbo.com/4388577
- Guest inquiries: call/text 267-921-1787 or reservations@gowanderhome.com

## Pages
- https://waterfall-wonder.com/ : Overview, photos, amenities, FAQ
- https://waterfall-wonder.com/sleeping-layout-poconos-cabin/ : Room-by-room sleeping layout
- https://waterfall-wonder.com/guest-guide/safety-and-access-notes/ : Steps, terrain, weather, fire, pet rules
- https://waterfall-wonder.com/things-to-do-near-winona-falls/ : Local guide`;

const htmlByFile = new Map();
for (const file of allHtmlFiles) {
  htmlByFile.set(file, await readFile(path.join(root, ...file.split("/")), "utf8"));
}

const seenTitles = new Map();
const seenDescriptions = new Map();
const bannedVisiblePatterns = [
  /\bnot stated\b/i,
  /\bnot currently confirmed\b/i,
  /\bnot confirmed\b/i,
  /\bchecked on\b/i,
  /\bwas checked on\b/i,
  /\bas of (?:the )?[A-Z][a-z]+ \d{1,2}, \d{4} check\b/i,
  /\bdetails may be outdated\b/i,
  /\blegal bedroom\b/i,
  /\bTBD\b/i,
  /\bTODO\b/i,
  /\blorem\b/i
];

for (const [file, html] of htmlByFile) {
  const publicMarkup = withoutScriptsAndStyles(html);
  const visible = visibleText(publicMarkup);

  for (const pattern of bannedVisiblePatterns) {
    if (pattern.test(visible)) errors.push(`Banned visible copy in ${file}: ${pattern}`);
  }
  if (visible.includes("[")) errors.push(`Possible bracketed placeholder remains in ${file}.`);
  if (visible.includes("$")) errors.push(`A dollar symbol appears in rendered copy: ${file}`);
  if (/\b(?:sleeps?|capacity|maximum occupancy|up to)\s+(?:13|14|15)\b|\b(?:13|14|15)\s+guests?\b/i.test(visible)) {
    errors.push(`Guest capacity above 12 appears in ${file}.`);
  }
  if (/<form\b/i.test(html)) errors.push(`A form appears in ${file}.`);
  if (/<blockquote\b|class=["'][^"']*(?:review-quote|guest-quote)/i.test(html)) {
    errors.push(`Guest quote markup is present even though live review text was unavailable: ${file}`);
  }
  if (/James\s+Madsen/i.test(visible)) errors.push(`Owner identity appears in public copy: ${file}`);

  for (const link of html.matchAll(/<a\b[^>]*\bhref=(?:"([^"]*)"|'([^']*)')[^>]*>/gi)) {
    const href = link[1] ?? link[2] ?? "";
    if (/index\.html/i.test(href) && !/^https?:/i.test(href)) errors.push(`Internal index.html link remains in ${file}: ${href}`);
  }
  const brand = html.match(/<a\b[^>]*class=["'][^"']*\bbrand\b[^"']*["'][^>]*>/i)?.[0] || "";
  if (attribute(brand, "href") !== "/") errors.push(`Header logo does not link to / in ${file}.`);

  for (const tag of html.matchAll(/<img\b[^>]*>/gi)) {
    const src = attribute(tag[0], "src");
    const alt = attribute(tag[0], "alt").trim();
    if (!alt) errors.push(`Image has empty alt text in ${file}: ${src || "missing src"}`);
    if (/waterfall/i.test(path.basename(src)) && !/Winona Falls/i.test(alt)) {
      errors.push(`Waterfall image alt does not name Winona Falls in ${file}: ${src}`);
    }
  }
  if (/data-lightbox-image/i.test(html)) errors.push(`The empty initial lightbox image remains in ${file}.`);

  const sleeperLines = publicMarkup.split(/\r?\n/).filter((line) => /sleeper sofa/i.test(visibleText(line)));
  for (const line of sleeperLines) {
    if (!/Loft/i.test(visibleText(line))) errors.push(`Sleeper-sofa copy omits the Loft in ${file}: ${visibleText(line)}`);
  }

  const boilerplateCount = (visible.match(/WanderHome (?:is|remains) the live booking destination/gi) || []).length;
  if (boilerplateCount > 1) errors.push(`WanderHome boilerplate appears ${boilerplateCount} times in ${file}.`);

  const title = decodeEntities(html.match(/<title>([^<]*)<\/title>/i)?.[1] || "").trim();
  const description = metaContent(html, "name", "description");
  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0] || "";
  const canonicalUrl = attribute(canonical, "href");
  const ogTitle = metaContent(html, "property", "og:title");
  const ogDescription = metaContent(html, "property", "og:description");
  const ogUrl = metaContent(html, "property", "og:url");
  if (file !== "404.html") {
    if (title.length > 60) errors.push(`Title exceeds 60 characters in ${file}: ${title.length}`);
    if (description.length > 160) errors.push(`Meta description exceeds 160 characters in ${file}: ${description.length}`);
    if (ogTitle !== title) errors.push(`og:title does not match title in ${file}.`);
    if (ogDescription !== description) errors.push(`og:description does not match description in ${file}.`);
    if (ogUrl !== canonicalUrl) errors.push(`og:url does not match canonical in ${file}.`);
    seenTitles.set(title, [...(seenTitles.get(title) || []), file]);
    seenDescriptions.set(description, [...(seenDescriptions.get(description) || []), file]);
  }

  const schemas = jsonLdObjects(html, file);
  schemas.forEach((schema) => prohibitedSchemaPaths(schema).forEach((field) => errors.push(`Prohibited schema field in ${file}: ${field}`)));
  if (file !== "404.html") {
    const visibleFaqs = faqItems(html);
    const schemaFaqs = schemas.flatMap((schema) => collectTyped(schema, "FAQPage"));
    if (visibleFaqs.length && schemaFaqs.length !== 1) errors.push(`Expected one FAQPage object in ${file}; found ${schemaFaqs.length}.`);
    if (visibleFaqs.length && schemaFaqs.length === 1) {
      const schemaItems = Array.isArray(schemaFaqs[0].mainEntity) ? schemaFaqs[0].mainEntity : [];
      const normalizedSchemaItems = schemaItems.map((item) => ({ name: item?.name || "", text: item?.acceptedAnswer?.text || "" }));
      if (JSON.stringify(normalizedSchemaItems) !== JSON.stringify(visibleFaqs)) errors.push(`FAQPage text does not match rendered FAQs in ${file}.`);
    }
    if (file !== "index.html") {
      const breadcrumbs = schemas.flatMap((schema) => collectTyped(schema, "BreadcrumbList"));
      if (breadcrumbs.length !== 1) errors.push(`Expected one BreadcrumbList in ${file}; found ${breadcrumbs.length}.`);
      const items = breadcrumbs[0]?.itemListElement || [];
      const page = pages.find((candidate) => candidate.file === file);
      const expectedUrl = new URL(page.path, publicDomain).toString();
      if (items.length !== 2 || items[0]?.item !== publicDomain || items[1]?.item !== expectedUrl) {
        errors.push(`BreadcrumbList does not use Home and the clean page URL in ${file}.`);
      }
    }
  }
}

for (const [title, files] of seenTitles) if (files.length > 1) errors.push(`Duplicate title "${title}" in ${files.join(", ")}.`);
for (const [description, files] of seenDescriptions) if (files.length > 1) errors.push(`Duplicate meta description in ${files.join(", ")}.`);

const home = htmlByFile.get("index.html");
const homeSchemas = jsonLdObjects(home, "index.html");
const rentals = homeSchemas.flatMap((schema) => collectTyped(schema, "VacationRental"));
if (rentals.length !== 1 || JSON.stringify(rentals[0]) !== JSON.stringify(vacationRentalExpected())) {
  errors.push("Homepage VacationRental schema does not match the approved brief object.");
}
if (!/<title>Waterfall Wonder \| Poconos Cabin Overlooking Winona Falls<\/title>/i.test(home)) {
  errors.push("Homepage title does not use the approved Winona Falls title.");
}
if (!/<h2\b[^>]*>Winona Falls gives the house its rhythm\.<\/h2>/i.test(home)) {
  errors.push("Homepage is missing the approved Winona Falls H2.");
}

const requiredMetadata = new Map([
  ["index.html", {
    title: "Waterfall Wonder | Poconos Cabin Overlooking Winona Falls",
    description: "A Poconos cabin overlooking Winona Falls — covered hot tub, game room, tiki bar deck, two fireplaces, sleeps 12, dogs by approval. Book via WanderHome."
  }],
  ["sleeping-layout-poconos-cabin/index.html", {
    title: "Sleeping Layout & Bedrooms | Waterfall Wonder, Bushkill PA",
    description: "Where 12 guests sleep at Waterfall Wonder: 2 kings, 4 queens, a queen sleeper sofa in the Loft, and 3 bathrooms across three levels."
  }],
  ["guest-guide/safety-and-access-notes/index.html", {
    title: "Safety & Access Notes | Waterfall Wonder",
    description: "What to know before staying at Waterfall Wonder: stairs at every entrance, steep natural terrain at Winona Falls, weather, fire rules, and dog approval."
  }],
  ["things-to-do-near-winona-falls/index.html", {
    title: "Things to Do Near Winona Falls & Bushkill | Waterfall Wonder",
    description: "Plan days around Waterfall Wonder: Bushkill Falls, Delaware Water Gap, Shawnee Mountain, Stroudsburg, Milford, and rainy-day backups near Bushkill, PA."
  }]
]);
for (const [file, expected] of requiredMetadata) {
  const html = htmlByFile.get(file);
  const title = decodeEntities(html.match(/<title>([^<]*)<\/title>/i)?.[1] || "").trim();
  const description = metaContent(html, "name", "description");
  if (title !== expected.title) errors.push(`Required title changed in ${file}.`);
  if (description !== expected.description) errors.push(`Required meta description changed in ${file}.`);
}
if (!/Waterfall Wonder holds a 5\.0 rating across 58 Airbnb reviews and a 9\.8 guest rating on Vrbo\./i.test(visibleText(home))) {
  errors.push("Homepage rating copy is not synced to the live 5.0/58 Airbnb and 9.8 Vrbo figures.");
}

const approvedSectional = "The living room sectional and ottomans give the group extra places to lounge — or crash — but maximum occupancy stays at 12 guests.";
for (const file of ["index.html", "sleeping-layout-poconos-cabin/index.html", "large-group-poconos-cabin/index.html"]) {
  if (!visibleText(htmlByFile.get(file)).includes(approvedSectional)) errors.push(`Approved sectional sentence is missing from ${file}.`);
  if (!visibleText(htmlByFile.get(file)).includes("2 kings, 4 queens + queen sleeper sofa (Loft)")) errors.push(`Approved bed line is missing from ${file}.`);
}

const allVisible = [...htmlByFile.values()].map(visibleText).join(" ");
const emails = [...new Set(allVisible.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])];
if (emails.some((email) => email.toLowerCase() !== "reservations@gowanderhome.com")) errors.push(`Unapproved public email address: ${emails.join(", ")}`);
const phones = [...new Set(allVisible.match(/\b\d{3}-\d{3}-\d{4}\b/g) || [])];
if (phones.some((phone) => phone !== "267-921-1787")) errors.push(`Unapproved public phone number: ${phones.join(", ")}`);
if (!allVisible.includes("267-921-1787") || !allVisible.includes("reservations@gowanderhome.com")) errors.push("Approved WanderHome contact details are missing.");

const runtimeSource = `${[...htmlByFile.values()].join("\n")}\n${await readFile(path.join(root, "script.js"), "utf8")}`;
if (/google-analytics|googletagmanager|\bgtag\s*\(|\bG-[A-Z0-9]+\b|\b(?:GTM|UA|AW|DC)-[A-Z0-9-]+\b|cloudflareinsights|data-cf-beacon|beacon\.min\.js|\bfbq\s*\(|tracking pixel/i.test(runtimeSource)) {
  errors.push("Analytics or tracking code appears outside the governed analytics.js runtime.");
}

for (const file of allHtmlFiles) {
  const html = htmlByFile.get(file);
  const expectedSource = file === "404.html"
    ? "/analytics.js"
    : path.posix.relative(path.posix.dirname(file), "analytics.js") || "analytics.js";
  const analyticsTags = [...html.matchAll(/<script\b[^>]*\bdata-site-analytics=["']ga4["'][^>]*><\/script\s*>/gi)].map((match) => match[0]);
  if (analyticsTags.length !== 1) {
    errors.push(`Expected exactly one governed GA4 loader in ${file}; found ${analyticsTags.length}.`);
    continue;
  }
  const sourceMatch = analyticsTags[0].match(/\bsrc=(?:"([^"]*)"|'([^']*)')/i);
  const source = sourceMatch?.[1] ?? sourceMatch?.[2] ?? "";
  if (source !== expectedSource) errors.push(`Governed GA4 loader has the wrong path in ${file}: ${source || "(missing)"}.`);
  if (!/\basync(?:\s|>)/i.test(analyticsTags[0])) errors.push(`Governed GA4 loader must be non-blocking in ${file}.`);
}

const analyticsRuntime = await readFile(path.join(root, "analytics.js"), "utf8");
const analyticsMeasurementIds = [...new Set(analyticsRuntime.match(/\bG-[A-Z0-9]+\b/g) ?? [])];
if (analytics.measurementId !== "G-VCN2J8QLMM" || analytics.streamId !== "15348863484" || analytics.streamUrl !== publicDomain) {
  errors.push("Governed GA4 configuration does not match the owner-approved 315 Manchester stream.");
}
if (analyticsMeasurementIds.length !== 1 || analyticsMeasurementIds[0] !== analytics.measurementId) {
  errors.push(`analytics.js must contain only approved Measurement ID ${analytics.measurementId}.`);
}
if (!analyticsRuntime.includes("allowedHostnames.has(window.location.hostname)") || !analyticsRuntime.includes("https://www.googletagmanager.com/gtag/js?id=")) {
  errors.push("analytics.js is missing its production-host gate or Google tag loader.");
}
if ((analyticsRuntime.match(/window\.gtag\(["']config["']/g) ?? []).length !== 1) {
  errors.push("analytics.js must configure the approved GA4 stream exactly once.");
}
if (/\bgtag\s*\(\s*["']event["']|\buser_id\b|\buser_data\b|\bemail\b|\bphone_number\b/i.test(analyticsRuntime)) {
  errors.push("analytics.js contains a custom event or personally identifiable information field.");
}
if (/\b(?:GTM|UA|AW|DC)-[A-Z0-9-]+\b|cloudflareinsights|data-cf-beacon|beacon\.min\.js|\bfbq\s*\(|tracking pixel/i.test(analyticsRuntime)) {
  errors.push("analytics.js contains an unapproved tag, advertising destination, or tracking provider.");
}

if (normalize(await readFile(path.join(root, "robots.txt"), "utf8")) !== normalize(expectedRobots)) errors.push("robots.txt does not match the brief.");
if (normalize(await readFile(path.join(root, "llms.txt"), "utf8")) !== normalize(expectedLlms)) errors.push("llms.txt does not match the brief.");
if (normalize(await readFile(path.join(root, "_redirects"), "utf8")) !== "/index.html / 301") errors.push("_redirects does not match the brief.");

const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
const sitemapPages = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort();
const expectedSitemapPages = pages.map((page) => new URL(page.path, publicDomain).toString()).sort();
if (JSON.stringify(sitemapPages) !== JSON.stringify(expectedSitemapPages)) errors.push("sitemap.xml does not exactly match the published page inventory.");

if (propertyFacts.maximumOccupancy !== 12 || propertyFacts.airbnbReviewCount !== 58 || propertyFacts.vrboRating !== "9.8") {
  errors.push("Governed property facts are not synced to the approved occupancy and live ratings.");
}

if (errors.length) {
  errors.forEach((error) => console.error(`ERROR: ${error}`));
  console.error(`Upgrade brief validation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(`Upgrade brief valid: ${publicPageFiles.length} published pages, clean schema, governed copy and analytics, and required root files.`);
