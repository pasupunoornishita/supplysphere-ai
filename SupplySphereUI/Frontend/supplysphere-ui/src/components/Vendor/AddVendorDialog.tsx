import { useState } from "react";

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
  onClose: () => void;
  onSave: (vendor: Vendor) => void;
}

function AddVendorDialog({
  open,
  onClose,
  onSave,
}: Props) {
  const [vendor, setVendor] = useState<Vendor>({
    vendorId: 0,
    vendorName: "",
    email: "",
    phone: "",
    address: "",
    companyId: 0,
    isActive: true,
  });

  const handleChange = (
    field: keyof Vendor,
    value: string | number | boolean
  ) => {
    setVendor({
      ...vendor,
      [field]: value,
    });
  };

  const handleSave = () => {
    onSave(vendor);

    setVendor({
      vendorId: 0,
      vendorName: "",
      email: "",
      phone: "",
      address: "",
      companyId: 0,
      isActive: true,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Add Vendor</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Vendor Name"
            value={vendor.vendorName}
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
            value={vendor.email}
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
            value={vendor.phone}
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
            value={vendor.address}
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
            value={vendor.companyId}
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
                checked={vendor.isActive}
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

        <Button  variant="contained"
          onClick={handleSave}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddVendorDialog;