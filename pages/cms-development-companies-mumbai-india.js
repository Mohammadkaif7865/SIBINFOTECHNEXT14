import { CustomLayout } from "@/comps/CustomLayout";
import Link from "next/link";
import BannerForm from "../comps/BannerForm";
import BreadcrumbSchema from "@/comps/BreadcrumbSchema";
import Breadcrumb from "@/comps/BreadCrumb";

export default function CmsDevelopmentCompaniesMumbai() {
  const metaTags = (
    <>
      <title>CMS Development Companies in Mumbai, India | SIB Infotech</title>
      <meta
        name="description"
        content="Discover leading CMS development companies in Mumbai. SIB Infotech offers tailored CMS solutions for seamless content management and website performance."
      />
      <meta
        name="keywords"
        content="cms development services,cms development service,offshore cms development, cms development companies, cms development company,cms development india,cms development delhi,cms development mumbai,cms development chennai,cms development bangalore,cms developmen"
      />

      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://www.sibinfotech.com/cms-development-companies-mumbai-india"
      />
      <meta
        property="og:title"
        content="CMS Development Companies in Mumbai, India | SIB Infotech"
      />
      <meta
        property="og:description"
        content="Discover leading CMS development companies in Mumbai. SIB Infotech offers tailored CMS solutions for seamless content management and website performance."
      />
      <meta
        property="og:image"
        content="https://www.sibinfotech.com/assets/og/cms-development-companies-mumbai-india.webp"
      />

      <meta property="twitter:card" content="summary_large_image" />
      <meta
        property="twitter:url"
        content="https://www.sibinfotech.com/cms-development-companies-mumbai-india"
      />
      <meta
        property="twitter:title"
        content="CMS Development Companies in Mumbai, India | SIB Infotech"
      />
      <meta
        property="twitter:description"
        content="Discover leading CMS development companies in Mumbai. SIB Infotech offers tailored CMS solutions for seamless content management and website performance."
      />
      <meta
        property="twitter:image"
        content="https://www.sibinfotech.com/assets/og/cms-development-companies-mumbai-india.webp"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "CMS Development Services",
            name: "CMS Development Company in Mumbai, India",
            alternateName: "Custom CMS Website Development Services",
            description:
              "SIB Infotech is a leading CMS development company in Mumbai, India offering custom CMS development, enterprise CMS solutions, content management systems, CMS website design, and scalable web portal development services. Our CMS developers build SEO-friendly, responsive, secure, and easy-to-manage content management solutions tailored to business requirements.",
            url: "https://www.sibinfotech.com/cms-development-companies-mumbai-india/",
            image:
              "https://www.sibinfotech.com/assets/images/cms-development-company.webp",

            provider: {
              "@type": "Organization",
              "@id": "https://www.sibinfotech.com/#organization",
              name: "SIB Infotech",
              url: "https://www.sibinfotech.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://www.sibinfotech.com/assets/images/logo.webp",
              },
              foundingDate: "2005",
              telephone: "+91 92222 60000",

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

              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress:
                    "107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West",
                  addressLocality: "Mumbai",
                  addressRegion: "Maharashtra",
                  postalCode: "400064",
                  addressCountry: "IN",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress:
                    "First Floor, BF-21, Block BF, Tagore Garden, Tagore Garden Extension",
                  addressLocality: "New Delhi",
                  addressRegion: "Delhi",
                  postalCode: "110027",
                  addressCountry: "IN",
                },
              ],

            },

            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "Country", name: "Australia" },
              { "@type": "Country", name: "Canada" },
              { "@type": "Country", name: "Germany" },
              { "@type": "Country", name: "Singapore" },
            ],

            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "CMS Development Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Custom CMS Development",
                    description:
                      "Tailor-made CMS development solutions designed according to business requirements.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Enterprise CMS Solutions",
                    description:
                      "Scalable enterprise-level content management systems for business websites and portals.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "CMS Website Development",
                    description:
                      "Responsive and SEO-friendly CMS website development services for businesses.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "CMS Portal Development",
                    description:
                      "Custom CMS portal and web application development for content management and workflow automation.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "CMS Maintenance & Support",
                    description:
                      "Ongoing CMS maintenance, upgrades, security updates, and technical support services.",
                  },
                },
              ],
            },

            serviceOutput: [
              "Custom Content Management System",
              "SEO-Friendly CMS Websites",
              "Responsive CMS Platforms",
              "Secure Web Content Management",
              "Easy Website Content Updates",
              "Scalable CMS Architecture",
              "Enterprise Web Portals",
              "Improved Website Performance",
              "User-Friendly Admin Dashboard",
              "Business Workflow Automation",
            ],

            mainEntityOfPage: {
              "@type": "WebPage",
              "@id":
                "https://www.sibinfotech.com/cms-development-companies-mumbai-india/",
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
                item: "https://www.sibinfotech.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "CMS Development Companies Mumbai India",
                item: "https://www.sibinfotech.com/cms-development-companies-mumbai-india",
              },
            ],
          }),
        }}
      />

      {/* <BreadcrumbSchema
        url="https://www.sibinfotech.com/cms-development-companies-mumbai-india"
        breadcrumbTitle="CMS Development Companies in Mumbai, India | SIB Infotech"
        PageRatingSchema
        description={
          "Discover leading CMS development companies in Mumbai. SIB Infotech offers tailored CMS solutions for seamless content management and website performance."
        }
        reviewCount={"5168"}
      /> */}
    </>
  );
  return (
    <CustomLayout meta={metaTags}>
      <div className="innerWebDesign">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-7 ps-lg-5">
              <div className="innerBannerTitle venter">
                <h1 className="heading fontWeight700 fontHeading text-white">
                  CMS Development Services
                </h1>
                <h2 className="small_heading fw-bold mt-3 text-white">
                  Top Rated CMS Development Company in Mumbai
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
            <div className="col-lg-5 d-none d-lg-block pe-lg-5">
              <div className="bannerForm">
                <h4 className="small_heading  fontWeight700">
                  Accelerate Your Business Growth
                </h4>
                <p>
                  with{" "}
                  <strong className="fontWeight600 text_red">
                    Best{" "}
                    <span className="textChange">
                      CMS Development Services{" "}
                    </span>{" "}
                    Company in India
                  </strong>
                </p>
                <BannerForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" d-lg-none">
        <Breadcrumb Pagetitle={"CMS Development Companies"} />
      </div>
      <div className="col-lg-5 d-block d-lg-none pe-lg-5">
        <div className="bannerForm">
          <h4 className="small_heading  fontWeight700">
            Accelerate Your Business Growth
          </h4>
          <p>
            with{" "}
            <strong className="fontWeight600 text_red">
              Best <span className="textChange">CMS Development Services </span>{" "}
              Company in India
            </strong>
          </p>
          <BannerForm />
        </div>
      </div>
      <div className="d-none d-lg-block">
        <Breadcrumb Pagetitle={"CMS Development Companies"} />
      </div>
      <section>
        <div className="containerFull">
          <div className="row">
            <div className="col-lg-6 pe-lg-4">
              <h3 className="customHeading customLineHeight2">
                SIB Infotech offers most affordable and most user-friendly web
                based CMS Design or{" "}
                <span className="text_red">Content Management System </span>
                design, which helps you to manage your website on a real-time
                basis
              </h3>
              <p className="customText margin-top">
                Our CMS Design or Content Management System Design comes with a
                simple browser-based method that allows you to easily update
                your website content, images etc. all by yourself without having
                to seek the help of your web developer. Our efficient CMS Design
                or Content Management System Design allows you to have complete
                control of your website.
              </p>
              <p className="customText">
                Our CMS developers for every well-known Open-Source CMS
                platform, such as WordPress, Drupal, Joomla, and others.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="cms-img-section">
                <img
                  className="image-full"
                  src="assets/images/cms-development-company-in-mumbai.webp"
                  alt="cms-development-company-in-mumbai"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bgGrey bgeffect">
        <div className="containerFull">
          <h3 className="customHeading text-center">
            <span className="text_red">Content Management</span> System Design
          </h3>
          <p className="customText text-center">
            SIB Infotech specializes in providing custom CMS Development that
            offers you
          </p>
          <div className="row">
            <div className="col-lg-3">
              <div className="cms-box">
                <span>1</span>
                <p className="customText">
                  Ideal solution for those who desire to keep their website up
                  to date
                </p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>2</span>
                <p className="customText">
                  Makes it incredibly easy to manage your website in every
                  aspect
                </p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>3</span>
                <p className="customText">
                  Dynamic User-Friendly Features allows even a Non-Technical
                  person to easily manage the website
                </p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>4</span>
                <p className="customText">
                  Highly Efficient thereby giving you instant LIVE updates
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3">
              <div className="cms-box">
                <span>5</span>
                <p className="customText">
                  Instant addition of hyperlinks, formatted text, images etc
                </p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>6</span>
                <p className="customText">Unlimited updates to your website</p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>7</span>
                <p className="customText">
                  Database Driven Feature makes it a perfect long-term solution
                </p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>8</span>
                <p className="customText">
                  No software installation, maintenance or upgrades required
                </p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-3 offset-lg-3">
              <div className="cms-box">
                <span>9</span>
                <p className="customText">Saves a lot of your time</p>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cms-box">
                <span>10</span>
                <p className="customText">Great value for your money</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </CustomLayout>
  );
}
