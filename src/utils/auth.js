import API from "./api";

// Fetch current user from localStorage
export const getCurrentUser = () => {
  try {
    const data = localStorage.getItem("currentUser");
    return data ? JSON.parse(data) : null;
  } catch (error) {
    return null;
  }
};

// Set current user in localStorage
export const setCurrentUserInStorage = (userData) => {
  if (userData) {
    localStorage.setItem("currentUser", JSON.stringify(userData));
  } else {
    localStorage.removeItem("currentUser");
  }
};

// Signup Request
export const registerUser = async (name, email, mobile, password) => {
  try {
    const response = await API.post("/users/signup", { name, email, mobile, password });
    if (response.data && response.data.success) {
      return response.data;
    }
    throw new Error(response.data.message || "Registration failed");
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || "Registration failed");
  }
};

// Login Request
export const loginUser = async (email, password) => {
  try {
    const response = await API.post("/users/login", { email, password });
    if (response.data && response.data.success) {
      const userData = {
        token: response.data.token,
        ...response.data.user,
      };
      setCurrentUserInStorage(userData);
      return userData;
    }
    throw new Error(response.data.message || "Invalid email or password");
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || "Login failed");
  }
};

// Logout helper
export const logoutUser = () => {
  setCurrentUserInStorage(null);
  localStorage.removeItem("cart");
  localStorage.removeItem("wishlist");
};

// Admin: Get all users
export const getAllUsers = async (keyword = "") => {
  try {
    const response = await API.get(`/users?keyword=${keyword}`);
    return response.data.users || [];
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch users");
  }
};

// Admin: Toggle block status
export const updateUserStatus = async (id, status) => {
  try {
    const response = await API.put(`/users/${id}/status`, { status });
    return response.data.user;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update user status");
  }
};

// Admin: Update user role
export const updateUserRole = async (id, role) => {
  try {
    const response = await API.put(`/users/${id}/role`, { role });
    return response.data.user;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update user role");
  }
};

// Admin: Delete user
export const deleteUser = async (id) => {
  try {
    const response = await API.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete user");
  }
};

// Verify email address (Forgot password flow - step 1)
export const verifyEmail = async (email) => {
  try {
    const response = await API.post("/users/verify-email", { email });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Email verification failed");
  }
};

// Reset password (Forgot password flow - step 2)
export const resetPassword = async (email, password) => {
  try {
    const response = await API.post("/users/reset-password", { email, password });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Password reset failed");
  }
};
