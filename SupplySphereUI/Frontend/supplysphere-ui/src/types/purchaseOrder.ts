export interface PurchaseOrder
{
    purchaseOrderId: number;
    poNumber: string;
    rfqId: number;
    vendorId: number;
    quotationId: number;
    amount: number;
    createdDate: string;
    status: string;
}