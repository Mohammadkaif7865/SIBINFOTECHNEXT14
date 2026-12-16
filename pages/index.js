import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import HomePage from "@/comps/Home/HomePage";
import { CustomLayout } from "@/comps/CustomLayout";

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.sibinfotech.com/#organization",
    name: "SIB Infotech",
    url: "https://www.sibinfotech.com/",
    logo: "https://www.sibinfotech.com/_next/image?url=%2Fassets%2Fimages%2Flogo%20(1).webp&w=1920&q=100",
    description:
      "SIB Infotech is a leading digital marketing agency in Mumbai, India, offering ROI-driven SEO, PPC, Google Ads, Meta Ads, Social Media Marketing, and Website Design services. Google Premier Partner with 850+ clients across 40+ countries.",
    foundingDate: "2005",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 10,
      maxValue: 49,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91 92222 60000",
        contactType: "sales",
        areaServed: ["IN"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    email: "contact@sibinfotech.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400064",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/company/sibinfotech/",
      "https://www.facebook.com/sibinfotech",
      "https://www.instagram.com/sibinfotech",
      "https://www.youtube.com/user/sibinfotech",
      "https://x.com/sibinfotech",
      "https://clutch.co/profile/sib-infotech",
      "https://www.google.com/maps?cid=10831579352190589026",
      "https://www.google.com/maps?cid=9095562244807528693",
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SIB Infotech – Digital Marketing Agency in Mumbai",
    image: "https://www.sibinfotech.com/assets/og/sib-infotech.webp",
    url: "https://www.sibinfotech.com",
    telephone: "+91 92222 60000",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400064",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.177215,
      longitude: 72.833803,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Delhi" },
      { "@type": "Country", name: "India" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads Management" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design & Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Meta Ads Management" } },
      ],
    },
  };

  const metaTags = (
    <>
      <title>
        Digital Marketing Agency in Mumbai Since 2005 | SIB Infotech
      </title>
      <meta
        name="description"
        content="SIB Infotech is a digital marketing agency in Malad West, Mumbai, since 2005. SEO, AEO and GEO, Google Ads, Meta Ads and websites. Google Partner."
      />
      <meta
        name="keywords"
        content="digital marketing agency in Mumbai, digital marketing agency Mumbai, digital marketing company Mumbai, digital marketing services in Mumbai, best digital marketing agency Mumbai, top digital marketing agency in India, online marketing company Mumbai"
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.sibinfotech.com/" />
      <meta
        property="og:title"
        content="Digital Marketing Agency in Mumbai Since 2005 | SIB Infotech"
      />
      <meta
        property="og:description"
        content="SIB Infotech is a digital marketing agency in Malad West, Mumbai, since 2005. SEO, AEO and GEO, Google Ads, Meta Ads and websites. Google Partner."
      />
      <meta
        property="og:image"
        content="https://www.sibinfotech.com/assets/og/sib-infotech.webp"
      />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://www.sibinfotech.com/" />
      <meta
        property="twitter:title"
        content="Digital Marketing Agency in Mumbai Since 2005 | SIB Infotech"
      />
      <meta
        property="twitter:description"
        content="SIB Infotech is a digital marketing agency in Malad West, Mumbai, since 2005. SEO, AEO and GEO, Google Ads, Meta Ads and websites. Google Partner."
      />
      <meta
        property="twitter:image"
        content="https://www.sibinfotech.com/assets/og/sib-infotech.webp"
      />
      {/* item prompt */}
      <meta
        itemprop="name"
        content="Digital Marketing Agency in Mumbai Since 2005 | SIB Infotech"
      />

      <meta
        itemprop="description"
        content="SIB Infotech is a digital marketing agency in Malad West, Mumbai, since 2005. SEO, AEO and GEO, Google Ads, Meta Ads and websites. Google Partner."
      />

      <meta itemprop="url" content="https://www.sibinfotech.com/" />

      <meta
        itemprop="thumbnailUrl"
        content="https://www.sibinfotech.com/assets/og/sib-infotech.webp?format=1500w"
      />

      <link
        rel="image_src"
        href="https://www.sibinfotech.com/assets/og/sib-infotech.webp?format=1500w"
      />
      {/* Preload the hero LCP background image */}
      <link
        rel="preload"
        as="image"
        href="/assets/images/icons/blur-culcle-mini.webp"
        fetchpriority="high"
      />
      {/* item prompt */}
    </>
  );
  return (
    <CustomLayout meta={metaTags}>
      <div>
        <HomePage />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
    </CustomLayout>
  );
}
