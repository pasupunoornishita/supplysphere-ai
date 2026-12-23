using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.Infrastructure.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly SupplySphereDbContext _context;

    public ProductRepository(SupplySphereDbContext context)
    {
        _context = context;
    }

    public async Task<List<Product>> GetAllAsync()
    {
        return await _context.Products
            .AsNoTracking()
            .OrderBy(p => p.ProductName)
            .ToListAsync();
    }

    public async Task<Product?> GetByIdAsync(int id)
    {
        return await _context.Products
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.ProductId == id);
    }

    public async Task<Product> CreateAsync(Product product)
    {
        _context.Products.Add(product);

        await _context.SaveChangesAsync();

        return product;
    }

    public async Task<Product?> UpdateAsync(int id, Product product)
    {
        var existing = await _context.Products.FindAsync(id);

        if (existing == null)
            return null;

        existing.ProductName = product.ProductName;
        existing.SKU = product.SKU;
        existing.Description = product.Description;
        existing.UnitOfMeasure = product.UnitOfMeasure;
        existing.ReorderLevel = product.ReorderLevel;
        existing.IsActive = product.IsActive;

        await _context.SaveChangesAsync();

        return existing;
    }

    public async Task<bool> SKUExistsAsync(string sku, int? excludeProductId = null)
    {
        return await _context.Products.AnyAsync(p =>
            p.SKU == sku &&
            (
                excludeProductId == null ||
                p.ProductId != excludeProductId.Value
            )
        );
    }
}