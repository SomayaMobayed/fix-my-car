import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Spinner } from 'react-bootstrap';
import { FaUserCircle, FaPlus, FaCar, FaTools, FaUsers } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { getUserCars, registerCar } from '../Redux/actions/CarActions';
import { storeFixRequest, getAllFixRequests, deleteFixRequest } from '../Redux/actions/fixRequestActions';
import { GetAllUsers } from '../Redux/actions/UserAction';
import { createEmployee } from "../Redux/actions/employeeActions";
import { createPiece } from "../Redux/actions/pieceActions";
import { getDepartments } from "../Redux/actions/departmentActions";
import { deleteCarByPlate } from '../Redux/actions/CarActions';

import './Dashbord.css';
import logo from "../img/logo.png"; 

const Dashboard = () => {
  const dispatch = useDispatch();

  const [showAddCarModal, setShowAddCarModal] = useState(false);
  const [showRepairModal, setShowRepairModal] = useState(false);
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [repairDetails, setRepairDetails] = useState({ description: '', location: '' });
  const [carData, setCarData] = useState({
    model: '',
    year: '',
    plateNumber: '',
    car_manufacture: '',
    color: '',
    vin: '',
    car_type: ''
  });

  // بيانات الموظف
  const [employeeData, setEmployeeData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    birth: "",
    department_id: ""
  });

  // القطع المستعملة
  const [pieces, setPieces] = useState([{ name: "", price: "", description: "" }]);

  const { departments } = useSelector((state) => state.departments);

  // بيانات المستخدم من auth
  const authState = useSelector((state) => state.auth);
  const { user, isAuthenticated } = authState;

  // سيارات المستخدم
  const userCarsState = useSelector((state) => state.userCars);
  const { loading: carsLoading, error: carsError, cars } = userCarsState;

  // طلبات التصليح
  const fixRequestsState = useSelector((state) => state.fixRequests);
  const { loading: fixLoading, error: fixError, fixRequests } = fixRequestsState;

  // جميع المستخدمين (للمسؤول)
  const usersState = useSelector((state) => state.AllUsers);
  const { loading: usersLoading, error: usersError, Users } = usersState;

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getUserCars());
      dispatch(getAllFixRequests(3)); // مثال: car_id = 3، يمكنك تغييره حسب السيارة المختارة
      dispatch(GetAllUsers());
      dispatch(getDepartments());
    }
  }, [dispatch, isAuthenticated]);

  // إضافة سيارة جديدة
  const handleAddCar = (e) => {
    e.preventDefault();
    dispatch(registerCar(carData));
    setShowAddCarModal(false);
    setCarData({
      model: '',
      year: '',
      plateNumber: '',
      car_manufacture: '',
      color: '',
      vin: '',
      car_type: ''
    });
  };
// حذف السيارة
const handleDeleteCar = (plateNumber) => {
  if (window.confirm("هل أنت متأكد أنك تريد حذف هذه السيارة؟")) {
    dispatch(deleteCarByPlate(plateNumber));
  }
};

  // فتح مودال طلب التصليح
  const handleRepairRequest = (car) => {
    setSelectedCar(car);
    setShowRepairModal(true);
  };

  // إرسال طلب التصليح
  const handleRepairSubmit = (e) => {
    e.preventDefault();
    if (selectedCar) {
      dispatch(storeFixRequest(selectedCar.id, repairDetails.description, repairDetails.location));
    }
    setShowRepairModal(false);
    setRepairDetails({ description: '', location: '' });
  };

  // التحكم بالقطع
  const handlePieceChange = (index, field, value) => {
    const newPieces = [...pieces];
    newPieces[index][field] = value;
    setPieces(newPieces);
  };

  const addNewPiece = () => {
    setPieces([...pieces, { name: "", price: "", description: "" }]);
  };

  const removePiece = (index) => {
    const newPieces = [...pieces];
    newPieces.splice(index, 1);
    setPieces(newPieces);
  };

  // حفظ بيانات الموظف
  const handleEmployeeFormSubmit = (e) => {
    e.preventDefault();
    // إرسال بيانات الموظف
    dispatch(createEmployee(employeeData));
    // إرسال كل قطعة غيار
    pieces.forEach((piece) => {
      dispatch(createPiece(piece));
    });
    setShowEmployeeModal(false);
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="dashboard-nav">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="logo">
            <img src={logo} alt="Logo" height="80" />
          </div>
          <div className="user-menu d-flex align-items-center">
            <FaUserCircle size={32} className="ms-2" />
            <span>{user?.first_name} {user?.last_name}</span>
          </div>
        </div>
      </nav>
<header className="welcome-header">
  <div className="overlay">
    <Container className="text-center">
      <div className="text-box">
        <h1>مرحباً {user?.first_name} 👋</h1>
        <p>هذه لوحة التحكم الخاصة بك، حيث يمكنك إدارة سياراتك وطلبات التصليح</p>
      </div>
      <img 
        src={require('../img/h.jpg')} 
        alt="Dashboard Banner" 
        className="welcome-image img-fluid rounded shadow" 
      />
    </Container>
  </div>
</header>

{/* إحصائيات */}
<Container className="mt-4">
  <Row>
    <Col md={4}>
      <Card className="stat-card text-center">
        <Card.Body>
          <h5>🚗 عدد السيارات</h5>
          <h2>{cars?.length || 0}</h2>
        </Card.Body>
      </Card>
    </Col>
    <Col md={4}>
      <Card className="stat-card text-center">
        <Card.Body>
          <h5>🛠️ طلبات التصليح</h5>
          <h2>{fixRequests?.length || 0}</h2>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>

{/* سياراتي */}
<main className="main-content">
  <Container>
    <div className="section-header d-flex justify-content-between align-items-center">
      <h2>🚗 سياراتي</h2>
      <Button className="base-button d-flex align-items-center" onClick={() => setShowAddCarModal(true)}>
        <FaPlus className="me-2" /> إضافة سيارة
      </Button>
    </div>

    <Row className="mt-4">
      {carsLoading ? (
        <Spinner animation="border" />
      ) : carsError ? (
        <p className="text-danger">{carsError}</p>
      ) : cars?.length > 0 ? (
        cars.map((car) => (
          <Col md={4} key={car.id} className="mb-4">
            <Card className="car-card shadow-sm">
          <Card.Body>
            <FaCar size={32} className="mb-2 text-warning" />
            <Card.Title className='text-dark'>
              {car.car_manufacture} - {car.model} 
            </Card.Title>
            <Card.Text className='text-dark'><strong>رقم اللوحة:</strong> {car.plateNumber}</Card.Text>
            <Card.Text className='text-dark'><strong>اللون:</strong> {car.color}</Card.Text>
            <Card.Text className='text-dark'><strong>نوع الوقود:</strong> {car.car_type}</Card.Text>
            <Card.Text className='text-dark'><strong>VIN:</strong> {car.vin}</Card.Text>

          
                      <div className="d-flex justify-content-between mt-3 gap-2">
               <Button 
              className="base-button flex-fill" 
              onClick={() => handleRepairRequest(car)}
            >
              <FaTools className="ms-2" /> طلب تصليح
            </Button>

            <Button 
              className= "base-button flex-fill "
              onClick={() => handleDeleteCar(car.plateNumber)}
            >
              🗑️ حذف السيارة
            </Button>
            </div>
          </Card.Body>
        </Card>

          </Col>
        ))
      ) : (
        <p className="text-muted">لا توجد سيارات مسجلة</p>
      )}
    </Row>
  </Container>
</main>
{/* طلبات التصليح */}
<div className="section-header p-5">
  <h2>🛠️ طلبات التصليح</h2>
</div>
{fixLoading ? (
  <div className="text-center my-4">
    <Spinner animation="border" variant="primary" />
    <p className="mt-2">جاري تحميل الطلبات...</p>
  </div>
) : fixError ? (
  <div className="my-3">
    <p className="text-danger fw-bold">⚠️ {fixError}</p>
  </div>
) : fixRequests?.length > 0 ? (
  <Row className="mt-3">
    {fixRequests.map((req) => (
      <Col md={6} key={req.id} className="mb-3">
        <Card className="car-card shadow-sm">
          <Card.Body>
            <Card.Title className="fw-bold text-warning">{req.description}</Card.Title>
            <Card.Text className='text-dark'>📍 <strong>الموقع:</strong> {req.location}</Card.Text>
            <Card.Text className='text-dark'>📌 <strong>الحالة:</strong> {req.status}</Card.Text>

            {/* عبارة الموظف قادم */}
            <div className="alert alert-success d-flex align-items-center mt-3 p-2 rounded">
              <i className="bi bi-person-workspace me-2"></i>
              <span className="fw-bold">الموظف قادم لمساعدتك، لا تقلق....... 🚗</span>
            </div>

            {/* أزرار التحكم */}
            <div className="d-flex justify-content-between mt-3 gap-2">
              <Button
                className="base-button flex-fill"
                onClick={() => {
                  setShowEmployeeModal(true);
                }}
              >
                📋 فتح نموذج الموظف
              </Button>

              <Button
                className="base-button flex-fill"
                onClick={() => dispatch(deleteFixRequest(req.id, req.car_id))}
              >
                🗑️ حذف الطلب
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
) : (
  <p className="text-muted fst-italic">لا توجد طلبات تصليح حالياً</p>
)}
{/* مودال إضافة سيارة */}
<Modal show={showAddCarModal} onHide={() => setShowAddCarModal(false)} centered>
  <Modal.Header closeButton className="modal-header-custom">
    <Modal.Title>🚗 إضافة سيارة جديدة</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form onSubmit={handleAddCar}>
      <Form.Group className="mb-3">
        <Form.Label>📌 الموديل</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.model} 
          onChange={(e) => setCarData({ ...carData, model: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>📅 السنة</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.year} 
          onChange={(e) => setCarData({ ...carData, year: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>🔖 رقم اللوحة</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.plateNumber} 
          onChange={(e) => setCarData({ ...carData, plateNumber: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>🏭 الشركة المصنعة</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.car_manufacture} 
          onChange={(e) => setCarData({ ...carData, car_manufacture: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>🎨 اللون</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.color} 
          onChange={(e) => setCarData({ ...carData, color: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>⛽ نوع الوقود</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.car_type} 
          onChange={(e) => setCarData({ ...carData, car_type: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>🔑 VIN</Form.Label>
        <Form.Control 
          type="text" 
          value={carData.vin} 
          onChange={(e) => setCarData({ ...carData, vin: e.target.value })} 
          required
          className="custom-input"
        />
      </Form.Group>
      <Modal.Footer>
        <Button variant="secondary" className="cancel-btn" onClick={() => setShowAddCarModal(false)}>
          إلغاء
        </Button>
        <Button className="save-btn" type="submit">
          ✅ حفظ السيارة
        </Button>
      </Modal.Footer>
    </Form>
  </Modal.Body>
</Modal>
{/* مودال طلب التصليح */}
<Modal show={showRepairModal} onHide={() => setShowRepairModal(false)} centered>
  <Modal.Header closeButton className="modal-header-custom">
    <Modal.Title>🛠️ طلب تصليح</Modal.Title>
  </Modal.Header>
  <Form onSubmit={handleRepairSubmit}>
    <Modal.Body>
      {selectedCar && (
        <div className="selected-car-box mb-4 p-3 rounded">
          <h6 className="fw-bold">🚗 السيارة المختارة:</h6>
          <p className="mb-1">
            {selectedCar.car_manufacture} - {selectedCar.model} 
          </p>
          <p className="text-muted">🔖 رقم اللوحة: {selectedCar.plateNumber}</p>
        </div>
      )}
      <Form.Group className="mb-3">
        <Form.Label>📝 وصف العطل</Form.Label>
        <Form.Control 
          as="textarea" 
          rows={3}
          value={repairDetails.description}
          onChange={(e) => setRepairDetails({ ...repairDetails, description: e.target.value })}
          required 
          placeholder="الرجاء وصف العطل بالتفصيل..."
          className="custom-input"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>📍 الموقع</Form.Label>
        <Form.Control 
          type="text" 
          value={repairDetails.location}
          onChange={(e) => setRepairDetails({ ...repairDetails, location: e.target.value })}
          required 
          placeholder="الرجاء إدخال الموقع"
          className="custom-input"
        />
      </Form.Group>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" className="cancel-btn" onClick={() => setShowRepairModal(false)}>
        ❌ إلغاء
      </Button>
      <Button type="submit" className="confirm-btn">
        ✅ تأكيد الطلب
      </Button>
    </Modal.Footer>
  </Form>
</Modal>{/* مودال الموظف */}
{fixRequests?.length > 0 && (
  <Modal show={showEmployeeModal} onHide={() => setShowEmployeeModal(false)} centered size="lg">
    <Modal.Header closeButton className="modal-header-custom">
      <Modal.Title>📋 الرجاء من الموظف ملء النموذج التالي</Modal.Title>
    </Modal.Header>

    {/* ربط الفورم مع الدالة مباشرة */}
    <Form onSubmit={handleEmployeeFormSubmit}>
      <Modal.Body>
        {/* بيانات الموظف */}
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>👤 الاسم الأول</Form.Label>
              <Form.Control 
                type="text" 
                value={employeeData.first_name}
                onChange={(e) => setEmployeeData({ ...employeeData, first_name: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>👤 اسم العائلة</Form.Label>
              <Form.Control 
                type="text" 
                value={employeeData.last_name}
                onChange={(e) => setEmployeeData({ ...employeeData, last_name: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>📧 البريد الإلكتروني</Form.Label>
              <Form.Control 
                type="email" 
                value={employeeData.email}
                onChange={(e) => setEmployeeData({ ...employeeData, email: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>📱 رقم الهاتف</Form.Label>
              <Form.Control 
                type="text" 
                value={employeeData.phone}
                onChange={(e) => setEmployeeData({ ...employeeData, phone: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>🎂 تاريخ الميلاد</Form.Label>
              <Form.Control 
                type="date" 
                value={employeeData.birth}
                onChange={(e) => setEmployeeData({ ...employeeData, birth: e.target.value })}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>🏭 القسم</Form.Label>
              <Form.Select 
                value={employeeData.department_id}
                onChange={(e) => setEmployeeData({ ...employeeData, department_id: e.target.value })}
                required
              >
                <option value="">اختر القسم</option>
                {departments?.map((dept) => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        {/* القطع المستعملة */}
        <h5 className="mt-4">🛠️ القطع المستعملة</h5>
        {pieces.map((piece, index) => (
          <Row key={index} className="mb-3 align-items-center">
            <Col md={4}>
              <Form.Control 
                type="text" 
                placeholder="اسم القطعة"
                value={piece.name}
                onChange={(e) => handlePieceChange(index, "name", e.target.value)}
                required
              />
            </Col>
            <Col md={3}>
              <Form.Control 
                type="number" 
                placeholder="السعر"
                value={piece.price}
                onChange={(e) => handlePieceChange(index, "price", e.target.value)}
                required
              />
            </Col>
            <Col md={4}>
              <Form.Control 
                type="text" 
                placeholder="تفاصيل القطعة"
                value={piece.description}
                onChange={(e) => handlePieceChange(index, "description", e.target.value)}
                required
              />
            </Col>
            <Col md={1} className="text-center">
              <Button 
                variant="outline-danger" 
                size="sm" 
                onClick={() => removePiece(index)}
              >
                🗑️
              </Button>
            </Col>
          </Row>
        ))}
        <Button className="btn-piece mb-3" onClick={addNewPiece}>
          ➕ إضافة قطعة أخرى
        </Button>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowEmployeeModal(false)}>
          ❌ إلغاء
        </Button>
        <Button type="submit" className="save-btn">
          ✅ حفظ البيانات
        </Button>
      </Modal.Footer>
    </Form>
  </Modal>
)}
    </div>
  );
};

export default Dashboard;
