using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.Interfaces;
using SupplySphere.Core.Entities;
using SupplySphere.Application.DTOs;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RFQsController : ControllerBase
{
    private readonly IRFQService _service;
    private readonly IQuotationService _quotationService;
    private readonly IPurchaseOrderService _purchaseOrderService;

    public RFQsController(IRFQService service, IPurchaseOrderService purchaseOrderService, IQuotationService quotationService)
    {
        _service = service;
        _purchaseOrderService = purchaseOrderService;
        _quotationService = quotationService;
    }

    [HttpGet]
    public async Task<ActionResult<List<RFQ>>> GetAll()
    {
        return Ok(await _service.GetAllAsync());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RFQ>> GetById(int id)
    {
        var rfq = await _service.GetByIdAsync(id);

        if (rfq == null)
            return NotFound();

        return Ok(rfq);
    }

    [HttpPost]
    public async Task<ActionResult<RFQ>> Create(RFQ rfq)
    {
        var created = await _service.CreateAsync(rfq);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.RFQId },
            created);
    }

    [HttpPost("{id}/award-vendor")]
    public async Task<ActionResult<RFQ>> AwardVendor(int id, AwardVendorDto awardVendor)
    {
        var rfq = await _service.GetByIdAsync(id);
        if (rfq == null)
        {
            return NotFound("RFQ not found.");
        }
        
        if (rfq.Status == "Awarded")
        {
            return BadRequest("RFQ already awarded.");
        }
        
        var purchaseOrderExists = await _purchaseOrderService.ExistsForRFQAsync(id);

        if (purchaseOrderExists)
        {
            return Conflict("A Purchase Order already exists for this RFQ.");
        }    
        
        if (awardVendor.VendorId <= 0 || awardVendor.QuotationId <= 0)
        {
            return BadRequest("A valid vendor and quotation are required.");
        }
        
        var winningQuotation = await _quotationService.GetByIdAsync(awardVendor.QuotationId);

        if (winningQuotation == null)
        {
            return NotFound("Winning quotation not found.");
        }

        if (winningQuotation.RFQId != id)
        {
            return BadRequest("The selected quotation does not belong to this RFQ.");
        }

        if (winningQuotation.VendorId != awardVendor.VendorId)
        {
            return BadRequest("The quotation does not belong to the selected vendor.");
        }

        rfq.AwardedVendorId = awardVendor.VendorId;
        rfq.AwardedQuotationId = awardVendor.QuotationId;
        rfq.AwardStatus = "Awarded";
        rfq.Status = "Awarded";

        var updated = await _service.UpdateAsync(id, rfq);

        if (updated == null)
        {
            return NotFound("RFQ could not be updated.");
        }
        
        var purchaseOrder = new PurchaseOrder
        {
            PONumber = $"PO-{DateTime.UtcNow.Ticks}",
            RFQId = rfq.RFQId,
            VendorId = awardVendor.VendorId,
            Amount = winningQuotation.Amount,
            CreatedDate = DateTime.UtcNow,
            Status = "Approved"
        };
        await _purchaseOrderService.CreateAsync(purchaseOrder);
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);

        if (!deleted)
            return NotFound();

        return NoContent();
    }
}