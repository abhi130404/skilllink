// utils/axiosToastError.js
import axios from "axios";
import { toast } from "react-toastify";

const AxiosToastError = (error, customMessage = "") => {
  // Default message if no error is passed
  let errorMessage = customMessage || "Something went wrong!";

 
  // If error is an Axios error, extract the message from it
  if (error) {
    if (error.response) {
      // Server responded with a non-2xx status
      errorMessage =
        error.response.data?.message ||
        error.response.statusText ||
        errorMessage;
    } else if (error.request) {
      // No response was received
      errorMessage = "No response from the server. Please try again later.";
    } else {
      // Other errors related to the request
      errorMessage = error.message || errorMessage;
    }
  }

  // Show the error message in a toast notification
  toast.error(errorMessage);
};

export default AxiosToastError;
