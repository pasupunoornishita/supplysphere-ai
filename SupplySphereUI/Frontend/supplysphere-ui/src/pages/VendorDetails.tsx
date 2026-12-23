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
  Box,
  Alert,
  CircularProgress,
  Divider
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import axios from "axios";

import MainLayout from "../layouts/MainLayout";

import { getVendorById } from "../services/vendorService";

import {
  analyzeVendorPerformance
} from "../services/vendorPerformanceService";

import type { Vendor } from "../types/vendor";

import type {
  VendorPerformanceResult
} from "../types/vendorPerformance";


function VendorDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [vendor, setVendor] =
    useState<Vendor | null>(null);

  const [performance, setPerformance] =
    useState<VendorPerformanceResult | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [analyzing, setAnalyzing] =
    useState(false);

  const [error, setError] =
    useState("");


  // Format currency
  const formatCurrency = (amount: number) => {

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(amount);

  };


  // Load vendor details
  useEffect(() => {

    let active = true;

    const loadVendor = async () => {

      setLoading(true);
      setError("");
      setPerformance(null);
      setVendor(null);

      try {

        const vendorId = Number(id);

        if (!Number.isInteger(vendorId) || vendorId <= 0) {
          throw new Error("Invalid vendor ID.");
        }

        const data = await getVendorById(vendorId);

        if (active) {
          setVendor(data);
        }

      } catch {

        if (active) {
          setError("Unable to load vendor details.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    loadVendor();

    return () => {
      active = false;
    };

  }, [id]);


  // Analyze vendor performance
  const handleAnalyze = async () => {

    if (!vendor || analyzing) {
      return;
    }

    setAnalyzing(true);
    setError("");
    setPerformance(null);

    try {

      const result = await analyzeVendorPerformance(
        vendor.vendorId
      );

      setPerformance(result);

    } catch (err) {

      let message =
        "Unable to analyze vendor performance.";

      if (axios.isAxiosError(err)) {

        const responseData = err.response?.data;

        if (typeof responseData === "string") {
          message = responseData;
        } else if (
          typeof responseData?.detail === "string"
        ) {
          message = responseData.detail;
        }

      }

      setError(message);

    } finally {

      setAnalyzing(false);

    }

  };


  // Reusable metric card
  const MetricCard = ({
    title,
    value
  }: {
    title: string;
    value: string | number;
  }) => (

    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 2
      }}
    >

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 1 }}
      >
        {title}
      </Typography>

      <Typography
        variant="h6"
        sx={{ fontWeight: 600 }}
      >
        {value}
      </Typography>

    </Paper>

  );


  if (loading) {

    return (
      <MainLayout>

        <CircularProgress />

        <Typography sx={{ mt: 2 }}>
          Loading vendor details...
        </Typography>

      </MainLayout>
    );

  }

  if (!vendor) {
    return (
      <MainLayout>
        <Alert severity="error">
          {error || "Vendor not found."}
        </Alert>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      {/* Back Button */}

      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate("/vendors")}
        sx={{
          mb: 2,
          textTransform: "none"
        }}
      >
        Back to Vendors
      </Button>

      <Typography
        variant="h4"
        sx={{
          mb: 3,
          color: "#0F172A"
        }}
      >
        Vendor Details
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

      {/* Existing Vendor Details */}

      <Paper
        sx={{
          p: 3,
          borderRadius: 2
        }}
      >
        <Typography sx={{ mb: 2, color: "#0F172A" }}>
          <b>Vendor Name:</b> {vendor.vendorName}
        </Typography>

        <Typography sx={{ mb: 2, color: "#0F172A" }}>
          <b>Email:</b> {vendor.email}
        </Typography>

        <Typography sx={{ mb: 2, color: "#0F172A" }}>
          <b>Phone:</b> {vendor.phone}
        </Typography>

        <Typography sx={{ mb: 2, color: "#0F172A" }}>
          <b>Address:</b> {vendor.address}
        </Typography>

        <Typography sx={{ mb: 2, color: "#0F172A" }}>
          <b>Company Id:</b> {vendor.companyId}
        </Typography>

        <Chip
          label={vendor.isActive ? "ACTIVE" : "INACTIVE"}
          color={vendor.isActive ? "success" : "default"}
        />
      </Paper>

      {/* Vendor Performance Analysis */}

      <Paper
        sx={{
          p: 3,
          mt: 4,
          borderRadius: 2
        }}
      >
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
              Vendor Performance Analysis
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Analyze vendor participation, quotation history,
              contracts awarded, and purchase orders.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={
              analyzing ? (
                <CircularProgress
                  size={18}
                  color="inherit"
                />
              ) : (
                <AutoAwesomeIcon />
              )
            }
            onClick={handleAnalyze}
            disabled={analyzing}
          >
            {analyzing
              ? "Analyzing..."
              : "Analyze Vendor Performance"}
          </Button>
        </Box>

        {/* Performance Results */}

        {performance && (
          <Box sx={{ mt: 4 }}>

            <Divider sx={{ mb: 3 }} />

            <Alert
              severity="success"
              sx={{ mb: 3 }}
            >
              Vendor performance analysis completed
              successfully for{" "}
              <b>{performance.vendor_name}</b>.
            </Alert>

            <Typography
              variant="h6"
              sx={{ mb: 3 }}
            >
              Vendor Performance Summary
            </Typography>

            {/* Performance Metrics */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 2,
                mb: 4
              }}
            >
              <MetricCard
                title="Total Quotations"
                value={performance.total_quotations}
              />

              <MetricCard
                title="RFQs Participated"
                value={performance.total_rfqs_participated}
              />

              <MetricCard
                title="Contracts Awarded"
                value={performance.total_contracts_awarded}
              />

              <MetricCard
                title="Total Purchase Orders"
                value={performance.total_purchase_orders}
              />

              <MetricCard
                title="Average Quotation Amount"
                value={formatCurrency(
                  performance.average_quotation_amount
                )}
              />

              <MetricCard
                title="Historical Award Rate"
                value={`${performance.award_rate}%`}
              />
            </Box>

            {/* Performance Insights */}

            <Typography
              variant="h6"
              sx={{ mb: 2 }}
            >
              Performance Insights
            </Typography>

            <Paper
              variant="outlined"
              sx={{
                p: 3,
                borderRadius: 2
              }}
            >
              <Typography sx={{ mb: 2 }}>
                <b>{performance.vendor_name}</b> has
                participated in{" "}
                <b>
                  {performance.total_rfqs_participated}
                </b>{" "}
                RFQs.
              </Typography>

              <Typography sx={{ mb: 2 }}>
                Total quotations submitted:{" "}
                <b>{performance.total_quotations}</b>
              </Typography>

              <Typography sx={{ mb: 2 }}>
                Total contracts awarded:{" "}
                <b>
                  {performance.total_contracts_awarded}
                </b>
              </Typography>

              <Typography sx={{ mb: 2 }}>
                Total purchase orders:{" "}
                <b>
                  {performance.total_purchase_orders}
                </b>
              </Typography>

              <Typography sx={{ mb: 2 }}>
                Average quotation amount:{" "}
                <b>
                  {formatCurrency(
                    performance.average_quotation_amount
                  )}
                </b>
              </Typography>

              <Typography>
                Historical award rate:{" "}
                <b>{performance.award_rate}%</b>
              </Typography>
            </Paper>

            {/* Analysis Information */}

            <Alert
              severity="info"
              sx={{ mt: 3 }}
            >
              This analysis uses historical RFQ,
              quotation, contract award, and purchase
              order records. The results describe
              previous procurement activity and do
              not predict future vendor performance.
            </Alert>

          </Box>
        )}

      </Paper>

    </MainLayout>
  );
}

export default VendorDetails;