using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineStore.Api.Models;
using OnlineStore.Api.Services;

namespace OnlineStore.Api.Controllers;

[ApiController]
[Route("api/settings")]
public class SettingsController : ControllerBase
{
    private readonly StoreSettings _settings;
    private readonly ActivityLogger _log;
    public SettingsController(StoreSettings settings, ActivityLogger log) { _settings = settings; _log = log; }

    // عام: الفرونت محتاج الشحن والضريبة عشان يعرض الإجمالي
    [HttpGet]
    public async Task<ActionResult<SettingsDto>> Get()
    {
        var (fee, tax) = await _settings.GetAsync();
        return Ok(new SettingsDto(fee, tax));
    }

    [HttpPut]
    [Authorize(Roles = Roles.Admin)]
    public async Task<ActionResult<SettingsDto>> Update(SettingsDto req)
    {
        await _settings.SetAsync(req.ShippingFee, req.TaxRate);
        await _log.LogAsync("settings.update", $"الشحن {req.ShippingFee} - الضريبة {req.TaxRate:P0}");
        return Ok(req);
    }
}
