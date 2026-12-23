using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.Infrastructure.Repositories;

public class RFQRepository : IRFQRepository
{
    private readonly SupplySphereDbContext _context;

    public RFQRepository(SupplySphereDbContext context)
    {
        _context = context;
    }

    public async Task<List<RFQ>> GetAllAsync()
    {
        return await _context.RFQs.Include(x => x.Company).ToListAsync();
    }

    public async Task<RFQ?> GetByIdAsync(int id)
    {
        return await _context.RFQs.Include(x => x.Company).FirstOrDefaultAsync(x => x.RFQId == id);
    }

    public async Task<RFQ> CreateAsync(RFQ rfq)
    {
        _context.RFQs.Add(rfq);
        await _context.SaveChangesAsync();
        return rfq;
    }

    public async Task<RFQ?> UpdateAsync(RFQ rfq)
    {
        var existing = await _context.RFQs.FindAsync(rfq.RFQId);
        if (existing == null)
            return null;
        existing.RFQNumber = rfq.RFQNumber;
        existing.Title = rfq.Title;
        existing.Description = rfq.Description;
        existing.Budget = rfq.Budget;
        existing.DueDate = rfq.DueDate;
        existing.Status = rfq.Status;
        existing.CompanyId = rfq.CompanyId;
        existing.AwardedVendorId = rfq.AwardedVendorId;
        existing.AwardedQuotationId = rfq.AwardedQuotationId;
        existing.AwardStatus = rfq.AwardStatus;
        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var rfq = await _context.RFQs.FindAsync(id);
        if (rfq == null)
            return false;
        _context.RFQs.Remove(rfq);
        await _context.SaveChangesAsync();
        return true;
    }
}
