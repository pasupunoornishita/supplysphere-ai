import { Dashboard, Business, People, Description as DescriptionIcon, Warehouse } from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarehouseIcon from "@mui/icons-material/Warehouse";

interface Props {
  collapsed: boolean;
}

function Sidebar({ collapsed }: Props) {
  const { pathname } = useLocation();

  const items = [
    { to: "/dashboard", label: "Overview", icon: <Dashboard sx={{ fontSize: 22 }} /> },
    { to: "/companies", label: "Companies", icon: <Business sx={{ fontSize: 22 }} /> },
    { to: "/vendors", label: "Vendors", icon: <People sx={{ fontSize: 22 }} /> },
    { to: "/rfqs", label: "RFQs", icon: <DescriptionIcon sx={{ fontSize: 22}} /> },
    { to: "/quotations", label: "Quotations", icon: <AttachMoneyIcon sx={{ fontSize: 22}} /> },
    { to: "/purchase-orders", label: "Purchase Orders", icon: <ShoppingCartIcon sx={{ fontSize: 22 }} /> },
    { to: "/products", label: "Products", icon: <Inventory2Icon sx={{ fontSize: 22 }} /> },
    { to: "/warehouses", label: "Warehouses", icon: <WarehouseIcon sx={{ fontSize: 22 }} /> },
    { to: "/inventory", label: "Inventory", icon: <Inventory2Icon sx={{ fontSize: 22 }} /> },
  ];

  return (
    <div
      style={{
        width: collapsed ? 72 : 220,
        background: "#0D1B3E",
        color: "#fff",
        minHeight: "100vh",
        transition: "width 0.2s ease",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Brand */}
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          padding: collapsed ? 0 : "0 16px",
          gap: 8,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        {collapsed ? (
          <span style={{ fontWeight: 700, fontSize: 14 }}>SS</span>
        ) : (
          <>
            <span style={{ fontWeight: 700, letterSpacing: 1, fontSize: 15 }}>
              SUPPLYSPHERE
            </span>
            <span style={{ fontSize: 11, opacity: 0.8 }}>AI</span>
          </>
        )}
      </div>

      {/* Nav */}
      <div style={{ padding: "12px 8px" }}>
        {items.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              title={item.label}
              style={{ color: "#fff", textDecoration: "none" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: collapsed ? "center" : "flex-start",
                  gap: 12,
                  padding: collapsed ? "12px 0" : "10px 14px",
                  borderRadius: 6,
                  marginBottom: 4,
                  fontSize: 14,
                  background: active ? "rgba(96, 165, 250, 0.22)" : "transparent",
                }}
              >
                <span style={{ color: "#93C5FD", display: "flex" }}>
                  {item.icon}
                </span>
                {!collapsed && item.label}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;