export interface Product {
    productId: number;
    productName: string;
    sku: string;
    description: string;
    unitOfMeasure: string;
    reorderLevel: number;
    isActive: boolean;
  }
  
  export type ProductRequest = Omit<Product, "productId">;