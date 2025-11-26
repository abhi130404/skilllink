import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectUser, setUser } from "../../../redux/slice/userSlice";

import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";
import Step7 from "./Step7";
import Step9 from "./Step9";
import Step10 from "./Step10";
import Step11 from "./Step11";

import Icon from "../../../assets/icons/Icon";
import PageLayout from "../../controls/PageLayout";
import { instructorLogin, saveLoginCredential, signupInstructor } from "../../../api/instructor/Auth.api";
import { toast } from "react-toastify";
import Loading from "../../controls/Loading";
import Step12 from "./Step12";
import { uploadSingleFile } from "../../../api/fileUpload/upload";
import { setToken } from "../../../redux/slice/authSlice";
import { setTokenAtLocalStorage } from "../../../utils/Storage";

const InstructorSignupSteps = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(selectUser);

  const [currentStep, setCurrentStep] = useState(1);
  const [loading,setLoading]=useState(false);
  
  // Step 1
  const [name, setName] = useState("");
  const [userType, setUserType] = useState("individual");

  const [password,setPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");

  // Phone / Email
  const [phoneNo, setPhoneNo] = useState("");
  const [emailID, setEmailID] = useState("");
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [status,setStatus]=useState("");
  const [disableBackButton,setDisabledBackButton]=useState(false);

  const [loadingStates, setLoadingStates] = useState({
    step3: false,
    step4: false,
    step5: false,
  });

  // Aadhaar
  const [aadhaarImages, setAadhaarImages] = useState({ front: null, back: null });
  const [adharNo, setAdharNo] = useState("");
  // Pancard
  const [pancardImage, setPancardImage] = useState(null);
    const [panNo, setPanNo] = useState("");

  // Bank
  const [bankDetails, setBankDetails] = useState({
    accountNo: "",
    ifscCode: "",
    bankName: "",
    cancelCheckUrl: "",
  });
  const [gstinNo,setGstinNo] = useState("");
  const [cancelCheckImage, setCancelCheckImage] = useState(null);

  // Address
  const [lineAddress1, setLineAddress1] = useState("");
  const [lineAddress2, setLineAddress2] = useState("");
  const [landMark, setLandMark] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  // GST (only for entity)
  const [gstFileUrl, setGstFileUrl] = useState("");

  // Mock upload
  const uploadImagesToServer = async (file) => {
    let uploadurl="";
    try{
       const response = await uploadSingleFile(file);
            console.log("response",response);
            if(response.code === 0){
                
                 uploadurl = response.fileUrl;
            }
            else{
              toast.error(response?.message || "Failed to save image");
            }
          }
          catch(error){
            toast.error(error?.message || "Failed to save image");
          }

    return uploadurl;
  };

  // ---------- Step Completion Checks ----------

  const step1Complete = name.trim() !== "" && userType !== "";
  const step2Complete = phoneNo.trim() !== "";
  const step3Complete = isMobileVerified;
  const step4Complete = emailID.trim() !== "";
  const step5Complete = isEmailVerified;
  const [instructor,setInstructor]=useState({});


  const step7Complete = aadhaarImages.front !== null && aadhaarImages.back !== null && adharNo.trim() !== "";
  const step8Complete = pancardImage !== null;
  const step9Complete =
    bankDetails.accountNo !== "" &&
    bankDetails.ifscCode !== "" &&
    bankDetails.bankName !== "" &&
    bankDetails.cancelCheckUrl !== "";

  const step11Complete = gstFileUrl !== ""; // GST

  // ---------- Build Steps Array Dynamically ----------
  const onPasswordSave = async () => {
  
 
setLoading(true);
console.log("instructor",instructor);
    try {
      const response = await saveLoginCredential({userId:instructor._id, emailID, mobileNo:phoneNo, password, role: "instructor"});

      if (response.code === 0) {
         setCurrentStep(currentStep + 1);
        return true;
      } else {
        toast.error(response?.message || "Failed to save password");
        return false;
      }
    } catch (error) {
      toast.error(error?.message || "Failed to save password");
      return false;
    }
    finally{
      setLoading(false);
    }
  };
 let steps = [
  {
    id: 1,
    component: (
      <Step1
        name={name}
        setName={setName}
        userType={userType}
        setUserType={setUserType}
      />
    ),
    isComplete: step1Complete,
  },
  {
    id: 2,
    component: (
      <Step2
        phoneNo={phoneNo}
        loading={loading}
        setLoading={setLoading}
        setPhoneNo={setPhoneNo}
        isMobileVerified={isMobileVerified}
        setIsMobileVerified={setIsMobileVerified}
         onComplete={() => setCurrentStep(3)}
      />
    ),
    isComplete: phoneNo.trim() !== "" && isMobileVerified,
  },
  {
    id: 3,
    component: (
      <Step7
        emailID={emailID}
        setEmailID={setEmailID}
        loading={loading}
        setLoading={setLoading}
        isEmailVerified={isEmailVerified}
        setIsEmailVerified={setIsEmailVerified}
         onComplete={() => setCurrentStep(4)}
      />
    ),
    isComplete: emailID.trim() !== "" && isEmailVerified,
  },
  {
    id: 4,
    component: (
      <Step10
        lineAddress1={lineAddress1}
        lineAddress2={lineAddress2}
        landMark={landMark}
        city={city}
        state={state}
        pincode={pincode}
        setLineAddress1={setLineAddress1}
        setLineAddress2={setLineAddress2}
        setLandMark={setLandMark}
        setCity={setCity}
        setState={setState}
        setPincode={setPincode}
      />
    ),
    isComplete: lineAddress1!=="" && city!=="" && pincode!=="",
  },
  {
    id: 5,
    component: (
      <Step3
        adharCardFrontUrl={aadhaarImages.front}
        adharCardBackUrl={aadhaarImages.back}
onUpload={(type, img) =>
  setAadhaarImages(prev => ({ 
    ...prev, 
    [type]: img 
  }))
}
        onLoadingChange={(load) =>
          setLoadingStates({ ...loadingStates, step3: load })
        }
        uploadImagesToServer={uploadImagesToServer}
        adharNo={adharNo}
        setAdharNo={setAdharNo}
      />
    ),
    isComplete: step7Complete,
  },
  {
    id: 6,
    component: (
      <Step4
        pancardUrl={pancardImage?.url}
        onUpload={(t, img) => setPancardImage(img)}
        onLoadingChange={(load) =>
          setLoadingStates({ ...loadingStates, step4: load })
        }
        uploadImagesToServer={uploadImagesToServer}
        panNo={panNo}
        setPanNo={setPanNo}
      />
    ),
    isComplete: step8Complete,
  },
  {
    id: 7,
    component: (
      <Step5
        onUpload={(t, img) => setCancelCheckImage(img)}
        onLoadingChange={(load) =>
          setLoadingStates({ ...loadingStates, step5: load })
        }
        onBankDetailsChange={setBankDetails}
        uploadImagesToServer={uploadImagesToServer}
        bankDetails={bankDetails}
      />
    ),
    isComplete: step9Complete,
  },
];

// GST step only for entity → stays before Step12 & Step9
if (userType === "entity") {
  steps.push({
    id: steps.length + 1,
    component: (
      <Step11
        gstFileUrl={gstFileUrl}
        gstinNo={gstinNo}
        setGstinNo={setGstinNo}
        uploadFileToServer={uploadImagesToServer}
        setGstFileUrl={setGstFileUrl}
      />
    ),
    isComplete: gstFileUrl!=="" && gstinNo!=="",
  });
}

// ✅ SECOND LAST STEP = Step12
steps.push({
  id: steps.length + 1,
  component: (
    <Step12
      password={password}
      setPassword={setPassword}
      confirmPassword={confirmPassword}
      setConfirmPassword={setConfirmPassword}
    />
  ),
  isComplete:
    password.trim() !== "" &&
    confirmPassword.trim() !== "" &&
    password === confirmPassword &&
    password.length >= 6,
});

// ✅ LAST STEP = Step9 (Status Screen)
steps.push({
  id: steps.length + 1,
  component: <Step9 status={status} />,
  isComplete: true,
});

  const currentStepData = steps[currentStep - 1];

  // ---------- Navigation ----------

const handleNext = async() => {
  if (currentStep < steps.length) {
    // Check if we're moving from second last step to last step
    if (currentStep === steps.length - 2) {
      // We're on the second last step, moving to last step - call onSave
      onSave();
    }
    else if (currentStep === steps.length - 1){
      onPasswordSave();
    }
    else{
    setCurrentStep(currentStep + 1);
    }
  } else {
     try {
          const response = await instructorLogin(phoneNo, password);
          
          if (response.code === 0) {
            dispatch(setUser(response.user));
            dispatch(setToken(response.token));
            setTokenAtLocalStorage(response.token);
             navigate("/instructor/home");
          } else {
            toast.error(response?.message || "Invalid login credentials!");
          }
        } catch (error) {
          toast.error("Login failed!");
        }
    // This is for the final step's "Complete Setup" button
  
  }
};

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  const onSave = async () => {
  
    const payload = {
      role:"instructor",
      name:name,
      type: userType,
      mobileNo: phoneNo,
      emailID,
      isMobileNoVerified:isMobileVerified,
      isEmailIDVerified:isEmailVerified,
      gstin: gstinNo,
      pan: panNo,
      adharNo:adharNo,
      status: "initiated",

      accountNo: bankDetails.accountNo,
      ifscCode: bankDetails.ifscCode,
      bankName: bankDetails.bankName,
      cancelledChequeImgPath: bankDetails.cancelCheckUrl,

      aadharFrontImgPath: aadhaarImages.front,
      aadharBackImgPath: aadhaarImages.back,
      panImgPath: pancardImage?.url,
      gstinFilePath: gstFileUrl,

      address: {
        lineAddress: lineAddress1,
        lineAddress2: lineAddress2,
        city:city,
        state:state,
        pincode:pincode,
        landmark: landMark,
      },

        profileImagePath:"", // Add your profile image path variable
  experience: 0, // Add your experience variable
  price: 0, // Add your price variable
  gender:"", // Add your gender variable
  bio: "", // Add your bio variable
  
  specialists:  [], // Add your specialists array variable
  
  availability:{} // Add your availability object variable
    };
setLoading(true);
    try {
      const response = await signupInstructor(payload);

      if (response.code === 0) {
        setStatus(response?.instructor?.status);
        setInstructor(response?.instructor || {});
         setCurrentStep(currentStep + 1);
         setDisabledBackButton(true);
        return true;
      } else {
        toast.error(response?.message || "Failed to sign up");
        return false;
      }
    } catch (error) {
      toast.error(error?.message || "Failed to sign up");
      return false;
    }
    finally{
      setLoading(false);
    }
  };





  const isAnyStepLoading = Object.values(loadingStates).some((x) => x);

  const buttons = [
    currentStep > 1
      ? {
          label: "Back",
          type: "secondary",
          onClick: handleBack,
          iconType: "leftarrow",
          disabled: isAnyStepLoading || disableBackButton,
        }
      : null,
    {
      label: (
        <>
          {currentStep === steps.length ? "Complete Setup" : "Next"}
          <span className="w-7">
            <Icon type="rightarrow" />
          </span>
        </>
      ),
      type: "primary",
      onClick: handleNext,
     disabled: !currentStepData?.isComplete || isAnyStepLoading,
    },
  ].filter(Boolean);

  return (
    <PageLayout title="Skill Link" buttons={buttons} showChildrenAtCenter={true}>
      <div className="flex justify-center w-full">
          {
            loading && <Loading/>
          }
            {!loading &&  <div className="w-full max-w-4xl bg-white rounded-2xl shadow p-4 md:p-6 lg:p-8">
          {/* Progress Bar */}
        
    
          <div className="sticky top-0 bg-white z-20 px-4 md:px-6 pt-4 pb-2 mb-4 rounded-t-2xl">
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-indigo-500"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="">{currentStepData?.component}</div>
        </div>}
      </div>
    </PageLayout>
  );
};

export default InstructorSignupSteps;
