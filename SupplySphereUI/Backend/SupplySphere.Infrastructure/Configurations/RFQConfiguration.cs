using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using SupplySphere.Core.Entities;

namespace SupplySphere.Infrastructure.Configurations;

public class RFQConfiguration : IEntityTypeConfiguration<RFQ>
{
    public void Configure(EntityTypeBuilder<RFQ> builder)
    {
        builder.HasKey(x => x.RFQId);

        builder.Property(x => x.RFQNumber).HasMaxLength(50).IsRequired();

        builder.Property(x => x.Title).HasMaxLength(200).IsRequired();

        builder.Property(x => x.Budget).HasPrecision(18, 2);       

        builder.Property(x => x.Status).HasMaxLength(50);
    }
}