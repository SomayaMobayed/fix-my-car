import React, { useState } from "react";
import map from "../../img/map.png";
import Polygon from "../../img/Polygon.png";
import { Container } from "react-bootstrap";
import './homepage.css';
// ✅ مصفوفة المدن السورية
const tripsData = [
  { id: 1, name: "حلب", left: "350px", top: "180px", description: "مدينة تاريخية مليئة بالمعالم الأثرية.", image: require("../../img/allepo.jpg") },
  { id: 2, name: "دمشق", left: "300px", top: "500px", description: "عاصمة سوريا وأقدم مدينة مأهولة في العالم.", image: require("../../img/dama.jpg") },
  { id: 3, name: "اللاذقية", left: "200px", top: "250px", description: "مدينة ساحلية رائعة على البحر الأبيض المتوسط.", image: require("../../img/kasab1.jpg") },
  { id: 4, name: "تدمر", left: "500px", top: "350px", description: "مدينة أثرية عظيمة تعود للعصر الروماني.", image: require("../../img/tadmord.jpg") },
  { id: 5, name: "حمص", left: "400px", top: "340px", description: "أكبر المحافظات السورية من حيث المساحة، وتتميز بتنوع تضاريسها.", image: require("../../img/homs.jpg") },
  { id: 6, name: "حماة", left: "450px", top: "300px", description: "مدينة تشتهر بنواعيرها التاريخية على نهر العاصي.", image: require("../../img/nowaer.jpg") },
  { id: 7, name: "إدلب", left: "300px", top: "220px", description: "محافظة زراعية غنية بالسهول والوديان.", image: require("../../img/idleb.jpg") },
  { id: 8, name: "الرقة", left: "600px", top: "200px", description: "مدينة تقع على نهر الفرات وتشتهر بتاريخها العريق.", image: require("../../img/reqa.jpg") },
  { id: 9, name: "دير الزور", left: "650px", top: "400px", description: "محافظة صحراوية غنية بالموارد الطبيعية.", image: require("../../img/dearzoor.jpg") },
  { id: 10, name: "الحسكة", left: "780px", top: "150px", description: "تقع في شمال شرق سوريا وتتميز بتنوعها الثقافي.", image: require("../../img/hasaka.jpg") },
  { id: 11, name: "طرطوس", left: "220px", top: "320px", description: "مدينة ساحلية جميلة تشتهر بشواطئها ومناخها المعتدل.", image: require("../../img/shateq.jpg") },
  { id: 12, name: "السويداء", left: "320px", top: "550px", description: "تقع في جنوب سوريا وتتميز بجبل العرب وطبيعتها الجبلية.", image: require("../../img/soed.jpg") },
  { id: 13, name: "درعا", left: "350px", top: "580px", description: "مدينة تاريخية تُعرف بأنها مهد الثورة السورية.", image: require("../../img/dara.jpg") },
];

const Map = () => {
  const [activeTrip, setActiveTrip] = useState(tripsData[0]);

  return (
    
      <Container fluid className="map-container">
       <div className="title-map">
  <h2 className="section-title">المناطق التي نغطيها</h2>
  <p className="trip-title23">
    نحن في <strong>Fix My Car</strong> نحرص على أن نكون أقرب إليك أينما كنت.  
    تغطيتنا تشمل مختلف المدن والمناطق السورية، من العاصمة دمشق إلى حلب، ومن الساحل في اللاذقية وطرطوس إلى الشرق في دير الزور والحسكة، وصولاً إلى الجنوب في درعا والسويداء.  
    هدفنا أن نقدم لك خدمة سريعة وموثوقة أينما كنت، لتشعر بالراحة والاطمئنان أن فريقنا حاضر دائماً لخدمتك.
  </p>
</div>
 <div className="container-map">
          <img src={map} alt="خريطة سوريا" className="map-image" />

          {tripsData.map((trip) => (
            <div
              key={trip.id}
              className="map-marker"
              style={{ left: trip.left, top: trip.top }}
              onMouseEnter={() => setActiveTrip(trip)}
            >
              <i className="bi bi-geo-alt-fill"></i>
              {activeTrip.id === trip.id && (
                <div className="trip-details">
                  <img src={trip.image} alt={trip.name} className="imgg" />
                  <div className="trip-details1">
                    <div className="p1">{trip.name}</div>
                    <p className="p2">{trip.description}</p>
                  </div>
                  <img src={Polygon} alt="" className="Polygon-img" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    
  );
};

export default Map;
