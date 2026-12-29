using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.Infrastructure.Repositories;

public class InventoryRepository : IInventoryRepository
{
    private readonly SupplySphereDbContext _context;

    public InventoryRepository(SupplySphereDbContext context)
    {
        _context = context;
    }

    public async Task<List<Inventory>> GetAllAsync()
    {
        return await _context.Inventories
            .Include(i => i.Product)
            .Include(i => i.Warehouse)
            .AsNoTracking()
            .OrderBy(i => i.ProductId)
            .ToListAsync();
    }

    public async Task<Inventory?> GetByIdAsync(int id)
    {
        return await _context.Inventories
            .Include(i => i.Product)
            .Include(i => i.Warehouse)
            .AsNoTracking()
            .FirstOrDefaultAsync(i => i.InventoryId == id);
    }

    public async Task<Inventory?> GetByProductAndWarehouseAsync(int productId, int warehouseId)
    {
        return await _context.Inventories
            .AsNoTracking()
            .FirstOrDefaultAsync(i => i.ProductId == productId && i.WarehouseId == warehouseId);
    }

    public async Task<Inventory> CreateAsync(Inventory inventory)
    {
        inventory.LastUpdated = DateTime.UtcNow;
        _context.Inventories.Add(inventory);
        await _context.SaveChangesAsync();
        return inventory;
    }

    public async Task<Inventory?> UpdateAsync(int id, Inventory inventory)
    {
        var existing = await _context.Inventories.FindAsync(id);
        if (existing == null)
            return null;
        existing.QuantityAvailable = inventory.QuantityAvailable;
        existing.QuantityReserved = inventory.QuantityReserved;
        existing.LastUpdated = DateTime.UtcNow;
        await _context.SaveChangesAsync();
        return existing;
    }
}