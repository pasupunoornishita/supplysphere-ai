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
import type { RFQ } from "../types/rfq";
import { getRFQs, createRFQ, updateRFQ } from "../services/rfqService";
import AddRFQDialog from "../components/RFQ/AddRFQDialog";
import EditRFQDialog from "../components/RFQ/EditRFQDialog";

function RFQs() {
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedRfq, setSelectedRfq] = useState<RFQ | null>(null);

  const fetchRfqs = async () => {
    try {
      setLoading(true);
      const data = await getRFQs();
      setRfqs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setRfqs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRfqs();
  }, []);

  const filteredRfqs = useMemo(() => {
    return rfqs.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        r.rfqNumber?.toLowerCase().includes(q) ||
        r.title?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q) ||
        String(r.companyId).includes(q);

      const matchesStatus =
        statusFilter === "ALL" || r.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [rfqs, search, statusFilter]);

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
            RFQs
          </Typography>
          <Typography sx={{ color: "#64748B", mt: 0.5, fontSize: 14 }}>
            {filteredRfqs.length} rfqs
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => setOpenAdd(true)}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Add RFQ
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
          placeholder="Search RFQ..."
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
          <MenuItem value="Draft">Draft</MenuItem>
          <MenuItem value="Open">Open</MenuItem>
          <MenuItem value="Closed">Closed</MenuItem>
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
            minWidth: 1000,
            width: "100%",
            "& td:last-of-type, & th:last-of-type": {
              borderRight: "none",
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ ...headSx, width: 80 }}>ID</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>RFQ Number</TableCell>
              <TableCell sx={{ ...headSx, width: 220 }}>Title</TableCell>
              <TableCell sx={{ ...headSx, width: 120 }}>Budget</TableCell>
              <TableCell sx={{ ...headSx, width: 130 }}>Due Date</TableCell>
              <TableCell sx={{ ...headSx, width: 110 }}>Status</TableCell>
              <TableCell sx={{ ...headSx, width: 110 }}> Award Vendor</TableCell>
              <TableCell sx={{ ...headSx, width: 110 }}> Award Quotation</TableCell>
              <TableCell sx={{ ...headSx, width: 110 }}> Award Status</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>Company Id</TableCell>
              <TableCell sx={{ ...headSx, width: 90 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={cellSx}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : filteredRfqs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={cellSx}>
                  No RFQs found
                </TableCell>
              </TableRow>
            ) : (
              filteredRfqs.map((rfq) => (
                <TableRow key={rfq.rfqId} hover>
                  <TableCell sx={{ ...cellSx, fontWeight: 600 }}>
                    #{rfq.rfqId}
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <Link
                      to={`/rfqs/${rfq.rfqId}`}
                      style={{
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 700,
                      }}
                    >
                      {rfq.rfqNumber}
                    </Link>
                  </TableCell>

                  <TableCell sx={cellSx}>{rfq.title}</TableCell>
                  <TableCell sx={cellSx}>₹{rfq.budget}</TableCell>
                  <TableCell sx={cellSx}>
                    {rfq.dueDate
                      ? new Date(rfq.dueDate).toLocaleDateString()
                      : "-"}
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <Chip
                      label={rfq.status}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: 11,
                        borderRadius: "999px",
                        bgcolor:
                          rfq.status === "Open"
                            ? "#DCFCE7"
                            : rfq.status === "Closed"
                              ? "#F1F5F9"
                              : "#DBEAFE",
                        color:
                          rfq.status === "Open"
                            ? "#15803D"
                            : rfq.status === "Closed"
                              ? "#64748B"
                              : "#1D4ED8",
                      }}
                    />
                  </TableCell>
                  <TableCell sx={cellSx}>{rfq.awardedVendorId}</TableCell>
                  <TableCell sx={cellSx}>{rfq.awardedQuotationId}</TableCell>
                  <TableCell sx={cellSx}>{rfq.awardStatus}</TableCell>

                  <TableCell sx={cellSx}>{rfq.companyId}</TableCell>

                  <TableCell sx={cellSx}>
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setSelectedRfq(rfq);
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

      <AddRFQDialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={async (rfq) => {
          await createRFQ(rfq);
          setOpenAdd(false);
          fetchRfqs();
        }}
      />

      <EditRFQDialog
        open={openEdit}
        rfq={selectedRfq}
        onClose={() => setOpenEdit(false)}
        onSave={async (id, rfq) => {
          await updateRFQ(id, rfq);
          setOpenEdit(false);
          fetchRfqs();
        }}
      />
    </MainLayout>
  );
}

export default RFQs;