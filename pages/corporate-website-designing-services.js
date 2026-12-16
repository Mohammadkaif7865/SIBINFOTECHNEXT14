import { CustomLayout } from "@/comps/CustomLayout";
import Link from "next/link";
import BannerForm from "../comps/BannerForm";
import BreadcrumbSchema from "@/comps/BreadcrumbSchema";
import Breadcrumb from "@/comps/BreadCrumb";

export default function CorporateWebsiteDesigningServices() {
  const metaTags = (
    <>
      <title>Corporate Website Designing Services India | SIB Infotech</title>
      <meta
        name="description"
        content="Elevate your brand with corporate website designing services in India by SIB Infotech. Get a professional, user-friendly website to enhance your business image."
      />
      <meta name="keywords" content="Corporate Website Designing Services" />

      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://www.sibinfotech.com/corporate-website-designing-services"
      />
      <meta
        property="og:title"
        content="Corporate Website Designing Services India | SIB Infotech"
      />
      <meta
        property="og:description"
        content="Elevate your brand with corporate website designing services in India by SIB Infotech. Get a professional, user-friendly website to enhance your business image."
      />
      <meta
        property="og:image"
        content="https://www.sibinfotech.com/assets/og/corporate-website-designing-services.webp"
      />

      <meta property="twitter:card" content="summary_large_image" />
      <meta
        property="twitter:url"
        content="https://www.sibinfotech.com/corporate-website-designing-services"
      />
      <meta
        property="twitter:title"
        content="Corporate Website Designing Services India | SIB Infotech"
      />
      <meta
        property="twitter:description"
        content="Elevate your brand with corporate website designing services in India by SIB Infotech. Get a professional, user-friendly website to enhance your business image."
      />
      <meta
        property="twitter:image"
        content="https://www.sibinfotech.com/assets/og/corporate-website-designing-services.webp
"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Corporate Website Designing",
            name: "Corporate Website Designing Services",
            alternateName: "Best Corporate Website Designing Company in India",
            description:
              "SIB Infotech is the #1 agency for corporate website designing and development in India, with offices in Mumbai and Delhi. We design tailor-made, professional, mobile-friendly, and secure corporate websites using the latest tools and technologies — helping businesses of all kinds build robust brand identities, engage relevant clients globally, and achieve their desired goals.",
            url: "https://www.sibinfotech.com/corporate-website-designing-services",
            image:
              "https://www.sibinfotech.com/assets/og/corporate-website-designing-services.webp",

            provider: {
              "@type": "Organization",
              "@id": "https://www.sibinfotech.com/#organization",
              name: "SIB Infotech",
              url: "https://www.sibinfotech.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://www.sibinfotech.com/_next/image?url=%2Fassets%2Fimages%2Flogo%20(1).webp&w=3840&q=100",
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
              { "@type": "Country", name: "Portugal" },
              { "@type": "Country", name: "Belgium" },
              { "@type": "Country", name: "Netherlands" },
              { "@type": "Country", name: "Turkey" },
              { "@type": "Country", name: "New Zealand" },
              { "@type": "Country", name: "Japan" },
            ],

            serviceOutput: [
              "Professional Corporate Website",
              "Mobile-Friendly and Fully Responsive Design",
              "Secure Website with Proper Navigation",
              "Strong First Impression and Brand Identity",
              "Global Client Engagement Capability",
            ],

            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Corporate Website Designing",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Corporate Website Designing",
                    description:
                      "Tailor-made corporate website design that provides relevant business information, an intuitive navigation system, a professional first impression, security, and full mobile-friendliness — helping companies engage clients from all over the world.",
                    url: "https://www.sibinfotech.com/corporate-website-designing-services",
                  },
                },
              ],
            },

            termsOfService: "https://www.sibinfotech.com/terms-and-conditions",

            mainEntityOfPage: {
              "@type": "WebPage",
              "@id":
                "https://www.sibinfotech.com/corporate-website-designing-services",
            },
          }),
        }}
      />

      <BreadcrumbSchema
        url="https://www.sibinfotech.com/corporate-website-designing-services"
        breadcrumbTitle="Corporate Website Designing Services India | SIB Infotech"
        PageRatingSchema
        description={
          "Elevate your brand with corporate website designing services in India by SIB Infotech. Get a professional, user-friendly website to enhance your business image."
        }
        reviewCount={"5173"}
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
                <h1 className="heading fontWeight700 text-white fontHeading">
                  Corporate Website Designing Services
                </h1>
                <h2 className="small_heading fw-bold mt-1 mt-lg-2 text-white">
                  Best Corporate  Website Designing Company in India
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
            <div className="col-lg-5 pe-lg-5 d-none d-md-block">
              <div className="bannerForm">
                <h4 className="small_heading  fontWeight700 fontHeading">
                  Accelerate Your Business Growth
                </h4>
                <p>
                  with{" "}
                  <strong className="fontWeight600 text_red">
                    Best{" "}
                    <span className="textChange">
                      Corporate Website Designing
                    </span>{" "}
                    Services in India
                  </strong>
                </p>
                <BannerForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" d-lg-none">
        <Breadcrumb
          Pagetitle={
            'Corporate Website Designing'
          }
        />
      </div>
      <div className="col-lg-5 pe-lg-5 d-block d-md-none">
        <div className="bannerForm">
          <h4 className="small_heading  fontWeight700 fontHeading">
            Accelerate Your Business Growth
          </h4>
          <p>
            with{" "}
            <strong className="fontWeight600 text_red">
              Best <span className="textChange">Website Designing</span> Services
              in India
            </strong>
          </p>
          <BannerForm />
        </div>
      </div>
      <div className="d-none d-lg-block">
        <Breadcrumb
          Pagetitle={
            'Corporate Website Designing'
          }
        />
      </div>
      <section>
        <div className="containerFull">
          <div className="row">
            <div className="col-lg-7">
              <p className="customText">
                Having a Corporate website has become an essential part of
                today's business world. Regardless of the nature of the
                business, it can only grow if , aimed to expand their clientage
                - and the Internet is the best source to achieve such ambitions.
              </p>
              <p className="customText">
                That is the reason a good website is so essential in the
                corporate world. In fact, Your Company can engage relevant
                clients from all over the world easily. You can even crack a
                multi million deal with just a few clicks.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="corporateRight">
                <img
                  src="assets/images/corporate-website-designing-company-in-delhi.webp"
                  alt="Corporate website designing company"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bgGrey">
        <div className="containerFull">
          <div className="row">
            <div className="col-lg-5">
              <div className="leftDigiSer">
                <img
                  src="assets/images/corporate-website-designing-company-in-mumbai.webp"
                  className="imgAnimation"
                  alt="Corporate website designing company in mumbai"
                />
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1 pl-0">
              <h4 className="customHeading mt-lg-0 mt-4 customLineHeight">
                How to check whether{" "}
                <span className="text_red">your business website</span> is up to
                the mark or not?
              </h4>
              <div className="businessListing">
                <div className="itemBusinesList">
                  <div className="iconBusines"></div>
                  <div className="businesRightTitle">
                    <h4 className="customSmallHeading">
                      It should provide relevant information about the business.
                    </h4>
                  </div>
                </div>
                <div className="itemBusinesList">
                  <div className="iconBusines"></div>
                  <div className="businesRightTitle">
                    <h4 className="customSmallHeading">
                      It should have a proper navigation system.
                    </h4>
                  </div>
                </div>
                <div className="itemBusinesList">
                  <div className="iconBusines"></div>
                  <div className="businesRightTitle">
                    <h4 className="customSmallHeading">
                      It should look good at the first glance.
                    </h4>
                  </div>
                </div>
                <div className="itemBusinesList">
                  <div className="iconBusines"></div>
                  <div className="businesRightTitle">
                    <h4 className="customSmallHeading">
                      It should be secured.
                    </h4>
                  </div>
                </div>
                <div className="itemBusinesList">
                  <div className="iconBusines"></div>
                  <div className="businesRightTitle">
                    <h4 className="customSmallHeading">
                      It should be mobile friendly
                    </h4>
                  </div>
                </div>
              </div>
              <div className="clearfix"></div>
              <h4 className="customSubHeading customLineHeight mt-2 fontHeading">
                Found something missing in your website? Don't have a corporate
                website?
              </h4>
              <p className="customText">
                <strong>Don't worry</strong> We are here to do what is required.{" "}
                <strong>
                  SIB Infotech is one of the best corporate website designing
                  agencies in India.
                </strong>{" "}
                Also, we have the finest designers in the business with sharp
                understanding and developing skills. We aim to design tailor
                made designs that construct robust and positive business
                identities globally.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="containerFull">
          <h4 className="customHeading text-center">
            Why Choose <span className="text_red">SIB Infotech</span>
          </h4>
          <div className="customRow font">
            <div className="columnRow whyItemHeight">
              <div className="iconDigiServ">
                <img
                  src="assets/images/icons/affordable-cost.svg"
                  alt="Affordable cost"
                />
              </div>
              <div className="clearfix"></div>
              <div className="whyItem">
                <h5>We provide Pocket friendly designs</h5>
              </div>
            </div>
            <div className="columnRow whyItemHeight">
              <div className="iconDigiServ">
                <img
                  src="assets/images/icons/happy-customer.svg"
                  alt="Happy customer"
                />
              </div>
              <div className="clearfix"></div>
              <div className="whyItem">
                <h5>We assure 100 % customer Satisfaction</h5>
              </div>
            </div>
            <div className="columnRow whyItemHeight">
              <div className="iconDigiServ">
                <img
                  src="assets/images/icons/latest-tools.svg"
                  alt="Latest tools"
                />
              </div>
              <div className="clearfix"></div>
              <div className="whyItem">
                <h5>
                  We use latest tools &amp; technologies to develop any website.
                </h5>
              </div>
            </div>
            <div className="columnRow whyItemHeight">
              <div className="iconDigiServ">
                <img
                  src="assets/images/icons/cutomer-relationship.svg"
                  alt="Customer relationship"
                />
              </div>
              <div className="clearfix"></div>
              <div className="whyItem">
                <h5>
                  We believe in building Better Relationship with our clients.
                </h5>
              </div>
            </div>
            <div className="columnRow whyItemHeight">
              <div className="iconDigiServ">
                <img
                  src="assets/images/icons/achievement.svg"
                  alt="Achievement"
                />
              </div>
              <div className="clearfix"></div>
              <div className="whyItem">
                <h5>
                  We work hard on your ideas and try our best to create a path
                  to achieve the desired goals.
                </h5>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="zIndex position-relative redBg">
        <div className="containerFull">
          <div className="callAction">
            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <h4 className="customLineHeight2 fontHeading">
                  #1 Agency for Corporate Website Designing and Development in
                  India with office in Mumbai and Delhi.
                </h4>
                <Link href="/contact-us">Speak to our experts </Link>
              </div>
            </div>
          </div>
          <svg
            id="pattner"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <path
              d="M0,128L48,138.7C96,149,192,171,288,170.7C384,171,480,149,576,133.3C672,117,768,107,864,117.3C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              fill="#f02329"
              fill-opacity="1"
            ></path>{" "}
          </svg>
        </div>
      </section>
    </CustomLayout>
  );
}
