import React, { useRef } from "react";

const OtpInput = ({ label="",value = "", onChange, length = 4, errorMessage = "" }) => {
  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/\D/g, ""); // allow only digits
    if (!val) return;

    const otpArray = value.split("");
    otpArray[index] = val[val.length - 1];
    const newOtp = otpArray.join("");
    onChange(newOtp);

    // Move to next input automatically
    if (index < length - 1 && val) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    const otpArray = value.split("");

    if (e.key === "Backspace") {
      e.preventDefault(); // prevent default delete behavior

      if (value[index]) {
        // Case 1: delete current value
        otpArray[index] = "";
        onChange(otpArray.join(""));
      } else if (index > 0) {
        // Case 2: move to previous input if current is empty
        otpArray[index - 1] = "";
        onChange(otpArray.join(""));
        inputRefs.current[index - 1].focus();
      }
    }

    // 👉 Navigate left/right with arrow keys
    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1].focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1].focus();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
        {label && (
        <label className={`inline-flex text-[16px] text-left gap-1 mb-1 ${errorMessage ? "text-red-700" : "text-[#000000]"}`}>
          {label}
          </label>
        )}
      <div className="flex gap-3 justify-center">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength="1"
            value={value[i] || ""}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            ref={(el) => (inputRefs.current[i] = el)}
         className={`w-(--size) h-(--size) text-center rounded-md transition-all duration-300 
  border outline-none bg-(--input-bg) text-(--text-gray) 
  ${
    errorMessage
      ? "border-red-700"
      : "border-[#d7d5e2] hover:border-[#408dfb] focus:shadow-[0_0_0_3px_rgba(64,_141,_251,_0.16)] focus:border-[#408dfb]"
  }
`}
    />
        ))}
      </div>
      {errorMessage && (
        <div className="text-red-500 text-sm mt-1">{errorMessage}</div>
      )}
    </div>
  );
};

export default OtpInput;
