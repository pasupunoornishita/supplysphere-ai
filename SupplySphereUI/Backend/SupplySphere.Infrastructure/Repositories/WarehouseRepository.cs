using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.Infrastructure.Repositories;

public class WarehouseRepository : IWarehouseRepository
{
    private readonly SupplySphereDbContext _context;
    public WarehouseRepository(SupplySphereDbContext context)
    {
        _context = context;
    }

    public async Task<List<Warehouse>> GetAllAsync()
    {
        return await _context.Warehouses
            .AsNoTracking()
            .OrderBy(w => w.WarehouseName)
            .ToListAsync();
    }

    public async Task<Warehouse?> GetByIdAsync(int id)
    {
        return await _context.Warehouses
            .AsNoTracking()
            .FirstOrDefaultAsync(w => w.WarehouseId == id);
    }

    public async Task<Warehouse> CreateAsync(Warehouse warehouse)
    {
        _context.Warehouses.Add(warehouse);
        await _context.SaveChangesAsync();
        return warehouse;
    }

    public async Task<Warehouse?> UpdateAsync(int id, Warehouse warehouse)
    {
        var existing = await _context.Warehouses.FindAsync(id);
        if (existing == null) return null;
        existing.WarehouseName = warehouse.WarehouseName;
        existing.Location = warehouse.Location;
        existing.CompanyId = warehouse.CompanyId;
        existing.IsActive = warehouse.IsActive;
        await _context.SaveChangesAsync();
        return existing;
    }
}