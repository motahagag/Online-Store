using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/users")]
[Authorize(Roles = Roles.Admin)]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    public UsersController(AppDbContext db, ActivityLogger log) { _db = db; _log = log; }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<UserDto>>> List()
    {
        var users = await _db.Users.AsNoTracking().OrderBy(u => u.Id).ToListAsync();
        return Ok(users.Select(AuthController.ToDto));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        if (id == int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!))
            return BadRequest(new { message = "مينفعش تمسح حسابك" });

        var user = await _db.Users.FindAsync(id);
        if (user is null) return NotFound(new { message = "اليوزر مش موجود" });
        if (await _db.Orders.AnyAsync(o => o.UserId == id))
            return Conflict(new { message = "اليوزر ده عنده أوردرات، مينفعش يتمسح" });

        _db.Users.Remove(user);
        var us = await _db.UserStates.FindAsync(id);
        if (us is not null) _db.UserStates.Remove(us);
        await _db.SaveChangesAsync();
        await _log.LogAsync("user.delete", user.Email);
        return NoContent();
    }
}
