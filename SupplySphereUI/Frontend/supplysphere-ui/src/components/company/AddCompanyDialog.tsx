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
  import { useState } from "react";
  import { createCompany } from "../../services/companyService";
  
  interface Props {
    open: boolean;
    handleClose: () => void;
    refreshCompanies: () => void;
  }
  
  function AddCompanyDialog({
    open,
    handleClose,
    refreshCompanies,
  }: Props) {
    const [company, setCompany] = useState({
      companyName: "",
      email: "",
      phone: "",
      address: "",
      isActive: true,
    });
  
    const handleSubmit = async () => {
      try {
        await createCompany(company);
  
        refreshCompanies();
  
        handleClose();
  
        setCompany({
          companyName: "",
          email: "",
          phone: "",
          address: "",
          isActive: true,
        });
      } catch (error) {
        console.error(error);
      }
    };
  
    return (
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ color: "#0F172A" }}> Add Company </DialogTitle>
  
        <DialogContent>
          <TextField
            label="Company Name"
            fullWidth
            margin="normal"
            value={company.companyName}
            onChange={(e) =>
              setCompany({
                ...company,
                companyName: e.target.value,
              })
            }
          />
  
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={company.email}
            onChange={(e) =>
              setCompany({
                ...company,
                email: e.target.value,
              })
            }
          />
  
          <TextField
            label="Phone"
            fullWidth
            margin="normal"
            value={company.phone}
            onChange={(e) =>
              setCompany({
                ...company,
                phone: e.target.value,
              })
            }
          />
  
          <TextField
            label="Address"
            fullWidth
            margin="normal"
            value={company.address}
            onChange={(e) =>
              setCompany({
                ...company,
                address: e.target.value,
              })
            }
          />
  
          <FormControlLabel
            control={
              <Checkbox
                checked={company.isActive}
                onChange={(e) =>
                  setCompany({
                    ...company,
                    isActive: e.target.checked,
                  })
                }
              />
            }
            label="Active"
          />
        </DialogContent>
  
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
  
          <Button
            variant="contained"
            onClick={handleSubmit}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
  
  export default AddCompanyDialog;