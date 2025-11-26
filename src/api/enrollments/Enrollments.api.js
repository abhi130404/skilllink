import AxiosAPI from "../config/AxiosAPI";

// Enroll in a listing
export const enrollInListing = async (data) => {
  try {
    const response = await AxiosAPI.post(`/enrollments`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Get all enrollments for the current user
// export const getUserEnrollments = async () => {
//   try {
//     const response = await AxiosAPI.get(`/enrollments`);
//     return response.data;
//   } catch (error) {
//     throw error.response?.data || error;
//   }
// };
export const getUserEnrollments = async (
  from = 0,
  size = 20,
  instructorId,
  userId,
  searchText = "",
  isDeleted = undefined
) => {
  try {
    const params = {
      from,
      size,
    };

    // Add searchText ONLY if not empty
    if (searchText) {
      params.searchText = searchText;
    }
    if(instructorId){
      params.instructorId=instructorId;
    }
    if(userId){
      params.userId=userId;
    }
    // Add isDeleted ONLY if true or false (not undefined)
    if (isDeleted !== undefined || isDeleted!=="") {
      params.isDeleted = isDeleted;
    }

    const response = await AxiosAPI.get("/enrollments", { params });
    return response.data;

  } catch (error) {
    throw error.response?.data || error;
  }
};

// Update progress for an enrollment
export const updateProgress = async (enrollmentId, data) => {
  try {
    const response = await AxiosAPI.put(`/enrollments/${enrollmentId}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// ✅ Cancel an enrollment
export const cancelEnrollment = async (enrollmentId) => {
  try {
    const response = await AxiosAPI.delete(`/enrollments/${enrollmentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
