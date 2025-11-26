import { useDispatch, useSelector } from "react-redux";
import BarChart from "../controls/BarChart";
import Button from "../controls/Button";
import DetailRow from "../controls/DetailRow";
import DetailTable from "../controls/DetailTable";
import ImagePreview from "../controls/ImagePreview";
import PageSection from "../controls/PageSection";
import SideBySideLayout from "../controls/SideBySideLayout";
import { selectUser, setUser } from "../../redux/slice/userSlice";
import { useState, useEffect } from "react";
import PopupModal from "../controls/PopupModal";
import ImageUpload from "../controls/ImageUpload";
import { getDialCode, uploadImagesToServer } from "../../utils/CommonFunctions";
import Icon from "../../assets/icons/Icon";
import { updateUserProfile } from "../../api/users/users.api";
import { toast } from "react-toastify";
import Input from "../controls/Input";
import Select from "../controls/Select";
import QuillEditor from "../controls/QuillEditor";
import Autocompletesearch from "../controls/Autocompletesearch";
import { interestedSkills, learningFields } from "./fields";

const UserProfile = () => {
  const user = useSelector(selectUser);
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  // Form state that matches user schema
  const [formData, setFormData] = useState({
    role: user?.role || "learner",
    name: user?.name || "",
    mobileNo: user?.mobileNo || "",
    emailID: user?.emailID || "",
    isMobileNoVerified: user?.isMobileNoVerified || false,
    isEmailIDVerified: user?.isEmailIDVerified || false,
    profileImage: user?.profileImage || "",
    isDeleted: user?.isDeleted || false,
    skills: user?.skills || [],
    schoolName: user?.schoolName || "",
    grade: user?.grade || "",
    bio: user?.bio || "",
    learningGoals: user?.learningGoals || [],
    expertise: user?.expertise || [],
 socialLinks: {
  linkedin: user?.socialLinks?.linkedin || "",
  twitter: user?.socialLinks?.twitter || "",
  website: user?.socialLinks?.website || "",
  facebook: user?.socialLinks?.facebook || "",
  instagram: user?.socialLinks?.instagram || "",
  youtube: user?.socialLinks?.youtube || ""
},
    status: user?.status || "active"
  });

  // Local state for form inputs
  const [schoolName, setSchoolName] = useState(user?.schoolName || "");
  const [grade, setGrade] = useState(user?.grade || "");
  const [specialistSearchText, setSpecialistSearchText] = useState("");
  const [learningFieldSearchText, setLearningFieldSearchText] = useState("");
  const [selectedSpecialists, setSelectedSpecialists] = useState(user?.skills || []);
  const [selectedLearningGoals, setSelectedLearningGoals] = useState(user?.learningGoals || []);
  const [filteredInterestedSkills, setFilteredInterestedSkills] = useState([]);

  // Filter interested skills based on selected learning goals
  useEffect(() => {
    if (selectedLearningGoals.length > 0) {
      const filteredSkills = interestedSkills.filter(skill => 
        selectedLearningGoals.some(goal => goal.code === skill.parentCode)
      );
      setFilteredInterestedSkills(filteredSkills);
    } else {
      setFilteredInterestedSkills([]);
    }
  }, [selectedLearningGoals]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      // Handle nested fields like socialLinks
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Handle skill selection
  const handleSkillSelect = (item) => {
    if (!selectedSpecialists.find(skill => skill.code === item.code)) {
      const newSkill = {
        name: item.name,
        parentCode: item.parentCode || "",
        code: item.code
      };
      setSelectedSpecialists(prev => [...prev, newSkill]);
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill]
      }));
    }
    setSpecialistSearchText("");
  };

  // Handle learning goal selection
  const handleLearningGoalSelect = (item) => {
    if (!selectedLearningGoals.find(goal => goal.code === item.code)) {
      const newGoal = {
        name: item.name,
        code: item.code
      };
      setSelectedLearningGoals(prev => [...prev, newGoal]);
      setFormData(prev => ({
        ...prev,
        learningGoals: [...prev.learningGoals, newGoal]
      }));
    }
    setLearningFieldSearchText("");
  };

  // Remove skill
  const removeSkill = (index) => {
    const skillToRemove = selectedSpecialists[index];
    setSelectedSpecialists(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  // Remove learning goal
  const removeLearningGoal = (index) => {
    const goalToRemove = selectedLearningGoals[index];
    
    // Remove the learning goal
    setSelectedLearningGoals(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      learningGoals: prev.learningGoals.filter((_, i) => i !== index)
    }));

    // Remove all skills that belong to this learning goal
    const skillsToKeep = selectedSpecialists.filter(skill => 
      skill.parentCode !== goalToRemove.code
    );
    
    setSelectedSpecialists(skillsToKeep);
    setFormData(prev => ({
      ...prev,
      skills: skillsToKeep
    }));
  };

  

  // Static data for achievements, projects, etc.
  const userData = {
    name: user?.name,
    school: "Crestwood High School",
    joinedDate: "2022",
    grade: "11th",
    major: "Computer Science",
    subject: ["Mathematics", "Physics", "Computer Science", "Chemistry", "Biology"],
    achievements: [
      {
        id: 1,
        label: "Top Performer",
        image: "https://s3.distributorcentral.com/uploads/0/7/07D328B0725F2A4B007A30521DA49808.jpg",
        description: "Awarded for achieving highest sales in Q1",
        date: "2025-03-10",
        level: "Gold",
        points: 100,
      },
      {
        id: 2,
        label: "5 Years Milestone",
        image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQaeXHxdCvS_E_SuFFORzB1uaC2Qh0v5P7LAIU5E73Qv2Sp159Y",
        description: "Recognized for 5 years of dedicated service",
        date: "2025-01-01",
        level: "Silver",
        points: 50,
      },
      {
        id: 3,
        label: "Team Player",
        image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQaeXHxdCvS_E_SuFFORzB1uaC2Qh0v5P7LAIU5E73Qv2Sp159Y",
        description: "Awarded for outstanding teamwork and collaboration",
        date: "2024-12-20",
        level: "Bronze",
        points: 30,
      }
    ],
    projects: [
      {
        id: 1,
        title: "Appointment Scheduler",
        image: "https://example.com/appointment-scheduler.png",
        description: "A React-based system for managing customer appointments with integrated tooltips and calendar views.",
        technologies: ["React", "Node.js", "Firebase"],
        status: "In Progress",
        startDate: "2025-01-15",
        endDate: null,
        link: "https://yourprojectdemo.com",
        github: "https://github.com/yourname/appointment-scheduler",
        teamMembers: ["Xyz", "John Doe"],
      },
      {
        id: 2,
        title: "E-Commerce Dashboard",
        image: "https://example.com/ecommerce-dashboard.png",
        description: "A responsive dashboard for sellers to manage orders, inventory, and analytics.",
        technologies: ["React", "Express", "MongoDB"],
        status: "Completed",
        startDate: "2024-06-01",
        endDate: "2024-09-30",
        link: "https://ecom-dashboard-demo.com",
        github: "https://github.com/yourname/ecom-dashboard",
        teamMembers: ["Xyz"],
      },
      {
        id: 3,
        title: "AI Chat Assistant",
        image: "https://example.com/ai-chat-assistant.png",
        description: "A chatbot powered by OpenAI API integrated into a support system.",
        technologies: ["Next.js", "OpenAI", "Tailwind CSS"],
        status: "Planned",
        startDate: null,
        endDate: null,
        link: null,
        github: null,
        teamMembers: ["Xyz", "Sarah Lee"],
      },
    ],
    activities: [
      {
        title: "Courses Completed",
        count: 5,
      },
      {
        title: "Events Attended",
        count: 10,
      },
      {
        title: "Students Mentored",
        count: 5,
      },
    ],
  };

  const sampleData = [
    { label: 'Jan', value: 65 },
    { label: 'Feb', value: 59 },
    { label: 'Mar', value: 80 },
    { label: 'Apr', value: 81 },
    { label: 'May', value: 56 },
    { label: 'Jun', value: 55 },
  ];

  const leftSideContent = (
    <div className="gap-5 flex flex-col w-full">
      <div className="flex flex-col gap-5 justify-center items-center">
        <ImagePreview 
          imagePath={user?.profileImage || "https://i.pinimg.com/564x/75/dc/a5/75dca585ba35efa93056384e480bfb26.jpg"}
          showDefaultUserAvatar={true}
          size="lg"
        />
        <div className="text-(--text-gray) text-center">
          <div className="text-medium">{user?.name}</div>
          <div>Student at {user?.schoolName}</div>
          <div>Joined SkillLink on {new Date(user?.createdAt).toLocaleDateString("en-GB")}</div>
          <div className="mt-2">
            <Button
              type="secondary"
              showFullWidth={true}
              onClick={() => setShowEditModal(true)}
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </div>
      <DetailTable showInline={true} title={"Education"}>
        <DetailRow label={"School"} value={user?.schoolName} showInline={true} width="5px"/>
        <DetailRow label={"Grade"} value={user?.grade ? `${user.grade}th` : ""} showInline={true} width="5px"/>
        <DetailRow 
          label={"Major"} 
          value={user?.learningGoals?.length > 0 ? user.learningGoals.map(c => c.name).join(", ") : ""} 
          showInline={true} 
          width="5px"
        />
      </DetailTable>
    </div>
  );

  const rightSideContent = (
    <div className="flex flex-col gap-5">
      <PageSection title={"Subject"}>
        <div className="flex gap-5 flex-wrap">
          {user?.skills?.map((skill, index) => (
            <Button key={index} type="secondary">
              {skill?.name}
            </Button>
          ))}
        </div>
      </PageSection>
      <PageSection title={"Achievements"}>
        <div className="flex gap-5 flex-wrap">
          {userData.achievements.map((achievement, index) => (
            <ImagePreview
              key={achievement.id}
              imagePath={achievement.image}
              displayType="normal"
              size="lg"
              title={achievement.label}
              titleClass={"font-semibold"}
            />
          ))}
        </div>
      </PageSection>
      <PageSection title={"Projects"}>
        <div className="flex gap-5 flex-wrap">
          {userData.projects.map((project, index) => (
            <div key={project.id} className="rounded-lg sm:w-[300px] w-full border border-[#d7d5e2] p-4 gap-5">
              <div className="font-semibold">{project.title}</div>
              <span className="text-blue-600 hover:text-blue-500 cursor-pointer">View project</span>
            </div>
          ))}
        </div>
      </PageSection>
      <PageSection title={"Activity Stats"}>
        <div className="flex gap-5 flex-wrap">
          {userData.activities.map((activity, index) => (
            <div key={index} className="rounded-lg sm:w-[300px] w-full border border-[#d7d5e2] p-4 gap-5 bg-(--input-bg)">
              <div className="font-semibold">{activity.title}</div>
              <span className="text-medium">{activity.count}</span>
            </div>
          ))}
        </div>
      </PageSection>
      <PageSection title={"Activity"}>
        <BarChart
          data={sampleData}
          width={700}
          height={300}
          barColor="#3b82f6"
        />
      </PageSection>
    </div>
  );

  const editModalContent = (
    <div className="w-full mx-auto flex flex-col gap-4">
      {/* CENTER IMAGE UPLOAD */}
      <div className="flex justify-center">
        <ImageUpload
          title="Profile Photo"
          imageData={formData.profileImage}
          onImageChange={async (file) => {
            const imageUrl = await uploadImagesToServer(file);
            handleInputChange("profileImage", imageUrl);
          }}
          onImagedelete={() => handleInputChange("profileImage", "")}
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
          <div></div>
          <Input
            value={formData.emailID}
            placeholder="Email Id"
            onChange={(e) => handleInputChange("emailID", e.target.value)}
            label={"Email Id"}
            starttext={<span className="w-6"><Icon type={"email"}/></span>}
          />
          <Input
            type={"number"}
            value={formData.mobileNo}
            placeholder="Phone No"
            onChange={(e) => handleInputChange("mobileNo", e.target.value)}
            label={"Phone No"}
            starttext={getDialCode()}
          />
          <Input
            isMandatory={true}
            label={"School Name"}
            value={schoolName}
            onChange={(e) => {
              setSchoolName(e.target.value);
              handleInputChange("schoolName", e.target.value);
            }}
          />
          <Select
            isMandatory={true}
            infoText={"Select the class/standard you are currently studying in"}
            tooltipPosition="top"
            tooltipWidth={"450px"}
            label={"Select your grade"}
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              handleInputChange("grade", e.target.value);
            }}
            options={[
              { label: "Grade 1", value: "1" },
              { label: "Grade 2", value: "2" },
              { label: "Grade 3", value: "3" },
              { label: "Grade 4", value: "4" },
              { label: "Grade 5", value: "5" },
              { label: "Grade 6", value: "6" },
              { label: "Grade 7", value: "7" },
              { label: "Grade 8", value: "8" },
              { label: "Grade 9", value: "9" },
              { label: "Grade 10", value: "10" },
              { label: "Grade 11", value: "11" },
              { label: "Grade 12", value: "12" }
            ]}
          />
        </div>
      </PageSection>

      {/* BIO FULL WIDTH */}
      <PageSection>
        <QuillEditor
          label="Bio"
          value={formData.bio}
          onChange={(v) => handleInputChange("bio", v)}
          minHeight="100px"
        />
      </PageSection>

      {/* LEARNING GOALS */}
      <PageSection title={"Learning Fields"}>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <Autocompletesearch
              value={learningFieldSearchText}
              label="Search or select learning field"
              data={learningFields} // Pass your learning goals data here
              filterKey={["name"]}
              defaultDataCount={100}
              onChange={(value) => setLearningFieldSearchText(value)}
              onSelect={handleLearningGoalSelect}
              clearInputValueAfterSelect={true}
              placeholder="Search learning goals"
              renderSuggestion={(item, index) => (
                <div>{item.name}</div>
              )}
            />
          </div>
          <div className="flex gap-5 flex-wrap">
            {selectedLearningGoals.map((goal, index) => (
              <Button key={index} type="secondary">
                {goal.name}
                <span
                  onClick={() => removeLearningGoal(index)}
                  className="w-5 ml-1 text-red-600 hover:text-red-400 cursor-pointer"
                >
                  <Icon type={"remove"}/>
                </span>
              </Button>
            ))}
          </div>
        </div>
      </PageSection>

      {/* SKILLS */}
      <PageSection title={"occupations"}>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <Autocompletesearch
              value={specialistSearchText}
              label="Search or select occupation "
              data={filteredInterestedSkills} // Use filtered skills based on learning goals
              filterKey={["name"]}
              defaultDataCount={100}
              onChange={(value) => setSpecialistSearchText(value)}
              onSelect={handleSkillSelect}
              clearInputValueAfterSelect={true}
              placeholder={selectedLearningGoals.length === 0 ? "Select learning goals first" : "Search skills"}
              disabled={selectedLearningGoals.length === 0}
              renderSuggestion={(item, index) => (
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm">{item.description}</div>
                </div>
              )}
            />
          </div>
          {selectedLearningGoals.length === 0 && (
            <div className="text-sm text-gray-500 italic">
              Please select learning goals first to see available skills
            </div>
          )}
          <div className="flex gap-5 flex-wrap">
            {selectedSpecialists.map((skill, index) => (
              <Button key={index} type="secondary">
                {skill.name}
                <span
                  onClick={() => removeSkill(index)}
                  className="w-5 ml-1 text-red-600 hover:text-red-400 cursor-pointer"
                >
                  <Icon type={"remove"}/>
                </span>
              </Button>
            ))}
          </div>
        </div>
      </PageSection>

      {/* SOCIAL LINKS */}
      <PageSection title={"Social Links"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <Input label="Facebook Username"  value={formData.socialLinks.facebook}     onChange={(e) => handleInputChange("socialLinks.facebook", e.target.value)} starttext="facebook.com/" infoText="Input your Facebook username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
        <Input label="Instagram Username"  value={formData.socialLinks.instagram}     onChange={(e) => handleInputChange("socialLinks.instagram", e.target.value)} starttext="instagram.com/" infoText="Input your instagram username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
        <Input label="LinkedIn public profile URL"   value={formData.socialLinks.linkedin}     onChange={(e) => handleInputChange("socialLinks.linkedin", e.target.value)} starttext="linkedin.com/" infoText="LinkedIn public profile URL (e.g. in/johnsmith, company/skilllink)" tooltipPosition="top" tooltipWidth="400px" />
       <Input label="Youtube Username"  value={formData.socialLinks.youtube}     onChange={(e) => handleInputChange("socialLinks.youtube", e.target.value)} starttext="youtube.com/" infoText="Input your Youtube username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
  
          {/* <Input
            value={formData.socialLinks.linkedin}
            placeholder="LinkedIn URL"
            onChange={(e) => handleInputChange("socialLinks.linkedin", e.target.value)}
            label={"LinkedIn"}
          />
          <Input
            value={formData.socialLinks.twitter}
            placeholder="Twitter URL"
            onChange={(e) => handleInputChange("socialLinks.twitter", e.target.value)}
            label={"Twitter"}
          />
          <Input
            value={formData.socialLinks.website}
            placeholder="Website URL"
            onChange={(e) => handleInputChange("socialLinks.website", e.target.value)}
            label={"Website"}
          /> */}
        </div>
      </PageSection>
    </div>
  );

  const onSave = async () => {
    setLoading(true);
    try {
      const response = await updateUserProfile(user?._id, formData);
      if (response.code === 0) {
        setShowEditModal(false);
        dispatch(setUser(response.data));
        toast.success("Profile updated successfully");
      } else {
        toast.error(response?.message || "Failed to save user");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to save user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SideBySideLayout
        leftSideContent={leftSideContent}
        rightSideContent={rightSideContent}
      />
      {showEditModal &&
        <PopupModal
          loading={loading}
          onClose={() => setShowEditModal(false)}
          title="Edit Profile"
          buttons={[
            { label: "Cancel", type: "secondary", onClick: () => setShowEditModal(false) },
            { label: "Save Changes", iconType: "save", type: "primary", onClick: onSave }
          ]}
        >
          {editModalContent}
        </PopupModal>
      }
    </>
  );
};

export default UserProfile;