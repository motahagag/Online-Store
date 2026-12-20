using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    private readonly IWebHostEnvironment _env;
    public ProductsController(AppDbContext db, ActivityLogger log, IWebHostEnvironment env) { _db = db; _log = log; _env = env; }

    private static string[] Split(string csv) =>
        csv.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

    private static string Join(IEnumerable<string>? items) =>
        string.Join(',', (items ?? Enumerable.Empty<string>()).Select(x => x.Trim()).Where(x => x.Length > 0));

    public static ProductDto ToDto(Product p) => new(
        p.Id, p.Name, p.Price, p.Category, p.SubCategory, p.Image, p.Description,
        p.Stock, p.IsFeatured, Split(p.SizesCsv), Split(p.ColorsCsv));

    private static void Apply(Product p, ProductRequest r)
    {
        p.Name = r.Name.Trim();
        p.Price = r.Price;
        p.Category = r.Category.Trim();
        p.SubCategory = r.SubCategory?.Trim() ?? "";
        p.Image = r.Image?.Trim() ?? "";
        p.Description = r.Description?.Trim() ?? "";
        p.Stock = r.Stock;
        p.IsFeatured = r.IsFeatured;
        p.SizesCsv = Join(r.Sizes);
        p.ColorsCsv = Join(r.Colors);
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll(string? category, bool? featured, string? search)
    {
        var q = _db.Products.AsNoTracking().AsQueryable();
        if (!string.IsNullOrWhiteSpace(category)) q = q.Where(p => p.Category == category);
        if (featured == true) q = q.Where(p => p.IsFeatured);
        if (!string.IsNullOrWhiteSpace(search)) q = q.Where(p => p.Name.Contains(search));
        var list = await q.OrderBy(p => p.Id).ToListAsync();
        return Ok(list.Select(ToDto));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDto>> Get(int id)
    {
        var p = await _db.Products.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
        return p is null ? NotFound(new { message = "المنتج مش موجود" }) : Ok(ToDto(p));
    }

    // رفع صورة منتج (أدمن بس). بنتحقق من محتوى الملف نفسه (مش الامتداد بس) وبنحفظه باسم عشوائي.
    [HttpPost("upload")]
    [Authorize(Roles = Roles.Admin)]
    [RequestSizeLimit(3_000_000)]
    public async Task<IActionResult> Upload(IFormFile file)
    {
        if (file is null || file.Length == 0) return BadRequest(new { message = "اختار صورة" });
        if (file.Length > 2_000_000) return BadRequest(new { message = "حجم الصورة لازم يكون أقل من 2 ميجا" });

        var header = new byte[12];
        await using (var s = file.OpenReadStream())
            if (await s.ReadAsync(header.AsMemory(0, 12)) < 12) return BadRequest(new { message = "ملف غير صالح" });

        string? ext = null;
        if (header[0] == 0xFF && header[1] == 0xD8 && header[2] == 0xFF) ext = ".jpg";
        else if (header[0] == 0x89 && header[1] == 0x50 && header[2] == 0x4E && header[3] == 0x47) ext = ".png";
        else if (header[0] == 0x47 && header[1] == 0x49 && header[2] == 0x46) ext = ".gif";
        else if (header[0] == 0x52 && header[1] == 0x49 && header[2] == 0x46 && header[3] == 0x46 &&
                 header[8] == 0x57 && header[9] == 0x45 && header[10] == 0x42 && header[11] == 0x50) ext = ".webp";
        if (ext is null) return BadRequest(new { message = "الصيغ المسموحة: JPG, PNG, GIF, WEBP" });

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var dir = Path.Combine(webRoot, "uploads");
        Directory.CreateDirectory(dir);
        var name = $"{Guid.NewGuid():N}{ext}";
        await using (var target = System.IO.File.Create(Path.Combine(dir, name)))
            await file.CopyToAsync(target);

        await _log.LogAsync("product.upload", name);
        return Ok(new { url = $"/uploads/{name}" });
    }

    [HttpPost]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<ProductDto>> Create(ProductRequest req)
    {
        var p = new Product();
        Apply(p, req);
        _db.Products.Add(p);
        await _db.SaveChangesAsync();
        await _log.LogAsync("product.create", p.Name);
        return CreatedAtAction(nameof(Get), new { id = p.Id }, ToDto(p));
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<ProductDto>> Update(int id, ProductRequest req)
    {
        var p = await _db.Products.FindAsync(id);
        if (p is null) return NotFound(new { message = "المنتج مش موجود" });
        Apply(p, req);
        await _db.SaveChangesAsync();
        await _log.LogAsync("product.update", p.Name);
        return Ok(ToDto(p));
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id)
    {
        var p = await _db.Products.FindAsync(id);
        if (p is null) return NotFound(new { message = "المنتج مش موجود" });
        _db.Products.Remove(p);
        await _db.SaveChangesAsync();
        await _log.LogAsync("product.delete", p.Name);
        return NoContent();
    }
}
