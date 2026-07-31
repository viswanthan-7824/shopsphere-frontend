import API from "./api";

// Admin: Fetch all coupons
export const getCoupons = async () => {
  try {
    const response = await API.get("/coupons");
    return response.data.coupons || [];
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch coupons");
  }
};

// Admin: Create coupon
export const createCoupon = async (couponData) => {
  try {
    const response = await API.post("/coupons", couponData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create coupon");
  }
};

// Admin: Delete coupon
export const deleteCoupon = async (id) => {
  try {
    const response = await API.delete(`/coupons/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete coupon");
  }
};

// Apply coupon code during checkout
export const applyCoupon = async (code) => {
  try {
    const response = await API.post("/coupons/apply", { code });
    return response.data.discount; // returns discount value
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to apply coupon");
  }
};
