import React, { useState } from 'react';
import { Form } from "react-bootstrap";
import login from "../img/login.jpg"; 
import logo from "../img/logo.png"; 
import "./../App.css"
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../Redux/actions/AuthActions';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    try {
      const result = await dispatch(loginUser(email, password));

      if (result.success) {
        setSuccess("✅ تم تسجيل الدخول بنجاح! جاري التوجيه إلى لوحة التحكم...");
        navigate("/dashboard"); 
      } else {
        let errorMessage = "حدث خطأ في تسجيل الدخول";
        if (result.error) {
          if (typeof result.error === 'string') errorMessage = result.error;
          else if (result.error.message) errorMessage = result.error.message;
          else if (result.error.error) errorMessage = result.error.error;
        }
        setError(errorMessage);
      }
    } catch (error) {
      console.error("خطأ في تسجيل الدخول:", error);
      setError("حدث خطأ في الاتصال بالخادم");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-form-section">
          <img src={logo} alt="logo" className='w-50 mt-5' />
          <h3 className="form-title ">سجل دخولك في <span>Fix MyCar</span></h3>
          
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
          
          <Form className="form-login w-100" onSubmit={handleLogin}>
            <Form.Group controlId="formEmail" className="w-100 mt-5 position-relative">
              <i className="bi bi-envelope-fill input-icon"></i>
              <Form.Control
                type="email"
                placeholder="ادخل البريد الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-100 custom-input"
              />
            </Form.Group>

            <Form.Group controlId="formPassword" className="mt-3 w-100 position-relative">
              <i className="bi bi-lock-fill input-icon"></i>
              <Form.Control
                type="password"
                placeholder="ادخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-100 custom-input"
              />
            </Form.Group>

            <div className="forgot-password">
              <span onClick={() => navigate('/forgot-password')}>نسيت كلمة السر؟</span>
            </div>

            <div className="d-flex justify-content-center mt-5">
              <button type="submit" className="login-btn">
                تسجيل الدخول
              </button>
            </div>
          </Form>
        </div>
        
        <div className="login-image-section">
          <img src={login} alt="login illustration" />
          <div className="login-image-overlay">
            <h2>مرحباً، صديقي!</h2>
            <p>اختر معلوماتك الشخصية واصلح سيارتك معنا</p>
            <button className="create-account-btn" onClick={() => navigate('/register')}>
              إنشاء حساب
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
