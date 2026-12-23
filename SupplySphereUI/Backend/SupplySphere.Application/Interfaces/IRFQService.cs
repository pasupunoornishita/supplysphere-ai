using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IRFQService
{
    Task<List<RFQ>> GetAllAsync();
    Task<RFQ?> GetByIdAsync(int id);
    Task<RFQ> CreateAsync(RFQ rfq);
    Task<RFQ?> UpdateAsync(int id, RFQ rfq);
    Task<bool> DeleteAsync(int id);
}