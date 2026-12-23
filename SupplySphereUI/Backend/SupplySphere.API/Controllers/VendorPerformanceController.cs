using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.Interfaces;
using System.Text.Json;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VendorPerformanceController : ControllerBase
{
    private readonly IVendorService _vendorService;
    private readonly IRFQService _rfqService;
    private readonly IQuotationService _quotationService;
    private readonly IPurchaseOrderService _purchaseOrderService;
    private readonly IPythonAIService _pythonAIService;

    public VendorPerformanceController(
        IVendorService vendorService,
        IRFQService rfqService,
        IQuotationService quotationService,
        IPurchaseOrderService purchaseOrderService,
        IPythonAIService pythonAIService)
    {
        _vendorService = vendorService;
        _rfqService = rfqService;
        _quotationService = quotationService;
        _purchaseOrderService = purchaseOrderService;
        _pythonAIService = pythonAIService;
    }

    [HttpPost("{vendorId:int}/analyze")]
    public async Task<IActionResult> AnalyzeVendor(
        int vendorId,
        CancellationToken cancellationToken)
    {
        var vendor = await _vendorService.GetByIdAsync(vendorId);

        if (vendor == null)
            return NotFound("Vendor not found.");

        var quotations = await _quotationService.GetAllAsync();
        var rfqs = await _rfqService.GetAllAsync();
        var purchaseOrders =
            await _purchaseOrderService.GetAllAsync();

        var vendorQuotations = quotations
            .Where(q => q.VendorId == vendorId)
            .ToList();

        var participatedRFQIds = vendorQuotations
            .Select(q => q.RFQId)
            .Distinct()
            .ToHashSet();

        var awardedRFQs = rfqs
            .Count(r =>
                r.AwardedVendorId == vendorId &&
                participatedRFQIds.Contains(r.RFQId)
            );

        var vendorPurchaseOrders = purchaseOrders
            .Count(po => po.VendorId == vendorId);

        var totalQuotationAmount = vendorQuotations
            .Sum(q => q.Amount);

        var pythonRequest = new
        {
            vendor_id = vendor.VendorId,
            vendor_name = vendor.VendorName,

            total_quotations = vendorQuotations.Count,

            total_rfqs_participated =
                participatedRFQIds.Count,

            total_contracts_awarded = awardedRFQs,

            total_purchase_orders =
                vendorPurchaseOrders,

            total_quotation_amount =
                totalQuotationAmount
        };

        try
        {
            var result = await _pythonAIService
                .AnalyzeVendorPerformanceAsync(
                    pythonRequest,
                    cancellationToken
                );

            using var document = JsonDocument.Parse(result);

            return Ok(document.RootElement.Clone());
        }
        catch (HttpRequestException)
        {
            return StatusCode(
                502,
                "Python vendor analysis service is unavailable."
            );
        }
        catch (TaskCanceledException)
            when (!cancellationToken.IsCancellationRequested)
        {
            return StatusCode(
                504,
                "Python vendor analysis request timed out."
            );
        }
        catch (JsonException)
        {
            return StatusCode(
                502,
                "Python vendor analysis returned invalid JSON."
            );
        }
    }
}