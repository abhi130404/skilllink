import AxiosAPI from "../config/AxiosAPI";

export const sendMobileOtp = async (mobileNo) => {
  try {
    const res = await AxiosAPI.post("/instructor/auth/send_mobile_otp", { mobileNo });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const verifyMobileOtp = async (mobileNo, otp) => {
  try {
    const res = await AxiosAPI.post("/instructor/auth/verify_mobile_otp", { mobileNo, otp });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
export const sendEmailOtp = async (emailID) => {
  try {
    const res = await AxiosAPI.post("/instructor/auth/send_email_otp", { emailID });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const verifyEmailOtp = async (emailID, otp) => {
  try {
    const res = await AxiosAPI.post("/instructor/auth/verify_email_otp", { emailID, otp });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const signupInstructor = async (instructor) => {
  try {
    const res = await AxiosAPI.post(
      "/instructor/auth/signup_instructor",
      instructor
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const saveLoginCredential = async ({userId,emailID,mobileNo,password,role}) => {
  try {

    const res = await AxiosAPI.post(
      "/instructor/auth/save_login_credentials",
      {userId,emailID,mobileNo,password,role}
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateInstructor = async (id, data) => {
  try {
    const response = await AxiosAPI.put(`/instructor/auth/update_instructor/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const instructorLogin = async (loginId, password) => {
  try {
    const res = await AxiosAPI.post("/instructor/auth/login",{loginId,password});
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

