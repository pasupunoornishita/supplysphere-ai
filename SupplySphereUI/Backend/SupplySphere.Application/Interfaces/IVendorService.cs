using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IVendorService
{
    Task<List<Vendor>> GetAllAsync();
    Task<Vendor?> GetByIdAsync(int id);
}