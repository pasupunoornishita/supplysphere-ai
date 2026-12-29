import api from "./api";

import type {
  Inventory,
  InventoryRequest,
  InventoryAnalysisResult
} from "../types/inventory";

export const getInventories = async (): Promise<Inventory[]> => {
    const response = await api.get<Inventory[]>("/Inventory");
    return response.data;
};

export const createInventory = async (
    inventory: InventoryRequest
): Promise<Inventory> => {
    const response = await api.post<Inventory>("/Inventory", inventory);
    return response.data;
};

export const updateInventory = async (
    id: number,
    inventory: InventoryRequest
): Promise<Inventory> => {
    const response = await api.put<Inventory>(`/Inventory/${id}`, inventory);
    return response.data;
};

export const analyzeInventory = async (id: number): Promise<InventoryAnalysisResult> => {
    const response = await api.post<InventoryAnalysisResult>(`/Inventory/${id}/analyze`);
    return response.data;
};