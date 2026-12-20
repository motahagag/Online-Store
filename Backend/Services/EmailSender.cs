using System.Net;
using System.Net.Mail;

namespace OnlineStore.Api.Services;

// إرسال إيميلات عن طريق SMTP (Gmail / SendGrid / أي استضافة).
// الإعدادات (في user-secrets أو environment variables): Smtp:Host, Smtp:Port, Smtp:User, Smtp:Password, Smtp:From
// لو Smtp:Host فاضي بنكتب الإيميل في الـ log بس (مفيد وقت التطوير).
public class EmailSender
{
    private readonly IConfiguration _config;
    private readonly ILogger<EmailSender> _logger;

    public EmailSender(IConfiguration config, ILogger<EmailSender> logger)
    {
        _config = config;
        _logger = logger;
    }

    public string? AdminEmail => _config["Notifications:AdminEmail"];

    public async Task SendAsync(string to, string subject, string body)
    {
        var host = _config["Smtp:Host"];
        if (string.IsNullOrWhiteSpace(host))
        {
            _logger.LogWarning("SMTP مش متضبط. الإيميل اللي كان هيتبعت إلى {To} | {Subject}\n{Body}", to, subject, body);
            return;
        }
        try
        {
            using var client = new SmtpClient(host, _config.GetValue("Smtp:Port", 587))
            {
                EnableSsl = _config.GetValue("Smtp:EnableSsl", true),
                Credentials = new NetworkCredential(_config["Smtp:User"], _config["Smtp:Password"]),
            };
            var from = _config["Smtp:From"] ?? _config["Smtp:User"] ?? "no-reply@localhost";
            using var msg = new MailMessage(from, to, subject, body) { IsBodyHtml = false };
            await client.SendMailAsync(msg);
        }
        catch (Exception ex)
        {
            // فشل الإيميل مينفعش يوقّع العملية الأساسية (طلب أو رسالة)
            _logger.LogError(ex, "فشل إرسال الإيميل إلى {To}", to);
        }
    }

    // إشعار للأدمن (لو Notifications:AdminEmail متحدد). مبيستناش الإرسال.
    public void NotifyAdmin(string subject, string body)
    {
        var admin = AdminEmail;
        if (string.IsNullOrWhiteSpace(admin)) return;
        _ = Task.Run(() => SendAsync(admin, subject, body));
    }
}
