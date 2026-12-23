using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QuotationsController : ControllerBase
{
    private readonly IQuotationService _service;

    public QuotationsController(IQuotationService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<List<Quotation>>> GetAll()
    {
        return Ok(await _service.GetAllAsync());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Quotation>> GetById(int id)
    {
        var quotation = await _service.GetByIdAsync(id);
        if (quotation == null)
            return NotFound();
        return Ok(quotation);
    }

    [HttpPost]
    public async Task<ActionResult<Quotation>> Create(Quotation quotation)
    {
        var created = await _service.CreateAsync(quotation);
        return Ok(created);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Quotation>> Update(int id, Quotation quotation)
    {
        var updated = await _service.UpdateAsync(id, quotation);
        if (updated == null)
            return NotFound();
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult<bool>> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        if (!deleted)
            return NotFound();
        return NoContent();
    }
}