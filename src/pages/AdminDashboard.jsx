import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Grid, Paper, Typography, Card, CardContent, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, TextField, Dialog, DialogTitle,
  DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel, Chip,
  IconButton, List, ListItem, ListItemText, Drawer, Divider, Alert, Stack, CircularProgress, Avatar
} from "@mui/material";
import {
  Dashboard, ShoppingBag, Folder, ShoppingCart, People, CardMembership,
  Add, Edit, Delete, Block, CheckCircle, Warning, Category, Close, Refresh
} from "@mui/icons-material";
import { getAdminStats, getProducts, createProduct, updateProduct, deleteProduct } from "../utils/products";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../utils/categories";
import { getAllOrders, updateOrderStatus } from "../utils/orders";
import { getAllUsers, updateUserStatus, updateUserRole, deleteUser } from "../utils/auth";
import { getCoupons, createCoupon, deleteCoupon } from "../utils/coupons";
import { formatPrice } from "../utils/currency";

const DRAWER_WIDTH = 260;

const AdminDashboard = ({ currentUser }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  // Redirect if not admin
  useEffect(() => {
    if (!currentUser || currentUser.role !== "Admin") {
      navigate("/");
    }
  }, [currentUser, navigate]);

  // General Loading & Error States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Data States
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [coupons, setCoupons] = useState([]);

  // Form Modals states
  const [productDialog, setProductDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [categoryDialog, setCategoryDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [couponDialog, setCouponDialog] = useState(false);

  // Form Fields State
  const [productForm, setProductForm] = useState({
    name: "", brand: "", description: "", category: "", price: "", discount: "", stock: "",
    images: "", isFeatured: false, isTrending: false, isNewArrival: false, status: "Active"
  });
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "", isActive: true });
  const [couponForm, setCouponForm] = useState({ code: "", discount: "", expiryDate: "", usageLimit: 100 });

  // Load dashboard stats
  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await getAdminStats();
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load specific tab data
  useEffect(() => {
    if (!currentUser || currentUser.role !== "Admin") return;
    setError("");
    setSuccess("");

    const loadData = async () => {
      try {
        setLoading(true);
        if (activeTab === "dashboard") {
          await loadStats();
        } else if (activeTab === "products") {
          const res = await getProducts({ limit: 500, isAdmin: true });
          setProducts(res.products || []);
          const cats = await getCategories(true);
          setCategories(cats);
        } else if (activeTab === "categories") {
          const cats = await getCategories(true);
          setCategories(cats);
        } else if (activeTab === "orders") {
          const res = await getAllOrders();
          setOrders(res);
        } else if (activeTab === "users") {
          const res = await getAllUsers();
          setUsers(res);
        } else if (activeTab === "coupons") {
          const res = await getCoupons();
          setCoupons(res);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [activeTab]);

  // Product CRUD Handlers
  const handleOpenProductDialog = (prod = null) => {
    if (prod) {
      setEditingProduct(prod);
      setProductForm({
        name: prod.name,
        brand: prod.brand,
        description: prod.description,
        category: prod.category,
        price: prod.price,
        discount: prod.discount,
        stock: prod.stock,
        images: prod.images?.join(", ") || "",
        isFeatured: prod.isFeatured || false,
        isTrending: prod.isTrending || false,
        isNewArrival: prod.isNewArrival || false,
        status: prod.status || "Active"
      });
    } else {
      setEditingProduct(null);
      setProductForm({
        name: "", brand: "", description: "", category: "", price: "", discount: "0", stock: "",
        images: "", isFeatured: false, isTrending: false, isNewArrival: false, status: "Active"
      });
    }
    setProductDialog(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        discount: Number(productForm.discount),
        stock: Number(productForm.stock),
        images: productForm.images ? productForm.images.split(",").map(i => i.trim()) : []
      };

      if (editingProduct) {
        await updateProduct(editingProduct._id, payload);
        setSuccess("Product updated successfully!");
      } else {
        await createProduct(payload);
        setSuccess("Product created successfully!");
      }
      setProductDialog(false);
      // Reload product tab
      const res = await getProducts({ limit: 500, isAdmin: true });
      setProducts(res.products || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      setSuccess("Product deleted successfully!");
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Category CRUD Handlers
  const handleOpenCategoryDialog = (cat = null) => {
    if (cat) {
      setEditingCategory(cat);
      setCategoryForm({ name: cat.name, description: cat.description, isActive: cat.isActive });
    } else {
      setEditingCategory(null);
      setCategoryForm({ name: "", description: "", isActive: true });
    }
    setCategoryDialog(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await updateCategory(editingCategory._id, categoryForm);
        setSuccess("Category updated successfully!");
      } else {
        await createCategory(categoryForm);
        setSuccess("Category created successfully!");
      }
      setCategoryDialog(false);
      const cats = await getCategories(true);
      setCategories(cats);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await deleteCategory(id);
      setSuccess("Category deleted successfully!");
      setCategories(categories.filter(c => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Order Management Handlers
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setSuccess("Order status updated successfully!");
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      setError(err.message);
    }
  };

  // User Control Handlers
  const handleToggleUserBlock = async (user) => {
    const nextStatus = user.status === "Active" ? "Blocked" : "Active";
    try {
      await updateUserStatus(user._id, nextStatus);
      setSuccess(`User has been ${nextStatus === "Blocked" ? "blocked" : "unblocked"}!`);
      setUsers(users.map(u => u._id === user._id ? { ...u, status: nextStatus } : u));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleUserRole = async (user) => {
    const nextRole = user.role === "Admin" ? "Customer" : "Admin";
    try {
      await updateUserRole(user._id, nextRole);
      setSuccess(`User role set to ${nextRole}`);
      setUsers(users.map(u => u._id === user._id ? { ...u, role: nextRole } : u));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      setSuccess("User deleted successfully!");
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Coupon Handlers
  const handleSaveCoupon = async (e) => {
    e.preventDefault();
    try {
      await createCoupon(couponForm);
      setSuccess("Coupon created successfully!");
      setCouponDialog(false);
      const res = await getCoupons();
      setCoupons(res);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;
    try {
      await deleteCoupon(id);
      setSuccess("Coupon removed!");
      setCoupons(coupons.filter(c => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (!currentUser || currentUser.role !== "Admin") return null;

  return (
    <Box sx={{ display: "flex", minHeight: "90vh", backgroundColor: "#f8fafc" }}>
      {/* Sidebar Navigation */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            position: "relative",
            backgroundColor: "#0f172a",
            color: "#ffffff",
          },
        }}
      >
        <Box sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="h6" fontWeight={800} color="#38bdf8">
            Admin Panel
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            {currentUser.name}
          </Typography>
        </Box>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <List>
          {[
            { id: "dashboard", text: "Dashboard", icon: <Dashboard /> },
            { id: "products", text: "Products", icon: <ShoppingBag /> },
            { id: "categories", text: "Categories", icon: <Folder /> },
            { id: "orders", text: "Orders", icon: <ShoppingCart /> },
            { id: "users", text: "Users", icon: <People /> },
            { id: "coupons", text: "Coupons", icon: <CardMembership /> },
          ].map((item) => (
            <ListItem
              button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              selected={activeTab === item.id}
              sx={{
                py: 1.5,
                px: 3,
                color: activeTab === item.id ? "#38bdf8" : "rgba(255,255,255,0.7)",
                backgroundColor: activeTab === item.id ? "rgba(56,189,248,0.08)" : "transparent",
                borderLeft: activeTab === item.id ? "4px solid #38bdf8" : "none",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.05)",
                  color: "#ffffff"
                }
              }}
            >
              <Box sx={{ mr: 2, display: "flex", alignItems: "center" }}>{item.icon}</Box>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Panel Content Area */}
      <Box sx={{ flexGrow: 1, p: 4, overflowX: "hidden" }}>
        {/* Status Messages */}
        {error && (
          <Alert severity="error" onClose={() => setError("")} sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" onClose={() => setSuccess("")} sx={{ mb: 3, borderRadius: 2 }}>
            {success}
          </Alert>
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress color="primary" />
          </Box>
        )}

        {/* 1. Dashboard View */}
        {activeTab === "dashboard" && stats && (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Typography variant="h4" fontWeight={800} color="#0f172a">
                Dashboard Overview
              </Typography>
              <IconButton onClick={loadStats} color="primary">
                <Refresh />
              </IconButton>
            </Stack>

            {/* Metrics cards grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {[
                { title: "Total Revenue", val: formatPrice(stats.totalRevenue || 0), col: "#0ea5e9", icon: <ShoppingCart /> },
                { title: "Orders Placed", val: stats.totalOrders, col: "#22c55e", icon: <ShoppingCart /> },
                { title: "Active Customers", val: stats.totalUsers, col: "#6366f1", icon: <People /> },
                { title: "Products Listed", val: stats.totalProducts, col: "#ec4899", icon: <ShoppingBag /> },
              ].map((c, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Card sx={{ border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                    <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                          {c.title}
                        </Typography>
                        <Typography variant="h4" fontWeight={950} color="#0f172a" sx={{ mt: 1 }}>
                          {c.val}
                        </Typography>
                      </Box>
                      <Box sx={{ p: 2, borderRadius: 3, backgroundColor: `${c.col}12`, color: c.col, display: "flex" }}>
                        {c.icon}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Inventory Status alerts */}
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, border: "1px solid rgba(0,0,0,0.06)" }}>
                  <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ mb: 2 }}>
                    Inventory Status
                  </Typography>
                  <Stack spacing={2}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", p: 2, borderRadius: 2, backgroundColor: "#fef2f2" }}>
                      <Stack direction="row" alignItems="center" spacing={1.5} color="#ef4444">
                        <Warning />
                        <Typography fontWeight={700}>Out of Stock Products</Typography>
                      </Stack>
                      <Typography fontWeight={900} color="#ef4444">{stats.inventory?.outOfStock}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", p: 2, borderRadius: 2, backgroundColor: "#fffbeb" }}>
                      <Stack direction="row" alignItems="center" spacing={1.5} color="#f59e0b">
                        <Warning />
                        <Typography fontWeight={700}>Low Stock (5 or less)</Typography>
                      </Stack>
                      <Typography fontWeight={900} color="#f59e0b">{stats.inventory?.lowStock}</Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>

              {/* Order Status metrics */}
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, border: "1px solid rgba(0,0,0,0.06)" }}>
                  <Typography variant="h6" fontWeight={800} color="#0f172a" sx={{ mb: 2 }}>
                    Order Status Breakdown
                  </Typography>
                  <Grid container spacing={2}>
                    {[
                      { label: "Pending", val: stats.ordersStatus?.pending, col: "warning" },
                      { label: "Processing", val: stats.ordersStatus?.processing, col: "info" },
                      { label: "Shipped", val: stats.ordersStatus?.shipped, col: "secondary" },
                      { label: "Delivered", val: stats.ordersStatus?.delivered, col: "success" },
                      { label: "Cancelled", val: stats.ordersStatus?.cancelled, col: "error" },
                    ].map((st, i) => (
                      <Grid item xs={6} key={i}>
                        <Box sx={{ p: 2, textAlign: "center", border: "1px solid #f1f5f9", borderRadius: 2 }}>
                          <Typography variant="caption" color="text.secondary" fontWeight={750}>{st.label}</Typography>
                          <Typography variant="h5" fontWeight={900} color="text.primary" sx={{ mt: 0.5 }}>{st.val}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* 2. Products Tab */}
        {activeTab === "products" && (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Typography variant="h4" fontWeight={800} color="#0f172a">
                Manage Products
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpenProductDialog()}
                sx={{ borderRadius: 2 }}
              >
                Add Product
              </Button>
            </Stack>

            <TableContainer component={Paper} sx={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Image</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Product Name</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Brand</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Stock</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Rating</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p._id} hover>
                      <TableCell>
                        <Avatar
                          src={p.images?.[0]}
                          alt={p.name}
                          variant="rounded"
                          sx={{ width: 44, height: 44, borderRadius: 2, border: "1px solid #e2e8f0" }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>{p.name}</TableCell>
                      <TableCell>{p.brand}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell>{formatPrice(p.price || 0)}</TableCell>
                      <TableCell>
                        <Chip
                          label={p.stock === 0 ? "Out of Stock" : p.stock}
                          color={p.stock === 0 ? "error" : p.stock <= 5 ? "warning" : "default"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#f59e0b" }}>
                        {p.ratings?.average ? `${p.ratings.average.toFixed(1)} ★` : "4.5 ★"}
                      </TableCell>
                      <TableCell>
                        <IconButton color="primary" onClick={() => handleOpenProductDialog(p)}>
                          <Edit />
                        </IconButton>
                        <IconButton color="error" onClick={() => handleDeleteProduct(p._id)}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* 3. Categories Tab */}
        {activeTab === "categories" && (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Typography variant="h4" fontWeight={800} color="#0f172a">
                Categories
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpenCategoryDialog()}
                sx={{ borderRadius: 2 }}
              >
                Add Category
              </Button>
            </Stack>

            <TableContainer component={Paper} sx={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Category Name</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categories.map((c) => (
                    <TableRow key={c._id} hover>
                      <TableCell sx={{ fontWeight: 700 }}>{c.name}</TableCell>
                      <TableCell>{c.description || "N/A"}</TableCell>
                      <TableCell>
                        <Chip
                          label={c.isActive ? "Active" : "Disabled"}
                          color={c.isActive ? "success" : "default"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton color="primary" onClick={() => handleOpenCategoryDialog(c)}>
                          <Edit />
                        </IconButton>
                        <IconButton color="error" onClick={() => handleDeleteCategory(c._id)}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* 4. Orders Tab */}
        {activeTab === "orders" && (
          <Box>
            <Typography variant="h4" fontWeight={800} color="#0f172a" sx={{ mb: 4 }}>
              Customer Orders
            </Typography>

            <TableContainer component={Paper} sx={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Order ID</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Total Price</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Payment Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Order Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o._id} hover>
                      <TableCell sx={{ fontWeight: 700 }}>{o._id.substring(18).toUpperCase()}</TableCell>
                      <TableCell>{o.user?.name || "Deleted User"}</TableCell>
                      <TableCell>{formatPrice(o.totalPrice || 0)}</TableCell>
                      <TableCell>
                        <Chip
                          label={o.isPaid ? "Paid" : "Pending Payment"}
                          color={o.isPaid ? "success" : "warning"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={o.status}
                          color={
                            o.status === "Delivered" ? "success" :
                            o.status === "Shipped" ? "secondary" :
                            o.status === "Cancelled" ? "error" : "warning"
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{new Date(o.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <FormControl size="small" sx={{ minWidth: 140 }}>
                          <Select
                            value={o.status}
                            onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                          >
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Processing">Processing</MenuItem>
                            <MenuItem value="Shipped">Shipped</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                          </Select>
                        </FormControl>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* 5. Users Management Tab */}
        {activeTab === "users" && (
          <Box>
            <Typography variant="h4" fontWeight={800} color="#0f172a" sx={{ mb: 4 }}>
              User Accounts
            </Typography>

            <TableContainer component={Paper} sx={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Mobile</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id} hover>
                      <TableCell sx={{ fontWeight: 700 }}>{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{u.mobile}</TableCell>
                      <TableCell>
                        <Chip
                          label={u.role}
                          color={u.role === "Admin" ? "primary" : "default"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={u.status}
                          color={u.status === "Active" ? "success" : "error"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          color="warning"
                          onClick={() => handleToggleUserBlock(u)}
                          sx={{ mr: 1 }}
                        >
                          {u.status === "Active" ? "Block" : "Unblock"}
                        </Button>
                        <Button
                          size="small"
                          onClick={() => handleToggleUserRole(u)}
                          sx={{ mr: 1 }}
                        >
                          {u.role === "Admin" ? "Make Customer" : "Make Admin"}
                        </Button>
                        <IconButton color="error" onClick={() => handleDeleteUser(u._id)}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* 6. Coupons Tab */}
        {activeTab === "coupons" && (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Typography variant="h4" fontWeight={800} color="#0f172a">
                Discount Coupons
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setCouponDialog(true)}
                sx={{ borderRadius: 2 }}
              >
                Create Coupon
              </Button>
            </Stack>

            <TableContainer component={Paper} sx={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Code</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Discount (%)</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Expiry Date</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Usage Limit</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Used Count</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {coupons.map((c) => {
                    const expired = new Date() > new Date(c.expiryDate);
                    return (
                      <TableRow key={c._id} hover>
                        <TableCell sx={{ fontWeight: 900, color: "primary.main" }}>{c.code}</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>{c.discount}%</TableCell>
                        <TableCell>{new Date(c.expiryDate).toLocaleDateString()}</TableCell>
                        <TableCell>{c.usageLimit}</TableCell>
                        <TableCell>{c.usedCount}</TableCell>
                        <TableCell>
                          <Chip
                            label={expired ? "Expired" : "Active"}
                            color={expired ? "error" : "success"}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton color="error" onClick={() => handleDeleteCoupon(c._id)}>
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>

      {/* --- Dialog Modals --- */}

      {/* 1. Add/Edit Product Dialog */}
      <Dialog open={productDialog} onClose={() => setProductDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
        <Box component="form" onSubmit={handleSaveProduct}>
          <DialogContent>
            <Stack spacing={2}>
              <TextField
                label="Product Name"
                value={productForm.name}
                onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                required
                fullWidth
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Brand"
                    value={productForm.brand}
                    onChange={e => setProductForm({ ...productForm, brand: e.target.value })}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      label="Category"
                      value={productForm.category}
                      onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                    >
                      {categories.map(c => (
                        <MenuItem key={c._id} value={c.name}>{c.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
              <TextField
                label="Description"
                multiline
                rows={3}
                value={productForm.description}
                onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                required
                fullWidth
              />
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <TextField
                    label="Price (₹)"
                    type="number"
                    value={productForm.price}
                    onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Discount (%)"
                    type="number"
                    value={productForm.discount}
                    onChange={e => setProductForm({ ...productForm, discount: e.target.value })}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Stock"
                    type="number"
                    value={productForm.stock}
                    onChange={e => setProductForm({ ...productForm, stock: e.target.value })}
                    required
                    fullWidth
                  />
                </Grid>
              </Grid>
              <TextField
                label="Image URLs (Comma separated)"
                placeholder="https://image1.jpg, https://image2.jpg"
                value={productForm.images}
                onChange={e => setProductForm({ ...productForm, images: e.target.value })}
                fullWidth
              />
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      label="Status"
                      value={productForm.status}
                      onChange={e => setProductForm({ ...productForm, status: e.target.value })}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={8} sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Chip
                    label="Featured"
                    color={productForm.isFeatured ? "primary" : "default"}
                    onClick={() => setProductForm({ ...productForm, isFeatured: !productForm.isFeatured })}
                  />
                  <Chip
                    label="Trending"
                    color={productForm.isTrending ? "primary" : "default"}
                    onClick={() => setProductForm({ ...productForm, isTrending: !productForm.isTrending })}
                  />
                  <Chip
                    label="New Arrival"
                    color={productForm.isNewArrival ? "primary" : "default"}
                    onClick={() => setProductForm({ ...productForm, isNewArrival: !productForm.isNewArrival })}
                  />
                </Grid>
              </Grid>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setProductDialog(false)}>Cancel</Button>
            <Button variant="contained" type="submit">Save</Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* 2. Add/Edit Category Dialog */}
      <Dialog open={categoryDialog} onClose={() => setCategoryDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{editingCategory ? "Edit Category" : "Add Category"}</DialogTitle>
        <Box component="form" onSubmit={handleSaveCategory}>
          <DialogContent>
            <Stack spacing={2.5}>
              <TextField
                label="Category Name"
                value={categoryForm.name}
                onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Description"
                multiline
                rows={2}
                value={categoryForm.description}
                onChange={e => setCategoryForm({ ...categoryForm, description: e.target.value })}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  label="Status"
                  value={categoryForm.isActive}
                  onChange={e => setCategoryForm({ ...categoryForm, isActive: e.target.value })}
                >
                  <MenuItem value={true}>Active</MenuItem>
                  <MenuItem value={false}>Disabled</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setCategoryDialog(false)}>Cancel</Button>
            <Button variant="contained" type="submit">Save</Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* 3. Add Coupon Dialog */}
      <Dialog open={couponDialog} onClose={() => setCouponDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Create Discount Coupon</DialogTitle>
        <Box component="form" onSubmit={handleSaveCoupon}>
          <DialogContent>
            <Stack spacing={2.5}>
              <TextField
                label="Coupon Code"
                placeholder="SUMMER20"
                value={couponForm.code}
                onChange={e => setCouponForm({ ...couponForm, code: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Discount (%)"
                type="number"
                value={couponForm.discount}
                onChange={e => setCouponForm({ ...couponForm, discount: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Expiry Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={couponForm.expiryDate}
                onChange={e => setCouponForm({ ...couponForm, expiryDate: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Usage Limit"
                type="number"
                value={couponForm.usageLimit}
                onChange={e => setCouponForm({ ...couponForm, usageLimit: e.target.value })}
                required
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setCouponDialog(false)}>Cancel</Button>
            <Button variant="contained" type="submit">Create</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;
