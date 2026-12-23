export interface RFQ {
    rfqId: number;
    rfqNumber: string;
    title: string;
    description: string;
    budget: number;
    dueDate: string;
    status: string;
    companyId: number;
    awardedVendorId?: number | null;
    awardedQuotationId?: number | null;
    awardStatus?: string | null;
  }