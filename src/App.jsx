import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box, Snackbar, Alert, Button } from "@mui/material";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";

// Theme configuration — Premium Blue + White Palette
import AdminDashboard from "./pages/AdminDashboard";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1E3A8A",      // Deep Navy Blue
      dark: "#0F172A",      // Dark Slate
      light: "#3B82F6",     // Royal Blue
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#38BDF8",      // Sky Blue
      dark: "#0284C7",
      light: "#BAE6FD",
      contrastText: "#0F172A",
    },
    background: {
      default: "#F8FAFC",   // Clean Slate 50 background
      paper: "#FFFFFF",     // White Card paper
    },
    text: {
      primary: "#0F172A",   // Slate 900
      secondary: "#475569", // Slate 600
    },
    divider: "#E2E8F0",
    error: { main: "#EF4444" },
    warning: { main: "#F59E0B" },
    success: { main: "#10B981" },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Arial', sans-serif",
    h1: { fontWeight: 900 },
    h2: { fontWeight: 900 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          transition: "all 0.25s ease",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(30,58,138,0.15)",
          },
          "&.MuiButton-containedPrimary": {
            background: "linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)",
            "&:hover": {
              background: "linear-gradient(135deg, #3B82F6 0%, #1E3A8A 100%)",
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          border: "1px solid #E2E8F0",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 10px 30px rgba(30,58,138,0.08)",
          }
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: "#FFFFFF",
          backgroundImage: "none",
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          backgroundColor: "#F8FAFC",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: "#E2E8F0",
        },
        root: {
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3B82F6",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#1E3A8A",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});

function App() {
  // 1. Current User State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser")) || null;
    } catch {
      return null;
    }
  });

  // 2. Cart State
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  // 3. Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
      return [];
    }
  });

  // 4. Global notifications for login check
  const [loginAlertOpen, setLoginAlertOpen] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Auth Handlers
  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    localStorage.removeItem("currentUser");
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");
  };

  // Cart Operations
  const handleAddToCart = (product, quantity = 1) => {
    if (!currentUser) {
      setLoginAlertOpen(true);
      return;
    }

    setCart((prev) => {
      const productId = product._id || product.id;
      const existing = prev.find((item) => (item._id || item.id) === productId);
      if (existing) {
        return prev.map((item) =>
          (item._id || item.id) === productId ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId, quantity) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => (item._id || item.id) !== productId);
      }
      return prev.map((item) =>
        (item._id || item.id) === productId ? { ...item, quantity } : item
      );
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => (item._id || item.id) !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const handleToggleWishlist = (product) => {
    if (!currentUser) {
      setLoginAlertOpen(true);
      return;
    }

    setWishlist((prev) => {
      const productId = product._id || product.id;
      const exists = prev.some((item) => (item._id || item.id) === productId);
      if (exists) {
        return prev.filter((item) => (item._id || item.id) !== productId);
      } else {
        return [...prev, product];
      }
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          {/* Header Navigation */}
          <Navbar
            cart={cart}
            wishlist={wishlist}
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          {/* Core Routes mapping */}
          <Box sx={{ flexGrow: 1 }}>
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    wishlist={wishlist}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                  />
                }
              />
              <Route
                path="/products"
                element={
                  <Products
                    wishlist={wishlist}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                  />
                }
              />
              <Route
                path="/product/:id"
                element={
                  <ProductDetails
                    wishlist={wishlist}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                    currentUser={currentUser}
                  />
                }
              />
              <Route
                path="/login"
                element={<Login currentUser={currentUser} onLogin={handleLogin} />}
              />
              <Route
                path="/signup"
                element={<Signup currentUser={currentUser} />}
              />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />

              {/* Private Protected Routes */}
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart
                      cart={cart}
                      updateCartQuantity={handleUpdateCartQuantity}
                      removeFromCart={handleRemoveFromCart}
                      wishlist={wishlist}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Checkout
                      cart={cart}
                      clearCart={handleClearCart}
                      currentUser={currentUser}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/order-success"
                element={
                  <ProtectedRoute>
                    <OrderSuccess />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Orders currentUser={currentUser} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/wishlist"
                element={
                  <ProtectedRoute>
                    <Wishlist
                      wishlist={wishlist}
                      onToggleWishlist={handleToggleWishlist}
                      onAddToCart={handleAddToCart}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile currentUser={currentUser} onLogout={handleLogout} />
                  </ProtectedRoute>
                }
              />

              {/* Admin Panel Route */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard currentUser={currentUser} />
                  </ProtectedRoute>
                }
              />

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Box>

          {/* Footer Component */}
          <Footer />
        </Box>

        {/* Global Login Check Handler Snackbar */}
        <Snackbar
          open={loginAlertOpen}
          autoHideDuration={4000}
          onClose={() => setLoginAlertOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="warning"
            onClose={() => setLoginAlertOpen(false)}
            sx={{ width: "100%", borderRadius: 2 }}
            action={
              <Button
                color="inherit"
                size="small"
                href="/login"
                sx={{ fontWeight: 800, textTransform: "uppercase" }}
              >
                Login
              </Button>
            }
          >
            Please login to continue.
          </Alert>
        </Snackbar>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;