// Only full-resolution, pixel-identical encodings. Retain src for crawlers
// and external references. Identical originals share one cached resource.
const lossless: Record<string, string> = {
  "/assets/articles/batch-pressure-test-diagram.png": "/assets/lossless/e485ea6cb59ef73b.webp",
  "/assets/articles/batch-rolex-broken-mainspring.png": "/assets/lossless/0e36917a4a9ab51e.webp",
  "/assets/articles/batch-rolex-worn-pivot-1.png": "/assets/lossless/3c783979d3356d12.webp",
  "/assets/articles/batch-rolex-worn-pivot-2.png": "/assets/lossless/c14a7ed2024670b9.webp",
  "/assets/articles/batch-rolex-worn-pivot-3.png": "/assets/lossless/ebb201e5da33048f.webp",
  "/assets/articles/batch-rolex-worn-pivot-4.png": "/assets/lossless/7ae10cb092070f3b.webp",
  "/assets/articles/best-38mm-hamilton-khaki-field.png": "/assets/lossless/8444d15e4b3b64c1.webp",
  "/assets/articles/dive-doxa-sub-300.png": "/assets/lossless/a725afb7d31e06de.webp",
  "/assets/articles/dive-glashutte-seaq.png": "/assets/lossless/94e23e6673022aff.webp",
  "/assets/articles/dive-grand-seiko-ushio-300.png": "/assets/lossless/309269dbbc99a820.webp",
  "/assets/articles/dive-iwc-aquatimer.png": "/assets/lossless/292867878d9652be.webp",
  "/assets/articles/dive-oris-aquis-calibre-400.png": "/assets/lossless/52146fda608c8cc8.webp",
  "/assets/articles/dive-rado-captain-cook.png": "/assets/lossless/bced5533908425d0.webp",
  "/assets/articles/dive-sinn-u1s.png": "/assets/lossless/c34b4c6f7fe45e33.webp",
  "/assets/articles/dive-zenith-defy-extreme.png": "/assets/lossless/c2be63f8899a244a.webp",
  "/assets/articles/source-hero-baume-and-mercier-watches-and-repairs.png": "/assets/lossless/da64d1942fa7a576.webp",
  "/assets/articles/source-hero-can-rolex-glass-be-scratched.png": "/assets/lossless/b1aac0ab8184c961.webp",
  "/assets/articles/source-hero-common-cartier-watch-problems-chamblee.png": "/assets/lossless/5fc478cf1937e801.webp",
  "/assets/articles/source-hero-expert-cartier-watch-repair.png": "/assets/lossless/5fc478cf1937e801.webp",
  "/assets/articles/source-hero-frequency-of-rolex-watch-servicing.png": "/assets/lossless/8e14cbb144cac96f.webp",
  "/assets/articles/source-hero-g-shock-watch-repair-common-problems-fixes.png": "/assets/lossless/e855348d1e53627d.webp",
  "/assets/articles/source-hero-g-shock-watch-repair.png": "/assets/lossless/e855348d1e53627d.webp",
  "/assets/blog-gshock.png": "/assets/lossless/e855348d1e53627d.webp",
  "/assets/blog-hamilton-field.png": "/assets/lossless/7c07c6f607266111.webp",
  "/assets/blog-watch-in-hand.png": "/assets/lossless/a6aa1dfca05405e4.webp",
  "/assets/pages/expert-rolex-watch-repair-buford-hero.png": "/assets/lossless/8e14cbb144cac96f.webp",
  "/assets/pages/rolex-repair-atlanta-specialist.png": "/assets/lossless/8e14cbb144cac96f.webp"
};

export function optimizeImageLoading(html: string) {
  let firstPhoto = true;
  return html.replace(/<img\b[^>]*>/gi, tag => {
    const src = tag.match(/\ssrc=["'](\/assets\/[^"']+)["']/i)?.[1];
    if (!src || src === "/assets/logo.png" || src.endsWith(".svg")) return tag;

    const lead = firstPhoto;
    firstPhoto = false;
    const attributes: string[] = [];
    // Preserve Chrome's exact thumbnail scaling on the second featured blog card.
    const featuredThumbnail = src === "/assets/articles/best-38mm-hamilton-khaki-field.png" &&
      tag.includes("aspect-ratio:16/9");
    if (featuredThumbnail) return tag;
    if (lossless[src] && !/\ssrcset=/i.test(tag)) {
      attributes.push(`srcset="${lossless[src]} 1x"`);
    }
    if (lead && !/\s(?:fetchpriority=|loading=["']lazy)/i.test(tag)) {
      attributes.push('fetchpriority="high"');
    }
    // Only defer images whose layout already reserves space.
    if (!lead && !/\s(?:loading|fetchpriority)=/i.test(tag) &&
        /aspect-ratio\s*:|position:\s*absolute|\sheight=["']\d+|height:\s*100%/i.test(tag)) {
      attributes.push('loading="lazy"');
    }
    return attributes.length ? tag.replace(/^<img/i, `<img ${attributes.join(" ")}`) : tag;
  });
}
