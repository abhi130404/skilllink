import AxiosAPI from "../config/AxiosAPI";

// --- Get all listings ---

// const auditData = await getCollectionAuditTrail(
//   "Listing", 
//   "507f1f77bcf86cd799439011", 
//   {
//     page: 1,
//     limit: 20,
//     action: "update",
//     startDate: "2024-01-01",
//     endDate: "2024-12-31"
//   }
// );

export const getCollectionAuditTrail = async (collectionName, id, queryParams = {}) => {
  try {
    const response = await AxiosAPI.get(`/audittrail/${collectionName}/${id}`, {
      params: queryParams
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};