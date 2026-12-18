import pages from "@/data/pages.json";
import { addContextualLinks } from "./contextual-links";
import { optimizeImageLoading } from "./image-loading";
import { gasketSlug, makeGasketPage, addGasketBlogFeature } from './gasket-content';
import { refreshPressureTesting } from "./pressure-test-refresh";
import { refreshBatteryLinks } from "./battery-service-content";
import { addCrownServiceLinks } from "./crown-service-content";
import { addMechanicalServiceLinks } from "./mechanical-service-content";
import { windingSlug } from "./manual-winding-content";
import { kineticSlug } from "./seiko-kinetic-content";
import { citizenBatterySlug, connectCitizenBatteryArticle } from "./citizen-eco-drive-content";
import { refreshGshockRepair, connectGshockTroubleshooting } from "./gshock-repair-refresh";
import { refreshLuminoxRepair, addLuminoxRepairLinks } from "./luminox-repair-refresh";
import { sellWatchContent } from "./sell-watch-content";
import { updateWatchValueArticle } from "./watch-value-content";
import { addCrystalServiceLinks } from "./crystal-internal-links";
import { refreshVintageRepairArticle } from "./vintage-repair-refresh";
import { inheritedWatchSlug } from "./inherited-watch-content";

// These articles (and their /blog/ cards) live in data/pages.json so the CMS can manage them.
// They are served exactly as stored, with no runtime rewriting.
const cmsManagedArticles = new Set([windingSlug, kineticSlug, citizenBatterySlug, inheritedWatchSlug]);

export type PageKey = keyof typeof pages;
export const slugs = [...Object.keys(pages).filter((key) => key !== "home"), gasketSlug];

export function getPage(key: string) {
  const page = getBasePage(key);
  return page && { ...page, html: optimizeImageLoading(addPolishingLinks(key, addContextualLinks(key, page.html))) };
}

function getBasePage(key: string) {
  if (key === gasketSlug) return makeGasketPage(pages['how-to-wind-a-manual-watch'].html);
  if (key === 'blog') return {...pages.blog, html:addGasketBlogFeature(pages.blog.html)};
  const page = (pages as Record<string, { title: string; html: string; source: string }>)[key];
  if (cmsManagedArticles.has(key) || key === "blog") return page;
  if (key === "g-shock-watch-repair" && page) return { ...page, html: refreshGshockRepair(page.html) };
  if (key === "g-shock-watch-repair-common-problems-fixes" && page) return { ...page, html: connectGshockTroubleshooting(page.html) };
  if (key === "luminox-watch-repair" && page) return { ...page, html: refreshLuminoxRepair(page.html) };
  if (key === "caring-for-your-watch-between-repairs" && page) return { ...page, html: addMechanicalServiceLinks(key, page.html.replace('</article>', `<p>Need help with your winding routine? Read <a href="/${windingSlug}/">how to wind a manual watch and when to stop</a> before turning an unfamiliar crown.</p></article>`)) };
  if (key === "seiko-watch-repair-in-atlanta" && page) return { ...page, html: page.html.replace('</article>', `<p>Does your Kinetic stop again after charging? Read our <a href="/${kineticSlug}/">Seiko Kinetic charging and repair guide</a> before requesting replacement parts.</p></article>`) };
  if (key.startsWith("citizen-watches-repair-") || key === "why-citizen-eco-drive-watches-are-the-perfect-everyday-timepiece") {
    if (page) return { ...page, html: connectCitizenBatteryArticle(key, page.html) };
  }
  if (key === "expert-luxury-watch-repair-and-restoration-for-vintage-timepieces" && page) {
    return { ...page, html: refreshVintageRepairArticle(page.html) };
  }
  if (key === "luxury-watch-repair-preserving-value" && page) {
    return { ...page, html: updateWatchValueArticle(page.html) };
  }
  return key === "sell-your-luxury-watch" && page
    ? { ...page, title: "Sell Your Luxury Watch in Atlanta", html: page.html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => sellWatchContent) }
    : page ? { ...page, html: refreshPressureTesting(key, refreshBatteryLinks(key, addCrownServiceLinks(key, addMechanicalServiceLinks(key, addLuminoxRepairLinks(key, addCrystalServiceLinks(key, page.html)))))) } : page;
}

// Connect relevant existing pages to the dedicated exterior-care service.
function addPolishingLinks(key: string, html: string): string {
  const link = '<a href="/watch-cleaning-polishing/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">';
  if (key === "workshop") return html.replace("Professional case and band polishing, crystal replacement", `${link}Professional case and band polishing</a>, crystal replacement`);
  if (key === "watch-services") return html.replace("strap fitting, bracelet sizing, and routine attention", `strap fitting, bracelet sizing, ${link}watch cleaning and polishing</a>, and routine attention`);
  if (key === "watch-repair-atlanta") return html.replace("Care for scratched or damaged cases and crystals to help restore your watch’s original brilliance.</a>", `Care for scratched or damaged crystals.</a> Explore our ${link}watch case cleaning and polishing</a> for exterior finishes.`);
  if (key === "caring-for-your-watch-between-repairs") return html.replace("Our watch buffing services can help restore the surface.", `Our ${link}watch cleaning and polishing services</a> can help evaluate suitable exterior refinishing.`);
  return html;
}
