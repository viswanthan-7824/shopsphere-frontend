import React from "react";
import { Paper, Stack, Box, Typography, IconButton, Button, ButtonGroup } from "@mui/material";
import { Add, Remove, Delete, FavoriteBorder, Favorite } from "@mui/icons-material";
import { formatPrice } from "../utils/currency";
import { useNavigate } from "react-router-dom";

const CartItem = ({ item, updateQuantity, remove, isWishlisted, toggleWishlist }) => {
  const navigate = useNavigate();
  const { id, name, brand, price, image, quantity, stock } = item;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 2,
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.06)",
        transition: "box-shadow 0.2s",
        "&:hover": {
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        },
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
      >
        {/* Product Image & Details */}
        <Stack direction="row" spacing={2} sx={{ width: { xs: "100%", sm: "60%" } }}>
          <Box
            component="img"
            src={image}
            alt={name}
            sx={{
              width: 80,
              height: 80,
              borderRadius: 2,
              objectFit: "cover",
              backgroundColor: "#f5f5f5",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/product/${id}`)}
          />
          <Box>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              {brand.toUpperCase()}
            </Typography>
            <Typography
              variant="subtitle1"
              fontWeight={700}
              onClick={() => navigate(`/product/${id}`)}
              sx={{ cursor: "pointer", "&:hover": { color: "primary.main" } }}
            >
              {name}
            </Typography>
            <Typography variant="body2" color="primary.dark" fontWeight={700} sx={{ mt: 0.5 }}>
              {formatPrice(price)}
            </Typography>
          </Box>
        </Stack>

        {/* Quantity and Controls */}
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
          sx={{ width: { xs: "100%", sm: "40%" }, mt: { xs: 2, sm: 0 } }}
        >
          {/* Quantity selector */}
          <ButtonGroup size="small" sx={{ borderRadius: 2 }}>
            <Button
              onClick={() => updateQuantity(id, quantity - 1)}
              disabled={quantity <= 1}
              sx={{ px: 1.5, borderColor: "rgba(0,0,0,0.12)" }}
            >
              <Remove fontSize="small" />
            </Button>
            <Button sx={{ px: 2, cursor: "default", color: "text.primary", fontWeight: 700, borderColor: "rgba(0,0,0,0.12)" }} disabled>
              {quantity}
            </Button>
            <Button
              onClick={() => updateQuantity(id, quantity + 1)}
              disabled={quantity >= stock}
              sx={{ px: 1.5, borderColor: "rgba(0,0,0,0.12)" }}
            >
              <Add fontSize="small" />
            </Button>
          </ButtonGroup>

          {/* Price Subtotal */}
          <Typography variant="subtitle1" fontWeight={800} color="text.primary" sx={{ display: { xs: "none", md: "block" } }}>
            {formatPrice(price * quantity)}
          </Typography>

          {/* Action buttons (Wishlist & Remove) */}
          <Stack direction="row" spacing={0.5}>
            <IconButton
              onClick={() => toggleWishlist(item)}
              color={isWishlisted ? "error" : "default"}
              title={isWishlisted ? "Remove from Wishlist" : "Move to Wishlist"}
              size="small"
              sx={{
                border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: 2,
              }}
            >
              {isWishlisted ? <Favorite /> : <FavoriteBorder />}
            </IconButton>
            <IconButton
              onClick={() => remove(id)}
              color="error"
              title="Remove Item"
              size="small"
              sx={{
                border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: 2,
                "&:hover": {
                  backgroundColor: "error.light",
                  color: "#ffffff",
                },
              }}
            >
              <Delete />
            </IconButton>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default CartItem;
