using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Services;

public class PurchaseOrderService : IPurchaseOrderService
{
    private readonly IPurchaseOrderRepository _repository;

    public PurchaseOrderService(IPurchaseOrderRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<PurchaseOrder>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<PurchaseOrder> CreateAsync(PurchaseOrder purchaseOrder)
    {
        return await _repository.CreateAsync(purchaseOrder);
    }

    public async Task<bool> ExistsForRFQAsync(int rfqId)
    {
        return await _repository.ExistsForRFQAsync(rfqId);
    }
}