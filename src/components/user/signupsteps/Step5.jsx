import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import OtpInput from "../../controls/OtpInput";
import Input from "../../controls/Input";
import Button from "../../controls/Button";
import { getDialCode, getPhoneNumberDigit, isMobile } from "../../../utils/CommonFunctions";
import Icon from "../../../assets/icons/Icon";
import { toast } from "react-toastify";
import { sendMobileOtp,verifyMobileOtp } from "../../../api/auth/auth.api";

const Step5 = ({
  loading,setLoading,
  phoneNo,
  setPhoneNo,
  isMobileVerified,
  setIsMobileVerified,
  onComplete // Add this prop for auto-navigation
}) => {
  const [otp, setOtp] = useState("");
  const [showOtp,setShowOtp]=useState(false);

  const verifyOtp = async() => {
    try{
      const response=await verifyMobileOtp(phoneNo,otp);
      if(response.code==0){
        if(response.isInstructorExist){
          toast.warning("Mobile number is already use please use another one !");
          setIsMobileVerified(false);
        }
        else{
          toast.success("Mobile number verified successfully");
          setIsMobileVerified(true);
          
          // Auto navigate to next step after successful verification
          if (onComplete) {
            onComplete();
          }
        }
      }
      else{
        toast.error(response?.message || "Failed to verify OTP, please try again !");
        setIsMobileVerified(false);
      }
    }
    catch(error){
      toast.error(error?.message || "Failed to verify OTP, please try again !");
      setIsMobileVerified(false);
    }
  }

  const onOtpSend=async()=>{
    try{
      const response=await sendMobileOtp(phoneNo);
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
  }

  return (
 <PageSection>
  <div className="flex flex-col items-center justify-center gap-6">

    {/* MOBILE → column | DESKTOP → row */}
    <div className="flex flex-col sm:flex-row sm:space-x-5 w-full sm:w-auto">

      {/* INPUT FIELD */}
      <div className="w-full sm:w-[400px]">
        <Input
          label="Please provide mobile no"
          type="number"
          value={phoneNo}
          placeholder="Please provide mobile no"
          onChange={(e) => {
            if (e.target.value.length <= getPhoneNumberDigit()) {
              setPhoneNo(e.target.value);
              setIsMobileVerified(false);
              setShowOtp(false);
              setOtp("");
            }
          }}
          starttext={getDialCode()}
        />
      </div>

      {/* SEND OTP BUTTON — full width on mobile */}
      <div className="mt-3 sm:mt-auto w-full sm:w-auto">
        <Button onClick={onOtpSend} className="w-full sm:w-auto">
          {showOtp ? "Resend OTP" : "Send OTP"}
        </Button>
      </div>
    </div>

    {/* OTP INPUT */}
    {showOtp && (
      <div className="flex justify-center w-full">
        <OtpInput
          label={`Please enter OTP sent to your ${getDialCode()} ${phoneNo}`}
          length={6}
          value={otp}
          onChange={setOtp}
        />
      </div>
    )}

    {/* VERIFY OTP BUTTON */}
    {showOtp && (
      <Button
        onClick={verifyOtp}
        disabled={otp.length !== 6}
      >
        Verify OTP
      </Button>
    )}
    
  </div>
</PageSection>

  );
};

export default Step5;