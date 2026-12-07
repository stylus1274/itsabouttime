import { windingTitle, windingDescription } from './manual-winding-content';

export const gasketSlug = 'watch-gasket-replacement';
export const gasketTitle = 'Watch Gasket Replacement: When New Seals Are Needed and Why Testing Matters';
export const gasketDescription = 'Learn when watch gaskets need replacement, what a failed pressure test means, and why new seals require assessment. Visit our Johns Creek workshop.';
export const gasketImage = '/assets/articles/source-hero-repair-humidity-watch-damage.webp';
export const gasketImageAlt = 'Condensation visible beneath the crystal of a Rolex watch';
export const gasketFaqs = [
  ['Does every battery replacement require a new gasket?', 'Not automatically. The relevant seal should be assessed, with replacement determined by its condition and the service requirements for that watch.'],
  ['Can a watch fail a pressure test even with a new gasket?', 'Yes. Another seal, a damaged component, an unsuitable fit, or a compromised sealing surface may still affect the result.'],
  ['Does a failed pressure test mean the movement needs an overhaul?', 'Not necessarily. Case sealing and movement condition are different questions. Evidence of moisture or operating problems may warrant further investigation.'],
  ['Can gasket replacement increase my watch’s water-resistance rating?', 'It should not be presented as an upgrade to the original rating. The watch’s construction and manufacturer’s guidance remain important.'],
  ['How often should watch gaskets be replaced?', 'Follow the recommendations for your model. Age, condition, service history, and use affect the appropriate maintenance plan.'],
  ['Can an older watch regain its original water resistance?', 'That cannot be assumed. Case wear, corrosion, component condition, and parts availability can limit what is achievable.'],
  ['Should I request a pressure test if the watch is already fogging inside?', 'Explain the fogging first. The workshop may need to inspect for moisture and address damage before deciding which testing is appropriate.'],
  ['Where can I arrange a watch gasket assessment near Johns Creek?', 'Contact It’s About Time at 11300 Medlock Bridge Rd #300, Johns Creek. Share the brand, model, and symptoms so the team can advise on the next step.'],
] as const;

const body = `
<p>Watch gasket replacement addresses the seals that help protect your watch from moisture and contaminants. These small components can lose their effectiveness with age, but replacing a gasket is not the same as confirming water resistance. The condition of the case, crown, crystal, and other sealing surfaces also matters.</p>
<p>Whether your watch has failed a pressure test or you are arranging routine service, the right starting point is an assessment of the individual watch.</p>
<section class="iat-key-takeaways" aria-label="Key takeaways"><p>Key Takeaways</p><ul>${[
  'Gaskets help seal openings around components such as the case back, crown, and crystal.',
  'Replacement needs depend on the watch’s construction, seal condition, and manufacturer’s guidance.',
  'A failed pressure test can point to a sealing problem without proving the movement is damaged.',
  'New gaskets alone do not establish water resistance. Appropriate testing helps evaluate the result.',
  'Condensation inside the watch calls for prompt inspection, not simply a request for new seals.',
].map(x=>`<li><span aria-hidden="true">✓</span>${x}</li>`).join('')}</ul></section>
<h2 id="gasket-purpose">What Do Watch Gaskets Do?</h2>
<p>A watch case contains several potential entry points for moisture. Depending on its design, gaskets help seal the case back, crown, crystal, and chronograph pushers.</p>
<p>These seals are part of a larger system. A correctly fitted gasket cannot compensate for every damaged component or distorted sealing surface.</p>
<p>CITIZEN explains that gasket materials can lose elasticity or become brittle over time. Damage to the glass or other components can also reduce water resistance. Its <a href="https://www.citizenwatch-global.com/support/maintenance/wr.html">water-resistance maintenance guidance</a> illustrates why seal condition and the surrounding components need attention together.</p>
<h2 id="replacement-signs">When Might a Watch Need Gasket Replacement?</h2>
<p>You do not need to wait until water appears inside the case to discuss the seals. Useful occasions for assessment include:</p>
<ul><li><strong>A battery replacement:</strong> Opening the case provides an opportunity to inspect the relevant seal.</li><li><strong>A failed pressure test:</strong> The watch may need gasket work or investigation of another sealing component.</li><li><strong>Crown or crystal damage:</strong> The repair can involve parts that contribute to water resistance.</li><li><strong>Routine servicing:</strong> The watchmaker can assess deterioration and follow model-specific service guidance.</li><li><strong>An uncertain service history:</strong> An older watch’s original rating does not establish its present condition.</li></ul>
<p>If you are arranging <a href="/watch-battery-replacement-johns-creek-ga/">watch battery replacement in Johns Creek</a>, ask what seal inspection and testing are included in the proposed work.</p>
<p>There is no single replacement schedule that suits every watch. Follow the manufacturer’s recommendations and explain how you wear the watch, particularly if it is regularly used around water.</p>
<h2 id="failed-test">What If Your Watch Failed a Pressure Test?</h2>
<p>A failed pressure test means the watch did not meet the criteria of that test. It does not, by itself, identify every defective component or establish whether moisture has already damaged the movement.</p>
<p>The next step is to investigate the cause. Depending on the watch, attention may be needed at the case-back seal, crown assembly, crystal seal, or another part of the case.</p>
<p>A worn gasket is one possibility, but replacing it without checking the surrounding components may leave the underlying problem unresolved. Our <a href="/watch-pressure-test/">guide to watch pressure testing</a> explains what testing evaluates and when an assessment is appropriate.</p>
<aside class="gasket-cta" aria-label="Request a watch assessment"><style>.iat-article .gasket-cta{margin:36px 0;padding:clamp(24px,5vw,40px);background:#211f1a;border-radius:18px;color:#f6f4ef}.iat-article .gasket-cta .service-label{margin:0 0 20px;color:#d7b575;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.iat-article .gasket-cta address{margin:0 0 26px;color:#b7b1a6;font-size:19px;line-height:1.6;font-style:normal}.iat-article .gasket-cta .service-button{display:block;padding:16px 12px;background:#b08d57;color:#171511;text-align:center;border-radius:6px;font-size:16px;font-weight:700;text-decoration:none}.iat-article .gasket-cta .service-phone{display:block;margin-top:20px;color:#f6f4ef;text-align:center;font-size:24px;font-weight:600;text-decoration:none}</style><p class="service-label">Need Help With Your Watch’s Seals?</p><p>Speak with the It’s About Time workshop about gasket condition, a failed pressure test, or suspected moisture inside your watch.</p><address>11300 Medlock Bridge Rd #300<br/>Johns Creek, GA 30097</address><a class="service-button" href="/repair-form/">Request a Watch Assessment</a><a class="service-phone" href="tel:+17704429854">Call 770-442-9854</a></aside>
<h2 id="assessment">What Happens During a Gasket Assessment?</h2>
<p>The work depends on the watch and the reason it was brought in. A professional assessment generally involves discussing its history, examining the relevant components, and identifying the appropriate service.</p>
<h3>1. Review the Symptoms and Previous Work</h3><p>Explain whether the watch has failed a test, recently had a battery fitted, suffered an impact, or developed condensation. Bring any useful service records or model details.</p>
<h3>2. Inspect the Seals and Related Components</h3><p>The watchmaker assesses accessible seals and the components they work with. A damaged crown, tube, crystal, or case surface may require attention beyond a replacement gasket.</p><p>For related issues, explore our <a href="/watch-crown-stem-repair/">crown and stem repair service</a> and <a href="/watch-crystal-replacement/">watch crystal replacement service</a>.</p>
<h3>3. Explain the Proposed Work</h3><p>Ask which components need replacement, whether suitable parts are available, and what the estimate includes. Vintage watches and specialist cases may require additional discussion about parts and achievable results.</p>
<h3>4. Evaluate the Result</h3><p>Ask which water-resistance tests are appropriate after the work and what the results mean for your intended use. Testing should be considered in the context of the watch’s design and condition.</p>
<figure class="iat-inline-image"><img src="/assets/pages/watch-repair-brookhaven-workbench-optimized.webp" width="2400" height="1602" loading="lazy" alt="Watchmaker assessing a watch under a microscope" style="width:100%;height:auto;object-fit:contain;"/><figcaption style="padding:14px 18px;font-size:14px;">Inspection at the It’s About Time workshop.</figcaption></figure>
<h2 id="water-resistance">Do New Gaskets Make a Watch Waterproof?</h2><p>No. New seals do not make a watch permanently waterproof, increase its original rating, or eliminate the need for future maintenance.</p><p>Seiko’s <a href="https://www.seikowatches.com/se-en/customerservice/faq/general-information-8">water-resistance guidance</a> notes that aging gaskets and components deformed by an impact can affect protection. The manufacturer also advises against operating the crown or buttons while the watch is wet.</p><p>Follow the guidance for your specific model and ask the workshop what water exposure is appropriate after service.</p>
<h2 id="condensation">What If There Is Already Condensation Inside?</h2><p>Tell the workshop about internal fogging or visible water when you contact them. Replacing a seal does not address damage that may already exist inside the case.</p><p>CITIZEN advises stopping use and requesting repairs when water entry is suspected. Its <a href="https://www.citizenwatch-global.com/support/maintenance/wr.html">maintenance guidance</a> explains that moisture can affect the movement, electronics, and dial.</p><p>Read our <a href="/water-damage-and-watches-key-insights/">water-damage guide</a> for the symptoms to report. Avoid treating a watch that has dried out visibly as proof that the underlying problem has been resolved.</p>
<h2 id="cost">How Much Does Watch Gasket Replacement Cost?</h2><p>The estimate depends on which seals need attention, case construction, parts availability, and whether other repairs or testing are required.</p><p>Before authorizing work, ask:</p><ul><li>Which components are included?</li><li>Is testing included or quoted separately?</li><li>Does the watch need additional repair before testing?</li><li>What happens if it still fails?</li><li>What is the expected turnaround for this particular watch?</li></ul><p>A straightforward case-back seal and a damaged crown assembly are different jobs. An assessment is more useful than a universal price or completion-time promise.</p>
<section class="gasket-faq"><style>.gasket-faq summary{cursor:pointer;list-style:none}.gasket-faq summary::-webkit-details-marker{display:none}.gasket-faq details[open] .iat-faq-plus{transform:rotate(45deg)}.gasket-faq summary:focus-visible{outline:2px solid #B08D57;outline-offset:4px}</style><h2 id="gasket-faqs">Frequently Asked Questions</h2><div style="border-bottom:1px solid #E4E0D9;">${gasketFaqs.map(([q,a])=>`<details style="border-top:1px solid #E4E0D9;padding:4px 0;"><summary style="display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 0;font-size:17.5px;font-weight:600;color:#1A1A1A;">${q}<span class="iat-faq-plus" aria-hidden="true" style="flex-shrink:0;font-size:23px;color:#B08D57;line-height:1;">+</span></summary><p style="margin:0 0 18px;font-size:16.5px;line-height:1.65;color:#6B6560;">${a}</p></details>`).join('')}</div></section>
<h2>Arrange an Assessment Before Relying on the Seals</h2><p>Whether your concern is a failed test, aging seals, or recent case work, start with a clear understanding of the watch’s condition.</p><p><a href="/repair-form/">Request a watch assessment</a> or check our <a href="/contact/">Johns Creek workshop contact and visit details</a>.</p>`;

export function makeGasketPage(template: string) {
  const article = /(<article\b[^>]*>\s*<style>[\s\S]*?<\/style>)[\s\S]*?(<\/article>)/;
  if (!article.test(template)) throw new Error('Existing blog article template missing');
  const html = template.replace(article, (_m,start,end)=>`${start}${body}${end}`)
    .replaceAll(windingTitle,gasketTitle).replaceAll(windingDescription,gasketDescription)
    .replaceAll('/assets/blog-hamilton-field.png',gasketImage)
    .replaceAll('Hamilton field watch on a green fabric strap with its winding crown visible',gasketImageAlt)
    .replace('object-fit:cover;object-position:center;', 'object-fit:contain;object-position:center;')
    .replaceAll('November 28, 2026','December 7, 2026');
  return {title:gasketTitle,html,source:`https://itsabouttimeinc.com/${gasketSlug}/`};
}

export function addGasketBlogFeature(html: string) {
  const card = html.match(/<section data-manual-winding-post[\s\S]*?<\/section>/)?.[0];
  if (!card) throw new Error('Existing blog feature template missing');
  const feature = card.replace('data-manual-winding-post','data-gasket-post').replaceAll('/how-to-wind-a-manual-watch/',`/${gasketSlug}/`).replaceAll(windingTitle,gasketTitle).replaceAll(windingDescription,gasketDescription).replaceAll('/assets/blog-hamilton-field.png',gasketImage).replaceAll('Hamilton field watch on a green fabric strap with its winding crown visible',gasketImageAlt).replace('width="1300" height="600"','width="1280" height="853"').replaceAll('November 28, 2026','December 7, 2026').replace('Read the Winding Guide','Read the Gasket Guide');
  return html.replace(card,feature+card);
}
