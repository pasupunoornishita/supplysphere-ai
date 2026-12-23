namespace SupplySphere.Core.Entities;

public class RFQ
{
    public int RFQId { get; set; }
    public string RFQNumber { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Budget { get; set; }
    public DateTime DueDate { get; set; }
    public string Status { get; set; }  = "Draft";
    public int CompanyId { get; set; }
    public Company? Company { get; set; }
    public ICollection<Quotation> Quotations{ get; set; } = new List<Quotation>();
    public int? AwardedVendorId { get; set; }
    public int? AwardedQuotationId { get; set; }
    public string? AwardStatus { get; set; }
}