// src/pages/CustomerDefinition.jsx
import React, { useState } from "react";
import { Container, Card, Form, Button, Table, Alert } from "react-bootstrap";
import { useCustomer } from "../hooks/useCustomer";

const CustomerDefinition = () => {
  const { customers, addCustomer, deleteCustomer, message, clearMessage } =
    useCustomer();

  const [name, setName] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [mobile, setMobile] = useState("");
  const [editingCode, setEditingCode] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = addCustomer(name, nationalCode, mobile);
    if (success) {
      resetForm();
    }
  };

  const handleEdit = (customer) => {
    setEditingCode(customer["کد مشتری"]);
    setName(customer["نام مشتری"]);
    setNationalCode(customer["کد ملی"]);
    setMobile(customer["شماره موبایل"]);
  };

  const resetForm = () => {
    setName("");
    setNationalCode("");
    setMobile("");
    setEditingCode(null);
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">👥 تعریف / ویرایش مشتری</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <Card className="shadow mb-4">
        <Card.Header className="bg-success text-white">
          <strong>
            {editingCode ? "ویرایش مشتری" : "➕ تعریف مشتری جدید"}
          </strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>نام مشتری</Form.Label>
              <Form.Control
                type="text"
                placeholder="نام و نام خانوادگی"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>کد ملی</Form.Label>
              <Form.Control
                type="text"
                placeholder="کد ملی 10 رقمی"
                value={nationalCode}
                onChange={(e) => setNationalCode(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>شماره موبایل</Form.Label>
              <Form.Control
                type="tel"
                placeholder="09xxxxxxxxx"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-grid gap-2">
              <Button
                variant={editingCode ? "warning" : "success"}
                type="submit"
              >
                {editingCode ? "به‌روزرسانی مشتری" : "ثبت مشتری"}
              </Button>
              {editingCode && (
                <Button variant="secondary" onClick={resetForm}>
                  انصراف از ویرایش
                </Button>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="shadow">
        <Card.Header className="bg-info text-white">
          <strong>📋 مشتریان ثبت‌شده</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد مشتری</th>
                <th>نام مشتری</th>
                <th>کد ملی</th>
                <th>شماره موبایل</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">
                    هیچ مشتری ثبت نشده است
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c["کد مشتری"]}>
                    <td>{c["کد مشتری"]}</td>
                    <td>{c["نام مشتری"]}</td>
                    <td>{c["کد ملی"]}</td>
                    <td>{c["شماره موبایل"]}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(c)}
                      >
                        ✏️ ویرایش
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => deleteCustomer(c["کد مشتری"])}
                      >
                        🗑️ حذف
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CustomerDefinition;
