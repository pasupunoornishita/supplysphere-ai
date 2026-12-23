export interface VendorRanking {
    vendor_id: number;
    vendor_name: string;
    quotation_id: number;
    quoted_amount: number;
    savings: number;
    savings_percentage: number;
    within_budget: boolean;
    score: number;
  }
  
  export interface AIAnalysisResult {
    rfq_id: number;
    rfq_number: string;
    budget: number;
    recommended_vendor: VendorRanking | null;
    rankings: VendorRanking[];
  }