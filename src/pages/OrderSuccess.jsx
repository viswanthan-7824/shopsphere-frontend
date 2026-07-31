import React, { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Container, Paper, Typography, Box, Button, Grid, Stack, Divider, CircularProgress } from "@mui/material";
import { CheckCircle, Receipt, ShoppingCart, ListAlt } from "@mui/icons-material";
import { getOrderById } from "../utils/orders";
import { formatPrice } from "../utils/currency";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setLoading(false);
        return;
      }
      try {
        const fetchedOrder = await getOrderById(orderId);
        setOrder(fetchedOrder);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading order details...
        </Typography>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Order Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We could not locate this order in your transaction records.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Back to Home
        </Button>
      </Container>
    );
  }

  const { items, totalPrice, shippingAddress, paymentMethod, createdAt } = order;

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", py: 6, minHeight: "85vh" }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
            backgroundColor: "#ffffff",
            textAlign: "center",
            mb: 4,
          }}
        >
          {/* Check Circle animation/design */}
          <Box sx={{ display: "inline-flex", p: 2, borderRadius: "50%", backgroundColor: "success.light", color: "success.main", mb: 3 }}>
            <CheckCircle sx={{ fontSize: 50 }} />
          </Box>
          <Typography variant="h4" fontWeight={900} color="success.main" gutterBottom>
            Order Placed Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: "auto" }}>
            Thank you for shopping at Gadget World. Your order has been registered and is being prepared for dispatch.
          </Typography>

          <Grid container spacing={3} sx={{ textAlign: "left", mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                ORDER ID
              </Typography>
              <Typography variant="body1" fontWeight={800} color="primary.main">
                #{orderId}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                DATE
              </Typography>
              <Typography variant="body1" fontWeight={700}>
                {new Date(createdAt).toLocaleString("en-IN")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                PAYMENT METHOD
              </Typography>
              <Typography variant="body1" fontWeight={700} sx={{ textTransform: "uppercase" }}>
                {paymentMethod}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                DELIVERY TO
              </Typography>
              {shippingAddress ? (
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {shippingAddress.address}
                  <br />
                  {shippingAddress.city} - {shippingAddress.postalCode}
                  <br />
                  {shippingAddress.country}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  N/A
                </Typography>
              )}
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Purchased Items List */}
          <Typography variant="h6" fontWeight={800} sx={{ textAlign: "left", mb: 2 }} starticon={<Receipt />}>
            Order Invoice Details
          </Typography>
          <Stack spacing={2} sx={{ mb: 4 }}>
            {items && items.map((item, index) => (
              <Box key={item.product || index} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.name}
                    sx={{ width: 45, height: 45, borderRadius: 1.5, objectFit: "cover" }}
                  />
                  <Box sx={{ textAlign: "left" }}>
                    <Typography variant="body2" fontWeight={700}>
                      {item.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Quantity: {item.quantity}
                    </Typography>
                  </Box>
                </Stack>
                <Typography variant="body2" fontWeight={700}>
                  {formatPrice(item.price * item.quantity)}
                </Typography>
              </Box>
            ))}

            <Divider />

            <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1 }}>
              <Typography variant="h6" fontWeight={800}>
                Total Cost
              </Typography>
              <Typography variant="h6" fontWeight={800} color="primary.dark">
                {formatPrice(totalPrice)}
              </Typography>
            </Box>
          </Stack>

          {/* Action Buttons */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={() => navigate("/products")}
              startIcon={<ShoppingCart />}
              sx={{ px: 4, py: 1.5, textTransform: "none", fontWeight: 700, borderRadius: 2 }}
            >
              Continue Shopping
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate("/orders")}
              startIcon={<ListAlt />}
              sx={{ px: 4, py: 1.5, textTransform: "none", fontWeight: 700, borderRadius: 2 }}
            >
              View My Orders
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default OrderSuccess;
