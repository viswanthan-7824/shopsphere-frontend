import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Menu,
  MenuItem,
  InputBase,
  Select,
  Stack
} from "@mui/material";
import {
  Menu as MenuIcon,
  ShoppingCart,
  Favorite,
  AccountCircle,
  Search as SearchIcon,
  Close,
  Language,
  Devices
} from "@mui/icons-material";
import { formatPrice } from "../utils/currency";

const Navbar = ({ cart = [], wishlist = [], currentUser, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [searchCat, setSearchCat] = useState("All");


  
  // User Menu State
  const [anchorEl, setAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogoutClick = () => {
    handleMenuClose();
    if (onLogout) onLogout();
    navigate("/");
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const executeSearch = () => {
    let path = "/products";
    const queries = [];
    if (searchVal.trim()) {
      queries.push(`search=${encodeURIComponent(searchVal.trim())}`);
    }
    if (searchCat !== "All") {
      queries.push(`category=${encodeURIComponent(searchCat)}`);
    }
    if (queries.length > 0) {
      path += `?${queries.join("&")}`;
    }
    navigate(path);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter") {
      executeSearch();
    }
  };

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Products", path: "/products" },
    { title: "About", path: "/about" },
    { title: "FAQ", path: "/faq" },
    { title: "Contact", path: "/contact" },
  ];

  if (currentUser && currentUser.role === "Admin") {
    navLinks.push({ title: "Admin", path: "/admin" });
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const wishlistCount = wishlist.length;



  const drawer = (
    <Box sx={{ width: 250 }} role="presentation">
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2 }}>
        {/* Mobile Styled Logo */}
        <Stack direction="row" alignItems="center" spacing={1}>
          <Devices sx={{ color: "primary.main", fontSize: 24 }} />
          <Typography variant="h6" fontWeight={900} color="primary.main">
            Gadget<span style={{ color: "#38bdf8", fontWeight: 400 }}>World</span>
          </Typography>
        </Stack>
        <IconButton onClick={handleDrawerToggle}>
          <Close />
        </IconButton>
      </Box>
      <Divider />
      <List>
        {navLinks.map((item) => (
          <ListItem key={item.title} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              selected={location.pathname === item.path}
            >
              <ListItemText primary={item.title} sx={{ fontWeight: 600 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {currentUser ? (
          <>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/profile" onClick={handleDrawerToggle}>
                <ListItemText primary={`Profile (${currentUser.name})`} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/orders" onClick={handleDrawerToggle}>
                <ListItemText primary="My Orders" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => { handleDrawerToggle(); if (onLogout) onLogout(); navigate("/"); }}>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </>
        ) : (
          <>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/login" onClick={handleDrawerToggle}>
                <ListItemText primary="Login" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/signup" onClick={handleDrawerToggle}>
                <ListItemText primary="Signup" />
              </ListItemButton>
            </ListItem>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 0 }}>
      {/* MAIN NAVBAR */}
      <AppBar position="sticky" sx={{ backgroundColor: "primary.main", boxShadow: "0 2px 10px rgba(30, 58, 138, 0.12)", zIndex: 1100 }}>
        <Toolbar sx={{ justifyContent: "space-between", flexWrap: { xs: "wrap", md: "nowrap" }, py: { xs: 1.5, md: 0 } }}>
          
          <Stack direction="row" alignItems="center" sx={{ width: { xs: "100%", md: "auto" }, justifyContent: "space-between", mb: { xs: 1, md: 0 } }}>
            <Stack direction="row" alignItems="center">
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1, display: { md: "none" } }}
              >
                <MenuIcon />
              </IconButton>

              {/* Styled Tech Logo */}
              <Stack
                direction="row"
                alignItems="center"
                component={Link}
                to="/"
                spacing={1}
                sx={{
                  textDecoration: "none",
                  "&:hover .logo-icon": {
                    transform: "rotate(12deg) scale(1.08)",
                  }
                }}
              >
                <Devices
                  className="logo-icon"
                  sx={{
                    fontSize: 28,
                    color: "#38bdf8",
                    transition: "transform 0.2s ease-in-out",
                  }}
                />
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontWeight: 900,
                    fontSize: "1.45rem",
                    letterSpacing: "-0.6px",
                    color: "#ffffff",
                    fontFamily: "'Outfit', 'Inter', sans-serif"
                  }}
                >
                  Gadget<span style={{ color: "#38bdf8", fontWeight: 400 }}>World</span>
                </Typography>
              </Stack>
            </Stack>
          </Stack>

          {/* Category + Search bar */}
          <Box
            sx={{
              position: "relative",
              borderRadius: 1.5,
              backgroundColor: "#ffffff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              marginRight: { xs: 0, sm: 2 },
              marginLeft: { xs: 0, sm: 2 },
              width: "100%",
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              maxWidth: 550,
            }}
          >
            <Select
              value={searchCat}
              onChange={(e) => setSearchCat(e.target.value)}
              variant="standard"
              disableUnderline
              sx={{
                color: "#0f172a",
                fontSize: "0.8rem",
                fontWeight: 700,
                backgroundColor: "#f1f5f9",
                height: 38,
                px: 1.5,
                borderTopLeftRadius: 6,
                borderBottomLeftRadius: 6,
                "& .MuiSelect-select": {
                  py: 1,
                  display: "flex",
                  alignItems: "center"
                },
                "& .MuiSelect-icon": { color: "#0f172a" }
              }}
            >
              <MenuItem value="All">All Categories</MenuItem>
              <MenuItem value="Laptops">Laptops</MenuItem>
              <MenuItem value="Smartphones">Mobiles</MenuItem>
              <MenuItem value="Audio">Audio</MenuItem>
            </Select>

            <InputBase
              placeholder="Search accessories, smartphones..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onKeyDown={handleSearchSubmit}
              inputProps={{ "aria-label": "search" }}
              sx={{
                color: "#0f172a",
                flexGrow: 1,
                px: 1.5,
                "& .MuiInputBase-input": {
                  color: "#0f172a",
                }
              }}
            />

            <Box
              onClick={executeSearch}
              sx={{
                width: 48,
                height: 38,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                backgroundColor: "#38bdf8",
                color: "#0f172a",
                borderTopRightRadius: 6,
                borderBottomRightRadius: 6,
                "&:hover": {
                  backgroundColor: "#0ea5e9"
                }
              }}
            >
              <SearchIcon />
            </Box>
          </Box>

          {/* Right side utilities */}
          <Box sx={{ display: "flex", alignItems: "center", width: { xs: "100%", md: "auto" }, justifyContent: { xs: "space-around", md: "flex-end" }, mt: { xs: 1, md: 0 } }}>
            
            {/* Lang switcher */}
            <Button
              color="inherit"
              startIcon={<Language sx={{ fontSize: 18 }} />}
              sx={{ textTransform: "none", fontWeight: 700, display: { xs: "none", lg: "flex" }, mr: 1 }}
            >
              EN
            </Button>

            {/* Wishlist */}
            <IconButton
              color="inherit"
              component={Link}
              to="/wishlist"
              title="Wishlist"
              sx={{ mx: 0.5 }}
            >
              <Badge badgeContent={wishlistCount} color="error">
                <Favorite />
              </Badge>
            </IconButton>

            {/* Cart with dynamic total price */}
            <Stack
              direction="row"
              alignItems="center"
              component={Link}
              to="/cart"
              sx={{
                textDecoration: "none",
                color: "inherit",
                cursor: "pointer",
                p: 0.5,
                borderRadius: 1.5,
                "&:hover": { backgroundColor: "rgba(255,255,255,0.08)" }
              }}
            >
              <IconButton color="inherit" sx={{ p: 0.5 }}>
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCart />
                </Badge>
              </IconButton>
              <Box sx={{ ml: 1, display: { xs: "none", sm: "block" }, textAlign: "left" }}>
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)", display: "block", fontSize: "0.65rem", lineHeight: 1 }}>
                  Cart Total
                </Typography>
                <Typography variant="body2" fontWeight={800} sx={{ color: "#ffffff", fontSize: "0.85rem", lineHeight: 1.1 }}>
                  {formatPrice(cartTotal)}
                </Typography>
              </Box>
            </Stack>

            {/* Account controls */}
            {currentUser ? (
              <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
                <Button
                  color="inherit"
                  onClick={handleProfileMenuOpen}
                  startIcon={<AccountCircle />}
                  sx={{ textTransform: "none", fontWeight: 700 }}
                >
                  {currentUser.name.split(" ")[0]}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  id="user-profile-menu"
                  keepMounted
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  open={isMenuOpen}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={() => { handleMenuClose(); navigate("/profile"); }}>Profile</MenuItem>
                  <MenuItem onClick={() => { handleMenuClose(); navigate("/orders"); }}>My Orders</MenuItem>
                  {currentUser.role === "Admin" && (
                    <MenuItem onClick={() => { handleMenuClose(); navigate("/admin"); }}>Admin Panel</MenuItem>
                  )}
                  <MenuItem onClick={handleLogoutClick}>Logout</MenuItem>
                </Menu>
              </Box>
            ) : (
              <Box sx={{ display: "flex", ml: 2 }}>
                <Button
                  color="inherit"
                  component={Link}
                  to="/login"
                  sx={{ fontWeight: 700, textTransform: "none", mx: 0.5 }}
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  component={Link}
                  to="/signup"
                  sx={{
                    backgroundColor: "#ffffff",
                    color: "primary.main",
                    fontWeight: 800,
                    textTransform: "none",
                    mx: 0.5,
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.9)",
                    },
                  }}
                >
                  Signup
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* SUB-NAVBAR QUICK LINKS STRIP (Clean Page Navigation) */}
      <Box
        sx={{
          backgroundColor: "#1e293b",
          color: "#ffffff",
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          px: 3,
          py: 0.8,
          borderTop: "1px solid rgba(255, 255, 255, 0.15)",
          overflowX: "auto"
        }}
      >
        <Stack direction="row" spacing={3} alignItems="center">
          <Link to="/" style={{ color: "#ffffff", textDecoration: "none", fontSize: "0.85rem", fontWeight: 700 }}>
            Home
          </Link>
          <Link to="/products" style={{ color: "rgba(255,255,255,0.9)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 700 }}>
            Products
          </Link>
          <Link to="/about" style={{ color: "rgba(255,255,255,0.9)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 700 }}>
            About Us
          </Link>
          <Link to="/faq" style={{ color: "rgba(255,255,255,0.9)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 700 }}>
            FAQs
          </Link>
          <Link to="/contact" style={{ color: "rgba(255,255,255,0.9)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 700 }}>
            Contact
          </Link>
          {currentUser && currentUser.role === "Admin" && (
            <Link to="/admin" style={{ color: "#38bdf8", textDecoration: "none", fontSize: "0.85rem", fontWeight: 800 }}>
              Admin Panel
            </Link>
          )}
          <Link to="/terms" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }}>
            Terms & Conditions
          </Link>
          <Link to="/privacy" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }}>
            Privacy Policy
          </Link>
        </Stack>
      </Box>



      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 250 },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Navbar;
