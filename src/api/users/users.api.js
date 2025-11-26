import AxiosAPI from "../config/AxiosAPI";

// --- Get Current User ---
export const getCurrentUser = async () => {
  try {
    const response = await AxiosAPI.get("/users/currentuser");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Update User Profile ---
export const updateUserProfile = async (id,data) => {
  try {
    const response = await AxiosAPI.put(`/users/updateuser/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Get User by ID ---
// export const getUserById = async (id) => {
//   try {
//     const response = await AxiosAPI.get(`/users/getuserbyid/${id}`);
//     return response.data;
//   } catch (error) {
//     throw error.response?.data || error;
//   }
// };
