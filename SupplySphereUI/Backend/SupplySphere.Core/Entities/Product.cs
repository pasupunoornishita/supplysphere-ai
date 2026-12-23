namespace SupplySphere.Core.Entities;

public class Product
{
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string UnitOfMeasure { get; set; } = "Pieces";
    public int ReorderLevel { get; set; } = 10;
    public bool IsActive { get; set; } = true;
}