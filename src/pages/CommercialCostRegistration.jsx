// src/pages/CommercialCostRegistration.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert, Table } from "react-bootstrap";
import { usePersistedState } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialHazine from "../data/hazine.json";

const CommercialCostRegistration = () => {
  const { dtlOrderId } = useParams();
  const navigate = useNavigate();

  const [hazineList] = useState(initialHazine);
  const [addedCosts, setAddedCosts] = usePersistedState("orderCosts", []);
  const [message, setMessage, clearMessage] = useMessage();

  const [selectedCostCode, setSelectedCostCode] = useState("");
  const [costAmount, setCostAmount] = useState("");
  const [editingId, setEditingId] = useState(null);

  const currentCosts = addedCosts.filter(
    (c) => c.dtlOrderId === parseInt(dtlOrderId),
  );

  const handleAddOrUpdateCost = () => {
    if (!selectedCostCode || !costAmount) {
      setMessage({
        type: "danger",
        text: "لطفاً نوع هزینه و مبلغ را وارد کنید.",
      });
      return;
    }

    const selected = hazineList.find((c) => c["کد هزینه"] === selectedCostCode);

    if (editingId) {
      setAddedCosts((prev) =>
        prev.map((cost) =>
          cost.id === editingId
            ? {
                ...cost,
                costCode: selected["کد هزینه"],
                costName: selected["نام هزینه"],
                amount: parseInt(costAmount),
              }
            : cost,
        ),
      );
      setMessage({ type: "success", text: "هزینه با موفقیت ویرایش شد." });
      setEditingId(null);
    } else {
      const newCost = {
        id: Date.now(),
        dtlOrderId: parseInt(dtlOrderId),
        costCode: selected["کد هزینه"],
        costName: selected["نام هزینه"],
        amount: parseInt(costAmount),
      };
      setAddedCosts((prev) => [...prev, newCost]);
      setMessage({ type: "success", text: "هزینه با موفقیت اضافه شد." });
    }

    setSelectedCostCode("");
    setCostAmount("");
  };

  const handleEdit = (cost) => {
    setEditingId(cost.id);
    setSelectedCostCode(cost.costCode);
    setCostAmount(cost.amount);
  };

  const handleDelete = (id) => {
    setAddedCosts((prev) => prev.filter((item) => item.id !== id));
    setMessage({ type: "info", text: "هزینه حذف شد." });
    if (editingId === id) {
      setEditingId(null);
      setSelectedCostCode("");
      setCostAmount("");
    }
  };

  const handleFinalSave = () => {
    if (currentCosts.length === 0) return;

    setMessage({
      type: "success",
      text: `${currentCosts.length} هزینه برای این محصول ثبت نهایی شد.`,
    });

    setTimeout(() => navigate("/commercial-costs"), 1500);
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">
        💰 ثبت هزینه برای جزئیات #{dtlOrderId}
      </h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      {/* کارت ثبت / ویرایش */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-primary text-white">
          <strong>
            {editingId ? "ویرایش هزینه" : "اضافه کردن هزینه جدید"}
          </strong>
        </Card.Header>
        <Card.Body>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddOrUpdateCost();
            }}
          >
            <Form.Group className="mb-3">
              <Form.Label>نوع هزینه</Form.Label>
              <Form.Select
                value={selectedCostCode}
                onChange={(e) => setSelectedCostCode(e.target.value)}
                required
              >
                <option value="">-- انتخاب نوع هزینه --</option>
                {hazineList.map((h) => (
                  <option key={h["کد هزینه"]} value={h["کد هزینه"]}>
                    {h["کد هزینه"]} - {h["نام هزینه"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>مبلغ (تومان)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={costAmount}
                onChange={(e) => setCostAmount(e.target.value)}
                required
              />
            </Form.Group>

            <Button
              variant={editingId ? "warning" : "success"}
              type="submit"
              className="w-100"
            >
              {editingId ? "به‌روزرسانی هزینه" : "اضافه کردن هزینه"}
            </Button>

            {editingId && (
              <Button
                variant="secondary"
                className="w-100 mt-2"
                onClick={() => {
                  setEditingId(null);
                  setSelectedCostCode("");
                  setCostAmount("");
                }}
              >
                انصراف از ویرایش
              </Button>
            )}
          </Form>
        </Card.Body>
      </Card>

      {/* جدول هزینه‌ها */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-info text-white">
          <strong>هزینه‌های ثبت شده ({currentCosts.length} مورد)</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد هزینه</th>
                <th>نام هزینه</th>
                <th>مبلغ (تومان)</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {currentCosts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-muted">
                    هنوز هزینه‌ای ثبت نشده است
                  </td>
                </tr>
              ) : (
                currentCosts.map((item) => (
                  <tr key={item.id}>
                    <td>{item.costCode}</td>
                    <td>{item.costName}</td>
                    <td>{item.amount.toLocaleString()}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-3" // فاصله بیشتر
                        onClick={() => handleEdit(item)}
                      >
                        ✏️ ویرایش
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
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

      {/* دکمه ثبت نهایی */}
      <div className="d-grid">
        <Button
          variant="primary"
          size="lg"
          onClick={handleFinalSave}
          disabled={currentCosts.length === 0}
        >
          ثبت نهایی هزینه‌ها برای این محصول
        </Button>
      </div>
    </Container>
  );
};

export default CommercialCostRegistration;
