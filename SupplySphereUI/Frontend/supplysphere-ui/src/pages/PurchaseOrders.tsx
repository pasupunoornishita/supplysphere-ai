import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import MainLayout from "../layouts/MainLayout";
import type { PurchaseOrder } from "../types/purchaseOrder";
import { getPurchaseOrders } from "../services/purchaseOrderService";

function PurchaseOrders() {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadPurchaseOrders = async () => {
    try {
      setLoading(true);
      const data = await getPurchaseOrders();
      setOrders(data);
    } catch (error) {
      console.error(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPurchaseOrders();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.poNumber?.toLowerCase().includes(q) ||
        o.status?.toLowerCase().includes(q) ||
        String(o.rfqId).includes(q) ||
        String(o.vendorId).includes(q) ||
        String(o.amount).includes(q)
    );
  }, [orders, search]);

  const cellSx = {
    borderRight: "1px solid #E2E8F0",
    borderBottom: "1px solid #E2E8F0",
    color: "#0F172A",
    fontSize: 13,
    py: 1.5,
  };

  const headSx = {
    ...cellSx,
    bgcolor: "#F8FAFC",
    color: "#64748B",
    fontWeight: 600,
    fontSize: 12,
  };

  return (
    <MainLayout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: 36,
              fontWeight: 500,
              color: "#0F172A",
              lineHeight: 1.1,
            }}
          >
            Purchase Orders
          </Typography>
          <Typography sx={{ color: "#64748B", mt: 0.5, fontSize: 14 }}>
            {filtered.length} purchase orders
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          flexWrap: "wrap",
          alignItems: "center",
          mb: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="Search purchase order..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 260, bgcolor: "#fff" }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          variant="outlined"
          startIcon={<ClearIcon />}
          onClick={() => setSearch("")}
          sx={{ textTransform: "none" }}
        >
          Clear
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          width: "100%",
          border: "1px solid #CBD5E1",
          borderRadius: 2,
          overflowX: "auto",
        }}
      >
        <Table
          sx={{
            tableLayout: "fixed",
            minWidth: 960,
            width: "100%",
            "& td:last-of-type, & th:last-of-type": {
              borderRight: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ ...headSx, width: 80 }}>ID</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>PO Number</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>RFQ Id</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>Vendor Id</TableCell>
              <TableCell sx={{ ...headSx, width: 120 }}>Amount</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>Created</TableCell>
              <TableCell sx={{ ...headSx, width: 120 }}>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  No purchase orders found
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((po) => (
                <TableRow key={po.purchaseOrderId} hover>
                  <TableCell sx={{ ...cellSx, fontWeight: 600 }}>
                    #{po.purchaseOrderId}
                  </TableCell>
                  <TableCell sx={cellSx}>{po.poNumber}</TableCell>
                  <TableCell sx={cellSx}>{po.rfqId}</TableCell>
                  <TableCell sx={cellSx}>{po.vendorId}</TableCell>
                  <TableCell sx={cellSx}>₹{po.amount}</TableCell>
                  <TableCell sx={cellSx}>
                    {po.createdDate
                      ? new Date(po.createdDate).toLocaleDateString()
                      : "-"}
                  </TableCell>
                  <TableCell sx={cellSx}>
                    <Chip
                      label={po.status}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: 11,
                        borderRadius: "999px",
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </MainLayout>
  );
}

export default PurchaseOrders;