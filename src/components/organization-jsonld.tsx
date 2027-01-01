import { company, contact } from "@/lib/content/company";

const siteUrl = import.meta.env.VITE_SITE_URL ?? "https://www.example.com";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    alternateName: company.name,
    url: siteUrl,
    foundingDate: String(company.founded),
    slogan: company.tagline,
    description:
      "Tachyon IFSC is a proprietary quantitative trading firm in GIFT City. We trade at low and medium frequency, by rules written before the trade, in international markets.",
    email: contact.email,
    telephone: contact.phone,
    areaServed: ["IN", "International"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "GIFT City",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
