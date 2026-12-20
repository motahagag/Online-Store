using OnlineStore.Api.Models;

namespace OnlineStore.Api.Data;

public static class SeedData
{
    public static void Run(AppDbContext db, IConfiguration config, ILogger logger)
    {
        if (!db.Products.Any())
        {
            db.Products.AddRange(Products());
            db.SaveChanges();
            logger.LogInformation("Seeded {Count} products", db.Products.Count());
        }

        // أول أدمن: بيتعمل بس لو الإيميل والباسورد متحددين في الإعدادات (user-secrets أو environment variables)
        var email = config["Seed:AdminEmail"];
        var password = config["Seed:AdminPassword"];
        if (!string.IsNullOrWhiteSpace(password) && password.Length < 10)
        {
            logger.LogError("Seed:AdminPassword قصير (أقل من 10 حروف). مش هتم إنشاء الأدمن. اختار باسورد أقوى.");
            return;
        }
        if (!string.IsNullOrWhiteSpace(email) && !string.IsNullOrWhiteSpace(password) && !db.Users.Any(u => u.Role == Roles.Admin))
        {
            db.Users.Add(new AppUser
            {
                Name = "Admin",
                Email = email.Trim().ToLowerInvariant(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(password),
                Role = Roles.Admin,
                EmailVerified = true,
            });
            db.SaveChanges();
            logger.LogInformation("Created initial admin {Email}", email);
        }
    }

    private static List<Product> Products() => new()
    {
        new() { Name = "Classic White Sneakers", Price = 89.99m, Category = "Men", SubCategory = "Shoes", Image = "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", Description = "High-quality sneakers made for everyday comfort.", SizesCsv = "S,M,L", ColorsCsv = "White,Black", Stock = 50, IsFeatured = true },
        new() { Name = "Casual Denim Jacket", Price = 79.99m, Category = "Men", SubCategory = "Clothing", Image = "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", Description = "Classic denim jacket with modern fit.", SizesCsv = "S,M,L,XL", ColorsCsv = "Blue,Light Blue", Stock = 50, IsFeatured = true },
        new() { Name = "Running Shoes", Price = 119.99m, Category = "Men", SubCategory = "Shoes", Image = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", Description = "Comfortable running shoes for daily workouts.", SizesCsv = "7,8,9,10,11", ColorsCsv = "Red,Blue,Black", Stock = 50, IsFeatured = true },
        new() { Name = "Leather Watch", Price = 149.99m, Category = "Men", SubCategory = "Accessories", Image = "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Cotton T-Shirt", Price = 29.99m, Category = "Men", SubCategory = "Clothing", Image = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Sports Joggers", Price = 59.99m, Category = "Men", SubCategory = "Sportswear", Image = "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Leather Belt", Price = 39.99m, Category = "Men", SubCategory = "Accessories", Image = "https://plus.unsplash.com/premium_photo-1759432614669-7a70d8a763fa?w=400&auto=format&fit=crop", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Polo Shirt", Price = 49.99m, Category = "Men", SubCategory = "Clothing", Image = "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Floral Summer Dress", Price = 89.99m, Category = "Women", SubCategory = "Dresses", Image = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", Description = "Lightweight floral dress for summer.", SizesCsv = "S,M,L", ColorsCsv = "Red,Yellow", Stock = 50, IsFeatured = false },
        new() { Name = "Leather Crossbody Bag", Price = 129.99m, Category = "Women", SubCategory = "Bags", Image = "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400", Description = "Stylish leather bag with adjustable strap.", SizesCsv = "One Size", ColorsCsv = "Brown,Black", Stock = 50, IsFeatured = true },
        new() { Name = "Elegant Heels", Price = 99.99m, Category = "Women", SubCategory = "Shoes", Image = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Gold Necklace", Price = 79.99m, Category = "Women", SubCategory = "Jewelry", Image = "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Casual Maxi Dress", Price = 69.99m, Category = "Women", SubCategory = "Dresses", Image = "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Designer Handbag", Price = 199.99m, Category = "Women", SubCategory = "Bags", Image = "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Silver Bracelet", Price = 49.99m, Category = "Women", SubCategory = "Jewelry", Image = "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Ankle Boots", Price = 139.99m, Category = "Women", SubCategory = "Shoes", Image = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Summer Sunglasses", Price = 59.99m, Category = "Accessories", SubCategory = "Sunglasses", Image = "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", Description = "UV protection sunglasses with polarized lenses.", SizesCsv = "One Size", ColorsCsv = "Black,Tortoise", Stock = 50, IsFeatured = true },
        new() { Name = "Canvas Backpack", Price = 69.99m, Category = "Accessories", SubCategory = "Bags", Image = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", Description = "Durable canvas backpack with multiple compartments.", SizesCsv = "One Size", ColorsCsv = "Brown,Black", Stock = 50, IsFeatured = true },
        new() { Name = "Leather Watch", Price = 149.99m, Category = "Accessories", SubCategory = "Watches", Image = "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Gold Necklace", Price = 79.99m, Category = "Accessories", SubCategory = "Jewelry", Image = "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Designer Handbag", Price = 199.99m, Category = "Accessories", SubCategory = "Bags", Image = "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Aviator Sunglasses", Price = 89.99m, Category = "Accessories", SubCategory = "Sunglasses", Image = "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Silver Bracelet", Price = 49.99m, Category = "Accessories", SubCategory = "Jewelry", Image = "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Smart Watch", Price = 249.99m, Category = "Accessories", SubCategory = "Watches", Image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", Description = "Advanced smartwatch with fitness tracking.", SizesCsv = "One Size", ColorsCsv = "Black,Silver,Rose Gold", Stock = 50, IsFeatured = true },
        new() { Name = "Wireless Headphones", Price = 199.99m, Category = "Electronics", SubCategory = "Audio", Image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", Description = "High-quality wireless headphones with noise cancellation.", SizesCsv = "One Size", ColorsCsv = "Black,White", Stock = 50, IsFeatured = true },
        new() { Name = "Smart Watch", Price = 249.99m, Category = "Electronics", SubCategory = "Smart Home", Image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", Description = "Advanced smartwatch with fitness tracking.", SizesCsv = "One Size", ColorsCsv = "Black,Silver,Rose Gold", Stock = 50, IsFeatured = false },
        new() { Name = "Bluetooth Speaker", Price = 79.99m, Category = "Electronics", SubCategory = "Audio", Image = "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Latest Smartphone", Price = 899.99m, Category = "Electronics", SubCategory = "Smartphones", Image = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Gaming Laptop", Price = 1499.99m, Category = "Electronics", SubCategory = "Laptops", Image = "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Noise Cancelling Earbuds", Price = 149.99m, Category = "Electronics", SubCategory = "Audio", Image = "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Smart Home Hub", Price = 129.99m, Category = "Electronics", SubCategory = "Smart Home", Image = "https://i.postimg.cc/mkr09vbX/photo-1754487436530-11d3140ec634.avif", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
        new() { Name = "Ultrabook Pro", Price = 1299.99m, Category = "Electronics", SubCategory = "Laptops", Image = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400", Description = "", SizesCsv = "One Size", ColorsCsv = "", Stock = 50, IsFeatured = false },
    };
}
