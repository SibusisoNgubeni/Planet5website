import { useEffect } from "react";
import { SITE } from "../data/seo";

function setTag(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}
const meta = (key, val, attr = "name") =>
  setTag(`meta[${attr}="${key}"]`, () => document.createElement("meta"), { [attr]: key, content: val });

// Per-route title, description, canonical, Open Graph and optional JSON-LD.
export default function useSeo({ title, description, path = "/", jsonLd }) {
  useEffect(() => {
    const url = SITE.url + path;
    document.title = title;
    meta("description", description);
    meta("og:title", title, "property");
    meta("og:description", description, "property");
    meta("og:url", url, "property");
    meta("og:locale", "en_ZA", "property");
    setTag('link[rel="canonical"]', () => document.createElement("link"), { rel: "canonical", href: url });
    let ld = document.getElementById("ld-page");
    if (jsonLd) {
      if (!ld) { ld = document.createElement("script"); ld.id = "ld-page"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) ld.remove();
  }, [title, description, path, jsonLd]);
}
