namespace SupplySphere.Core.Entities;

public class Inventory
{
    public int InventoryId { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int WarehouseId { get; set; }
    public Warehouse? Warehouse { get; set; }
    public int QuantityAvailable { get; set; } = 0;
    public int QuantityReserved { get; set; } = 0;
    public DateTime LastUpdated { get; set; } = DateTime.UtcNow;
}