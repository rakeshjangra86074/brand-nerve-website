import { SERVICES, SITE_BRAND, SOCIAL_LINKS } from "@/lib/site-data";
import { absoluteUrl } from "@/lib/seo";

function parseInrNumeric(price: string): string {
  return price.replace(/[^0-9]/g, "");
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function StructuredData() {
  const siteUrl = absoluteUrl("/");
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const logoUrl = absoluteUrl("/images/brand-nerve-logo.png");
  const markUrl = absoluteUrl("/images/brand-nerve-mark.png");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: SITE_BRAND.name,
        alternateName: "Brands Nerve Agency",
        description:
          "Brands Nerve is a creative digital growth agency in Gurugram, India helping businesses grow online through Website Design & Development, Search Engine Optimisation (SEO), Social Media Marketing & Management, Content Writing & Creative, Graphic Design, Video Editing, and AI Video Production.",
        slogan: SITE_BRAND.tagline,
        url: siteUrl,
        sameAs: SOCIAL_LINKS.map((item) => item.href),
        telephone: SITE_BRAND.phone,
        email: SITE_BRAND.email,
        priceRange: "₹1,500 - ₹50,000+",
        currenciesAccepted: "INR",
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_BRAND.structuredAddress.streetAddress,
          addressLocality: SITE_BRAND.structuredAddress.addressLocality,
          addressRegion: SITE_BRAND.structuredAddress.addressRegion,
          postalCode: SITE_BRAND.structuredAddress.postalCode,
          addressCountry: SITE_BRAND.structuredAddress.addressCountry,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_BRAND.phone,
            email: SITE_BRAND.email,
            contactType: "customer service",
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        ],
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        image: markUrl,
        areaServed: SITE_BRAND.areaServed,
        knowsAbout: [
          "Website Design & Development",
          "Search Engine Optimisation (SEO)",
          "Generative Engine Optimization (GEO)",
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
            url: `${absoluteUrl("/services")}#${service.slug}`,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              serviceType: service.seoTitle,
              provider: { "@id": organizationId },
            },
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
        url: siteUrl,
        inLanguage: "en-IN",
        description: `${SITE_BRAND.name} — ${SITE_BRAND.positioning}. ${SITE_BRAND.tagline}`,
        publisher: {
          "@id": organizationId,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${absoluteUrl("/blog")}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return <JsonLd data={graph} />;
}
