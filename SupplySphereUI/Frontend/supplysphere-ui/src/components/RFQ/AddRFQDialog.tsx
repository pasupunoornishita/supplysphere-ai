import { useState } from "react";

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
  onClose: () => void;
  onSave: (rfq: RFQ) => void;
}

function AddRFQDialog({
  open,
  onClose,
  onSave,
}: Props) {
  const [rfq, setRfq] = useState<RFQ>({
    rfqId: 0,
    rfqNumber: "",
    title: "",
    description: "",
    budget: 0,
    dueDate: "",
    status: "Draft",
    companyId: 1,
  });

  const handleChange = (
    field: keyof RFQ,
    value: any
  ) => {
    setRfq({
      ...rfq,
      [field]: value,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Add RFQ
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="RFQ Number"
            value={rfq.rfqNumber}
            onChange={(e) =>
              handleChange(
                "rfqNumber",
                e.target.value
              )
            }
          />

          <TextField
            label="Title"
            value={rfq.title}
            onChange={(e) =>
              handleChange(
                "title",
                e.target.value
              )
            }
          />

          <TextField
            label="Description"
            multiline
            rows={3}
            value={rfq.description}
            onChange={(e) =>
              handleChange(
                "description",
                e.target.value
              )
            }
          />

          <TextField
            label="Budget"
            type="number"
            value={rfq.budget}
            onChange={(e) =>
              handleChange(
                "budget",
                Number(
                  e.target.value
                )
              )
            }
          />

          <TextField
            type="date"
            value={rfq.dueDate}
            onChange={(e) =>
              handleChange(
                "dueDate",
                e.target.value
              )
            }
          />

          <TextField
            select
            label="Status"
            value={rfq.status}
            onChange={(e) =>
              handleChange(
                "status",
                e.target.value
              )
            }
          >
            <MenuItem value="Draft">
              Draft
            </MenuItem>

            <MenuItem value="Open">
              Open
            </MenuItem>

            <MenuItem value="Closed">
              Closed
            </MenuItem>
          </TextField>

          <TextField
            label="Company Id"
            type="number"
            value={rfq.companyId}
            onChange={(e) =>
              handleChange(
                "companyId",
                Number(
                  e.target.value
                )
              )
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={() =>
            onSave(rfq)
          }
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddRFQDialog;