using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SupplySphere.Application.DTOs;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Infrastructure.Data;
using System.Text.Json;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InventoryController : ControllerBase
{
    private readonly IInventoryService _service;
    private readonly SupplySphereDbContext _context;
    private readonly IPythonAIService _pythonAIService;

    public InventoryController(IInventoryService service, SupplySphereDbContext context, IPythonAIService pythonAIService)
    {
        _service = service;
        _context = context;
        _pythonAIService = pythonAIService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var inventories = await _service.GetAllAsync();

        return Ok(inventories);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var inventory = await _service.GetByIdAsync(id);

        if (inventory == null)
            return NotFound("Inventory record not found.");

        return Ok(inventory);
    }

    [HttpPost]
    public async Task<IActionResult> Create(InventoryDto dto)
    {
        if (dto.QuantityReserved > dto.QuantityAvailable)
        {
            return BadRequest("Reserved quantity cannot exceed available quantity.");
        }

        var product = await _context.Products.FindAsync(dto.ProductId);

        if (product == null || !product.IsActive)
        {
            return BadRequest("An active product is required.");
        }

        var warehouse = await _context.Warehouses.FindAsync(dto.WarehouseId);

        if (warehouse == null || !warehouse.IsActive)
        {
            return BadRequest("An active warehouse is required.");
        }

        var existing = await _service
            .GetByProductAndWarehouseAsync(
                dto.ProductId,
                dto.WarehouseId
            );

        if (existing != null)
        {
            return Conflict("Inventory already exists for this product and warehouse.");
        }

        var inventory = new Inventory
        {
            ProductId = dto.ProductId,
            WarehouseId = dto.WarehouseId,
            QuantityAvailable = dto.QuantityAvailable,
            QuantityReserved = dto.QuantityReserved
        };

        try
        {
            var created = await _service.CreateAsync(inventory);

            return CreatedAtAction(
                nameof(GetById),
                new { id = created.InventoryId },
                created
            );
        }
        catch (DbUpdateException)
        {
            return Conflict(
                "Unable to create inventory. Check whether the product and warehouse combination already exists."
            );
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, InventoryDto dto)
    {
        var existing = await _service.GetByIdAsync(id);

        if (existing == null)
            return NotFound("Inventory record not found.");

        if (dto.ProductId != existing.ProductId || dto.WarehouseId != existing.WarehouseId)
        {
            return BadRequest(
                "Product and warehouse cannot be changed for an existing inventory record."
            );
        }

        if (dto.QuantityReserved > dto.QuantityAvailable)
        {
            return BadRequest(
                "Reserved quantity cannot exceed available quantity."
            );
        }

        var inventory = new Inventory
        {
            QuantityAvailable = dto.QuantityAvailable,
            QuantityReserved = dto.QuantityReserved
        };

        var updated = await _service.UpdateAsync(id, inventory);

        return Ok(updated);
    }

    [HttpPost("{id:int}/analyze")]
    public async Task<IActionResult> AnalyzeInventory(int id, CancellationToken cancellationToken)
    {
        var inventory = await _service.GetByIdAsync(id);

        if (inventory == null)
        {
            return NotFound("Inventory record not found.");
        }

        if (inventory.Product == null || inventory.Warehouse == null)
        {
            return BadRequest("Product or warehouse information is missing.");
        }

        var request = new
        {
            inventory_id = inventory.InventoryId,
            product_id = inventory.ProductId,
            product_name = inventory.Product.ProductName,
            warehouse_id = inventory.WarehouseId,
            warehouse_name = inventory.Warehouse.WarehouseName,
            quantity_available = inventory.QuantityAvailable,
            quantity_reserved = inventory.QuantityReserved,
            reorder_level = inventory.Product.ReorderLevel
        };

        try
        {
            var result = await _pythonAIService
                .AnalyzeInventoryAsync(request, cancellationToken);

            using var document = JsonDocument.Parse(result);

            return Ok(document.RootElement.Clone());
        }
        catch (HttpRequestException)
        {
            return StatusCode(502, "Python inventory analysis service returned an error.");
        }
        catch (TaskCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            return StatusCode(504, "Python inventory analysis request timed out.");
        }
        catch (JsonException)
        {
            return StatusCode(502, "Python inventory analysis returned invalid JSON.");
        }
    }
}