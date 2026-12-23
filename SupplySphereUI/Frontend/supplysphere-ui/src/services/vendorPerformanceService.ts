import api from "./api";
import type {VendorPerformanceResult} from "../types/vendorPerformance";

export const analyzeVendorPerformance = async (
  vendorId: number
): Promise<VendorPerformanceResult> => {

  const response = await api.post<VendorPerformanceResult>(
    `/VendorPerformance/${vendorId}/analyze`
  );

  return response.data;
};
