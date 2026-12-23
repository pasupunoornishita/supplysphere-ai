import { useState, type ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

interface Props {
  children: ReactNode;
}

function MainLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar collapsed={collapsed} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
        />

        <div
          style={{
            flex: 1,
            padding: "28px 32px",
            background: "#F4F7F9",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;