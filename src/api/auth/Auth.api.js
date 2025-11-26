import AxiosAPI from "../config/AxiosAPI";

export const sendMobileOtp = async (mobileNo) => {
  try {
    const res = await AxiosAPI.post("/auth/send_mobile_otp", { mobileNo });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const verifyMobileOtp = async (mobileNo, otp) => {
  try {
    const res = await AxiosAPI.post("/auth/verify_mobile_otp", { mobileNo, otp });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
export const sendEmailOtp = async (emailID) => {
  try {
    const res = await AxiosAPI.post("/auth/send_email_otp", { emailID });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const verifyEmailOtp = async (emailID, otp) => {
  try {
    const res = await AxiosAPI.post("/auth/verify_email_otp", { emailID, otp });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const loginWithGoogle = async (token) => {
  try {
    const res = await AxiosAPI.post("/auth/google", { token });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const loginWithMeta = async (accessToken) => {
  try {
    const res = await AxiosAPI.post("/auth/facebook", { accessToken });
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
export const userRegister = async (user) => {
  console.log("apicalling");
  try {
    const res = await AxiosAPI.post("/auth/register_user",user);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const saveUserLoginCredential = async ({userId,emailID,mobileNo,password,role}) => {
  try {

    const res = await AxiosAPI.post(
      "/auth/save_user_login_credential",
      {userId,emailID,mobileNo,password,role}
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const logout = async () => {
  try {
    const res = await AxiosAPI.post("/auth/logout");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};



export const login = async (loginId, password) => {
  try {
    const res = await AxiosAPI.post("/auth/login",{loginId,password});
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};



