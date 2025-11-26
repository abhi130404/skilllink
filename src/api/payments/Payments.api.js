import AxiosAPI from "../config/AxiosAPI";

// Create a new payment session
export const createPayment = async (listingId, data) => {
  try {
    const response = await AxiosAPI.post(`/payments/${listingId}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Verify payment after callback
export const verifyPayment = async (paymentId, data) => {
  try {
    const response = await AxiosAPI.post(`/payments/verify/${paymentId}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
