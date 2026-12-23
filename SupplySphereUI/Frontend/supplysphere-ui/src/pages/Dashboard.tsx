import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import { getDashboardCounts } from "../services/dashboardService";

function Dashboard() {
    const [counts, setCounts] = useState({
        companies: 0,
        vendors: 0,
        rfqs: 0,
        quotations: 0,
    });
    useEffect(() => {
        const loadDashboard = async () => {
            const data = await getDashboardCounts();
            setCounts(data);
        };
        loadDashboard();
    }, []);
    return (
    <MainLayout>
      <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 500, color: "#0F172A", marginTop: 0,}}>
        Overview
      </h1>

      <div
        style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginTop: "20px",
            width: "100%",
        }}
      >
        <DashboardCard title="Companies" value={counts.companies}/>
        <DashboardCard title="Vendors" value={counts.vendors}/>
        <DashboardCard title="RFQs" value={counts.rfqs}/>
        <DashboardCard title="Quotations" value={counts.quotations}/>
      </div>
    </MainLayout>
  );
}

export default Dashboard;