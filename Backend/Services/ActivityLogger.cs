using System.Security.Claims;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Services;

// بيسجّل أي حاجة مهمة (دخول، أوردر، تعديل منتج...) في جدول ActivityLogs عشان الأدمن يراجعها
public class ActivityLogger
{
    private readonly AppDbContext _db;
    private readonly IHttpContextAccessor _http;

    public ActivityLogger(AppDbContext db, IHttpContextAccessor http)
    {
        _db = db;
        _http = http;
    }

    public async Task LogAsync(string action, string details = "", int? userId = null, string? email = null)
    {
        var user = _http.HttpContext?.User;
        if (userId is null && int.TryParse(user?.FindFirstValue(ClaimTypes.NameIdentifier), out var uid)) userId = uid;
        email ??= user?.FindFirstValue(ClaimTypes.Email) ?? "";
        if (details.Length > 500) details = details[..500];
        _db.ActivityLogs.Add(new ActivityLog { UserId = userId, UserEmail = email, Action = action, Details = details });
        try { await _db.SaveChangesAsync(); }
        catch { /* السجل مينفعش يوقّع العملية الأساسية */ }
    }
}
