using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class VendorService : IVendorService
{
    private readonly IVendorRepository _repository;

    public VendorService(IVendorRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<Vendor>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<Vendor?> GetByIdAsync(int id)
    {
        return await _repository.GetByIdAsync(id);
    }
}