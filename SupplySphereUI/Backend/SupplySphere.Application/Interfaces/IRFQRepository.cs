using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IRFQRepository
{
    Task<List<RFQ>> GetAllAsync();
    Task<RFQ?> GetByIdAsync(int id);
    Task<RFQ> CreateAsync(RFQ rfq);
    Task<RFQ?> UpdateAsync(RFQ rfq);
    Task<bool> DeleteAsync(int id);
}