// src/hooks/useProduct.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialGoods from "../data/Goods.json";

export const useProduct = () => {
  const [goods, setGoods] = usePersistedState("goods", initialGoods);
  const [message, setMessage, clearMessage] = useMessage();

  const addProduct = (productCode, productName, price, description) => {
    const code = parseInt(productCode, 10);

    if (goods.some(g => g["کد کالا"] === code)) {
      setMessage({ type: "danger", text: "این کد کالا قبلاً تعریف شده است." });
      return false;
    }

    const newGood = {
      "کد کالا": code,
      "نام طرح": productName,
      فی: parseInt(price) || 0,
      شرح: description || "",
    };

    setGoods(prev => [...prev, newGood]);
    setMessage({ type: "success", text: `کالای "${productName}" با کد ${code} ثبت شد.` });
    return true;
  };

  const deleteProduct = (code) => {
    setGoods(prev => prev.filter(g => g["کد کالا"] !== code));
    setMessage({ type: "info", text: `کالا با کد ${code} حذف شد.` });
  };

  return {
    goods,
    addProduct,
    deleteProduct,
    message,
    clearMessage,
  };
};