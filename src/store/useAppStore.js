
// src/store/useAppStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set, get) => ({
      // داده‌های اصلی
      goods: [],
      customers: [],
      orders: [],
      dtlOrders: [],
      bom: [],
      dtlbom: [],
      orderCosts: [],

      // Actions
      setGoods: (goods) => set({ goods }),
      addGood: (newGood) => set((state) => ({ goods: [...state.goods, newGood] })),
      updateGood: (code, updatedGood) =>
        set((state) => ({
          goods: state.goods.map((g) =>
            g["کد کالا"] === code ? { ...g, ...updatedGood } : g
          ),
        })),

      setCustomers: (customers) => set({ customers }),
      addCustomer: (newCustomer) =>
        set((state) => ({ customers: [...state.customers, newCustomer] })),

      setOrders: (orders) => set({ orders }),
      setDtlOrders: (dtlOrders) => set({ dtlOrders }),

      addDtlOrder: (newDtlOrder) =>
        set((state) => ({ dtlOrders: [...state.dtlOrders, newDtlOrder] })),

      setBom: (bom) => set({ bom }),
      setDtlBom: (dtlbom) => set({ dtlbom }),

      setOrderCosts: (orderCosts) => set({ orderCosts }),
      addOrderCost: (newCost) =>
        set((state) => ({ orderCosts: [...state.orderCosts, newCost] })),

      // Helper
      updateDtlOrderStatus: (dtlOrderId, status) =>
        set((state) => ({
          dtlOrders: state.dtlOrders.map((item) =>
            item["کد جزئیات"] === dtlOrderId ? { ...item, وضعیت: status } : item
          ),
        })),
    }),
    {
      name: 'production-system-storage', // نام در localStorage
    }
  )
);

export default useAppStore;