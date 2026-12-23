import api from "./api";
import type { Quotation } from "../types/quotation";

export const getQuotations = async (): Promise<Quotation[]> => {
  const response = await api.get("/quotations");

  return response.data;
};

export const getQuotationById = async (
  id: number
): Promise<Quotation> => {
  const response = await api.get(
    `/quotations/${id}`
  );

  return response.data;
};

export const createQuotation = async (
  quotation: Quotation
) => {
  const response = await api.post(
    "/quotations",
    quotation
  );

  return response.data;
};

export const updateQuotation = async (
  id: number,
  quotation: Quotation
) => {
  const response = await api.put(
    `/quotations/${id}`,
    quotation
  );

  return response.data;
};

export const deleteQuotation = async (
  id: number
) => {
  return await api.delete(
    `/quotations/${id}`
  );
};