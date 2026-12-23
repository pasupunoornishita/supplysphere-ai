namespace SupplySphere.Core.Entities;

public class Quotation
{
    public int QuotationId { get; set; }
    public decimal Amount { get; set; }
    public string Remarks { get; set; } = string.Empty;
    public DateTime SubmittedDate { get; set; }
    public string Status { get; set; } = "Submitted";
    public int RFQId { get; set; }
    public RFQ? RFQ { get; set; }
    public int VendorId { get; set; }
    public Vendor? Vendor { get; set; }
}