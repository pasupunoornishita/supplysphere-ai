using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SupplySphere.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class VendorModule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Rating",
                table: "Vendors");

            migrationBuilder.RenameColumn(
                name: "Status",
                table: "Vendors",
                newName: "VendorName");

            migrationBuilder.RenameColumn(
                name: "ContactPerson",
                table: "Vendors",
                newName: "Phone");

            migrationBuilder.RenameColumn(
                name: "CompanyName",
                table: "Vendors",
                newName: "Address");

            migrationBuilder.AddColumn<int>(
                name: "CompanyId",
                table: "Vendors",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Vendors",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CompanyId",
                table: "Vendors");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Vendors");

            migrationBuilder.RenameColumn(
                name: "VendorName",
                table: "Vendors",
                newName: "Status");

            migrationBuilder.RenameColumn(
                name: "Phone",
                table: "Vendors",
                newName: "ContactPerson");

            migrationBuilder.RenameColumn(
                name: "Address",
                table: "Vendors",
                newName: "CompanyName");

            migrationBuilder.AddColumn<decimal>(
                name: "Rating",
                table: "Vendors",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);
        }
    }
}
