using Microsoft.EntityFrameworkCore;
using SupplySphere.Core.Entities;
using System.Numerics;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;

namespace SupplySphere.Infrastructure.Data;

public class SupplySphereDbContext : DbContext
{
    public SupplySphereDbContext(DbContextOptions<SupplySphereDbContext> options) : base(options)
    {
    }

    public DbSet<Company> Companies { get; set; }

    public DbSet<User> Users { get; set; }

    public DbSet<Vendor> Vendors { get; set; }

    public DbSet<RFQ> RFQs { get; set; }

    public DbSet<Quotation> Quotations { get; set; }

    public DbSet<PurchaseOrder> PurchaseOrders { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(SupplySphereDbContext).Assembly);
    }
}