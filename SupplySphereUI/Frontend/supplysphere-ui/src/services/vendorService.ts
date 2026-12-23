import api from "./api";
import type { Vendor } from "../types/vendor";

export const getVendors = async (): Promise<Vendor[]> => {
  const response = await api.get("/vendors");
  return response.data;
};

export const getVendorById = async (
  id: number
): Promise<Vendor> => {
  const response = await api.get(`/vendors/${id}`);
  return response.data;
};

export const createVendor = async (
  vendor: Vendor
) => {
  const response = await api.post(
    "/vendors",
    vendor
  );

  return response.data;
};

export const updateVendor = async (
  id: number,
  vendor: Vendor
) => {
  const response = await api.put(
    `/vendors/${id}`,
    vendor
  );

  return response.data;
};

export const deleteVendor = async (
  id: number
) => {
  return await api.delete(
    `/vendors/${id}`
  );
};