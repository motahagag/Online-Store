using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
public class ReviewsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ActivityLogger _log;
    public ReviewsController(AppDbContext db, ActivityLogger log) { _db = db; _log = log; }

    // عام: أي حد يشوف تقييمات منتج
    [HttpGet("api/products/{productId:int}/reviews")]
    public async Task<ActionResult<IEnumerable<ReviewDto>>> ForProduct(int productId)
    {
        var list = await _db.Reviews.AsNoTracking()
            .Where(r => r.ProductId == productId)
            .OrderByDescending(r => r.CreatedAt).Take(100).ToListAsync();
        return Ok(list.Select(r => new ReviewDto(r.Id, r.ProductId, "", r.UserName, r.Rating, r.Comment, r.CreatedAt)));
    }

    // لازم تسجيل دخول. تقييم واحد لكل مستخدم لكل منتج (لو كتب تاني بيتحدّث)
    [HttpPost("api/products/{productId:int}/reviews")]
    [Authorize]
    public async Task<ActionResult<ReviewDto>> Add(int productId, ReviewRequest req)
    {
        var uid = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var product = await _db.Products.AsNoTracking().FirstOrDefaultAsync(p => p.Id == productId);
        if (product is null) return NotFound(new { message = "المنتج مش موجود" });
        var user = await _db.Users.FindAsync(uid);
        if (user is null) return Unauthorized();

        var review = await _db.Reviews.FirstOrDefaultAsync(r => r.ProductId == productId && r.UserId == uid);
        if (review is null)
        {
            review = new Review { ProductId = productId, UserId = uid, UserName = user.Name };
            _db.Reviews.Add(review);
        }
        review.Rating = req.Rating;
        review.Comment = req.Comment.Trim();
        review.CreatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        await _log.LogAsync("review.add", $"{product.Name} - {req.Rating}/5");
        return Ok(new ReviewDto(review.Id, productId, product.Name, review.UserName, review.Rating, review.Comment, review.CreatedAt));
    }

    // تقييمات المتجر العامة (اللي في الصفحة الرئيسية). بتتخزن كتقييم بـ ProductId = 0
    [HttpGet("api/testimonials")]
    public async Task<ActionResult<IEnumerable<ReviewDto>>> Testimonials()
    {
        var list = await _db.Reviews.AsNoTracking()
            .Where(r => r.ProductId == 0)
            .OrderByDescending(r => r.CreatedAt).Take(20).ToListAsync();
        return Ok(list.Select(r => new ReviewDto(r.Id, 0, "", r.UserName, r.Rating, r.Comment, r.CreatedAt)));
    }

    [HttpPost("api/testimonials")]
    [Authorize]
    public async Task<ActionResult<ReviewDto>> AddTestimonial(ReviewRequest req)
    {
        var uid = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var user = await _db.Users.FindAsync(uid);
        if (user is null) return Unauthorized();

        var review = await _db.Reviews.FirstOrDefaultAsync(r => r.ProductId == 0 && r.UserId == uid);
        if (review is null)
        {
            review = new Review { ProductId = 0, UserId = uid, UserName = user.Name };
            _db.Reviews.Add(review);
        }
        review.Rating = req.Rating;
        review.Comment = req.Comment.Trim();
        review.CreatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        await _log.LogAsync("review.add", $"تقييم المتجر - {req.Rating}/5");
        return Ok(new ReviewDto(review.Id, 0, "", review.UserName, review.Rating, review.Comment, review.CreatedAt));
    }

    [HttpGet("api/reviews")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<IEnumerable<ReviewDto>>> All()
    {
        var reviews = await _db.Reviews.AsNoTracking().OrderByDescending(r => r.CreatedAt).Take(500).ToListAsync();
        var ids = reviews.Select(r => r.ProductId).Distinct().ToList();
        var names = await _db.Products.AsNoTracking().Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id, p => p.Name);
        return Ok(reviews.Select(r => new ReviewDto(r.Id, r.ProductId, names.GetValueOrDefault(r.ProductId, "(محذوف)"), r.UserName, r.Rating, r.Comment, r.CreatedAt)));
    }

    [HttpDelete("api/reviews/{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id)
    {
        var r = await _db.Reviews.FindAsync(id);
        if (r is null) return NotFound(new { message = "التعليق مش موجود" });
        _db.Reviews.Remove(r);
        await _db.SaveChangesAsync();
        await _log.LogAsync("review.delete", $"تعليق #{id} من {r.UserName}");
        return NoContent();
    }
}
