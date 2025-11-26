// TimeSlot.jsx
import { useState } from 'react';
import Button from './Button';

const TimeSlot = ({ 
    timeSlots = [],
    onTimeSlotsChange,
    label = "Time Slots",
    addButtonText = "Add Time Slot",
    removeButtonText = "Remove",
    errorMessage = "",
}) => {
    const [newTimeSlot, setNewTimeSlot] = useState({ startTime: '', endTime: '' });

    // Convert "12.30" format to "12:30" for time input
    const formatToTimeInput = (timeStr) => {
        if (!timeStr) return '';
        return timeStr.replace('.', ':');
    };

    // Convert "12:30" format back to "12.30"
    const formatFromTimeInput = (timeStr) => {
        if (!timeStr) return '';
        return timeStr.replace(':', '.');
    };

    // Convert "12.30" to "12:30 PM" for display
    const formatTimeForDisplay = (timeStr) => {
        if (!timeStr) return '';
        const timeWithColon = timeStr.replace('.', ':');
        const [hours, minutes] = timeWithColon.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const formattedHour = hour % 12 || 12;
        return `${formattedHour}:${minutes} ${ampm}`;
    };

    // Validate time format (HH.MM)
    const isValidTimeFormat = (timeStr) => {
        const timeRegex = /^([0-1]?[0-9]|2[0-3])\.[0-5][0-9]$/;
        return timeRegex.test(timeStr);
    };

    // Convert "12.30" to minutes for comparison
    const timeToMinutes = (timeStr) => {
        if (!timeStr) return 0;
        const [hours, minutes] = timeStr.split('.').map(Number);
        return hours * 60 + minutes;
    };

    const handleAddTimeSlot = () => {
        if (newTimeSlot.startTime && newTimeSlot.endTime && 
            isValidTimeFormat(newTimeSlot.startTime) && 
            isValidTimeFormat(newTimeSlot.endTime) &&
            timeToMinutes(newTimeSlot.startTime) < timeToMinutes(newTimeSlot.endTime)) {
            
            const updatedSlots = [...timeSlots, { 
                startTime: newTimeSlot.startTime,
                endTime: newTimeSlot.endTime
            }];
            onTimeSlotsChange(updatedSlots);
            setNewTimeSlot({ startTime: '', endTime: '' });
        }
    };

    const handleRemoveTimeSlot = (index) => {
        const updatedSlots = timeSlots.filter((_, i) => i !== index);
        onTimeSlotsChange(updatedSlots);
    };

    const handleTimeChange = (field, value) => {
        // Convert time input format "12:30" to our format "12.30"
        const formattedValue = formatFromTimeInput(value);
        setNewTimeSlot(prev => ({ ...prev, [field]: formattedValue }));
    };

    const isAddButtonDisabled = () => {
        return !newTimeSlot.startTime || 
               !newTimeSlot.endTime || 
               !isValidTimeFormat(newTimeSlot.startTime) || 
               !isValidTimeFormat(newTimeSlot.endTime) ||
               timeToMinutes(newTimeSlot.startTime) >= timeToMinutes(newTimeSlot.endTime);
    };

    return (
        <div className={`w-full ${errorMessage ? "border-red-500" : "border-[#d7d5e2]"} hover:border-[#408dfb] focus-within:shadow-[0_0_0_3px_rgba(64,_141,_251,_0.16)] rounded-lg p-4 bg-(--input-bg)`}>
            <h3 className={`text-[16px] ${errorMessage && "text-red-500"} mb-4`}>{label}</h3>
            
            {/* Add New Time Slot */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4 w-full">
                <div className="flex-1 min-w-0">
                    <label className="block mb-1">
                        Start Time
                    </label>
                    <input
                        type="time"
                        value={formatToTimeInput(newTimeSlot.startTime)}
                        onChange={(e) => handleTimeChange('startTime', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {newTimeSlot.startTime && !isValidTimeFormat(newTimeSlot.startTime) && (
                        <p className="text-red-500 text-xs mt-1">Invalid time format</p>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <label className="block mb-1">
                        End Time
                    </label>
                    <input
                        type="time"
                        value={formatToTimeInput(newTimeSlot.endTime)}
                        onChange={(e) => handleTimeChange('endTime', e.target.value)}
                        min={formatToTimeInput(newTimeSlot.startTime)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {newTimeSlot.endTime && !isValidTimeFormat(newTimeSlot.endTime) && (
                        <p className="text-red-500 text-xs mt-1">Invalid time format</p>
                    )}
                </div>
                <div className="sm:w-auto w-full flex items-end">
                    <Button 
                        onClick={handleAddTimeSlot}
                        disabled={isAddButtonDisabled()} 
                        type="primary"
                        className="w-full sm:w-auto min-w-[120px]"
                    >
                        {addButtonText}
                    </Button>
                </div>
            </div>

            {/* Display Added Time Slots */}
            {timeSlots.length > 0 ? (
                <div className="space-y-2 w-full">
                    <h4 className="font-medium text-gray-700">Added Time Slots:</h4>
                    {timeSlots.map((slot, index) => (
                        <div key={index} className="flex items-center justify-between bg-white p-3 rounded border w-full">
                            <span className="text-sm font-medium flex-1 min-w-0">
                                {formatTimeForDisplay(slot.startTime)} - {formatTimeForDisplay(slot.endTime)}
                            </span>
                            <button
                                type="button"
                                onClick={() => handleRemoveTimeSlot(index)}
                                className="text-red-600 cursor-pointer hover:text-red-800 text-sm font-medium whitespace-nowrap ml-2"
                            >
                                {removeButtonText}
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-sm">No time slots added yet.</p>
            )}
            {errorMessage &&
                <span className='text-red-500'>{errorMessage}</span>
            }
        </div>
    );
};

export default TimeSlot;