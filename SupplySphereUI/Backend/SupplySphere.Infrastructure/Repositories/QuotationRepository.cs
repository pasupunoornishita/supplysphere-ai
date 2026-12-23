using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.Infrastructure.Repositories;

public class QuotationRepository : IQuotationRepository
{
    private readonly SupplySphereDbContext _context;

    public QuotationRepository(SupplySphereDbContext context)
    {
        _context = context;
    }

    public async Task<List<Quotation>> GetAllAsync()
    {
        return await _context.Quotations.Include(x => x.RFQ).Include(x => x.Vendor).ToListAsync();
    }

    public async Task<Quotation?> GetByIdAsync(int id)
    {
        return await _context.Quotations.Include(x => x.RFQ).Include(x => x.Vendor).FirstOrDefaultAsync(x => x.QuotationId == id);
    }

    public async Task<Quotation> CreateAsync(Quotation quotation)
    {
        _context.Quotations.Add(quotation);
        await _context.SaveChangesAsync();
        return quotation;
    }

    public async Task<Quotation?> UpdateAsync(int id, Quotation quotation)
    {
        var existing = await _context.Quotations.FindAsync(id);
        if (existing == null)
            return null;
        existing.Amount = quotation.Amount;
        existing.Remarks = quotation.Remarks;
        existing.SubmittedDate = quotation.SubmittedDate;
        existing.Status = quotation.Status;
        existing.RFQId = quotation.RFQId;
        existing.VendorId = quotation.VendorId;
        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var existing = await _context.Quotations.FindAsync(id);
        if (existing == null)
            return false;
        _context.Quotations.Remove(existing);
        await _context.SaveChangesAsync();
        return true;
    }
}