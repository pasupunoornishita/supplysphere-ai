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

import type { RFQ } from "../../types/rfq";

interface Props {
  open: boolean;
  rfq: RFQ | null;
  onClose: () => void;
  onSave: (id: number, rfq: RFQ) => void;
}

function EditRFQDialog({
  open,
  rfq,
  onClose,
  onSave,
}: Props) {
  const [editedRfq, setEditedRfq] = useState<RFQ | null>(null);

  useEffect(() => {
    if (rfq) {
      setEditedRfq({
        ...rfq,
        dueDate: rfq.dueDate ? rfq.dueDate.slice(0, 10) : "",
      });
    }
  }, [rfq]);

  if (!editedRfq) return null;

  const handleChange = (
    field: keyof RFQ,
    value: string | number
  ) => {
    setEditedRfq({
      ...editedRfq,
      [field]: value,
    });
  };

  const handleSave = () => {
    onSave(editedRfq.rfqId, editedRfq);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit RFQ</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="RFQ Number"
            value={editedRfq.rfqNumber}
            onChange={(e) => handleChange("rfqNumber", e.target.value)}
            fullWidth
          />

          <TextField
            label="Title"
            value={editedRfq.title}
            onChange={(e) => handleChange("title", e.target.value)}
            fullWidth
          />

          <TextField
            label="Description"
            multiline
            rows={3}
            value={editedRfq.description}
            onChange={(e) => handleChange("description", e.target.value)}
            fullWidth
          />

          <TextField
            label="Budget"
            type="number"
            value={editedRfq.budget}
            onChange={(e) => handleChange("budget", Number(e.target.value))}
            fullWidth
          />

          <TextField
            label="Due Date"
            type="date"
            value={editedRfq.dueDate}
            onChange={(e) => handleChange("dueDate", e.target.value)}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            select
            label="Status"
            value={editedRfq.status}
            onChange={(e) => handleChange("status", e.target.value)}
            fullWidth
          >
            <MenuItem value="Draft">Draft</MenuItem>
            <MenuItem value="Open">Open</MenuItem>
            <MenuItem value="Closed">Closed</MenuItem>
          </TextField>

          <TextField
            label="Company Id"
            type="number"
            value={editedRfq.companyId}
            onChange={(e) => handleChange("companyId", Number(e.target.value))}
            fullWidth
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditRFQDialog;