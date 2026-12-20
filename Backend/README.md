# Shopverse Backend (ASP.NET Core 8 + EF Core)

## المتطلبات
- .NET 8 SDK
- Node.js (للفرونت)

## تشغيل الباك اند (مرة واحدة تجهّز الإعدادات)
```bash
cd Backend
dotnet user-secrets init
dotnet user-secrets set "Jwt:Key" "اكتب-هنا-نص-عشوائي-طويل-32-حرف-على-الأقل"
dotnet user-secrets set "Seed:AdminEmail" "admin@yourdomain.com"
dotnet user-secrets set "Seed:AdminPassword" "كلمة-سر-قوية"
dotnet run
```
- بيشتغل على http://localhost:5080
- أول تشغيل بيعمل ملف الداتا بيز `onlinestore.db` (SQLite) وبيحط فيه 32 منتج من بيانات الموقع الأصلية، وبيعمل حساب الأدمن من الإعدادات اللي فوق.
- التسجيل العام من الموقع بيعمل حساب Customer بس.

## تشغيل الفرونت أثناء التطوير
```bash
rm -rf node_modules      # الـ node_modules القديمة متبنية على ماك
npm install
npm run dev
```
Vite بيحوّل أي طلب على `/api` للباك اند تلقائياً (شوف `vite.config.js`).

## النشر كسيرفر واحد
```bash
npm run build
cp -r dist/* Backend/wwwroot/     # أنشئ wwwroot لو مش موجود
cd Backend && dotnet publish -c Release
```
في السيرفر اضبط environment variables: `Jwt__Key`, `Seed__AdminEmail`, `Seed__AdminPassword`.

## تغيير الداتا بيز لـ SQL Server
في `appsettings.json` (أو environment variables):
```json
"Database": { "Provider": "SqlServer" },
"ConnectionStrings": { "Default": "Server=...;Database=Shopverse;User Id=...;Password=...;TrustServerCertificate=True" }
```

## العملة والضريبة والشحن
- العملة الافتراضية جنيه مصري (`VITE_CURRENCY`)، والشحن 50 والضريبة 14% (غيّرهم في `appsettings.json` تحت `Store`).
- لازم نفس القيم تتحط في الفرونت (`VITE_SHIPPING_FEE` و `VITE_TAX_RATE` في ملف `.env`، شوف `.env.example`) عشان الملخص اللي بيظهر للعميل يطابق حساب السيرفر.
- أسعار المنتجات الموجودة هي أرقام تجريبية، عدّلها من لوحة الأدمن بالأسعار الحقيقية.
- اللغة الافتراضية إنجليزي. لو عايز العربي افتراضي حط `VITE_DEFAULT_LANG=ar` في `.env`.

## ملاحظات مهمة
- الكود بيستخدم `EnsureCreated`. قبل ما الموقع يتحط في الإنتاج الفعلي حوّله لـ EF Migrations (`dotnet ef migrations add Initial`).
- الدفع حالياً **كاش عند الاستلام**. الدفع بالكارت محتاج بوابة دفع (Paymob / Fawry / Stripe)، ومينفعش أبداً رقم الكارت أو الـ CVV يتخزن أو يتبعت للسيرفر بتاعك.
- لو الفرونت على دومين تاني، حط الدومين في `Cors:Origins` في `appsettings.json`.

## الـ API
| Method | Path | الصلاحية |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | عام |
| GET | /api/auth/me | مسجّل |
| GET | /api/products?category=&featured=&search= | عام |
| POST/PUT/DELETE | /api/products[/id] | Admin |
| POST | /api/orders | مسجّل (السعر بيتحسب في السيرفر) |
| GET | /api/orders/mine | مسجّل |
| GET | /api/orders, PUT /api/orders/id/status | Admin |
| GET/DELETE | /api/users | Admin |
| GET | /api/stats | Admin |
| GET/POST | /api/products/id/reviews | عرض: عام، إضافة: مسجّل |
| GET/DELETE | /api/reviews | Admin |
| POST | /api/contact | عام (محدود 5 رسائل / 10 دقايق) |
| GET, PUT /id/read, DELETE /id | /api/contact | Admin |
| GET | /api/activity | Admin (سجل النشاط) |
| GET | /api/reports/sales, inventory, customers, shopper-activity | Admin |
| GET | /api/reports/export/orders, customers, products | Admin (CSV بيفتح في Excel) |
| GET | /api/settings | عام |
| PUT | /api/settings | Admin (الشحن والضريبة) |
| GET/PUT | /api/me/state | مسجّل (المفضلة والسلة على الحساب) |

## لوحة الأدمن
بتفتح من `/manage` (غيّر المسار من `VITE_ADMIN_PATH`) بحساب الأدمن. مفيش أي رابط ليها في الموقع، ولغير الأدمن بتظهر صفحة 404 (الأول بيتعمل من `Seed:AdminEmail` / `Seed:AdminPassword`). فيها: المنتجات، الطلبات، المستخدمين،
التعليقات، رسائل اتصل بنا، التقارير (مبيعات/مخزون/عملاء + تصدير Excel)، المفضلة والسلات، سجل النشاط، وإعدادات الشحن والضريبة.
الجداول الجديدة بتتضاف تلقائياً لداتا بيز SQLite الموجودة. لو SQL Server استخدم داتا بيز فاضية (أو EF Migrations).

## الإعدادات المهمة قبل النشر (كلها من user-secrets أو environment variables، مش من الملفات)
| الإعداد | الاستخدام |
|---|---|
| `Jwt__Key` | مفتاح التوقيع، 32 حرف عشوائي على الأقل (إجباري) |
| `Seed__AdminEmail` / `Seed__AdminPassword` | أول أدمن. الباسورد 10 حروف على الأقل وإلا مش هيتعمل الأدمن |
| `ConnectionStrings__Default` | الاتصال بالداتا بيز |
| `App__PublicUrl` | رابط موقعك (بيتحط في رابط إعادة تعيين كلمة المرور) مثلاً `https://yoursite.com` |
| `Smtp__Host`, `Smtp__Port`, `Smtp__User`, `Smtp__Password`, `Smtp__From` | إرسال الإيميلات (نسيت كلمة المرور + إشعارات). من غيرهم الإيميل بيتكتب في الـ log بس |
| `Notifications__AdminEmail` | إيميلك: بيوصلك إشعار لما يجي طلب أو رسالة جديدة أو عميل يلغي طلب |

مثال Gmail: `Smtp__Host=smtp.gmail.com` و `Smtp__Port=587` و `Smtp__User=إيميلك` و `Smtp__Password=App Password` (من حساب جوجل بعد تفعيل التحقق بخطوتين، مش باسورد الإيميل العادي).

## رفع الصور
الأدمن يرفع صورة المنتج من نافذة المنتج. بتتحفظ في `wwwroot/uploads` وبتتقدّم من `/uploads/...`. ملحوظة: عند النشر متمسحش فولدر `uploads` من السيرفر، ولو بتعمل publish كامل خد نسخة منه الأول.

## EF Migrations (للإنتاج)
الافتراضي `EnsureCreated` (مناسب للتجربة). عشان أي تعديل بعد كده ميمسحش بيانات:
```
dotnet tool install --global dotnet-ef
cd Backend
dotnet ef migrations add Initial
```
وبعدها ضيف `Database__UseMigrations=true` في الإعدادات. (لو عندك داتا بيز قديمة اتعملت بـ EnsureCreated ابدأ بداتا بيز جديدة.)

## تأكيد الإيميل (اختياري)
ضبط `Auth__RequireEmailVerification=true` بيخلّي الحساب الجديد ميقدرش يسجّل دخول غير بعد ما يضغط رابط التفعيل اللي بيوصله. **فعّله بعد ما تضبط الـ SMTP وتتأكد إن الإيميلات بتوصل** (وإلا محدش هيقدر يسجّل). الحسابات القديمة بتتعتبر متفعّلة. الافتراضي: مقفول.
