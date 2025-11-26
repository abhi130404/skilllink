import { useSelector } from "react-redux";
import BarChart from "../../controls/BarChart";
import Button from "../../controls/Button";
import DetailRow from "../../controls/DetailRow";
import DetailTable from "../../controls/DetailTable";
import ImagePreview from "../../controls/ImagePreview";
import PageSection from "../../controls/PageSection";
import SideBySideLayout from "../../controls/SideBySideLayout";
import { selectUser } from "../../../redux/slice/userSlice";
import { useState } from "react";
import PageLayout from "../../controls/PageLayout";
import Input from "../../controls/Input";
import Select from "../../controls/Select";

const InstructorEditProfile=()=>{
   const user=useSelector(selectUser);
   const [isEditMode,setIsEditMode]=useState(false);
   const [name,setName]=useState("");
   const [experience,setExperience]=useState(0);
   


 

const leftSideContent = (
    <div className="gap-5 flex flex-col w-full">
  <div className="flex flex-col gap-5 justify-center items-center">
    <div className="text-blue-500 hover:text-blue-400 cursor-pointer" onClick={()=>{}}>Edit Profile</div>
   <ImagePreview imagePath={user?.profileImagePath}
   showDefaultUserAvatar={true}
   size="lg"/>

   <div className="text-(--text-gray) text-center">
       <div className="text-medium">{user?.name}</div>
 <div>
  Joined SkillLink on {new Date(user?.createdAt).toLocaleDateString("en-GB")}
</div>

   </div>
   
  </div>
               <DetailTable showInline={true} title={""}> 
              <DetailRow label={"Experience"} value={user?.experience} showInline={true}/> 
                <DetailRow label={"Rating"} value={user?.rating} showInline={true}/> 
            <DetailRow label={"Price"} value={user?.price} showInline={true}/>
             <DetailRow label={"Location"} value={user?.location} showInline={true}/>
              </DetailTable>
  </div>
);

const rightSideContent = (
  <div className="flex flex-col gap-5">
       <PageSection title={"Bio"}>
  <div>{user?.bio}</div>
   </PageSection>
   <PageSection title={"Specialties"}>
    <div className="flex gap-5 flex-wrap">
      
    </div>
   </PageSection>
   <PageSection title={"Availability"}>
    <div className="flex gap-5 flex-wrap">
 
    </div>
   </PageSection>
  
  </div>
);

return(
    <PageLayout title={"Edit profile"}>
        <div className="flex flex-col gap-5">
 <PageSection title={"Basic Details"}>
        <div className="grid grid-cols-3 gap-5">
            <Input label={"Name"} value={name} onChange={(e)=>{setName(e.target.value)}}/>
            <div className="flex">
              <Input
  label="Experience"
  type="number"
  endtext={"In years"}
  value={experience}
  onChange={(e) => {
    setExperience( e.target.value);
  }}/>
               
            </div>
                  
                        <Input label={"Name"} value={name} onChange={(e)=>{setName(e.target.value)}}/>
        </div>
        </PageSection>
        </div>
        
   
        </PageLayout>

)
}
export default InstructorEditProfile;