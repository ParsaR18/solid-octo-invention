// src/hooks/usePriceUpdate.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialGoods from "../data/Goods.json";

export const usePriceUpdate = () => {
  const [goods, setGoods] = usePersistedState("goods", initialGoods);
  const [message, setMessage, clearMessage] = useMessage();
  const [editingPrices, setEditingPrices] = useState({});

  const updatePrice = (code, newPrice) => {
    const price = parseInt(newPrice, 10);
    if (isNaN(price) || price < 0) {
      setMessage({ type: "danger", text: `قیمت نامعتبر برای کد ${code}` });
      return false;
    }

    setGoods(prev =>
      prev.map(item =>
        item["کد کالا"] === code ? { ...item, فی: price } : item
      )
    );

    setEditingPrices(prev => {
      const { [code]: _, ...rest } = prev;
      return rest;
    });

    setMessage({ type: "success", text: `قیمت کالا با کد ${code} به‌روزرسانی شد.` });
    return true;
  };

  const handlePriceChange = (code, newPrice) => {
    setEditingPrices(prev => ({ ...prev, [code]: newPrice }));
  };

  return {
    goods,
    editingPrices,
    updatePrice,
    handlePriceChange,
    message,
    clearMessage,
  };
};