import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { BsFacebook, BsInstagram, BsTwitter, BsWhatsapp } from "react-icons/bs";
import "./homepage.css";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-4">
      <Container>
        <Row className="align-items-center">
          {/* الشعار */}
          <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
            <img
              src={require("../../img/logo.png")}
              alt="Logo"
              className="footer-logo mb-2"
              style={{ width: "120px" }}
            />
            <p className="small m-0">خدمات صيانة سيارات موثوقة وسريعة</p>
          </Col>

          {/* روابط سريعة */}
          <Col md={4} className="text-center mb-3 mb-md-0">
            <ul className="list-unstyled">
              <li><a href="/services" className="text-light text-decoration-none">خدماتنا</a></li>
              <li><a href="/about" className="text-light text-decoration-none">من نحن</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">تواصل معنا</a></li>
            </ul>
          </Col>

          {/* وسائل التواصل */}
          <Col md={4} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="/facebook.com" className="text-success"><BsFacebook size={24} /></a>
              <a href="#" className="text-success"><BsInstagram size={24} /></a>
              <a href="#" className="text-success"><BsTwitter size={24} /></a>
              <a href="#" className="text-success"><BsWhatsapp size={24} /></a>
            </div>
          </Col>
        </Row>

        <hr className="border-secondary my-3" />

        <Row>
          <Col className="text-center">
            <p className="small m-0">
              © {new Date().getFullYear()} AutoCare — جميع الحقوق محفوظة
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
