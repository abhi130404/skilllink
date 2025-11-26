import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectUser, setUser } from "../../redux/slice/userSlice";
import { updateUserProfile } from "../../api/users/users.api";
import Step1 from "./signupsteps/Step1 ";
import Step2 from "./signupsteps/Step2";
import PageLayout from "../controls/PageLayout";
import Step3 from "./signupsteps/Step3";
import Icon from "../../assets/icons/Icon";
import Step5 from "./signupsteps/Step5";
import Step6 from "./signupsteps/Step6";
import Step4 from "./signupsteps/Step4";
import Step7 from "./signupsteps/Step7";
import { login, saveUserLoginCredential, userRegister } from "../../api/auth/auth.api";
import { toast } from "react-toastify";
import Loading from "../controls/Loading";
import Step8 from "./signupsteps/Step8";
import { setToken } from "../../redux/slice/authSlice";
import { setTokenAtLocalStorage } from "../../utils/Storage";

const UserSignUpSteps = () => {
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
 
  const [loading,setLoading]=useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [name, setName] = useState("");
  const [emailID, setEmailID] = useState("");
  const [selectedLearningField, setSelectedLearningField] = useState([]);
  const [selectedOccupation, setSelectedOccupation] = useState([]);
  const [facebookUserName, setFacebookUserName] = useState("");
  const [instagramUserName, setInstagramUserName] = useState("");
  const [linkedinProfileUrl, setLinkedinProfileUrl] = useState("");
  const [youtubeUserName, setYoutubeUserName] = useState("");
 const [phoneNo,setPhoneNo]=useState("");
  const [isMobileVerified,setIsMobileVerified]=useState(false);
  const [isEmailVerified,setIsEmailVerified]=useState(false);
  const [password,setPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [disableBackButton,setDisableBackButton]=useState(false);
  const [schoolName,setSchoolName]=useState("");
  const [grade,setGrade]=useState("");

  const steps = [
    {
      id: 1,
      component: (
        <Step1
          name={name}
          setName={setName}
        />
      ),
      isComplete: name !== "",
    },
        {
      id: 2,
      component: (
        <Step5
          phoneNo={phoneNo}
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
      <Step6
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
      <Step8
        schoolName={schoolName}
        setSchoolName={setSchoolName}
        grade={grade}
        setGrade={setGrade}
      />
    ),
    isComplete: schoolName.trim() !== "" && grade!=="",
  },
    {
      id: 5,
      component: (
        <Step2
          selectedLearningField={selectedLearningField}
          setSelectedLearningField={setSelectedLearningField}
        />
      ),
      isComplete: selectedLearningField.length > 0,
    },
    {
      id: 6,
      component: (
        <Step3
          selectedLearingFields={selectedLearningField}
          selectedOccupation={selectedOccupation}
          setSelectedOccupation={setSelectedOccupation}
        />
      ),
      isComplete: selectedOccupation.length > 0,
    },{
      id:7,
  component: (
    <Step7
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
    password.length >= 6,},
      {
      id: 8,
      component: (
        <Step4
        />
      ),
      isComplete: true,
    },


  ];



  const currentStepData = steps.find((s) => s.id === currentStep);

 const handleNext = async() => {
  if (currentStep < steps.length) {
    // Check if we're moving from second last step to last step
    if (currentStep === steps.length - 1) {
      // We're on the second last step, moving to last step - call onSave
      onSave();
    }
    // else if (currentStep === steps.length - 1){
    //   onPasswordSave();
    // }
    else{
    setCurrentStep(currentStep + 1);
    }
  } else {
 try {
      const response = await login(phoneNo, password);
      
      if (response.code === 0) {
        dispatch(setUser(response.user));
        dispatch(setToken(response.token));
        setTokenAtLocalStorage(response.token);
        navigate("/home");
      } else {
        toast.error(response?.message || "Invalid login credentials!");
      }
    } catch (error) {
      toast.error("Login failed!");
    }
  }
};

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };
  const onPasswordSave = async (user) => {
  
 
setLoading(true);
console.log("user",user);
    try {
      const response = await saveUserLoginCredential({userId:user._id, emailID, mobileNo:phoneNo, password, role: "learner"});

      if (response.code === 0) {
        
        setDisableBackButton(true);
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
  const onSave = async () => {
    console.log("onsave calling");
 const payload = {
  role:  "learner",
  name: name,
  mobileNo: phoneNo,
  emailID: emailID,
  isMobileNoVerified: isMobileVerified,
  isEmailIDVerified: isEmailVerified,
  profileImage: "",
  grade:grade,
  schoolName:schoolName,

  skills: Array.isArray(selectedOccupation) ? selectedOccupation : [],

  bio: "",

  learningGoals: Array.isArray(selectedLearningField) ? selectedLearningField : [],

  expertise:  [],

  socialLinks: {
    linkedin: "",
    twitter:  "",
    website:  ""
  },
  isDeleted:false,
  status:"active"
};

    setLoading(true);
    try {

      const response=await userRegister(payload);
      if(response.code==0){
        onPasswordSave(response.user);
      }
      else{
        toast.error(response?.message || "Failed to register user");
      }
  
    } catch (error) {
       toast.error(response?.message || "Failed to register user");
    }
    finally{
      setLoading(false);
    }
  };

  // Buttons for PageLayout
  const buttons = [
    currentStep > 1
      ? {
          label: "Back",
          type: "secondary",
          onClick: handleBack,
          iconType: "leftarrow",
             disabled: disableBackButton,
        }
      : null,
    {
   label: (
      <>
        {currentStep === steps.length ? "Start Learning" : "Next"}{" "}
        <span className="w-7">
          <Icon type="rightarrow" />
        </span>
      </>
    ),
      type: "primary",
      onClick: handleNext,
      disabled: !currentStepData.isComplete,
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

export default UserSignUpSteps;
