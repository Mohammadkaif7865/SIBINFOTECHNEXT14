import { CustomLayout } from "@/comps/CustomLayout";
import Link from "next/link";
import BannerForm from "../comps/BannerForm";
import BreadcrumbSchema from "@/comps/BreadcrumbSchema";
import Breadcrumb from "@/comps/BreadCrumb";

export default function SocialMediaOptimization() {
  const metaTags = (
    <>
      <title>Social Media Optimization | Enhance Your Brand</title>
      <meta
        name="description"
        content="Accelerate your business growth with the right social media strategy by SIB Infotech. Engage your audience and drive growth through effective strategies."
      />
      <meta name="keywords" content="Social Media Marketing Package" />

      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://www.sibinfotech.com/social-media-optimization"
      />
      <meta
        property="og:title"
        content="Social Media Optimization | Enhance Your Brand"
      />
      <meta
        property="og:description"
        content="Accelerate your business growth with the right social media strategy by SIB Infotech. Engage your audience and drive growth through effective strategies."
      />
      <meta
        property="og:image"
        content="https://www.sibinfotech.com/assets/og/social-media-optimization.webp"
      />

      <meta property="twitter:card" content="summary_large_image" />
      <meta
        property="twitter:url"
        content="https://www.sibinfotech.com/social-media-optimization"
      />
      <meta
        property="twitter:title"
        content="Social Media Optimization | Enhance Your Brand"
      />
      <meta
        property="twitter:description"
        content="Accelerate your business growth with the right social media strategy by SIB Infotech. Engage your audience and drive growth through effective strategies."
      />
      <meta
        property="twitter:image"
        content="https://www.sibinfotech.com/assets/og/social-media-optimization.webp"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id":
                  "https://www.sibinfotech.com/social-media-optimization#service",
                name: "Social Media Optimization Services",
                url: "https://www.sibinfotech.com/social-media-optimization",
                description:
                  "Top social media optimization (SMO) services in Mumbai by SIB Infotech. We help brands build a strong presence across all social media platforms.",
                provider: {
                  "@id": "https://www.sibinfotech.com/#organization",
                },
                areaServed: {
                  "@type": "Country",
                  name: "India",
                },
                serviceType: "Social Media Optimization Services",
              },
              {
                "@type": "Organization",
                "@id": "https://www.sibinfotech.com/#organization",
                name: "SIB Infotech",
                url: "https://www.sibinfotech.com/",
                logo: {
                  "@type": "ImageObject",
                  url: "https://www.sibinfotech.com/assets/images/logo.webp",
                },
                telephone: "+91 92222 60000",
                email: "info@sibinfotech.com",
                address: {
                  "@type": "PostalAddress",
                  streetAddress:
                    "107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West",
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
              },
              {
                "@type": "WebPage",
                "@id":
                  "https://www.sibinfotech.com/social-media-optimization#webpage",
                url: "https://www.sibinfotech.com/social-media-optimization",
                name: "Social Media Optimization Services | SIB Infotech",
                isPartOf: {
                  "@id": "https://www.sibinfotech.com/#website",
                },
                breadcrumb: {
                  "@id":
                    "https://www.sibinfotech.com/social-media-optimization#breadcrumb",
                },
              },
              {
                "@type": "WebSite",
                "@id": "https://www.sibinfotech.com/#website",
                url: "https://www.sibinfotech.com/",
                name: "SIB Infotech",
                publisher: {
                  "@id": "https://www.sibinfotech.com/#organization",
                },
              },
              {
                "@type": "BreadcrumbList",
                "@id":
                  "https://www.sibinfotech.com/social-media-optimization#breadcrumb",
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
                    name: "SMO Services",
                    item: "https://www.sibinfotech.com/social-media-optimization-services",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Social Media Optimization Services",
                    item: "https://www.sibinfotech.com/social-media-optimization",
                  },
                ],
              },
            ],
          }),
        }}
      />
      <BreadcrumbSchema
        url="https://www.sibinfotech.com/social-media-optimization"
        breadcrumbTitle="Social Media Optimization | Enhance Your Brand"
        PageRatingSchema
        description={
          "Accelerate your business growth with the right social media strategy by SIB Infotech. Engage your audience and drive growth through effective strategies."
        }
        reviewCount={"5289"}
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
                  Social Media Optimization
                </h1>
                <h2 className="small_heading fw-bold mt-3 text-white">
                  Top Rated Social Media Optimization Company in India
                </h2>

                <div className="mt-4">
                  <Link href="/#requestQuote" className="btnThemeRed me-3">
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
                      Social Media Optimization{" "}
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
      <div className="d-lg-none">
        <Breadcrumb Pagetitle={" Social Media Optimization "} />
      </div>
      <div className="col-lg-5 d-block d-lg-none pe-lg-5">
        <div className="bannerForm">
          <h4 className="small_heading  fontWeight700">
            Accelerate Your Business Growth
          </h4>
          <p>
            with{" "}
            <strong className="fontWeight600 text_red">
              Best{" "}
              <span className="textChange">Social Media Optimization </span>{" "}
              Company in India
            </strong>
          </p>
          <BannerForm />
        </div>
      </div>
      <div className="d-none d-lg-block">
        <Breadcrumb Pagetitle={" Social Media Optimization "} />
      </div>
      <section id="sib-custom-page">
        <div className="containerFull">
          <div className="row">
            <div className="col-md-6">
              <div className="custom-content-title">
                <p>Our Expertise</p>
              </div>
              <div className="custom-page-icon-box icon-with-title">
                <p className="custom-box-title">
                  Social Media Strategy Planning{" "}
                </p>
                <p>Right strategy to reach right customers at right places.</p>
              </div>
              <div className="custom-page-icon-box icon-with-title">
                <p className="custom-box-title">
                  Social Media Content Development
                </p>
                <p>
                  Creating a better dialogue between you and your customers.
                </p>
              </div>
              <div className="custom-page-icon-box icon-with-title">
                <p className="custom-box-title">
                  Social Media Creative Campaigns
                </p>
                <p>
                  Designing attractive creatives to enhance your brand
                  image.{" "}
                </p>
              </div>
              <div className="custom-page-icon-box icon-with-title">
                <p className="custom-box-title">Social Media Paid Campaigns</p>
                <p>
                  Developing profitable social media campaigns that works right
                  for your business.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="custom-page-img">
                <img
                  src="assets/images/article-submission.webp"
                  alt="Social Media Optimization Company in India"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-12 text-center">
              <div className="custom-content-title">
                <p>We Can Help You With</p>
              </div>
              <p>Platform We Work On</p>

              <ul className="block-5 inlineMobile">
                <li>
                  <div className="icon-div">
                    <div className="icon-box">
                      <i className="fab fa-facebook-f" aria-hidden="true"></i>
                    </div>
                    <div className="icon-header">
                      <h4>Facebook Marketing</h4>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="icon-div">
                    <div className="icon-box">
                      <i className="fab fa-twitter" aria-hidden="true"></i>
                    </div>
                    <div className="icon-header">
                      <h4>Twitter Marketing</h4>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="icon-div">
                    <div className="icon-box">
                      <i className="fab fa-instagram" aria-hidden="true"></i>
                    </div>
                    <div className="icon-header">
                      <h4>Instagram Marketing</h4>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="icon-div">
                    <div className="icon-box">
                      <i className="fab fa-youtube" aria-hidden="true"></i>
                    </div>
                    <div className="icon-header">
                      <h4>Youtube Marketing</h4>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="icon-div">
                    <div className="icon-box">
                      <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                    </div>
                    <div className="icon-header">
                      <h4>Linkedin Marketing</h4>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-6">
              <div className="custom-page-img">
                <img
                  src="assets/images/article-submission.webp"
                  alt="Social Media Optimization"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="custom-content-title">
                <p>Why Choose Us</p>
              </div>
              <p>
                We focus on the following aspects of Social Media Optimization.
              </p>
              <div className="icon-verical-box">
                <p>
                  Increasing your linkability through fresh,informative and eye
                  catching content.
                </p>
              </div>
              <div className="icon-verical-box">
                <p>
                  Making tagging and bookmarking easy through implementation of
                  Social Bookmarking buttons on your blogs and important pages.
                </p>
              </div>
              <div className="icon-verical-box">
                <p>Rewarding Inbound links.</p>
              </div>
              <div className="icon-verical-box">
                <p>
                  Making your content travel through creation of presentations
                  and submission of the same across social sharing sites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </CustomLayout>
  );
}
