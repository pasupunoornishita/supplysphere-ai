import { BrowserRouter, Routes, Route } from "react-router-dom";
import CompanyDetails from "../pages/CompanyDetails";
import Dashboard from "../pages/Dashboard";
import Companies from "../pages/Companies";
import Vendors from "../pages/Vendors";
import Login from "../pages/Login";
import VendorDetails from "../pages/VendorDetails";
import RFQs from "../pages/RFQs";
import RFQDetails from "../pages/RFQDetails";
import Quotations from "../pages/Quotations";
import QuotationDetails from "../pages/QuotationDetails";
import PurchaseOrders from "../pages/PurchaseOrders";
import Products from "../pages/Products";
import Warehouses from "../pages/Warehouses";
import InventoryPage from "../pages/Inventory";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/companies"
          element={<Companies />}
        />

        <Route
          path="/companies/:id"
          element={<CompanyDetails />}
        />

        <Route
          path="/vendors"
          element={<Vendors />}
        />

        <Route
          path="/vendors/:id"
          element={<VendorDetails />}
        />
        
        <Route
          path="/rfqs"
          element={<RFQs />}
        />

        <Route
          path="/rfqs/:id"
          element={<RFQDetails />}
        />
        
        <Route 
          path="/quotations"
          element={<Quotations />}
        />

        <Route 
          path="/quotations/:id"
          element={<QuotationDetails />}
        />

        <Route
          path="/purchase-orders"
          element={<PurchaseOrders />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/warehouses"
          element={<Warehouses />}
        />

        <Route
          path="/inventory"
          element={<InventoryPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;