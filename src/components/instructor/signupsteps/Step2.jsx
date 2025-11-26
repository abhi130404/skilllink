import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import OtpInput from "../../controls/OtpInput";
import Input from "../../controls/Input";
import Button from "../../controls/Button";
import { getDialCode, getPhoneNumberDigit, isMobile } from "../../../utils/CommonFunctions";
import Icon from "../../../assets/icons/Icon";
import { toast } from "react-toastify";
import { sendMobileOtp, verifyMobileOtp } from "../../../api/instructor/Auth.api";

const Step2 = ({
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
        <div className="flex space-x-5">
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
                  setShowOtp(false); // Hide OTP input when phone number changes
                  setOtp(""); // Reset OTP when phone number changes
                }
              }}
              starttext={getDialCode()}
            />
          </div>
          <div className="mt-auto">
            <Button onClick={onOtpSend}>
              {showOtp ? "Resend Otp" : "Send Otp"}
            </Button>
          </div>
        </div>
        
        {showOtp && (
          <div className="flex justify-center">
            <OtpInput
              label={`Please enter OTP sent to your ${getDialCode()} ${phoneNo}`}
              length={6}
              value={otp}
              onChange={setOtp}
            />
          </div>
        )}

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

export default Step2;