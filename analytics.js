(() => {
  "use strict";

  const measurementId = "G-VCN2J8QLMM";
  const allowedHostnames = new Set(["waterfall-wonder.com","www.waterfall-wonder.com"]);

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
