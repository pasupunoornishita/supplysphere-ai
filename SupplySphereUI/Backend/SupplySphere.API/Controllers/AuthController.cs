using Microsoft.AspNetCore.Mvc;
using SupplySphere.Application.Services;

namespace SupplySphere.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly JwtService _jwtService;

    public AuthController(JwtService jwtService)
    {
        _jwtService = jwtService;
    }

    [HttpPost("login")]
    public IActionResult Login()
    {
        var token = _jwtService.GenerateToken(1, "admin@supplysphere.com", "SuperAdmin");

        return Ok(new
        {
            Token = token
        });
    }
}