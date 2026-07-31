import React from "react";
import { Container, Typography, Box, Grid } from "@mui/material";
import { FavoriteBorderOutlined } from "@mui/icons-material";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";

const Wishlist = ({ wishlist = [], onToggleWishlist, onAddToCart }) => {
  const hasItems = wishlist.length > 0;

  return (
    <Box sx={{ backgroundColor: "#F5F7FA", minHeight: "85vh", py: 5 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={900} sx={{ mb: 4 }} color="text.primary">
          My Wishlist
        </Typography>

        {hasItems ? (
          <Grid container spacing={3}>
            {wishlist.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard
                  product={product}
                  isWishlisted={true}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <EmptyState
            icon={FavoriteBorderOutlined}
            title="Your Wishlist is Empty"
            description="Save items to your wishlist to buy them later or keep track of discounts. Browse products to get started!"
            buttonText="Explore Products"
            buttonLink="/products"
          />
        )}
      </Container>
    </Box>
  );
};

export default Wishlist;
