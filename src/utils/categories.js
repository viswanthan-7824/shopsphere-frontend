import API from "./api";

// Fetch all categories
export const getCategories = async (isAdmin = false) => {
  try {
    const response = await API.get("/categories", { params: { isAdmin } });
    return response.data.categories || [];
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch categories");
  }
};

// Admin: Create category
export const createCategory = async (categoryData) => {
  try {
    const response = await API.post("/categories", categoryData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create category");
  }
};

// Admin: Update category
export const updateCategory = async (id, categoryData) => {
  try {
    const response = await API.put(`/categories/${id}`, categoryData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update category");
  }
};

// Admin: Delete category
export const deleteCategory = async (id) => {
  try {
    const response = await API.delete(`/categories/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete category");
  }
};
