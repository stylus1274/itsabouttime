import type { Metadata } from "next";
import { SiteContent } from "@/components/SiteContent";
import { getPage } from "@/lib/content";
import { crownSlug, crownTitle, crownDescription, crownImage, crownFaqs, crownServiceContent } from "@/lib/crown-service-content";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://itsabouttimeinc.com").replace(/\/$/, "");
const path = `/${crownSlug}/`;

export const metadata: Metadata = {
  title: { absolute: "Watch Crown & Stem Repair | Johns Creek, GA" },
  description: crownDescription,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: { title: crownTitle, description: crownDescription, type: "website", url: path, images: [{ url: crownImage, alt: "Watchmakers at the It’s About Time workshop bench" }] },
  twitter: { card: "summary_large_image", title: crownTitle, description: crownDescription, images: [crownImage] },
};

export default function CrownStemRepairPage() {
  const shell = getPage("watch-services");
  if (!shell || !/<main\b[^>]*>[\s\S]*?<\/main>/.test(shell.html)) throw new Error("Service page shell not found");
  const html = shell.html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => crownServiceContent);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${siteUrl}${path}#service`, name: crownTitle,
        serviceType: "Watch crown and stem repair and replacement", description: crownDescription, url: `${siteUrl}${path}`,
        areaServed: [{ "@type": "City", name: "Johns Creek" }, { "@type": "City", name: "Atlanta" }],
        provider: { "@type": "LocalBusiness", name: "It’s About Time", url: siteUrl, telephone: "+17704429854", address: { "@type": "PostalAddress", streetAddress: "11300 Medlock Bridge Rd #300", addressLocality: "Johns Creek", addressRegion: "GA", postalCode: "30097", addressCountry: "US" } },
      },
      { "@type": "FAQPage", mainEntity: crownFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Watch Services", item: `${siteUrl}/watch-services/` },
        { "@type": "ListItem", position: 3, name: "Crown & Stem Repair", item: `${siteUrl}${path}` },
      ] },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><SiteContent title={crownTitle} html={html} /></>;
}
