import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  IconButton,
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
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import MainLayout from "../layouts/MainLayout";
import type { Quotation } from "../types/quotation";
import {
  getQuotations,
  createQuotation,
  updateQuotation,
} from "../services/quotationService";
import AddQuotationDialog from "../components/quotation/AddQuotationDialog";
import EditQuotationDialog from "../components/quotation/EditQuotationDialog";

function Quotations() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedQuotation, setSelectedQuotation] =
    useState<Quotation | null>(null);

  const fetchQuotations = async () => {
    try {
      setLoading(true);
      const data = await getQuotations();
      setQuotations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setQuotations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, []);

  const filteredQuotations = useMemo(() => {
    return quotations.filter((q) => {
      const term = search.toLowerCase();
      if (!term) return true;

      return (
        q.remarks?.toLowerCase().includes(term) ||
        String(q.amount).includes(term) ||
        String(q.rfqId).includes(term) ||
        String(q.vendorId).includes(term) ||
        String(q.quotationId).includes(term)
      );
    });
  }, [quotations, search]);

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
            Quotations
          </Typography>
          <Typography sx={{ color: "#64748B", mt: 0.5, fontSize: 14 }}>
            {filteredQuotations.length} quotations
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => setOpenAdd(true)}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Add Quotation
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
          placeholder="Search quotation..."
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
              <TableCell sx={{ ...headSx, width: 120 }}>Amount</TableCell>
              <TableCell sx={{ ...headSx, width: 240 }}>Remarks</TableCell>
              <TableCell sx={{ ...headSx, width: 140 }}>Submitted</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>RFQ Id</TableCell>
              <TableCell sx={{ ...headSx, width: 100 }}>Vendor Id</TableCell>
              <TableCell sx={{ ...headSx, width: 90 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : filteredQuotations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={cellSx}>
                  No quotations found
                </TableCell>
              </TableRow>
            ) : (
              filteredQuotations.map((quotation) => (
                <TableRow key={quotation.quotationId} hover>
                  <TableCell sx={{ ...cellSx, fontWeight: 600 }}>
                    #{quotation.quotationId}
                  </TableCell>

                  <TableCell sx={cellSx}>
                    <Link
                      to={`/quotations/${quotation.quotationId}`}
                      style={{
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 700,
                      }}
                    >
                      ₹{quotation.amount}
                    </Link>
                  </TableCell>

                  <TableCell sx={cellSx}>{quotation.remarks}</TableCell>

                  <TableCell sx={cellSx}>
                    {quotation.submittedDate
                      ? new Date(quotation.submittedDate).toLocaleDateString()
                      : "-"}
                  </TableCell>

                  <TableCell sx={cellSx}>{quotation.rfqId}</TableCell>
                  <TableCell sx={cellSx}>{quotation.vendorId}</TableCell>

                  <TableCell sx={cellSx}>
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setSelectedQuotation(quotation);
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

      <AddQuotationDialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={async (quotation) => {
          await createQuotation(quotation);
          setOpenAdd(false);
          fetchQuotations();
        }}
      />

      <EditQuotationDialog
        open={openEdit}
        quotation={selectedQuotation}
        onClose={() => setOpenEdit(false)}
        onSave={async (id, quotation) => {
          await updateQuotation(id, quotation);
          setOpenEdit(false);
          fetchQuotations();
        }}
      />
    </MainLayout>
  );
}

export default Quotations;