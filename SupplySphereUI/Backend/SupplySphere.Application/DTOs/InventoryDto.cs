using System.ComponentModel.DataAnnotations;

namespace SupplySphere.Application.DTOs;

public class InventoryDto
{
    [Range(1, int.MaxValue)]
    public int ProductId { get; set; }
    [Range(1, int.MaxValue)]
    public int WarehouseId { get; set; }
    [Range(0, int.MaxValue)]
    public int QuantityAvailable { get; set; }
    [Range(0, int.MaxValue)]
    public int QuantityReserved { get; set; }
}