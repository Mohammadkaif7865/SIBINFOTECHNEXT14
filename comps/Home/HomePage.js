import dynamic from "next/dynamic";
import LazyLoad from "../LazyLoad";

import Abbout3 from "./Abbout3";
import BannerSlider from "./BannerSlider";
import WeStrong from "./WeStrong";

const Blog = dynamic(() => import("./Blog"), { ssr: false });
const BrandBuild = dynamic(() => import("./BrandBuild"), { ssr: false });
const CaseStudy2 = dynamic(() => import("./CaseStudy2"), { ssr: false });
const Conversions = dynamic(() => import("./Conversions"), { ssr: false });
const Cta = dynamic(() => import("./Cta"), { ssr: false });
const Cta2 = dynamic(() => import("./Cta2"), { ssr: false });
const Faq = dynamic(() => import("./Faq"), { ssr: false });
const Featured = dynamic(() => import("./Featured"), { ssr: false });
const Industries2 = dynamic(() => import("./Industries2"), { ssr: false });
const Madeby = dynamic(() => import("./Madeby"), { ssr: false });
const Map = dynamic(() => import("./Map"), { ssr: false });
const OurClients = dynamic(() => import("./OurClients"), { ssr: false });
const OurPeople = dynamic(() => import("./OurPeople"), { ssr: false });
const PartnerBadges2 = dynamic(() => import("./PartnerBadges2"), { ssr: false });
const Pricing = dynamic(() => import("./Pricing"), { ssr: false });
const SIBPower = dynamic(() => import("./SIBPower"), { ssr: false });
const Testimonials = dynamic(() => import("./Testimonials"), { ssr: false });
const Tools = dynamic(() => import("./Tools"), { ssr: false });
const WhatWeDo3 = dynamic(() => import("./WhatWeDo3"), { ssr: false });
const WhySIB = dynamic(() => import("./WhySIB"), { ssr: false });

const HomePage = () => {
  const keyAdvantages = [
    {
      title: "Proven Expertise & Experience",
      description:
        "Since 2005, we have helped startups, SMEs, & enterprises increase visibility, engagement, & ROI.",
    },
    {
      title: "Google Premier Partner Agency",
      description:
        "As a Google Premier Partner Agency in India, we gain access to exclusive tools & strategies to keep our clients ahead of the competition.",
    },
    {
      title: "Personalized Growth Strategies",
      description:
        "No templates. We personalize each plan to your sector, audience, & goals to ensure maximum impact. Because each organization is unique.",
    },
    {
      title: "Full-Suite Digital Services",
      description:
        "SEO, PPC, social media, web design, branding, & analytics all under one roof for effective results & better performance.",
    },
    {
      title: "Data-Driven ROI Solutions",
      description:
        "Every campaign is driven by data, real-time analytics, A/B testing, & continuous optimization for maximum ROI.",
    },
    {
      title: "Performance Driven Creativity",
      description:
        "We blend creative storytelling with conversion-driven strategies to ensure your br& attracts attention & delivers results.",
    },
    {
      title: "Transparent Reporting & Accountability",
      description:
        "We believe in 100% transparency, offering detailed insights & reports so you know exactly where your budget goes.",
    },
    {
      title: "Dedicated & Scalable Support",
      description:
        "Our team becomes an extension of your business, providing dedicated account managers & flexible solutions that grow with you.",
    },
  ];
  const rightBoxContent = {
    heading:
      "Why SIB Infotech is Among the Best Digital Marketing Agencies in India ",
    description:
      "With so many digital agencies in India, we are still the top choice for companies looking to scale online. We create data driven digital strategies that have a high impact on audiences & deliver measurable results. Here is what sets us apart: ",
  };
  const leftBoxContent = {
    headingStart: "Why",
    headingHighlight: "SIB Infotech",
    subHeading: "Measurable Growth, Proven Results",
    cardTitle: "First Click to Final Conversion",
    cardDescription:
      "Powered by Social, Paid, Creative & Influencers — We Build Bold Brands, Drive Results, & Spark Meaningful Connections.",
    buttonText: "Get a Free Analysis",
  };
  const brandContent = [
    {
      title: "Strategy. Creativity. Performance.",
      subtitle: "How to Create an Effective Winning SEO Strategy in 2025?",
      description: `
        Success in the digital world isn’t just about being seen—it’s
        about making an impact. We blend <strong>strategy, creativity,</strong> and
        <strong>data-driven insights</strong> to craft campaigns that
        captivate audiences and drive <strong>real business growth.</strong>
      `,
      faqData: [
        {
          question: "Strategic Vision",
          answer:
            "Every great campaign starts with a well-defined strategy. We analyze market trends, audience behavior, and competitive landscapes to create a roadmap for success.",
        },
        {
          question: "Creative Excellence",
          answer:
            "Stand out with compelling storytelling, visually stunning designs, and innovative campaigns that leave a lasting impression.",
        },
        {
          question: "Insight-Driven Research",
          answer:
            "We dive deep into data, uncovering key insights that shape smarter marketing decisions and maximize engagement.",
        },
        {
          question: "Brand Identity & Design",
          answer:
            "From logos to websites, we craft cohesive brand experiences that build trust and recognition.",
        },
        {
          question: "High-Impact Digital Marketing",
          answer:
            "SEO, paid advertising, and performance-driven campaigns that elevate visibility and turn clicks into conversions.",
        },
        {
          question: "Social & Content Strategy",
          answer:
            "Engaging, value-driven content that sparks conversations, fosters community, and strengthens brand loyalty.",
        },
        {
          question: "Performance & Analytics",
          answer:
            "Real-time tracking, A/B testing, and data analysis to optimize every touchpoint and maximize ROI.",
        },
      ],
    },
  ];
  const power_data = [
    {
      title: "Generate High-Quality Leads & Sales",
      description:
        "Reach your right audience with data-driven strategies and advanced targeting campaigns that generate high qualified leads, boost conversions, and drive higher revenue for your business.",
    },
    {
      title: "Accelerate E-commerce Growth",
      description:
        "Unlock new growth with optimized product listings, AI-powered ads, and seamless customer experience to drive sales and grow repeat business.",
    },
    {
      title: "Enhance Website Performance & Visibility",
      description:
        "Optimize your website for higher search engine rankings which would boost traffic, lower bounce rates, and enhance overall site performance.",
    },
    {
      title: "Maximize Audience Engagement & Retention",
      description:
        "Personalize the content experience of your audience with captivating content and AI-driven personalisation so that they engage with your brand over an extended period.",
    },
    {
      title: "Maximize Social Media Outreach",
      description:
        "Build a strong social media presence with data-backed content strategies, influencer collaborations, and targeted ads to increase visibility and impact.",
    },
    {
      title: "Increase Brand Awareness & Authority",
      description:
        "Become a trusted, authoritative brand in your industry through digital PR, consistent messaging, content that is valuable, and tactical placements that sets you apart from the competition.",
    },
    {
      title: "Use AI & Automation for Intelligent Marketing",
      description:
        "Invest in the integration of AI tools like chatbots and marketing automation and predictive analytics to optimize customer experience in every stage and deliver efficiency.",
    },
    {
      title: "Boost Conversion Rates with Performance Marketing",
      description:
        "Act on data-backed campaigns focused on ROI so that one can attract, convert, and retain customers far better than traditional advertising by optimising landing pages, A/B testing and CRO techniques.",
    },
    {
      title: "Achieve maximum ROI with Data-Driven Insights",
      description:
        "Real-time tracking, analyzing, and optimizing campaigns will ensure the best marketing budget returns.",
    },
  ];
  const testimonial_data = [
    {
      title: `What Our <span class="text_red"> Client's Say</span> About Us `,
      description: `We are five star rated Digital Agency`,
    },
  ];

  const about3Data = {
    sectionId: "about",
    mainHeading: "Welcome to SIB Infotech",
    subHeading:
      'Guaranteed Visibility Through <span class="text_red"> Our Digital Marketing Services</span>',
    contentParagraphs: [
      `<strong> SIB Infotech</strong> is a <strong>leading digital marketing agency in India</strong>, with offices in Mumbai and New Delhi. As a Google Premier Partner, we specialize in <strong>SEO services, PPC management, social media marketing, website design, graphic design, and branding. Our expertise helps businesses in India, the US, the UK, Canada, Australia </strong>, and beyond boost online visibility, engagement, and conversions while delivering measurable ROI.`,
      `<b> Since 2005</b>, we have leveraged AI-driven marketing strategies, data analytics, and result-oriented campaigns to maximize growth. Whether you're a startup or an enterprise, our customized digital marketing solutions ensure higher rankings, increased traffic, and improved lead generation to help you stay ahead of the competition.`,
    ],
    image1: {
      src: "/assets/images/aboout-3.webp",
    },
    image2: {
      src: "/assets/images/about-3-2.webp",
    },
    image1Alt: "SIB Infotech office and workspace environment",
    image2Alt: "SIB Infotech team collaborating in a professional work environment",
    buttonText: "Let's Grow Your Business?",
    buttonLink: "/contact",
    phoneNumber: "+919222260000",
    phoneDisplay: "+91 92222 60000",
    phoneHelpText: "Need Help",
    callIcon: "/assets/images/icons/call-icon.svg",
  };
  const faqsData = [
    {
      id: "faq15",
      question: "What digital marketing services do you offer?",
      answer: `<div className="accordion-body"><p>We provide a complete range of digital marketing services including Search Engine Optimization (SEO), Pay-Per-Click (PPC) advertising, Social Media Marketing (SMM), Website Design & Development, Email Marketing, and 100% White Label Services for agencies and resellers.</p></div>`,
    },
    {
      id: "faq16",
      question:
        "What makes SIB Infotech different from other digital agencies?",
      answer: `<div className="accordion-body"><p>Operating since 2005 with a team of certified professionals and a proven track record with over 7,000 clients worldwide, we deliver result-driven and cost-effective solutions tailored to your business goals.</p></div>`,
    },
    {
      id: "faq17",
      question: "Why should I hire a digital marketing company?",
      answer: `<div className="accordion-body"><p>Hiring a digital marketing agency like SIB Infotech gives you access to industry experts, advanced tools, proven strategies, and scalable support—saving you time, reducing costs, and delivering faster results than building an in-house team.</p></div>`,
    },
    {
      id: "faq18",
      question: "What tools do you use for digital marketing?",
      answer: `<div className="accordion-body"><p>We use industry-leading tools including Google Analytics, Google Ads, Semrush, Ahrefs, Screaming Frog, Meta Business Suite, Canva, Mailchimp, HubSpot, and various AI-powered platforms for data analysis and campaign optimization.</p></div>`,
    },
    {
      id: "faq19",
      question: "How much do you charge for digital marketing services?",
      answer: `<div className="accordion-body"><p>Our pricing is flexible and customized based on your goals, project scope, and business needs. We offer up to 50% cost savings compared to international agencies—without compromising on quality or performance.</p></div>`,
    },
    {
      id: "faq20",
      question: "How can I find the best digital marketing agency in India?",
      answer: `<div className="accordion-body"><p>Look for a digital marketing agency in India with a strong track record, verified client testimonials, industry certifications, and transparency in reporting. SIB Infotech stands out with experience since 2005 and thousands of successful campaigns.</p></div>`,
    },
    {
      id: "faq21",
      question:
        "Do you offer white label marketing services for other agencies?",
      answer: `<div className="accordion-body"><p>Yes! We’re a trusted white-label partner for agencies across the globe. Our white-label services include SEO, PPC, social media marketing, and more—completely branded under your agency’s name with NDA-backed confidentiality.</p></div>`,
    },
    {
      id: "faq22",
      question: "How long does it take to see results?",
      answer: `<div className="accordion-body"><p>SEO usually takes 3–6 months to show strong organic growth, while paid advertising and social media campaigns can generate quicker results within days or weeks, depending on the strategy and budget.</p></div>`,
    },
    {
      id: "faq23",
      question: "Is there a minimum contract duration?",
      answer: `<div className="accordion-body"><p>No. We offer flexible, no-lock-in monthly plans so you can scale up or pause services as your business evolves—no long-term commitments required.</p></div>`,
    },
    {
      id: "faq24",
      question: "How do I get started with SIB Infotech?",
      answer: `<div className="accordion-body"><p>Getting started is simple—contact us for a free consultation. We'll assess your needs and craft a custom digital strategy that aligns with your goals.</p></div>`,
    },
    {
      id: "faq25",
      question: "Do you work with clients outside of India?",
      answer: `<div className="accordion-body"><p>Yes, we work with clients globally including the USA, UK, Australia, Canada, and other countries. Our flexible processes and scalable services are designed for both local and international brands.</p></div>`,
    },
    {
      id: "faq26",
      question: "How do you ensure data privacy and security?",
      answer: `<div className="accordion-body"><p>We follow strict data protection protocols and sign NDAs with all our white-label and direct clients. Your intellectual property and data are safe with us—confidentiality is our top priority.</p></div>`,
    },
    {
      id: "faq27",
      question: "Can you guarantee results from digital marketing?",
      answer: `<div className="accordion-body"><p>While no agency can guarantee specific rankings or results, we use proven, data-driven strategies refined since 2005 to consistently deliver high-performance outcomes for our clients.</p></div>`,
    },
    {
      id: "faq28",
      question: "How do you track and measure campaign success?",
      answer: `<div className="accordion-body"><p>We provide detailed performance reports using tools like Google Analytics, Google Search Console, Meta Insights, and custom dashboards. These reports cover traffic, conversions, rankings, ROI, and more—so you always know what’s working.</p></div>`,
    },
  ];

  const faqDiscription = `We as a full service leading <strong>digital marketing firm</strong>,
          offers customized story-based
          <br className="d-none d-lg-block" />
          <strong>digital marketing services</strong> to build, promote & scale
          your brand so <br className="d-none d-lg-block" />
          it can clearly & easily attract your ideal clien`;

  return (
    <>
      <BannerSlider />
      <Abbout3 {...about3Data} />
      <LazyLoad>
        <WeStrong />
      </LazyLoad>
      <LazyLoad>
        <WhatWeDo3 />
      </LazyLoad>
      <LazyLoad>
        <Cta />
      </LazyLoad>
      <LazyLoad>
        <BrandBuild
          image={`/assets/images/home-digital-marketing.webp`}
          subtitle={"How to Create a Successful Digital Marketing Strategy? "}
          title={brandContent[0].title}
          description={brandContent[0].description}
          faqData={brandContent[0].faqData}
        />
      </LazyLoad>
      <LazyLoad>
        <WhySIB
          keyAdvantages={keyAdvantages}
          leftBoxContent={leftBoxContent}
          rightBoxContent={rightBoxContent}
        />
      </LazyLoad>
      <LazyLoad>
        <OurPeople />
      </LazyLoad>
      <LazyLoad>
        <SIBPower
          batchtitle="Authentic Growth"
          title="Importance of"
          subtitle=" Digital Marketing "
          description="When Trust, Transparency And Accountability Truly Matter To You, We Are Your Partner."
          title_right={"Why does your business need digital marketing? "}
          description_right="In this hyper-competitive digital world, businesses that aren't leveraging digital marketing will get left behind.  At SIB Infotech, we understand the power of a strong online presence and we help companies to design their marketing initiatives and maximize their online presence for growth and success. Here is how digital marketing is a game-changer for your business:  "
          data={power_data}
        />
      </LazyLoad>
      <LazyLoad>
        <Madeby />
      </LazyLoad>
      <LazyLoad>
        <PartnerBadges2 />
      </LazyLoad>
      <LazyLoad>
        <CaseStudy2
          description={`Client Success Stories That Prove We’re a Top Digital Marketing Company in India, our results speak for themselves `}
        />
      </LazyLoad>
      <LazyLoad>
        <OurClients
          title={`
          India’s Trusted
            <span class="fontWeight600">Digital Marketing Experts</span>
            Behind <span class="fontWeight600">Fast-Growing Brands</span>
          `}
        />
      </LazyLoad>
      <LazyLoad>
        <Testimonials
          title={testimonial_data[0].title}
          description={testimonial_data[0].description}
        />
      </LazyLoad>
      <LazyLoad>
        <Conversions />
      </LazyLoad>
      <LazyLoad>
        <Featured />
      </LazyLoad>
      <div className="toolsHome">
        <LazyLoad>
          <Tools
            title={` Some of the
                <span class="fontWeight600">
                  Best Digital Marketing Tools
                </span>
                for
                <span class="fontWeight600">
                  Auditing & Monitoring Effective Marketing
                </span>
                used by us.`}
          />
        </LazyLoad>
      </div>
      <LazyLoad>
        <Industries2
          heading="Industries We Serve"
          subHeading={
            <>
              Digital Marketing{" "}
              <span className="fontWeight600">for Every Industry</span>
            </>
          }
          description1="At SIB Infotech, we deliver custom digital marketing solutions tailored to the unique needs of various industries. Whether you're in eCommerce, healthcare, finance, real estate, education, or any other domain, our expert team combines AI-driven strategies with proven digital marketing techniques to help you reach the right audience and drive real business results."
          description2="Whether you're a startup or an enterprise, we offer industry-focused marketing campaigns that help you increase visibility, improve ROI, and scale your business efficiently."
          title="Transforming Industries with Tailored Marketing Solutions"
        />
      </LazyLoad>

      <LazyLoad>
        <Cta2 />
      </LazyLoad>
      <LazyLoad>
        <Pricing
          batchtitle={`Digital Marketing Pricing Plans`}
          heading={`360° <span class="fontWeight600">Digital Marketing</span>
            Solutions`}
          description={`  Our Digital Marketing Packages starts from <strong>$175</strong> only.`}
        />
      </LazyLoad>
      <LazyLoad>
        <Map />
      </LazyLoad>

      <Faq
        title={"Frequently Asked Digital Marketing Questions"}
        description={faqDiscription}
        faqsData={faqsData}
      />
      <Blog />
    </>
  );
};

export default HomePage;
