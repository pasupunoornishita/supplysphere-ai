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
    public DbSet<Warehouse> Warehouses { get; set; }
    public DbSet<Inventory> Inventories { get; set; }
    public DbSet<StockMovement> StockMovements { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(SupplySphereDbContext).Assembly);

        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.ProductId);

            entity.HasIndex(p => p.SKU).IsUnique();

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

        modelBuilder.Entity<Warehouse>(entity =>
        {
            entity.HasKey(w => w.WarehouseId);

            entity.Property(w => w.WarehouseName)
                .HasMaxLength(150)
                .IsRequired();

            entity.Property(w => w.Location)
                .HasMaxLength(250)
                .IsRequired();
            
            entity.HasOne(w => w.Company)
                .WithMany()
                .HasForeignKey(w => w.CompanyId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Inventory>(entity =>
        {
            entity.HasKey(i => i.InventoryId);

            entity.HasIndex(i => new { i.ProductId, i.WarehouseId}).IsUnique();

            entity.HasOne(i => i.Product)
                .WithMany()
                .HasForeignKey(i => i.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(i => i.Warehouse)
                .WithMany()
                .HasForeignKey(i => i.WarehouseId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.Property(i => i.QuantityAvailable)
                .IsRequired();

            entity.Property(i => i.QuantityReserved)
                .IsRequired();
        });

        modelBuilder.Entity<StockMovement>(entity =>
        {
            entity.HasKey(s => s.StockMovementId);

            entity.HasOne(s => s.Inventory)
                .WithMany()
                .HasForeignKey(s => s.InventoryId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.Property(s => s.MovementType)
                .HasMaxLength(20)
                .IsRequired();

            entity.Property(s => s.ReferenceNumber)
                .HasMaxLength(100)
                .IsRequired();

            entity.Property(s => s.Reason)
                .HasMaxLength(500)
                .IsRequired();

            entity.HasIndex(s => new { s.InventoryId, s.ReferenceNumber }).IsUnique();
        })
    }
}