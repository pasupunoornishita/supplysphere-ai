using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IProductService
{
    Task<List<Product>> GetAllAsync();
    Task<Product?> GetByIdAsync(int id);
    Task<Product> CreateAsync(Product product);
    Task<Product?> UpdateAsync(int id, Product product);
    Task<bool> SKUExistsAsync(string sku, int? excludeProductId = null);
}