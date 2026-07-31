import React from "react";
import { Paper, Box, Typography, Grid, Divider, Stepper, Step, StepLabel, Chip, Stack } from "@mui/material";
import { formatPrice } from "../utils/currency";

const statuses = ["Pending", "Processing", "Shipped", "Delivered"];

const statusColors = {
  Pending: "warning",
  Processing: "info",
  Shipped: "secondary",
  Delivered: "success",
  Cancelled: "error",
};

const OrderCard = ({ order }) => {
  const {
    _id,
    createdAt,
    items = [],
    totalPrice,
    paymentMethod,
    status,
    shippingAddress = {},
  } = order;

  const currentStep = statuses.indexOf(status);
  const isCancelled = status === "Cancelled";

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 3,
        borderRadius: 4,
        border: "1px solid #e2e8f0",
        backgroundColor: "#ffffff",
      }}
    >
      {/* Header Info */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
            ORDER ID
          </Typography>
          <Typography variant="h6" fontWeight={800} color="primary.main">
            #{_id?.substring(18).toUpperCase() || _id}
          </Typography>
        </Box>
        <Box>
          <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
            DATE PLACED
          </Typography>
          <Typography variant="body1" fontWeight={700}>
            {new Date(createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Typography>
        </Box>
        <Box>
          <Chip
            label={status}
            color={statusColors[status] || "default"}
            sx={{ fontWeight: 700, borderRadius: 2 }}
          />
        </Box>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      {/* Items Section */}
      <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ mb: 2 }}>
        Ordered Items
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {items.map((item, idx) => (
          <Grid item xs={12} key={item._id || idx}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  component="img"
                  src={item.image || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100"}
                  alt={item.name}
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: 2,
                    objectFit: "contain",
                    backgroundColor: "#f8fafc",
                    border: "1px solid #f1f5f9"
                  }}
                />
                <Box>
                  <Typography variant="body2" fontWeight={700}>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Qty: {item.quantity}
                  </Typography>
                </Box>
              </Stack>
              <Typography variant="body2" fontWeight={700}>
                {formatPrice(item.price * item.quantity)}
              </Typography>
            </Stack>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ mb: 3 }} />

      {/* Delivery Detail & Status Tracking */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Delivery Address
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, lineHeight: 1.6 }}>
            {shippingAddress.address}
            <br />
            {shippingAddress.city} - {shippingAddress.postalCode}
            <br />
            {shippingAddress.country}
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Payment Info
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Method: <strong>{paymentMethod?.toUpperCase()}</strong>
          </Typography>
          <Typography variant="h6" fontWeight={855} color="primary.main">
            Total Price: {formatPrice(totalPrice || 0)}
          </Typography>
        </Grid>
      </Grid>

      {/* Tracking Stepper */}
      {!isCancelled ? (
        <Box sx={{ width: "100%", mt: 4, pt: 2, borderTop: "1px solid #e2e8f0" }}>
          <Typography variant="subtitle2" fontWeight={700} color="text.secondary" gutterBottom sx={{ mb: 3 }}>
            Order Status Tracking
          </Typography>
          <Stepper
            activeStep={currentStep}
            alternativeLabel
            sx={{
              "& .MuiStepIcon-root.Mui-active": { color: "primary.main" },
              "& .MuiStepIcon-root.Mui-completed": { color: "success.main" },
            }}
          >
            {statuses.map((label, index) => (
              <Step key={label} completed={index < currentStep || status === "Delivered"}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      ) : (
        <Box
          sx={{
            p: 2,
            backgroundColor: "#fef2f2",
            color: "#ef4444",
            borderRadius: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="subtitle2" fontWeight={700}>
            This order has been Cancelled.
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default OrderCard;
