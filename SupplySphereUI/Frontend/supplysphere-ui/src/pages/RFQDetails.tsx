import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  Paper,
  Typography,
  Chip,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Box,
  Alert,
  CircularProgress,
  Divider
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import MainLayout from "../layouts/MainLayout";

import {
  getRFQById,
  awardVendor
} from "../services/rfqService";

import {
  getQuotations
} from "../services/quotationService";

import {
  analyzeRFQ
} from "../services/aiAnalysisService";

import type { RFQ } from "../types/rfq";

import type { Quotation } from "../types/quotation";

import type {
  AIAnalysisResult
} from "../types/aiAnalysis";

import axios from "axios";


function RFQDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [rfq, setRfq] = useState<RFQ | null>(null);

  const [quotations, setQuotations] =
    useState<Quotation[]>([]);

  const [analysis, setAnalysis] =
    useState<AIAnalysisResult | null>(null);

  const [analyzing, setAnalyzing] =
    useState(false);

  const [awarding, setAwarding] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(true);


  // Format currency
  const formatCurrency = (amount: number) => {

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(amount);

  };


  // Load RFQ and quotations
  useEffect(() => {

    let active = true;

    const load = async () => {

      setLoading(true);
      setError("");
      setAnalysis(null);

      try {

        const rfqId = Number(id);

        if (!Number.isInteger(rfqId) || rfqId <= 0) {
          throw new Error("Invalid RFQ ID.");
        }

        const [rfqData, allQuotations] =
          await Promise.all([
            getRFQById(rfqId),
            getQuotations()
          ]);

        if (!active) return;

        setRfq(rfqData);

        setQuotations(
          (Array.isArray(allQuotations)
            ? allQuotations
            : []
          ).filter(
            (q) => q.rfqId === rfqId
          )
        );

      } catch {

        if (active) {
          setError("Unable to load RFQ details.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    load();

    return () => {
      active = false;
    };

  }, [id]);


  // Analyze quotations
  const handleAnalyze = async () => {

    if (!rfq || analyzing) return;

    setAnalyzing(true);
    setError("");
    setAnalysis(null);

    try {

      const result = await analyzeRFQ(
        rfq.rfqId
      );

      setAnalysis(result);

    } catch (err) {

      let message =
        "Unable to analyze quotations.";

      if (axios.isAxiosError(err)) {

        const responseMessage = err.response?.data;

        if (typeof responseMessage === "string") {
          message = responseMessage;
        } else if (
          typeof responseMessage?.detail === "string"
        ) {
          message = responseMessage.detail;
        }

      }

      setError(message);

    } finally {

      setAnalyzing(false);

    }

  };


  // Existing vendor award functionality
  const handleAward = async (
    quotation: Quotation
  ) => {

    if (!rfq || awarding || rfq.status === "Awarded") {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to award this vendor?"
    );

    if (!confirmed) return;

    setAwarding(true);
    setError("");

    try {

      await awardVendor(
        rfq.rfqId,
        quotation.vendorId,
        quotation.quotationId
      );

      alert("Vendor Awarded Successfully");

      const updated = await getRFQById(
        rfq.rfqId
      );

      setRfq(updated);

      // Previous analysis may no longer reflect current RFQ state
      setAnalysis(null);

    } catch {

      setError("Unable to award vendor.");

    } finally {

      setAwarding(false);

    }

  };


  if (loading) {

    return (
      <MainLayout>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>
          Loading RFQ details...
        </Typography>
      </MainLayout>
    );

  }


  if (!rfq) {

    return (
      <MainLayout>
        <Alert severity="error">
          {error || "RFQ not found."}
        </Alert>
      </MainLayout>
    );

  }


  const recommended =
    analysis?.recommended_vendor;


  return (

    <MainLayout>

      {/* Back Button */}

      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate("/rfqs")}
        sx={{ mb: 2 }}
      >
        Back
      </Button>


      <Typography
        variant="h4"
        sx={{ mb: 3 }}
      >
        RFQ Details
      </Typography>


      {/* Error Message */}

      {error && (

        <Alert
          severity="error"
          sx={{ mb: 3 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>

      )}


      {/* RFQ Information */}

      <Paper sx={{ p: 3 }}>

        <Typography sx={{ mb: 2 }}>
          <b>RFQ Number:</b> {rfq.rfqNumber}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Title:</b> {rfq.title}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Description:</b> {rfq.description}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Budget:</b>{" "}
          {formatCurrency(rfq.budget)}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Due Date:</b>{" "}
          {new Date(rfq.dueDate).toLocaleDateString()}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Company Id:</b> {rfq.companyId}
        </Typography>

        <Chip
          label={rfq.status}
          color="primary"
        />

        {rfq.status === "Awarded" && (

          <Chip
            label="Vendor Selected"
            color="success"
            sx={{ ml: 1 }}
          />

        )}

      </Paper>


      {/* AI Analysis Section */}

      <Paper sx={{ p: 3, mt: 4 }}>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2
          }}
        >

          <Box>

            <Typography variant="h5">
              AI Quotation Analysis
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Analyze vendor quotations using
              actual RFQ and quotation data.
            </Typography>

          </Box>


          <Button
            variant="contained"
            startIcon={
              analyzing
                ? <CircularProgress
                    size={18}
                    color="inherit"
                  />
                : <AutoAwesomeIcon />
            }
            onClick={handleAnalyze}
            disabled={
              analyzing ||
              quotations.length === 0 ||
              awarding
            }
          >
            {analyzing
              ? "Analyzing..."
              : "Analyze Quotations"}
          </Button>

        </Box>


        {quotations.length === 0 && (

          <Alert
            severity="info"
            sx={{ mt: 2 }}
          >
            No quotations are available for analysis.
          </Alert>

        )}


        {/* AI Recommendation */}

        {analysis && (

          <Box sx={{ mt: 4 }}>

            <Divider sx={{ mb: 3 }} />

            <Typography
              variant="h6"
              sx={{ mb: 2 }}
            >
              Analysis Results
            </Typography>


            {recommended ? (

              <Alert
                severity="success"
                sx={{ mb: 3 }}
              >
                Recommended Vendor:{" "}
                <b>{recommended.vendor_name}</b>
              </Alert>

            ) : (

              <Alert
                severity="warning"
                sx={{ mb: 3 }}
              >
                No quotation is within the RFQ budget.
              </Alert>

            )}


            {/* Financial Comparison */}

            {recommended && (

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 2,
                  mb: 4
                }}
              >

                <Paper
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Typography color="text.secondary">
                    RFQ Budget
                  </Typography>

                  <Typography variant="h6">
                    {formatCurrency(analysis.budget)}
                  </Typography>
                </Paper>


                <Paper
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Typography color="text.secondary">
                    Recommended Quotation
                  </Typography>

                  <Typography variant="h6">
                    {formatCurrency(
                      recommended.quoted_amount
                    )}
                  </Typography>
                </Paper>


                <Paper
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Typography color="text.secondary">
                    Potential Savings
                  </Typography>

                  <Typography
                    variant="h6"
                    color="success.main"
                  >
                    {formatCurrency(
                      recommended.savings
                    )}
                  </Typography>
                </Paper>


                <Paper
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Typography color="text.secondary">
                    Savings Percentage
                  </Typography>

                  <Typography
                    variant="h6"
                    color="success.main"
                  >
                    {recommended.savings_percentage}%
                  </Typography>
                </Paper>

              </Box>

            )}


            {/* Vendor Rankings */}

            <Typography
              variant="h6"
              sx={{ mb: 2 }}
            >
              Vendor Rankings
            </Typography>


            <TableContainer component={Paper}>

              <Table>

                <TableHead>

                  <TableRow>
                    <TableCell>Rank</TableCell>
                    <TableCell>Vendor</TableCell>
                    <TableCell>Quotation ID</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Savings</TableCell>
                    <TableCell>Within Budget</TableCell>
                  </TableRow>

                </TableHead>


                <TableBody>

                  {analysis.rankings.map(
                    (vendor, index) => (

                      <TableRow
                        key={vendor.quotation_id}
                      >

                        <TableCell>
                          {index + 1}
                        </TableCell>

                        <TableCell>
                          {vendor.vendor_name}
                        </TableCell>

                        <TableCell>
                          {vendor.quotation_id}
                        </TableCell>

                        <TableCell>
                          {formatCurrency(
                            vendor.quoted_amount
                          )}
                        </TableCell>

                        <TableCell>
                          {formatCurrency(
                            vendor.savings
                          )}
                        </TableCell>

                        <TableCell>

                          <Chip
                            label={
                              vendor.within_budget
                                ? "Yes"
                                : "No"
                            }
                            color={
                              vendor.within_budget
                                ? "success"
                                : "error"
                            }
                            size="small"
                          />

                        </TableCell>

                      </TableRow>

                    )
                  )}

                </TableBody>

              </Table>

            </TableContainer>


            <Alert
              severity="info"
              sx={{ mt: 3 }}
            >
              This recommendation is based on quotation
              price and RFQ budget. Review vendor
              suitability before awarding a contract.
            </Alert>

          </Box>

        )}

      </Paper>


      {/* Existing Quotations Section */}

      <Typography
        variant="h5"
        sx={{ mt: 4, mb: 2 }}
      >
        Related Quotations
      </Typography>


      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>
              <TableCell>Vendor</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>

          </TableHead>


          <TableBody>

            {quotations.length === 0 ? (

              <TableRow>

                <TableCell colSpan={4}>
                  No quotations for this RFQ
                </TableCell>

              </TableRow>

            ) : (

              quotations.map((q) => (

                <TableRow key={q.quotationId}>

                  <TableCell>
                    {q.vendorId}
                  </TableCell>

                  <TableCell>
                    {formatCurrency(q.amount)}
                  </TableCell>

                  <TableCell>
                    {q.status}
                  </TableCell>

                  <TableCell>

                    <Button
                      variant="contained"
                      color="success"
                      disabled={
                        rfq.status === "Awarded" ||
                        awarding
                      }
                      onClick={() => handleAward(q)}
                    >
                      Award Vendor
                    </Button>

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


export default RFQDetails;