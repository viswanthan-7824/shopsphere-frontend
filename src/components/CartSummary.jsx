import React from "react";
import { Paper, Typography, Box, Stack, Divider, Button } from "@mui/material";
import { formatPrice } from "../utils/currency";
import { LocalShipping, Payment } from "@mui/icons-material";

const CartSummary = ({ cart, onCheckout }) => {
  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const originalSubtotal = cart.reduce((sum, item) => sum + (item.originalPrice || item.price) * item.quantity, 0);
  const discount = originalSubtotal - subtotal;
  
  // Free delivery for orders above ₹20,000, otherwise ₹149
  const deliveryFee = subtotal > 20000 ? 0 : subtotal === 0 ? 0 : 149;
  
  // Tax is calculated as 18% GST (already factored in or added for visualization)
  const tax = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + deliveryFee;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        border: "1px solid rgba(0,0,0,0.06)",
        backgroundColor: "#ffffff",
      }}
    >
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Order Summary
      </Typography>
      <Divider sx={{ my: 2 }} />

      <Stack spacing={2} sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography color="text.secondary" variant="body1">
            Price ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
          </Typography>
          <Typography fontWeight={500} variant="body1">
            {formatPrice(originalSubtotal)}
          </Typography>
        </Box>

        {discount > 0 && (
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography color="success.main" variant="body1" fontWeight={600}>
              Discount Saved
            </Typography>
            <Typography color="success.main" variant="body1" fontWeight={600}>
              -{formatPrice(discount)}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography color="text.secondary" variant="body1">
            Subtotal
          </Typography>
          <Typography fontWeight={600} variant="body1">
            {formatPrice(subtotal)}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography color="text.secondary" variant="body1">
            Delivery Charges
          </Typography>
          <Typography
            fontWeight={600}
            variant="body1"
            color={deliveryFee === 0 ? "success.main" : "text.primary"}
          >
            {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography color="text.secondary" variant="body1">
            GST (18% Included)
          </Typography>
          <Typography color="text.secondary" variant="body1">
            {formatPrice(tax)}
          </Typography>
        </Box>

        <Divider />

        <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1 }}>
          <Typography variant="h6" fontWeight={800}>
            Total Amount
          </Typography>
          <Typography variant="h6" fontWeight={800} color="primary.dark">
            {formatPrice(grandTotal)}
          </Typography>
        </Box>
      </Stack>

      {/* Benefits */}
      {deliveryFee === 0 && (
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            p: 1.5,
            mb: 3,
            backgroundColor: "success.light",
            color: "success.dark",
            borderRadius: 2,
          }}
        >
          <LocalShipping fontSize="small" />
          <Typography variant="caption" fontWeight={700}>
            Your order qualifies for Free Delivery!
          </Typography>
        </Stack>
      )}

      {onCheckout && (
        <Button
          fullWidth
          variant="contained"
          color="primary"
          size="large"
          onClick={onCheckout}
          startIcon={<Payment />}
          disabled={cart.length === 0}
          sx={{
            py: 1.5,
            fontSize: "1rem",
            fontWeight: 700,
            textTransform: "none",
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(25, 118, 210, 0.2)",
          }}
        >
          Proceed to Checkout
        </Button>
      )}
    </Paper>
  );
};

export default CartSummary;
