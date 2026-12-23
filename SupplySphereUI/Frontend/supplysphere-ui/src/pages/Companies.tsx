import { useEffect, useMemo, useState } from "react";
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
import type { Company } from "../types/company";
import { getCompanies } from "../services/companyService";
import AddCompanyDialog from "../components/company/AddCompanyDialog";
import EditCompanyDialog from "../components/company/EditCompanyDialog";
import {Link} from "react-router-dom";

function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCompanies();
      setCompanies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setCompanies([]);
      setError(
        "Unable to load companies. Make sure the API is running (dotnet run on port 5067)."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        c.companyName?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.phone?.toLowerCase().includes(q) ||
        c.address?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && c.isActive) ||
        (statusFilter === "INACTIVE" && !c.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [companies, search, statusFilter]);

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
            Companies
          </Typography>
          <Typography sx={{ color: "#64748B", mt: 0.5, fontSize: 14 }}>
            {filteredCompanies.length} companies
          </Typography>
          {error && (
            <Typography sx={{ color: "#DC2626", mt: 0.5, fontSize: 13 }}>
              {error}
            </Typography>
          )}
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          {error && (
            <Button
              variant="outlined"
              onClick={fetchCompanies}
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Retry
            </Button>
          )}
          <Button
            variant="contained"
            onClick={() => setOpenAdd(true)}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add Company
          </Button>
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
          placeholder="Search company..."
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
          overflow: "auto",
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
              <TableCell sx={{ ...headSx, width: 280 }}>Company</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>Phone</TableCell>
              <TableCell sx={{ ...headSx, width: 210 }}>Address</TableCell>
              <TableCell sx={{ ...headSx, width: 120 }}>Status</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={cellSx}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : filteredCompanies.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={cellSx}>
                  {error ? "Could not load companies" : "No companies found"}
                </TableCell>
              </TableRow>
            ) : (
              filteredCompanies.map((company) => (
                <TableRow key={company.companyId} hover>
                  <TableCell sx={{ ...cellSx, fontWeight: 600 }}>
                    #{company.companyId}
                  </TableCell>

                  <TableCell sx={cellSx}>
                  <Link to={`/companies/${company.companyId}`}
                    style={{textDecoration: "none", color: "#1976d2", fontWeight: 700,}}
                  >
                    {company.companyName}
                  </Link>

                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      {company.email}
                    </Typography>
                  </TableCell>

                  <TableCell sx={cellSx}>{company.phone}</TableCell>
                  <TableCell sx={cellSx}>{company.address}</TableCell>

                  <TableCell sx={cellSx}>
                    <Chip
                      label={company.isActive ? "ACTIVE" : "INACTIVE"}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: 11,
                        borderRadius: "999px",
                        bgcolor: company.isActive ? "#DCFCE7" : "#F1F5F9",
                        color: company.isActive ? "#15803D" : "#64748B",
                      }}
                    />
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setSelectedCompany(company);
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

      <AddCompanyDialog
        open={openAdd}
        handleClose={() => setOpenAdd(false)}
        refreshCompanies={fetchCompanies}
      />

      <EditCompanyDialog
        open={openEdit}
        handleClose={() => setOpenEdit(false)}
        company={selectedCompany}
        refreshCompanies={fetchCompanies}
      />
    </MainLayout>
  );
}

export default Companies;