import api from "./api";

import type {
  Product,
  ProductRequest
} from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>("/Products");
  return response.data;
};

export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await api.get<Product>(`/Products/${id}`);
  return response.data;
};

export const createProduct = async (
  product: ProductRequest
): Promise<Product> => {
  const response = await api.post<Product>(
    "/Products",
    product
  );

  return response.data;
};


export const updateProduct = async (
  id: number,
  product: ProductRequest
): Promise<Product> => {
  const response = await api.put<Product>(
    `/Products/${id}`,
    product
  );

  return response.data;
};