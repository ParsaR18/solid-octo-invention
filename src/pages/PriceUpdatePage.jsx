// src/pages/PriceUpdatePage.jsx
import React from "react";
import { Container, Table, Form, Button, Alert } from "react-bootstrap";
import { usePriceUpdate } from "../hooks/usePriceUpdate";

const PriceUpdatePage = () => {
  const {
    goods,
    editingPrices,
    updatePrice,
    handlePriceChange,
    message,
    clearMessage,
  } = usePriceUpdate();

  return (
    <Container>
      <h2 className="mb-4 text-center">💰 بروزرسانی قیمت مواد اولیه</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <Table responsive striped hover className="shadow">
        <thead className="table-dark">
          <tr>
            <th>کد کالا</th>
            <th>نام کالا</th>
            <th>فی فعلی (تومان)</th>
            <th>قیمت جدید</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {goods.map((item) => (
            <tr key={item["کد کالا"]}>
              <td>{item["کد کالا"]}</td>
              <td>{item["نام طرح"]}</td>
              <td>{item["فی"].toLocaleString()}</td>
              <td>
                <Form.Control
                  type="number"
                  min="0"
                  value={editingPrices[item["کد کالا"]] ?? ""}
                  placeholder="قیمت جدید"
                  onChange={(e) =>
                    handlePriceChange(item["کد کالا"], e.target.value)
                  }
                />
              </td>
              <td>
                <Button
                  variant="success"
                  size="sm"
                  onClick={() =>
                    updatePrice(item["کد کالا"], editingPrices[item["کد کالا"]])
                  }
                >
                  ثبت قیمت جدید
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default PriceUpdatePage;
