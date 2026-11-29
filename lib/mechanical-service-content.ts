export const mechanicalSlug = "mechanical-watch-service-overhaul";
export const mechanicalTitle = "Mechanical Watch Service & Overhaul in Johns Creek";
export const mechanicalDescription = "Mechanical and automatic watch servicing in Johns Creek, serving Atlanta. Explore overhaul options, cost factors, and testing. Request a watch inspection.";
export const mechanicalImage = "/assets/watchmaker-portrait.jpg";

export const mechanicalFaqs = [
  ["What is included in a mechanical watch overhaul?", "A complete movement service typically involves disassembly, cleaning, inspection, necessary parts replacement, lubrication, reassembly, and adjustment. Function, running performance, and appropriate case-seal checks follow. The estimate identifies the work recommended for your particular watch."],
  ["How much does mechanical watch servicing cost?", "The cost depends on the movement, complications, condition, parts availability, and testing needed. A simple manual-wind watch and a complicated chronograph require different work. Request an inspection for an estimate rather than relying on a price for a different model."],
  ["How long does a watch overhaul take?", "Timing depends on the inspection findings, parts sourcing, workshop workload, and final testing. Vintage parts and complicated movements can add time. Ask for the current estimated turnaround when the repair team assesses your watch."],
  ["How often should a mechanical watch be serviced?", "Follow the manufacturer’s guidance for your model and consider its service history, use, and condition. There is no single interval for every movement. New timekeeping problems, reduced running time, unusual winding resistance, or moisture warrant an assessment even if a scheduled service is not yet due."],
  ["Does every watch that runs fast or slow need an overhaul?", "No. Regulation or another targeted intervention may be appropriate, but timing symptoms alone cannot establish the cause. The watch should be assessed before choosing between a smaller repair and a complete movement service."],
  ["Can you service both automatic and manual-wind watches?", "The workshop evaluates both types of mechanical watch. Automatic watches add a self-winding system to the movement, while manual watches rely on crown winding. The service path depends on the specific calibre, condition, and access to suitable parts."],
  ["Will servicing include polishing or replacing the dial?", "Do not assume cosmetic restoration is part of movement servicing. Tell the team if you want the original case finish, dial, or hands preserved. Any proposed cosmetic work and replacement of visible components should be discussed separately before approval."],
  ["Can I send my watch instead of visiting?", "Yes. Start a repair request and confirm shipping arrangements with the team before sending your watch. Review the site’s packing and shipping guide, and confirm suitable insurance and tracking for your shipment."],
] as const;

// Reuse the existing crystal service page's layout classes and responsive styling.
export const mechanicalServiceContent = `
<main class="crystal-service mechanical-service">
  <section class="crystal-service__hero">
    <div class="crystal-service__hero-overlay"></div>
    <img class="crystal-service__hero-image" src="${mechanicalImage}" width="1601" height="1596" alt="Two watchmakers examining a movement at the workshop bench" fetchpriority="high" style="object-position:center 40%" />
    <div class="crystal-service__hero-inner">
      <p class="crystal-service__eyebrow">Johns Creek Workshop · Serving Greater Atlanta</p>
      <h1>${mechanicalTitle}</h1>
      <p class="crystal-service__lead">A watch that loses time, stops too soon, or feels different to wind deserves a careful assessment. It’s About Time evaluates manual-wind and automatic watches and explains whether a targeted repair or a complete movement service is the right next step.</p>
      <div class="crystal-service__hero-actions"><a class="crystal-service__button crystal-service__button--gold" href="/repair-form/">Request a Service Estimate</a><a class="crystal-service__button crystal-service__button--outline" href="tel:+17704429854">Call 770-442-9854</a></div>
      <div class="crystal-service__trust"><span>Manual &amp; Automatic Watches</span><span>Inspection Before Recommendation</span><span>Local Visits &amp; Mail-In Requests</span></div>
    </div>
  </section>
  <section class="crystal-service__section crystal-service__intro">
    <div class="crystal-service__container crystal-service__narrow">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/watch-services/">Watch Services</a> / Mechanical Watch Service</nav>
      <p class="crystal-service__section-label" style="margin-top:28px">Start With the Right Diagnosis</p>
      <h2>Does Your Watch Need a Full Service?</h2>
      <p>A mechanical watch overhaul addresses the movement inside the case, not just its exterior. It typically includes disassembly, cleaning, inspection, lubrication, reassembly, and adjustment, with worn or damaged components addressed as needed.</p>
      <p>Not every problem requires that level of work. A <a href="/watch-crown-stem-repair/">damaged crown or stem</a>, a timing issue, or an unfamiliar winding routine may call for a different response. Tell us what has changed and bring any service records so the recommendation reflects your watch’s condition.</p>
      <div class="pro-tip"><p><strong>Before your visit:</strong> Note how much time the watch gains or loses, how long it runs after winding, and whether the problem followed an impact or moisture exposure. Do not force a stiff crown. Our guide to <a href="/how-to-wind-a-manual-watch/">winding a manual watch safely</a> explains the basics.</p></div>
    </div>
  </section>
  <section class="crystal-service__section crystal-service__types">
    <div class="crystal-service__container">
      <div class="crystal-service__section-heading"><p class="crystal-service__section-label">Know the Warning Signs</p><h2>When to Arrange a Watch Inspection</h2><p>A change in familiar behavior is useful information for the watchmaker, but it is not a diagnosis on its own.</p></div>
      <div class="crystal-service__card-grid">
        <article class="crystal-service__card"><h3>Timekeeping Has Changed</h3><p>The watch begins gaining or losing noticeably more time, stops intermittently, or no longer performs as it did before.</p></article>
        <article class="crystal-service__card"><h3>Running Time Has Dropped</h3><p>It stops soon after the correct winding procedure or runs for less time than it used to. An automatic’s wearing and winding history matters too.</p></article>
        <article class="crystal-service__card"><h3>Winding Feels Wrong</h3><p>The crown feels rough, stiff, loose, or unusually different. Stop applying force and explain the change when requesting an assessment.</p></article>
      </div>
      <p>If you see condensation, <a href="/contact/">contact the workshop promptly</a> rather than waiting for a routine service. Read more about <a href="/water-damage-and-watches-key-insights/">water damage and watch care</a>.</p>
    </div>
  </section>
  <section class="crystal-service__cta-band">
    <div class="crystal-service__container crystal-service__cta-inner"><div><p class="crystal-service__section-label">Need Watch Service?</p><h2>Let’s Find Out What Your Watch Needs</h2><p>Speak with the repair team about your watch, its service history, and the symptoms you have noticed. Start with an assessment, not an assumption that everything needs replacing.</p></div><a class="crystal-service__button crystal-service__button--gold" href="/repair-form/">Start a Repair</a></div>
  </section>
  <section class="crystal-service__section crystal-service__process">
    <div class="crystal-service__container">
      <div class="crystal-service__section-heading"><p class="crystal-service__section-label">From Assessment to Testing</p><h2>What a Mechanical Watch Overhaul Involves</h2><p>The exact scope depends on the movement and the approved estimate. A complete service generally follows these stages.</p></div>
      <div class="crystal-service__process-grid">
        <article><span>01</span><h3>Inspect &amp; Recommend</h3><p>Assess the watch’s condition, operation, and service history. Identify the proposed work and discuss parts or restoration concerns before approval.</p></article>
        <article><span>02</span><h3>Disassemble &amp; Clean</h3><p>Disassemble the movement for cleaning and close inspection. Identify wear, damage, or other conditions that affect the repair plan.</p></article>
        <article><span>03</span><h3>Service &amp; Reassemble</h3><p>Address necessary components, apply appropriate lubrication, and reassemble the movement. Adjust its running performance for the model.</p></article>
        <article><span>04</span><h3>Check &amp; Test</h3><p>Check timekeeping, winding, and relevant functions. Assess the case seals and water-resistance testing appropriate to the watch and agreed work.</p></article>
      </div>
      <p class="crystal-service__process-link">An overhaul is not a promise of a new water-resistance rating. Learn why <a href="/watch-pressure-test/">pressure testing after watch service</a> matters.</p>
    </div>
  </section>
  <section class="crystal-service__section crystal-service__split">
    <div class="crystal-service__container crystal-service__split-grid">
      <div class="crystal-service__split-copy"><p class="crystal-service__section-label">Care for the Individual Movement</p><h2>Manual-Wind, Automatic &amp; Vintage Watches</h2>
        <p>Both manual and automatic watches use a mainspring to store energy. An automatic also has a self-winding mechanism, which needs attention when investigating charging and running-time problems. A chronograph or other complication adds functions that must be assessed separately.</p>
        <p>Older watches require additional discussion about parts availability and originality. Tell us if preserving the dial, hands, or case finish is a priority. Movement servicing should not be confused with automatic approval for cosmetic restoration.</p>
        <p>Explore our approach to <a href="/expert-luxury-watch-repair-and-restoration-for-vintage-timepieces/">vintage watch repair and restoration</a>, or see our <a href="/omega-watch-repair-atlanta/">Omega watch repair</a> and <a href="/hamilton-watch-repair-atlanta/">Hamilton watch repair</a> pages for brand-specific context.</p>
      </div>
      <figure class="crystal-service__image-card"><img src="/assets/pages/watch-repair-brookhaven-workbench-optimized.webp" width="2400" height="1602" loading="lazy" decoding="async" alt="It’s About Time watchmaker working at a microscope beside a watch winding machine" style="height:auto;aspect-ratio:auto;object-fit:contain;" /><figcaption>Mechanical watch care at the It’s About Time workshop.</figcaption></figure>
    </div>
  </section>
  <section class="crystal-service__section crystal-service__types">
    <div class="crystal-service__container crystal-service__narrow"><p class="crystal-service__section-label">Clear Expectations</p><h2>Service Cost &amp; Turnaround</h2>
      <p>There is no useful one-price estimate for every mechanical watch. The calibre, complications, wear, damage, and access to parts all affect the work required. A current-production time-only movement may present different needs from a vintage chronograph.</p>
      <p>Ask for an estimate that identifies the recommended movement work, replacement parts, and any separate case or cosmetic work. The team can explain the expected turnaround after assessment. Parts sourcing and final testing can affect the completion date, so discuss any deadline before approving service.</p>
      <p>For a watch still under a manufacturer’s warranty, check its terms and the appropriate service route before authorizing work. Our <a href="/our-workshop/">workshop team and credentials</a> page introduces the people behind the service; confirm support for your specific model when you contact us.</p>
    </div>
  </section>
  <section class="crystal-service__section crystal-service__local">
    <div class="crystal-service__container crystal-service__local-grid"><div><p class="crystal-service__section-label">Visit or Send Your Watch</p><h2>Mechanical Watch Servicing for Johns Creek &amp; Atlanta</h2><p>Visit our Johns Creek workshop for an assessment, or begin with a repair request if you are coming from elsewhere in the Atlanta area. Bring the watch’s model information and any available service records.</p><p>If a visit is not practical, contact the team before shipping. Our guide to <a href="/how-to-ship-watch-for-repair/">packing and shipping a watch for repair</a> explains preparation. Confirm shipping arrangements, tracking, and appropriate insurance before sending your watch.</p><p>For battery, crystal, strap, and other work, visit our broader <a href="/watch-repair-atlanta/">Atlanta watch repair services</a>.</p></div><div class="crystal-service__local-card"><strong>It’s About Time</strong><span>11300 Medlock Bridge Rd #300</span><span>Johns Creek, GA 30097</span><span>Monday to Saturday, 10am to 6pm</span><a href="tel:+17704429854">770-442-9854</a><a href="/contact/">Plan Your Visit</a></div></div>
  </section>
  <section class="crystal-service__section crystal-service__faq"><div class="crystal-service__container crystal-service__narrow"><p class="crystal-service__section-label">Before You Book</p><h2>Frequently Asked Questions</h2><div class="mechanical-service__faqs">${mechanicalFaqs.map(([q,a])=>`<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("")}</div></div></section>
  <section class="crystal-service__final-cta"><div class="crystal-service__container"><p class="crystal-service__section-label">A Practical Next Step</p><h2>Give Your Watch the Care It Needs</h2><p>Tell us what you wear, what has changed, and when it was last serviced. We will help you take the next step toward an appropriate repair.</p><div class="crystal-service__hero-actions crystal-service__hero-actions--center"><a class="crystal-service__button crystal-service__button--gold" href="/repair-form/">Request a Watch Inspection</a><a class="crystal-service__button crystal-service__button--outline" href="tel:+17704429854">Call the Workshop</a></div></div></section>
</main>`;

export function addMechanicalServiceLinks(key: string, html: string) {
  if (key === "watch-repair-atlanta") return html.replace('href="/watch-repair-services/"', `href="/${mechanicalSlug}/"`);
  if (key === "watch-services") return html.replace('Diagnostics, movement work, restoration,', `Diagnostics, <a href="/${mechanicalSlug}/">mechanical watch servicing and overhauls</a>, restoration,`);
  if (key === "caring-for-your-watch-between-repairs") return html.replace('</article>', `<p>If your watch needs more than everyday care, explore our <a href="/${mechanicalSlug}/">mechanical watch service and overhaul options</a> to understand assessment, movement work, and testing.</p></article>`);
  return html;
}
