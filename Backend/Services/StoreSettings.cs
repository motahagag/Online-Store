using Microsoft.EntityFrameworkCore;
using System.Globalization;
using OnlineStore.Api.Data;
using OnlineStore.Api.Models;

namespace OnlineStore.Api.Services;

// الشحن والضريبة: القيمة من الداتا بيز (لو الأدمن غيّرها)، وإلا من appsettings
public class StoreSettings
{
    public const string ShippingKey = "ShippingFee";
    public const string TaxKey = "TaxRate";

    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public StoreSettings(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    public async Task<(decimal ShippingFee, decimal TaxRate)> GetAsync()
    {
        var rows = await _db.Settings.AsNoTracking().ToListAsync();
        decimal Read(string key, decimal fallback)
        {
            var row = rows.FirstOrDefault(r => r.Key == key);
            return row is not null && decimal.TryParse(row.Value, NumberStyles.Number, CultureInfo.InvariantCulture, out var v) ? v : fallback;
        }
        return (Read(ShippingKey, _config.GetValue("Store:ShippingFee", 50m)),
                Read(TaxKey, _config.GetValue("Store:TaxRate", 0.14m)));
    }

    public async Task SetAsync(decimal shippingFee, decimal taxRate)
    {
        await Upsert(ShippingKey, shippingFee.ToString(CultureInfo.InvariantCulture));
        await Upsert(TaxKey, taxRate.ToString(CultureInfo.InvariantCulture));
        await _db.SaveChangesAsync();
    }

    private async Task Upsert(string key, string value)
    {
        var row = await _db.Settings.FindAsync(key);
        if (row is null) _db.Settings.Add(new Setting { Key = key, Value = value });
        else row.Value = value;
    }
}
