using System.Globalization;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/reports")]
[Authorize(Roles = Roles.Admin)]
public class ReportsController : ControllerBase
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    public ReportsController(AppDbContext db, ActivityLogger log) { _db = db; _log = log; }

    // ---------- تقرير المبيعات ----------
    [HttpGet("sales")]
    public async Task<IActionResult> Sales([FromQuery] int days = 30)
    {
        days = Math.Clamp(days, 1, 365);
        var since = DateTime.UtcNow.Date.AddDays(-(days - 1));
        // التجميع في الذاكرة (SQLite مبيدعمش Sum على decimal)
        var orders = await _db.Orders.AsNoTracking().Include(o => o.Items)
            .Where(o => o.CreatedAt >= since && o.Status != OrderStatus.Cancelled).ToListAsync();

        var byDay = Enumerable.Range(0, days).Select(i => since.AddDays(i)).Select(d =>
        {
            var day = orders.Where(o => o.CreatedAt.Date == d).ToList();
            return new { date = d.ToString("yyyy-MM-dd"), orders = day.Count, revenue = day.Sum(o => o.Total) };
        }).ToList();

        var top = orders.SelectMany(o => o.Items)
            .GroupBy(i => new { i.ProductId, i.Name })
            .Select(g => new { name = g.Key.Name, quantity = g.Sum(i => i.Quantity), revenue = g.Sum(i => i.UnitPrice * i.Quantity) })
            .OrderByDescending(x => x.revenue).Take(10).ToList();

        var allStatuses = await _db.Orders.AsNoTracking().Select(o => o.Status).ToListAsync();
        var byStatus = allStatuses.GroupBy(s => s).Select(g => new { status = g.Key, count = g.Count() }).ToList();

        return Ok(new
        {
            days,
            totalRevenue = orders.Sum(o => o.Total),
            totalOrders = orders.Count,
            averageOrder = orders.Count == 0 ? 0 : Math.Round(orders.Sum(o => o.Total) / orders.Count, 2),
            byDay, topProducts = top, byStatus,
        });
    }

    // ---------- الزوار ----------
    [HttpGet("visits")]
    public async Task<IActionResult> Visits([FromQuery] int days = 30)
    {
        days = Math.Clamp(days, 1, 90);
        var today = DateTime.UtcNow.Date;
        var since = today.AddDays(-(days - 1));
        var rows = await _db.Visits.AsNoTracking().Where(v => v.Day >= since).ToListAsync();

        int Unique(DateTime start) => rows.Where(r => r.Day >= start).Select(r => r.VisitorId).Distinct().Count();

        var byDay = Enumerable.Range(0, days).Select(i => since.AddDays(i)).Select(d =>
        {
            var day = rows.Where(r => r.Day == d).ToList();
            return new { date = d.ToString("yyyy-MM-dd"), visitors = day.Count, views = day.Sum(r => r.Views) };
        }).ToList();

        return Ok(new
        {
            today = new { visitors = rows.Count(r => r.Day == today), views = rows.Where(r => r.Day == today).Sum(r => r.Views) },
            last7 = Unique(today.AddDays(-6)),
            last30 = Unique(today.AddDays(-29)),
            totalVisitors = await _db.Visits.Select(v => v.VisitorId).Distinct().CountAsync(),
            totalViews = (await _db.Visits.Select(v => v.Views).ToListAsync()).Sum(),
            byDay,
        });
    }

    // ---------- تقرير المخزون ----------
    [HttpGet("inventory")]
    public async Task<IActionResult> Inventory([FromQuery] int threshold = 5)
    {
        threshold = Math.Clamp(threshold, 0, 1000);
        var products = await _db.Products.AsNoTracking().OrderBy(p => p.Stock).ToListAsync();
        object Map(Product p) => new { p.Id, p.Name, p.Category, p.Stock, p.Price };
        return Ok(new
        {
            threshold,
            totalProducts = products.Count,
            outOfStock = products.Where(p => p.Stock <= 0).Select(Map),
            lowStock = products.Where(p => p.Stock > 0 && p.Stock <= threshold).Select(Map),
            stockValue = products.Sum(p => p.Price * p.Stock),
        });
    }

    // ---------- تقرير العملاء ----------
    [HttpGet("customers")]
    public async Task<IActionResult> Customers()
    {
        var users = await _db.Users.AsNoTracking().Where(u => u.Role == Roles.Customer).ToListAsync();
        var orders = await _db.Orders.AsNoTracking().Where(o => o.Status != OrderStatus.Cancelled).ToListAsync();

        var newByMonth = users.GroupBy(u => u.CreatedAt.ToString("yyyy-MM")).OrderBy(g => g.Key)
            .TakeLast(12).Select(g => new { month = g.Key, count = g.Count() }).ToList();

        var top = orders.GroupBy(o => o.UserId).Select(g =>
        {
            var u = users.FirstOrDefault(x => x.Id == g.Key);
            return new { name = u?.Name ?? "", email = u?.Email ?? "", orders = g.Count(), spent = g.Sum(o => o.Total) };
        }).Where(x => x.email != "").OrderByDescending(x => x.spent).Take(10).ToList();

        return Ok(new
        {
            totalCustomers = users.Count,
            withOrders = orders.Select(o => o.UserId).Distinct().Count(),
            newByMonth, topBuyers = top,
        });
    }

    // ---------- المفضلة والسلات ----------
    [HttpGet("shopper-activity")]
    public async Task<IActionResult> ShopperActivity()
    {
        var states = await _db.UserStates.AsNoTracking().ToListAsync();
        var users = await _db.Users.AsNoTracking().ToDictionaryAsync(u => u.Id);

        List<StateItem> Parse(string json)
        {
            try { return JsonSerializer.Deserialize<List<StateItem>>(json, Json) ?? new(); }
            catch (JsonException) { return new(); }
        }

        var favs = states.SelectMany(s => Parse(s.FavoritesJson)).ToList();
        var topFavorites = favs.GroupBy(i => i.Name).Select(g => new { name = g.Key, count = g.Count() })
            .OrderByDescending(x => x.count).Take(10).ToList();

        var carts = states.Select(s =>
        {
            var items = Parse(s.CartJson);
            users.TryGetValue(s.UserId, out var u);
            return new
            {
                user = u?.Name ?? "", email = u?.Email ?? "", updatedAt = s.UpdatedAt,
                itemsCount = items.Sum(i => i.Quantity ?? 1),
                total = items.Sum(i => i.Price * (i.Quantity ?? 1)),
                items = items.Select(i => new { i.Name, quantity = i.Quantity ?? 1, i.Price }),
            };
        }).Where(c => c.itemsCount > 0).OrderByDescending(c => c.updatedAt).ToList();

        var favoritesByUser = states.Select(s =>
        {
            users.TryGetValue(s.UserId, out var u);
            return new { user = u?.Name ?? "", email = u?.Email ?? "", items = Parse(s.FavoritesJson).Select(i => i.Name) };
        }).Where(x => x.items.Any()).ToList();

        return Ok(new { topFavorites, favoritesByUser, carts });
    }

    // ---------- تصدير CSV (بيفتح في Excel) ----------
    [HttpGet("export/{kind}")]
    public async Task<IActionResult> Export(string kind)
    {
        var sb = new StringBuilder();
        switch (kind)
        {
            case "orders":
                Row(sb, "Order #", "Date", "Customer", "Email", "Phone", "City", "Status", "Subtotal", "Shipping", "Tax", "Total", "Items");
                var orders = await _db.Orders.AsNoTracking().Include(o => o.Items).Include(o => o.User).OrderByDescending(o => o.CreatedAt).ToListAsync();
                foreach (var o in orders)
                    Row(sb, o.Id, o.CreatedAt.ToString("yyyy-MM-dd HH:mm"), o.User?.Name, o.ShipEmail, o.ShipPhone, o.ShipCity, o.Status,
                        o.Subtotal, o.Shipping, o.Tax, o.Total, string.Join(" | ", o.Items.Select(i => $"{i.Name} x{i.Quantity}")));
                break;
            case "customers":
                Row(sb, "Name", "Email", "Role", "Joined", "Orders", "Total spent");
                var users = await _db.Users.AsNoTracking().OrderBy(u => u.Id).ToListAsync();
                var spent = (await _db.Orders.AsNoTracking().Where(o => o.Status != OrderStatus.Cancelled).ToListAsync())
                    .GroupBy(o => o.UserId).ToDictionary(g => g.Key, g => (g.Count(), g.Sum(o => o.Total)));
                foreach (var u in users)
                {
                    var (cnt, sum) = spent.GetValueOrDefault(u.Id);
                    Row(sb, u.Name, u.Email, u.Role, u.CreatedAt.ToString("yyyy-MM-dd"), cnt, sum);
                }
                break;
            case "subscribers":
                Row(sb, "Email", "Name (if registered)", "Subscribed at");
                var subs = await _db.Subscribers.AsNoTracking().OrderByDescending(x => x.CreatedAt).ToListAsync();
                var subEmails = subs.Select(x => x.Email).ToList();
                var subNames = await _db.Users.AsNoTracking().Where(u => subEmails.Contains(u.Email)).ToDictionaryAsync(u => u.Email, u => u.Name);
                foreach (var x in subs)
                    Row(sb, x.Email, subNames.GetValueOrDefault(x.Email), x.CreatedAt.ToString("yyyy-MM-dd HH:mm"));
                break;
            case "products":
                Row(sb, "Id", "Name", "Category", "Price", "Stock");
                foreach (var p in await _db.Products.AsNoTracking().OrderBy(p => p.Id).ToListAsync())
                    Row(sb, p.Id, p.Name, p.Category, p.Price, p.Stock);
                break;
            default:
                return NotFound(new { message = "نوع التقرير مش موجود" });
        }
        await _log.LogAsync("report.export", kind);
        // BOM عشان Excel يقرا العربي صح
        var bytes = new UTF8Encoding(true).GetPreamble().Concat(Encoding.UTF8.GetBytes(sb.ToString())).ToArray();
        return File(bytes, "text/csv; charset=utf-8", $"{kind}-{DateTime.UtcNow:yyyyMMdd}.csv");
    }

    private static void Row(StringBuilder sb, params object?[] cells) =>
        sb.AppendLine(string.Join(",", cells.Select(Cell)));

    // حماية من CSV injection: خلايا بتبدأ بـ = + - @ بتتحوّل لنص عادي في Excel
    private static string Cell(object? v)
    {
        var s = v switch
        {
            null => "",
            decimal d => d.ToString("0.00", CultureInfo.InvariantCulture),
            IFormattable f => f.ToString(null, CultureInfo.InvariantCulture),
            _ => v.ToString() ?? "",
        };
        if (s.Length > 0 && "=+-@\t\r".Contains(s[0]) && !decimal.TryParse(s, NumberStyles.Number, CultureInfo.InvariantCulture, out _))
            s = "'" + s;
        return "\"" + s.Replace("\"", "\"\"") + "\"";
    }
}
