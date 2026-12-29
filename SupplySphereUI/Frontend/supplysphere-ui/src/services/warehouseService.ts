import api from "./api";

import type {
  Warehouse,
  WarehouseRequest
} from "../types/warehouse";

export const getWarehouses = async (): Promise<Warehouse[]> => {
    const response = await api.get<Warehouse[]>("/Warehouses");
    return response.data;
};

export const getWarehouseById = async (
    id: number
): Promise<Warehouse> => {
    const response = await api.get<Warehouse>(`/Warehouses/${id}`);
    return response.data;
};

export const createWarehouse = async (
    warehouse: WarehouseRequest
): Promise<Warehouse> => {
    const response = await api.post<Warehouse>("/Warehouses", warehouse);
    return response.data;
};

export const updateWarehouse = async (
    id: number,
    warehouse: WarehouseRequest
): Promise<Warehouse> => {
    const response = await api.put<Warehouse>(`/Warehouses/${id}`, warehouse);
    return response.data;
};