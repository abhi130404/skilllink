// import { useState } from "react";
// import Icon from "../../assets/icons/Icon";
// import Button from "../controls/Button";
// import Input from "../controls/Input";
// import { toast } from "react-toastify";
// import IconButton from "../controls/IconButton";
// import { useNavigate } from "react-router-dom";
// import { handleGoogleLogin } from "../../utils/CommonFunctions";
// import { login } from "../../api/auth/auth.api";
// import { useDispatch } from "react-redux";
// import { setUser } from "../../redux/slice/userSlice";
// import { setTokenAtLocalStorage } from "../../utils/Storage";
// import { setToken } from "../../redux/slice/authSlice";
// const UserLogin = ({  onSwitchToSignUp }) => {
//   const dispatch = useDispatch();
//   const [userName, setUserName] = useState("");
//   const [userNameError, setUserNameError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [password, setPassword] = useState("");
//   const [passwordError, setPasswordError] = useState("");
//   const navigate = useNavigate();

//   const onLogin = async () => {
//     let userNameError = "";
//     let passwordError = "";
    
//     if (userName === "") {
//       userNameError = "Please enter login id";
//     }
//     if (password === "") {
//       passwordError = "Please enter password";
//     }

//     if (userNameError || passwordError) {
//       setUserNameError(userNameError);
//       setPasswordError(passwordError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await login(userName, password);
      
//       if (response.code === 0) {

//         // toast.success("Login successful!");
          
//           dispatch(setUser(response.user));
//           dispatch(setToken(response.token));
//           setTokenAtLocalStorage(response.token);
//     if(response.role=="learner"){
      
//    navigate("/home")
           
       
      
//           }
//              else{
//             toast.error("Invalid login credentials!");
//           }
        

        
       
   
//     }
//           else{
//             toast.error(response?.message || "Invalid login credentials!");
//           }
  
//   } catch (error) {
//       toast.error(error?.message || "Login failed, please try again!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col lg:flex-row h-full w-full lg:gap-[10%]">
//       {/* Left Image Section */}
//       <div className="w-full lg:w-[40%] h-[250px] lg:h-auto">
//         <img
//           src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp"
//           className="w-full h-full object-cover"
//           alt="Learning illustration"
//         />
//       </div>

//       {/* Right Form Section */}
//       <div className="w-full lg:w-[50%] flex justify-center items-center py-10 lg:py-0">
//         <div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
//           <div className="text-medium text-center">
//             Log in to continue your learning journey.
//           </div>
          
//           <Input
//             label={"Phone Number / Email ID"}
//             value={userName}
//             placeholder="Enter phone number or email id"
//             onChange={(e) => {
//               setUserName(e.target.value);
//               setUserNameError("");
//             }}
//             errorMessage={userNameError}
//             starttext={<span className="w-6"><Icon type={"user"}/></span>}
//           />

//           <Input
//             label={"Password"}
//             type={"password"}
//             value={password}
//             placeholder="Enter password"
//             onChange={(e) => {
//               setPassword(e.target.value);
//               setPasswordError("");
//             }}
//             errorMessage={passwordError}
//             starttext={<span className="w-6"><Icon type={"lock"}/></span>}
//           />

//           <Button 
//             type="primary" 
//             onClick={onLogin} 
//             showFullWidth={true} 
//             disabled={loading}
//           >
//             {loading ? "Verifying..." : "Login"}
//           </Button>

//           {/* Divider */}
//           <div className="flex items-center w-full my-4">
//             <div className="flex-grow border-t border-gray-300"></div>
//             <span className="px-3 text-gray-500 text-sm font-medium">
//               Other Login Options
//             </span>
//             <div className="flex-grow border-t border-gray-300"></div>
//           </div>

//           {/* Social Icons */}
//           {/* <div className="flex gap-5">
//             <IconButton onClick={handleGoogleLogin} iconType="google" />
//             <IconButton iconType="facebook" textColor="blue-500" />
//             <IconButton iconType="apple" />
//           </div> */}

//           {/* Signup link */}
//           <div>
//             <div className="text-sm text-center">
//               Don't have an account?{" "}
//               <span 
//                 className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer" 
//                 onClick={() => navigate("/usersignupsteps")}
//               >
//                 Sign up
//               </span>
//             </div>
//             <div className="text-sm text-center">
//               <span 
//                 className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer mt-1" 
//                 onClick={() => navigate("/instructorsignupsteps")}
//               >
//                 Sign up with your organization?{" "}
//               </span>
              
//                  <div className="text-sm text-center">
//               <span 
//                 className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer mt-1" 
//                 onClick={() => navigate("/instructor/login")}
//               >
//               Login with your organization?{" "}
//               </span>
//             </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserLogin;

import { useState } from "react";
import Icon from "../../assets/icons/Icon";
import Button from "../controls/Button";
import Input from "../controls/Input";
import { toast } from "react-toastify";
import IconButton from "../controls/IconButton";
import { useNavigate } from "react-router-dom";
import { handleGoogleLogin } from "../../utils/CommonFunctions";
import { login } from "../../api/auth/auth.api";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slice/userSlice";
import { setTokenAtLocalStorage } from "../../utils/Storage";
import { setToken } from "../../redux/slice/authSlice";
const UserLogin = ({isModal,onSave }) => {
  const dispatch = useDispatch();
  const [userName, setUserName] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const onLogin = async () => {
    let userNameError = "";
    let passwordError = "";
    
    if (userName === "") {
      userNameError = "Please enter login id";
    }
    if (password === "") {
      passwordError = "Please enter password";
    }

    if (userNameError || passwordError) {
      setUserNameError(userNameError);
      setPasswordError(passwordError);
      return;
    }

    try {
      setLoading(true);
      const response = await login(userName, password);
      
      if (response.code === 0) {

        // toast.success("Login successful!");
          
          dispatch(setUser(response.user));
          dispatch(setToken(response.token));
          setTokenAtLocalStorage(response.token);
    if(response.role=="learner"){
      if(onSave){
        onSave();
      }
      else{
 navigate("/home")
      }
      
  
           
       
      
          }
             else{
            toast.error("Invalid login credentials!");
          }
        

        
       
   
    }
          else{
            toast.error(response?.message || "Invalid login credentials!");
          }
  
  } catch (error) {
      toast.error(error?.message || "Login failed, please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-full w-full lg:gap-[10%]">
      {/* Left Image Section */}
     {!isModal && <div className="w-full lg:w-[40%] h-[250px] lg:h-auto">
        <img
          src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp"
          className="w-full h-full object-cover"
          alt="Learning illustration"
        />
      </div>
}
      {/* Right Form Section */}
      <div className={`w-full lg:${isModal ? "w-[100%]" : "w-[50%]"} flex justify-center items-center py-10 lg:py-0`}>
        <div className="flex flex-col justify-center items-center w-full sm:w-[350px] gap-5 px-5">
         {!isModal && <div className="text-medium text-center">
            Log in to continue your learning journey.
          </div>}
          
          <Input
            label={"Phone Number / Email ID"}
            value={userName}
            placeholder="Enter phone number or email id"
            onChange={(e) => {
              setUserName(e.target.value);
              setUserNameError("");
            }}
            errorMessage={userNameError}
            starttext={<span className="w-6"><Icon type={"user"}/></span>}
          />

          <Input
            label={"Password"}
            type={"password"}
            value={password}
            placeholder="Enter password"
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
            }}
            errorMessage={passwordError}
            starttext={<span className="w-6"><Icon type={"lock"}/></span>}
          />

          <Button 
            type="primary" 
            onClick={onLogin} 
            showFullWidth={true} 
            disabled={loading}
          >
            {loading ? "Verifying..." : "Login"}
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
          {/* <div className="flex gap-5">
            <IconButton onClick={handleGoogleLogin} iconType="google" />
            <IconButton iconType="facebook" textColor="blue-500" />
            <IconButton iconType="apple" />
          </div> */}

          {/* Signup link */}
          <div>
            <div className="text-sm text-center">
              Don't have an account?{" "}
              <span 
                className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer" 
                onClick={() =>{ navigate("/usersignupsteps")}}
              >
                Sign up
              </span>
            </div>
            {!isModal && <div className="text-sm text-center">
              <span 
                className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer mt-1" 
                onClick={() => navigate("/instructorsignupsteps")}
              >
                Sign up with your organization?{" "}
              </span>
              
                 <div className="text-sm text-center">
              <span 
                className="text-blue-700 hover:text-blue-500 font-semibold cursor-pointer mt-1" 
                onClick={() => navigate("/instructor/login")}
              >
              Login with your organization?{" "}
              </span>
            </div>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;