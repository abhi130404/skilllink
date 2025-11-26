import axios from "axios";
import { ApiConstants } from "../config/ApiConstants";

// Upload Single File
export const uploadSingleFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(`${ApiConstants.BASE_URL}/fileupload/single`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    
    return response.data; // Return only the data part
};

// Upload Multiple Files
export const uploadMultipleFiles = async (files) => {
    const formData = new FormData();
    files.forEach(f => formData.append("files", f));

    const response = await axios.post(`${ApiConstants.BASE_URL}/multiple`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    
    return response.data; // Return only the data part
};