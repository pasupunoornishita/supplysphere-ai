using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class InventoryService : IInventoryService
{
    private readonly IInventoryRepository _repository;

    public InventoryService(IInventoryRepository repository)
    {
        _repository = repository;
    }

    public Task<List<Inventory>> GetAllAsync()
    {
        return _repository.GetAllAsync();
    }

    public Task<Inventory?> GetByIdAsync(int id)
    {
        return _repository.GetByIdAsync(id);
    }

    public Task<Inventory?> GetByProductAndWarehouseAsync(int productId, int warehouseId)
    {
        return _repository.GetByProductAndWarehouseAsync(productId, warehouseId);
    }

    public Task<Inventory> CreateAsync(Inventory inventory)
    {
        return _repository.CreateAsync(inventory);
    }

    public Task<Inventory?> UpdateAsync(int id, Inventory inventory)
    {
        return _repository.UpdateAsync(id, inventory);
    }
}