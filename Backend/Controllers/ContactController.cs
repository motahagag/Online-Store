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
[Route("api/contact")]
public class ContactController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    private readonly EmailSender _email;
    public ContactController(AppDbContext db, ActivityLogger log, EmailSender email) { _db = db; _log = log; _email = email; }

    private static ContactMessageDto ToDto(ContactMessage m) =>
        new(m.Id, m.Name, m.Email, m.Subject, m.Message, m.IsRead, m.CreatedAt);

    // لازم تسجيل دخول. الإيميل بيتاخد من الحساب (مش من الفورم) عشان الأدمن يعرف مين اللي بعت بجد.
    // وعليه حد معدّل عشان السبام.
    [HttpPost]
    [Authorize]
    [EnableRateLimiting("contact")]
    public async Task<IActionResult> Send(ContactRequest req)
    {
        var accountEmail = User.FindFirstValue(ClaimTypes.Email) ?? req.Email.Trim();
        _db.ContactMessages.Add(new ContactMessage
        {
            Name = req.Name.Trim(),
            Email = accountEmail,
            Subject = req.Subject?.Trim() ?? "",
            Message = req.Message.Trim(),
        });
        await _db.SaveChangesAsync();
        await _log.LogAsync("contact.new", $"رسالة جديدة من {accountEmail}");
        _email.NotifyAdmin("رسالة جديدة من الموقع", $"من: {req.Name.Trim()} <{accountEmail}>\nالموضوع: {req.Subject?.Trim()}\n\n{req.Message.Trim()}");
        return Ok(new { message = "تم الإرسال" });
    }

    [HttpGet]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<IEnumerable<ContactMessageDto>>> All()
    {
        var list = await _db.ContactMessages.AsNoTracking().OrderByDescending(m => m.CreatedAt).Take(500).ToListAsync();
        return Ok(list.Select(ToDto));
    }

    [HttpPut("{id:int}/read")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> MarkRead(int id, [FromQuery] bool read = true)
    {
        var m = await _db.ContactMessages.FindAsync(id);
        if (m is null) return NotFound(new { message = "الرسالة مش موجودة" });
        m.IsRead = read;
        await _db.SaveChangesAsync();
        return Ok(ToDto(m));
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id)
    {
        var m = await _db.ContactMessages.FindAsync(id);
        if (m is null) return NotFound(new { message = "الرسالة مش موجودة" });
        _db.ContactMessages.Remove(m);
        await _db.SaveChangesAsync();
        await _log.LogAsync("contact.delete", $"رسالة #{id}");
        return NoContent();
    }
}
