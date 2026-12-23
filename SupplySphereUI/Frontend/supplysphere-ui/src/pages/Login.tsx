import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = () => {
    const adminEmail =
      "admin@supplysphere.com";

    const adminPassword =
      "Admin@123";

    if (
      email === adminEmail &&
      password === adminPassword
    ) {
      navigate("/dashboard");
    } else {
      setError(
        "Invalid Email or Password"
      );
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#0F172A,#1E3A8A)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: 420,
          p: 5,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h3"
          sx={{ textAlign: "center", mb: 4, fontWeight: "bold" }}
        >
          SupplySphere AI
        </Typography>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
          >
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Email Address"
          placeholder="Enter Email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          slotProps={{
            inputLabel: { sx: { color: "#475569" } },
          }}
          sx={{
            "& input": { color: "#0F172A" },
            "& input::placeholder": { color: "#94A3B8", opacity: 1 },
          }}
        />

        <TextField
          fullWidth
          label="Password"
          placeholder="Enter Password"
          margin="normal"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          slotProps={{
            inputLabel: { sx: { color: "#475569" } },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& input": { color: "#0F172A" },
            "& input::placeholder": { color: "#94A3B8", opacity: 1 },
          }}
        />

        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{
            mt: 4,
            borderRadius: 2,
            py: 1.5,
          }}
          onClick={handleLogin}
        >
          LOGIN
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;