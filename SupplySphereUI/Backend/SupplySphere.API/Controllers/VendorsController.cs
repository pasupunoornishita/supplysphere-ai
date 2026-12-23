using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.DTOs;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class VendorsController : ControllerBase
{
    private readonly SupplySphereDbContext _context;

    public VendorsController(SupplySphereDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Vendor>>> GetVendors()
    {
        return await _context.Vendors.ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Vendor>> GetVendor(int id)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null)
        {
            return NotFound();
        }

        return vendor;
    }

    [HttpPost]
    public async Task<ActionResult<Vendor>> CreateVendor(VendorDto dto)
    {
        var vendor = new Vendor
        {
            VendorName = dto.VendorName,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address,
            CompanyId = dto.CompanyId,
            IsActive = dto.IsActive
        };

        _context.Vendors.Add(vendor);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetVendor),
            new { id = vendor.VendorId },
            vendor
        );
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateVendor(int id, VendorDto dto)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null)
        {
            return NotFound();
        }

        vendor.VendorName = dto.VendorName;
        vendor.Email = dto.Email;
        vendor.Phone = dto.Phone;
        vendor.Address = dto.Address;
        vendor.CompanyId = dto.CompanyId;
        vendor.IsActive = dto.IsActive;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteVendor(int id)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null)
        {
            return NotFound();
        }

        _context.Vendors.Remove(vendor);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}