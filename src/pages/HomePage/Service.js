import React from "react";
import { Container } from "react-bootstrap";
import "./homepage.css";
import { useNavigate } from "react-router-dom";

import { BsGearFill, BsDropletHalf, BsBatteryCharging, BsShieldFillCheck, BsTruck, BsTools, BsCarFrontFill } from "react-icons/bs";

const services = [
  { icon: <BsGearFill size={40} className="text-success" />, title: "صيانة المحرك", desc: "فحص شامل وإصلاح أعطال المحرك لضمان أداء مثالي" },
  { icon: <BsTools size={40} className="text-success" />, title: "خدمة الإطارات", desc: "تبديل، ترصيص، وإصلاح الإطارات بجودة عالية" },
  { icon: <BsDropletHalf size={40} className="text-success" />, title: "تغيير الزيت والفلاتر", desc: "استخدام زيوت أصلية للحفاظ على عمر المحرك" },
  { icon: <BsBatteryCharging size={40} className="text-success" />, title: "فحص كهرباء السيارة", desc: "تشخيص وإصلاح الأعطال الكهربائية والبطارية" },
  { icon: <BsShieldFillCheck size={40} className="text-success" />, title: "خدمة الفرامل", desc: "تبديل أقراص وبطانات الفرامل مع ضمان السلامة" },
  { icon: <BsCarFrontFill size={40} className="text-success" />, title: "خدمة متنقلة", desc: "نصل إليك أينما كنت لإصلاح سريع وموثوق" },
];


const Service = () => {
  const navigate = useNavigate();
  return (
    <Container fluid className="service-big mt-2">
      <div className="text-center title">
        خدماتنا <span>المميزة</span>
      </div>
      <div className="sub-title">
        في <strong>Fix My Car</strong> نقدم لك مجموعة متكاملة من خدمات صيانة السيارات لضمان راحتك وأمانك على الطريق:
      </div>

      <div className="service-wrapper">
        {services.map((service, index) => (
            <div className="service-card">
              <div className="card22">
                <div className="text-success">
                <div className=" text-center ">
      {service.icon}
    </div>
                  <div className="bg-img"></div>
                </div>
                <div className="inf-service">
                  <div className="t1-service">{service.title}</div>
                  <div className="t2-service">{service.desc}</div>
                  <button className="base-button"  onClick={() => navigate("/login")} >احجز الان</button>
                </div>
              </div>
            </div>
        ))}
      </div>
    </Container>
  );
};

export default Service;
