// src/pages/CommercialCosts.jsx
import React from "react";
import { Container, Card, Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { loadData } from "../utils";

const CommercialCosts = () => {
  const navigate = useNavigate();
  const [dtlOrders] = React.useState(() => loadData("dtlOrders", []));

  const handleRegisterCost = (dtlOrderId) => {
    navigate(`/commercial-cost/${dtlOrderId}`);
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">💰 ثبت هزینه‌های سفارش</h2>

      <Card className="shadow">
        <Card.Header className="bg-info text-white">
          <strong>📋 لیست جزئیات سفارشات</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد جزئیات</th>
                <th>کد سفارش</th>
                <th>کد کالا</th>
                <th>نام کالا</th>
                <th>مقدار</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {dtlOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    هیچ جزئیاتی یافت نشد
                  </td>
                </tr>
              ) : (
                dtlOrders.map((item) => (
                  <tr key={item["کد جزئیات"]}>
                    <td>{item["کد جزئیات"]}</td>
                    <td>{item["کد سفارش"]}</td>
                    <td>{item["کد کالا"]}</td>
                    <td>کالای {item["کد کالا"]}</td>
                    <td>{item["مقدار"]}</td>
                    <td>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleRegisterCost(item["کد جزئیات"])}
                      >
                        ثبت هزینه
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

export default CommercialCosts;
