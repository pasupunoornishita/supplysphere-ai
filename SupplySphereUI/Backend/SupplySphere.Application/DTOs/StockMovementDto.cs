using System.ComponentModel.DataAnnotations;

namespace SupplySphere.Application.DTOs;

public class StockMovementDto
{
    [Range(1, int.MaxValue)]
    public int InventoryId { get; set; }
    [Required]
    public string MovementType { get; set; } = string.Empty;
    [Range(1, int.MaxValue)]
    public int Quantity { get; set; }
    [Required]
    [StringLength(100)]
    public string ReferenceNumber { get; set; } = string.Empty;
    [Required]
    [StringLength(500)]
    public string Reason { get; set; } = string.Empty;
}