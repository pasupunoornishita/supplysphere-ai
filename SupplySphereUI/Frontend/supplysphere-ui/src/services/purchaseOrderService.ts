import api from "./api";
import type { PurchaseOrder } from "../types/purchaseOrder";

export const getPurchaseOrders = async (): Promise<PurchaseOrder[]> => {
  const response = await api.get("/PurchaseOrders");
  return Array.isArray(response.data) ? response.data : [];
};