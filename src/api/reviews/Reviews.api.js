import AxiosAPI from "../config/AxiosAPI";

// Add a review for a listing
export const addReview = async (listingId, data) => {
  try {
    const response = await AxiosAPI.post(`/reviews/${listingId}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Get all reviews for a listing
export const getReviews = async (listingId) => {
  try {
    const response = await AxiosAPI.get(`/reviews/${listingId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
