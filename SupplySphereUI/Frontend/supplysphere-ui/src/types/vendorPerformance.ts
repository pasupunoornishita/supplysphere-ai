export interface VendorPerformanceResult {
    vendor_id: number;
    vendor_name: string;
  
    total_quotations: number;
    total_rfqs_participated: number;
    total_contracts_awarded: number;
    total_purchase_orders: number;
  
    average_quotation_amount: number;
    award_rate: number;
  }