import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  MenuItem,
} from "@mui/material";

import type { Quotation } from "../../types/quotation";

interface Props {
  open: boolean;
  quotation: Quotation | null;
  onClose: () => void;
  onSave: (id: number, quotation: Quotation) => void;
}

function EditQuotationDialog({
  open,
  quotation,
  onClose,
  onSave,
}: Props) {
  const [editedQuotation, setEditedQuotation] = useState<Quotation | null>(null);

  useEffect(() => {
    if (quotation) {
      setEditedQuotation({
        ...quotation,
        submittedDate: quotation.submittedDate?.slice(0, 10) ?? "",
      });
    }
  }, [quotation]);

  if (!editedQuotation) return null;

  const handleChange = (field: keyof Quotation, value: string | number) => {
    setEditedQuotation({
      ...editedQuotation,
      [field]: value,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Quotation</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Amount"
            type="number"
            value={editedQuotation.amount}
            onChange={(e) => handleChange("amount", Number(e.target.value))}
            fullWidth
          />

          <TextField
            label="Remarks"
            value={editedQuotation.remarks}
            onChange={(e) => handleChange("remarks", e.target.value)}
            fullWidth
          />

          <TextField
            label="Submitted Date"
            type="date"
            value={editedQuotation.submittedDate}
            onChange={(e) => handleChange("submittedDate", e.target.value)}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            label="RFQ Id"
            type="number"
            value={editedQuotation.rfqId}
            onChange={(e) => handleChange("rfqId", Number(e.target.value))}
            fullWidth
          />

          <TextField
            label="Vendor Id"
            type="number"
            value={editedQuotation.vendorId}
            onChange={(e) => handleChange("vendorId", Number(e.target.value))}
            fullWidth
          />

          <TextField
            select
            label="Status"
            value={editedQuotation.status}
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
        <Button
          variant="contained"
          onClick={() =>
            onSave(editedQuotation.quotationId, editedQuotation)
          }
        >
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditQuotationDialog;