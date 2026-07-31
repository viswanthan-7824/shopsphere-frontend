import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container, Paper, Grid, Box, Typography, TextField, Radio, RadioGroup,
  FormControlLabel, FormControl, FormLabel, Button, Stack, Divider, Alert,
  CircularProgress
} from "@mui/material";
import { ShoppingBag, ArrowBack } from "@mui/icons-material";
import { formatPrice } from "../utils/currency";
import { createOrder } from "../utils/orders";

const Checkout = ({ cart, clearCart, currentUser }) => {
  const navigate = useNavigate();

  // If cart is empty, redirect to products
  React.useEffect(() => {
    if (cart.length === 0) {
      navigate("/cart");
    }
  }, [cart, navigate]);

  // Billing & Shipping fields
  const [fullName, setFullName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [mobile, setMobile] = useState(currentUser?.mobile || "");

  const [house, setHouse] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Loading & Error states
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Cart values calculation
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 200 ? 0 : 15;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    // Form validation
    if (!fullName.trim() || !email.trim() || !mobile.trim()) {
      setErrorMsg("Please complete Customer Information.");
      setLoading(false);
      return;
    }
    if (!house.trim() || !street.trim() || !city.trim() || !state.trim() || !pinCode.trim()) {
      setErrorMsg("Please complete the complete Delivery Address.");
      setLoading(false);
      return;
    }

    try {
      const orderItems = cart.map(item => ({
        product: item._id || item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.images?.[0] || item.image || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600"
      }));

      const addressString = `${house}, ${street}, ${state}`;

      const orderData = {
        orderItems,
        shippingAddress: {
          address: addressString,
          city,
          postalCode: pinCode,
          country: "India"
        },
        paymentMethod: paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "upi" ? "UPI" : "Card",
        itemsPrice: subtotal,
        shippingPrice: deliveryFee,
        taxPrice: tax,
        totalPrice: total
      };

      // Call our orders API
      const createdOrder = await createOrder(orderData);

      // Reset Cart state
      clearCart();

      // Navigate to order success page
      navigate(`/order-success?orderId=${createdOrder._id}`);
    } catch (error) {
      setErrorMsg(error.message || "An error occurred while placing your order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f8fafc", py: 5 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={900} sx={{ mb: 4 }} color="primary.main">
          Checkout
        </Typography>

        {errorMsg && (
          <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>
            {errorMsg}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={4}>
            {/* Left side Form inputs */}
            <Grid item xs={12} md={8}>
              <Stack spacing={4}>
                {/* 1. Personal Details */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0" }}>
                  <Typography variant="h6" fontWeight={750} sx={{ mb: 3 }} color="primary.main">
                    1. Customer Information
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        type="email"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Mobile Number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                        disabled={loading}
                        type="tel"
                      />
                    </Grid>
                  </Grid>
                </Paper>

                {/* 2. Delivery Address */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0" }}>
                  <Typography variant="h6" fontWeight={750} sx={{ mb: 3 }} color="primary.main">
                    2. Delivery Address
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Flat, House No., Building"
                        value={house}
                        onChange={(e) => setHouse(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Area, Street, Sector"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Town / City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="State"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="PIN Code"
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        required
                        disabled={loading}
                        placeholder="6 digits"
                      />
                    </Grid>
                  </Grid>
                </Paper>

                {/* 3. Payment Method */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0" }}>
                  <Typography variant="h6" fontWeight={750} sx={{ mb: 2 }} color="primary.main">
                    3. Payment Method
                  </Typography>
                  <FormControl>
                    <FormLabel id="payment-method-label" sx={{ mb: 1, fontSize: "0.85rem" }}>
                      Select a payment option (simulated)
                    </FormLabel>
                    <RadioGroup
                      aria-labelledby="payment-method-label"
                      name="payment-method-group"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    >
                      <FormControlLabel
                        value="cod"
                        control={<Radio />}
                        label={
                          <Box sx={{ ml: 0.5 }}>
                            <Typography variant="body1" fontWeight={600}>Cash on Delivery (COD)</Typography>
                            <Typography variant="caption" color="text.secondary">Pay with cash when your gadgets arrive.</Typography>
                          </Box>
                        }
                        sx={{ mb: 2 }}
                        disabled={loading}
                      />
                      <FormControlLabel
                        value="upi"
                        control={<Radio />}
                        label={
                          <Box sx={{ ml: 0.5 }}>
                            <Typography variant="body1" fontWeight={600}>Unified Payments Interface (UPI)</Typography>
                            <Typography variant="caption" color="text.secondary">Pay using Google Pay, PhonePe, or Paytm.</Typography>
                          </Box>
                        }
                        sx={{ mb: 2 }}
                        disabled={loading}
                      />
                      <FormControlLabel
                        value="card"
                        control={<Radio />}
                        label={
                          <Box sx={{ ml: 0.5 }}>
                            <Typography variant="body1" fontWeight={600}>Credit / Debit Card</Typography>
                            <Typography variant="caption" color="text.secondary">Pay using Visa, MasterCard, or RuPay card.</Typography>
                          </Box>
                        }
                        disabled={loading}
                      />
                    </RadioGroup>
                  </FormControl>
                </Paper>
              </Stack>
            </Grid>

            {/* Right side Order Summary Panel */}
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0", position: "sticky", top: 24 }}>
                <Typography variant="h6" fontWeight={750} sx={{ mb: 2 }} color="primary.main">
                  Order Summary
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Stack spacing={2} sx={{ mb: 3 }}>
                  {cart.map((item) => (
                    <Box key={item._id || item.id} sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography variant="body2" sx={{ maxWidth: 200 }} color="text.secondary" noWrap>
                        {item.name} x {item.quantity}
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {formatPrice(item.price * item.quantity)}
                      </Typography>
                    </Box>
                  ))}

                  <Divider />

                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                    <Typography variant="body2" fontWeight={600}>{formatPrice(subtotal)}</Typography>
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">Delivery</Typography>
                    <Typography variant="body2" fontWeight={600} color={deliveryFee === 0 ? "success.main" : "text.primary"}>
                      {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="body2" color="text.secondary">Tax (18% included)</Typography>
                    <Typography variant="body2" color="text.secondary">{formatPrice(tax)}</Typography>
                  </Box>

                  <Divider />

                  <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1 }}>
                    <Typography variant="h6" fontWeight={800}>Total</Typography>
                    <Typography variant="h6" fontWeight={800} color="primary.main">{formatPrice(total)}</Typography>
                  </Box>
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  size="large"
                  disabled={loading}
                  startIcon={<ShoppingBag />}
                  sx={{ py: 1.5, fontSize: "1rem", fontWeight: 700, borderRadius: 2 }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : `Place Order (${formatPrice(total)})`}
                </Button>

                <Button
                  fullWidth
                  variant="text"
                  startIcon={<ArrowBack />}
                  onClick={() => navigate("/cart")}
                  sx={{ mt: 1.5, textTransform: "none", fontWeight: 700, color: "text.secondary" }}
                >
                  Back to Cart
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Checkout;
