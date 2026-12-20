using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Controllers;

// المفضلة والسلة بتتحفظ على حساب المستخدم (مش على المتصفح بس)
[ApiController]
[Route("api/me/state")]
[Authorize]
public class MeController : ControllerBase
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    private readonly AppDbContext _db;
    public MeController(AppDbContext db) => _db = db;

    private int Uid => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var s = await _db.UserStates.FindAsync(Uid);
        return Ok(new
        {
            favorites = JsonSerializer.Deserialize<JsonElement>(s?.FavoritesJson ?? "[]"),
            cart = JsonSerializer.Deserialize<JsonElement>(s?.CartJson ?? "[]"),
        });
    }

    [HttpPut]
    public async Task<IActionResult> Put(UserStateRequest req)
    {
        var s = await _db.UserStates.FindAsync(Uid);
        if (s is null)
        {
            s = new UserState { UserId = Uid };
            _db.UserStates.Add(s);
        }
        // بنخزّن الحقول المتوقعة بس (الاسم مقصوص) ومفيش HTML بيتنفّذ لأن الفرونت بيعرضها كنص
        static List<StateItem> Clean(List<StateItem>? l) => (l ?? new())
            .Select(i => i with { Name = i.Name.Length > 200 ? i.Name[..200] : i.Name,
                                  Quantity = i.Quantity is null ? null : Math.Clamp(i.Quantity.Value, 1, 99) })
            .ToList();
        s.FavoritesJson = JsonSerializer.Serialize(Clean(req.Favorites), Json);
        s.CartJson = JsonSerializer.Serialize(Clean(req.Cart), Json);
        s.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
