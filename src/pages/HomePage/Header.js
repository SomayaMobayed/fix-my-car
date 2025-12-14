import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Vector from "../../img/Vector.png";
import hero from "../../img/hero.png";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const Header = () => {
  const { isAuthenticated, token } = useSelector((state) => state.auth);

  const [hoveredItem, setHoveredItem] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setHoveredItem(true);
  }, []);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleBookingClick = () => {
    if (isAuthenticated && token) {
      navigate("/login");
    } else {
      toast.warning("يجب عليك تسجيل الدخول أولاً");
    }
  };

  return (
    <Container fluid className="hero-containt">
      <Row className="align-items-center">
        {/* القسم الأيمن يدخل من اليسار */}
        <Col lg="6" md="6" sm="12">
          
            <div className="right-hero">
              <button className="button1" onClick={() => navigate("/services")}>
                <img src={Vector} alt="" loading="lazy" /> خدماتنا
              </button>
              <div className="hero-title">
                حافظ على <span>سيارتك بأفضل حال</span>
              </div>
              <div className="hero-title1">مع Fix My Car</div>
              <p className="p-title">
                نقدم لك خدمات صيانة شاملة: من المحرك إلى الإطارات، مع ضمان الجودة
                والسرعة.
              </p>
              <div className="hero-button">
                <button
                  className={`base-button ${hoveredItem ? "hover-effect" : ""}`}
                  onClick={handleBookingClick}
                  onMouseEnter={() => setHoveredItem(true)}
                  onMouseLeave={() => setHoveredItem(false)}
                >
                  سجل دخول
                </button>

                <button
                  className="base-button"
                  onClick={() => navigate("/services")}
                >
                  تصفح الخدمات
                </button>
              </div>
            </div>
        </Col>

        {/* القسم الأيسر يدخل من اليمين */}
        <Col lg="6" md="6" sm="12" className="text-center">
          
            <img
              className={`img-hero ${imageLoaded ? "loaded" : ""}`}
              src={hero}
              alt="صورة مركز الصيانة"
              loading="lazy"
              onLoad={handleImageLoad}
            />
        </Col>
      </Row>
    </Container>
  );
};

export default Header;
