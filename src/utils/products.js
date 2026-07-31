import API from "./api";

// Fetch products with search, categories, brands, price filters, rating, sorting & pagination
export const getProducts = async (params = {}) => {
  try {
    const response = await API.get("/products", { params });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch products");
  }
};

// Fetch single product details
export const getProductById = async (id) => {
  try {
    const response = await API.get(`/products/${id}`);
    return response.data.product;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch product details");
  }
};

// Admin: Create product
export const createProduct = async (productData) => {
  try {
    const response = await API.post("/products", productData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create product");
  }
};

// Admin: Update product
export const updateProduct = async (id, productData) => {
  try {
    const response = await API.put(`/products/${id}`, productData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update product");
  }
};

// Admin: Delete product
export const deleteProduct = async (id) => {
  try {
    const response = await API.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete product");
  }
};

// Admin: Fetch dashboard statistics
export const getAdminStats = async () => {
  try {
    const response = await API.get("/products/admin/stats");
    return response.data.stats;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch dashboard statistics");
  }
};
