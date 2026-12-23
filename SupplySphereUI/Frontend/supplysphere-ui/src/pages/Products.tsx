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
  getProducts,
  createProduct,
  updateProduct
} from "../services/productService";

import type {
  Product,
  ProductRequest
} from "../types/product";


const emptyProduct: ProductRequest = {
  productName: "",
  sku: "",
  description: "",
  unitOfMeasure: "Pieces",
  reorderLevel: 10,
  isActive: true
};


function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState<ProductRequest>({
    ...emptyProduct
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const loadProducts = async () => {
    setLoading(true);

    try {
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch {
      setError("Unable to load products.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    void loadProducts();
  }, []);


  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyProduct });
    setError("");
    setDialogOpen(true);
  };


  const openEdit = (product: Product) => {
    setEditingId(product.productId);

    setForm({
      productName: product.productName,
      sku: product.sku,
      description: product.description,
      unitOfMeasure: product.unitOfMeasure,
      reorderLevel: product.reorderLevel,
      isActive: product.isActive
    });

    setError("");
    setDialogOpen(true);
  };


  const handleSave = async () => {
    if (
      !form.productName.trim() ||
      !form.sku.trim() ||
      !form.unitOfMeasure.trim()
    ) {
      setError("Product name, SKU, and unit are required.");
      return;
    }

    if (
      !Number.isInteger(form.reorderLevel) ||
      form.reorderLevel < 0
    ) {
      setError("Reorder level must be a non-negative integer.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload: ProductRequest = {
        ...form,
        productName: form.productName.trim(),
        sku: form.sku.trim(),
        unitOfMeasure: form.unitOfMeasure.trim()
      };

      if (editingId === null) {
        await createProduct(payload);
        setSuccess("Product created successfully.");
      } else {
        await updateProduct(editingId, payload);
        setSuccess("Product updated successfully.");
      }

      setDialogOpen(false);
      await loadProducts();

    } catch (err) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data;

        setError(
          typeof data === "string"
            ? data
            : typeof data?.detail === "string"
              ? data.detail
              : "Unable to save product."
        );
      } else {
        setError("Unable to save product.");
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
          Product Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
        >
          Add Product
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
              <TableCell>Product ID</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Unit</TableCell>
              <TableCell>Reorder Level</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <CircularProgress size={24} />
                </TableCell>
              </TableRow>
            ) : products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  No products available.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.productId}>
                  <TableCell>{product.productId}</TableCell>
                  <TableCell>{product.productName}</TableCell>
                  <TableCell>{product.sku}</TableCell>
                  <TableCell>{product.unitOfMeasure}</TableCell>
                  <TableCell>{product.reorderLevel}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={product.isActive ? "Active" : "Inactive"}
                      color={product.isActive ? "success" : "default"}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => openEdit(product)}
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
          {editingId === null ? "Add Product" : "Edit Product"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            <TextField
              label="Product Name"
              value={form.productName}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  productName: e.target.value
                })
              }
            />

            <TextField
              label="SKU"
              value={form.sku}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  sku: e.target.value
                })
              }
            />

            <TextField
              label="Description"
              multiline
              minRows={2}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value
                })
              }
            />

            <TextField
              label="Unit of Measure"
              value={form.unitOfMeasure}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  unitOfMeasure: e.target.value
                })
              }
            />

            <TextField
              label="Reorder Level"
              type="number"
              value={form.reorderLevel}
              onChange={(e) =>
                setForm({
                  ...form,
                  reorderLevel: Number(e.target.value)
                })
              }
              slotProps={{htmlInput: { min: 0, step: 1 }}}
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

export default Products;