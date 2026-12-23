using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.DTOs;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CompaniesController : ControllerBase
{
    private readonly SupplySphereDbContext _context;

    public CompaniesController(SupplySphereDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var companies = await _context.Companies.ToListAsync();

        return Ok(companies);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var company = await _context.Companies.FirstOrDefaultAsync(x => x.CompanyId == id);

        if (company == null)
            return NotFound();

        return Ok(company);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CompanyCreateRequest request)
    {
        var company = new Company
        {
            CompanyName = request.CompanyName,
            Email = request.Email,
            Phone = request.Phone,
            Address = request.Address,
            IsActive = true
        };

        _context.Companies.Add(company);

        await _context.SaveChangesAsync();

        return Ok(company);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, CompanyCreateRequest request)
    {
        var company = await _context.Companies.FirstOrDefaultAsync(x => x.CompanyId == id);
        if (company == null)
        return NotFound();
            
        company.CompanyName = request.CompanyName;
        company.Email = request.Email;
        company.Phone = request.Phone;
        company.Address = request.Address;

        await _context.SaveChangesAsync();

        return Ok(company);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var company = await _context.Companies.FirstOrDefaultAsync(x => x.CompanyId == id);
        if (company == null)
        return NotFound();
        _context.Companies.Remove(company);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            Message = "Company deleted successfully"
        });
    }
}