import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Paper, Typography, Box, Button, Avatar, Stack, Divider, Grid } from "@mui/material";
import { ShoppingBag, Favorite, ExitToApp } from "@mui/icons-material";

const Profile = ({ currentUser, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  if (!currentUser) {
    return null; // ProtectedRoute will redirect them
  }

  // Get initials for profile picture
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", py: 6, minHeight: "85vh" }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Header/Avatar */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                fontSize: "2rem",
                fontWeight: 800,
                backgroundColor: "primary.main",
                color: "#ffffff",
                boxShadow: "0 4px 10px rgba(25, 118, 210, 0.25)",
                mb: 2,
              }}
            >
              {getInitials(currentUser.name)}
            </Avatar>
            <Typography variant="h5" fontWeight={800} color="text.primary">
              {currentUser.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Gadget World Member
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Details */}
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }} color="text.primary">
            Account Information
          </Typography>
          <Grid container spacing={2.5} sx={{ mb: 4 }}>
            <Grid item xs={12}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                FULL NAME
              </Typography>
              <Typography variant="body1" fontWeight={700} color="text.primary">
                {currentUser.name}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                EMAIL ADDRESS
              </Typography>
              <Typography variant="body1" fontWeight={700} color="text.primary">
                {currentUser.email}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                MOBILE NUMBER
              </Typography>
              <Typography variant="body1" fontWeight={700} color="text.primary">
                {currentUser.mobile}
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ mb: 3 }} />

          {/* Action Links */}
          <Stack spacing={2}>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              component={Link}
              to="/orders"
              startIcon={<ShoppingBag />}
              sx={{
                py: 1.5,
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 2,
                justifyContent: "flex-start",
                px: 3,
              }}
            >
              My Orders
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              component={Link}
              to="/wishlist"
              startIcon={<Favorite />}
              sx={{
                py: 1.5,
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 2,
                justifyContent: "flex-start",
                px: 3,
              }}
            >
              Wishlist
            </Button>
            <Button
              variant="contained"
              color="error"
              size="large"
              onClick={handleLogout}
              startIcon={<ExitToApp />}
              sx={{
                py: 1.5,
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 2,
                boxShadow: "0 4px 10px rgba(211, 47, 47, 0.2)",
              }}
            >
              Log Out
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Profile;
