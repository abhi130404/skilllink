import { useState, useEffect } from "react";
import { auth, googleProvider } from "../../firebase";
import { signInWithPopup, signOut } from "firebase/auth";
import { uploadSingleFile } from "../api/fileUpload/upload";
import { toast } from "react-toastify";

// ✅ Utility: detect mobile
export const isMobile = () => window.innerWidth < 768;

// ✅ Hook: debounce any changing value
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const calculateDuration = (start, end) => {
  console.log("start", start, "end", end);

  // Convert "17.44" → "17:44"
  const fixFormat = (time) => time.replace(".", ":");

  const normalize = (time) => {
    time = fixFormat(time);
    let [h, m] = time.split(":").map(Number);
    if (h === 24) h = 0;
    return { h, m };
  };

  const startParts = normalize(start);
  const endParts = normalize(end);

  const startDate = new Date();
  startDate.setHours(startParts.h, startParts.m, 0, 0);

  const endDate = new Date();
  endDate.setHours(endParts.h, endParts.m, 0, 0);

  let diff = (endDate - startDate) / (1000 * 60);

  if (diff < 0) diff += 24 * 60; // next day handling

  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;

  return `${hours > 0 ? hours + " hr " : ""}${minutes > 0 ? minutes + " min" : ""}`;
};




  export const uploadImagesToServer = async (file) => {
    let uploadurl = "";
    try {
      const response = await uploadSingleFile(file);
      console.log("response", response);
      if (response.code === 0) {
        uploadurl = response.fileUrl;
      } else {
        toast.error(response?.message || "Failed to save image");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to save image");
    }
    return uploadurl;
  };

export  const getPhoneNumberDigit = () => {
    return  10;
  };

 export   const getDialCode = () => {
    return "+91";
  }

  export const roundUpTo2 = (value) => {
  return Math.round(value * 100) / 100;
};

export const currencySymbol=()=>{
  return "₹";
}
export const getStatusBadge = (status) => {
  switch (status) {
    case "draft":
      return "bg-gray-200 text-gray-700";
    case "pendingApproval":
      return "bg-yellow-200 text-yellow-700";
    case "approved":
      return "bg-green-200 text-green-700";
    case "rejected":
      return "bg-red-200 text-red-700";
    default:
      return "bg-gray-200 text-gray-700";
  }
};

export const noImagePath=()=>{
  return "/noimage/noimage.jpeg";
}




export const formatDateTime = (timestamp,includeTime=false,type = 'default',timezone = 'local') => {

console.log("teimstamp",timestamp);
  if (!timestamp) return "";

  // If value looks like seconds (10 digits), convert to ms
  const normalizedTimestamp = timestamp.toString().length === 10 ? timestamp * 1000 : timestamp;
  
  const date = new Date(normalizedTimestamp);

  if (isNaN(date.getTime())) return "Invalid date";

  // Helper functions to get date components based on timezone
  const getYear = () => timezone === 'utc' ? date.getUTCFullYear() : date.getFullYear();
  const getMonth = () => timezone === 'utc' ? date.getUTCMonth() : date.getMonth();
  const getDate = () => timezone === 'utc' ? date.getUTCDate() : date.getDate();
  const getHours = () => timezone === 'utc' ? date.getUTCHours() : date.getHours();
  const getMinutes = () => timezone === 'utc' ? date.getUTCMinutes() : date.getMinutes();
  const getSeconds = () => timezone === 'utc' ? date.getUTCSeconds() : date.getSeconds();
  const getDay = () => timezone === 'utc' ? date.getUTCDay() : date.getDay();

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  if (type === 'withMonth') {
    // Format: Thu Sep 25 2025
    const dayName = dayNames[getDay()];
    const monthName = monthNames[getMonth()];
    const day = getDate();
    const year = getYear();
    
    let result = `${dayName} ${monthName} ${day} ${year}`;
    
    if (includeTime) {
      const hours = String(getHours()).padStart(2, "0");
      const minutes = String(getMinutes()).padStart(2, "0");
      const seconds = String(getSeconds()).padStart(2, "0");
      result += ` ${hours}:${minutes}:${seconds}`;
    }
    
    return result;
  } else {
    // Default format: yyyy-mm-dd
    const year = getYear();
    const month = String(getMonth() + 1).padStart(2, "0");
    const day = String(getDate()).padStart(2, "0");
    
    let result = `${year}-${month}-${day}`;
    console.log("includeTime",includeTime);
    if (includeTime) {
      const hours = String(getHours()).padStart(2, "0");
      const minutes = String(getMinutes()).padStart(2, "0");
      const seconds = String(getSeconds()).padStart(2, "0");
      result += ` ${hours}:${minutes}:${seconds}`;
    }
    
    return result;
  }
};


  export const handleGoogleLogin = async () => {
    try {
      // 1️⃣ Open Google popup
      console.log(auth.app.options);

      const result = await signInWithPopup(auth, googleProvider);

      // 2️⃣ Get Firebase ID token
      const idToken = await result.user.getIdToken(true);

      // 3️⃣ Send ID token to backend to create session cookie
      // const response = await fetch(`${backendUrl}/sessionLogin`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   credentials: "include", // Allow cookies
      //   body: JSON.stringify({ idToken }),
      // });

      // if (!response.ok) throw new Error("Backend login failed");
      alert("Login successful! Session cookie created.");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
