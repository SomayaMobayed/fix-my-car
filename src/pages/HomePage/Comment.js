import React, { useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import { BsStarFill, BsStar } from "react-icons/bs"; // ✅ أيقونات النجوم
import './homepage.css'

const Comment = () => {
  const [startIndex, setStartIndex] = useState(0);

  
 const dummyReviews = [
  {
    id: 1,
    name: "أحمد محمد",
    title: "خدمة ممتازة",
    text: "أصلحوا المحرك بسرعة وباحترافية، والتكلفة كانت واضحة من البداية.",
    rating: 5
  },
  {
    id: 2,
    name: "سارة علي",
    title: "تجربة رائعة",
    text: "غيروا زيت السيارة وفحصوا الإطارات، الخدمة كانت سريعة جداً.",
    rating: 4
  },
  {
    id: 3,
    name: "محمد يوسف",
    title: "خدمة متنقلة",
    text: "جاءوا إلى منزلي وأصلحوا العطل فوراً، أنصح بهم بشدة.",
    rating: 5
  },
  {
    id: 4,
    name: "ريم ناصر",
    title: "سرعة في الإنجاز",
    text: "أتموا الصيانة في وقت قياسي، فريق محترف جداً.",
    rating: 4
  },
  {
    id: 5,
    name: "خالد إبراهيم",
    title: "أسعار مناسبة",
    text: "الأسعار كانت عادلة مقارنة بالخدمة المقدمة، شكراً لكم.",
    rating: 5
  },
  {
    id: 6,
    name: "ليلى حسن",
    title: "دعم رائع",
    text: "خدمة العملاء تجاوبت معي بسرعة وساعدتني في كل التفاصيل.",
    rating: 4
  },
  {
    id: 7,
    name: "محمود سالم",
    title: "جودة عالية",
    text: "استخدموا قطع أصلية مع ضمان، أشعر بالثقة في سيارتي الآن.",
    rating: 5
  },
  {
    id: 8,
    name: "نور الدين فهد",
    title: "فحص شامل",
    text: "قاموا بفحص كامل للسيارة وأعطوني تقرير مفصل عن حالتها.",
    rating: 5
  },
  {
    id: 9,
    name: "هدى كمال",
    title: "راحة واطمئنان",
    text: "أشعر بالراحة أن هناك مركز يعتمد عليه دائماً.",
    rating: 4
  },
  {
    id: 10,
    name: "زياد مراد",
    title: "أفضل مركز صيانة",
    text: "جربت عدة مراكز لكن هذا الأفضل من حيث الجودة والسرعة.",
    rating: 5
  }
];

  const data = dummyReviews;

  const slideLeft = () => {
    if (startIndex < Math.max(data.length - 3, 0)) {
      setStartIndex(startIndex + 1);
    }
  };

  const slideRight = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  // دالة لعرض النجوم حسب التقييم
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <BsStarFill key={i} className="text-warning me-1" />
        ) : (
          <BsStar key={i} className="text-warning me-1" />
        )
      );
    }
    return stars;
  };

  return (

      <Container fluid className="trip-container">
        <div className="trip-title">
          <div className="trip-title1 me-4">
            <div className="trip-title11">آراء عملاؤنا</div>
            <div className="trip-title12">اكتشف لماذا <span>يثق بنا أصحاب السيارات</span></div>
          </div>
          <div className="trip-icons ms-4">
            <i className="bi bi-arrow-right-circle" onClick={slideRight}></i>
            <i className="bi bi-arrow-left-circle" onClick={slideLeft}></i>
          </div>
        </div>

        <div className="comments-slider ps-5">
          {data.slice(startIndex, startIndex + 3).map((comment, index) => (
            <Card
              key={comment.id}
              className={`review-card ${index === 1 ? "center-review" : "side-review"}`}
            >
              <Card.Body>
                <div className='review-1 d-flex align-items-center'>
                  {renderStars(comment.rating)} {/* ✅ عرض النجوم */}
                  <i className="bi bi-quote review-icon ms-auto"></i>
                </div>
                <Card.Text className="review-text">{comment.text}</Card.Text>
                <div className="reviewer-info">
                  <div className="reviewer-icon">
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <div className='f1'>
                    <div className="reviewer-name">{comment.name}</div>
                    {comment.title && <div className="reviewer-title">{comment.title}</div>}
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>
  );
};

export default Comment;
