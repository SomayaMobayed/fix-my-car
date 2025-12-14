import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Map from "./Map";
import "./homepage.css";
import { useNavigate } from "react-router-dom";
import WhyChoose from "./WhyChoose";
import Service from "./Service";
import Comment from "./Comment";
import Header from "./Header";
import Footer from "./Footer";
const Homepage = () => {
  const navigate = useNavigate();
  return (
    <div className="homepage">
      {/* Header Section */}
    <header className="hero-section">
      <Container>
        <Row className="align-items-center justify-content-between">
            
          {/* اللوغو على اليمين */}
          <Col xs="auto">
            <img
              src={require("../../img/logo.png")}
              alt="Logo"
              className="hero-logo"
            />
          </Col>

          {/* زر تسجيل الدخول على اليسار */}
          <Col xs="auto">
            <Button className="base-button"  onClick={() => navigate("/login")}>تسجيل الدخول</Button>
          </Col>
        </Row>
      </Container>
    </header>
<Header/>
      {/* Services Section */}
<Service/>
      {/* Why Us Section */}
      <WhyChoose/>
<Comment/>
          <Map /> {/* ✅ هنا يظهر مكوّن الخريطة والمدن */}
          <Footer/>
    </div>
  );
};

export default Homepage;
