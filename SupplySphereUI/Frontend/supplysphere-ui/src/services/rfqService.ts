import api from "./api";
import type{ RFQ } from "../types/rfq";

export const getRFQs = async (): Promise<RFQ[]> => {
  const response = await api.get("/rfqs");
  return response.data;
};

export const getRFQById = async (
  id: number
): Promise<RFQ> => {
  const response = await api.get(
    `/rfqs/${id}`
  );

  return response.data;
};

export const createRFQ = async (
  rfq: RFQ
) => {
  const response = await api.post(
    "/rfqs",
    rfq
  );

  return response.data;
};

export const updateRFQ = async (
  id: number,
  rfq: RFQ
) => {
  const response = await api.put(
    `/rfqs/${id}`,
    rfq
  );

  return response.data;
};

export const deleteRFQ = async (
  id: number
) => {
  return await api.delete(
    `/rfqs/${id}`
  );
};

export const awardVendor = async (
    rfqId: number,
    vendorId: number,
    quotationId: number
  ) => {
  
    await api.post(
      `/RFQs/${rfqId}/award-vendor`,
      {
        vendorId,
        quotationId,
      }
    );
  };