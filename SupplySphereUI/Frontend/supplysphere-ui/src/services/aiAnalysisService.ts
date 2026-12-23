import api from "./api";

import type {
  AIAnalysisResult
} from "../types/aiAnalysis";

export const analyzeRFQ = async (
  rfqId: number
): Promise<AIAnalysisResult> => {

  const response = await api.post<AIAnalysisResult>(
    `/AIAnalysis/rfq/${rfqId}`
  );

  return response.data;
};