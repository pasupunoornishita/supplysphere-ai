import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  MenuItem,
} from "@mui/material";

import type { Quotation } from "../../types/quotation";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (quotation: Quotation) => void;
}

function AddQuotationDialog({ open, onClose, onSave }: Props) {
  const [quotation, setQuotation] = useState<Quotation>({
    quotationId: 0,
    amount: 0,
    remarks: "",
    submittedDate: "",
    status: "Submitted",
    rfqId: 1,
    vendorId: 1,
  });

  const handleChange = (field: keyof Quotation, value: string | number) => {
    setQuotation({
      ...quotation,
      [field]: value,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Quotation</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Amount"
            type="number"
            value={quotation.amount}
            onChange={(e) => handleChange("amount", Number(e.target.value))}
            fullWidth
          />

          <TextField
            label="Remarks"
            value={quotation.remarks}
            onChange={(e) => handleChange("remarks", e.target.value)}
            fullWidth
          />

          <TextField
            label="Submitted Date"
            type="date"
            value={quotation.submittedDate}
            onChange={(e) => handleChange("submittedDate", e.target.value)}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            label="RFQ Id"
            type="number"
            value={quotation.rfqId}
            onChange={(e) => handleChange("rfqId", Number(e.target.value))}
            fullWidth
          />

          <TextField
            label="Vendor Id"
            type="number"
            value={quotation.vendorId}
            onChange={(e) => handleChange("vendorId", Number(e.target.value))}
            fullWidth
          />

          <TextField
            select
            label="Status"
            value={quotation.status}
            onChange={(e) => handleChange("status", e.target.value)}
            fullWidth
          >
            <MenuItem value="Submitted">Submitted</MenuItem>
            <MenuItem value="Under Review">Under Review</MenuItem>
            <MenuItem value="Shortlisted">Shortlisted</MenuItem>
            <MenuItem value="Accepted">Accepted</MenuItem>
            <MenuItem value="Rejected">Rejected</MenuItem>
          </TextField>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={() => onSave(quotation)}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddQuotationDialog;