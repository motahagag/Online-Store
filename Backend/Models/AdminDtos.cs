using System.ComponentModel.DataAnnotations;

namespace OnlineStore.Api.Models;

public record ReviewRequest(
    [Range(1, 5)] int Rating,
    [Required, StringLength(1000, MinimumLength = 2)] string Comment);

public record ReviewDto(int Id, int ProductId, string ProductName, string UserName, int Rating, string Comment, DateTime CreatedAt);

public record ContactRequest(
    [Required, StringLength(100, MinimumLength = 2)] string Name,
    [Required, EmailAddress, StringLength(200)] string Email,
    [StringLength(200)] string? Subject,
    [Required, StringLength(4000, MinimumLength = 5)] string Message);

public record ContactMessageDto(int Id, string Name, string Email, string Subject, string Message, bool IsRead, DateTime CreatedAt);

public record SubscribeRequest([Required, EmailAddress, StringLength(200)] string Email);

public record SubscriberDto(int Id, string Email, string? UserName, DateTime CreatedAt);

public record ForgotPasswordRequest([Required, EmailAddress, StringLength(200)] string Email);

public record ResetPasswordRequest(
    [Required, EmailAddress, StringLength(200)] string Email,
    [Required, StringLength(6, MinimumLength = 6)] string Code,
    [Required, StringLength(100, MinimumLength = 8)] string Password);

public record VerifyEmailRequest([Required, StringLength(200)] string Token);

public record VisitRequest([Required, StringLength(36, MinimumLength = 36)] string VisitorId);

public record ActivityDto(int Id, string UserEmail, string Action, string Details, DateTime CreatedAt);

public record StateItem(int Id, string Name, decimal Price, string? Image, string? Category, int? Quantity);

public record UserStateRequest(
    [MaxLength(200)] List<StateItem>? Favorites,
    [MaxLength(200)] List<StateItem>? Cart);

public record SettingsDto(
    [Range(0.0, 10000.0)] decimal ShippingFee,
    [Range(0.0, 1.0)] decimal TaxRate);
