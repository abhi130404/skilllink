// import { useState } from "react";
// import DataViewPage from "../controls/DataViewPage";
// import Filter from "../controls/Filter";
// import SideBySideLayout from "../controls/SideBySideLayout";
// import Button from "../controls/Button";
// import Card from "../controls/Card";
// import PopupModal from "../controls/PopupModal";
// import DetailRow from "../controls/DetailRow";
// import DetailTable from "../controls/DetailTable";

// const ListingPage=({})=>{
//     const [searchText,setSearchText]=useState("");
//     const [showPopupModal,setShowPopupModal]=useState(false);
//     const [selectedEvent,setSelectedEvent]=useState({});

//     const filters=[
//         {title:"Education Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
//         {title:"Sports Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
//         {title:"Arts Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive"},
//         {title:"School Level Events",description:"Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive "}
//     ]

//   const events=  [
//          {
//             "description":"Science Olympiad: national STEM contest in multiple science fields. Science Olympiad Foundation (SOF) Olympiad, International Science Olympiads (Government Supported), and TCS InQuizitive",
//             "title":"Science Olympiad",
//             "img":"https://firebasestorage.googleapis.com/v0/b/posible.in/o/10wrx%2F5577_ChatGPT%20Image%20Aug%2019%2C%202025%2C%2001_02_30%20PM.png?alt=media&token=24fb7116-250d-4879-ad3e-ce889344f708",
//              "date": "March 15, 2024",
//     "time": "9:00 AM - 4:00 PM",
//     "location": "Central High School Auditorium",
//     "eligibility": "Grades 9-12",
//     "registration_fee": "250₹ per participant",
//     "registration_deadline": "March 10, 2024",
//     "prizes":"Trophies and medals for top 3 teams, scholarships for individual winners"
//   },
//   {
//     "title": "Debate Championship",
//     "description": "Annual debate on current affairs, policy, and global issues.",
//     "img": "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
//     "date": "March 20, 2024",
//     "time": "10:00 AM - 6:00 PM",
//     "location": "City Convention Center",
//     "eligibility": "Grades 10-12",
//     "registration_fee": "300₹ per team",
//     "registration_deadline": "March 15, 2024",
//     "prizes": "Championship trophy, individual speaker awards, debate scholarships"
//   },
//   {
//     "title": "Math Olympiad",
//     "description": "Math contest covering algebra, geometry and combinatorics.",
//     "img": "https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
//     "date": "March 25, 2024",
//     "time": "1:00 PM - 5:00 PM",
//     "location": "University Mathematics Building",
//     "eligibility": "Grades 8-12",
//     "registration_fee": "200₹ per participant",
//     "registration_deadline": "March 20, 2024",
//     "prizes": "Medals for top 10 finishers, mathematical tools and books"
//   },
//   {
//     "title": "Robotics Competition",
//     "description": "Robotics competition to design, build, program, and compete.",
//     "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
//     "date": "April 5, 2024",
//     "time": "10:00 AM - 6:00 PM",
//     "location": "Tech Innovation Center",
//     "eligibility": "Grades 9-12",
//     "registration_fee": "500₹ per team",
//     "registration_deadline": "Registration Closed",
//     "prizes": "Innovation awards and tech scholarships"
//   },
//   {
//     "title": "Art Exhibition",
//     "description": "Annual student art exhibition showcasing creative talents.",
//     "img": "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
//     "date": "April 10, 2024",
//     "time": "2:00 PM - 8:00 PM",
//     "location": "Community Arts Center",
//     "eligibility": "All ages",
//     "registration_fee": "500₹ per submission",
//     "registration_deadline": "April 5, 2024",
//     "prizes": "Best in show awards and art supplies"
//   },
//   {
//     "title": "Music Competition",
//     "description": "Annual music competition for solo and ensemble performances.",
//     "img": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
//     "date": "April 15, 2024",
//     "time": "7:00 PM - 10:00 PM",
//     "location": "Symphony Hall",
//     "eligibility": "All ages and skill levels",
//     "registration_fee": "250₹ per performer",
//     "registration_deadline": "April 10, 2024",
//     "prizes": "Performance opportunities and music scholarships"
//   }
// ]


//   const details = [
//   { label: "Date & time", value: selectedEvent?.time },
//   { label: "Location", value: selectedEvent?.location },
//   { label: "Eligibility", value: selectedEvent?.eligibility },
//   { label: "Registration Fee", value: selectedEvent?.registration_fee, valueClassName: "text-blue-500 font-semibold" },
//   { label: "Registration", value: selectedEvent?.registration_deadline },
// ];
//   return (
//     <>
//   <SideBySideLayout
//     leftSideContent={<Filter title="Filter" filters={filters} />}
//     rightSideContent={
//       <DataViewPage
//         title={"Events"}
//         header={{
//           search: {
//             searchBar: true,
//             placeholder: "Search for events,courses,tutors",
//             value: searchText,
//             onSearchChange: setSearchText,
//           },
//         }}
//       >
//         <div className="flex flex-col gap-5 ">
//             <div className="flex gap-5">
//                 <Button type="secondary">Category</Button>
//                  <Button type="secondary">Date</Button>
//                   <Button type="secondary">Location</Button>
//             </div>
//         <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
//   {events.map((event, index) => (
//     <Card
//       key={index}
//       imagePath={event.img}
//       title={event.title}
//       description={event.description}
//       onClick={()=>{setShowPopupModal(true),setSelectedEvent(event)}}
//     />
//   ))}
// </div>


//         </div>

//       </DataViewPage>
//     }
//   />
//   {showPopupModal &&
//   <PopupModal
//   title={selectedEvent?.title}
//   onClose={()=>{setShowPopupModal(false),setSelectedEvent({})}}
//   buttons={[
//     {label:"Register Now",type:"primary",onClick:()=>{},showFullWidth:true},
//       {label:"Learn More",type:"secondary",onClick:()=>{},showFullWidth:true}
//   ]}
//   >
//     <div className="gap-5 flex flex-col">
//       <img
//           src={selectedEvent?.img}
//           alt={selectedEvent?.title || "Image"}
//           className="w-full h-[200px] object-cover"
//         />

//         <div className="text-(--text-gray)">
//             {selectedEvent?.description}
//         </div>
//             <DetailTable>
//     {details.map((item, index) => (
//       <DetailRow
//         key={index}
//         label={item.label}
//         value={item.value}
//         valueClassName={item.valueClassName}
//       />
//     ))}
//   </DetailTable>
//       <DetailRow label={"Prizes"} value={selectedEvent?.prizes}/>
//     </div>
//   </PopupModal>
// }
//   </>
// );

// }
// export default ListingPage;
import React, { useEffect, useState, useCallback } from "react";
import Pagination from "../controls/Pagination";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllListingForUser } from "../../api/listings/listings.api";
import UserViewListing from "./UserViewListing";
import SideBySideLayout from "../controls/SideBySideLayout";
import Filter from "../controls/Filter"; // Missing import
import DataViewPage from "../controls/DataViewPage";
import Button from "../controls/Button";
import Card from "../controls/Card";
import { selectUser } from "../../redux/slice/userSlice";

const ListingPage = () => {
    const {type}=useParams();
   
  const user = useSelector(selectUser);
  const [from, setFrom] = useState(0);
  const [size, setSize] = useState(25);
  const [totalCount, setTotalCount] = useState(0);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedListing, setSelectedListing] = useState({});
  const [searchText, setSearchText] = useState("");
  const [showPopupModal, setShowPopupModal] = useState(false); // Missing state
  const navigate = useNavigate();


  // Calculate current page (1-based)
  const currentPage = Math.floor(from / size) + 1;

  const fetchListingData = useCallback(async () => {
    setLoading(true);
    try {
      console.log("type",type);
      const response = await getAllListingForUser(
        from, // Use current from value instead of hardcoded 0
        size, // Use current size value instead of hardcoded 20
        searchText, // Include search text in API call
        false,
      type == "events" ? "event" : type == "courses" ? "course" : type == "workshops" ? "workshop" : "default"
      );

      if (response.code === 0) {
        setListings(response.data);
        setTotalCount(response.totalCount);
      } else {
        toast.error(response?.message || "Failed to fetch listings");
        setListings([]);
        setTotalCount(0);
      }
    } catch (error) {
      toast.error(error?.message || "Failed to fetch listings");
      console.log("error",error);
      setListings([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [from, size, searchText, type]); // Added missing dependencies

  useEffect(() => {
    fetchListingData();
  }, [fetchListingData]);

  const handlePageChange = (newPage) => {
    // Convert page number (1-based) to from value (0-based)
    const newFrom = (newPage - 1) * size;
    setFrom(newFrom);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setSize(newRowsPerPage);
    setFrom(0); // Reset to first page when changing page size
  };

  const handleSearchChange = (value) => {
    setSearchText(value);
    setFrom(0); // Reset to first page when searching
  };

  // Define filters or remove if not needed
  const filters = []; // Added missing filters variable

  const handleCardClick = (listing) => {
    setSelectedListing(listing);
    setShowPopupModal(true);
  };

  const handleCloseModal = () => {
    setSelectedListing({});
    setShowPopupModal(false);
  };

  return (
    <>
      <SideBySideLayout
        leftSideContent={<Filter title="Filter" filters={filters} />}
        rightSideContent={
          <>
            <DataViewPage
              title={type}
              header={{
                search: {
                  searchBar: true,
                  placeholder: "Search for events,courses,tutors",
                  value: searchText,
                  onSearchChange: handleSearchChange, // Use the handler function
                },
              }}
            >
              <div className="flex flex-col gap-5">
                <div className="flex gap-5">
                  <Button type="secondary">Category</Button>
                  <Button type="secondary">Date</Button>
                  <Button type="secondary">Location</Button>
                </div>
                {loading ? (
                  <div>Loading...</div>
                ) : (
                  <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
                    {listings.map((listing, index) => (
                      <Card
                        key={listing.id || index} // Use listing.id if available
                        imagePath={listing.images?.[0]} // Added fallback for missing image
                        title={listing.name}
                        description={listing.description}
                        onClick={() => handleCardClick(listing)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </DataViewPage>
            {totalCount > 0 && (
              <Pagination
                count={totalCount}
                page={currentPage}
                rowsPerPage={size}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
          </>
        }
      />
      {showPopupModal && (
        <UserViewListing 
          selectedListing={selectedListing} // Fixed variable name
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default ListingPage;