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
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";

import MainLayout from "../layouts/MainLayout";

import {
  getWarehouses,
  createWarehouse,
  updateWarehouse
} from "../services/warehouseService";

import type {
  Warehouse,
  WarehouseRequest
} from "../types/warehouse";


const emptyWarehouse: WarehouseRequest = {
  warehouseName: "",
  location: "",
  companyId: 0,
  isActive: true
};


function Warehouses() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState<WarehouseRequest>({
    ...emptyWarehouse
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const loadWarehouses = async () => {
    setLoading(true);

    try {
      const data = await getWarehouses();
      setWarehouses(data);
      setError("");
    } catch {
      setError("Unable to load warehouses.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    void loadWarehouses();
  }, []);


  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyWarehouse });
    setError("");
    setDialogOpen(true);
  };


  const openEdit = (warehouse: Warehouse) => {
    setEditingId(warehouse.warehouseId);

    setForm({
      warehouseName: warehouse.warehouseName,
      location: warehouse.location,
      companyId: warehouse.companyId,
      isActive: warehouse.isActive
    });

    setError("");
    setDialogOpen(true);
  };


  const handleSave = async () => {
    if (
      !form.warehouseName.trim() ||
      !form.location.trim()
    ) {
      setError("Warehouse name and location are required.");
      return;
    }

    if (
      !Number.isInteger(form.companyId) ||
      form.companyId <= 0
    ) {
      setError("Enter a valid Company ID.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload: WarehouseRequest = {
        ...form,
        warehouseName: form.warehouseName.trim(),
        location: form.location.trim()
      };

      if (editingId === null) {
        await createWarehouse(payload);
        setSuccess("Warehouse created successfully.");
      } else {
        await updateWarehouse(editingId, payload);
        setSuccess("Warehouse updated successfully.");
      }

      setDialogOpen(false);
      await loadWarehouses();

    } catch (err) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data;

        setError(
          typeof data === "string"
            ? data
            : typeof data?.detail === "string"
              ? data.detail
              : "Unable to save warehouse."
        );
      } else {
        setError("Unable to save warehouse.");
      }
    } finally {
      setSaving(false);
    }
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
          Warehouse Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
        >
          Add Warehouse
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
              <TableCell>Warehouse ID</TableCell>
              <TableCell>Warehouse Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Company ID</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={24} />
                </TableCell>
              </TableRow>
            ) : warehouses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>
                  No warehouses available.
                </TableCell>
              </TableRow>
            ) : (
              warehouses.map((warehouse) => (
                <TableRow key={warehouse.warehouseId}>
                  <TableCell>{warehouse.warehouseId}</TableCell>
                  <TableCell>{warehouse.warehouseName}</TableCell>
                  <TableCell>{warehouse.location}</TableCell>
                  <TableCell>{warehouse.companyId}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={warehouse.isActive ? "Active" : "Inactive"}
                      color={warehouse.isActive ? "success" : "default"}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => openEdit(warehouse)}
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>


      <Dialog
        open={dialogOpen}
        onClose={() => {
          if (!saving) setDialogOpen(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingId === null ? "Add Warehouse" : "Edit Warehouse"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            <TextField
              label="Warehouse Name"
              value={form.warehouseName}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  warehouseName: e.target.value
                })
              }
            />

            <TextField
              label="Location"
              value={form.location}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  location: e.target.value
                })
              }
            />

            <TextField
              label="Company ID"
              type="number"
              value={form.companyId || ""}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  companyId: Number(e.target.value)
                })
              }
              slotProps={{
                htmlInput: { min: 1, step: 1 }
              }}
            />

            <Button
              variant={form.isActive ? "contained" : "outlined"}
              color={form.isActive ? "success" : "inherit"}
              onClick={() =>
                setForm({
                  ...form,
                  isActive: !form.isActive
                })
              }
            >
              Status: {form.isActive ? "Active" : "Inactive"}
            </Button>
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

export default Warehouses;