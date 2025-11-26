import React, { useEffect, useState, useCallback } from "react";
import ListingCard from "../../controls/ListingCard";
import Pagination from "../../controls/Pagination";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { getStatusBadge, noImagePath } from "../../../utils/CommonFunctions";
import DetailTable from "../../controls/DetailTable";
import DetailRow from "../../controls/DetailRow";
import VideoPreview from "../../controls/VideoPreview";
import InstructorDataViewPage from "../../controls/InstructorDataViewPage";
import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/slice/userSlice";
import { getUserEnrollments } from "../../../api/enrollments/Enrollments.api";

const InstructorParticipant = () => {
    const user=useSelector(selectUser);
  const [from, setFrom] = useState(0);
  const [size, setSize] = useState(25);
  const [totalCount, setTotalCount] = useState(0);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedParticipant,setSelectedParticipant]=useState({});
  const [searchText, setSearchText] = useState("");
  const navigate=useNavigate();

  
  // Calculate current page (1-based)
  const currentPage = Math.floor(from / size) + 1;
console.log("user",user);
  const fetchParticipantData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getUserEnrollments(from,
  size,
  user.instructorId,
  "",
  searchText,
   false);
      if (response.code === 0) {
        setParticipants(response.data);
        setTotalCount(response.totalCount);
      } else {
        toast.error(response?.message || "Failed to fetch listings");
        setParticipants([]);
        setTotalCount(0);
      }
    } catch (error) {
      toast.error(error?.message || "Failed to fetch listings");
      setParticipants([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [from, size, searchText]);

  useEffect(() => {
    fetchParticipantData();
  }, [fetchParticipantData]);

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
    // navigate("/viewlisting",{state:{listing:item}});
    // setSelectedListing(item);
    // setShowPopupModal(true);
};

  return (
    <InstructorDataViewPage
    title={"Participants"}
    iconType={"participants"}
      header={{
        search: {
          searchBar: true,
          placeholder: "Search",
          value: searchText,
          onSearchChange: handleSearchChange,
        },
        
      }}
      loading={loading}
      
    >
      <div className="flex flex-col gap-5">
        {/* Listings Grid */}
        <div className="flex flex-col gap-5">
          {participants.length > 0 ? (
            participants.map((participant, index) => (
              <ListingCard
                imagePath={participant?.user?.profileImage}
                onRowClick={() => handleRowClick(participant)}
                rightContent={
             <div className="relative flex flex-col justify-between h-full">

  {/* STATUS BADGE - right top */}
  <div className="absolute right-2 top-2">
    <span
      className={`px-3 py-1 text-sm font-medium rounded-lg ${getStatusBadge(participant?.status)}`}
    >
      {participant?.status}
    </span>
  </div>

  <div>
    <div className="text-medium">{participant?.user?.name}</div>
    <div>{participant?.listing?.type}</div>
    <div>{participant?.listing.category}</div>
    <div>{participant?.listing.subCategory}</div>

    <p className="text-(--text-gray) line-clamp-2">
      {participant?.listing?.description}
    </p>
  </div>

</div>

                }
              />
            ))
          ) : (
            !loading && (
              <div className="text-center py-8 text-(--text-gray)">
                No participant found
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

export default InstructorParticipant;