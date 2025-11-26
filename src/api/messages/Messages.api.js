import AxiosAPI from "../config/AxiosAPI";

// Fetch chat messages between current user and receiver
export const getMessages = async (receiverId) => {
  try {
    const response = await AxiosAPI.get(`/messages/${receiverId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Send a new message
export const sendMessage = async (data) => {
  try {
    const response = await AxiosAPI.post("/messages", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
