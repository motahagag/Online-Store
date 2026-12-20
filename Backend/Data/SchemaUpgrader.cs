using Microsoft.EntityFrameworkCore;

namespace OnlineStore.Api.Data;

// EnsureCreated مبيضيفش جداول جديدة لداتا بيز موجودة. ده بيضيف الجداول الجديدة لـ SQLite المحلية.
// (SQL Server: ابدأ بداتا بيز فاضية وهتتعمل كلها، أو استخدم EF Migrations)
public static class SchemaUpgrader
{
    public static void Run(AppDbContext db)
    {
        if (!db.Database.IsSqlite()) return;
        var statements = new[]
        {
            @"CREATE TABLE IF NOT EXISTS ""Reviews"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_Reviews"" PRIMARY KEY AUTOINCREMENT, ""ProductId"" INTEGER NOT NULL, ""UserId"" INTEGER NOT NULL, ""UserName"" TEXT NOT NULL, ""Rating"" INTEGER NOT NULL, ""Comment"" TEXT NOT NULL, ""CreatedAt"" TEXT NOT NULL)",
            @"CREATE INDEX IF NOT EXISTS ""IX_Reviews_ProductId"" ON ""Reviews"" (""ProductId"")",
            @"CREATE TABLE IF NOT EXISTS ""ContactMessages"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_ContactMessages"" PRIMARY KEY AUTOINCREMENT, ""Name"" TEXT NOT NULL, ""Email"" TEXT NOT NULL, ""Subject"" TEXT NOT NULL, ""Message"" TEXT NOT NULL, ""IsRead"" INTEGER NOT NULL, ""CreatedAt"" TEXT NOT NULL)",
            @"CREATE TABLE IF NOT EXISTS ""ActivityLogs"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_ActivityLogs"" PRIMARY KEY AUTOINCREMENT, ""UserId"" INTEGER NULL, ""UserEmail"" TEXT NOT NULL, ""Action"" TEXT NOT NULL, ""Details"" TEXT NOT NULL, ""CreatedAt"" TEXT NOT NULL)",
            @"CREATE INDEX IF NOT EXISTS ""IX_ActivityLogs_CreatedAt"" ON ""ActivityLogs"" (""CreatedAt"")",
            @"CREATE TABLE IF NOT EXISTS ""UserStates"" (""UserId"" INTEGER NOT NULL CONSTRAINT ""PK_UserStates"" PRIMARY KEY, ""FavoritesJson"" TEXT NOT NULL, ""CartJson"" TEXT NOT NULL, ""UpdatedAt"" TEXT NOT NULL)",
            @"CREATE TABLE IF NOT EXISTS ""PasswordResets"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_PasswordResets"" PRIMARY KEY AUTOINCREMENT, ""UserId"" INTEGER NOT NULL, ""TokenHash"" TEXT NOT NULL, ""ExpiresAt"" TEXT NOT NULL, ""Used"" INTEGER NOT NULL)",
            @"CREATE INDEX IF NOT EXISTS ""IX_PasswordResets_TokenHash"" ON ""PasswordResets"" (""TokenHash"")",
            @"CREATE TABLE IF NOT EXISTS ""Subscribers"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_Subscribers"" PRIMARY KEY AUTOINCREMENT, ""Email"" TEXT NOT NULL, ""CreatedAt"" TEXT NOT NULL)",
            @"CREATE UNIQUE INDEX IF NOT EXISTS ""IX_Subscribers_Email"" ON ""Subscribers"" (""Email"")",
            @"CREATE TABLE IF NOT EXISTS ""Settings"" (""Key"" TEXT NOT NULL CONSTRAINT ""PK_Settings"" PRIMARY KEY, ""Value"" TEXT NOT NULL)",
        };
        foreach (var sql in statements) db.Database.ExecuteSqlRaw(sql);

        db.Database.ExecuteSqlRaw(@"CREATE TABLE IF NOT EXISTS ""Visits"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_Visits"" PRIMARY KEY AUTOINCREMENT, ""Day"" TEXT NOT NULL, ""VisitorId"" TEXT NOT NULL, ""Views"" INTEGER NOT NULL)");
        db.Database.ExecuteSqlRaw(@"CREATE UNIQUE INDEX IF NOT EXISTS ""IX_Visits_Day_VisitorId"" ON ""Visits"" (""Day"", ""VisitorId"")");

        db.Database.ExecuteSqlRaw(@"CREATE TABLE IF NOT EXISTS ""EmailVerifications"" (""Id"" INTEGER NOT NULL CONSTRAINT ""PK_EmailVerifications"" PRIMARY KEY AUTOINCREMENT, ""UserId"" INTEGER NOT NULL, ""TokenHash"" TEXT NOT NULL, ""ExpiresAt"" TEXT NOT NULL, ""Used"" INTEGER NOT NULL)");
        db.Database.ExecuteSqlRaw(@"CREATE INDEX IF NOT EXISTS ""IX_EmailVerifications_TokenHash"" ON ""EmailVerifications"" (""TokenHash"")");

        var hasAttempts = db.Database
            .SqlQueryRaw<int>(@"SELECT COUNT(*) AS Value FROM pragma_table_info('PasswordResets') WHERE name = 'Attempts'")
            .AsEnumerable().First();
        if (hasAttempts == 0)
            db.Database.ExecuteSqlRaw(@"ALTER TABLE ""PasswordResets"" ADD COLUMN ""Attempts"" INTEGER NOT NULL DEFAULT 0");

        // عمود جديد في Users: الحسابات القديمة بتتعتبر متفعّلة (DEFAULT 1)
        var hasColumn = db.Database
            .SqlQueryRaw<int>(@"SELECT COUNT(*) AS Value FROM pragma_table_info('Users') WHERE name = 'EmailVerified'")
            .AsEnumerable().First();
        if (hasColumn == 0)
            db.Database.ExecuteSqlRaw(@"ALTER TABLE ""Users"" ADD COLUMN ""EmailVerified"" INTEGER NOT NULL DEFAULT 1");
    }
}
