using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IWarehouseService
{
    Task<List<Warehouse>> GetAllAsync();
    Task<Warehouse?> GetByIdAsync(int id);
    Task<Warehouse> CreateAsync(Warehouse warehouse);
    Task<Warehouse?> UpdateAsync(int id, Warehouse warehouse);
}