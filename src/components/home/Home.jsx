import { useEffect, useState } from "react";
import Searchbar from "../controls/Searchbar";
import Tab from "../controls/Tab";
import ImagePreview from "../controls/ImagePreview";
import PageSection from "../controls/PageSection";
import Card from "../controls/Card";
import PopupModal from "../controls/PopupModal";
import DetailTable from "../controls/DetailTable";
import DetailRow from "../controls/DetailRow";
import { getAllListingForUser } from "../../api/listings/listings.api";
import { toast } from "react-toastify";
import UserViewListing from "../listing/UserViewListing";

const Home = () => {
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState("tutors");
  const [showPopupModal, setShowPopupModal] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  const [selectedType, setSelectedType] = useState("");
  const [events,setEvents]=useState([]);
  const tabs = [
    { value: "tutors", label: "Tutors" },
    { value: "events", label: "Events" },
    { value: "courses", label: "Courses" },
    { value: "workshopsAndBootcamps", label: "Workshops & Bootcamps" }
  ];
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
  };
  const tutors = [
    {
      title: "Anurag Singh",
      description: "Mathematics Tutor",
      img: "https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F7972_bigtutor2.webp?alt=media&token=96eef663-5866-4f63-b141-61d74b12c846",
      bio: "Anurag Singh is a highly experienced mathematics tutor specializing in Algebra, Calculus, and Statistics. He has helped over 200 students improve their math skills and achieve their academic goals.",
      experience: "5+ years",
      rating: "★★★★★ 4.9/5.0",
      price: "400₹/hr",
      location: "Online and New Delhi",
      specialist: ["Algebra", "Calculus", "Statistics", "SAT Math Prep"],
      availability: "Monday-Friday, 3PM-8PM"
    },
    {
      title: "Abhishek Yadav",
      description: "Science Tutor",
      img: "https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F9326_indian-teacher-guy-filming-educational-video-lecture-online-blog-standing-near-blackboard-indoors-virtual-tutoring-e-teaching-209297771.jpg?alt=media&token=4980890d-f8e0-4e67-b90f-60dfa0dde4b7",
      bio: "Abhishek Yadav brings extensive knowledge in Physics, Chemistry, and Biology. His hands-on approach and laboratory experience make complex scientific concepts accessible to students.",
      experience: "3+ years",
      rating: "★★★★★ 4.8/5.0",
      price: "500₹/hr",
      location: "Online and Mumbai, Maharashtra",
      specialist: ["Physics", "Chemistry", "Biology", "AP Science Prep"],
      availability: "Tuesday-Saturday, 4PM-9PM"
    },
    {
      title: "Jyoti Suri",
      description: "English Tutor",
      img: "https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F4277_smiling-professional-indian-female-teacher-remote-tutor-looking-webcam-speaking-giving-online-class-video-conference-call-191073519.jpg?alt=media&token=7935ac6a-803a-4f56-bb14-f85901eea07e",
      bio: "Jyoti Suri is passionate about literature and writing. She helps students develop critical thinking skills and express themselves clearly through written and verbal communication.",
      experience: "7+ years",
      rating: "★★★★★ 4.9/5.0",
      price: "400₹/hr",
      location: "Online and West Bengal",
      specialist: ["Literature Analysis", "Creative Writing", "Essay Writing", "Reading Comprehension"],
      availability: "Monday-Thursday, 5PM-9PM"
    },
    {
      title: "Priyanka Dhage",
      description: "History Tutor",
      img: "https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F9969_young-indian-female-school-teacher-smiling-warmly-embracing-diversity-and-inspiring-students-classroom-setting-photo.jpg?alt=media&token=abd5f110-f230-4a6a-8853-22abd936bf7e",
      bio: "Priyanka Dhage brings history to life with engaging storytelling and helps students understand the connections between past and present events.",
      experience: "4+ years",
      rating: "★★★★★ 4.7/5.0",
      price: "1500₹/hr",
      location: "Online and Mumbai, Maharashtra",
      specialist: ["World History", "US History", "Social Studies", "Historical Research"],
      availability: "Wednesday-Sunday, 2PM-7PM"
    }
  ]

  const fetchEvent=async()=>{
    try{
      const response=await getAllListingForUser(0,
   20,
  "",
   false,
  "event");
      if(response.code==0){
       setEvents(response.data);
      }
      else{
        toast.error(response?.message ||"Failed to fetch events");
      }

    }
    catch(error){
    toast.error(error?.message ||"Failed to fetch events");
    }
  }

  useEffect(()=>{
    fetchEvent();
  },[])

  const featuredEvents = [
    {
      "description": "Science Olympiad: national STEM contest in multiple science fields. Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive",
      "title": "Science Olympiad",
      "img": "https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F5577_ChatGPT%20Image%20Aug%2019%2C%202025%2C%2001_02_30%20PM.png?alt=media&token=24fb7116-250d-4879-ad3e-ce889344f708",
      "date": "March 15, 2024",
      "time": "9:00 AM - 4:00 PM",
      "location": "Central High School Auditorium",
      "eligibility": "Grades 9-12",
      "registration_fee": "250₹ per participant",
      "registration_deadline": "March 10, 2024",
      "prizes": "Trophies and medals for top 3 teams, scholarships for individual winners"
    },
    {
      "title": "Debate Championship",
      "description": "Annual debate on current affairs, policy, and global issues.",
      "img": "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "date": "March 20, 2024",
      "time": "10:00 AM - 6:00 PM",
      "location": "City Convention Center",
      "eligibility": "Grades 10-12",
      "registration_fee": "300₹ per team",
      "registration_deadline": "March 15, 2024",
      "prizes": "Championship trophy, individual speaker awards, debate scholarships"
    },
    {
      "title": "Math Olympiad",
      "description": "Math contest covering algebra, geometry and combinatorics.",
      "img": "https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      "date": "March 25, 2024",
      "time": "1:00 PM - 5:00 PM",
      "location": "University Mathematics Building",
      "eligibility": "Grades 8-12",
      "registration_fee": "200₹ per participant",
      "registration_deadline": "March 20, 2024",
      "prizes": "Medals for top 10 finishers, mathematical tools and books"
    },
    {
      "title": "Robotics Competition",
      "description": "Robotics competition to design, build, program, and compete.",
      "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
      "date": "April 5, 2024",
      "time": "10:00 AM - 6:00 PM",
      "location": "Tech Innovation Center",
      "eligibility": "Grades 9-12",
      "registration_fee": "500₹ per team",
      "registration_deadline": "Registration Closed",
      "prizes": "Innovation awards and tech scholarships"
    },

  ]



  return (
    <>
      <div className="flex flex-col gap-5 w-full sm:max-w-4xl mx-auto">
        <Searchbar value={searchText} placeholder="Search for events, courses, tutors or workshop" onChange={(e) => setSearchText(e)} />
        <div className="h-[300px]">
          <img
            src={"https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F8122_ChatGPT%20Image%20Aug%2013%2C%202025%2C%2007_06_25%20PM.png?alt=media&token=65ada9eb-8403-41ad-bc96-3aa79ad85d47"}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <Tab tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} showBorder={true} />
        <PageSection title={"Find a Tutor"}>
          <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-5">
            {tutors.map((tutor, index) => (
              <ImagePreview
                key={index}
                imagePath={tutor.img}
                title={tutor.title}
                description={tutor?.description}
                onClick={() => { setSelectedData(tutor), setSelectedType("tutor"), setShowPopupModal(true) }}
                size="lg"
                titleClass={"font-semibold"}
              />
            ))}
          </div>
        </PageSection>

        <PageSection title={"Featured Events"}>
          <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
            {events.map((event, index) => (
              <Card
                key={index}
                imagePath={event.images[0]}
                title={event.title}
                onClick={() => { setSelectedData(event), setSelectedType("event"), setShowPopupModal(true) }}
                       titleClass={"font-semibold"}
              />
            ))}
          </div>
        </PageSection>
        <PageSection title={"Popular Courses"}>
          <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
            {featuredEvents.map((event, index) => (
              <Card
                key={index}
                imagePath={event.img}
                title={event.title}
                onClick={() => { setSelectedData(event), setSelectedType("event"), setShowPopupModal(true) }}
                       titleClass={"font-semibold"}
              />
            ))}
          </div>
        </PageSection>
        <PageSection title={"Upcoming Workshops"}>
          <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
            {featuredEvents.map((event, index) => (
              <Card
                key={index}
                imagePath={event.img}
                title={event.title}
                onClick={() => { setSelectedData(event), setSelectedType("event"), setShowPopupModal(true) }}
                       titleClass={"font-semibold"}
              />
            ))}
          </div>
        </PageSection>
      </div>
      {showPopupModal &&
        <UserViewListing selectedListing={selectedData} onClose={()=>{setSelectedData({}),setShowPopupModal(false)}}/>
        // <PopupModal
        //   title={selectedData?.title}
        //   onClose={() => { setShowPopupModal(false), setSelectedData({}), setSelectedType("") }}
        //   buttons={[
        //     { label: selectedType=="tutor"?"Book Slot": "Register Now", type: "primary", onClick: () => { }, showFullWidth: true },
        //     { label:selectedType=="tutor"?"Schedule trial": "Learn More", type: "secondary", onClick: () => { }, showFullWidth: true }
        //   ]}
        // >
        //  {selectedType=="event" && <div className="gap-5 flex flex-col">
        //     <img
        //       src={selectedData?.img}
        //       alt={selectedData?.title || "Image"}
        //       className="w-full h-[200px] object-cover"
        //     />

        //     <div className="text-(--text-gray)">
        //       <div>
        //         {selectedData?.description}
        //       </div>

        //       <div>
        //         {selectedData?.price}
        //       </div>
        //     </div>
        //     <DetailTable> 
        //       <DetailRow label={"Date & time"} value={selectedData?.time} /> 
        //     <DetailRow label={"Location"} value={selectedData?.location} />
        //      <DetailRow label={"Eligibility"} value={selectedData?.eligibility} /> 
        //      <DetailRow label={"Registration Fee"} value={selectedData?.registration_fee} valueClassName={"text-blue-500 font-semibold"} />
        //       <DetailRow label={"Registration"} value={selectedData?.registration_deadline} /> 
        //       </DetailTable>
        //     <DetailRow label={"Prizes"} value={selectedData?.prizes} />
        //   </div>}
       
        // </PopupModal>
          //      {selectedType=="tutor" && <div className="gap-5 flex flex-col">
          //   <img
          //     src={selectedData?.img}
          //     alt={selectedData?.title || "Image"}
          //     className="w-full h-[200px] object-cover"
          //   />

          //   <div className="">
          //     <div className="font-bold">
          //       {selectedData?.description}
          //     </div>
          //        <div className="text-(--text-gray)">
          //       {selectedData?.bio}
          //     </div>
          //   </div>
          //   <DetailTable>
          //      <DetailRow label={"Experience"} value={selectedData?.experience} /> 
          //   <DetailRow label={"Rating"} value={selectedData?.rating} />
          //    <DetailRow label={"Price"} value={selectedData?.price} valueClassName={"text-blue-500 font-semibold"} /> 
          //    <DetailRow label={"Location"} value={selectedData?.location}  />
          //     </DetailTable>
          //   <DetailRow label={"Specialties"} value={selectedData?.specialist} valueDisplayType={"button"} />
          //      <DetailRow label={"Availability"} value={selectedData?.availability} />
          // </div>}
      }
    </>

  );
};

export default Home;
