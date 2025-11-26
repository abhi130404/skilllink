import { useDispatch, useSelector } from "react-redux";
import BarChart from "../../controls/BarChart";
import Button from "../../controls/Button";
import DetailRow from "../../controls/DetailRow";
import DetailTable from "../../controls/DetailTable";
import ImagePreview from "../../controls/ImagePreview";
import PageSection from "../../controls/PageSection";
import SideBySideLayout from "../../controls/SideBySideLayout";
import Input from "../../controls/Input";
import { selectUser, setUser } from "../../../redux/slice/userSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PopupModal from "../../controls/PopupModal";
import ImageUpload from "../../controls/ImageUpload";
import TextArea from "../../controls/TextArea";
import QuillEditor from "../../controls/QuillEditor";
import TimeSlot from "../../controls/TimeSlot";
import Icon from "../../../assets/icons/Icon";
import { currencySymbol, getDialCode } from "../../../utils/CommonFunctions";
import Select from "../../controls/Select";
import Autocompletesearch from "../../controls/Autocompletesearch";
import { interestedSkills } from "../../user/fields";
import { uploadSingleFile } from "../../../api/fileUpload/upload";
import { updateInstructor } from "../../../api/instructor/Auth.api";
import { toast } from "react-toastify";

const InstructorProfile = () => {
  const user = useSelector(selectUser);
  const [profileImage, setProfileImage] = useState(null);
  const [bio, setBio] = useState(user?.bio || "");
  const [availability, setAvailability] = useState(user?.availability || {});
 const [selectedDays, setSelectedDays] = useState(Object.keys(user?.availability || {}));
  const [selectedSpecialists, setSelectedSpecialists] = useState(user?.specialties || []);
  const [phoneNoError,setPhoneNoError]=useState("");
  const [emailIdError,setEmailIdError]=useState("");
  const [specialistSearchText, setSpecialistSearchText] = useState("");
  const daysList = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const dispatch=useDispatch();
   const [loading,setLoading]=useState(false);
const toggleDay = (day) => {
  let updatedSelectedDays = [...selectedDays];
  
  if (updatedSelectedDays.includes(day)) {
    // Remove day from selected days
    updatedSelectedDays = updatedSelectedDays.filter((d) => d !== day);
    
    // Remove day from availability object
    const updatedAvailability = { ...availability };
    delete updatedAvailability[day];
    setAvailability(updatedAvailability);
  } else {
    // Add day to selected days
    updatedSelectedDays.push(day);
    
    // Initialize timeSlots for day if not exists
    if (!availability[day]) {
      setAvailability({ 
        ...availability, 
        [day]: [] 
      });
    }
  }
  
  setSelectedDays(updatedSelectedDays);
};
   const updateDaySlots = (day, slots) => {
    setAvailability({
      ...availability,
      [day]: slots,
    });
  };

  const uploadImagesToServer = async (file) => {
    let uploadurl = "";
    try {
      const response = await uploadSingleFile(file);
      console.log("response", response);
      if (response.code === 0) {
        uploadurl = response.fileUrl;
      } else {
        toast.error(response?.message || "Failed to save image");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to save image");
    }
    return uploadurl;
  };



  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    experience: user?.experience || "",
    rating: user?.rating || "",
    price: user?.price || "",
    location: user?.location || "",
    bio: user?.bio || "",
    profileImagePath: user?.profileImagePath || "",
    emailID: user?.emailID || "",
    mobileNo: user?.mobileNo || "",
    gender: user?.gender || "",
    type: user?.type || "individual",
    gstin: user?.gstin || "",
    pan: user?.pan || "",
    adharNo: user?.adharNo || "",
    accountNo: user?.accountNo || "",
    ifscCode: user?.ifscCode || "",
    bankName: user?.bankName || "",
    address: {
      lineAddress: user?.address?.lineAddress || "",
      lineAddress2: user?.address?.lineAddress2 || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      pincode: user?.address?.pincode || "",
      landmark: user?.address?.landmark || "",
    }
  });

  const navigate = useNavigate();

 const handleEditClick = () => {
  setIsModalOpen(true);
  // Initialize form data with current user data
  setFormData({
    name: user?.name || "",
    experience: user?.experience || "",
    rating: user?.rating || "",
    price: user?.price || "",
    location: user?.location || "",
    bio: user?.bio || "",
    profileImagePath: user?.profileImagePath || "",
    emailID: user?.emailID || "",
    mobileNo: user?.mobileNo || "",
    gender: user?.gender || "",
    type: user?.type || "individual",
    gstin: user?.gstin || "",
    pan: user?.pan || "",
    adharNo: user?.adharNo || "",
    accountNo: user?.accountNo || "",
    ifscCode: user?.ifscCode || "",
    bankName: user?.bankName || "",
    address: {
      lineAddress: user?.address?.lineAddress || "",
      lineAddress2: user?.address?.lineAddress2 || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      pincode: user?.address?.pincode || "",
      landmark: user?.address?.landmark || "",
    }
  });
  setBio(user?.bio || "");
  setSelectedSpecialists(user?.specialties || []);
  setAvailability(user?.availability || {});
  
  // FIX: Initialize selectedDays with the keys from user's availability
  setSelectedDays(Object.keys(user?.availability || {}));
};

  const handleSave = async() => {
    console.log("selectedpsecialties",selectedSpecialists);
    let phoneNoError="";
    let emailIdError="";
    if(formData?.mobileNo==""){
    phoneNoError="Please enter phone no";
    }
    if(formData?.emailID ==""){
      emailIdError="Please enter email id";
    }

    if(phoneNoError!=="" || emailIdError==""){
      setPhoneNoError(phoneNoError);
      setEmailIdError(emailIdError);
      return;
    }
    // Prepare complete data for saving
    const saveData = {
      ...formData,
      bio,
      specialties: selectedSpecialists,
      availability,
      profileImagePath: formData.profileImagePath // This should be updated with the uploaded image URL
    };
     console.log("Saving data:", saveData);
     setLoading(true);
    try{
      const response=await updateInstructor(user?._id,saveData);
      if(response.code==0){
    setIsModalOpen(false);
    dispatch(setUser(response.data));
    toast.success("Profile updated successfully");
      }
      else{
        toast.error(response?.message || "Failed to update profile");
      }
    // Add your save logic here (API call, Redux dispatch, etc.)
    

    }
    catch(error){
  toast.error(error?.message || "Failed to update profile");
    }
    finally{
   setLoading(false);
    }
  
    // Optionally show a success message
  };

const handleCancel = () => {
  setIsModalOpen(false);
  // Reset form data to original values
  setFormData({
    name: user?.name || "",
    experience: user?.experience || "",
    rating: user?.rating || "",
    price: user?.price || "",
    location: user?.location || "",
    bio: user?.bio || "",
    profileImagePath: user?.profileImagePath || "",
    emailID: user?.emailID || "",
    mobileNo: user?.mobileNo || "",
    gender: user?.gender || "",
    type: user?.type || "individual",
    gstin: user?.gstin || "",
    pan: user?.pan || "",
    adharNo: user?.adharNo || "",
    accountNo: user?.accountNo || "",
    ifscCode: user?.ifscCode || "",
    bankName: user?.bankName || "",
    address: {
      lineAddress: user?.address?.lineAddress || "",
      lineAddress2: user?.address?.lineAddress2 || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      pincode: user?.address?.pincode || "",
      landmark: user?.address?.landmark || "",
    }
  });
  setBio(user?.bio || "");
  setSelectedSpecialists(user?.specialties || []);
  setAvailability(user?.availability || {});
  
  // FIX: Reset selectedDays to original user availability days
  setSelectedDays(Object.keys(user?.availability || {}));
};

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddressChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
    }));
  };

    const handleSpecialtySelect = (item) => {
    // Check if already exists to avoid duplicates
    const alreadyExists = selectedSpecialists.some(
      specialty => specialty.code === item.code
    );
    
    if (!alreadyExists) {
      setSelectedSpecialists(prev => [
        ...prev,
        {
          name: item.name,
          parentCode: item.parentCode,
          code: item.code,
        },
      ]);
    }
    setSpecialistSearchText(""); // Clear search text
  };

  const leftSideContent = (
    <div className="gap-5 flex flex-col w-full">
      <div className="flex flex-col gap-5 justify-center items-center">
        <ImagePreview 
          imagePath={user?.profileImagePath}
          showDefaultUserAvatar={true}
          size="lg"
        />
        <div className="text-(--text-gray) text-center">
          <div className="text-medium">{user?.name}</div>
          <div>
            Joined SkillLink on {new Date(user?.createdAt).toLocaleDateString("en-GB")}
          </div>
          <div className="mt-2">
            <Button 
              type="secondary" 
              showFullWidth={true} 
              onClick={handleEditClick}
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </div>
      <DetailTable showInline={true} title={""}>
        <DetailRow label={"Experience"} value={user?.experience+" year"} showInline={true}/>
        <DetailRow label={"Rating"} value={user?.rating} showInline={true}/>
        <DetailRow label={"Price"} value={user?.price+" /per hrs"} showInline={true}/>
        {/* <DetailRow label={"Location"} value={user?.location} showInline={true}/> */}
        <DetailRow label={"Type"} value={user?.type} showInline={true}/>
        <DetailRow label={"Status"} value={user?.status} showInline={true}/>
      </DetailTable>
    </div>
  );

  const rightSideContent = (
    <div className="flex flex-col gap-5">
      <PageSection title={"Bio"}>
    <div dangerouslySetInnerHTML={{ __html: user?.bio }} />

      </PageSection>
      
      <PageSection title={"Specialties"}>
        <div className="flex gap-5 flex-wrap">
          {user?.specialties?.map((specialty, index) => (
            <Button key={index} type="secondary">
              {specialty.name}
            </Button>
          ))}
        </div>
      </PageSection>
      
   <PageSection title={"Availability"}>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
    {Object.keys(user?.availability || {}).map((day) => (
      <div
        key={day}
        className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 hover:shadow-md transition"
      >
        {/* Day Header */}
        <div className="font-semibold text-lg text-gray-700 mb-3 border-b border-gray-200 pb-2">
          {day}
        </div>

        {/* Time Slots */}
        <div className="space-y-2">
          {user?.availability[day]?.length > 0 ? (
            user.availability[day].map((slot, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded-md border border-gray-200"
              >
                <span className="font-medium text-gray-600">{slot.startTime}</span>
                <span className="text-gray-400">→</span>
                <span className="font-medium text-gray-600">{slot.endTime}</span>
              </div>
            ))
          ) : (
            <div className="text-gray-400 text-center text-sm">No slots</div>
          )}
        </div>
      </div>
    ))}
  </div>
</PageSection>


 
      <PageSection title={"Address"}>
        <DetailTable showInline={true}>
                <DetailRow label={"Line Address 1"} value={user?.address?.lineAddress1} showInline={true}/>
                     <DetailRow label={"Line Address 2"} value={user?.address?.lineAddress2} showInline={true}/>
          <DetailRow label={"Land Mark"} value={user?.address?.landMark} showInline={true}/>
          <DetailRow label={"City"} value={user?.address?.city} showInline={true}/>
          <DetailRow label={"State"} value={user?.address?.state} showInline={true}/>
          <DetailRow label={"Pincode"} value={user?.address?.pincode} showInline={true}/>
        </DetailTable>
      </PageSection>
    </div>
  );

  // Edit Modal Content
  const editModalContent = (
    <div className="w-full mx-auto flex flex-col gap-4">
      {/* CENTER IMAGE UPLOAD */}
      <div className="flex justify-center">
        <ImageUpload
          title="Profile Photo"
          imageData={formData.profileImagePath}
          onImageChange={async (file) => {
            const imageUrl = await uploadImagesToServer(file);
            handleInputChange("profileImagePath", imageUrl);
          }}
          onImagedelete={() => handleInputChange("profileImagePath", "")}
        />
      </div>

      {/* BASIC INFORMATION */}
      <PageSection title={"Basic Information"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            value={formData.name} 
            placeholder="Full Name" 
            onChange={(e) => handleInputChange("name", e.target.value)} 
            label={"Name"}
          />
          <Input 
            value={formData.emailID} 
            placeholder="Email Id" 
            onChange={(e) => {handleInputChange("emailID", e.target.value),setEmailIdError("")} }
            label={"Email Id"} 
            starttext={<span className="w-6"><Icon type={"email"}/></span>}
            errorMessage={emailIdError}
          />
          <Input 
             type={"number"}
            value={formData.mobileNo} 
            placeholder="Phone No" 
            onChange={(e) => {handleInputChange("mobileNo", e.target.value),setPhoneNoError("")} }
            label={"Phone No"} 
            starttext={getDialCode()}
            errorMessage={phoneNoError}
          />
          <Input 
               type={"number"}
            value={formData.experience} 
            placeholder="Experience" 
            onChange={(e) => handleInputChange("experience", e.target.value)} 
            label={"Experience"} 
            endtext={"Year"}
          />
          <Input 
          starttext={currencySymbol()}
               type={"number"}
            value={formData.price} 
            placeholder="Price" 
            onChange={(e) => handleInputChange("price", e.target.value)} 
            label={"Price"} 
            endtext={"Per hrs"}
          />
          <Select
            label={"Gender"}
            value={formData.gender}
            placeholder="Gender"
            onChange={(e) => handleInputChange("gender", e.target.value)}
            options={[
              { label: "Male", value: "Male" },
              { label: "Female", value: "Female" }
            ]}
          />
         
          {/* <Input 
            value={formData.location} 
            placeholder="Location" 
            onChange={(e) => handleInputChange("location", e.target.value)} 
            label={"Location"}
          /> */}
        </div>
      </PageSection>

      {/* BIO FULL WIDTH */}
      <PageSection>
              <QuillEditor
        label="Bio"
        value={bio}
        onChange={(v) => setBio(v)}
        minHeight="100px"
      />
      </PageSection>


      {/* SPECIALTIES */}
      <PageSection title={"Specialties"}>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2">
          <Autocompletesearch
    value={specialistSearchText}
    label="Search or select specialist"
    data={interestedSkills}
    filterKey={["name"]}
    defaultDataCount={100}
    onChange={(value) => {
      setSpecialistSearchText(value);
    }}
    onSelect={handleSpecialtySelect} // Use the new handler
    clearInputValueAfterSelect={true}
    placeholder="Search specialist"
    renderSuggestion={(item, index) => (
      <div>{item.name}</div>
    )}
  />

          </div>

          <div className="flex gap-5 flex-wrap">
            {selectedSpecialists?.map((subject, index) => (
              <Button 
                key={index} 
                type="secondary"
           
              >
                {subject.name}    <span
                                                    onClick={() => {
                  // Remove specialty on click
                  setSelectedSpecialists(prev => 
                    prev.filter((_, i) => i !== index)
                  );
                }}
                                                className="w-5 ml-1 text-red-600 hover:text-400 cursor-pointer"
                                            >
                                                <Icon type={"remove"}/>
                                            </span>
              </Button>
            ))}
          </div>
        </div>
      </PageSection>

      {/* AVAILABILITY */}
      <PageSection title={"Availability"}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {daysList.map((day) => (
            <button
              key={day}
              type="button"
              className={`border rounded-lg cursor-pointer px-4 py-2 ${
                selectedDays.includes(day)
                  ? "bg-blue-500 text-white"
                  : "bg-white"
              }`}
              onClick={() => toggleDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

        {/* TimeSlots for each selected day */}
        <div className="mt-6  grid grid-cols-1 sm:grid-cols-2 gap-5">
          {selectedDays.map((day) => (
            <div key={day}>
              <h3 className="text-lg font-medium mb-2">{day}</h3>
              <TimeSlot
                timeSlots={availability[day] || []}
                onTimeSlotsChange={(slots) => updateDaySlots(day, slots)}
              />
            </div>
          ))}
        </div>
      </PageSection>

      {/* BANK DETAILS */}
      {/* <PageSection title={"Bank Details"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            value={formData.accountNo} 
            placeholder="Account Number" 
            onChange={(e) => handleInputChange("accountNo", e.target.value)} 
            label={"Account Number"}
          />
          <Input 
            value={formData.bankName} 
            placeholder="Bank Name" 
            onChange={(e) => handleInputChange("bankName", e.target.value)} 
            label={"Bank Name"}
          />
          <Input 
            value={formData.ifscCode} 
            placeholder="IFSC Code" 
            onChange={(e) => handleInputChange("ifscCode", e.target.value)} 
            label={"IFSC Code"}
          />
        </div>
      </PageSection> */}

      {/* ADDRESS */}
      {/* <PageSection title={"Address"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            value={formData.address.lineAddress} 
            placeholder="Address Line 1" 
            onChange={(e) => handleAddressChange("lineAddress", e.target.value)} 
            label={"Address Line 1"}
          />
          <Input 
            value={formData.address.lineAddress2} 
            placeholder="Address Line 2" 
            onChange={(e) => handleAddressChange("lineAddress2", e.target.value)} 
            label={"Address Line 2"}
          />
          <Input 
            value={formData.address.city} 
            placeholder="City" 
            onChange={(e) => handleAddressChange("city", e.target.value)} 
            label={"City"}
          />
          <Input 
            value={formData.address.state} 
            placeholder="State" 
            onChange={(e) => handleAddressChange("state", e.target.value)} 
            label={"State"}
          />
          <Input 
            value={formData.address.pincode} 
            placeholder="Pincode" 
            onChange={(e) => handleAddressChange("pincode", e.target.value)} 
            label={"Pincode"}
          />
          <Input 
            value={formData.address.landmark} 
            placeholder="Landmark" 
            onChange={(e) => handleAddressChange("landmark", e.target.value)} 
            label={"Landmark"}
          />
        </div>
      </PageSection> */}

      {/* DOCUMENT DETAILS */}
      {/* <PageSection title={"Document Details"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            value={formData.gstin} 
            placeholder="GSTIN" 
            onChange={(e) => handleInputChange("gstin", e.target.value)} 
            label={"GSTIN"}
          />
          <Input 
            value={formData.pan} 
            placeholder="PAN" 
            onChange={(e) => handleInputChange("pan", e.target.value)} 
            label={"PAN"}
          />
          <Input 
            value={formData.adharNo} 
            placeholder="Aadhar Number" 
            onChange={(e) => handleInputChange("adharNo", e.target.value)} 
            label={"Aadhar Number"}
          />
        </div>
      </PageSection> */}
    </div>
  );

  return (
    <div className="p-4">
      <SideBySideLayout 
        leftSideContent={leftSideContent}
        rightSideContent={rightSideContent}
      />
      
      {/* Edit Profile Modal */}
      {isModalOpen &&
      <PopupModal
        loading={loading}
        onClose={handleCancel}
        title="Edit Profile"
        buttons={[
          {label:"Cancel", type:"secondary", onClick:handleCancel},
          {label:"Save Changes", iconType:"save", type:"primary", onClick:handleSave}
        ]}
      >
        {editModalContent}
      </PopupModal>}
    </div>
  );
};

export default InstructorProfile;