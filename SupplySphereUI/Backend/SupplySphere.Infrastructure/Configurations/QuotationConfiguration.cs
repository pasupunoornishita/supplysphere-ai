using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SupplySphere.Core.Entities;

namespace SupplySphere.Infrastructure.Configurations;

public class QuotationConfiguration : IEntityTypeConfiguration<Quotation>
{
    public void Configure(EntityTypeBuilder<Quotation> builder)
    {
        builder.HasKey(x => x.QuotationId);

        builder.Property(x => x.Amount).HasPrecision(18, 2);

        builder.Property(x => x.Remarks).HasMaxLength(500);

        builder.Property(x => x.Status).HasMaxLength(50);
    }
}