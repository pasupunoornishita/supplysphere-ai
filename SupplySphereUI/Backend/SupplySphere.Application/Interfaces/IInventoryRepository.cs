using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IInventoryRepository
{
    Task<List<Inventory>> GetAllAsync();
    Task<Inventory?> GetByIdAsync(int id);
    Task<Inventory?> GetByProductAndWarehouseAsync(int productId, int warehouseId);
    Task<Inventory> CreateAsync(Inventory inventory);
    Task<Inventory?> UpdateAsync(int id, Inventory inventory);
}