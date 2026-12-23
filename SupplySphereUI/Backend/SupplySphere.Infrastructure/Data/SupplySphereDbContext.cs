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

    public DbSet<Product> Products { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(SupplySphereDbContext).Assembly);

        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.ProductId);

            entity.HasIndex(p => p.SKU)
                .IsUnique();

            entity.Property(p => p.ProductName)
                .HasMaxLength(150)
                .IsRequired();

            entity.Property(p => p.SKU)
                .HasMaxLength(50)
                .IsRequired();

            entity.Property(p => p.UnitOfMeasure)
                .HasMaxLength(50)
                .IsRequired();
        });
    }
}