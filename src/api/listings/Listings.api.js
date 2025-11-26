import AxiosAPI from "../config/AxiosAPI";

// --- Get all listings ---
export const getAllListingForInstructor = async (
  from = 0,
  size = 20,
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

    // Add isDeleted ONLY if true or false (not undefined)
    if (isDeleted !== undefined || isDeleted!=="") {
      params.isDeleted = isDeleted;
    }

    const response = await AxiosAPI.get("/listings/instructor", { params });
    return response.data;

  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getAllListingForUser = async (
  from = 0,
  size = 20,
  searchText = "",
  isDeleted = undefined,
  listingTypeId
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
     if (listingTypeId) {
      params.listingTypeId = listingTypeId;
    }

    // Add isDeleted ONLY if true or false (not undefined)
    if (isDeleted !== undefined || isDeleted!=="") {
      params.isDeleted = isDeleted;
    }

    const response = await AxiosAPI.get("/listings/user", { params });
    return response.data;

  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Get listing by ID ---
export const getListingById = async (id) => {
  try {
    const response = await AxiosAPI.get(`/listings/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Create new listing ---
export const createListing = async (data) => {
  try {
    const response = await AxiosAPI.post("/listings", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Update existing listing ---
export const updateListing = async (id, data) => {
  try {
    const response = await AxiosAPI.put(`/listings/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// --- Delete listing ---
export const deleteListing = async (id) => {
  try {
    const response = await AxiosAPI.delete(`/listings/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
