namespace SupplySphere.Application.DTOs;

public class CompanyCreateRequest
{
    public required string CompanyName { get; set; }
    public required string Email { get; set; }
    public required string Phone { get; set; }
    public required string Address { get; set; }
}