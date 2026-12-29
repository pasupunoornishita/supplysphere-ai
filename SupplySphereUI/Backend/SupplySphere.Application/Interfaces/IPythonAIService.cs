namespace SupplySphere.Application.Interfaces;

public interface IPythonAIService
{
    Task<string> AnalyzeQuotationsAsync(object request, CancellationToken cancellationToken = default);
    Task<string> AnalyzeVendorPerformanceAsync(object request, CancellationToken cancellationToken = default);
    Task<string> AnalyzeInventoryAsync(object request, CancellationToken cancellationToken = default);
}