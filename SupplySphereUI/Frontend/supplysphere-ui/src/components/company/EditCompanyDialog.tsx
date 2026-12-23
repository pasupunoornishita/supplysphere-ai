import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    FormControlLabel,
    Checkbox,
  } from "@mui/material";
  import { useEffect, useState } from "react";
  import type { Company } from "../../types/company";
  import { updateCompany } from "../../services/companyService";
  
  interface Props {
    open: boolean;
    handleClose: () => void;
    company: Company | null;
    refreshCompanies: () => void;
  }
  
  function EditCompanyDialog({
    open,
    handleClose,
    company,
    refreshCompanies,
  }: Props) {
    const [formData, setFormData] =
      useState<Company>({
        companyName: "",
        email: "",
        phone: "",
        address: "",
        isActive: true,
      });
  
    useEffect(() => {
      if (company) {
        setFormData(company);
      }
    }, [company]);
  
    const handleUpdate = async () => {
      if (!company?.companyId) return;
  
      try {
        await updateCompany(
          company.companyId,
          formData
        );
  
        refreshCompanies();
  
        handleClose();
      } catch (error) {
        console.error(error);
      }
    };
  
    return (
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ color: "#0F172A" }}> Edit Company </DialogTitle>
  
        <DialogContent>
          <TextField
            label="Company Name"
            fullWidth
            margin="normal"
            value={formData.companyName}
            onChange={(e) =>
              setFormData({
                ...formData,
                companyName: e.target.value,
              })
            }
          />
  
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />
  
          <TextField
            label="Phone"
            fullWidth
            margin="normal"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />
  
          <TextField
            label="Address"
            fullWidth
            margin="normal"
            value={formData.address}
            onChange={(e) =>
              setFormData({
                ...formData,
                address: e.target.value,
              })
            }
          />
  
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    isActive: e.target.checked,
                  })
                }
              />
            }
            label="Active"
          />
        </DialogContent>
  
        <DialogActions>
          <Button onClick={handleClose}>
            Cancel
          </Button>
  
          <Button
            variant="contained"
            onClick={handleUpdate}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
  
  export default EditCompanyDialog;