using System.Net.Http.Json;
using SupplySphere.Application.Interfaces;

namespace SupplySphere.Application.Services;

public class PythonAIService : IPythonAIService
{
    private readonly HttpClient _httpClient;

    public PythonAIService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<string> AnalyzeQuotationsAsync(object request, CancellationToken cancellationToken = default)
    {
        var response = await _httpClient.PostAsJsonAsync(
            "api/ai/analyze-quotations",
            request,
            cancellationToken
        );

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync(
            cancellationToken
        );
    }

    public async Task<string> AnalyzeVendorPerformanceAsync(object request, CancellationToken cancellationToken = default)
    {
        var response = await _httpClient.PostAsJsonAsync(
            "api/ai/vendor-performance",
            request,
            cancellationToken
        );

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync(cancellationToken);
    }

    public async Task<string> AnalyzeInventoryAsync(object request, CancellationToken cancellationToken = default)
    {
        var response = await _httpClient.PostAsJsonAsync(
            "api/ai/inventory-analysis",
            request,
            cancellationToken
        );

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync(
            cancellationToken
        );
    }
}