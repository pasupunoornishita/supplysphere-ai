export interface Inventory {
    inventoryId: number;
    productId: number;
    warehouseId: number;
    quantityAvailable: number;
    quantityReserved: number;
    lastUpdated: string;
  
    product?: {
      productId: number;
      productName: string;
      sku: string;
      reorderLevel: number;
    } | null;
  
    warehouse?: {
      warehouseId: number;
      warehouseName: string;
      location: string;
    } | null;
  }
  
  export interface InventoryRequest {
    productId: number;
    warehouseId: number;
    quantityAvailable: number;
    quantityReserved: number;
  }
  
  export interface InventoryAnalysisResult {
    inventory_id: number;
    product_id: number;
    product_name: string;
    warehouse_id: number;
    warehouse_name: string;
    quantity_available: number;
    quantity_reserved: number;
    free_stock: number;
    reorder_level: number;
    stock_status: string;
    recommended_order_quantity: number;
    analysis_method: string;
  }