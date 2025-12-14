import React, { useState } from 'react';
import { Form } from "react-bootstrap";
import registerImg from "../img/login.jpg"; // نفس صورة تسجيل الدخول أو صورة أخرى للتسجيل
import logo from "../img/logo.png"; 
import "./../App.css"
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser } from '../Redux/actions/AuthActions';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    passwordConfirmation: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const result = await dispatch(registerUser(formData));

      if (result.success) {
        setSuccess("✅ تم إنشاء الحساب بنجاح! جاري التوجيه إلى لوحة التحكم...");
        navigate("/dashboard"); 
      } else {
        setError(result.error || "فشل إنشاء الحساب");
      }
    } catch (err) {
      console.error("خطأ في التسجيل:", err);
      setError("حدث خطأ في الاتصال بالخادم");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        
        {/* قسم الصورة أولاً (عكس صفحة تسجيل الدخول) */}
        <div className="login-image-section">
          <img src={registerImg} alt="register illustration" />
          <div className="login-image-overlay">
            <h2>مرحباً بك!</h2>
            <p>أنشئ حسابك وابدأ معنا في إصلاح سيارتك</p>
            <button className="create-account-btn" onClick={() => navigate('/login')}>
              تسجيل الدخول
            </button>
          </div>
        </div>

        {/* قسم الفورم على اليمين */}
        <div className="login-form-section">
          <img src={logo} alt="logo" className='w-50 mt-5' />
          <h3 className="form-title">إنشاء حساب جديد في <span>Fix MyCar</span></h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <Form className="form-login w-100" onSubmit={handleRegister}>
            <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="text"
                name="firstName"
                placeholder="الاسم الأول"
                value={formData.firstName}
                onChange={handleChange}
                className="w-100 custom-input"
              />
            </Form.Group>

            <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="text"
                name="lastName"
                placeholder="اسم العائلة"
                value={formData.lastName}
                onChange={handleChange}
                className="w-100 custom-input"
              />
            </Form.Group>

            <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="email"
                name="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onChange={handleChange}
                className="w-100 custom-input"
              />
            </Form.Group>

            <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="text"
                name="phone"
                placeholder="رقم الهاتف"
                value={formData.phone}
                onChange={handleChange}
                className="w-100 custom-input"
              />
            </Form.Group>

            <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="password"
                name="password"
                placeholder="كلمة المرور"
                value={formData.password}
                onChange={handleChange}
                className="w-100 custom-input"
              />
              </Form.Group>
                          <Form.Group className="w-100 mt-3 position-relative">
              <Form.Control
                type="password"
                name="passwordConfirmation"
                placeholder="تأكيد كلمة المرور"
                value={formData.passwordConfirmation}
                onChange={handleChange}
                className="w-100 custom-input"
              />
            </Form.Group>

            <div className="d-flex justify-content-center mt-4">
              <button type="submit" className="login-btn">
                إنشاء حساب
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Register;

