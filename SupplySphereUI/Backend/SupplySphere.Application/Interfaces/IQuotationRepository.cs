using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IQuotationRepository
{
    Task<List<Quotation>> GetAllAsync();
    Task<Quotation?> GetByIdAsync(int id);
    Task<Quotation> CreateAsync(Quotation quotation);
    Task<Quotation?> UpdateAsync(int id, Quotation quotation);
    Task<bool> DeleteAsync(int id);
}