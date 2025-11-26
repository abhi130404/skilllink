// import { useLocation, useNavigate } from "react-router-dom";
// import ViewPage from "../../controls/ViewPage";
// import Tab from "../../controls/Tab";
// import { useState } from "react";
// import DetailRow from "../../controls/DetailRow";
// import DetailTable from "../../controls/DetailTable";
// import CustomTable from "../../controls/CustomTable";
// import ConfirmBox from "../../controls/ConfirmBox";
// import { deleteListing } from "../../../api/listings/listings.api";
// import { toast } from "react-toastify";



// const ViewListing=()=>{
//     const location=useLocation();
//       const listing = location.state?.listing || {};
//       const [activeTab,setActiveTab]=useState("overview");
//       const [showConfirmBox,setShowConfirmBox]=useState(false);
//       const [loading,setLoading]=useState(false);

//       const navigate=useNavigate();
//         const tabs = [
//     { value: "overview", label: "Overview" },
//     { value: "auditTrail", label: "Audit Trail" },
//     { value: "participants", label: "Participants" },

//   ];
//   const onDelete=async()=>{
//     setLoading(true);
// try{
//     console.log("listing",listing);
//     const response=await deleteListing(listing._id);
//     if(response.code==0){
//         toast.success("Listing delete successfully");
//         navigate("/instructor/listing");
//     }
//     else{
//            toast.error(response?.message || "Failed to delete");
//     }

// }
// catch(error){
// toast.error(error?.message || "Failed to delete");
// }
// finally{
//     setLoading(false);
// }
//   }
// const renderOverviewContent=()=>{
//       return(
//         <div className="">
//           {/* Main Grid - 2 columns on large screens, 1 column on small screens */}
//           <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-6 p-4">
            
//             {/* Left Column - All content sections */}
//             <div className="space-y-6">
//               {/* General Details */}
//               <DetailTable showInline={true} title="General Details" mt="mt-[10px]">
//                 <DetailRow showInline={true} label="Title" value={listing?.title}  />
//                    <DetailRow showInline={true} label="Status" value={listing?.status}  />
//                 <DetailRow showInline={true} label="Type" value={listing?.type}/>
//                 <DetailRow showInline={true} label="Category" value={listing?.category} />
//                 <DetailRow showInline={true} label="Sub Category" value={listing?.subCategory} />
//                 <DetailRow showInline={true} label="Location Type" value={listing?.locationType=="online" ? "Online" :"Specific Location"} />
//               </DetailTable>

//               {/* Address Section */}
//               {listing?.locationType=="specificLocation" && 
//                 <DetailTable showInline={true} title="Address">
//                   <DetailRow showInline={true}  label="Line Address 1" value={listing?.address?.lineAddress1} />
//                   <DetailRow showInline={true}  label="Line Address 2" value={listing?.address?.lineAddress2} />
//                   <DetailRow showInline={true}  label="Land Mark" value={listing?.address?.landMark} />
//                   <DetailRow showInline={true}  label="City" value={listing?.address?.city} />
//                   <DetailRow showInline={true}  label="Pincode" value={listing?.address?.pincode} />
//                   <DetailRow showInline={true}  label="State" value={listing?.address?.state} />
//                 </DetailTable>
//               }

//               {/* Videos Section */}
//               <DetailTable showInline={true} title="Videos" mt="mt-[10px]">
//                 <DetailRow showInline={true} label="Video URL" value={listing?.videos[0]}  />
//               </DetailTable>

//               {/* Social Media Integration */}
//               <DetailTable showInline={true} title="Social Media Integration">
//                 <DetailRow showInline={true}  label="Facebook URL" value={listing?.facebookUrl} />
//                 <DetailRow showInline={true}  label="Instagram URL" value={listing?.instagramUrl} />
//                 <DetailRow showInline={true}  label="LinkedIn URL" value={listing?.linkedInUrl} />
//               </DetailTable>

//               {/* Event Configuration */}
//               <DetailTable showInline={true} title="Event Configuration">
//                 <DetailRow showInline={true}  label="Event Frequency" value={listing?.frequency} />
//                 {listing?.frequency=="oneTime" &&<>
//                   <DetailRow showInline={true}  label="Start Date" value={listing?.startDate} />
//                   <DetailRow showInline={true}  label="End Date" value={listing?.endDate} />
//                 </>} 
                
//                 {listing?.frequency=="daily" &&<>
//                   <div className="font-semibold mb-2">Time Slot</div>
//                   <CustomTable
//                     rows={listing?.timeSlots}
//                     columns={[
//                       { field: "startTime", headerName: "startTime"},
//                       {field:"endTime",headerName:"EndTime"}
//                     ]}/>
//                 </>} 
                
//                 {(listing?.frequency=="weekly" || listing?.frequency=="monthly") &&
//                   <>
//                     {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((day) => (
//                       <DetailRow 
//                         key={day}
//                         showInline={true} 
//                         label={day.charAt(0).toUpperCase() + day.slice(1)} 
//                         value={listing?.days?.[day]} 
//                       />
//                     ))}
//                   </>
//                 }
//               </DetailTable>

//               {/* Custom Section */}
//           <DetailTable showInline={true} title="Custom Section">
//   <div className="space-y-6">
//     {/* YouTube Videos Section */}
//     <DetailTable showInline={true} title="YouTube Videos">
//       {listing?.youtubeVideos?.length > 0 ? (
//         listing.youtubeVideos.map((video, index) => (
//           <div key={video._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//             <DetailRow showInline={true} label="Video URL" value={video.videoUrl || video.url} />
//             <DetailRow showInline={true} label="Description" value={video.description} />
//           </div>
//         ))
//       ) : (
//         <div className="text-gray-500 py-2">
//           YouTube videos not provided
//         </div>
//       )}
//     </DetailTable>

//     {/* Instructions Section */}
//     <DetailTable showInline={true} title="Instructions">
//       {listing?.instructions?.length > 0 ? (
//         listing.instructions.map((instruction, index) => (
//           <div key={instruction._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//             <DetailRow showInline={true} label="Title" value={instruction.title} />
//             <DetailRow showInline={true} label="Description" value={instruction.description} />
//           </div>
//         ))
//       ) : (
//         <div className=" text-gray-500 py-2">
//           Instructions not provided
//         </div>
//       )}
//     </DetailTable>

//     {/* FAQs Section */}
//     <DetailTable showInline={true} title="Frequently Asked Questions">
//       {listing?.faqs?.length > 0 ? (
//         listing.faqs.map((faq, index) => (
//           <div key={faq._id || index} className="border border-gray-100 rounded p-3 bg-gray-50">
//             <DetailRow showInline={true} label="Question" value={faq.question} />
//             <DetailRow showInline={true} label="Answer" value={faq.answer} />
//           </div>
//         ))
//       ) : (
//         <div className="text-gray-500 py-2">
//           FAQs not provided
//         </div>
//       )}
//     </DetailTable>
//   </div>
// </DetailTable>
//             </div>

//             {/* Right Column - Images Only */}
//             <div className="lg:ml-2">
//               <div className={listing?.images?.length < 5 ? "flex justify-center gap-5 mt-[20px]" : "grid lg:grid-cols-4 sm:grid-cols-2 gap-5 mt-[20px]"}>
//                 {listing?.images?.map((image, index) => (
//                   <div key={index} className="relative transition-transform duration-300 ease-in-out hover:scale-110 border border-[#d7d5e2] shadow rounded-lg">
//                     <img
//                       src={image}
//                       alt={`listing ${index + 1}`}
//                       className="h-[150px] w-full object-cover rounded-lg"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )
// }

//     return(
//  <ViewPage 
//     loading={loading} 
//     title={listing?.title} 
//     handleOnRemove={() => { navigate(-1) }}
//     handleEditBtnClick={listing?.status !== "pendingApproval" && listing?.isDeleted==false ? () => {  
//         navigate("/createlisting", { state: { listing: listing } });
//     } : undefined}
//      handleDeleteBtnClick={ listing?.isDeleted==false ? () => {  
//        setShowConfirmBox(true)
//     } : undefined}
//     tabs={
//         <Tab 
//             activeTab={activeTab} 
//             onTabChange={(tab) => { setActiveTab(tab) }} 
//             tabs={tabs}
//         />
//     }
// >   {activeTab === "overview" && <>{renderOverviewContent()}</>}
//             {activeTab === "auditTrail" && <div>Audit Trail Content</div>}
//             {activeTab === "participants" && <div>Participants Content</div>}
//             {
//                 showConfirmBox &&
//                 <ConfirmBox
//                 isDelete={true}
//                title={listing?.title}
//                onConfirm={()=>{onDelete()}}
//                onCancel={()=>{setShowConfirmBox(false)}}
//                />

//             }
//         </ViewPage>
        
//     )
// }
// export default ViewListing;
import { currencySymbol, noImagePath } from "../../utils/CommonFunctions";
import { useEffect, useState } from "react";
import VideoPreview from "../controls/VideoPreview";
import DetailTable from "../controls/DetailTable";
import DetailRow from "../controls/DetailRow";
import PopupModal from "../controls/PopupModal"; 
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmBox from "../controls/ConfirmBox";
import PageSection from "../controls/PageSection";
import PageLayout from "../controls/PageLayout";
import TimeLine from "../controls/TimeLine";
import { deleteListing } from "../../api/listings/listings.api";
import { getCollectionAuditTrail } from "../../api/auditTrail/auditTrail";
const ViewListing = ({onClose}) => {
  const [openIndex, setOpenIndex] = useState(-1);

     const location = useLocation();
    const selectedListing = location?.state?.listing;
  const [loading,setLoading]=useState(false);
  const [showConfirmBox,setShowConfirmBox]=useState(false);
  const navigate=useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [mainImage, setMainImage] = useState(selectedListing?.images[0]);
  const [auditTrail,setAuditTrail]=useState([]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };
   const onDelete=async()=>{
    setLoading(true);
try{
    console.log("listing",selectedListing);
    const response=await deleteListing(selectedListing._id);
    if(response.code==0){
        toast.success("Listing delete successfully");
         navigate(-1);
    }
    else{
           toast.error(response?.message || "Failed to delete");
    }

}
catch(error){
toast.error(error?.message || "Failed to delete");
}
finally{
    setLoading(false);
}
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };



  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const fetchAuditData=async()=>{
    try{
   const response=await getCollectionAuditTrail("Listing",selectedListing?._id);
   console.log("response",response);
   if(response.code==0){
    setAuditTrail(response?.data?.auditTrails);
   }
   else{
    toast.error(response?.message || "Failed to fetch audit trails");
    setAuditTrail([]);
   }
    }
    catch(error){
    toast.error(error?.message || "Failed to fetch audit trails");
    }
  }

  useEffect(()=>{
fetchAuditData();
  },[selectedListing])


  return (
//     <PopupModal   title={selectedListing?.title}
// //    onEdit={selectedListing?.status !== "pendingApproval" && selectedListing?.isDeleted==false ? () => {  
// //         navigate("/createlisting", { state: { listing: selectedListing } });
// //     } : undefined}
//    onEdit={selectedListing?.isDeleted==false ? () => {  
//         navigate("/createlisting", { state: { listing: selectedListing } });
//     } : undefined}
//      onDelete={ selectedListing?.isDeleted==false ? () => {  
//        setShowConfirmBox(true)
//     } : undefined}
//   onClose={onClose}>
<PageLayout title={selectedListing?.title} loading={loading} headerIcon={[
  { type: "icon", iconType: "edit", onClick:()=>{navigate("/createlisting",{state:{listing:selectedListing}})} },
  { type: "icon", iconType: "delete", onClick:()=>setShowConfirmBox(true) },
]}>
  <div className="w-full flex gap-5">
      <div className="w-[70%]">
      {/* Hero Section */}
      <div className="relative">
        <img
          src={mainImage || noImagePath()}
          alt={selectedListing?.title}
        className="w-full h-[300px] object-cover border border-gray-200 rounded-lg"
        />
        {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 rounded-b-2xl">
          <h1 className="text-3xl font-bold text-white mb-2">
            {selectedListing?.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90">
            <span className="flex items-center gap-1">
              📅 {formatDate(selectedListing?.startDate)}
            </span>
            <span className="flex items-center gap-1">
              📍 {selectedListing?.locationType === "online" ? "Online Event" : selectedListing?.address?.city || "Location"}
            </span>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {selectedListing?.status}
            </span>
          </div>
        </div> */}
      </div>
     
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-4">
        {/* Left Column - Event Details */}
        <div className="lg:col-span-2 space-y-6">
            <PageSection title={"About The "+selectedListing?.type} showBorder={true}>
  <div className="relative">
    <div 
      className={`overflow-hidden transition-all duration-300 ${
        isExpanded ? 'max-h-none' : 'max-h-12' // 2 lines approx (adjust as needed)
      }`}
    >
      {selectedListing?.description}
    </div>
    
    {/* Show More/Less Button - Only show if content is long enough to truncate */}
    {selectedListing?.description && selectedListing.description.length > 150 && (
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium focus:outline-none cursor-pointer"
      >
        {isExpanded ? 'Show Less' : 'Show More'}
      </button>
    )}
  </div>
</PageSection>
          {/* About Section */}
               <PageSection showBorder={true}> 
            <div className="grid grid-cols-1 sm:grid-cols-2">
            <DetailRow label="Type of listing" value={selectedListing?.type} />
              <DetailRow 
  label="Category" 
  value={selectedListing?.categories.length>0 ? selectedListing?.categories?.map(c => c.label).join(", "):""}
/>
              <DetailRow 
  label="Sub Category" 
  value={selectedListing?.subCategories.length>0 ? selectedListing?.subCategories?.map(c => c.label).join(", "):""}/>
                  <DetailRow label="Frequency" value={selectedListing?.frequency} />
                <DetailRow label="Location Type" value={selectedListing?.locationType === "online" ? "Online" : "Venue"} />
                 <DetailRow label="Registration Fee" value={currencySymbol() +" " +selectedListing?.participantfee} valueClassName={"text-blue-500 font-semibold"}/>
                 <DetailRow label="Registration" value={"Open until "+formatDate(selectedListing?.endDate)}/>
                {selectedListing?.locationType=="specificLocation" &&<DetailRow label={"Seat Capacity"} value={selectedListing?.seatCapacity}/>}
                </div>
            </PageSection>
     

            {/* Date & Time Section */}
            {/* {(selectedListing?.startDate || selectedListing?.endDate) && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Date & Time</h3>
                <div className="flex flex-wrap gap-4">
                  {selectedListing?.startDate && (
                    <div>
                      <div className="text-sm text-blue-700">From</div>
                      <div className="font-medium">{formatDate(selectedListing.startDate)}</div>
                    </div>
                  )}
                  {selectedListing?.endDate && (
                    <div>
                      <div className="text-sm text-blue-700">To</div>
                      <div className="font-medium">{formatDate(selectedListing.endDate)}</div>
                    </div>
                  )}
                </div>
              </div>
            )} */}
       

          {/* Schedule Section */}
              {selectedListing?.frequency === "recurring" && (
                  <PageSection title="Weekly Schedule" showBorder={true}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((day) => (
                  <div key={day} className={`p-3 rounded-lg text-center ${
                    selectedListing?.days?.[day] ? 'bg-green-100 border border-green-200' : 'bg-gray-100'
                  }`}>
                    <div className="font-medium capitalize">{day.slice(0, 3)}</div>
                    <div className="text-sm text-gray-600">
                      {selectedListing?.days?.[day] ? 'Available' : 'Not available'}
                    </div>
                  </div>
                ))}
              </div>
            </PageSection>
       
          )}
          { selectedListing?.timeSlots?.length > 0 && (
             <PageSection title="Time slot" showBorder={true}>
              <div className="space-y-2">
                {selectedListing.timeSlots.map((slot, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Session {index + 1}</span>
                    <span className="text-(--text-gray)">
                      {slot.startTime} - {slot.endTime}
                    </span>
                  </div>
                ))}
              </div>
            </PageSection>
          )}

          {/* Weekly Schedule */}
      

          {/* Venue Details */}
          {selectedListing?.locationType === "specificLocation" && selectedListing?.address && (
                  <PageSection title="Venue Address" showBorder={true}>
                  <div className="space-y-0.5">
        <div>{selectedListing.address.lineAddress1},</div>
        {selectedListing.address.lineAddress2 && (
          <div>{selectedListing.address.lineAddress2},</div>
        )}
        {selectedListing.address.landMark && (
          <div className="text-gray-600">Landmark: {selectedListing.address.landMark},</div>
        )}
        <div className="text-gray-600">
          {selectedListing.address.city}, {selectedListing.address.state} - {selectedListing.address.pincode}
        </div>
      </div>
            </PageSection>
       
          )}

          {/* Videos Section */}
          {selectedListing?.youtubeVideos?.length > 0 && (
            <PageSection title="Event Videos" showBorder={true}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedListing.youtubeVideos.map((video, index) => (
                  <VideoPreview key={index} url={video?.videoUrl} />
                ))}
              </div>
            </PageSection>
            // <section className="bg-white border border-gray-200 rounded-xl p-4">
            //   <div className="text-medium mb-2">Event Videos</div>
            //   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            //     {selectedListing.youtubeVideos.map((video, index) => (
            //       <VideoPreview key={index} url={video?.videoUrl} />
            //     ))}
            //   </div>
            // </section>
          )}

          {/* Instructions */}
          {selectedListing?.instructions?.length > 0 && (
               <PageSection title="Instructions" showBorder={true}>
                  <ol className="list-decimal list-inside space-y-2">
                {selectedListing.instructions.map((instruction, index) => (
                  <li key={index} className="text-(--text-gray) border-b border-gray-100 last:border-b-0">
                    {instruction?.title}
                  </li>
                ))}
              </ol>
            </PageSection>
          
          )}

          {/* FAQs */}
          {selectedListing?.faqs?.length > 0 && (
               <PageSection title="Frequently Asked Questions" showBorder={true}>
                  <div className="space-y-3">
                {selectedListing.faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <button
                      className="flex justify-between items-center w-full p-4 text-left bg-white hover:bg-gray-50"
                      onClick={() => toggleFAQ(index)}
                    >
                      <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                      <svg
                        className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${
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
                        <p className="text-(--text-gray)">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </PageSection>
          
          )}
        </div>

        {/* Right Column - Action Sidebar */}
        <div className="space-y-6">
          {/* Event Summary Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6  top-6">
            <div className="space-y-4">
          
              
              <div className="space-y-3">
               {(selectedListing?.startDate || selectedListing?.endDate)&& <div className="flex items-center gap-2 text-(--text-gray)">
                  <span>📅</span>
                  <span>{formatDate(selectedListing?.startDate)} - {formatDate(selectedListing?.endDate)}</span>
                </div>}
                
                <div className="flex items-center gap-2 text-(--text-gray)">
                  <span>📍</span>
                  <span>
                    {selectedListing?.locationType === "online" 
                      ? "Online "+selectedListing?.type
                      : selectedListing?.address?.city || "Venue"}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-(--text-gray)">
                  <span>⏰</span>
                  <span>{selectedListing?.frequency}</span>
                </div>
             <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
  selectedListing?.status === 'approved' ? 'bg-green-100 text-green-800 border border-green-200' :
  selectedListing?.status === 'pendingApproval' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
  selectedListing?.status === 'rejected' ? 'bg-red-100 text-red-800 border border-red-200' :
  'bg-gray-100 text-gray-800 border border-gray-200' // draft
}`}>
  {/* Icons */}
  {selectedListing?.status === 'approved' && '✅'}
  {selectedListing?.status === 'pendingApproval' && '⏳'}
  {selectedListing?.status === 'rejected' && '❌'}
  {selectedListing?.status === 'draft' && '📝'}
  
  {/* Formatted Text */}
  {selectedListing?.status === 'pendingApproval' ? 'Pending Approval' :
   selectedListing?.status === 'approved' ? 'Approved' :
   selectedListing?.status === 'rejected' ? 'Rejected' :
   'Draft'}
</span>
              </div>

              {/* <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                Book Now
              </button>
              
              <button className="w-full border border-gray-300 hover:bg-gray-50 text-(--text-gray) py-3 px-4 rounded-lg font-semibold transition-colors">
                Share Event
              </button> */}
            </div>
          </div>

          {/* Gallery Preview */}
          {selectedListing?.images?.length > 1 && (
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="text-medium mb-2">Event Gallery</div>
              <div className="grid grid-cols-2 gap-3">
                {selectedListing.images.slice(1, 5).map((image, index) => (
                  <div key={index} className="aspect-square rounded-lg overflow-hidden">
                    <img
                      onClick={()=>{setMainImage(image)}}
                      src={image}
                      alt={`Event gallery ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    <div className="w-[30%]">
      <div className="flex flex-col gap-6"> 
    <PageSection title={selectedListing?.type+" Detail"} >
     <DetailTable showInline={true}>
        <DetailRow showInline={true} label={"No of participants"} value={selectedListing?.participantCount}/>
            <DetailRow showInline={true} label={"Earning"} value={currencySymbol()+ " " +selectedListing?.earning}/>
       </DetailTable>
     
  
     </PageSection>
         <PageSection title={"Audit Trail"}>
        <TimeLine data={auditTrail}/>
     </PageSection>
      </div>
 
 

    </div>
    

  </div>
  
     {
                showConfirmBox &&
                <ConfirmBox
                isDelete={true}
               title={selectedListing?.title}
               onConfirm={()=>{onDelete()}}
               onCancel={()=>{setShowConfirmBox(false)}}
               />

            }
          </PageLayout>
    // </PopupModal>
  );
};

export default ViewListing;