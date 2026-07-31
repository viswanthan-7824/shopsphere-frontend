import React from "react";
import { Card, CardMedia, CardContent, Typography, Button, IconButton, Box, Chip, Rating, Stack } from "@mui/material";
import { Favorite, FavoriteBorder, ShoppingCart, Visibility } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/currency";

const ProductCard = ({ product, isWishlisted, onToggleWishlist, onAddToCart }) => {
  const navigate = useNavigate();
  const {
    _id,
    id,
    name,
    brand,
    price,
    discount,
    ratings = { average: 0, count: 0 },
    stock,
    images = [],
    image
  } = product;

  const productId = _id || id;
  const isOutOfStock = stock <= 0;
  const productImage = images[0] || image || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300";

  const handleCardClick = () => {
    navigate(`/product/${productId}`);
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "18px",
        transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 12px 30px rgba(30, 58, 138, 0.08)",
          borderColor: "#3b82f6",
        },
      }}
    >
      {/* Wishlist Icon */}
      <IconButton
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        sx={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 3,
          backgroundColor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(8px)",
          border: "1px solid #e2e8f0",
          "&:hover": {
            backgroundColor: "rgba(239,68,68,0.1)",
            borderColor: "rgba(239,68,68,0.3)",
          },
          color: isWishlisted ? "#ef4444" : "#64748b",
          transition: "all 0.25s ease",
        }}
        size="small"
      >
        {isWishlisted ? <Favorite sx={{ fontSize: 18 }} /> : <FavoriteBorder sx={{ fontSize: 18 }} />}
      </IconButton>

      {/* Discount Badge */}
      {discount > 0 && (
        <Chip
          label={`${discount}% OFF`}
          size="small"
          sx={{
            position: "absolute",
            top: 10,
            left: 10,
            zIndex: 3,
            fontWeight: 800,
            fontSize: "0.68rem",
            borderRadius: "8px",
            backgroundColor: "#fef2f2",
            color: "#ef4444",
            border: "1px solid #fee2e2",
          }}
        />
      )}

      {/* Product Image */}
      <Box
        sx={{
          position: "relative",
          pt: "75%",
          cursor: "pointer",
          backgroundColor: "#f8fafc",
          overflow: "hidden",
        }}
        onClick={handleCardClick}
      >
        <CardMedia
          component="img"
          image={productImage}
          alt={name}
          sx={{
            position: "absolute",
            top: 10,
            left: "5%",
            width: "90%",
            height: "90%",
            objectFit: "contain",
            transition: "transform 0.5s ease",
          }}
        />
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2, pb: 1 }}>
        <Typography
          variant="caption"
          fontWeight={700}
          sx={{
            color: "primary.main",
            letterSpacing: 1.5,
            fontSize: "0.65rem",
            mb: 0.5,
          }}
        >
          {brand?.toUpperCase()}
        </Typography>
        <Typography
          variant="subtitle1"
          fontWeight={800}
          onClick={handleCardClick}
          sx={{
            cursor: "pointer",
            lineHeight: 1.3,
            height: 44,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            mb: 1,
            color: "text.primary",
            fontSize: "0.9rem",
            "&:hover": {
              color: "primary.light",
            },
          }}
        >
          {name}
        </Typography>

        {/* Rating */}
        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 1.5 }}>
          <Rating value={ratings.average || 0} precision={0.1} size="small" readOnly />
          <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.75rem" }}>
            ({ratings.count || 0})
          </Typography>
        </Stack>

        {/* Price & Stock */}
        <Box sx={{ mt: "auto", mb: 1.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="baseline">
            <Typography
              variant="h6"
              fontWeight={900}
              sx={{
                color: "primary.main",
                fontSize: "1.1rem",
              }}
            >
              {formatPrice(price || 0)}
            </Typography>
          </Stack>
          <Box sx={{ mt: 0.5 }}>
            <Typography
              variant="caption"
              fontWeight={700}
              sx={{
                color: isOutOfStock
                  ? "#ef4444"
                  : stock < 5
                  ? "#f59e0b"
                  : "#10b981",
                fontSize: "0.72rem",
                letterSpacing: 0.3,
              }}
            >
              {isOutOfStock ? "● Out of Stock" : stock < 5 ? `⚡ Only ${stock} left!` : "✓ In Stock"}
            </Typography>
          </Box>
        </Box>
      </CardContent>

      {/* Actions */}
      <Box sx={{ p: 2, pt: 0 }}>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            size="small"
            onClick={handleCardClick}
            sx={{
              flex: 1,
              textTransform: "none",
              py: 0.9,
              borderRadius: "10px",
              borderColor: "#e2e8f0",
              color: "text.secondary",
              fontSize: "0.78rem",
              fontWeight: 700,
              "&:hover": {
                borderColor: "primary.main",
                backgroundColor: "rgba(30,58,138,0.04)",
              },
            }}
            startIcon={<Visibility sx={{ fontSize: 14 }} />}
          >
            Details
          </Button>
          <Button
            variant="contained"
            size="small"
            disabled={isOutOfStock}
            onClick={() => onAddToCart(product)}
            sx={{
              flex: 1.3,
              textTransform: "none",
              py: 0.9,
              borderRadius: "10px",
              fontSize: "0.78rem",
              fontWeight: 800,
            }}
            startIcon={<ShoppingCart sx={{ fontSize: 14 }} />}
          >
            Add to Cart
          </Button>
        </Stack>
      </Box>
    </Card>
  );
};

export default ProductCard;
