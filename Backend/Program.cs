using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OnlineStore.Api.Data;
using OnlineStore.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// ---------- قاعدة البيانات ----------
var provider = builder.Configuration["Database:Provider"] ?? "Sqlite";
var connection = builder.Configuration.GetConnectionString("Default") ?? "Data Source=onlinestore.db";
builder.Services.AddDbContext<AppDbContext>(o =>
{
    if (provider.Equals("SqlServer", StringComparison.OrdinalIgnoreCase)) o.UseSqlServer(connection);
    else o.UseSqlite(connection);
});

// ---------- JWT ----------
var jwtKey = builder.Configuration["Jwt:Key"];
if (string.IsNullOrWhiteSpace(jwtKey) || jwtKey.Length < 32)
    throw new InvalidOperationException("Jwt:Key لازم يكون 32 حرف على الأقل (اضبطه بـ user-secrets أو environment variable Jwt__Key).");

builder.Services.AddSingleton<TokenService>();
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ActivityLogger>();
builder.Services.AddScoped<StoreSettings>();
builder.Services.AddSingleton<EmailSender>();
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o =>
    {
        o.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "OnlineStore",
            ValidAudience = builder.Configuration["Jwt:Audience"] ?? "OnlineStore",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ClockSkew = TimeSpan.FromMinutes(1),
        };
    });
builder.Services.AddAuthorization();

// ---------- CORS (لو الفرونت على دومين تاني) ----------
var origins = builder.Configuration.GetSection("Cors:Origins").Get<string[]>() ?? Array.Empty<string>();
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
{
    if (origins.Length > 0) p.WithOrigins(origins).AllowAnyHeader().AllowAnyMethod();
}));

// ---------- حد لمحاولات تسجيل الدخول ----------
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy("auth", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 10, Window = TimeSpan.FromMinutes(1) }));
});

builder.Services.AddRateLimiter(o =>
    o.AddPolicy("visits", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 120, Window = TimeSpan.FromMinutes(1) })));

builder.Services.AddRateLimiter(o =>
    o.AddPolicy("contact", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 5, Window = TimeSpan.FromMinutes(10) })));

builder.Services.AddControllers().ConfigureApiBehaviorOptions(o =>
{
    // نرجّع أول رسالة خطأ في الفاليديشن بشكل بسيط { message } عشان الفرونت يعرضها
    o.InvalidModelStateResponseFactory = ctx =>
    {
        var first = ctx.ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage).FirstOrDefault(m => !string.IsNullOrWhiteSpace(m));
        return new Microsoft.AspNetCore.Mvc.BadRequestObjectResult(new { message = first ?? "بيانات غير صحيحة" });
    };
});

var app = builder.Build();

// ---------- إنشاء الداتا بيز والبيانات الأولية ----------
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    // للإنتاج: Database:UseMigrations=true بيشغّل الـ Migrations بدل EnsureCreated (خطوات إنشائها في README)
    if (builder.Configuration.GetValue("Database:UseMigrations", false)) db.Database.Migrate();
    else db.Database.EnsureCreated();
    SchemaUpgrader.Run(db);
    SeedData.Run(db, app.Configuration, app.Logger);
}

if (!app.Environment.IsDevelopment()) app.UseHsts();

// هيدرز أمان بسيطة
app.Use(async (ctx, next) =>
{
    ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
    ctx.Response.Headers["X-Frame-Options"] = "DENY";
    ctx.Response.Headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
    await next();
});

app.UseCors();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

// الفرونت المبني (npm run build) بيتحط في wwwroot وبيتقدّم من نفس السيرفر
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapControllers();
app.MapFallback("/api/{**path}", () => Results.NotFound(new { message = "Not found" }));
app.MapFallbackToFile("index.html"); // عشان React Router

app.Run();
