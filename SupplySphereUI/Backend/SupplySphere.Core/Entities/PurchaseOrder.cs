namespace SupplySphere.Core.Entities;
public class PurchaseOrder
{
    public int PurchaseOrderId { get; set; }
    public string PONumber { get; set; } = "";
    public int RFQId { get; set; }
    public int VendorId { get; set; }
    public decimal Amount { get; set; }
    public DateTime CreatedDate { get; set; }
    public string Status { get; set; } = "Approved";
}