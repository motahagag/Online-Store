using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<AppUser> Users => Set<AppUser>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<Review> Reviews => Set<Review>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<ActivityLog> ActivityLogs => Set<ActivityLog>();
    public DbSet<UserState> UserStates => Set<UserState>();
    public DbSet<Setting> Settings => Set<Setting>();
    public DbSet<Visit> Visits => Set<Visit>();
    public DbSet<Subscriber> Subscribers => Set<Subscriber>();
    public DbSet<PasswordReset> PasswordResets => Set<PasswordReset>();
    public DbSet<EmailVerification> EmailVerifications => Set<EmailVerification>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<AppUser>(e =>
        {
            e.HasIndex(u => u.Email).IsUnique();
            e.Property(u => u.Name).HasMaxLength(100);
            e.Property(u => u.Email).HasMaxLength(200);
            e.Property(u => u.Role).HasMaxLength(20);
        });

        b.Entity<Product>(e =>
        {
            e.Property(p => p.Price).HasPrecision(18, 2);
            e.Property(p => p.Name).HasMaxLength(200);
            e.Property(p => p.Category).HasMaxLength(50);
            e.Property(p => p.SubCategory).HasMaxLength(50);
            e.HasIndex(p => p.Category);
        });

        b.Entity<Order>(e =>
        {
            e.Property(o => o.Subtotal).HasPrecision(18, 2);
            e.Property(o => o.Shipping).HasPrecision(18, 2);
            e.Property(o => o.Tax).HasPrecision(18, 2);
            e.Property(o => o.Total).HasPrecision(18, 2);
            e.Property(o => o.Status).HasMaxLength(20);
            // نمنع مسح يوزر عنده أوردرات
            e.HasOne(o => o.User).WithMany(u => u.Orders).HasForeignKey(o => o.UserId).OnDelete(DeleteBehavior.Restrict);
            e.HasMany(o => o.Items).WithOne().HasForeignKey(i => i.OrderId).OnDelete(DeleteBehavior.Cascade);
        });

        b.Entity<OrderItem>(e => e.Property(i => i.UnitPrice).HasPrecision(18, 2));

        b.Entity<Review>(e =>
        {
            e.Property(r => r.UserName).HasMaxLength(100);
            e.Property(r => r.Comment).HasMaxLength(1000);
            e.HasIndex(r => r.ProductId);
        });
        b.Entity<ContactMessage>(e =>
        {
            e.Property(m => m.Name).HasMaxLength(100);
            e.Property(m => m.Email).HasMaxLength(200);
            e.Property(m => m.Subject).HasMaxLength(200);
            e.Property(m => m.Message).HasMaxLength(4000);
        });
        b.Entity<ActivityLog>(e =>
        {
            e.Property(a => a.UserEmail).HasMaxLength(200);
            e.Property(a => a.Action).HasMaxLength(60);
            e.Property(a => a.Details).HasMaxLength(500);
            e.HasIndex(a => a.CreatedAt);
        });
        b.Entity<Visit>(e =>
        {
            e.Property(x => x.VisitorId).HasMaxLength(36);
            e.HasIndex(x => new { x.Day, x.VisitorId }).IsUnique();
        });
        b.Entity<EmailVerification>(e =>
        {
            e.Property(x => x.TokenHash).HasMaxLength(64);
            e.HasIndex(x => x.TokenHash);
        });
        b.Entity<PasswordReset>(e =>
        {
            e.Property(x => x.TokenHash).HasMaxLength(64);
            e.HasIndex(x => x.TokenHash);
        });
        b.Entity<Subscriber>(e =>
        {
            e.Property(x => x.Email).HasMaxLength(200);
            e.HasIndex(x => x.Email).IsUnique();
        });
        b.Entity<UserState>(e => e.HasKey(x => x.UserId));
        b.Entity<Setting>(e =>
        {
            e.HasKey(x => x.Key);
            e.Property(x => x.Key).HasMaxLength(50);
            e.Property(x => x.Value).HasMaxLength(200);
        });
    }
}
