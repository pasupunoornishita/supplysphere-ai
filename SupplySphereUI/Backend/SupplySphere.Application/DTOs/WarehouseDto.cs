using System.ComponentModel.DataAnnotations;

namespace SupplySphere.Application.DTOs;

public class WarehouseDto
{
    [Required]
    [StringLength(100)]
    public string WarehouseName { get; set; } = string.Empty;

    [Required]
    [StringLength(255)]
    public string Location { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int CompanyId { get; set; }
    public bool IsActive { get; set; } = true;
}