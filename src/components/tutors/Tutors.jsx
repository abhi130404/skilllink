import { useState } from "react";
import DataViewPage from "../controls/DataViewPage";
import Filter from "../controls/Filter";
import SideBySideLayout from "../controls/SideBySideLayout";
import Button from "../controls/Button";
import Card from "../controls/Card";
import PopupModal from "../controls/PopupModal";
import DetailRow from "../controls/DetailRow";
import DetailTable from "../controls/DetailTable";
import Pagination from "../controls/Pagination";
import ListCard from "../controls/ListCard";

const Tutors=({})=>{
    const [searchText,setSearchText]=useState("");
    const [showPopupModal,setShowPopupModal]=useState(false);
    const [selectedTutor,setSelectedTutor]=useState({});

    const filters=[
        {title:"Education Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
        {title:"Sports Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
        {title:"Arts Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
        {title:"School Level Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive "}
    ]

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


  const details = [
  { label: "Date & time", value: selectedTutor?.time },
  { label: "Location", value: selectedTutor?.location },
  { label: "Eligibility", value: selectedTutor?.eligibility },
  { label: "Registration Fee", value: selectedTutor?.registration_fee, valueClassName: "text-blue-500 font-semibold" },
  { label: "Registration", value: selectedTutor?.registration_deadline },
];
  return (
    <>
  <SideBySideLayout
    leftSideContent={<Filter title="Filter" filters={filters} />}
    rightSideContent={
      <DataViewPage
        title={"Featured Tutors"}
        header={{
          search: {
            searchBar: true,
            placeholder: "Search for events,courses,tutors",
            value: searchText,
            onSearchChange: setSearchText,
          },
        }}
      >
        <div className="flex flex-col gap-5 ">
          
        <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
  {tutors.map((tutor, index) => (
    <Card
      key={index}
      imagePath={tutor?.img}
      title={tutor?.title}
      imgHeight={"h-[200px]"}
      description={tutor?.description}
      titleClass={"font-semibold"}
      onClick={()=>{setShowPopupModal(true),setSelectedTutor(tutor)}}
    />
  ))}
</div>

<div className="flex flex-col gap-5">
      {tutors.map((tutor) => (
    <ListCard
      imagePath={tutor?.img}
      title={tutor?.title}
      description={tutor?.description}
      onRowClick={()=>{setShowPopupModal(true),setSelectedTutor(tutor)}}
    />
  ))}
</div>
  
          <Pagination
            count={10}
            page={1}
            rowsPerPage={25}
            onPageChange={()=>{}}
            onRowsPerPageChange={()=>{}}
          />
        </div>

      </DataViewPage>
    }
  />
  {showPopupModal &&
  <PopupModal
  title={selectedTutor?.title}
  onClose={()=>{setShowPopupModal(false),setSelectedTutor({})}}
  buttons={[
    {label:"Book Slot",type:"primary",onClick:()=>{},showFullWidth:true},
      {label:"Schedule trial",type:"secondary",onClick:()=>{},showFullWidth:true}
  ]}
  >
 <div className="gap-5 flex flex-col">
            <img
              src={selectedTutor?.img}
              alt={selectedTutor?.title || "Image"}
              className="w-full h-[200px] object-cover"
            />

            <div className="">
              <div className="font-bold">
                {selectedTutor?.description}
              </div>
                 <div className="text-(--text-gray)">
                {selectedTutor?.bio}
              </div>
            </div>
            <DetailTable>
               <DetailRow label={"Experience"} value={selectedTutor?.experience} /> 
            <DetailRow label={"Rating"} value={selectedTutor?.rating} />
             <DetailRow label={"Price"} value={selectedTutor?.price} valueClassName={"text-blue-500 font-semibold"} /> 
             <DetailRow label={"Location"} value={selectedTutor?.location}  />
              </DetailTable>
            <DetailRow label={"Specialties"} value={selectedTutor?.specialist} valueDisplayType={"button"} />
               <DetailRow label={"Availability"} value={selectedTutor?.availability} />
          </div>
  </PopupModal>
}
  </>
);

}
export default Tutors;