import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import OtpInput from "../../controls/OtpInput";
import { getDialCode } from "../../../utils/CommonFunctions";
import { toast } from "react-toastify"; // or your toast library
import Button from "../../controls/Button";

const Step6 = ({
  phoneNo,
  isMobileVerified,
  setIsMobileVerified
}) => {
  const [otp, setOtp] = useState("");

  const verifyOtp = () => {
    if (otp === "123456") {
      toast.success("Mobile number verified successfully");
      setIsMobileVerified(true);
    } else {
      toast.error("Invalid OTP please try again !");
    }
  }

  return (
    <PageSection>
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="text-center text-[16px]">
          Please enter OTP sent to your {getDialCode()} {phoneNo}
        </div>
        
        <div className="flex justify-center">
          <OtpInput
            length={6}
            value={otp}
            onChange={setOtp}
          />
        </div>

        <Button
          onClick={verifyOtp}
          disabled={otp.length !== 6}
        >
          Verify OTP
        </Button>
      </div>
    </PageSection>
  );
};

export default Step6;