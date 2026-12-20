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
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly TokenService _tokens;
    private readonly ActivityLogger _log;
    private readonly EmailSender _email;
    private readonly IConfiguration _config;

    public AuthController(AppDbContext db, TokenService tokens, ActivityLogger log, EmailSender email, IConfiguration config)
    {
        _db = db;
        _tokens = tokens;
        _log = log;
        _email = email;
        _config = config;
    }

    private static string Hash(string token) =>
        Convert.ToHexString(System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes(token))).ToLowerInvariant();

    private bool RequireVerification => _config.GetValue("Auth:RequireEmailVerification", false);

    private async Task SendVerificationAsync(AppUser user)
    {
        var token = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(32))
            .Replace('+', '-').Replace('/', '_').TrimEnd('=');
        _db.EmailVerifications.Add(new EmailVerification { UserId = user.Id, TokenHash = Hash(token), ExpiresAt = DateTime.UtcNow.AddDays(2) });
        await _db.SaveChangesAsync();
        var baseUrl = (_config["App:PublicUrl"] ?? "http://localhost:5173").TrimEnd('/');
        await _email.SendAsync(user.Email, "ShopVerse - فعّل حسابك",
            $"أهلاً {user.Name}،\n\nاضغط على الرابط ده لتفعيل حسابك (صالح يومين):\n{baseUrl}/verify-email?token={token}");
    }

    public static UserDto ToDto(AppUser u) => new(u.Id, u.Name, u.Email, u.Role, u.CreatedAt);

    [HttpPost("register")]
    [EnableRateLimiting("auth")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest req)
    {
        var email = req.Email.Trim().ToLowerInvariant();
        if (await _db.Users.AnyAsync(u => u.Email == email))
            return Conflict(new { message = "الإيميل ده مسجّل قبل كده" });

        // التسجيل العام بيعمل Customer بس. الأدمن بيتعمل من الإعدادات.
        var user = new AppUser
        {
            Name = req.Name.Trim(),
            Email = email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Role = Roles.Customer,
            EmailVerified = !RequireVerification,
        };
        _db.Users.Add(user);
        await _db.SaveChangesAsync();
        await _log.LogAsync("auth.register", user.Name, user.Id, user.Email);
        if (RequireVerification)
        {
            await SendVerificationAsync(user);
            return Ok(new { requiresVerification = true, message = "بعتنالك إيميل فيه رابط التفعيل. فعّل حسابك وبعدها سجّل دخولك." });
        }
        return Ok(new AuthResponse(_tokens.Create(user), ToDto(user)));
    }

    [HttpPost("login")]
    [EnableRateLimiting("auth")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest req)
    {
        var email = req.Email.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user is null || !BCrypt.Net.BCrypt.Verify(req.Password, user.PasswordHash))
        {
            await _log.LogAsync("auth.failed", "محاولة دخول فاشلة", null, email);
            return Unauthorized(new { message = "الإيميل أو الباسورد غلط" });
        }
        if (!user.EmailVerified)
            return StatusCode(403, new { message = "لازم تفعّل إيميلك الأول. شوف الإيميل اللي بعتناهولك." });
        await _log.LogAsync("auth.login", user.Role, user.Id, user.Email);
        return Ok(new AuthResponse(_tokens.Create(user), ToDto(user)));
    }

    // بنرد بنفس الرد سواء الإيميل موجود أو لأ (عشان محدش يعرف مين مسجّل عندنا)
    // بيتبعت كود من 6 أرقام على الإيميل، صالح 15 دقيقة
    [HttpPost("forgot-password")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest req)
    {
        var email = req.Email.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user is not null)
        {
            var code = System.Security.Cryptography.RandomNumberGenerator.GetInt32(100000, 1000000).ToString();
            // الكود القديم بيتبطل أول ما يتطلب كود جديد
            foreach (var old in await _db.PasswordResets.Where(r => r.UserId == user.Id && !r.Used).ToListAsync()) old.Used = true;
            _db.PasswordResets.Add(new PasswordReset { UserId = user.Id, TokenHash = Hash($"{email}:{code}"), ExpiresAt = DateTime.UtcNow.AddMinutes(15) });
            await _db.SaveChangesAsync();

            await _email.SendAsync(user.Email, "ShopVerse - كود إعادة تعيين كلمة المرور",
                $"أهلاً {user.Name}،\n\nكود إعادة تعيين كلمة المرور بتاعك هو:\n\n{code}\n\nالكود صالح لمدة 15 دقيقة. لو مطلبتش ده تجاهل الرسالة.");
            await _log.LogAsync("auth.reset-request", "", user.Id, user.Email);
        }
        return Ok(new { message = "لو الإيميل مسجّل هيوصلك كود إعادة التعيين" });
    }

    [HttpPost("reset-password")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest req)
    {
        const string invalid = "الكود غلط أو منتهي. اطلب كود جديد.";
        var email = req.Email.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user is null) return BadRequest(new { message = invalid });

        var reset = await _db.PasswordResets
            .Where(r => r.UserId == user.Id && !r.Used && r.ExpiresAt > DateTime.UtcNow)
            .OrderByDescending(r => r.Id).FirstOrDefaultAsync();
        if (reset is null || reset.Attempts >= 5) return BadRequest(new { message = invalid });

        if (reset.TokenHash != Hash($"{email}:{req.Code.Trim()}"))
        {
            reset.Attempts++;   // بعد 5 محاولات غلط الكود بيتبطل
            await _db.SaveChangesAsync();
            return BadRequest(new { message = invalid });
        }

        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password);
        reset.Used = true;
        await _db.SaveChangesAsync();
        await _log.LogAsync("auth.reset-done", "", user.Id, user.Email);
        return Ok(new { message = "تم تغيير كلمة المرور. سجّل دخولك بالباسورد الجديد." });
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<UserDto>> Me()
    {
        var id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(id);
        return user is null ? Unauthorized() : Ok(ToDto(user));
    }
}
