import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Alert, Snackbar, Box, Stack, CircularProgress, IconButton, InputAdornment } from "@mui/material";
import { loginUser } from "../utils/auth";
import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";

const Login = ({ currentUser, onLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // If already logged in, redirect home
  React.useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser, navigate]);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  // UI state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (!email.trim() || !password) {
      setErrorMsg("Please enter both email and password.");
      setLoading(false);
      return;
    }

    try {
      const user = await loginUser(email, password);
      setSuccessMsg("Logged in successfully!");
      setSnackbarOpen(true);

      if (onLogin) onLogin(user);

      // Read redirect state
      const from = location.state?.from?.pathname || (user.role === "Admin" ? "/admin" : "/products");
      const search = location.state?.from?.search || "";

      setTimeout(() => {
        navigate(from + search, { replace: true });
      }, 1000);
    } catch (err) {
      setErrorMsg(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#f8fafc",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        py: 6,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            border: "1px solid #e2e8 Slate",
            boxShadow: "0 10px 30px rgba(30, 58, 138, 0.04)",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                display: "inline-flex",
                p: 1.5,
                borderRadius: "50%",
                backgroundColor: "#e8f0fe",
                color: "primary.main",
                mb: 1.5,
              }}
            >
              <Lock sx={{ fontSize: 28 }} />
            </Box>
            <Typography variant="h5" fontWeight={800} color="primary.main">
              Login to ShopSphere
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Access your premium accessories e-store
            </Typography>
          </Box>

          {errorMsg && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {errorMsg}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "1rem",
                  textTransform: "none",
                  borderRadius: 2,
                  boxShadow: "0 4px 12px rgba(30, 58, 138, 0.15)",
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Log In"}
              </Button>
            </Stack>
          </Box>

          {/* Footer Links */}
          <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
            <Typography variant="body2">
              <Link to="/forgot-password" style={{ color: "#1e3a8a", textDecoration: "none", fontWeight: 500 }}>
                Forgot Password?
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link to="/signup" style={{ color: "#1e3a8a", fontWeight: 700, textDecoration: "none" }}>
                Create Account
              </Link>
            </Typography>
          </Stack>

          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Link to="/" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
              Back to Home
            </Link>
          </Box>
        </Paper>
      </Container>

      {/* Success snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={1500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: "100%", borderRadius: 2 }}>
          {successMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;
