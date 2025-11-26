import axiosClient from "../config/axiosClient";

// Get all discussions for a listing
export const getDiscussions = async (listingId) => {
  try {
    const response = await axiosClient.get(`/discussions/${listingId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Add a new discussion message
export const addDiscussion = async (listingId, message) => {
  try {
    const response = await axiosClient.post(`/discussions/${listingId}`, { message });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
