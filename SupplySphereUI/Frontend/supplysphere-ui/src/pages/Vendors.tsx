import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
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
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import MainLayout from "../layouts/MainLayout";
import type { Vendor } from "../types/vendor";
import {
  getVendors,
  createVendor,
  updateVendor,
} from "../services/vendorService";
import AddVendorDialog from "../components/Vendor/AddVendorDialog";
import EditVendorDialog from "../components/Vendor/EditVendorDialog";

function Vendors() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const data = await getVendors();
      setVendors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setVendors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const filteredVendors = useMemo(() => {
    return vendors.filter((v) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        v.vendorName?.toLowerCase().includes(q) ||
        v.email?.toLowerCase().includes(q) ||
        v.phone?.toLowerCase().includes(q) ||
        v.address?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && v.isActive) ||
        (statusFilter === "INACTIVE" && !v.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [vendors, search, statusFilter]);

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
            Vendors
          </Typography>
          <Typography sx={{ color: "#64748B", mt: 0.5, fontSize: 14 }}>
            {filteredVendors.length} vendors
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => setOpenAdd(true)}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Add Vendor
        </Button>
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
          placeholder="Search vendor..."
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

        <TextField
          select
          size="small"
          label="Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ minWidth: 140, bgcolor: "#fff" }}
        >
          <MenuItem value="ALL">All</MenuItem>
          <MenuItem value="ACTIVE">Active</MenuItem>
          <MenuItem value="INACTIVE">Inactive</MenuItem>
        </TextField>

        <Button
          variant="outlined"
          startIcon={<ClearIcon />}
          onClick={() => {
            setSearch("");
            setStatusFilter("ALL");
          }}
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
            minWidth: 940,
            width: "100%",
            "& td:last-of-type, & th:last-of-type": {
              borderRight: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ ...headSx, width: 90 }}>ID</TableCell>
              <TableCell sx={{ ...headSx, width: 260 }}>Vendor</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>Phone</TableCell>
              <TableCell sx={{ ...headSx, width: 200 }}>Address</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>CompanyId</TableCell>
              <TableCell sx={{ ...headSx, width: 120 }}>Status</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : filteredVendors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  No vendors found
                </TableCell>
              </TableRow>
            ) : (
              filteredVendors.map((vendor) => (
                <TableRow key={vendor.vendorId} hover>
                  <TableCell sx={{ ...cellSx, fontWeight: 600 }}>
                      #{vendor.vendorId}
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <Link
                      to={`/vendors/${vendor.vendorId}`}
                      style={{
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 700,
                      }}
                    >
                        {vendor.vendorName}
                    </Link> 
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      {vendor.email}
                    </Typography>
                  </TableCell>

                  <TableCell sx={cellSx}>{vendor.phone}</TableCell>
                  <TableCell sx={cellSx}>{vendor.address}</TableCell>
                  <TableCell sx={cellSx}>{vendor.companyId}</TableCell>

                  <TableCell sx={cellSx}>
                    <Chip
                      label={vendor.isActive ? "ACTIVE" : "INACTIVE"}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: 11,
                        borderRadius: "999px",
                        bgcolor: vendor.isActive ? "#DCFCE7" : "#F1F5F9",
                        color: vendor.isActive ? "#15803D" : "#64748B",
                      }}
                    />
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setSelectedVendor(vendor);
                        setOpenEdit(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddVendorDialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={async (vendor) => {
          await createVendor(vendor);
          setOpenAdd(false);
          fetchVendors();
        }}
      />

      <EditVendorDialog
        open={openEdit}
        vendor={selectedVendor}
        onClose={() => setOpenEdit(false)}
        onSave={async (id, vendor) => {
          await updateVendor(id, vendor);
          setOpenEdit(false);
          fetchVendors();
        }}
      />
    </MainLayout>
  );
}

export default Vendors;