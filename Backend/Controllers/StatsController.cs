using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/stats")]
[Authorize(Roles = Roles.Admin)]
public class StatsController : ControllerBase
{
    private readonly AppDbContext _db;
    public StatsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        // SQLite مبيدعمش Sum على decimal، فبنجمع في الذاكرة
        var totals = await _db.Orders.AsNoTracking()
            .Where(o => o.Status != OrderStatus.Cancelled)
            .Select(o => o.Total).ToListAsync();

        return Ok(new
        {
            products = await _db.Products.CountAsync(),
            orders = await _db.Orders.CountAsync(),
            users = await _db.Users.CountAsync(),
            pendingOrders = await _db.Orders.CountAsync(o => o.Status == OrderStatus.Pending),
            revenue = totals.Sum(),
        });
    }
}
