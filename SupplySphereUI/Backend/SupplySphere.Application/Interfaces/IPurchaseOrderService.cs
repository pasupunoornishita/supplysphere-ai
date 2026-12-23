using SupplySphere.Core.Entities;

namespace SupplySphere.Application.Interfaces;

public interface IPurchaseOrderService
{
    Task<List<PurchaseOrder>> GetAllAsync();
    Task<PurchaseOrder> CreateAsync(PurchaseOrder purchaseOrder);
    Task<bool> ExistsForRFQAsync(int rfqId);
}