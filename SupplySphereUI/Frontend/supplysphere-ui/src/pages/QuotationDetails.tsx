import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import MainLayout from "../layouts/MainLayout";

import {
  getQuotationById,
} from "../services/quotationService";

import type {
  Quotation,
} from "../types/quotation";

function QuotationDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [quotation, setQuotation] =
    useState<Quotation | null>(null);

  useEffect(() => {
    const loadQuotation =
      async () => {
        const data =
          await getQuotationById(
            Number(id)
          );

        setQuotation(data);
      };

    loadQuotation();
  }, [id]);

  if (!quotation) {
    return (
      <MainLayout>
        Loading...
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() =>
          navigate("/quotations")
        }
        sx={{ mb: 2 }}
      >
        Back
      </Button>

      <Typography
        variant="h4"
        sx={{ mb: 3 }}
      >
        Quotation Details
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography sx={{ mb: 2 }}>
          <b>Quotation ID:</b>{" "}
          {quotation.quotationId}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Amount:</b> ₹
          {quotation.amount}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Remarks:</b>{" "}
          {quotation.remarks}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>RFQ Id:</b>{" "}
          {quotation.rfqId}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          <b>Vendor Id:</b>{" "}
          {quotation.vendorId}
        </Typography>

        <Chip label={quotation.status} color="success" />
      </Paper>
    </MainLayout>
  );
}

export default QuotationDetails;