import { Routes, Route } from 'react-router-dom'
import PrivateRoute from './routes/PrivateRoute'
import Layout from './components/Layout/Layout'
import ListingPage from './components/listing/ListingPage'
import Home from './components/home/Home'
import { ToastContainer } from 'react-toastify'
import UserProfile from './components/user/UserProfile'
import Tutors from './components/tutors/Tutors'
import UserLogin from './components/user/UserLogin'
import UserSignUp from './components/user/UserSignUp'
import UserSignUpSteps from './components/user/UserSignUpSteps'
import InstructorHome from './components/instructor/home/InstructorHome'
import InstructorLogin from './components/instructor/InstructorLogin'
import CreateListing from './components/listing/CreateListing'
import InstructorListingPage from './components/listing/InstructorListingPage'
import ViewListing from './components/listing/ViewListing'
import ApplicationStatusPage from './components/controls/ApplicationStatusPage'
import InstructorLayout from './components/layout/InstructorLayout'
import InstructorParticipant from './components/instructor/participant/InstructorParticipant'
import InstructorPayment from './components/instructor/payment/InstructorPayment'
import InstructorSignupSteps from "./components/instructor/signupsteps/InstructorSignupSteps";
import InstructorProfile from './components/instructor/profile/InstructorProfile'
import InstructorEditProfile from './components/instructor/profile/instructorEditProfile'

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
     
        <Route path="/signup" element={<UserSignUp />} />
        <Route path="/usersignupsteps" element={<UserSignUpSteps />} />
        <Route path="/instructor/login" element={<InstructorLogin />} />
        <Route path="/instructorsignupsteps" element={<InstructorSignupSteps />} />
              <Route path="/createlisting" element={<CreateListing />} />
             
                    <Route path="/instructoreditprofile" element={<InstructorEditProfile />} />
                      <Route path="/applicationstatus" element={<ApplicationStatusPage />} />
             
           <Route path="/viewlisting" element={<ViewListing />} />
        {/* Protected Student Routes with Layout */}
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/listingpage/:type" element={<ListingPage />} />
            <Route path="/userprofile" element={<UserProfile />} />
            <Route path="/tutors" element={<Tutors />} />
               <Route path="/login" element={<UserLogin />} />
            {/* Add other student protected routes here */}
          </Route>
        </Route>

        {/* Protected Instructor Routes with InstructorLayout */}
        <Route element={<PrivateRoute />}>
          <Route element={<InstructorLayout />}>
            <Route path="/instructor/home" element={<InstructorHome />} />
            <Route path="/instructor/listing" element={<InstructorListingPage />} />
                 <Route path="/instructor/participant" element={<InstructorParticipant />} />
                      <Route path="/instructor/payment" element={<InstructorPayment />} />
      
         
          
               <Route path="/instructorprofile" element={<InstructorProfile />} />

            {/* Add other instructor protected routes here */}
          </Route>
        </Route>
      </Routes>
      
      <ToastContainer
        position="top-center"
        draggable
        pauseOnHover
        theme="light"
        closeOnClick
        autoClose={5000}
      />
    </>
  )
}

export default App