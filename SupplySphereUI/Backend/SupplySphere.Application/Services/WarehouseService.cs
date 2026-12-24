using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class WarehouseService : IWarehouseService
{
    private readonly IWarehouseRepository _repository;

    public WarehouseService(IWarehouseRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<Warehouse>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<Warehouse?> GetByIdAsync(int id)
    {
        return await _repository.GetByIdAsync(id);
    }

    public async Task<Warehouse> CreateAsync(Warehouse warehouse)
    {
        return await _repository.CreateAsync(warehouse);
    }

    public async Task<Warehouse?> UpdateAsync(int id, Warehouse warehouse)
    {
        return await _repository.UpdateAsync(id, warehouse);
    }
}