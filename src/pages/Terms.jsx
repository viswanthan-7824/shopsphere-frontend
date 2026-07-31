import React from "react";
import { Container, Typography, Box, Paper, Divider, Stack } from "@mui/material";
import { ReceiptLong, Warning } from "@mui/icons-material";

const Terms = () => {
  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 6 }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Header */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <ReceiptLong color="primary" sx={{ fontSize: 36 }} />
            <Typography variant="h4" fontWeight={900}>
              Terms and Conditions
            </Typography>
          </Stack>

          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 4,
              borderRadius: 2,
              backgroundColor: "#FFF9C4",
              border: "1px solid #FBC02D",
              display: "flex",
              gap: 2,
              alignItems: "flex-start",
            }}
          >
            <Warning color="warning" />
            <Typography variant="body2" color="text.secondary">
              <strong>DEMONSTRATION NOTE:</strong> Gadget World is a frontend portfolio application. All products, prices, checkouts, and accounts are simulated. No real currency is processed, and no items will be shipped.
            </Typography>
          </Paper>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Last updated: July 29, 2026
          </Typography>

          <Divider sx={{ mb: 4 }} />

          <Stack spacing={3.5}>
            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                1. Introduction
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Welcome to Gadget World. By browsing this website and registering an account, you agree to comply with and be bound by the following terms of use, which govern Gadget World's relationship with you regarding this demo platform.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                2. Account Registration
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                To use shopping actions like adding products to a cart, adding items to a wishlist, or completing a checkout simulation, you are required to register an account in our local sandbox. You agree to provide accurate and complete email and mobile details.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                3. Products and Pricing
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Pricing shown on Gadget World is formatted in Indian Rupees (₹). While we strive for realistic product catalogs, descriptions, and ratings, we do not warrant that product descriptions or pricing list values are free of typographical errors.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                4. Orders and Payments
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                All checkouts represent simulated order placements. No genuine credit cards or UPI transfers will be processed. Orders placed on this application will reside purely in your browser's private local storage space and are not sent to any backend servers.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                5. Returns and Refunds
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Returns can be simulated within the user interface within 7 days of order placement. In keeping with the demo nature of this codebase, refunds are simulated immediately upon processing.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Terms;
