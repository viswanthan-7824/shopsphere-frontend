import API from "./api";

// Fetch orders for the logged-in customer
export const getUserOrders = async () => {
  try {
    const response = await API.get("/orders/myorders");
    return response.data.orders || [];
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch your orders");
  }
};

// Create a new order
export const createOrder = async (orderData) => {
  try {
    const response = await API.post("/orders", orderData);
    return response.data.order;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create order");
  }
};

// Fetch order details by ID
export const getOrderById = async (id) => {
  try {
    const response = await API.get(`/orders/${id}`);
    return response.data.order;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch order details");
  }
};

// Admin: Fetch all orders
export const getAllOrders = async () => {
  try {
    const response = await API.get("/orders");
    return response.data.orders || [];
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch all orders");
  }
};

// Admin: Update order shipping/delivery status
export const updateOrderStatus = async (id, status) => {
  try {
    const response = await API.put(`/orders/${id}/status`, { status });
    return response.data.order;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update order status");
  }
};
