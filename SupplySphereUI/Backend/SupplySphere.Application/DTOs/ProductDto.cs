using System.ComponentModel.DataAnnotations;

namespace SupplySphere.Application.DTOs;

public class ProductDto
{
    [Required]
    [StringLength(150)]
    public string ProductName { get; set; } = string.Empty;
    [Required]
    [StringLength(50)]
    public string SKU { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    [Required]
    public string UnitOfMeasure { get; set; } = "Pieces";
    [Range(0, int.MaxValue)]
    public int ReorderLevel { get; set; } = 10;
    public bool IsActive { get; set; } = true;
}