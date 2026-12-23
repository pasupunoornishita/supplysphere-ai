using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class RFQService : IRFQService
{
    private readonly IRFQRepository _repository;

    public RFQService(IRFQRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<RFQ>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<RFQ?> GetByIdAsync(int id)
    {
        return await _repository.GetByIdAsync(id);
    }

    public async Task<RFQ> CreateAsync(RFQ rfq)
    {
        return await _repository.CreateAsync(rfq);
    }

    public async Task<RFQ?> UpdateAsync(int id,RFQ rfq)
    {
        rfq.RFQId = id;
        return await _repository.UpdateAsync(rfq);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}