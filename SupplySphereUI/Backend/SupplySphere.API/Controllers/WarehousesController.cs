using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.DTOs;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WarehousesController : ControllerBase
{
    private readonly IWarehouseService _service;
    private readonly SupplySphereDbContext _context;

    public WarehousesController(IWarehouseService service, SupplySphereDbContext context)
    {
        _service = service;
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var warehouses = await _service.GetAllAsync();

        return Ok(warehouses);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var warehouse = await _service.GetByIdAsync(id);

        if (warehouse == null)
        {
            return NotFound("Warehouse not found.");
        }

        return Ok(warehouse);
    }

    [HttpPost]
    public async Task<IActionResult> Create(WarehouseDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.WarehouseName) ||
            string.IsNullOrWhiteSpace(dto.Location))
        {
            return BadRequest("Warehouse name and location are required.");
        }

        var companyExists = await _context.Companies
            .AnyAsync(c => c.CompanyId == dto.CompanyId);

        if (!companyExists)
        {
            return BadRequest("The specified company does not exist.");
        }

        var warehouse = new Warehouse
        {
            WarehouseName = dto.WarehouseName.Trim(),
            Location = dto.Location.Trim(),
            CompanyId = dto.CompanyId,
            IsActive = dto.IsActive
        };

        var created = await _service.CreateAsync(warehouse);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.WarehouseId },
            created
        );
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, WarehouseDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.WarehouseName) ||
            string.IsNullOrWhiteSpace(dto.Location))
        {
            return BadRequest("Warehouse name and location are required.");
        }

        var companyExists = await _context.Companies
            .AnyAsync(c => c.CompanyId == dto.CompanyId);

        if (!companyExists)
        {
            return BadRequest("The specified company does not exist.");
        }

        var warehouse = new Warehouse
        {
            WarehouseName = dto.WarehouseName.Trim(),
            Location = dto.Location.Trim(),
            CompanyId = dto.CompanyId,
            IsActive = dto.IsActive
        };

        var updated = await _service.UpdateAsync(id, warehouse);

        if (updated == null)
        {
            return NotFound("Warehouse not found.");
        }

        return Ok(updated);
    }
}