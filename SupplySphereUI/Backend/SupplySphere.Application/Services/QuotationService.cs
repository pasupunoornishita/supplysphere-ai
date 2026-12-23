using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class QuotationService : IQuotationService
{
    private readonly IQuotationRepository _repository;

    public QuotationService(IQuotationRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<Quotation>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<Quotation?> GetByIdAsync(int id)
    {
        return await _repository.GetByIdAsync(id);
    }

    public async Task<Quotation> CreateAsync(Quotation quotation)
    {
        return await _repository.CreateAsync(quotation);
    }

    public async Task<Quotation?> UpdateAsync(int id, Quotation quotation)
    {
        quotation.QuotationId = id;
        return await _repository.UpdateAsync(id, quotation);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}