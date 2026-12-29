import React, { useContext, useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import axios from "axios";

import { toast } from "react-toastify";

import * as CONSTANTS from "../constants/constants";
import * as functions from "../functions/functions";
import { trackLead } from "../functions/analytics";
import Breadcrumb from "./BreadCrumb";

export default function ContactForm() {
  const headers = {
    "Content-Type": "multipart/form-data",
    Authorization: CONSTANTS.API_TOKEN,
  };

  const [code, setCode] = useState();

  const [inputs, setInputs] = useState({
    name: "",
    cname: "",
    email: "",
    phone: "",
    details: "",
    cpatchaText: "",
  });

  const handleInputChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const submitEnquiry = async () => {
    const formData = new FormData();
    formData.append("name", inputs.name);
    formData.append("cname", inputs.cname);
    formData.append("email", inputs.email);
    formData.append("phone", inputs.phone);
    formData.append("details", inputs.details);

    const res = await axios
      .post(`${CONSTANTS.API_URL}home/submit_enquiry`, formData, {
        headers: headers,
      })
      .catch((err) => console.log(err));
    const data = await res.data;
    if (data && !data.error) {
      axios.post(`${CONSTANTS.API_URL}send-email-any`, {
        html: `
          <p>Dear Admin,</p>
          <p>You have received an enquiry from:</p>
            <table style='width: 100%;' border='1' cellspacing='0'>
              <tr>
                  <td style='padding:10px;' >Full Name</td>
                  <td style='padding:10px;'>${inputs.name}</td>
              </tr>
              <tr>
                  <td style="padding:10px;" width="250">
                    Company Name
                  </td>
                  <td style="padding:10px;">${inputs.cname}</td>
              </tr>
              <tr>
                  <td style='padding:10px;' >Email</td>
                  <td style='padding:10px;'>${inputs.email}</td>
              </tr>
              <tr>
                  <td style='padding:10px;' >Phone Number</td>
                  <td style='padding:10px;'>${inputs.phone}</td>
              </tr>
              <tr>
                  <td style='padding:10px;' >Website Location</td>
                  <td style='padding:10px;'>${
                    "https://sibinfotech.com" + window.location.pathname
                  }</td>
              </tr>
               <tr>
                    <td colspan="2">
                        <p style='padding:10px; font-weight: 700;' >Details</p>
                        <p style='padding:10px; margin-top: 8px'>${
                          inputs.details
                        }</p>
                    </td>
              </tr>
          </table>`,
        fromWhere: " Enquiry - Contact Us",
      });
    }
    return data;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (code == inputs.cpatchaText) {
      submitEnquiry().then((data) => {
        if (!data.error) {
          toast.success(data.message);
          setInputs({
            name: "",
            cname: "",
            email: "",
            phone: "",
            details: "",
            cpatchaText: "",
          });
          trackLead("contact");
          window.location.href = "https://sibinfotech.com/thanks";
        } else {
          toast.error(data.message);
        }
      });
    } else {
      alert("Invalid Captcha. try Again");
      createCaptcha();
    }
  };

  const createCaptcha = (e) => {
    let returnCode = functions.createCaptcha();
    setCode(returnCode);
  };

  useEffect(() => {
    createCaptcha();
  }, []);

  return (
    <div>
      <div className="innerWebDesign">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <div className="innerBannerTitle venter">
                <h1 className="heading fontWeight700 text-center text-white">
                  Get in Touch
                </h1>
                <h2 className="title text-center text-white">
                Drop Us A Line
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <Breadcrumb Pagetitle="Contact SIB Infotech" />
      </div>
      <section className="contactPage">
        <div className="containerFull">
          <div id="contact_form_section" className="row">
            <div className="col-lg-6">
              <div className="contact_form_box">
                <p className="main_contact_title redText">
                  Drop Us{" "}
                  <span className="blueText fw-bold text-uppercase">
                    A Line
                  </span>
                </p>
                <div className="contact-form">
                  <form onSubmit={handleSubmit} method="post" action="#">
                    <div className="row clearfix">
                      <div className="form-group col-md-6 col-sm-6 co-xs-12">
                        <label htmlFor="">Name*</label>
                        <input
                          type="text"
                          name="name"
                          onChange={handleInputChange}
                          value={inputs.name}
                          pattern="^[( )a-zA-Z]+$"
                          title="Please enter alphabets"
                          required
                        />
                      </div>
                      <div className="form-group col-md-6 col-sm-6 co-xs-12">
                        <label htmlFor="">Company Name</label>
                        <input
                          type="text"
                          name="cname"
                          onChange={handleInputChange}
                          value={inputs.cname}
                        />
                      </div>
                      <div className="form-group col-md-6 col-sm-6 co-xs-12">
                        <label htmlFor="">Email*</label>
                        <input
                          type="email"
                          name="email"
                          onChange={handleInputChange}
                          value={inputs.email}
                          required
                        />
                      </div>
                      <div className="form-group col-md-6 col-sm-6 co-xs-12">
                        <label htmlFor="">Mobile*</label>
                        <input
                          type="number"
                          name="phone"
                          inputMode="tel"
                          onChange={handleInputChange}
                          value={inputs.phone}
                          title="Please enter digits"
                          required
                        />
                      </div>
                      <div className="form-group col-md-12 col-sm-12 co-xs-12">
                        <label htmlFor="">Details</label>
                        <textarea
                          name="details"
                          onChange={handleInputChange}
                          value={inputs.details}
                        ></textarea>
                      </div>
                      <div className="form-group col-md-12 col-sm-12 co-xs-12">
                        <div className="row align-items-center">
                          <div className="col-3">
                            <div className="captcha" id="captcha"></div>
                          </div>
                          <div className="col-1">
                            <div id="refresh_captcha" onClick={createCaptcha}>
                              <i className="bi bi-arrow-clockwise"></i>
                            </div>
                          </div>
                          <div className="col-8">
                            <input
                              type="text"
                              className="capIn"
                              placeholder="Type the text"
                              name="cpatchaText"
                              id="cpatchaTextBox"
                              onChange={handleInputChange}
                              value={inputs.cpatchaText}
                              required
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-12 text-center col-sm-12 co-xs-12">
                        <button
                          type="submit"
                          name="submit"
                          className="theme-btn btn-style-one"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row">
                <p className="main_contact_title redText">
                  Reach Out <span className="blueText fw-bold ">To Us</span>
                </p>
                <div className="col-md-6 mt-lg-4 mt-3">
                  <div className="contactItem">
                    <div className="row align-items-start g-3">
                      <div className="col-auto">
                        <div className="contactItemIcon primaryIcon">
                          <i className="far fa-clock" aria-hidden="true"></i>
                        </div>
                      </div>
                      <div className="col">
                        <h4>Business Hours</h4>
                        <p className="mt-2">
                          Monday to Saturday, 9:00 am to 7:00 pm. Sunday closed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6  mt-lg-4 mt-3">
                  <div className="contactItem">
                    <div className="row align-items-start g-3">
                      <div className="col-auto">
                        <div className="contactItemIcon primaryIcon">
                          <i className="fa fa-phone"></i>
                        </div>
                      </div>
                      <div className="col">
                        <h4>Call Today</h4>
                        <p className="mt-2">
                          <Link href="tel:+919222260000">
                            <span>+91 92222 60000</span>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mt-lg-4 mt-3">
                  <div className="contactItem">
                    <div className="row align-items-start g-3">
                      <div className="col-auto">
                        <div className="contactItemIcon primaryIcon">
                          <i className="fa fa-envelope"></i>
                        </div>
                      </div>
                      <div className="col">
                        <h4>Enquiry/Support</h4>
                        <p className="mt-2">
                          <Link href="mailto:contact@sibinfotech.com">
                            <span>contact@sibinfotech.com</span>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mt-lg-4 mt-3">
                  <div className="contactItem">
                    <div className="row align-items-start g-3">
                      <div className="col-auto">
                        <div className="contactItemIcon primaryIcon">
                          <i className="fa fa-envelope text_primary"></i>
                        </div>
                      </div>
                      <div className="col">
                        <h4>HR/Job</h4>
                        <p className="mt-2">
                          <Link href="mailto:career@sibinfotech.com">
                            <span>career@sibinfotech.com</span>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bgGrey">
        <div className="containerFull">
          <h3 className="fontHeading fontWeight600 sub_heading text-center">
            Our <span className="text_red">Locations</span>
          </h3>
          <div className="row mt-lg-5 mt-3 gy-4">
            <div className="col-md-6">
              <div className="contactLocationBox h-100">
              <h4 className="small_heading2 fontWeight700">Mumbai</h4>
              <p className="mt-2 mb-1">
                107, Orbit Premises, Mindspace, Near Inorbit Mall, Malad West,
                Mumbai, Maharashtra 400064
              </p>
              <p className="mb-3">
                <Link
                  href="https://www.google.com/maps?cid=10831579352190589026"
                  target="_blank"
                  rel="noreferrer"
                  className="text_red"
                >
                  View on Google Maps
                </Link>
              </p>
              <iframe
                title="Mumbai Office Address"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.411526446748!2d72.83122837433645!3d19.17721994878878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce92f56b4ccd%3A0x965180085bc69862!2sSIB%20Infotech!5e0!3m2!1sen!2sin!4v1701172662132!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: "0", width: "100%", display: "block" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              </div>
            </div>
            <div className="col-md-6">
              <div className="contactLocationBox h-100">
              <h4 className="small_heading2 fontWeight700">New Delhi</h4>
              <p className="mt-2 mb-1">
                First Floor, BF-21, Block BF, Tagore Garden, Tagore Garden
                Extension, New Delhi, Delhi 110027
              </p>
              <p className="mb-3">
                <Link
                  href="https://www.google.com/maps?cid=9095562244807528693"
                  target="_blank"
                  rel="noreferrer"
                  className="text_red"
                >
                  View on Google Maps
                </Link>
              </p>
              <iframe
                title="Delhi Office Address"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.990420950181!2d77.07941511455955!3d28.630049190945325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05e1990aeceb%3A0x7e39edabda3510f5!2sSIB%20Infotech!5e0!3m2!1sen!2sin!4v1678532823519!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: "0", width: "100%", display: "block" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
