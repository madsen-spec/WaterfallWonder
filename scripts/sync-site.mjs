import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { analytics, bookingLinks, pages, propertyFacts, publicDomain } from "./site-data.mjs";
import { applyCopyOverrides, effectiveContentModifiedOn, loadCopyRegistry } from "./visual-copy-model.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const refreshContent = process.argv.includes("--refresh-content");

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function absoluteUrl(pagePath = "") {
  return new URL(pagePath, publicDomain).toString();
}

function analyticsScriptReference(page) {
  if (page.file === "404.html") return "/analytics.js";
  return path.posix.relative(path.posix.dirname(page.file), "analytics.js") || "analytics.js";
}

function renderAnalyticsLoader(page) {
  return `    <script async src="${analyticsScriptReference(page)}" data-site-analytics="ga4"></script>`;
}

function syncAnalyticsLoader(text, page) {
  const withoutExistingLoader = text.replace(/\s*<script\b[^>]*\bdata-site-analytics=["']ga4["'][^>]*><\/script\s*>/gi, "");
  return replaceRequired(withoutExistingLoader, /<head>/i, `<head>\n${renderAnalyticsLoader(page)}`, "analytics loader", page.file);
}

function renderAnalyticsRuntime() {
  return `(() => {
  "use strict";

  const measurementId = ${JSON.stringify(analytics.measurementId)};
  const allowedHostnames = new Set(${JSON.stringify(analytics.allowedHostnames)});

  if (!allowedHostnames.has(window.location.hostname)) return;
  if (document.querySelector("script[data-waterfall-wonder-google-tag]")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const googleTag = document.createElement("script");
  googleTag.async = true;
  googleTag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  googleTag.dataset.waterfallWonderGoogleTag = "true";
  document.head.append(googleTag);
})();
`;
}

function renderButtonIcon() {
  return `<svg class="button__icon" aria-hidden="true" viewBox="0 0 24 24" focusable="false">
          <path d="M5 12h12M13 6l6 6-6 6"></path>
        </svg>`;
}

function renderHeader(page) {
  const brandHref = "/";
  const navLinks = [
    ["House", "/#gallery"],
    ["Waterfall", "/#waterfall"],
    ["Rooms &amp; baths", "/sleeping-layout-poconos-cabin/#floor-plan"],
    ["Local guide", "/things-to-do-near-winona-falls/"],
    ["Safety &amp; access", "/guest-guide/safety-and-access-notes/"],
    ["Contact", "/#contact"]
  ];

  const renderedNav = navLinks
    .map(([label, href]) => `        <a href="${href}">${label}</a>`)
    .join("\n");

  return `<header class="site-header" data-header>
      <a class="brand" href="${brandHref}" aria-label="Waterfall Wonder home">
        <svg class="brand__mark" viewBox="0 0 62 50" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-hidden="true" focusable="false">
          <path d="M6 33h9m-4-1V13M5 24l6-7 6 7M3 30l8-8 7 7M7 18l4-6 4 6M24 30V3m-5 9 5-9 5 9m-12 7 7-9 7 9m-15 7 8-9 7 8m-14 6 7-7 4 5"/>
          <path d="M1 36c13 0 16-4 24-4 8 0 7 6 3 9m-4-9c7 0 2 8 0 10m2-10c12 0 13-6 20-6h14M35 31c3 2 1 7-1 10M42 28c1 4-2 9-3 12M8 42c7-2 10-1 13 1s6 3 12 1c8-3 10 1 16 0m-33 3c9 3 16 2 21 0M46 32l8-1m-9 5h5"/>
          <path d="M43 24V11l-5 7m10 0-5-7m-8 14 8-9 6 7m4 1V6m-5 7 5-8 5 8m-10 7 5-8 7 9"/>
        </svg>
        <span class="brand__text">Waterfall Wonder</span>
      </a>
      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Open site navigation">
        <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
          <path d="M4 7h16M4 12h16M4 17h16"></path>
        </svg>
      </button>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">
${renderedNav}
      </nav>
      <a class="button button--small button--light" href="${bookingLinks.wanderHome}" target="_blank" rel="noopener noreferrer" aria-label="Check dates on WanderHome (opens in a new tab)" data-guest-action="dates">
        Check dates
        <svg class="button__icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"></path></svg>
      </a>
    </header>`;
}

function renderFooter(page) {
  return `<footer class="site-footer">
      <div>
        <p class="footer-brand">Waterfall Wonder</p>
        <p>Waterfall-view Poconos cabin in Bushkill, Pennsylvania.</p>
        <p class="footer-permit">Lehman Township short-term rental permit ${escapeAttribute(propertyFacts.permit.number)}</p>
        <p class="footer-analytics">This site uses Google Analytics and Cloudflare Web Analytics to understand visits. Google Analytics may use cookies. <a href="https://policies.google.com/technologies/partner-sites">How Google uses site data</a>.</p>
      </div>
      <nav aria-label="Footer links">
        <a href="/things-to-do-near-winona-falls/">Local Guide</a>
        <a href="${bookingLinks.wanderHome}" target="_blank" rel="noopener noreferrer" data-guest-action="listing">WanderHome booking details<span class="visually-hidden">; opens in a new tab</span></a>
        <a href="${bookingLinks.airbnb}" target="_blank" rel="noopener noreferrer" data-guest-action="listing">Airbnb<span class="visually-hidden">; opens in a new tab</span></a>
        <a href="${bookingLinks.vrbo}" target="_blank" rel="noopener noreferrer" data-guest-action="listing">Vrbo<span class="visually-hidden">; opens in a new tab</span></a>
        <a href="${bookingLinks.instagram}" target="_blank" rel="noopener noreferrer">Instagram<span class="visually-hidden">; opens in a new tab</span></a>
      </nav>
    </footer>`;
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

function visibleText(markup) {
  return decodeEntities(String(markup).replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function faqItems(html) {
  const items = [];
  for (const details of html.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details\s*>/gi)) {
    const question = details[1].match(/<summary\b[^>]*>([\s\S]*?)<\/summary\s*>/i)?.[1];
    const answer = details[1].match(/<p\b[^>]*>([\s\S]*?)<\/p\s*>/i)?.[1];
    if (!question || !answer) continue;
    items.push({
      "@type": "Question",
      name: visibleText(question),
      acceptedAnswer: { "@type": "Answer", text: visibleText(answer) }
    });
  }
  return items;
}

function vacationRentalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: propertyFacts.name,
    alternateName: propertyFacts.alternateName,
    url: publicDomain,
    image: [`${publicDomain}assets/images/cabin-waterfall-aerial-1800.jpg`],
    description: pages[0].description,
    address: { "@type": "PostalAddress", addressLocality: "Bushkill", addressRegion: "PA", addressCountry: "US" },
    petsAllowed: "Up to two pet dogs with prior WanderHome approval and a fee per pet dog",
    numberOfBedrooms: propertyFacts.bedrooms,
    numberOfBathroomsTotal: propertyFacts.bathrooms,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Waterfall views (Winona Falls)", value: true },
      { "@type": "LocationFeatureSpecification", name: "Game room with pool table", value: true },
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

function structuredDataFor(html, page) {
  const schemas = [];
  if (page.file === "index.html") {
    schemas.push(vacationRentalSchema());
  } else if (page.file !== "404.html") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: publicDomain },
        { "@type": "ListItem", position: 2, name: page.title.split("|")[0].trim(), item: absoluteUrl(page.path) }
      ]
    });
  }
  const faqs = faqItems(html);
  if (faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${absoluteUrl(page.path)}#faq`,
      mainEntity: faqs
    });
  }
  return schemas;
}

function syncStructuredData(html, page) {
  const scriptPattern = /\s*<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script\s*>/gi;
  const withoutStructuredData = html.replace(scriptPattern, "");
  const schemas = structuredDataFor(withoutStructuredData, page);
  if (!schemas.length) return withoutStructuredData;
  const scripts = schemas
    .map((schema) => `    <script type="application/ld+json">\n${JSON.stringify(schema, null, 2).split("\n").map((line) => `      ${line}`).join("\n")}\n    </script>`)
    .join("\n");
  return withoutStructuredData.replace(/\s*<\/head>/i, `\n\n${scripts}\n  </head>`);
}

function cleanInternalIndexLinks(html, page) {
  const origin = new URL(publicDomain).origin;
  return html.replace(/href=(["'])([^"']*index\.html(?:\?[^"'#]*)?(?:#[^"']*)?)\1/gi, (match, quote, rawHref) => {
    let url;
    try {
      url = new URL(rawHref, absoluteUrl(page.path));
    } catch {
      return match;
    }
    if (url.origin !== origin || !/\/index\.html$/i.test(url.pathname)) return match;
    const cleanPath = url.pathname.replace(/index\.html$/i, "");
    return `href=${quote}${cleanPath}${url.search}${url.hash}${quote}`;
  });
}

function renderMobileBooking() {
  return `<a class="mobile-booking" href="${bookingLinks.wanderHome}" target="_blank" rel="noopener noreferrer" data-guest-action="dates">Check dates on WanderHome<span class="visually-hidden">; opens in a new tab</span></a>`;
}

function replaceRequired(text, pattern, replacement, label, file) {
  if (!pattern.test(text)) {
    throw new Error(`Missing ${label} in ${file}`);
  }
  return text.replace(pattern, replacement);
}

function syncSharedChrome(text, page) {
  text = replaceRequired(text, /<header class="site-header[^"]*"[\s\S]*?<\/header>/, renderHeader(page), "site header", page.file);
  text = replaceRequired(text, /<footer class="site-footer">[\s\S]*?<\/footer>/, renderFooter(page), "site footer", page.file);
  text = replaceRequired(text, /<a class="mobile-booking"[\s\S]*?<\/a>/, renderMobileBooking(), "mobile booking CTA", page.file);
  return text;
}

function syncPage(text, page) {
  const url = absoluteUrl(page.path);
  const imageUrl = absoluteUrl(page.ogImage);
  const escapedTitle = escapeAttribute(page.title);
  const escapedDescription = escapeAttribute(page.description);
  const escapedOgTitle = escapeAttribute(page.ogTitle ?? page.title);
  const escapedOgDescription = escapeAttribute(page.ogDescription ?? page.description);

  // When the production domain changes, replace the prior canonical base in
  // structured data and other generated absolute URLs before syncing the
  // individual metadata fields below.
  const existingCanonical = text.match(/<link rel="canonical" href="([^"]*)">/)?.[1];
  if (existingCanonical) {
    const existingBase = page.path
      ? existingCanonical.slice(0, -page.path.length)
      : existingCanonical;
    if (existingBase && existingBase !== publicDomain) {
      text = text.replaceAll(existingBase, publicDomain);
    }
  }

  text = syncAnalyticsLoader(text, page);
  text = replaceRequired(text, /<title>[^<]*<\/title>/, `<title>${escapedTitle}</title>`, "title", page.file);
  text = replaceRequired(text, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapedDescription}">`, "meta description", page.file);
  text = replaceRequired(text, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, "canonical URL", page.file);
  text = replaceRequired(text, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapedOgTitle}">`, "og:title", page.file);
  text = replaceRequired(text, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapedOgDescription}">`, "og:description", page.file);
  text = replaceRequired(text, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`, "og:url", page.file);
  text = replaceRequired(text, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${imageUrl}">`, "og:image", page.file);
  text = replaceRequired(text, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapedOgTitle}">`, "twitter:title", page.file);
  text = replaceRequired(text, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapedOgDescription}">`, "twitter:description", page.file);
  text = replaceRequired(text, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${imageUrl}">`, "twitter:image", page.file);
  text = syncSharedChrome(text, page);
  text = cleanInternalIndexLinks(text, page);

  // Page modification dates are page-specific. Source and claim verification
  // dates are deliberately never rewritten by this synchronizer.
  text = text.replace(/"dateModified":\s*"[^"]+"/g, `"dateModified": "${page.contentModifiedOn}"`);

  return text;
}

function syncSitemap(text, copyRegistry) {
  const existingHomeUrl = text.match(/<url>\s*<loc>([^<]+)<\/loc>/m)?.[1];
  const configuredHomeUrl = absoluteUrl("");
  if (existingHomeUrl && existingHomeUrl !== configuredHomeUrl) {
    text = text.replaceAll(existingHomeUrl, configuredHomeUrl);
  }

  for (const page of pages) {
    const loc = absoluteUrl(page.path);
    const modifiedOn = effectiveContentModifiedOn(copyRegistry, page.file, page.contentModifiedOn);
    const urlBlockPattern = new RegExp(`(<url>\\s*<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}<\\/loc>\\s*<lastmod>)([^<]+)(<\\/lastmod>)`, "m");
    text = text.replace(urlBlockPattern, `$1${modifiedOn}$3`);
  }
  return text;
}

function syncRobots(text) {
  return `User-agent: *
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

Sitemap: ${absoluteUrl("sitemap.xml")}
`;
}

function syncManifest(text) {
  const manifest = JSON.parse(text);
  const publicPath = new URL(publicDomain).pathname || "/";
  manifest.start_url = publicPath;
  manifest.scope = publicPath;
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

const changed = [];
const copyRegistry = await loadCopyRegistry();
if (refreshContent) {
  const savedOverrides = copyRegistry.pages
    .flatMap((page) => page.entries || [])
    .filter((entry) => entry.overrideHtml != null);
  if (savedOverrides.length) {
    throw new Error("Refusing to refresh generated content while saved Visual Copy Editor overrides exist.");
  }
}

for (const page of pages) {
  const pagePath = path.join(root, page.file);
  const before = await readFile(pagePath, "utf8");
  const effectivePage = {
    ...page,
    contentModifiedOn: effectiveContentModifiedOn(copyRegistry, page.file, page.contentModifiedOn),
  };
  const synced = syncPage(before, effectivePage);
  const copied = refreshContent ? synced : applyCopyOverrides(synced, page.file, copyRegistry, { strict: true });
  const after = syncStructuredData(copied, effectivePage);
  if (after !== before) {
    if (!checkOnly) await writeFile(pagePath, after);
    changed.push(page.file);
  }
}

const notFoundPage = { file: "404.html" };
const notFoundPath = path.join(root, notFoundPage.file);
const notFoundBefore = await readFile(notFoundPath, "utf8");
const notFoundSynced = syncAnalyticsLoader(cleanInternalIndexLinks(syncSharedChrome(notFoundBefore, notFoundPage), notFoundPage), notFoundPage);
const notFoundAfter = refreshContent ? notFoundSynced : applyCopyOverrides(notFoundSynced, notFoundPage.file, copyRegistry, { strict: true });
if (notFoundAfter !== notFoundBefore) {
  if (!checkOnly) await writeFile(notFoundPath, notFoundAfter);
  changed.push(notFoundPage.file);
}

const sitemapPath = path.join(root, "sitemap.xml");
const sitemapBefore = await readFile(sitemapPath, "utf8");
const sitemapAfter = syncSitemap(sitemapBefore, copyRegistry);
if (sitemapAfter !== sitemapBefore) {
  if (!checkOnly) await writeFile(sitemapPath, sitemapAfter);
  changed.push("sitemap.xml");
}

const robotsPath = path.join(root, "robots.txt");
const robotsBefore = await readFile(robotsPath, "utf8");
const robotsAfter = syncRobots(robotsBefore);
if (robotsAfter !== robotsBefore) {
  if (!checkOnly) await writeFile(robotsPath, robotsAfter);
  changed.push("robots.txt");
}

const manifestPath = path.join(root, "site.webmanifest");
const manifestBefore = await readFile(manifestPath, "utf8");
const manifestAfter = syncManifest(manifestBefore);
if (manifestAfter !== manifestBefore) {
  if (!checkOnly) await writeFile(manifestPath, manifestAfter);
  changed.push("site.webmanifest");
}

const analyticsRuntimePath = path.join(root, "analytics.js");
const analyticsRuntimeBefore = await readFile(analyticsRuntimePath, "utf8").catch(() => "");
const analyticsRuntimeAfter = renderAnalyticsRuntime();
if (analyticsRuntimeAfter !== analyticsRuntimeBefore) {
  if (!checkOnly) await writeFile(analyticsRuntimePath, analyticsRuntimeAfter);
  changed.push("analytics.js");
}

if (checkOnly) {
  console.log(changed.length ? `Site-data drift found in ${changed.length} files: ${changed.join(", ")}` : "Site data already synced.");
  if (changed.length) process.exitCode = 1;
} else {
  console.log(changed.length ? `Synced ${changed.length} files from site-data.` : "Site data already synced.");
}
