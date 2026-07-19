// src/pages/ProductDefinition.jsx
import React, { useState } from "react";
import { Container, Card, Form, Button, Table, Alert } from "react-bootstrap";
import { useProduct } from "../hooks/useProduct";

const ProductDefinition = () => {
  const { goods, addProduct, deleteProduct, message, clearMessage } =
    useProduct();

  const [productCode, setProductCode] = useState("");
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [editingCode, setEditingCode] = useState(null); // برای ویرایش

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productCode || !productName) return;

    const code = parseInt(productCode, 10);

    if (editingCode) {
      // حالت ویرایش
      // (در useProduct باید متد updateProduct هم اضافه شود - در ادامه می‌آورم)
    } else {
      const success = addProduct(productCode, productName, price, description);
      if (success) {
        resetForm();
      }
    }
  };

  const handleEdit = (product) => {
    setEditingCode(product["کد کالا"]);
    setProductCode(product["کد کالا"]);
    setProductName(product["نام طرح"]);
    setPrice(product["فی"]);
    setDescription(product["شرح"] || "");
  };

  const resetForm = () => {
    setProductCode("");
    setProductName("");
    setDescription("");
    setPrice(0);
    setEditingCode(null);
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">📝 تعریف / ویرایش کالا</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <Card className="shadow mb-4">
        <Card.Header className="bg-primary text-white">
          <strong>{editingCode ? "ویرایش کالا" : "➕ تعریف کالا جدید"}</strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>کد کالا</Form.Label>
              <Form.Control
                type="number"
                value={productCode}
                onChange={(e) => setProductCode(e.target.value)}
                disabled={!!editingCode} // در حالت ویرایش کد تغییر نکند
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>نام کالا (طرح)</Form.Label>
              <Form.Control
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>شرح کالا</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>فی (قیمت واحد - تومان)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value) || 0)}
                required
              />
            </Form.Group>

            <div className="d-grid gap-2">
              <Button
                variant={editingCode ? "warning" : "success"}
                type="submit"
              >
                {editingCode ? "به‌روزرسانی کالا" : "ثبت کالا"}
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

      {/* جدول کالاها با دکمه ویرایش */}
      <Card className="shadow">
        <Card.Header className="bg-info text-white">
          <strong>📋 کالاهای ثبت‌شده</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد کالا</th>
                <th>نام کالا</th>
                <th>فی (تومان)</th>
                <th>شرح</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {goods.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">
                    هیچ کالایی ثبت نشده است
                  </td>
                </tr>
              ) : (
                goods.map((g) => (
                  <tr key={g["کد کالا"]}>
                    <td>{g["کد کالا"]}</td>
                    <td>{g["نام طرح"]}</td>
                    <td>{g["فی"].toLocaleString()}</td>
                    <td>{g["شرح"] || "---"}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(g)}
                      >
                        ✏️ ویرایش
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => deleteProduct(g["کد کالا"])}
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

export default ProductDefinition;
