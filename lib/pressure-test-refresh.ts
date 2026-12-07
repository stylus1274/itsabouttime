const assessmentSection = `<section id="johns-creek-pressure-testing">
<h2>Watch Pressure Testing in Johns Creek</h2>
<p>A watch water-resistance test evaluates the case’s sealing performance under the conditions of the test. If you are searching for “watch waterproof testing,” this is the service to discuss with the workshop: no result makes a watch permanently waterproof or removes the need to follow its manufacturer’s guidance.</p>
<p>Visit It’s About Time at <strong>11300 Medlock Bridge Rd #300, Johns Creek, GA 30097</strong> to discuss testing appropriate to your watch. Tell the team its brand and model, intended water use, and whether it has recently had a battery change, an impact, or work on the crystal or crown. Check our <a href="/contact/">workshop hours and visit details</a> before travelling.</p>
<h3>What to Expect From an Assessment</h3>
<p>The watchmaker can assess whether the watch is suitable for testing and explain the proposed scope. Case condition, age, construction, and available equipment affect which tests are appropriate. Ask what the result establishes for your particular watch, whether seal work is needed, and whether any follow-up testing is included.</p>
<p>A test is not the same as repairing moisture damage. If you already see condensation or water inside the case, explain that when you contact the workshop so the team can advise on inspection first. Our <a href="/water-damage-and-watches-key-insights/">guide to water damage in watches</a> explains the signs to report.</p>
<h3>Cost, Timing, and Related Service</h3>
<p>Ask for an estimate and current availability before your visit. Testing, gasket replacement, and other repairs may have separate costs; neither a fixed price nor a while-you-wait completion time applies to every model. If the case needs work, see our <a href="/watch-crown-stem-repair/">crown and stem repair</a> and <a href="/watch-crystal-replacement/">watch crystal replacement</a> services for related assessment options.</p>
<div style="background:#211E1A;border-radius:10px;padding:clamp(22px,4vw,36px);margin:28px 0;color:#F7F5F1;">
<p style="margin:0 0 12px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:#D8B678;">Need Water-Resistance Testing?</p>
<p style="margin:0 0 20px;color:#F7F5F1;">Speak with the Johns Creek workshop about the appropriate assessment for your watch.</p>
<a href="/repair-form/" style="display:block;text-align:center;font-size:16px;line-height:1.5;font-weight:600;color:#1A1A1A;background:#B08D57;border-radius:4px;padding:15px 18px;text-decoration:none;">Request a Pressure-Test Assessment</a>
<a href="tel:+17704429854" style="display:block;text-align:center;margin-top:16px;color:#F7F5F1;font-weight:600;text-decoration:none;">Call 770-442-9854</a>
</div></section>`;

export function refreshPressureTesting(key: string, html: string) {
  if (key === "watch-pressure-test") {
    return html
      .replace('<h2>Frequently Asked Questions</h2>', `${assessmentSection}<h2>Frequently Asked Questions</h2>`)
      .replace('<a href="#section-5">If a Test Fails</a>', '<a href="#section-5">If a Test Fails</a><a href="#johns-creek-pressure-testing">Testing in Johns Creek</a>');
  }
  const supportingCopy: Record<string, string> = {
    "water-damage-and-watches-key-insights": 'After suspected water entry, ask about inspection and any necessary repair before relying on the watch around water again. Learn about <a href="/watch-pressure-test/#johns-creek-pressure-testing">water-resistance testing at our Johns Creek workshop</a> and what to discuss during an assessment.',
    "repair-humidity-watch-damage": 'Repairing moisture damage and checking the case seals are related but different steps. Our <a href="/watch-pressure-test/#johns-creek-pressure-testing">watch pressure-testing assessment in Johns Creek</a> explains how to discuss suitable testing, seal work, and the limits of a test result.',
    "humidity-watch-damage-signs": 'If you notice moisture inside the case, tell the workshop before requesting a test. Read about <a href="/watch-pressure-test/#johns-creek-pressure-testing">professional watch water-resistance testing</a> and when inspection or repair may need to come first.',
  };
  return supportingCopy[key] ? html.replace('</article>', `<p>${supportingCopy[key]}</p></article>`) : html;
}
