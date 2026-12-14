// Append a contextual link within the relevant paragraph, preserving its typography.
const links: Record<string, [string, string]> = {
  "nomos-watch-repair-atlanta": [
    "For Atlanta Nomos owners",
    'For Atlanta NOMOS owners, our <a href="/nomos-watch-repair-johns-creek/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">Johns Creek NOMOS repair workshop</a> provides mechanical watch care tailored to your movement.',
  ],
  "how-often-should-you-service-a-nomos-watch": [
    "A proper Nomos watch service",
    'If your watch runs for less time than it used to after a full wind, mention that change when requesting <a href="/nomos-watch-repair-johns-creek/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">NOMOS service in Johns Creek</a>.',
  ],
  "nomos-authorized-watch-repair-atlanta": [
    "Where you take your NOMOS",
    'Our guide to <a href="/nomos-watch-repair-johns-creek/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">NOMOS watch repair in Johns Creek</a> explains what to expect during inspection. Unsure whether it’s time to schedule a visit? See <a href="/how-often-should-you-service-a-nomos-watch/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">how often to service a NOMOS watch</a>.',
  ],
  "the-most-common-repairs-for-longines-watches-and-how-we-fix-them": [
    "Longines watch repair requires",
    'Before bringing your watch in, see <a href="/longines-watch-repair-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">how to prepare for Longines watch repair in Atlanta</a>, including which records to bring.',
  ],
  "watch-repair-atlanta": [
    "Our team services a wide range",
    'For a closer look at the process, our <a href="/longines-watch-repair-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">Atlanta Longines repair guide</a> walks through choosing a workshop and preparing your watch for service.',
  ],
  "watch-repair-services": [
    "Common repairs include",
    'The movement determines what a repair involves. A Longines owner can start with our <a href="/longines-watch-repair-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">Longines repair guide for Atlanta owners</a>. For a mechanical watch that keeps losing time, see <a href="/mechanical-watch-service-overhaul/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">what a movement overhaul involves</a>.',
  ],
  "water-damage-and-watches-key-insights": [
    "Over time, water exposure",
    'If you can see droplets under the crystal, contact a watchmaker promptly. Our <a href="/emergency-watch-repair-and-restoration-in-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">emergency watch repair guide for Atlanta owners</a> explains what to do before bringing the watch in.',
  ],
  "humidity-watch-damage-signs": [
    "Look for spotting",
    'If the hands stop after water exposure, seek <a href="/emergency-watch-repair-and-restoration-in-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">urgent watch repair in the Atlanta area</a> and tell the watchmaker when the moisture first appeared.',
  ],
  "foggy-watch-face-causes": [
    "Water-resistance ratings",
    'See <a href="/watch-gasket-replacement/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">when watch gaskets need replacing</a> to understand why a seal can fail. If the fog persists or returns, review <a href="/emergency-watch-repair-and-restoration-in-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">when to seek emergency watch repair</a>.',
  ],
  "cartier-watch-repair-cumming": [
    "Cartier is more",
    'For help with another brand, see our <a href="/watch-repair-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">watch repair services for Cumming owners</a>.',
  ],
  "citizen-watches-at-its-about-time-inc-authorized-dealer-cumming": [
    "Citizen watches for the Cumming",
    'Already own a Citizen? Explore <a href="/watch-repair-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">watch repair options for Cumming residents</a> at our Johns Creek workshop.',
  ],
  "watch-battery-replacement-in-cumming": [
    "Most watch battery replacements",
    'If a fresh cell doesn’t solve the problem, explore <a href="/watch-repair-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">watch diagnostics and repair for Cumming owners</a>. For directions and service details, see <a href="/watch-battery-replacement-johns-creek-ga/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">battery replacement at our Johns Creek workshop</a>.',
  ],
  "watch-repair-cumming": [
    "Need watch repair in Cumming",
    'If your quartz watch has stopped, our <a href="/watch-battery-replacement-in-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">battery replacement guide for Cumming owners</a> explains what the watchmaker checks.',
  ],
  "watch-battery-replacement-in-atlanta": [
    "Cost varies with",
    'Coming from Forsyth County? Review <a href="/watch-battery-replacement-in-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">watch battery service for Cumming residents</a> before visiting our Johns Creek workshop.',
  ],
  "5-signs-its-time-to-replace-your-watch-battery": [
    "DIY enthusiasts often",
    'Our <a href="/watch-battery-replacement-in-cumming/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">guide to battery replacement for Cumming watch owners</a> explains how the workshop checks the seals. Learn <a href="/watch-pressure-test/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">what a watch pressure test measures</a> after the case is closed.',
  ],
  "baume-and-mercier-watches": [
    "A trusted local team",
    'If your watch has started losing time, learn <a href="/baume-mercier-watch-overhaul-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">when a Baume &amp; Mercier needs an overhaul</a>.',
  ],
  "baume-and-mercier-watches-and-repairs": [
    "Our repair process",
    'Wondering <a href="/can-baume-mercier-watches-be-repaired/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">whether an older Baume &amp; Mercier can be repaired</a>? Start with the model and its service history, then check the <a href="/baume-mercier-watch-overhaul-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">signs that a full overhaul may be needed</a>.',
  ],
  "can-baume-mercier-watches-be-repaired": [
    "A full service involves",
    'If the power reserve has shortened, see <a href="/baume-mercier-watch-overhaul-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">how to tell whether your Baume &amp; Mercier needs a full overhaul</a>.',
  ],
  "watch-pressure-test": [
    "A pressure test checks",
    'A failed test alone won’t tell you which seal is leaking. Learn <a href="/watch-gasket-replacement/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">how a watchmaker decides which gaskets to replace</a> before testing the case again.',
  ],
  "watch-repairs": [
    "Opening a case exposes",
    'Learn <a href="/watch-gasket-replacement/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">when watch seals need replacement</a>. Already seeing water under the crystal? Read our <a href="/emergency-watch-repair-and-restoration-in-atlanta/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">emergency watch repair guide</a> before bringing it in.',
  ],
  "watch-services": [
    "Battery replacement, pressure",
    'See <a href="/watch-gasket-replacement/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">how gasket replacement protects a watch from moisture</a>.',
  ],
};

export function addContextualLinks(key: string, html: string) {
  const entry = links[key];
  if (!entry) return html;
  if (key === "watch-battery-replacement-in-cumming") {
    html = html.replaceAll("at our Cumming location", "at our Johns Creek workshop");
  }
  const [start, copy] = entry;
  const index = html.indexOf(">" + start);
  if (index < 0 || html.includes(copy)) return html;
  const end = html.indexOf("</p>", index);
  if (end < 0) return html;
  const before = key === "nomos-watch-repair-atlanta" ? html.slice(0, index + 1) : html.slice(0, end) + " ";
  return before + copy + html.slice(end);
}
