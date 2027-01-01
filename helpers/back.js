"use strict";

// The page a form was sent from, as a path on this site, or `fallback` if the browser didn't say
// or it was another site. Extra leading slashes are dropped: "//host/x" would leave the site.
module.exports = function (req, fallback) {
  const referer = req.get("Referer");
  if (!referer) return fallback;
  try {
    const url = new URL(referer);
    if (url.host !== req.get("host")) return fallback;
    return url.pathname.replace(/^\/+/, "/") + url.search;
  } catch {
    return fallback;
  }
};
