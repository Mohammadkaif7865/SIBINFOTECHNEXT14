import BannerForm from "@/comps/BannerForm";
import Breadcrumb from "@/comps/BreadCrumb";
import { CustomLayout } from "@/comps/CustomLayout";

export default function SeoServicesIndia() {
  const metaTags = (
    <>
      <title>SEO Services Across India | SIB Infotech</title>
      <meta
        name="description"
        content="SEO, AEO and GEO for businesses across India from SIB Infotech's offices in Mumbai and New Delhi, since 2005. Google Partner. Get a free SEO audit."
      />
    </>
  );

  return (
    <CustomLayout meta={metaTags}>
      <div className="innerWebDesign whiteLable" id="contact">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-7 ps-lg-5">
              <div className="innerBannerTitle venter">
                <h1 className="mt-3 heading fontWeight700 text-white">
                  SEO Services Across India from Mumbai and New Delhi
                </h1>
              </div>
            </div>

            <div className="col-lg-5 d-none d-lg-block pe-lg-5">
              <div className="bannerForm">
                <h4 className="small_heading fontWeight700">
                  Accelerate Your Business Growth
                </h4>
                <p>
                  with{" "}
                  <strong className="fontWeight600 text_red">
                    SEO Services in India
                  </strong>
                </p>
                <BannerForm />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="d-lg-none">
        <Breadcrumb Pagetitle="SEO Services Across India" />
      </div>

      <div className="col-lg-5 d-block d-lg-none pe-lg-5">
        <div className="bannerForm">
          <h4 className="small_heading fontWeight700">
            Accelerate Your Business Growth
          </h4>
          <p>
            with{" "}
            <strong className="fontWeight600 text_red">
              SEO Services in India
            </strong>
          </p>
          <BannerForm />
        </div>
      </div>

      <div className="d-none d-lg-block">
        <Breadcrumb Pagetitle="SEO Services Across India" />
      </div>
    </CustomLayout>
  );
}
