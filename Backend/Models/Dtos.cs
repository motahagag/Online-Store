using System.ComponentModel.DataAnnotations;

namespace OnlineStore.Api.Models;

public record RegisterRequest(
    [Required, StringLength(100, MinimumLength = 2)] string Name,
    [Required, EmailAddress, StringLength(200)] string Email,
    [Required, StringLength(100, MinimumLength = 8)] string Password);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password);

public record UserDto(int Id, string Name, string Email, string Role, DateTime Joined);

public record AuthResponse(string Token, UserDto User);

public record ProductRequest(
    [Required, StringLength(200)] string Name,
    [Range(0.01, 1_000_000)] decimal Price,
    [Required, StringLength(50)] string Category,
    [StringLength(50)] string? SubCategory,
    [StringLength(1000)] string? Image,
    [StringLength(4000)] string? Description,
    [Range(0, 1_000_000)] int Stock,
    bool IsFeatured,
    List<string>? Sizes,
    List<string>? Colors);

public record ProductDto(
    int Id, string Name, decimal Price, string Category, string SubCategory, string Image,
    string Description, int Stock, bool IsFeatured, string[] Sizes, string[] Colors);

public record ShippingInfo(
    [Required, EmailAddress] string Email,
    [Required, StringLength(100)] string FirstName,
    [Required, StringLength(100)] string LastName,
    [Required, StringLength(300)] string Address,
    [Required, StringLength(100)] string City,
    [Required, StringLength(20)] string PostalCode,
    [Required, StringLength(100)] string Country,
    [Required, StringLength(30)] string Phone);

public record OrderItemRequest([Range(1, int.MaxValue)] int ProductId, [Range(1, 99)] int Quantity);

public record CreateOrderRequest(
    [Required] ShippingInfo Shipping,
    string? PaymentMethod,
    [Required, MinLength(1), MaxLength(100)] List<OrderItemRequest> Items);

public record OrderItemDto(int Id, int ProductId, string Name, decimal UnitPrice, int Quantity);

public record OrderDto(
    int Id, string Customer, string Status, string PaymentMethod,
    decimal Subtotal, decimal ShippingCost, decimal Tax, decimal Total,
    ShippingInfo Shipping, DateTime CreatedAt, List<OrderItemDto> Items);

public record UpdateStatusRequest([Required] string Status);
