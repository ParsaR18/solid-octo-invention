// src/hooks/useCustomer.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialCustomers from "../data/Customer.json";

export const useCustomer = () => {
  const [customers, setCustomers] = usePersistedState("customers", initialCustomers);
  const [message, setMessage, clearMessage] = useMessage();

  const addCustomer = (name, nationalCode, mobile) => {
    if (!name || !nationalCode || !mobile) {
      setMessage({ type: "danger", text: "لطفاً همه فیلدها را پر کنید." });
      return false;
    }

    const maxCode = customers.length > 0 
      ? Math.max(...customers.map(c => c["کد مشتری"])) 
      : 10000;

    const newCustomer = {
      "کد مشتری": maxCode + 1,
      "نام مشتری": name,
      "کد ملی": nationalCode,
      "شماره موبایل": mobile,
    };

    setCustomers(prev => [...prev, newCustomer]);
    setMessage({ 
      type: "success", 
      text: `مشتری "${name}" با کد ${newCustomer["کد مشتری"]} ثبت شد.` 
    });
    return true;
  };

  const deleteCustomer = (customerCode) => {
    setCustomers(prev => prev.filter(c => c["کد مشتری"] !== customerCode));
    setMessage({ type: "info", text: `مشتری با کد ${customerCode} حذف شد.` });
  };

  return {
    customers,
    addCustomer,
    deleteCustomer,
    message,
    clearMessage,
  };
};