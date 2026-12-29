import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EditIcon from "@mui/icons-material/Edit";

import axios from "axios";

import MainLayout from "../layouts/MainLayout";

import {
  getInventories,
  createInventory,
  updateInventory,
  analyzeInventory
} from "../services/inventoryService";

import { getProducts } from "../services/productService";
import { getWarehouses } from "../services/warehouseService";

import type {
  Inventory,
  InventoryRequest,
  InventoryAnalysisResult
} from "../types/inventory";

import type { Product } from "../types/product";
import type { Warehouse } from "../types/warehouse";


const emptyInventory: InventoryRequest = {
  productId: 0,
  warehouseId: 0,
  quantityAvailable: 0,
  quantityReserved: 0
};


function InventoryPage() {

  const [inventories, setInventories] =
    useState<Inventory[]>([]);

  const [products, setProducts] =
    useState<Product[]>([]);

  const [warehouses, setWarehouses] =
    useState<Warehouse[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [analyzingId, setAnalyzingId] =
    useState<number | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [form, setForm] =
    useState<InventoryRequest>({ ...emptyInventory });

  const [analysis, setAnalysis] =
    useState<InventoryAnalysisResult | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const getErrorMessage = (err: unknown): string => {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data;

      if (typeof data === "string") return data;
      if (typeof data?.detail === "string") return data.detail;
    }

    return "The request could not be completed.";
  };


  const loadData = async () => {
    setLoading(true);

    try {
      const [inventoryData, productData, warehouseData] =
        await Promise.all([
          getInventories(),
          getProducts(),
          getWarehouses()
        ]);

      setInventories(inventoryData);
      setProducts(productData);
      setWarehouses(warehouseData);
      setError("");

    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    void loadData();
  }, []);


  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyInventory });
    setError("");
    setDialogOpen(true);
  };


  const openEdit = (inventory: Inventory) => {
    setEditingId(inventory.inventoryId);

    setForm({
      productId: inventory.productId,
      warehouseId: inventory.warehouseId,
      quantityAvailable: inventory.quantityAvailable,
      quantityReserved: inventory.quantityReserved
    });

    setError("");
    setDialogOpen(true);
  };


  const handleSave = async () => {
    if (form.productId <= 0 || form.warehouseId <= 0) {
      setError("Select a product and warehouse.");
      return;
    }

    if (
      !Number.isInteger(form.quantityAvailable) ||
      !Number.isInteger(form.quantityReserved) ||
      form.quantityAvailable < 0 ||
      form.quantityReserved < 0 ||
      form.quantityReserved > form.quantityAvailable
    ) {
      setError(
        "Enter valid quantities. Reserved stock cannot exceed available stock."
      );
      return;
    }

    setSaving(true);
    setError("");

    try {
      if (editingId === null) {
        await createInventory(form);
        setSuccess("Inventory created successfully.");
      } else {
        await updateInventory(editingId, form);
        setSuccess("Inventory updated successfully.");
      }

      setDialogOpen(false);
      setAnalysis(null);

      await loadData();

    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };


  const handleAnalyze = async (id: number) => {
    setAnalyzingId(id);
    setError("");
    setAnalysis(null);

    try {
      const result = await analyzeInventory(id);
      setAnalysis(result);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setAnalyzingId(null);
    }
  };


  const getFreeStock = (inventory: Inventory) =>
    inventory.quantityAvailable - inventory.quantityReserved;


  const getStockStatus = (inventory: Inventory) => {
    const free = getFreeStock(inventory);
    const reorder = inventory.product?.reorderLevel ?? 0;

    if (free <= 0) return "Out of Stock";
    if (free <= reorder) return "Low Stock";

    return "Healthy";
  };


  return (
    <MainLayout>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3
        }}
      >
        <Typography variant="h4">
          Inventory Stock Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
        >
          Add Inventory
        </Button>
      </Box>


      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccess("")}
        >
          {success}
        </Alert>
      )}


      {error && !dialogOpen && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}


      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Warehouse</TableCell>
              <TableCell>On Hand</TableCell>
              <TableCell>Reserved</TableCell>
              <TableCell>Free Stock</TableCell>
              <TableCell>Reorder Level</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress size={24} />
                </TableCell>
              </TableRow>
            ) : inventories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8}>
                  No inventory records available.
                </TableCell>
              </TableRow>
            ) : (
              inventories.map((inventory) => {
                const status = getStockStatus(inventory);

                return (
                  <TableRow key={inventory.inventoryId}>
                    <TableCell>
                      {inventory.product?.productName ??
                        inventory.productId}
                    </TableCell>

                    <TableCell>
                      {inventory.warehouse?.warehouseName ??
                        inventory.warehouseId}
                    </TableCell>

                    <TableCell>
                      {inventory.quantityAvailable}
                    </TableCell>

                    <TableCell>
                      {inventory.quantityReserved}
                    </TableCell>

                    <TableCell>
                      {getFreeStock(inventory)}
                    </TableCell>

                    <TableCell>
                      {inventory.product?.reorderLevel ?? "-"}
                    </TableCell>

                    <TableCell>
                      <Chip
                        size="small"
                        label={status}
                        color={
                          status === "Healthy"
                            ? "success"
                            : status === "Low Stock"
                              ? "warning"
                              : "error"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => openEdit(inventory)}
                        >
                          Edit
                        </Button>

                        <Button
                          size="small"
                          startIcon={
                            analyzingId === inventory.inventoryId
                              ? <CircularProgress size={16} />
                              : <AutoAwesomeIcon />
                          }
                          disabled={analyzingId !== null}
                          onClick={() =>
                            handleAnalyze(inventory.inventoryId)
                          }
                        >
                          Analyze
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>


      {analysis && (
        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Inventory Analysis Results
          </Typography>

          <Alert
            severity={
              analysis.stock_status === "Healthy"
                ? "success"
                : "warning"
            }
            sx={{ mb: 2 }}
          >
            {analysis.product_name} at {analysis.warehouse_name}:{" "}
            {analysis.stock_status}
          </Alert>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 2
            }}
          >
            {[
              ["On Hand", analysis.quantity_available],
              ["Reserved", analysis.quantity_reserved],
              ["Free Stock", analysis.free_stock],
              ["Reorder Level", analysis.reorder_level],
              [
                "Recommended Order",
                analysis.recommended_order_quantity
              ]
            ].map(([label, value]) => (
              <Paper
                key={String(label)}
                variant="outlined"
                sx={{ p: 2 }}
              >
                <Typography color="text.secondary">
                  {label}
                </Typography>

                <Typography variant="h6">
                  {value}
                </Typography>
              </Paper>
            ))}
          </Box>

          <Alert severity="info" sx={{ mt: 3 }}>
            This recommendation is based on the current
            free stock and configured reorder level.
            It is not a demand forecast.
          </Alert>
        </Paper>
      )}


      <Dialog
        open={dialogOpen}
        onClose={() => {
          if (!saving) setDialogOpen(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingId === null
            ? "Add Inventory"
            : "Edit Inventory"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            <TextField
              select
              label="Product"
              value={form.productId || ""}
              disabled={editingId !== null}
              onChange={(e) =>
                setForm({
                  ...form,
                  productId: Number(e.target.value)
                })
              }
            >
              {products
                .filter(p => p.isActive)
                .map(p => (
                  <MenuItem
                    key={p.productId}
                    value={p.productId}
                  >
                    {p.productName} ({p.sku})
                  </MenuItem>
                ))}
            </TextField>

            <TextField
              select
              label="Warehouse"
              value={form.warehouseId || ""}
              disabled={editingId !== null}
              onChange={(e) =>
                setForm({
                  ...form,
                  warehouseId: Number(e.target.value)
                })
              }
            >
              {warehouses
                .filter(w => w.isActive)
                .map(w => (
                  <MenuItem
                    key={w.warehouseId}
                    value={w.warehouseId}
                  >
                    {w.warehouseName}
                  </MenuItem>
                ))}
            </TextField>

            <TextField
              label="Quantity On Hand"
              type="number"
              value={form.quantityAvailable}
              onChange={(e) =>
                setForm({
                  ...form,
                  quantityAvailable: Number(e.target.value)
                })
              }
            />

            <TextField
              label="Quantity Reserved"
              type="number"
              value={form.quantityReserved}
              onChange={(e) =>
                setForm({
                  ...form,
                  quantityReserved: Number(e.target.value)
                })
              }
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setDialogOpen(false)}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

    </MainLayout>
  );
}

export default InventoryPage;