using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SupplySphere.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AwardVendorFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AwardStatus",
                table: "RFQs",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "AwardedQuotationId",
                table: "RFQs",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "AwardedVendorId",
                table: "RFQs",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AwardStatus",
                table: "RFQs");

            migrationBuilder.DropColumn(
                name: "AwardedQuotationId",
                table: "RFQs");

            migrationBuilder.DropColumn(
                name: "AwardedVendorId",
                table: "RFQs");
        }
    }
}
