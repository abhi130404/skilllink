import React, { useEffect, useState, useCallback } from "react";
import ListingCard from "../controls/ListingCard";
import Pagination from "../controls/Pagination";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { getStatusBadge, noImagePath } from "../../utils/CommonFunctions";
import DetailTable from "../controls/DetailTable";
import DetailRow from "../controls/DetailRow";
import VideoPreview from "../controls/VideoPreview";
import ViewListing from "./ViewListing";
import InstructorDataViewPage from "../controls/InstructorDataViewPage";
import { getAllListingForInstructor } from "../../api/listings/listings.api";

const InstructorListingPage = () => {
  const [from, setFrom] = useState(0);
  const [size, setSize] = useState(25);
  const [totalCount, setTotalCount] = useState(0);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPopupModal,setShowPopupModal]=useState(false);
  const [selectedListing,setSelectedListing]=useState({});
  const [searchText, setSearchText] = useState("");
  const navigate=useNavigate();
    const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  // Calculate current page (1-based)
  const currentPage = Math.floor(from / size) + 1;

  const fetchListingData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAllListingForInstructor(from, size, searchText,false);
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
      setListings([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [from, size, searchText]);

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

  const handleEdit = (e, listing) => {
    e.stopPropagation();
    console.log('Edit listing:', listing);
    // Add your edit logic here
  };

  const handleDelete = (e, listing) => {
    e.stopPropagation();
    console.log('Delete listing:', listing);
    // Add your delete logic here
  };

const handleRowClick = (item) => {
    console.log("item",item);
    navigate("/viewlisting",{state:{listing:item}});
    // setSelectedListing(item);
    // setShowPopupModal(true);
};
const renderOverviewContent=()=>{
      return(
        <div className="">
             <img
          src={selectedListing?.images[0] || noImagePath()}
          alt={selectedListing?.title}
          className="w-full h-[200px] object-cover"
        />
          {/* Main Grid - 2 columns on large screens, 1 column on small screens */}
          <div className="flex flex-col    gap-6 p-4">
            
            {/* Left Column - All content sections */}
            <div className=" space-y-4">
     {/* {selectedListing?.frequency=="oneTime" &&<>
                  <DetailRow showInline={true}  label="Start Date" value={selectedListing?.startDate} />
                  <DetailRow showInline={true}  label="End Date" value={selectedListing?.endDate} />
                </>}  */}
              {/* General Details */}
              <DetailTable mt="mt-[10px]">
                <DetailRow  label="Title" value={selectedListing?.title}  />
                   <DetailRow  label="Status" value={selectedListing?.status}  />
                <DetailRow  label="Type" value={selectedListing?.type}/>
                <DetailRow  label="Category" value={selectedListing?.category} />
                <DetailRow  label="Sub Category" value={selectedListing?.subCategory} />
                <DetailRow  label="Location Type" value={selectedListing?.locationType=="online" ? "Online" :"Specific Location"} />
                 <DetailRow   label="Event Frequency" value={selectedListing?.frequency} />
              </DetailTable>

              {/* Address Section */}
              {selectedListing?.locationType=="specificLocation" && 
                <DetailTable showInline={true} title="Address">
                  <DetailRow showInline={true}  label="Line Address 1" value={selectedListing?.address?.lineAddress1} />
                  <DetailRow showInline={true}  label="Line Address 2" value={selectedListing?.address?.lineAddress2} />
                  <DetailRow showInline={true}  label="Land Mark" value={selectedListing?.address?.landMark} />
                  <DetailRow showInline={true}  label="City" value={selectedListing?.address?.city} />
                  <DetailRow showInline={true}  label="Pincode" value={selectedListing?.address?.pincode} />
                  <DetailRow showInline={true}  label="State" value={selectedListing?.address?.state} />
                </DetailTable>
              }

              {/* Videos Section */}
           {/* <DetailTable showInline={true} title="Videos" mt="mt-[10px]">
  {selectedListing?.videos?.length > 0 ? (
    <div className="grid grid-cols-4">
      {selectedListing.videos.map((videoUrl, index) => (
        <VideoPreview key={index} url={videoUrl} />
      ))}
    </div>
  ) : (
    <div className="text-gray-500 py-2">
      Videos not provided
    </div>
  )}
</DetailTable> */}
              {/* Social Media Integration */}
              {/* <DetailTable showInline={true} title="Social Media Integration">
                <DetailRow showInline={true}  label="Facebook URL" value={selectedListing?.facebookUrl} />
                <DetailRow showInline={true}  label="Instagram URL" value={selectedListing?.instagramUrl} />
                <DetailRow showInline={true}  label="LinkedIn URL" value={selectedListing?.linkedInUrl} />
              </DetailTable> */}

              {/* Event Configuration */}
              <DetailTable showInline={true}>
               
           
                
                {selectedListing?.frequency=="daily" &&<>
                  <div className="font-semibold mb-2">Time Slot</div>
                  <CustomTable
                    rows={selectedListing?.timeSlots}
                    columns={[
                      { field: "startTime", headerName: "startTime"},
                      {field:"endTime",headerName:"EndTime"}
                    ]}/>
                </>} 
                
                {(selectedListing?.frequency=="weekly" || selectedListing?.frequency=="monthly") &&
                  <>
                    {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((day) => (
                      <DetailRow 
                        key={day}
                        showInline={true} 
                        label={day.charAt(0).toUpperCase() + day.slice(1)} 
                        value={selectedListing?.days?.[day]} 
                      />
                    ))}
                  </>
                }
              </DetailTable>

              {/* Custom Section */}
         

    {/* YouTube Videos Section */}
    <DetailTable showInline={true} title="YouTube Videos">
      {selectedListing?.youtubeVideos?.length > 0 ? (
        <div className="grid grid-cols-2 gap-5">
              {selectedListing.youtubeVideos.map((video, index) => (
         <VideoPreview url={video?.videoUrl}/>
        ))}
        </div>
      
      ) : (
        <div className="text-gray-500 py-2">
          YouTube videos not provided
        </div>
      )}
    </DetailTable>

    {/* Instructions Section */}
    <DetailTable showInline={true} title="Instructions">
      {selectedListing?.instructions?.length > 0 ? (
  <ol className="list-decimal list-inside">
  {selectedListing.instructions.map((instruction, index) => (
    <li key={index} className="text-[#000000] mb-2">
      {instruction?.title}
    </li>
  ))}
</ol>
      ) : (
        <div className=" text-gray-500 py-2">
          Instructions not provided
        </div>
      )}
    </DetailTable>

    {/* FAQs Section */}
    <DetailTable showInline={true} title="Frequently Asked Questions">
   <div className="space-y-4">
      {selectedListing?.faqs?.length > 0 ? (
        selectedListing.faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              className="flex justify-between items-center w-full p-4 text-left bg-white hover:bg-gray-50 transition-colors"
              onClick={() => toggleFAQ(index)}
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              <svg
                className={`w-5 h-5 transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            )}
          </div>
        ))
      ) : (
        <div className="text-gray-500 py-2">FAQs not provided</div>
      )}
    </div>
    </DetailTable>
            </div>
   

            {/* Right Column - Images Only */}
            {/* <div className="lg:ml-2">
              <div className={selectedListing?.images?.length < 5 ? "flex justify-center gap-5 mt-[20px]" : "grid lg:grid-cols-4 sm:grid-cols-2 gap-5 mt-[20px]"}>
                {selectedListing?.images?.map((image, index) => (
                  <div key={index} className="relative transition-transform duration-300 ease-in-out hover:scale-110 border border-[#d7d5e2] shadow rounded-lg">
                    <img
                      src={image}
                      alt={`selectedListing ${index + 1}`}
                      className="h-[150px] w-full object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      )
}
  return (
    <InstructorDataViewPage
    title={"Listing"}
    iconType={"list"}
      header={{
        search: {
          searchBar: true,
          placeholder: "Search",
          value: searchText,
          onSearchChange: handleSearchChange,
        },
           createButton: {
              createButton: true,
              createButtonText: "Create Listing",
              onCreateClick:()=> navigate("/createlisting"),
            },
      }}
      loading={loading}
      
    >
      <div className="flex flex-col gap-5">
        {/* Listings Grid */}
        <div className="flex flex-col gap-5">
          {listings.length > 0 ? (
            listings.map((listing, index) => (
              <ListingCard
                key={listing.id || index}
                imagePath={listing.images?.[0]}
                onRowClick={() => handleRowClick(listing)}
                rightContent={
             <div className="relative flex flex-col justify-between h-full">

  {/* STATUS BADGE - right top */}
  <div className="absolute right-2 top-2">
    <span
      className={`px-3 py-1 text-sm font-medium rounded-lg ${getStatusBadge(listing.status)}`}
    >
      {listing.status}
    </span>
  </div>

  <div>
    <div className="text-medium">{listing.title}</div>
    <div>{listing.type}</div>
    <div>{listing.category}</div>
    <div>{listing.subCategory}</div>

    <p className="text-(--text-gray) line-clamp-2">
      {listing.description}
    </p>
  </div>

</div>

                }
              />
            ))
          ) : (
            !loading && (
              <div className="text-center py-8 text-(--text-gray)">
                No listings found
              </div>
            )
          )}
        </div>

        {/* Pagination */}
        {totalCount > 0 && (
          <Pagination
            count={totalCount}
            page={currentPage}
            rowsPerPage={size}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        )}
      </div>
    {/* <ViewListing  selectedListing={selectedListing} /> */}
    </InstructorDataViewPage>
  );
};

export default InstructorListingPage;
// import React, { useEffect, useState, useCallback } from "react";
// import { getAllListingForInstructor } from "../../../api/listings/listings.api";
// import ListingCard from "../../controls/ListingCard";
// import Button from "../../controls/Button";
// import DataViewPage from "../../controls/DataViewPage";
// import Pagination from "../../controls/Pagination";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { getStatusBadge, noImagePath } from "../../../utils/CommonFunctions";
// import PopupModal from "../../controls/PopupModal";
// import DetailTable from "../../controls/DetailTable";
// import DetailRow from "../../controls/DetailRow";

// const InstructorListingPage = () => {
//   const [from, setFrom] = useState(0);
//   const [size, setSize] = useState(25);
//   const [totalCount, setTotalCount] = useState(0);
//   const [listings, setListings] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showPopupModal,setShowPopupModal]=useState(false);
//   const [selectedListing,setSelectedListing]=useState({});
//   const [searchText, setSearchText] = useState("");
//   const navigate=useNavigate();
  
//   // Calculate current page (1-based)
//   const currentPage = Math.floor(from / size) + 1;

//   const fetchListingData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const response = await getAllListingForInstructor(from, size, searchText,false);
//       if (response.code === 0) {
//         setListings(response.data);
//         setTotalCount(response.totalCount);
//       } else {
//         toast.error(response?.message || "Failed to fetch listings");
//         setListings([]);
//         setTotalCount(0);
//       }
//     } catch (error) {
//       toast.error(error?.message || "Failed to fetch listings");
//       setListings([]);
//       setTotalCount(0);
//     } finally {
//       setLoading(false);
//     }
//   }, [from, size, searchText]);

//   useEffect(() => {
//     fetchListingData();
//   }, [fetchListingData]);

//   const handlePageChange = (newPage) => {
//     // Convert page number (1-based) to from value (0-based)
//     const newFrom = (newPage - 1) * size;
//     setFrom(newFrom);
//   };

//   const handleRowsPerPageChange = (newRowsPerPage) => {
//     setSize(newRowsPerPage);
//     setFrom(0); // Reset to first page when changing page size
//   };

//   const handleSearchChange = (value) => {
//     setSearchText(value);
//     setFrom(0); // Reset to first page when searching
//   };

//   const handleEdit = (e, listing) => {
//     e.stopPropagation();
//     console.log('Edit listing:', listing);
//     // Add your edit logic here
//   };

//   const handleDelete = (e, listing) => {
//     e.stopPropagation();
//     console.log('Delete listing:', listing);
//     // Add your delete logic here
//   };

// const handleRowClick = (item) => {
//     setSelectedListing(item);
//     setShowPopupModal(true);
// };
// const renderOverviewContent=()=>{
//       return(
//         <div className="">
//              <img
//           src={selectedListing?.images[0] || noImagePath()}
//           alt={selectedListing?.title}
//           className="w-full h-[200px] object-cover"
//         />
//           <div className="text-(--text-gray)">
//             {selectedListing?.description}
//         </div>
//           {/* Main Grid - 2 columns on large screens, 1 column on small screens */}
      
            
//             {/* Left Column - All content sections */}
//         <div className="space-y-4 mt-[10px]">

//   {/* General Details */}
//   <DetailTable>
//     <DetailRow label="Title" value={selectedListing?.title} />
//     <DetailRow label="Status" value={selectedListing?.status} />
//     <DetailRow label="Type" value={selectedListing?.type} />
//     <DetailRow label="Category" value={selectedListing?.category} />
//     <DetailRow label="Sub Category" value={selectedListing?.subCategory} />
//     <DetailRow label="Location Type" value={selectedListing?.locationType == "online" ? "Online" : "Specific Location"} />

//     {selectedListing?.locationType == "specificLocation" && 
//       <DetailTable title="Address">
//         <DetailRow label="Line Address 1" value={selectedListing?.address?.lineAddress1} />
//         <DetailRow label="Line Address 2" value={selectedListing?.address?.lineAddress2} />
//         <DetailRow label="Land Mark" value={selectedListing?.address?.landMark} />
//         <DetailRow label="City" value={selectedListing?.address?.city} />
//         <DetailRow label="Pincode" value={selectedListing?.address?.pincode} />
//         <DetailRow label="State" value={selectedListing?.address?.state} />
//       </DetailTable>
//     }

//     <DetailRow label="Facebook URL" value={selectedListing?.facebookUrl} />
//     <DetailRow label="Instagram URL" value={selectedListing?.instagramUrl} />
//     <DetailRow label="LinkedIn URL" value={selectedListing?.linkedInUrl} />
//     <DetailRow label="Video URL" value={selectedListing?.videos[0]} />
//     <DetailRow label="Event Frequency" value={selectedListing?.frequency} />

//     {selectedListing?.frequency == "oneTime" && <>
//       <DetailRow label="Start Date" value={selectedListing?.startDate} />
//       <DetailRow label="End Date" value={selectedListing?.endDate} />
//     </>} 
    
//     {selectedListing?.frequency == "daily" && <>
//       <div className="font-semibold mb-2">Time Slot</div>
//       <CustomTable
//         rows={selectedListing?.timeSlots}
//         columns={[
//           { field: "startTime", headerName: "startTime" },
//           { field: "endTime", headerName: "EndTime" }
//         ]} />
//     </>} 
    
//     {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//        <DetailRow 
//             label={"Sunday"} 
//             value={selectedListing?.days?.sunday} 
//             type={"boolean"}
//           />
//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//        <DetailRow 
//             label={"Monday"} 
//             value={selectedListing?.days?.monday} 
//             type={"boolean"}
//           />
//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//       <DetailRow label="Tuesday" value={selectedListing?.days?.tuesday} />
//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//               <DetailRow label="Wednesday" value={selectedListing?.days?.wednesday} />

//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//        <DetailRow label="Thursday" value={selectedListing?.days?.thursday} />
//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//         <DetailRow label="Friday" value={selectedListing?.days?.friday} />
//       }
//          {(selectedListing?.frequency == "weekly" || selectedListing?.frequency == "monthly") &&
//        <DetailRow label="Saturday" value={selectedListing?.days?.saturday} />
//       }

//   </DetailTable>

//   {/* YouTube Videos Section */}
//   <DetailTable title="YouTube Videos">
//     {selectedListing?.youtubeVideos?.length > 0 ? (
//       selectedListing.youtubeVideos.map((video, index) => (
//         <div key={video._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//           <DetailRow label="Video URL" value={video.videoUrl || video.url} />
//           <DetailRow label="Description" value={video.description} />
//         </div>
//       ))
//     ) : (
//       <div className="text-gray-500 py-2">
//         YouTube videos not provided
//       </div>
//     )}
//   </DetailTable>

//   {/* Instructions Section */}
//   <DetailTable title="Instructions">
//     {selectedListing?.instructions?.length > 0 ? (
//       selectedListing.instructions.map((instruction, index) => (
//         <div key={instruction._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//           <DetailRow label="Title" value={instruction.title} />
//           <DetailRow label="Description" value={instruction.description} />
//         </div>
//       ))
//     ) : (
//       <div className="text-gray-500 py-2">
//         Instructions not provided
//       </div>
//     )}
//   </DetailTable>

//   {/* FAQs Section */}
//   <DetailTable title="Frequently Asked Questions">
//     {selectedListing?.faqs?.length > 0 ? (
//       selectedListing.faqs.map((faq, index) => (
//         <div key={faq._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//           <DetailRow label="Question" value={faq.question} />
//           <DetailRow label="Answer" value={faq.answer} />
//         </div>
//       ))
//     ) : (
//       <div className="text-gray-500 py-2">
//         FAQs not provided
//       </div>
//     )}
//   </DetailTable>
// </div>
//        <div className="w-[30%] space-y-4">
//   {/* Date & Time */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-blue-600 mt-1">📅</div>
//     <div>
//       <div className="font-semibold text-gray-900">Date & Time</div>
//       <div className="text-sm text-gray-600 mt-1">Sat, 16 Dec 2023</div>
//       <div className="text-sm text-gray-600">07:00 PM - 10:00 PM</div>
//     </div>
//   </div>

//   {/* Age Limit */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-green-600 mt-1">🔞</div>
//     <div>
//       <div className="font-semibold text-gray-900">Age Limit</div>
//       <div className="text-sm text-gray-600 mt-1">18+ Years</div>
//     </div>
//   </div>

//   {/* Location */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-red-600 mt-1">📍</div>
//     <div>
//       <div className="font-semibold text-gray-900">Location</div>
//       <div className="text-sm text-gray-600 mt-1">Jawaharlal Nehru Stadium</div>
//       <div className="text-sm text-gray-600">Delhi, India</div>
//     </div>
//   </div>

//   {/* Duration */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-purple-600 mt-1">⏱️</div>
//     <div>
//       <div className="font-semibold text-gray-900">Duration</div>
//       <div className="text-sm text-gray-600 mt-1">3 Hours</div>
//     </div>
//   </div>

//   {/* Status */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-green-600 mt-1">✅</div>
//     <div>
//       <div className="font-semibold text-gray-900">Status</div>
//       <div className="text-sm text-green-600 font-medium mt-1">Available</div>
//     </div>
//   </div>

//   {/* Language */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-orange-600 mt-1">🎭</div>
//     <div>
//       <div className="font-semibold text-gray-900">Language</div>
//       <div className="text-sm text-gray-600 mt-1">Hindi, English</div>
//     </div>
//   </div>

//   {/* Genre */}
//   <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//     <div className="text-2xl text-pink-600 mt-1">🎵</div>
//     <div>
//       <div className="font-semibold text-gray-900">Genre</div>
//       <div className="text-sm text-gray-600 mt-1">Rock, Pop</div>
//     </div>
//   </div>
// </div>

//             {/* Right Column - Images Only */}
//             {/* <div className="lg:ml-2">
//               <div className={selectedListing?.images?.length < 5 ? "flex justify-center gap-5 mt-[20px]" : "grid lg:grid-cols-4 sm:grid-cols-2 gap-5 mt-[20px]"}>
//                 {selectedListing?.images?.map((image, index) => (
//                   <div key={index} className="relative transition-transform duration-300 ease-in-out hover:scale-110 border border-[#d7d5e2] shadow rounded-lg">
//                     <img
//                       src={image}
//                       alt={`selectedListing ${index + 1}`}
//                       className="h-[150px] w-full object-cover rounded-lg"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div> */}
//           </div>
//       )
// }
//   return (
//     <DataViewPage
//       header={{
//         search: {
//           searchBar: true,
//           placeholder: "Search for events, courses, tutors",
//           value: searchText,
//           onSearchChange: handleSearchChange,
//         },
//       }}
//       loading={loading}
//     >
//       <div className="flex flex-col gap-5">
//         {/* Listings Grid */}
//         <div className="flex flex-col gap-5">
//           {listings.length > 0 ? (
//             listings.map((listing, index) => (
//               <ListingCard
//                 key={listing.id || index}
//                 imagePath={listing.images?.[0]}
//                 onRowClick={() => handleRowClick(listing)}
//                 rightContent={
//              <div className="relative flex flex-col justify-between h-full">

//   {/* STATUS BADGE - right top */}
//   <div className="absolute right-2 top-2">
//     <span
//       className={`px-3 py-1 text-sm font-medium rounded-lg ${getStatusBadge(listing.status)}`}
//     >
//       {listing.status}
//     </span>
//   </div>

//   <div>
//     <div className="text-medium">{listing.title}</div>
//     <div>{listing.type}</div>
//     <div>{listing.category}</div>
//     <div>{listing.subCategory}</div>

//     <p className="text-(--text-gray) line-clamp-2">
//       {listing.description}
//     </p>
//   </div>

// </div>

//                 }
//               />
//             ))
//           ) : (
//             !loading && (
//               <div className="text-center py-8 text-(--text-gray)">
//                 No listings found
//               </div>
//             )
//           )}
//         </div>

//         {/* Pagination */}
//         {totalCount > 0 && (
//           <Pagination
//             count={totalCount}
//             page={currentPage}
//             rowsPerPage={size}
//             onPageChange={handlePageChange}
//             onRowsPerPageChange={handleRowsPerPageChange}
//           />
//         )}
//       </div>
//         {showPopupModal &&
//   <PopupModal
//   title={selectedListing?.title}
//   onClose={()=>{setShowPopupModal(false),setSelectedListing({})}}
// //   buttons={[
// //     {label:"Register Now",type:"primary",onClick:()=>{},showFullWidth:true},
// //       {label:"Learn More",type:"secondary",onClick:()=>{},showFullWidth:true}
// //   ]}
//   >
//     {/* <div className="gap-5 flex flex-col">
//       <img
//           src={selectedListing?.images[0] || noImagePath()}
//           alt={selectedListing?.title || "Image"}
//           className="w-full h-[200px] object-cover"
//         />

//         <div className="text-(--text-gray)">
//             {selectedListing?.description}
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
//     </div> */}
//     {renderOverviewContent()}
//   </PopupModal>
// }
//     </DataViewPage>
//   );
// };

// export default InstructorListingPage;