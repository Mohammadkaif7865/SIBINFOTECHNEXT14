import { CustomLayout } from "@/comps/CustomLayout";
import Link from "next/link";
import BannerForm from "../comps/BannerForm";
import BreadcrumbSchema from "@/comps/BreadcrumbSchema";
import Breadcrumb from "@/comps/BreadCrumb";

export default function WhatsappMarketing() {
  const metaTags = (
    <>
      <title>WhatsApp Marketing Services in Mumbai, India | SIB Infotech</title>
      <meta
        name="description"
        content="Elevate your brand reach with top WhatsApp marketing services from SIB Infotech. Engage customers effectively through personalized messaging and campaigns."
      />
      <meta name="keywords" content="Whatsapp Marketing" />

      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://www.sibinfotech.com/whatsapp-marketing"
      />
      <meta
        property="og:title"
        content="WhatsApp Marketing Services in Mumbai, India | SIB Infotech"
      />
      <meta
        property="og:description"
        content="Elevate your brand reach with top WhatsApp marketing services from SIB Infotech. Engage customers effectively through personalized messaging and campaigns."
      />
      <meta
        property="og:image"
        content="https://www.sibinfotech.com/assets/og/whatsapp-marketing.webp"
      />

      <meta property="twitter:card" content="summary_large_image" />
      <meta
        property="twitter:url"
        content="https://www.sibinfotech.com/whatsapp-marketing"
      />
      <meta
        property="twitter:title"
        content="WhatsApp Marketing Services in Mumbai, India | SIB Infotech"
      />
      <meta
        property="twitter:description"
        content="Elevate your brand reach with top WhatsApp marketing services from SIB Infotech. Engage customers effectively through personalized messaging and campaigns"
      />
      <meta
        property="twitter:image"
        content="https://www.sibinfotech.com/assets/og/whatsapp-marketing.webp"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "WhatsApp Marketing Services",
            url: "https://www.sibinfotech.com/whatsapp-marketing",
            description:
              "SIB Infotech provides professional WhatsApp marketing services in India including bulk WhatsApp messaging, promotional campaigns, customer engagement, lead generation, broadcast messaging, customer support integration, and business WhatsApp marketing solutions to help brands connect directly with their audience.",
            serviceType: "WhatsApp Marketing Services",

            provider: {
              "@type": "Organization",
              "@id": "https://www.sibinfotech.com/#organization",
              name: "SIB Infotech",
              url: "https://www.sibinfotech.com",
              logo: "https://www.sibinfotech.com/images/logo.webp",
              telephone: "+91 92222 60000",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                postalCode: "400064",
                addressCountry: "IN",
              },
            },

            areaServed: [
              {
                "@type": "Country",
                name: "India",
              },
              {
                "@type": "Country",
                name: "USA",
              },
              {
                "@type": "Country",
                name: "UK",
              },
              {
                "@type": "Country",
                name: "Canada",
              },
              {
                "@type": "Country",
                name: "Australia",
              },
            ],

            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: "https://www.sibinfotech.com/whatsapp-marketing",
            },

            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "WhatsApp Marketing Solutions",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Bulk WhatsApp Messaging",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "WhatsApp Promotional Campaigns",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Customer Engagement Solutions",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Lead Generation through WhatsApp",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Business WhatsApp Support Integration",
                  },
                },
              ],
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.sibinfotech.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Digital Marketing Services",
                item: "https://www.sibinfotech.com/",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "WhatsApp Marketing Services",
                item: "https://www.sibinfotech.com/whatsapp-marketing",
              },
            ],
          }),
        }}
      />
    </>
  );
  return (
    <CustomLayout meta={metaTags}>
      <div className="innerWebDesign">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-7 ps-lg-5">
              <div className="innerBannerTitle venter">
                <h1 className="heading fontHeading fontWeight700 text-white">
                  Whatsapp Marketing
                </h1>
                <h2 className="small_heading fw-bold mt-3 text-white">
                  Top Rated WhatsApp Marketing Company in India
                </h2>

                <div className="mt-4">
                  <Link href="#requestQuote" className="btnThemeRed me-3">
                    <i className="fa-solid fa-comment-dots"></i> Get a Quote
                  </Link>
                  <Link href="/contact-us" className="btnThemewhiteBorder">
                    <i className="fa-solid fa-circle-question"></i> Ask a
                    Question
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-5 pe-lg-5 d-none d-lg-block">
              <div className="bannerForm">
                <h4 className="small_heading  fontWeight700">
                  Accelerate Your Business Growth
                </h4>
                <p>
                  with{" "}
                  <strong className="fontWeight600 text_red">
                    Best <span className="textChange">Whatsapp Marketing</span>{" "}
                    Company in India
                  </strong>
                </p>
                <BannerForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-lg-none ">
        <Breadcrumb Pagetitle={"WhatsApp Marketing "} />
      </div>
      <div className="col-lg-5 pe-lg-5 d-block d-lg-none">
        <div className="bannerForm">
          <h4 className="small_heading  fontWeight700">
            Accelerate Your Business Growth
          </h4>
          <p>
            with{" "}
            <strong className="fontWeight600 text_red">
              Best <span className="textChange">Whatsapp Marketing</span>{" "}
              Company in India
            </strong>
          </p>
          <BannerForm />
        </div>
      </div>
      <div className="d-none d-lg-block">
        <Breadcrumb Pagetitle={"WhatsApp Marketing "} />
      </div>
      <section id="sib-custom-page">
        <div className="containerFull">
          <div className="row">
            <div className="col-md-1">&nbsp;</div>
            <div className="col-md-10">
              <div className="service-sub-title">
                <p>Be where your customers are!! </p>
              </div>
            </div>
            <div className="col-md-1">&nbsp;</div>
            <div className="col-md-12">
              <p>
                In India, WhatsApp is growing very rapidly. Every day new users
                are added. According to the stats of February 2017, the number
                of users crossed 200 million monthly active users in India.
                Recently due to the growing demand in India, a separate Business
                version was launched. Due to this companies are now able to
                create a separate WhatsApp account. SIB Infotech experts will
                handle your business account.
              </p>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-12">
              <div className="custom-content-title">
                <p>
                  SIB Infotech has the following procedure towards promoting
                  your brand
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <ul>
                <li>
                  <p>Capitalize on the Cross-Platform Advantage</p>
                </li>
                <li>
                  <p>Create and update Broadcast Lists</p>
                </li>
                <li>
                  <p>Cost-Free Messaging</p>
                </li>
                <li>
                  <p>Enhancing Customer Support to a New Level</p>
                </li>
                <li>
                  <p>Giving Offers and Promotions</p>
                </li>
                <li>
                  <p>Build User Loyalty</p>
                </li>
                <li>
                  <p>Engage Directly with Phone Calls</p>
                </li>
              </ul>
            </div>
            <div className="col-md-4">
              <ul>
                <li>
                  <p>Maintain Quality Content, Even in a Message App</p>
                </li>
                <li>
                  <p>Incorporate Curated Content</p>
                </li>
                <li>
                  <p>Targeted Audience</p>
                </li>
                <li>
                  <p>
                    Mind the Opt-Out Option (This will disable the Read Receipts
                    for Group Chats and Play Receipts for Voice Messages. There
                    is no way to turn off these features)
                  </p>
                </li>
              </ul>
            </div>
            <div className="col-md-4">
              <div className="custom-page-img">
                <img
                  src="assets/images/article-submission.webp"
                  alt="Whatsapp Marketing Companies in India"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </CustomLayout>
  );
}
