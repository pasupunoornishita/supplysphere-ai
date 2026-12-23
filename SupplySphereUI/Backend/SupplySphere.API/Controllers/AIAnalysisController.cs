using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.Interfaces;
using System.Text.Json;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AIAnalysisController : ControllerBase
{
    private readonly IRFQService _rfqService;
    private readonly IQuotationService _quotationService;
    private readonly IPythonAIService _pythonAIService;

    public AIAnalysisController(
        IRFQService rfqService,
        IQuotationService quotationService,
        IPythonAIService pythonAIService)
    {
        _rfqService = rfqService;
        _quotationService = quotationService;
        _pythonAIService = pythonAIService;
    }

    [HttpPost("rfq/{rfqId:int}")]
    public async Task<IActionResult> AnalyzeRFQ(
        int rfqId,
        CancellationToken cancellationToken)
    {
        // Step 1: Retrieve RFQ from SQL Server
        var rfq = await _rfqService.GetByIdAsync(rfqId);

        if (rfq == null)
        {
            return NotFound("RFQ not found.");
        }

        if (rfq.Budget <= 0)
        {
            return BadRequest(
                "RFQ budget must be greater than zero."
            );
        }

        // Step 2: Retrieve quotations with vendor details
        var quotations = await _quotationService.GetAllAsync();

        // Step 3: Filter quotations belonging to this RFQ
        var rfqQuotations = quotations
            .Where(q => q.RFQId == rfqId)
            .Where(q => q.Amount > 0)
            .Where(q => q.Vendor != null)
            .Where(q => q.Vendor!.IsActive)
            .Where(q =>
                q.Status.Equals(
                    "Submitted",
                    StringComparison.OrdinalIgnoreCase
                )
            )
            .ToList();

        if (rfqQuotations.Count == 0)
        {
            return BadRequest(
                "No eligible submitted quotations found for this RFQ."
            );
        }

        // Step 4: Prepare request for Python
        var pythonRequest = new
        {
            rfq_id = rfq.RFQId,
            rfq_number = rfq.RFQNumber,
            budget = rfq.Budget,

            quotations = rfqQuotations.Select(q => new
            {
                vendor_id = q.VendorId,
                vendor_name = q.Vendor!.VendorName,
                quotation_id = q.QuotationId,
                quoted_amount = q.Amount
            }).ToList()
        };

        try
        {
            // Step 5: Send real quotation data to Python
            var result = await _pythonAIService
                .AnalyzeQuotationsAsync(
                    pythonRequest,
                    cancellationToken
                );

            // Step 6: Return Python analysis result
            using var document = JsonDocument.Parse(result);

            return Ok(document.RootElement.Clone());
        }
        catch (HttpRequestException)
        {
            return StatusCode(
                502,
                "Python AI service is unavailable or returned an error."
            );
        }
        catch (TaskCanceledException)
            when (!cancellationToken.IsCancellationRequested)
        {
            return StatusCode(
                504,
                "Python AI service request timed out."
            );
        }
        catch (JsonException)
        {
            return StatusCode(
                502,
                "Python AI service returned invalid JSON."
            );
        }
    }
}