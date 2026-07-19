// src/pages/Home.jsx
import React from "react";
import { Container, Card, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Container className="text-center py-5">
      <h1 className="mb-4">🏭 سامانه مدیریت تولید</h1>
      <p className="lead mb-5">
        خوش آمدید به سیستم یکپارچه مدیریت سفارشات و تولید
      </p>

      <Row className="g-4 justify-content-center">
        <Col md={4}>
          <Card className="shadow h-100">
            <Card.Body>
              <h4>🧾 ثبت سفارش</h4>
              <p className="text-muted">ثبت سفارش جدید و مدیریت اقلام</p>
              <Button as={Link} to="/accounting" variant="primary">
                ورود به بخش ثبت سفارش
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow h-100">
            <Card.Body>
              <h4>🧪 تعریف فرمول</h4>
              <p className="text-muted">تعریف فرمول‌های تولید (بدنه، لعاب و ...)</p>
              <Button as={Link} to="/define-formula" variant="primary">
                ورود به بخش فرمول
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow h-100">
            <Card.Body>
              <h4>📋 سفارشات در انتظار</h4>
              <p className="text-muted">تعیین فرمول برای سفارشات</p>
              <Button as={Link} to="/pending-orders" variant="primary">
                مشاهده سفارشات در انتظار
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="mt-5">
        <small className="text-muted">
          تمامی اطلاعات در مرورگر (localStorage) ذخیره می‌شوند.
        </small>
      </div>
    </Container>
  );
};

export default Home;