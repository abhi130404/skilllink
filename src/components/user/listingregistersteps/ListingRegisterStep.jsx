import { useLocation, useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import PageSection from "../../controls/PageSection";
import Button from "../../controls/Button";
import Input from "../../controls/Input";
import { toast } from "react-toastify";
import { calculateDuration } from "../../../utils/CommonFunctions";
import { enrollInListing } from "../../../api/enrollments/Enrollments.api";
import Loading from "../../controls/Loading";

const ListingRegisterStep = ({ listing,onSave }) => {
  const navigate=useNavigate();
   const [loading,setLoading]=useState(false);
  const [currentStep, setCurrentStep] = useState(1); // Step 1: Date, Step 2: Time
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(listing.startDate));

  // Helper function to normalize dates (remove time component)
  const normalizeDate = (date) => {
    const normalized = new Date(date);
    return new Date(Date.UTC(
      normalized.getFullYear(),
      normalized.getMonth(),
      normalized.getDate()
    ));
  };

  // Generate calendar dates for the current month view
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const startDay = new Date(year, month, 1 - firstDay.getDay());
    
    const days = [];
    const date = new Date(startDay);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    
    return days;
  }, [currentMonth]);

  // Check if a date is within the listing's available range
  const isDateAvailable = (date) => {
    const startDate = normalizeDate(new Date(listing.startDate));
    const endDate = normalizeDate(new Date(listing.endDate));
    const compareDate = normalizeDate(date);
    
    if (compareDate < startDate || compareDate > endDate) {
      return false;
    }
    
    if (listing.frequency === "recurring") {
      const dayIndex = date.getDay();
      const dayName = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][dayIndex];
      
      if (listing.days && listing.days[dayName] !== undefined) {
        return listing.days[dayName] === true;
      }
      return false;
    }
    
    return true;
  };

  // Check if date is selected
  const isDateSelected = (date) => {
    if (!selectedDate) return false;
    
    const selected = normalizeDate(new Date(selectedDate));
    const compareDate = normalizeDate(date);
    
    return compareDate.getTime() === selected.getTime();
  };

  // Check if date is today
  const isToday = (date) => {
    const today = normalizeDate(new Date());
    const compareDate = normalizeDate(date);
    
    return compareDate.getTime() === today.getTime();
  };

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Handle date selection from calendar
  const handleDateSelect = (date) => {
    if (!isDateAvailable(date)) return;
    
    const normalizedDate = normalizeDate(date);
    const year = normalizedDate.getFullYear();
    const month = String(normalizedDate.getMonth() + 1).padStart(2, '0');
    const day = String(normalizedDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    const dayName = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][date.getDay()];
    
    setSelectedDate(dateStr);
    setSelectedDay(dayName);
  };

  // Navigate to previous month
  const prevMonth = () => {
    const prevMonthDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    setCurrentMonth(prevMonthDate);
  };

  // Navigate to next month
  const nextMonth = () => {
    const nextMonthDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    setCurrentMonth(nextMonthDate);
  };

  // Get available time slots for the selected date
  const getAvailableTimeSlots = () => {
    if (!selectedDate) return [];
    return listing.timeSlots || [];
  };

  const availableTimeSlots = getAvailableTimeSlots();

  // Handle continue to step 2
  const handleContinueToTimeSlot = () => {
    if (selectedDate) {
      setCurrentStep(2);
    }
  };

  // Handle back to step 1
  const handleBackToDate = () => {
    setCurrentStep(1);
    setSelectedTimeSlot(null);
  };

  // Handle final booking confirmation
const handleConfirmBooking = async () => {
  setLoading(true);
  try {

    const payload = {
      listingId: listing._id,
      selectedDate: selectedDate,
      selectedSlot: {
        startTime: selectedTimeSlot.startTime,
        endTime: selectedTimeSlot.endTime
      },
      instructorId:listing.instructorId
    };

    const response = await enrollInListing(payload);

    if (response.code === 0) {
      console.log("comming here");
      toast.success("Booked successfully");
      if(onSave){
        onSave();
      }
      navigate("/home");
    } else {
      toast.error(response?.message || "Failed to book. Please try again.");
    }

  } catch (error) {
    toast.error(error?.message || "Failed to book. Please try again!");
  }
  finally{
    setLoading(false);
  }
};


  return (
    <div className="max-w-2xl mx-auto">
      {loading ? <Loading/>:

      
      <div>
     

        {/* STEP 1: DATE SELECTION */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Calendar Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="p-2 rounded-lg transition-colors hover:bg-gray-100 text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <h3 className="text-lg font-semibold text-gray-800">
                  {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h3>
                
                <button
                  type="button"
                  onClick={nextMonth}
                  className="p-2 rounded-lg transition-colors hover:bg-gray-100 text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="p-4">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((date, index) => {
                    const isAvailable = isDateAvailable(date);
                    const isSelected = isDateSelected(date);
                    const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                    const isTodayDate = isToday(date);
                    
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDateSelect(date)}
                        disabled={!isAvailable}
                        className={`
                          h-12 rounded-lg text-sm font-medium transition-all relative cursor-pointer
                          ${isSelected 
                            ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg transform scale-105' 
                            : isTodayDate
                            ? 'bg-blue-50 text-blue-700 border-2 border-blue-300'
                            : isAvailable
                            ? 'hover:bg-blue-50 text-gray-900 hover:shadow-sm border border-transparent'
                            : 'text-gray-400 cursor-not-allowed bg-gray-50'
                          }
                          ${!isCurrentMonth ? 'opacity-40' : ''}
                        `}
                      >
                        {date.getDate()}
                        {isTodayDate && !isSelected && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Calendar Legend */}
              <div className="flex items-center justify-center gap-6 p-4 border-t border-gray-200 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded shadow-sm"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-50 border-2 border-blue-300 rounded"></div>
                  <span>Today</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-50 rounded"></div>
                  <span>Unavailable</span>
                </div>
              </div>
            </div>

            {/* SELECTED DATE DISPLAY */}
            {/* {selectedDate && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-blue-600 font-medium mb-1">Selected Date</div>
                    <div className="text-xl font-bold text-gray-800">
                      {formatDate(new Date(selectedDate))}
                    </div>
                    {listing.frequency === "recurring" && (
                      <div className="text-sm text-blue-600 mt-2">
                        📅 This is a <span className="capitalize font-semibold">{selectedDay}</span> session
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDate("");
                      setSelectedDay("");
                    }}
                    className="text-blue-600 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-lg transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            )} */}

            {/* CONTINUE BUTTON */}
            <Button
              type="primary"
              showFullWidth={true}
              disabled={!selectedDate}
              onClick={handleContinueToTimeSlot}
              className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 py-4 text-lg font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Select Time Slot →
            </Button>
          </div>
        )}

        {/* STEP 2: TIME SLOT SELECTION */}
        {currentStep === 2 && (
          <div className="space-y-6">
            {/* BACK BUTTON & SELECTED DATE */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <button
                type="button"
                onClick={handleBackToDate}
                className="flex cursor-pointer items-center text-blue-600 hover:text-blue-800 font-medium mb-4 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Change Date
              </button>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                <div className="text-sm text-blue-600 font-semibold mb-1">Selected Date</div>
                <div className="font-semibold">
                  {formatDate(new Date(selectedDate))}
                </div>
              </div>
            </div>

            {/* TIME SLOTS */}
            {availableTimeSlots.length > 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-800 mb-5 text-[16px] flex items-center">
                  <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Available Time Slots
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableTimeSlots.map((ts, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedTimeSlot(ts)}
                      className={`
                        p-5 border-2 rounded-xl text-left transition-all duration-200 cursor-pointer
                        ${selectedTimeSlot === ts 
                          ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg transform scale-[1.03]' 
                          : 'border-gray-200 bg-white hover:border-blue-400 hover:shadow-md hover:bg-blue-50'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between mb-2 ">
                        <div className="font-semibold text-gray-800 ">
                          🕐 {ts.startTime} - {ts.endTime}
                        </div>
                        {selectedTimeSlot === ts && (
                          <div className="bg-blue-600 text-white rounded-full p-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      
                  
                        <div className="text-sm text-gray-600 flex items-center mt-2">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                           Duration: {calculateDuration(ts.startTime, ts.endTime)}
                        </div>
                      
                      
                      {ts.availableSpots !== undefined && (
                        <div className={`text-sm font-medium mt-2 flex items-center ${
                          ts.availableSpots < 5 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          {ts.availableSpots} {ts.availableSpots === 1 ? 'spot' : 'spots'} left
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 text-center">
                <svg className="w-16 h-16 text-yellow-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-yellow-800 font-semibold text-[16px]">No Available Time Slots</div>
                <div className="text-yellow-600 text-sm mt-2">
                  There are no available time slots for the selected date. Please choose another date.
                </div>
              </div>
            )}

            {/* CONFIRM BUTTON */}
            <Button
              type="primary"
              showFullWidth={true}
              disabled={!selectedTimeSlot}
              onClick={handleConfirmBooking}
                 >
              ✓ Confirm Booking
            </Button>
          </div>
        )}
      </div>}
    </div>
  );
};

export default ListingRegisterStep;
