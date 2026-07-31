import React from "react";
import { Link } from "react-router-dom";
import { Box, Container, Grid, Typography, Stack, IconButton, Divider } from "@mui/material";
import { Facebook, Instagram, Twitter, YouTube, LinkedIn } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(180deg, #050E20 0%, #020812 100%)",
        color: "#E0EEFF",
        pt: 6,
        pb: 4,
        mt: "auto",
        borderTop: "1px solid rgba(41,121,255,0.2)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent 0%, #2979FF 30%, #00D4FF 70%, transparent 100%)",
        },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight={800} sx={{ mb: 2, fontSize: "1.4rem" }}>
              Gadget World
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85, mb: 2, lineHeight: 1.6, maxWidth: 300 }}>
              Your destination for the latest gadgets and technology. Find smartphones, laptops, wearables, and more.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton color="inherit" aria-label="Facebook" href="https://facebook.com" target="_blank">
                <Facebook />
              </IconButton>
              <IconButton color="inherit" aria-label="Instagram" href="https://instagram.com" target="_blank">
                <Instagram />
              </IconButton>
              <IconButton color="inherit" aria-label="X" href="https://twitter.com" target="_blank">
                <Twitter />
              </IconButton>
              <IconButton color="inherit" aria-label="YouTube" href="https://youtube.com" target="_blank">
                <YouTube />
              </IconButton>
              <IconButton color="inherit" aria-label="LinkedIn" href="https://linkedin.com/in/viswanthan-t-8ab85940a" target="_blank">
                <LinkedIn />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              Quick Links
            </Typography>
            <Stack spacing={1.5}>
              <Typography variant="body2" component={Link} to="/" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Home
              </Typography>
              <Typography variant="body2" component={Link} to="/products" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Products
              </Typography>
              <Typography variant="body2" component={Link} to="/about" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                About Us
              </Typography>
              <Typography variant="body2" component={Link} to="/faq" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                FAQ
              </Typography>
              <Typography variant="body2" component={Link} to="/contact" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Contact
              </Typography>
            </Stack>
          </Grid>

          {/* Customer Service */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              Customer Service
            </Typography>
            <Stack spacing={1.5}>
              <Typography variant="body2" component={Link} to="/faq" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Help Center
              </Typography>
              <Typography variant="body2" component={Link} to="/orders" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                My Orders
              </Typography>
              <Typography variant="body2" component={Link} to="/faq#returns" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Returns
              </Typography>
              <Typography variant="body2" component={Link} to="/contact" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Contact Us
              </Typography>
            </Stack>
          </Grid>

          {/* Legal Links */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
              Policy & Terms
            </Typography>
            <Stack spacing={1.5}>
              <Typography variant="body2" component={Link} to="/privacy" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Privacy Policy
              </Typography>
              <Typography variant="body2" component={Link} to="/terms" sx={{ color: "inherit", textDecoration: "none", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Terms & Conditions
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.15)", mb: 3 }} />

        {/* Footer Bottom */}
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" sx={{ opacity: 0.7, textAlign: { xs: "center", sm: "left" } }}>
              © 2026 Gadget World. All Rights Reserved.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} sx={{ mt: { xs: 1, sm: 0 } }}>
            <Typography variant="body2" sx={{ opacity: 0.7, textAlign: { xs: "center", sm: "right" } }}>
              Designed with MUI Blue + White Theme
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
