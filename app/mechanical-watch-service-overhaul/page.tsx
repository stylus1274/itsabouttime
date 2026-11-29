import type { Metadata } from "next";
import { SiteContent } from "@/components/SiteContent";
import { getPage } from "@/lib/content";
import { mechanicalSlug, mechanicalTitle, mechanicalDescription, mechanicalImage, mechanicalFaqs, mechanicalServiceContent } from "@/lib/mechanical-service-content";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://itsabouttimeinc.com").replace(/\/$/, "");
const path = `/${mechanicalSlug}/`;

export const metadata: Metadata = {
  title: { absolute: "Mechanical Watch Service & Overhaul | Johns Creek, GA" },
  description: mechanicalDescription,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: { title: mechanicalTitle, description: mechanicalDescription, type: "website", url: path, images: [{ url: mechanicalImage, alt: "Watchmakers at the It’s About Time workshop bench" }] },
  twitter: { card: "summary_large_image", title: mechanicalTitle, description: mechanicalDescription, images: [mechanicalImage] },
};

export default function MechanicalWatchServicePage() {
  const shell = getPage("watch-services");
  if (!shell || !/<main\b[^>]*>[\s\S]*?<\/main>/.test(shell.html)) throw new Error("Service page shell not found");
  const html = shell.html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => mechanicalServiceContent);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${siteUrl}${path}#service`, name: mechanicalTitle,
        serviceType: "Mechanical watch servicing and movement overhaul", description: mechanicalDescription, url: `${siteUrl}${path}`,
        areaServed: [{ "@type": "City", name: "Johns Creek" }, { "@type": "City", name: "Atlanta" }],
        provider: { "@type": "LocalBusiness", name: "It’s About Time", url: siteUrl, telephone: "+17704429854", address: { "@type": "PostalAddress", streetAddress: "11300 Medlock Bridge Rd #300", addressLocality: "Johns Creek", addressRegion: "GA", postalCode: "30097", addressCountry: "US" } },
      },
      { "@type": "FAQPage", mainEntity: mechanicalFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Watch Services", item: `${siteUrl}/watch-services/` },
        { "@type": "ListItem", position: 3, name: "Mechanical Watch Service", item: `${siteUrl}${path}` },
      ] },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><SiteContent title={mechanicalTitle} html={html} /></>;
}
