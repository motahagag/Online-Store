using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/subscribers")]
public class SubscribersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    public SubscribersController(AppDbContext db, ActivityLogger log) { _db = db; _log = log; }

    // الاشتراك في النشرة: لازم تسجيل دخول، والإيميل بيتاخد من الحساب. لو مشترك قبل كده بنرد بنجاح من غير تكرار.
    [HttpPost]
    [Authorize]
    [EnableRateLimiting("contact")]
    public async Task<IActionResult> Subscribe(SubscribeRequest req)
    {
        var email = (User.FindFirstValue(ClaimTypes.Email) ?? req.Email).Trim().ToLowerInvariant();
        if (!await _db.Subscribers.AnyAsync(s => s.Email == email))
        {
            _db.Subscribers.Add(new Subscriber { Email = email });
            await _db.SaveChangesAsync();
            await _log.LogAsync("subscriber.new", email, null, email);
        }
        return Ok(new { message = "تم الاشتراك" });
    }

    [HttpGet]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<IEnumerable<SubscriberDto>>> All()
    {
        var subs = await _db.Subscribers.AsNoTracking().OrderByDescending(s => s.CreatedAt).ToListAsync();
        // لو المشترك عنده حساب في الموقع بنعرض اسمه
        var emails = subs.Select(s => s.Email).ToList();
        var names = await _db.Users.AsNoTracking().Where(u => emails.Contains(u.Email)).ToDictionaryAsync(u => u.Email, u => u.Name);
        return Ok(subs.Select(s => new SubscriberDto(s.Id, s.Email, names.GetValueOrDefault(s.Email), s.CreatedAt)));
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id)
    {
        var s = await _db.Subscribers.FindAsync(id);
        if (s is null) return NotFound(new { message = "المشترك مش موجود" });
        _db.Subscribers.Remove(s);
        await _db.SaveChangesAsync();
        await _log.LogAsync("subscriber.delete", s.Email);
        return NoContent();
    }
}
