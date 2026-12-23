import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Paper,
  Typography,
  Chip,
  Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { getCompanyById } from "../services/companyService";
import type { Company } from "../types/company";

function CompanyDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {

    const loadCompany = async () => {

      try {

        const data =
          await getCompanyById(
            Number(id)
          );

        setCompany(data);

      } catch (error) {

        console.error(error);

      }
    };

    loadCompany();

  }, [id]);

  if (!company) {

    return (
      <MainLayout>
        Loading...
      </MainLayout>
    );
  }

  return (

    <MainLayout>

    <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate("/companies")} 
      sx={{mb: 2, 
        textTransform: "none", 
        borderRadius: "999px", 
        px: 2, 
        py: 0.75, 
        fontSize: 14, 
        color: "#2563EB",
        borderColor: "#93C5FD",
        bgcolor: "#EFF6FF",
        width: "fit-content",
        minWidth: "unset",
        "&:hover": {bgcolor: "#DBEAFE", borderColor: "#60A5FA",},
      }}
    >
      Back to Companies
    </Button>

    <Typography variant="h4" sx={{ color: "#0F172A", mb: 3, mt: 0 }}>
      Company Details
    </Typography>

    <Paper
      sx={{
        p: 3,
        borderRadius: 2
      }}
    >
      
      <Typography sx={{ mb: 2, color: "#0F172A"}}>
        <b>Company Name:</b>
        {" "}
        {company.companyName}
      </Typography>

      <Typography sx={{ mb: 2, color: "#0F172A"}}>
        <b>Email:</b>
        {" "}
        {company.email}
      </Typography>

      <Typography sx={{ mb: 2, color: "#0F172A"}}>
        <b>Phone:</b>
        {" "}
        {company.phone}
      </Typography>

      <Typography sx={{ mb: 2, color: "#0F172A"}}>
        <b>Address:</b>
        {" "}
        {company.address}
      </Typography>

      <Chip
        label={
          company.isActive
            ? "ACTIVE"
            : "INACTIVE"
        }
        color={
          company.isActive
            ? "success"
            : "default"
        }
      />

    </Paper>

    </MainLayout>

  );
}

export default CompanyDetails;