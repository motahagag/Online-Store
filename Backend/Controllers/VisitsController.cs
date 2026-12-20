using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/visits")]
public class VisitsController : ControllerBase
{
    private readonly AppDbContext _db;
    public VisitsController(AppDbContext db) => _db = db;

    // تسجيل زيارة: عام. الزائر = معرّف عشوائي (GUID) من المتصفح، مفيش IP ولا بيانات شخصية بتتخزن.
    [HttpPost]
    [EnableRateLimiting("visits")]
    public async Task<IActionResult> Track(VisitRequest req)
    {
        if (!Guid.TryParse(req.VisitorId, out var vid)) return BadRequest(new { message = "invalid" });
        var id = vid.ToString("D");
        var today = DateTime.UtcNow.Date;

        for (var attempt = 0; attempt < 2; attempt++)
        {
            var row = await _db.Visits.FirstOrDefaultAsync(v => v.Day == today && v.VisitorId == id);
            if (row is null) _db.Visits.Add(new Visit { Day = today, VisitorId = id, Views = 1 });
            else row.Views++;
            try
            {
                await _db.SaveChangesAsync();
                break;
            }
            catch (DbUpdateException)
            {
                // طلبين متزامنين لنفس الزائر: نمسح التغيير ونحاول تاني مرة
                _db.ChangeTracker.Clear();
            }
        }
        return NoContent();
    }
}
