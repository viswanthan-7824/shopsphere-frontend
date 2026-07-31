import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Grid, Typography, Box, Button, Stack } from "@mui/material";
import { ShoppingCartOutlined, ArrowBack } from "@mui/icons-material";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import EmptyState from "../components/EmptyState";

const Cart = ({ cart, updateCartQuantity, removeFromCart, wishlist = [], onToggleWishlist }) => {
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const isCartEmpty = cart.length === 0;

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 5 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={900} sx={{ mb: 4 }} color="text.primary">
          Shopping Cart
        </Typography>

        {isCartEmpty ? (
          <EmptyState
            icon={ShoppingCartOutlined}
            title="Your Cart is Empty"
            description="Looks like you haven't added any tech gadgets to your cart yet. Explore our featured items and start shopping!"
            buttonText="Shop Gadgets"
            buttonLink="/products"
          />
        ) : (
          <Grid container spacing={4}>
            {/* Left: Cart Items List */}
            <Grid item xs={12} md={8}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={700} color="text.secondary">
                  {cart.reduce((total, item) => total + item.quantity, 0)} Items
                </Typography>
                <Button
                  onClick={() => navigate("/products")}
                  startIcon={<ArrowBack />}
                  sx={{ textTransform: "none", fontWeight: 700 }}
                >
                  Continue Shopping
                </Button>
              </Stack>

              {cart.map((item) => {
                const isWishlisted = wishlist.some((w) => w.id === item.id);
                return (
                  <CartItem
                    key={item.id}
                    item={item}
                    updateQuantity={updateCartQuantity}
                    remove={removeFromCart}
                    isWishlisted={isWishlisted}
                    toggleWishlist={onToggleWishlist}
                  />
                );
              })}
            </Grid>

            {/* Right: Cart Summary Panel */}
            <Grid item xs={12} md={4}>
              <Box sx={{ position: "sticky", top: 24 }}>
                <CartSummary cart={cart} onCheckout={handleCheckout} />
              </Box>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Cart;
