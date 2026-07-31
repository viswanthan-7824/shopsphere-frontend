import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Container, Grid, Box, Typography, Button, Rating, Stack, Divider,
  Paper, Table, TableBody, TableCell, TableContainer, TableRow, Chip,
  IconButton, Alert, Snackbar, ButtonGroup, CircularProgress
} from "@mui/material";
import { Add, Remove, Favorite, FavoriteBorder, ShoppingCart, FlashOn, ChevronLeft } from "@mui/icons-material";
import { getProductById, getProducts } from "../utils/products";
import { formatPrice } from "../utils/currency";
import ProductCard from "../components/ProductCard";

const ProductDetails = ({ wishlist = [], onToggleWishlist, onAddToCart, currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  const [quantity, setQuantity] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("info");

  // Load product details
  useEffect(() => {
    const loadProductDetails = async () => {
      setLoading(true);
      try {
        const prod = await getProductById(id);
        setProduct(prod);
        
        // Fetch related products
        const rel = await getProducts({ category: prod.category, limit: 5 });
        setRelatedProducts((rel.products || []).filter(p => p._id !== prod._id).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProductDetails();
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id]);

  // Check buyNow redirection on login success
  useEffect(() => {
    if (!product) return;
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("buyNow") === "true" && currentUser) {
      const qty = parseInt(urlParams.get("qty")) || 1;
      onAddToCart(product, qty);
      navigate("/checkout", { replace: true });
    }
  }, [currentUser, navigate, product, onAddToCart]);

  const showNotification = (msg, severity = "info") => {
    setSnackbarMsg(msg);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleAddToCart = () => {
    if (!currentUser) {
      showNotification("Please login to continue.", "warning");
      setTimeout(() => {
        navigate("/login", { state: { from: { pathname: `/product/${id}` } } });
      }, 1500);
      return;
    }
    onAddToCart(product, quantity);
    showNotification(`Added ${quantity} item(s) to your cart!`, "success");
  };

  const handleBuyNow = () => {
    if (!currentUser) {
      navigate("/login", { state: { from: { pathname: `/product/${id}`, search: `?buyNow=true&qty=${quantity}` } } });
      return;
    }
    onAddToCart(product, quantity);
    navigate("/checkout");
  };

  if (loading) {
    return (
      <Container sx={{ py: 12, textAlign: "center" }}>
        <CircularProgress color="primary" />
        <Typography sx={{ mt: 2 }} color="text.secondary">Loading gadget details...</Typography>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Product Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The product you are looking for does not exist or has been removed.
        </Typography>
        <Button component={Link} to="/products" variant="contained">
          Back to Products
        </Button>
      </Container>
    );
  }

  const {
    name,
    brand,
    category,
    price,
    discount,
    ratings = { average: 0, count: 0 },
    stock,
    images = [],
    description,
    specifications = {}
  } = product;

  const isOutOfStock = stock <= 0;
  const isWishlisted = wishlist.some((item) => (item._id || item.id) === product._id);
  const productImage = images[0] || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600";

  return (
    <Box sx={{ backgroundColor: "#f8fafc", py: 5 }}>
      <Container maxWidth="lg">
        {/* Back Link */}
        <Button
          component={Link}
          to="/products"
          startIcon={<ChevronLeft />}
          sx={{ mb: 3, textTransform: "none", fontWeight: 700, color: "text.secondary" }}
        >
          Back to Catalog
        </Button>

        <Grid container spacing={5}>
          {/* Left: Product Image */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 4,
                border: "1px solid #e2e8f0",
                backgroundColor: "#ffffff",
                textAlign: "center",
                position: "sticky",
                top: 24,
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <Box
                component="img"
                src={productImage}
                alt={name}
                sx={{
                  width: "100%",
                  maxHeight: 400,
                  objectFit: "contain",
                  borderRadius: 2,
                }}
              />
            </Paper>
          </Grid>

          {/* Right: Product Info */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="subtitle2" color="primary" fontWeight={700} sx={{ letterSpacing: 1, mb: 1 }}>
                {brand.toUpperCase()} | {category.toUpperCase()}
              </Typography>
              <Typography variant="h4" fontWeight={800} color="primary.main" gutterBottom>
                {name}
              </Typography>

              {/* Rating */}
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
                <Rating value={ratings.average || 0} precision={0.1} readOnly size="medium" />
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  {ratings.average?.toFixed(1) || "0.0"} / 5 ({ratings.count || 0} Customer Reviews)
                </Typography>
              </Stack>

              {/* Price Details */}
              <Paper elevation={0} sx={{ p: 2.5, mb: 4, borderRadius: 3, backgroundColor: "#e8f0fe", border: "1px solid #d0e2ff" }}>
                <Stack direction="row" spacing={2} alignItems="baseline">
                  <Typography variant="h4" fontWeight={900} color="primary.main">
                    {formatPrice(price || 0)}
                  </Typography>
                  {discount > 0 && (
                    <Chip
                      label={`${discount}% OFF`}
                      color="error"
                      size="small"
                      sx={{ fontWeight: 800, borderRadius: 1 }}
                    />
                  )}
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                  Inclusive of all taxes. Free delivery on orders above ₹20,000.
                </Typography>
              </Paper>

              <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.6, color: "text.secondary" }}>
                {description}
              </Typography>

              {/* Stock Status & Quantity selector */}
              <Stack direction="row" spacing={4} alignItems="center" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700} color="text.secondary" gutterBottom>
                    Availability
                  </Typography>
                  <Chip
                    label={isOutOfStock ? "Out of Stock" : stock < 5 ? `Only ${stock} items left!` : "In Stock"}
                    color={isOutOfStock ? "error" : stock < 5 ? "warning" : "success"}
                    sx={{ fontWeight: 700, borderRadius: 1.5 }}
                  />
                </Box>

                {!isOutOfStock && (
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} color="text.secondary" gutterBottom>
                      Quantity
                    </Typography>
                    <ButtonGroup size="small">
                      <Button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                      >
                        <Remove />
                      </Button>
                      <Button sx={{ width: 60, cursor: "default", color: "text.primary", fontWeight: 700 }} disabled>
                        {quantity}
                      </Button>
                      <Button
                        onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                        disabled={quantity >= stock}
                      >
                        <Add />
                      </Button>
                    </ButtonGroup>
                  </Box>
                )}
              </Stack>

              {/* Action Buttons */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  startIcon={<ShoppingCart />}
                  sx={{ flex: 1, py: 1.8, fontSize: "1rem", fontWeight: 700, borderRadius: 2 }}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  disabled={isOutOfStock}
                  onClick={handleBuyNow}
                  startIcon={<FlashOn />}
                  sx={{
                    flex: 1,
                    py: 1.8,
                    fontSize: "1rem",
                    fontWeight: 700,
                    borderRadius: 2,
                    backgroundColor: "primary.dark",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "primary.main",
                    },
                  }}
                >
                  Buy Now
                </Button>
                <IconButton
                  onClick={() => onToggleWishlist(product)}
                  sx={{
                    border: "1px solid #e2e8f0",
                    borderRadius: 2,
                    p: 1.8,
                    color: isWishlisted ? "error.main" : "text.secondary",
                  }}
                >
                  {isWishlisted ? <Favorite /> : <FavoriteBorder />}
                </IconButton>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 6 }} />

        {/* Specs Table Block */}
        {specifications && Object.keys(specifications).length > 0 && (
          <Grid container spacing={4} sx={{ mb: 8 }}>
            <Grid item xs={12} md={8}>
              <Typography variant="h5" fontWeight={800} gutterBottom color="primary.main">
                Specifications
              </Typography>
              <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}>
                <Table size="small">
                  <TableBody>
                    {Object.entries(specifications).map(([key, value]) => (
                      <TableRow key={key} sx={{ "&:nth-of-type(odd)": { backgroundColor: "#f8fafc" } }}>
                        <TableCell sx={{ fontWeight: 700, textTransform: "capitalize", color: "text.secondary", width: "30%", borderBottom: "1px solid #e2e8f0" }}>
                          {key}
                        </TableCell>
                        <TableCell sx={{ borderBottom: "1px solid #e2e8f0" }}>{value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 4 }} color="primary.main">
              Related Products
            </Typography>
            <Grid container spacing={3}>
              {relatedProducts.map((related) => {
                const isRelWishlisted = wishlist.some((item) => (item._id || item.id) === related._id);
                return (
                  <Grid item xs={12} sm={6} md={3} key={related._id}>
                    <ProductCard
                      product={related}
                      isWishlisted={isRelWishlisted}
                      onToggleWishlist={onToggleWishlist}
                      onAddToCart={onAddToCart}
                    />
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        )}
      </Container>

      {/* Alert Notification */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity} sx={{ width: "100%", borderRadius: 2 }}>
          {snackbarMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductDetails;
