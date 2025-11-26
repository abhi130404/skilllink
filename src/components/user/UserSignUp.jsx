// import { useState } from "react";
// import Icon from "../../assets/icons/Icon";
// import Button from "../controls/Button";
// import Input from "../controls/Input";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import IconButton from "../controls/IconButton";
// import OtpInput from "../controls/OtpInput";
// import { getDialCode, handleGoogleLogin } from "../../utils/CommonFunctions";
// import { userRegister } from "../../api/auth/auth.api";
// import { getPhoneNumberDigit } from "../../utils/CommonFunctions";

// const UserSignUp = ({  }) => {
//   const [userType, setUserType] = useState("");
//   const [emailID,setEmailID]=useState("");
//   const [phoneNo,setPhoneNo]=useState("");
//   const [phoneNoError,setPhoneNoError]=useState("");
//   const [emailIDError,setEmailIDError]=useState("");
//   const [otp,setOtp]=useState("");
//   const [otpError,setOtpError]=useState("");
//   const [fullName,setFullName]=useState("");
//   const [fullNameError,setFullNameError]=useState("");
//   const [showOtpStep,setShowOtpStep]=useState(false);
//   const navigate=useNavigate();

//   const renderVerification=(
//        <div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
//         <div className="text-medium">
//       Check your inbox
//     </div>
//     <div>
//       Enter the 4-digit code we sent to {emailID} to finish your sign up.
//     </div>
//     <OtpInput
//     value={otp}
//     onChange={(e)=>{setOtp(e),setOtpError(""),console.log("otp",e)}}
//     errorMessage={otpError}
//     />
//     <Button type="primary" showFullWidth={true} onClick={()=>{onSignup()}}>Sign up</Button>
//     <div className="text-blue-600 hover:text-blue-500 font-semibold cursor-pointer">Resend code</div>
//     </div>
  
//   );

//   const onSignup=()=>{
//     let otpError="";
//     if(otp==""){
//       otpError="Please enter otp";
//     }
//     if(otpError!==""){
//       setOtpError(otpError);
//       return;
//     }
//     toast.success("Otp verified successfuly");
//     navigate("/signupsteps");

//   }

  

//   const onContinue=async()=>{
//     let phoneNoError="";
//     let emailIDError="";
//     let fullNameError="";

//     if(phoneNo==""){
//      phoneNoError="Please enter phone no";
//     }
//     if(phoneNo !=="" && phoneNo.length !== getPhoneNumberDigit()){
//       phoneNoError=`Please enter ${getPhoneNumberDigit()} digit number`;
//     }
//     if(fullName==""){
//       fullNameError="Please enter full name";
//     }
 
//     if(phoneNoError!=="" || fullNameError!==""){
//         setPhoneNoError(phoneNoError);
//         setFullNameError(fullNameError);
//         return;
//     }
//    const user={
//      name:fullName, phoneNo:phoneNo, password:"", role:""
//    }
//     try{
//      const response=await userRegister(user);
//      if(response.code==0){
//        toast.success("user register successfully");
//      }
//      else{
//  toast.error(response?.message ||  "Failed to register user");
//      }

//     }
//     catch(error){
//       toast.error(error?.message || "Failed to register user");
//     }
   
//   }

//   return (
//     <div className="flex flex-col lg:flex-row h-full w-full lg:gap-[10%]">
//   {/* Left Image Section */}
//   <div className="w-full lg:w-[40%] h-[250px] lg:h-auto">
//     <img
//       src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp"
//       className="w-full h-full object-cover"
//       alt="Learning illustration"
//     />
//   </div>

//   {/* Right Form Section */}
//   <div className="w-full lg:w-[50%] flex justify-center items-center py-10 lg:py-0">
//     {!showOtpStep &&<div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
//       <div className="text-medium text-center">
//         Sign up with email
//       </div>
//    <Input
//       label={"Full Name"}
//         value={fullName}
//         onChange={(e)=>{setFullName(e.target.value),setFullNameError("")}}
//         placeholder="Enter Full Name "
//         errorMessage={fullNameError}
//       />
//       <Input
//         label={"Phone Number"}
//         value={phoneNo}
//         placeholder="Enter phone no"
//            onChange={(e) => {
//                   if (e.target.value.length <= getPhoneNumberDigit()) {
//                     setPhoneNo(e.target.value);
//                     setPhoneNoError("");
//                   }
//                 }}
//         errorMessage={phoneNoError}
//         starttext={getDialCode()
//         }
//       />

//       <Button type="primary" showFullWidth={true} onClick={()=>{onContinue()}}>
//         Continue
//       </Button>

//       {/* Divider */}
//       <div className="flex items-center w-full my-4">
//         <div className="flex-grow border-t border-gray-300"></div>
//         <span className="px-3 text-gray-500 text-sm font-medium">
//           Other Login Options
//         </span>
//         <div className="flex-grow border-t border-gray-300"></div>
//       </div>

//       {/* Social Icons */}
//       <div className="flex gap-5">
//         <IconButton onClick={handleGoogleLogin} iconType="google" />
//         <IconButton iconType="facebook" textColor="blue-500" />
//         <IconButton iconType="apple" />
//       </div>

//       {/* Signup link */}
//       <div className="text-sm text-center">
//         Already have an account?{" "}
//         <span className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer" onClick={()=>{navigate("/login")}}>
//           Log in
//         </span>
//       </div>
//     </div>}
//     {showOtpStep &&<>
//     {renderVerification}
//     </>}
//   </div>
// </div>

//   );
// };

// export default UserSignUp;
import { useState } from "react";
import Icon from "../../assets/icons/Icon";
import Button from "../controls/Button";
import Input from "../controls/Input";
import OtpInput from "../controls/OtpInput"; // 👈 import it
import { toast } from "react-toastify";
import IconButton from "../controls/IconButton";
import { useNavigate } from "react-router-dom";
import { getDialCode, getPhoneNumberDigit, handleGoogleLogin } from "../../utils/CommonFunctions";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slice/userSlice";
import { setTokenAtLocalStorage } from "../../utils/Storage";
import { setToken } from "../../redux/slice/authSlice";
import Select from "../controls/Select";

const UserSignUp = ({  }) => {
  const dispatch=useDispatch();
  const [phoneNo, setPhoneNo] = useState("");
  const [phoneNoError, setPhoneNoError] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [showOtpStep,setShowOtpStep]=useState(false);
  const [loading,setLoading]=useState(false);
  const [userType,setUserType]=useState("learner");
  const navigate=useNavigate();

  const onSendOtp = () => {
    let phoneNoError="";
   if(phoneNo==""){
     phoneNoError="Please enter phone no";
    }
    if(phoneNo !=="" && phoneNo.length !== getPhoneNumberDigit()){
      phoneNoError=`Please enter ${getPhoneNumberDigit()} digit number`;
    }

        if(phoneNoError!==""){
        setPhoneNoError(phoneNoError);
        return;
    }
    // ✅ Simulate verification success
    setShowOtpStep(true);
    sendOtpOnMobile();
  };

  const sendOtpOnMobile=async()=>{
  //   setLoading(true);
  //   try{
  //     const response=await sendOtp(phoneNo);
  //     if(response.code==0){
  //       toast.success("Otp send successfully");
  //     }
  //     else{
  //       toast.error(response?.message ||"Failed to send otp plz try again !");
  //     }
  //   }
  //   catch(error){
  //  toast.error(error?.message ||"Failed to send otp plz try again !");
  //   }
  //   finally{
  //     setLoading(false);
  //   }

  }

  const onContinue=()=>{
    
   onVerifyOtp();
  }
  const onVerifyOtp = async() => {
    if (otp.length !== 6) {
      setOtpError("Please enter 6 digit OTP");
      return;
    }
    setLoading(true);
//     try{

//       const response=await verifyOtp(phoneNo,otp);
//       if(response.code==0){
//          toast.success("Otp verified ");
//          dispatch(setUser(response.user));
//          setTokenAtLocalStorage(response.token);
//          dispatch(setToken(response.token));
//          if(response.isUserExist){
//           navigate("/home");
//          }
//          else{
//           if(userType==="instructor"){
//            navigate("/instructorsignupsteps");
//           }
//           else{
// navigate("/usersignupsteps");
//           }
          
//          }
//       }
//       else{
//         toast.error(response?.message || "Failed to verify otp");
//       }
      

//     }
//     catch(error){
//        toast.error(error?.message || "Failed to verify otp");
//     }
//     finally{
//       setLoading(false);
//     }
  };
    const renderVerification=(
       <div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
        <div className="text-medium">
     Check your messages
    </div>
    <div>
      Enter the 6-digit code we sent to {phoneNo} to finish your sign up.  <span className="text-blue-500 hover:underline cursor-pointer font-semibold" onClick={()=>{setShowOtpStep(false)}}>change phone number</span>
    </div>
    <OtpInput
    value={otp}
    onChange={(e)=>{setOtp(e),setOtpError(""),console.log("otp",e)}}
    errorMessage={otpError}
    length={6}
    />
    <Button type="primary" showFullWidth={true} onClick={()=>{onContinue()}} disabled={loading}>{loading ? "Verifying..." :"Continue" }</Button>
    <div className="text-blue-600 hover:text-blue-500 font-semibold cursor-pointer" onClick={()=>{!loading && sendOtpOnMobile()}}>Resend code</div>
    </div>
  
  );

  return (
  <div className="flex flex-col lg:flex-row h-full w-full lg:gap-[10%]">
  {/* Left Image Section */}
  <div className="w-full lg:w-[40%] h-[250px] lg:h-auto">
    <img
      src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp"
      className="w-full h-full object-cover"
      alt="Learning illustration"
    />
  </div>

  {/* Right Form Section */}
  <div className="w-full lg:w-[50%] flex justify-center items-center py-10 lg:py-0">
   {!showOtpStep && <div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
      <div className="text-medium text-center">
    sign up to continue your learning journey.
      </div>
      <Select label={"User type"} options={[{label:"Learner",value:"learner"},{label:"Instructor",value:"instructor"}]} value={userType} onChange={(e)=>{setUserType(e.target.value)}} placeholder="Select user type"/>
    <Input
        label={"Phone Number"}
        type={"number"}
        value={phoneNo}
        placeholder="Enter phone no"
           onChange={(e) => {
                  if (e.target.value.length <= getPhoneNumberDigit()) {
                    setPhoneNo(e.target.value);
                    setPhoneNoError("");
                  }
                }}
        errorMessage={phoneNoError}
        starttext={getDialCode()
        }
      />
   

      <Button type="primary" onClick={()=>{onSendOtp()}} showFullWidth={true} disabled={loading} >
      {loading ? "Verifying..." :   "Continue"}
      </Button>

      {/* Divider */}
      <div className="flex items-center w-full my-4">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="px-3 text-gray-500 text-sm font-medium">
          Other Login Options
        </span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      {/* Social Icons */}
      <div className="flex gap-5">
        <IconButton onClick={handleGoogleLogin} iconType="google" />
        <IconButton iconType="facebook" textColor="blue-500" />
        <IconButton iconType="apple" />
      </div>

      {/* Signup link */}
         <div className="text-sm text-center">
         Already have an account?{" "}
         <span className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer" onClick={()=>{navigate("/login")}}>
          Log in
        </span>
      </div>
    </div>}
       {showOtpStep &&<>
    {renderVerification}
    </>}
  </div>
</div>

  );
};

export default UserSignUp;

