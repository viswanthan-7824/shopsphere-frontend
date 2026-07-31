import React from "react";
import { Grid, Box } from "@mui/material";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, wishlist = [], onToggleWishlist, onAddToCart }) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Grid container spacing={3}>
        {products.map((product) => {
          const isWishlisted = wishlist.some((item) => item.id === product.id);
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={isWishlisted}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
              />
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default ProductGrid;
