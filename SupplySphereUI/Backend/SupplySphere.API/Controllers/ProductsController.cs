using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.DTOs;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _service;

    public ProductsController(IProductService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        return Ok(await _service.GetAllAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var product = await _service.GetByIdAsync(id);

        if (product == null)
            return NotFound("Product not found.");

        return Ok(product);
    }

    [HttpPost]
    public async Task<IActionResult> Create(ProductDto dto)
    {
        var sku = dto.SKU.Trim().ToUpperInvariant();

        if (await _service.SKUExistsAsync(sku))
        {
            return Conflict("Product SKU already exists.");
        }

        var product = new Product
        {
            ProductName = dto.ProductName.Trim(),
            SKU = sku,
            Description = dto.Description,
            UnitOfMeasure = dto.UnitOfMeasure,
            ReorderLevel = dto.ReorderLevel,
            IsActive = dto.IsActive
        };

        var created = await _service.CreateAsync(product);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.ProductId },
            created
        );
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, ProductDto dto)
    {
        var sku = dto.SKU.Trim().ToUpperInvariant();

        if (await _service.SKUExistsAsync(sku, id))
        {
            return Conflict("Product SKU already exists.");
        }

        var product = new Product
        {
            ProductName = dto.ProductName.Trim(),
            SKU = sku,
            Description = dto.Description,
            UnitOfMeasure = dto.UnitOfMeasure,
            ReorderLevel = dto.ReorderLevel,
            IsActive = dto.IsActive
        };

        var updated = await _service.UpdateAsync(id, product);

        if (updated == null)
            return NotFound("Product not found.");

        return Ok(updated);
    }
}