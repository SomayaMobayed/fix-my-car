import React from 'react'
import { Container, Row,Col } from 'react-bootstrap';
import whyChoose1 from "../../img/whyChoose1.png";
import Vector9 from "../../img/Vector9.png";
import Vector6 from "../../img/Vector6.png";
import Vector11 from "../../img/Vector11.png";
import Vector12 from "../../img/Vector12.png";
import './homepage.css'
const WhyChoose = () => {
  const whyData = [
  { img: Vector9, title: "أسعار عادلة وشفافة", subtitle: "لا مفاجآت، تقدير مسبق للتكلفة" },
  { img: Vector6, title: "خبرة موثوقة", subtitle: "فنيون معتمدون بخبرة طويلة" },
  { img: Vector11, title: "خدمة سريعة", subtitle: "إصلاح فوري لتعود إلى الطريق بأمان" },
  { img: Vector12, title: "دعم على مدار الساعة", subtitle: "مساعدة أينما كنت وفي أي وقت" },
];

  
  return (
    <Container fluid className='why-containt mt-2'>
    <Row>
      {/* الصورة تدخل من اليمين */}
      <Col lg="4">
        
          <img src={whyChoose1} alt='' className='why-img' />
        
      </Col>
  
      {/* النص والكروت تدخل من اليسار */}
      <Col lg="6" className='why-info'>
          <div className='why-h4'>
            لماذا <span>تختارنا؟</span>
          </div>
          <div className='why-p'>
            نحن في Fix My Car نؤمن بتقديم خدمة تصليح جميع أنواع السيارات في سوريا، مع خدمات موثوقة تجعل من طريقك اّمن وموثق . إليك بعض الأسباب التي تجعلنا الخيار الأمثل لك:
          </div>
  
        <div className="why-container">
          {whyData.map((item, index) => (
              <div className="why-card">
                <img src={item.img} alt="" className="why1-img" />
                <div className="why1-card">
                  <div className="why1-p">{item.title}</div>
                  <div className="why1-p1">{item.subtitle}</div>
                </div>
              </div>
          ))}
        </div>
      </Col>
    </Row>
  </Container>
  
  )
}

export default WhyChoose










