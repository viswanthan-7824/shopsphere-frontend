import React from "react";
import { Link } from "react-router-dom";
import { Container, Typography, Box, Button, Paper } from "@mui/material";
import { SentimentVeryDissatisfied, Home } from "@mui/icons-material";

const NotFound = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#F5F7FA",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        py: 6,
      }}
    >
      <Container maxWidth="xs" sx={{ textAlign: "center" }}>
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            backgroundColor: "#ffffff",
          }}
        >
          <SentimentVeryDissatisfied sx={{ fontSize: 80, color: "primary.main", mb: 2, opacity: 0.8 }} />
          <Typography variant="h3" fontWeight={900} color="text.primary" gutterBottom>
            404
          </Typography>
          <Typography variant="h6" fontWeight={700} color="text.secondary" gutterBottom>
            Page Not Found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
            Oops! The page you are trying to visit does not exist. It may have been moved or deleted.
          </Typography>
          <Button
            component={Link}
            to="/"
            variant="contained"
            color="primary"
            startIcon={<Home />}
            sx={{ px: 4, py: 1.2, fontWeight: 700, borderRadius: 2 }}
          >
            Go Back Home
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default NotFound;
