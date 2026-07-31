import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Container, Grid, Box, Typography, Paper, FormGroup, FormControlLabel,
  Checkbox, RadioGroup, Radio, FormControl, Slider, Select, MenuItem, Button,
  Pagination, Stack, InputLabel, Skeleton
} from "@mui/material";
import { FilterList, Refresh, GridView } from "@mui/icons-material";
import { getProducts } from "../utils/products";
import { getCategories } from "../utils/categories";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import { formatPrice } from "../utils/currency";
import EmptyState from "../components/EmptyState";

const ITEMS_PER_PAGE = 9;

const Products = ({ wishlist, onToggleWishlist, onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters State
  const [categoriesList, setCategoriesList] = useState([]);
  const [brandsList, setBrandsList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 300000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("popular");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category and search query from URL changes (like when clicking navbar search or category card)
  useEffect(() => {
    const urlCategory = searchParams.get("category");
    if (urlCategory) {
      setSelectedCategory(urlCategory);
      setCurrentPage(1);
    } else {
      setSelectedCategory("All");
    }

    const urlSearch = searchParams.get("search");
    if (urlSearch !== null) {
      setSearchQuery(urlSearch);
      setCurrentPage(1);
    }
  }, [searchParams]);

  // Load products based on filter changes
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const queryParams = {
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          keyword: searchQuery,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
          rating: minRating,
        };

        if (selectedCategory !== "All") {
          queryParams.category = selectedCategory;
        }

        if (selectedBrands.length > 0) {
          queryParams.brand = selectedBrands.join(",");
        }

        if (sortBy === "price-asc") queryParams.sortBy = "price_asc";
        else if (sortBy === "price-desc") queryParams.sortBy = "price_desc";
        else if (sortBy === "rating") queryParams.sortBy = "rating";

        const res = await getProducts(queryParams);
        setProducts(res.products || []);
        setTotalPages(res.pages || 1);
        
        // Dynamically set categories/brands if list is empty
        if (categoriesList.length === 0 && res.categories) {
          setCategoriesList(res.categories);
        }
        if (brandsList.length === 0 && res.brands) {
          setBrandsList(res.brands);
        }
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, searchQuery, selectedCategory, selectedBrands, priceRange, minRating, sortBy]);

  // Load categories list on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await getCategories();
        setCategoriesList(cats.map(c => c.name));
      } catch (err) {
        console.error(err);
      }
    };
    loadCategories();
  }, []);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedBrands([]);
    setPriceRange([0, 2000]);
    setMinRating(0);
    setSortBy("popular");
    setCurrentPage(1);
    setSearchParams({});
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1);
    if (val) {
      setSearchParams({ search: val });
    } else {
      searchParams.delete("search");
      setSearchParams(searchParams);
    }
  };

  const activeFiltersCount =
    (selectedCategory !== "All" ? 1 : 0) +
    selectedBrands.length +
    (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  return (
    <Box sx={{ backgroundColor: "#f8fafc", minHeight: "90vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Search and Header Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h4" fontWeight={900} gutterBottom color="primary.main">
                Explore Tech Gadgets
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Find the finest premium tech gadgets tailored for you
              </Typography>
            </Grid>
            <Grid item xs={12} md={5}>
              <SearchBar value={searchQuery} onChange={handleSearchChange} />
            </Grid>
          </Grid>
        </Box>

        {/* Toolbar row */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              variant="outlined"
              color="primary"
              startIcon={<FilterList />}
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              sx={{ display: { xs: "inline-flex", md: "none" }, textTransform: "none", borderRadius: 2 }}
            >
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </Button>
            <Typography variant="subtitle2" sx={{ display: { xs: "none", md: "block" } }} fontWeight={600}>
              Filters applied: {activeFiltersCount}
            </Typography>
            {activeFiltersCount > 0 && (
              <Button
                variant="text"
                size="small"
                onClick={handleResetFilters}
                startIcon={<Refresh />}
                sx={{ textTransform: "none", fontWeight: 700 }}
              >
                Clear all
              </Button>
            )}
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel id="sort-select-label">Sort By</InputLabel>
              <Select
                labelId="sort-select-label"
                id="sort-select"
                value={sortBy}
                label="Sort By"
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="popular">Popularity</MenuItem>
                <MenuItem value="price-asc">Price: Low to High</MenuItem>
                <MenuItem value="price-desc">Price: High to Low</MenuItem>
                <MenuItem value="rating">Highest Rated</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Paper>

        <Grid container spacing={3}>
          {/* Sidebar Filters */}
          <Grid item xs={12} md={3} sx={{ display: { xs: mobileFilterOpen ? "block" : "none", md: "block" } }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid #e2e8f0",
                backgroundColor: "#ffffff",
                position: "sticky",
                top: 24,
              }}
            >
              {/* Category Filter */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, color: "primary.main" }}>
                  CATEGORY
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setCurrentPage(1);
                    }}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="All">All Categories</MenuItem>
                    {categoriesList.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Brands Filter */}
              {brandsList.length > 0 && (
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, color: "primary.main" }}>
                    BRANDS
                  </Typography>
                  <FormGroup sx={{ maxHeight: 200, overflowY: "auto", pr: 1 }}>
                    {brandsList.map((brand) => (
                      <FormControlLabel
                        key={brand}
                        control={
                          <Checkbox
                            checked={selectedBrands.includes(brand)}
                            onChange={() => handleBrandChange(brand)}
                            size="small"
                          />
                        }
                        label={
                          <Typography variant="body2" color="text.secondary">
                            {brand}
                          </Typography>
                        }
                      />
                    ))}
                  </FormGroup>
                </Box>
              )}

              {/* Price Filter */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, color: "primary.main" }}>
                  PRICE RANGE
                </Typography>
                <Slider
                  value={priceRange}
                  onChange={(e, val) => {
                    setPriceRange(val);
                    setCurrentPage(1);
                  }}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(v) => formatPrice(v)}
                  min={0}
                  max={300000}
                  step={5000}
                  sx={{ color: "primary.main" }}
                />
                <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Min: {formatPrice(priceRange[0])}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Max: {formatPrice(priceRange[1])}
                  </Typography>
                </Stack>
              </Box>

              {/* Rating Filter */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, color: "primary.main" }}>
                  MINIMUM RATING
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup
                    value={minRating.toString()}
                    onChange={(e) => {
                      setMinRating(parseFloat(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <FormControlLabel value="0" control={<Radio size="small" />} label={<Typography variant="body2" color="text.secondary">All Ratings</Typography>} />
                    <FormControlLabel value="4.5" control={<Radio size="small" />} label={<Typography variant="body2" color="text.secondary">4.5★ & Above</Typography>} />
                    <FormControlLabel value="4.0" control={<Radio size="small" />} label={<Typography variant="body2" color="text.secondary">4.0★ & Above</Typography>} />
                    <FormControlLabel value="3.5" control={<Radio size="small" />} label={<Typography variant="body2" color="text.secondary">3.5★ & Above</Typography>} />
                  </RadioGroup>
                </FormControl>
              </Box>
            </Paper>
          </Grid>

          {/* Grid Products Display */}
          <Grid item xs={12} md={9}>
            {loading ? (
              <Grid container spacing={3}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Grid item xs={12} sm={6} md={4} key={i}>
                    <Paper sx={{ p: 2, borderRadius: 3 }}>
                      <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2, mb: 2 }} />
                      <Skeleton width="60%" height={24} sx={{ mb: 1 }} />
                      <Skeleton width="40%" height={20} sx={{ mb: 2 }} />
                      <Skeleton width="100%" height={40} />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            ) : products.length > 0 ? (
              <>
                <Grid container spacing={3}>
                  {products.map((product) => {
                    const isWishlisted = wishlist.some((w) => (w._id || w.id) === (product._id || product.id));
                    return (
                      <Grid item xs={12} sm={6} md={4} key={product._id || product.id}>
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

                {/* Pagination */}
                {totalPages > 1 && (
                  <Stack direction="row" justifyContent="center" sx={{ mt: 6 }}>
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={handlePageChange}
                      color="primary"
                      shape="rounded"
                      size="large"
                    />
                  </Stack>
                )}
              </>
            ) : (
              <EmptyState
                icon={GridView}
                title="No Products Found"
                description="We couldn't find any gadgets matching your filter criteria. Try resetting filters or adjust your search keywords."
                buttonText="Reset All Filters"
                buttonLink="#"
                onClick={handleResetFilters}
              />
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Products;
