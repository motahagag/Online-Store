using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/orders")]
[Authorize]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly StoreSettings _settings;
    private readonly ActivityLogger _log;
    private readonly EmailSender _email;

    public OrdersController(AppDbContext db, StoreSettings settings, ActivityLogger log, EmailSender email)
    {
        _db = db;
        _settings = settings;
        _log = log;
        _email = email;
    }

    private int CurrentUserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    private static OrderDto ToDto(Order o) => new(
        o.Id, o.User?.Name ?? "", o.Status, o.PaymentMethod,
        o.Subtotal, o.Shipping, o.Tax, o.Total,
        new ShippingInfo(o.ShipEmail, o.ShipFirstName, o.ShipLastName, o.ShipAddress, o.ShipCity, o.ShipPostalCode, o.ShipCountry, o.ShipPhone),
        o.CreatedAt,
        o.Items.Select(i => new OrderItemDto(i.Id, i.ProductId, i.Name, i.UnitPrice, i.Quantity)).ToList());

    [HttpPost]
    public async Task<ActionResult<OrderDto>> Create(CreateOrderRequest req)
    {
        // لو نفس المنتج اتبعت مرتين نجمع الكميات
        var wanted = req.Items.GroupBy(i => i.ProductId)
            .ToDictionary(g => g.Key, g => g.Sum(x => x.Quantity));
        var ids = wanted.Keys.ToList();

        await using var tx = await _db.Database.BeginTransactionAsync();

        var products = await _db.Products.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);

        var items = new List<OrderItem>();
        foreach (var (productId, qty) in wanted)
        {
            if (!products.TryGetValue(productId, out var product))
                return BadRequest(new { message = "فيه منتج في السلة مبقاش موجود. امسح السلة وجرّب تاني." });
            if (qty > 99)
                return BadRequest(new { message = $"الكمية كبيرة جداً للمنتج {product.Name}" });
            if (product.Stock < qty)
                return Conflict(new { message = $"الكمية المتاحة من {product.Name} هي {product.Stock} فقط" });

            product.Stock -= qty;
            // السعر بيتاخد من الداتا بيز، مش من المتصفح
            items.Add(new OrderItem { ProductId = product.Id, Name = product.Name, UnitPrice = product.Price, Quantity = qty });
        }

        // الشحن والضريبة من إعدادات المتجر (الأدمن بيغيّرها من لوحة التحكم)
        var (_shippingFee, _taxRate) = await _settings.GetAsync();
        var subtotal = items.Sum(i => i.UnitPrice * i.Quantity);
        var tax = Math.Round(subtotal * _taxRate, 2);
        var s = req.Shipping;

        var order = new Order
        {
            UserId = CurrentUserId,
            PaymentMethod = "CashOnDelivery", // الدفع بالكارت محتاج بوابة دفع (Paymob/Fawry/Stripe)
            Subtotal = subtotal,
            Shipping = _shippingFee,
            Tax = tax,
            Total = subtotal + _shippingFee + tax,
            ShipEmail = s.Email.Trim(),
            ShipFirstName = s.FirstName.Trim(),
            ShipLastName = s.LastName.Trim(),
            ShipAddress = s.Address.Trim(),
            ShipCity = s.City.Trim(),
            ShipPostalCode = s.PostalCode.Trim(),
            ShipCountry = s.Country.Trim(),
            ShipPhone = s.Phone.Trim(),
            Items = items,
        };
        _db.Orders.Add(order);
        await _db.SaveChangesAsync();
        await tx.CommitAsync();

        order.User = await _db.Users.FindAsync(order.UserId);
        await _log.LogAsync("order.create", $"أوردر #{order.Id} بإجمالي {order.Total}");
        _email.NotifyAdmin($"طلب جديد #{order.Id}", $"وصل طلب جديد #{order.Id} من {order.User?.Name} بإجمالي {order.Total}.\nالتليفون: {order.ShipPhone}\nالمدينة: {order.ShipCity}");
        return CreatedAtAction(nameof(Mine), null, ToDto(order));
    }

    [HttpGet("mine")]
    public async Task<ActionResult<IEnumerable<OrderDto>>> Mine()
    {
        var uid = CurrentUserId;
        var orders = await _db.Orders.AsNoTracking()
            .Include(o => o.Items).Include(o => o.User)
            .Where(o => o.UserId == uid)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders.Select(ToDto));
    }

    // العميل يلغي طلبه هو بس، وطالما لسه Pending (لسه ما اتشحنش). المخزون بيرجع.
    [HttpPut("{id:int}/cancel")]
    public async Task<ActionResult<OrderDto>> CancelMine(int id)
    {
        var uid = CurrentUserId;
        var order = await _db.Orders.Include(o => o.Items).Include(o => o.User).FirstOrDefaultAsync(o => o.Id == id && o.UserId == uid);
        if (order is null) return NotFound(new { message = "الأوردر مش موجود" });
        if (order.Status != OrderStatus.Pending)
            return Conflict(new { message = "مينفعش تلغي الطلب بعد ما اتشحن. كلّمنا لو محتاج مساعدة." });

        var ids = order.Items.Select(i => i.ProductId).ToList();
        var products = await _db.Products.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
        foreach (var item in order.Items)
            if (products.TryGetValue(item.ProductId, out var p)) p.Stock += item.Quantity;

        order.Status = OrderStatus.Cancelled;
        await _db.SaveChangesAsync();
        await _log.LogAsync("order.cancel", $"العميل لغى أوردر #{id}");
        _email.NotifyAdmin($"العميل لغى طلب #{id}", $"{order.User?.Name} لغى الطلب #{id}.");
        return Ok(ToDto(order));
    }

    [HttpGet]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<IEnumerable<OrderDto>>> All()
    {
        var orders = await _db.Orders.AsNoTracking()
            .Include(o => o.Items).Include(o => o.User)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders.Select(ToDto));
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<OrderDto>> UpdateStatus(int id, UpdateStatusRequest req)
    {
        if (!OrderStatus.All.Contains(req.Status))
            return BadRequest(new { message = "حالة غير صحيحة" });

        var order = await _db.Orders.Include(o => o.Items).Include(o => o.User).FirstOrDefaultAsync(o => o.Id == id);
        if (order is null) return NotFound(new { message = "الأوردر مش موجود" });

        // لو الأوردر اتلغى نرجّع المخزون مرة واحدة بس
        if (req.Status == OrderStatus.Cancelled && order.Status != OrderStatus.Cancelled)
        {
            var ids = order.Items.Select(i => i.ProductId).ToList();
            var products = await _db.Products.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
            foreach (var item in order.Items)
                if (products.TryGetValue(item.ProductId, out var p)) p.Stock += item.Quantity;
        }

        var oldStatus = order.Status;
        order.Status = req.Status;
        await _db.SaveChangesAsync();
        await _log.LogAsync("order.status", $"أوردر #{id}: {oldStatus} -> {req.Status}");
        return Ok(ToDto(order));
    }
}
