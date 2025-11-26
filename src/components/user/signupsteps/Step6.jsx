import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import OtpInput from "../../controls/OtpInput";
import Input from "../../controls/Input";
import Button from "../../controls/Button";
import { getDialCode, getPhoneNumberDigit, isMobile } from "../../../utils/CommonFunctions";
import Icon from "../../../assets/icons/Icon";
import { toast } from "react-toastify";
import { sendEmailOtp,verifyEmailOtp } from "../../../api/auth/auth.api";

const Step6 = ({
  loading, setLoading, 
  emailID,
  setEmailID,
  setIsEmailVerified,
  onComplete
}) => {
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const verifyOtp = async() => {
 
    try{
    const response=await verifyEmailOtp(emailID,otp);
    if(response.code==0){
       if(response.isInstructorExist){
        toast.warning("Email Id is already use please use another one !");
         setIsEmailVerified(false);
       }
       else{
        toast.success("Email id verified successfully");
        setIsEmailVerified(true);
           if (onComplete) {
            onComplete();
          }
       }
    }
    else{
      toast.error(response?.message || "Failed to verify OTP, please try again !");
        setIsEmailVerified(false);
    }
    }
    catch(error){
  toast.error(error?.message || "Failed to verify OTP, please try again !");
    setIsEmailVerified(false);
    }
    finally{
     
    }
    
  }
  const onOtpSend=async()=>{
   
    
    
    try{
     const response=await sendEmailOtp(emailID);

     if(response.code==0){
      toast.success("OTP sent successfully !");
      setShowOtp(true);
     }
     else{
      toast.error(response?.message || "Failed to send OTP, please try again !");
     }
    }
    catch(error){
      toast.error(error?.message || "Failed to send OTP, please try again !");

    }
    finally{
    
    }
     
  }

  return (
<PageSection>
  <div className="flex flex-col items-center justify-center gap-6">

    {/* MOBILE → column | DESKTOP → row */}
    <div className="flex flex-col sm:flex-row sm:space-x-5 w-full sm:w-auto">

      {/* INPUT FIELD */}
      <div className="w-full sm:w-[400px]">
        <Input
          label="Please provide email id"
          type="email"
          value={emailID}
          placeholder="Please provide email id"
          onChange={(e) => {
            setEmailID(e.target.value);
            setIsEmailVerified(false);
          }}
          starttext={<span className="w-6"><Icon type={"email"} /></span>}
        />
      </div>

      {/* SEND OTP BUTTON — full width on mobile */}
      <div className="mt-3 sm:mt-auto w-full sm:w-auto">
        <Button onClick={onOtpSend} className="w-full sm:w-auto">
          {showOtp ? "Resend Otp" : "Send Otp"}
        </Button>
      </div>
    </div>

    {/* OTP INPUT */}
    {showOtp && (
      <div className="flex justify-center w-full">
        <OtpInput
          label={`Please enter OTP sent to your ${emailID}`}
          length={6}
          value={otp}
          onChange={setOtp}
        />
      </div>
    )}

    {/* VERIFY BUTTON */}
    {showOtp && (
      <Button onClick={verifyOtp} disabled={otp.length !== 6}>
        Verify OTP
      </Button>
    )}
  </div>
</PageSection>

  );
};

export default Step6;