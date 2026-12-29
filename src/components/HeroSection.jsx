import React from "react";
import { Link } from "react-router-dom";
import { Box, Container, Grid, Typography, Button, Stack, Chip } from "@mui/material";
import { ShoppingBag, Info, Devices, VerifiedUser, LocalShipping, Star } from "@mui/icons-material";

const HeroSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0284c7 100%)",
        color: "#ffffff",
        overflow: "hidden",
        py: { xs: 6, md: 9 },
        px: { xs: 2, md: 0 },
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.25)",
      }}
    >
      {/* Subtle Background Glow Circles */}
      <Box
        sx={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-30%",
          left: "-10%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(30, 58, 138, 0.35) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Column: Text content & Action buttons */}
          <Grid item xs={12} md={7}>
            <Box sx={{ zIndex: 2, position: "relative" }}>
              
              {/* Badge */}
              <Chip
                icon={<Star sx={{ color: "#38bdf8 !important", fontSize: 16 }} />}
                label="Premium Tech Hub"
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(10px)",
                  color: "#e0f2fe",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  px: 1,
                  py: 0.5,
                  mb: 2.5,
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              />

              {/* Main Heading */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.4rem", sm: "3.4rem", md: "4rem" },
                  fontWeight: 900,
                  letterSpacing: "-1.5px",
                  lineHeight: 1.1,
                  mb: 1.5,
                  fontFamily: "'Outfit', 'Inter', sans-serif",
                  color: "#ffffff",
                  textShadow: "0 2px 10px rgba(0,0,0,0.2)",
                }}
              >
                Shop<span style={{ color: "#38bdf8" }}>Sphere</span>
              </Typography>

              {/* Subheading */}
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.2rem", sm: "1.5rem", md: "1.8rem" },
                  fontWeight: 700,
                  color: "#7dd3fc",
                  mb: 2.5,
                  fontFamily: "'Outfit', 'Inter', sans-serif",
                }}
              >
                Premium Quality Accessories in One Place
              </Typography>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  lineHeight: 1.7,
                  color: "rgba(255, 255, 255, 0.9)",
                  maxWidth: 620,
                  mb: 4,
                  fontWeight: 400,
                }}
              >
                Discover the latest smartphones, laptops, smartwatches, tablets, headphones, and accessories from trusted brands. ShopSphere offers premium products, secure shopping, affordable prices, and fast delivery—all in one place.
              </Typography>

              {/* Buttons */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
                <Button
                  component={Link}
                  to="/products"
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingBag />}
                  sx={{
                    backgroundColor: "#38bdf8",
                    color: "#0f172a",
                    fontWeight: 800,
                    fontSize: "1.05rem",
                    textTransform: "none",
                    px: 4,
                    py: 1.6,
                    borderRadius: 3,
                    boxShadow: "0 10px 25px rgba(56, 189, 248, 0.35)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      backgroundColor: "#0ea5e9",
                      transform: "translateY(-3px)",
                      boxShadow: "0 14px 30px rgba(56, 189, 248, 0.5)",
                    },
                  }}
                >
                  Shop Now
                </Button>

                <Button
                  component={Link}
                  to="/about"
                  variant="outlined"
                  size="large"
                  startIcon={<Info />}
                  sx={{
                    borderColor: "rgba(255, 255, 255, 0.4)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    textTransform: "none",
                    px: 4,
                    py: 1.6,
                    borderRadius: 3,
                    borderWidth: 2,
                    backdropFilter: "blur(5px)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      borderColor: "#ffffff",
                      backgroundColor: "rgba(255, 255, 255, 0.12)",
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Stack>

              {/* Mini Features row */}
              <Stack direction="row" spacing={3} flexWrap="wrap" sx={{ gap: 2, pt: 1 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <VerifiedUser sx={{ color: "#38bdf8", fontSize: 20 }} />
                  <Typography variant="caption" fontWeight={700} sx={{ color: "rgba(255,255,255,0.85)" }}>
                    100% Authentic
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <LocalShipping sx={{ color: "#38bdf8", fontSize: 20 }} />
                  <Typography variant="caption" fontWeight={700} sx={{ color: "rgba(255,255,255,0.85)" }}>
                    Fast Shipping
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Devices sx={{ color: "#38bdf8", fontSize: 20 }} />
                  <Typography variant="caption" fontWeight={700} sx={{ color: "rgba(255,255,255,0.85)" }}>
                    1-Year Warranty
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Grid>

          {/* Right Column: Premium Gadget Showcase Illustration */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* Device showcase container */}
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 440,
                  borderRadius: 6,
                  overflow: "hidden",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  backgroundColor: "rgba(15, 23, 42, 0.6)",
                  backdropFilter: "blur(12px)",
                  transition: "transform 0.5s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80"
                  alt="ShopSphere Premium Showcase"
                  sx={{
                    width: "100%",
                    height: { xs: 280, sm: 340, md: 380 },
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* Overlay Badge Card */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    right: 16,
                    p: 2,
                    borderRadius: 4,
                    backgroundColor: "rgba(15, 23, 42, 0.85)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: "12px",
                        backgroundColor: "rgba(56, 189, 248, 0.15)",
                        color: "#38bdf8",
                        display: "flex",
                      }}
                    >
                      <Devices sx={{ fontSize: 24 }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} color="#ffffff">
                        Top Rated Tech
                      </Typography>
                      <Typography variant="caption" color="#94a3b8">
                        72+ Premium Accessories Available
                      </Typography>
                    </Box>
                  </Stack>
                  <Chip
                    label="4.9 ★"
                    size="small"
                    sx={{
                      backgroundColor: "#38bdf8",
                      color: "#0f172a",
                      fontWeight: 800,
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;
