import api from "./api";
import type { Company } from "../types/company";

export const getCompanies = async () => {
  const response = await api.get("/Companies");
  return response.data;
};

export const getCompanyById = async (
    id: number
  ): Promise<Company> => {
  
    const response = await api.get(
      `/Companies/${id}`
    );
  
    return response.data;
  };

export const createCompany = async (company: Company) => {
  const response = await api.post("/Companies", company);
  return response.data;
};

export const updateCompany = async (
  id: number,
  company: Company
) => {
  const response = await api.put(`/Companies/${id}`, company);
  return response.data;
};

export const deleteCompany = async (id: number) => {
  return await api.delete(`/Companies/${id}`);
};
