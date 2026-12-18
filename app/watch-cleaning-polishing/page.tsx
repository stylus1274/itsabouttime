import type { Metadata } from "next";
import { SiteContent } from "@/components/SiteContent";
import { getPage } from "@/lib/content";
import { watchPolishingContent, polishFaqs } from "@/lib/watch-polishing-content";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://itsabouttimeinc.com").replace(/\/$/, "");
const path = "/watch-cleaning-polishing/";
const title = "Watch Cleaning & Polishing in Johns Creek, GA";
const description = "Professional watch cleaning and case and bracelet polishing in Johns Creek, GA. Preserve your watch's original finish. Request a free estimate.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: path, type: "website", images: [{ url: "/assets/pages/atlanta-watch-service-center-workshop-duluth-hero-optimized.webp", alt: "Watchmaker at a precision workbench" }] }
};

export default function WatchCleaningPolishingPage() {
  const shell = getPage("watch-services");
  const html = shell ? shell.html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => watchPolishingContent) : watchPolishingContent;
  const serviceSchema = {
    "@context": "https://schema.org", "@type": "Service",
    name: "Watch Cleaning and Polishing", serviceType: "Watch case and bracelet cleaning and polishing",
    url: siteUrl + path,
    areaServed: ["Johns Creek", "Alpharetta", "Suwanee", "Roswell", "Duluth", "Atlanta"].map(name => ({"@type":"City", name})),
    provider: {"@type":"LocalBusiness",name:"Its About Time Inc.",url:siteUrl,telephone:"+1-770-442-9854",address:{"@type":"PostalAddress",streetAddress:"11300 Medlock Bridge Rd #300",addressLocality:"Johns Creek",addressRegion:"GA",postalCode:"30097",addressCountry:"US"}}
  };
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:polishFaqs.map(({question,answer})=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))};
  const breadcrumbSchema = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:siteUrl+"/"},{"@type":"ListItem",position:2,name:"Watch Services",item:siteUrl+"/watch-services/"},{"@type":"ListItem",position:3,name:"Watch Cleaning & Polishing",item:siteUrl+path}]};
  return <>{[serviceSchema,faqSchema,breadcrumbSchema].map((schema,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>)}<SiteContent title={title} html={html}/></>;
}
