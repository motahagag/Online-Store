namespace OnlineStore.Api.Models;

public class AppUser
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public string Role { get; set; } = Roles.Customer;
    public bool EmailVerified { get; set; } = true;   // مع Auth:RequireEmailVerification=true الحسابات الجديدة بتبدأ false
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<Order> Orders { get; set; } = new();
}

public static class Roles
{
    public const string Customer = "Customer";
    public const string Admin = "Admin";
}

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public string Category { get; set; } = "";
    public string SubCategory { get; set; } = "";
    public string Image { get; set; } = "";
    public string Description { get; set; } = "";
    public string SizesCsv { get; set; } = "";
    public string ColorsCsv { get; set; } = "";
    public int Stock { get; set; }
    public bool IsFeatured { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public static class OrderStatus
{
    public const string Pending = "Pending";
    public const string Shipped = "Shipped";
    public const string Delivered = "Delivered";
    public const string Cancelled = "Cancelled";
    public static readonly string[] All = { Pending, Shipped, Delivered, Cancelled };
}

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public AppUser? User { get; set; }
    public string Status { get; set; } = OrderStatus.Pending;
    public string PaymentMethod { get; set; } = "CashOnDelivery";
    public decimal Subtotal { get; set; }
    public decimal Shipping { get; set; }
    public decimal Tax { get; set; }
    public decimal Total { get; set; }

    public string ShipEmail { get; set; } = "";
    public string ShipFirstName { get; set; } = "";
    public string ShipLastName { get; set; } = "";
    public string ShipAddress { get; set; } = "";
    public string ShipCity { get; set; } = "";
    public string ShipPostalCode { get; set; } = "";
    public string ShipCountry { get; set; } = "";
    public string ShipPhone { get; set; } = "";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<OrderItem> Items { get; set; } = new();
}

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int ProductId { get; set; }          // مفيش علاقة FK عشان لو المنتج اتمسح الأوردر القديم يفضل سليم
    public string Name { get; set; } = "";      // نسخة من الاسم والسعر وقت الشراء
    public decimal UnitPrice { get; set; }
    public int Quantity { get; set; }
}

public class Review
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int UserId { get; set; }
    public string UserName { get; set; } = "";
    public int Rating { get; set; }
    public string Comment { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ContactMessage
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string Subject { get; set; } = "";
    public string Message { get; set; } = "";
    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ActivityLog
{
    public int Id { get; set; }
    public int? UserId { get; set; }
    public string UserEmail { get; set; } = "";
    public string Action { get; set; } = "";
    public string Details { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

// المفضلة والسلة لكل مستخدم (JSON) عشان الأدمن يشوفها وعشان تتحفظ على الحساب مش على المتصفح
public class UserState
{
    public int UserId { get; set; }
    public string FavoritesJson { get; set; } = "[]";
    public string CartJson { get; set; } = "[]";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class Setting
{
    public string Key { get; set; } = "";
    public string Value { get; set; } = "";
}

public class Subscriber
{
    public int Id { get; set; }
    public string Email { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class PasswordReset
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string TokenHash { get; set; } = "";   // بنخزّن هاش الكود بس، مش الكود نفسه
    public DateTime ExpiresAt { get; set; }
    public bool Used { get; set; }
    public int Attempts { get; set; }             // محاولات الكود الغلط (بعد 5 الكود بيتبطل)
}

public class EmailVerification
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string TokenHash { get; set; } = "";
    public DateTime ExpiresAt { get; set; }
    public bool Used { get; set; }
}

// زيارة: صف واحد لكل زائر في اليوم (الزائر = معرّف عشوائي في المتصفح، من غير أي بيانات شخصية)
public class Visit
{
    public int Id { get; set; }
    public DateTime Day { get; set; }          // تاريخ اليوم (UTC) بدون وقت
    public string VisitorId { get; set; } = "";
    public int Views { get; set; }
}
