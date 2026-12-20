using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/activity")]
[Authorize(Roles = Roles.Admin)]
public class ActivityController : ControllerBase
{
    private readonly AppDbContext _db;
    public ActivityController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ActivityDto>>> Recent([FromQuery] int take = 200)
    {
        take = Math.Clamp(take, 1, 1000);
        var list = await _db.ActivityLogs.AsNoTracking().OrderByDescending(a => a.Id).Take(take).ToListAsync();
        return Ok(list.Select(a => new ActivityDto(a.Id, a.UserEmail, a.Action, a.Details, a.CreatedAt)));
    }
}
