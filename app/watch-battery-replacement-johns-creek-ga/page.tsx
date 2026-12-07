import type { Metadata } from "next";
import { SiteContent } from "@/components/SiteContent";
import { getPage } from "@/lib/content";
import { batterySlug, batteryTitle, batteryDescription, batteryImage, batteryFaqs, batteryServiceContent } from "@/lib/battery-service-content";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://itsabouttimeinc.com").replace(/\/$/, "");
const path = `/${batterySlug}/`;

export const metadata: Metadata = {
  title: { absolute: "Watch Battery Replacement Johns Creek | It’s About Time" },
  description: batteryDescription,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: { title: batteryTitle, description: batteryDescription, type: "website", url: path, images: [{ url: batteryImage, alt: "Watchmakers at the It’s About Time workshop bench" }] },
  twitter: { card: "summary_large_image", title: batteryTitle, description: batteryDescription, images: [batteryImage] },
};

export default function BatteryReplacementPage() {
  const shell = getPage("watch-services");
  if (!shell || !/<main\b[^>]*>[\s\S]*?<\/main>/.test(shell.html)) throw new Error("Service page shell not found");
  const html = shell.html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => batteryServiceContent);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${siteUrl}${path}#service`, name: batteryTitle,
        serviceType: "Watch battery replacement", description: batteryDescription, url: `${siteUrl}${path}`,
        areaServed: [{ "@type": "City", name: "Johns Creek" }, { "@type": "City", name: "Atlanta" }],
        provider: { "@type": "LocalBusiness", name: "It’s About Time", url: siteUrl, telephone: "+17704429854", address: { "@type": "PostalAddress", streetAddress: "11300 Medlock Bridge Rd #300", addressLocality: "Johns Creek", addressRegion: "GA", postalCode: "30097", addressCountry: "US" } },
      },
      { "@type": "FAQPage", mainEntity: batteryFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Watch Services", item: `${siteUrl}/watch-services/` },
        { "@type": "ListItem", position: 3, name: "Battery Replacement", item: `${siteUrl}${path}` },
      ] },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><SiteContent title={batteryTitle} html={html} /></>;
}
