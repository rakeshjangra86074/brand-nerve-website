import { FAQ_ITEMS, SERVICES, SITE_BRAND, SOCIAL_LINKS } from "@/lib/site-data";

function parseInrNumeric(price: string): string {
  return price.replace(/[^0-9]/g, "");
}

export function StructuredData() {
  const organizationId = `${SITE_BRAND.siteUrl}/#organization`;
  const websiteId = `${SITE_BRAND.siteUrl}/#website`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: SITE_BRAND.name,
        description:
          "Brands Nerve is a creative digital growth agency helping businesses grow online through Website Design & Development, Search Engine Optimisation (SEO), Social Media Marketing & Management, Content Writing & Creative, Graphic Design, Video Editing, and AI Video Production.",
        slogan: SITE_BRAND.tagline,
        url: SITE_BRAND.siteUrl,
        sameAs: SOCIAL_LINKS.map((item) => item.href),
        telephone: SITE_BRAND.phone,
        email: SITE_BRAND.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_BRAND.structuredAddress.streetAddress,
          addressLocality: SITE_BRAND.structuredAddress.addressLocality,
          addressRegion: SITE_BRAND.structuredAddress.addressRegion,
          postalCode: SITE_BRAND.structuredAddress.postalCode,
          addressCountry: SITE_BRAND.structuredAddress.addressCountry,
        },
        logo: `${SITE_BRAND.siteUrl}/images/brand-nerve-logo-official.jpg`,
        image: `${SITE_BRAND.siteUrl}/images/brand-nerve-logo-official.jpg`,
        areaServed: SITE_BRAND.areaServed,
        knowsAbout: [
          "Website Design & Development",
          "Search Engine Optimisation (SEO)",
          "Social Media Marketing & Management",
          "Content Writing & Creative",
          "Graphic Design",
          "Video Editing",
          "AI Video Production",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Brands Nerve Digital Growth Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            name: `${service.title} — ${service.packageName}`,
            description: service.description,
            url: `${SITE_BRAND.siteUrl}/services#${service.slug}`,
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: parseInrNumeric(service.startingPrice),
              priceCurrency: "INR",
              description: service.priceSuffix
                ? `Starting at ${service.startingPrice} ${service.priceSuffix}`
                : `Starting at ${service.startingPrice}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_BRAND.name,
        url: SITE_BRAND.siteUrl,
        description: `${SITE_BRAND.name} — ${SITE_BRAND.positioning}. ${SITE_BRAND.tagline}`,
        publisher: {
          "@id": organizationId,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_BRAND.siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
