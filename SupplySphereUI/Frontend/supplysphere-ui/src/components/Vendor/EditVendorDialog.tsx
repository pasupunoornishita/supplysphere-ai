import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  Stack,
} from "@mui/material";

import type { Vendor } from "../../types/vendor";

interface Props {
  open: boolean;
  vendor: Vendor | null;
  onClose: () => void;
  onSave: (
    id: number,
    vendor: Vendor
  ) => void;
}

function EditVendorDialog({
  open,
  vendor,
  onClose,
  onSave,
}: Props) {
  const [editedVendor, setEditedVendor] =
    useState<Vendor | null>(null);

  useEffect(() => {
    if (vendor) {
      setEditedVendor(vendor);
    }
  }, [vendor]);

  if (!editedVendor) return null;

  const handleChange = (
    field: keyof Vendor,
    value: string | number | boolean
  ) => {
    setEditedVendor({
      ...editedVendor,
      [field]: value,
    });
  };

  const handleSave = () => {
    onSave(
      editedVendor.vendorId,
      editedVendor
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Edit Vendor</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Vendor Name"
            value={editedVendor.vendorName}
            onChange={(e) =>
              handleChange(
                "vendorName",
                e.target.value
              )
            }
            fullWidth
          />

          <TextField
            label="Email"
            value={editedVendor.email}
            onChange={(e) =>
              handleChange(
                "email",
                e.target.value
              )
            }
            fullWidth
          />

          <TextField
            label="Phone"
            value={editedVendor.phone}
            onChange={(e) =>
              handleChange(
                "phone",
                e.target.value
              )
            }
            fullWidth
          />

          <TextField
            label="Address"
            value={editedVendor.address}
            onChange={(e) =>
              handleChange(
                "address",
                e.target.value
              )
            }
            fullWidth
          />

          <TextField
            label="Company Id"
            type="number"
            value={editedVendor.companyId}
            onChange={(e) =>
              handleChange(
                "companyId",
                Number(e.target.value)
              )
            }
            fullWidth
          />

          <FormControlLabel
            control={
              <Switch
                checked={editedVendor.isActive}
                onChange={(e) =>
                  handleChange(
                    "isActive",
                    e.target.checked
                  )
                }
              />
            }
            label="Active Vendor"
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditVendorDialog;