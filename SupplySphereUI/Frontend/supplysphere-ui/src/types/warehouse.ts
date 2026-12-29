export interface Warehouse {
    warehouseId: number;
    warehouseName: string;
    location: string;
    companyId: number;
    isActive: boolean;
  }
  
  export type WarehouseRequest = Omit<Warehouse, "warehouseId">;