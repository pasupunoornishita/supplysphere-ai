import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Menu, MenuItem, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

function Header({ onToggle }: Props) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <div
      style={{
        height: 56,
        background: "#0D1B3E",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <IconButton onClick={onToggle} sx={{ color: "#fff", p: 0.5 }}>
          <MenuIcon />
        </IconButton>
        <span style={{ fontSize: 15 }}>Overview</span>
      </div>

      <div
        style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        <span style={{ fontSize: 14 }}>Pasupunoor, Nishita</span>
        <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: "#1E3A5F" }}>
          PN
        </Avatar>
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem disabled>Pasupunoor, Nishita</MenuItem>
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            navigate("/");
          }}
        >
          Logout
        </MenuItem>
      </Menu>
    </div>
  );
}

export default Header;