namespace SupplySphere.Core.Entities;

public class StockMovement
{
    public int StockMovementId { get; set; }
    public int InventoryId { get; set; }
    public Inventory? Inventory { get; set; }
    public string MovementType { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public int PreviousQuantity { get; set; }
    public int NewQuantity { get; set; }
    public string ReferenceNumber { get; set; } = string.Empty;
    public string Reason { get; set; } = string.Empty;
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}