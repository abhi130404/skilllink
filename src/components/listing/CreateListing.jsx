

import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../controls/PageLayout";
import PageSection from "../controls/PageSection";
import { useEffect, useState } from "react";
import ImageUpload from "../controls/ImageUpload";
import Select from "../controls/Select";
import Input from "../controls/Input";
import TextArea from "../controls/TextArea";
import { FaTimes, FaPlus, FaYoutube, FaListAlt, FaQuestionCircle } from "react-icons/fa";
import { listingCategories, listingSubCategories, listingTypes } from "../listing/Type";
import Autocompletesearch from "../controls/Autocompletesearch";
import Icon from "../../assets/icons/Icon";
import DateInput from "../controls/DateInput";
import TimeSlot from "../controls/TimeSlot";
import Button from "../controls/Button";
import LocationPicker from "../controls/LocationPicker";
import { toast } from "react-toastify";
import { uploadSingleFile } from "../../api/fileUpload/upload";
import { currencySymbol } from "../../../src/utils/CommonFunctions";
import { createListing, updateListing } from "../../api/listings/listings.api";

const CreateListing = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const listing = location?.state?.listing;
    console.log("listing for edit", listing);

    const [loading, setLoading] = useState(false);
    const [seatCapacity, setSeatCapacity] = useState(0);
    const [type, setType] = useState("");
    const [typeId, setTypeId] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [subCategory, setSubCategory] = useState("");
    const [subCategoryId, setSubCategoryId] = useState("");
    const [imgLoading, setImgLoading] = useState(false);
    const [imgArray, setImgArray] = useState([]);
    const [facebookUrl, setFacebookUrl] = useState("");
    const [instagramUrl, setInstagramUrl] = useState("");
    const [linkedInUrl, setLinkedInUrl] = useState("");
    const [showMap, setShowMap] = useState(false);
    const [title, setTitle] = useState("");
    const [titleError, setTitleError] = useState("");
    const [descriptionError, setDescriptionError] = useState("");
    const [typeError, setTypeError] = useState("");
    const [categoryError, setCategoryError] = useState("");
    const [startDateError, setStartDateError] = useState("");
    const [endDateError, setEndDateError] = useState("");
    const [timeSlotError, setTimeSlotError] = useState("");
    const [dayError, setDayError] = useState("");
    const [lineAddress1Error, setLineAddress1Error] = useState("");
    const [cityError, setCityError] = useState("");
    const [stateError, setStateError] = useState("");
    const [pincodeError, setPincodeError] = useState("");
    const [scrollToTop, setScrollToTop] = useState(false);
    const [registrationStartDate, setRegistrationStartDate] = useState("");
    const [registrationEndDate, setRegistrationEndDate] = useState("");
    const [registrationFee, setRegistrationFee] = useState("");
    const [registrationFeeType, setRegistrationFeeType] = useState("");

    const [categorySearchText, setCategorySearchText] = useState("");
    const [subcategorySearchText, setSubCategorySearchText] = useState("");
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedSubCategories, setSelectedSubCategories] = useState([]);

    const allListingTypes = listingTypes;
    const allListingCategories = listingCategories;
    const allListingSubCategories = listingSubCategories;

    const [filterListingTypes, setFilterListingTypes] = useState(allListingTypes);
    const [filterListingCategories, setFilterListingCategories] = useState([]);
    const [filterListingSubCategories, setFilterListingSubCategories] = useState([]);

    const [days, setDays] = useState({
        sunday: false,
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false
    });

    const [eventFrequency, setEventFrequency] = useState("oneTime");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [locationType, setLocationType] = useState("online");

    // Single address object
    const [address, setAddress] = useState({
        lineAddress1: "",
        lineAddress2: "",
        landMark: "",
        pincode: "",
        city: "",
        state: "",
        lat: "",
        lon: "",
        fullAddress: ""
    });

    // YouTube Videos State
    const [youtubeVideos, setYoutubeVideos] = useState([{ url: "", description: "" }]);

    // Instructions State
    const [instructions, setInstructions] = useState([{ title: "", description: "" }]);

    // FAQs State
    const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);

    const [timeSlots, setTimeSlots] = useState([]);

    // Initialize form with listing data when in edit mode
    // Initialize form with listing data when in edit mode
    useEffect(() => {
        if (listing) {
            console.log("Setting listing data for edit:", listing);

            // Basic information
            setType(listing?.type || "");
            setTypeId(listing?.typeId || "");
            setTitle(listing?.title || "");
            setDescription(listing?.description || "");
            setSeatCapacity(listing?.seatCapacity || 0);
            setRegistrationFee(listing?.participantfee || "");

            // Handle multiple categories and subcategories - FIXED
            if (listing?.categories && Array.isArray(listing.categories)) {
                // Ensure the categories have the correct structure
                const formattedCategories = listing.categories.map(cat => ({
                    label: cat.label || "",
                    value: cat.value || ""
                }));
                setSelectedCategories(formattedCategories);
            } else {
                setSelectedCategories([]);
            }

            if (listing?.subCategories && Array.isArray(listing.subCategories)) {
                // Ensure the subcategories have the correct structure
                const formattedSubCategories = listing.subCategories.map(subCat => ({
                    label: subCat.label || "",
                    value: subCat.value || ""
                }));
                setSelectedSubCategories(formattedSubCategories);
            } else {
                setSelectedSubCategories([]);
            }

            // Images
            setImgArray(listing?.images || []);

            // Social media
            setFacebookUrl(listing?.facebookUrl || "");
            setInstagramUrl(listing?.instagramUrl || "");
            setLinkedInUrl(listing?.linkedInUrl || "");

            // Event configuration
            setEventFrequency(listing?.frequency || "oneTime");
            setStartDate(listing?.startDate || "");
            setEndDate(listing?.endDate || "");
            setTimeSlots(listing?.timeSlots || []);

            // Days configuration
            if (listing?.days) {
                setDays({
                    sunday: listing.days.sunday || false,
                    monday: listing.days.monday || false,
                    tuesday: listing.days.tuesday || false,
                    wednesday: listing.days.wednesday || false,
                    thursday: listing.days.thursday || false,
                    friday: listing.days.friday || false,
                    saturday: listing.days.saturday || false
                });
            }

            // Location type and address
            setLocationType(listing?.locationType || "online");
            if (listing?.address) {
                setAddress({
                    lineAddress1: listing.address.lineAddress1 || "",
                    lineAddress2: listing.address.lineAddress2 || "",
                    landMark: listing.address.landMark || "",
                    pincode: listing.address.pincode || "",
                    city: listing.address.city || "",
                    state: listing.address.state || "",
                    lat: listing.address.lat || "",
                    lon: listing.address.lon || "",
                    fullAddress: listing.address.fullAddress || ""
                });
            }

            // Custom sections
            setYoutubeVideos(listing?.youtubeVideos?.length > 0
                ? listing.youtubeVideos.map(video => ({
                    url: video.videoUrl || "",
                    description: video.description || ""
                }))
                : [{ url: "", description: "" }]
            );

            setInstructions(listing?.instructions?.length > 0
                ? listing.instructions
                : [{ title: "", description: "" }]
            );

            setFaqs(listing?.faqs?.length > 0
                ? listing.faqs
                : [{ question: "", answer: "" }]
            );

            // Update filtered categories based on type
              if (listing?.typeId) {
                const categories = allListingCategories.filter((category) =>
                    category.type.includes(listing.typeId)
                );
                setFilterListingCategories(categories);

                // Update filtered subcategories based on categories
                if (listing?.categories) {
                    const categoryCodes = listing.categories.map(cat => cat.value);
                    const subCategories = allListingSubCategories.filter((subCategory) =>
                        subCategory.category.some(cat => categoryCodes.includes(cat))
                    );
                    setFilterListingSubCategories(subCategories);
                }
            }

            // Debug log to check what's being set
            console.log("Selected Categories:", listing?.categories);
            console.log("Selected SubCategories:", listing?.subCategories);
        }
    }, [listing]);

    // Update filtered categories when type changes


    // Update filtered subcategories when categories change
 

    const handleImageDelete = (index) => {
        setImgArray(prevImgArray => prevImgArray.filter((_, i) => i !== index));
    };

    const handleImageUpload = async (image) => {
        setImgLoading(true);
        try {
            console.log("image", image);
            const response = await uploadSingleFile(image);
            console.log("response", response);
            if (response.code === 0) {
                const uploadurl = response.fileUrl;
                console.log("uploadurl", uploadurl);
                // Always update the imgArray when upload is successful
                setImgArray((prevImgArray) => {
                    // Check if we haven't reached the limit
                    if (prevImgArray.length < 5) {
                        return [...prevImgArray, uploadurl];
                    }
                    return prevImgArray; // Return unchanged if limit reached
                });
            }
        } catch (error) {
            console.error("Image upload failed:", error);
        } finally {
            setImgLoading(false);
        }
    };

    // Handle address field changes
    const handleAddressChange = (field, value) => {
        setAddress(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle location selection from map
    const handleLocationSelect = (locationData) => {
        setAddress(prev => ({
            ...prev,
            ...locationData
        }));
        setShowMap(false);
    };

    // Category Functions
const handleCategorySelect = (item) => {
    const alreadyExists = selectedCategories.some(
        category => category.value === item.value
    );

    if (!alreadyExists) {
        const updatedCategories = [
            ...selectedCategories,
            {
                label: item.label,
                value: item.value,
            },
        ];
        
        setSelectedCategories(updatedCategories);
        
        // Use the updated categories directly (not from state)
        const categoryCodes = updatedCategories.map(cat => cat.value);
        const subCategories = allListingSubCategories.filter((subCategory) =>
            subCategory.category.some(cat => categoryCodes.includes(cat))
        );
        setFilterListingSubCategories(subCategories);
    }
    setCategorySearchText(""); // Clear search text
    setCategoryError("");
};


const removeCategory = (index) => {
    // Get the category being removed
    const categoryToRemove = selectedCategories[index];
    
    // Remove the category
    const updatedCategories = selectedCategories.filter((_, i) => i !== index);
    setSelectedCategories(updatedCategories);
    
    // Update filtered subcategories based on remaining categories
    const categoryCodes = updatedCategories.map(cat => cat.value);
    const subCategories = allListingSubCategories.filter((subCategory) =>
        subCategory.category.some(cat => categoryCodes.includes(cat))
    );
    setFilterListingSubCategories(subCategories);
    
    // Remove subcategories that belong specifically to the removed category
    setSelectedSubCategories(prev => {
        return prev.filter(subCat => {
            // Find the subcategory definition
            const subCategoryDef = allListingSubCategories.find(
                sub => sub.value === subCat.value
            );
            
            if (!subCategoryDef) return false;
            
            // Check if this subcategory belongs ONLY to the removed category
            const belongsToRemovedCategory = subCategoryDef.category.includes(categoryToRemove.value);
            const belongsToOtherCategories = subCategoryDef.category.some(
                cat => cat !== categoryToRemove.value && updatedCategories.some(c => c.value === cat)
            );
            
            // Keep the subcategory if it belongs to other selected categories
            return !belongsToRemovedCategory || belongsToOtherCategories;
        });
    });
};

    // SubCategory Functions
    const handleSubCategorySelect = (item) => {
        const alreadyExists = selectedSubCategories.some(
            subCategory => subCategory.value === item.value
        );

        if (!alreadyExists) {
            setSelectedSubCategories(prev => [
                ...prev,
                {
                    label: item.label,
                    value: item.value,
                },
            ]);
        }
        setSubCategorySearchText(""); // Clear search text
    };

    const removeSubCategory = (index) => {
        setSelectedSubCategories(prev => prev.filter((_, i) => i !== index));
    };

    // YouTube Videos Functions
    const addYoutubeVideo = () => {
        setYoutubeVideos([...youtubeVideos, { url: "", description: "" }]);
    };

    const removeYoutubeVideo = (index) => {
        if (youtubeVideos.length > 1) {
            setYoutubeVideos(youtubeVideos.filter((_, i) => i !== index));
        }
    };

    const updateYoutubeVideo = (index, field, value) => {
        const updatedVideos = youtubeVideos.map((video, i) =>
            i === index ? { ...video, [field]: value } : video
        );
        setYoutubeVideos(updatedVideos);
    };

    // Instructions Functions
    const addInstruction = () => {
        setInstructions([...instructions, { title: "", description: "" }]);
    };

    const removeInstruction = (index) => {
        if (instructions.length > 1) {
            setInstructions(instructions.filter((_, i) => i !== index));
        }
    };

    const updateInstruction = (index, field, value) => {
        const updatedInstructions = instructions.map((instruction, i) =>
            i === index ? { ...instruction, [field]: value } : instruction
        );
        setInstructions(updatedInstructions);
    };

    const toggleDay = (dayKey) => {
        setDays(prev => ({
            ...prev,
            [dayKey]: !prev[dayKey]
        }));
        setDayError("");
    };

    // FAQs Functions
    const addFaq = () => {
        setFaqs([...faqs, { question: "", answer: "" }]);
    };

    const removeFaq = (index) => {
        if (faqs.length > 1) {
            setFaqs(faqs.filter((_, i) => i !== index));
        }
    };

    const updateFaq = (index, field, value) => {
        const updatedFaqs = faqs.map((faq, i) =>
            i === index ? { ...faq, [field]: value } : faq
        );
        setFaqs(updatedFaqs);
    };

    const validateForm = () => {
        let isValid = true;

        // Reset all errors
        setTitleError("");
        setDescriptionError("");
        setTypeError("");
        setCategoryError("");
        setStartDateError("");
        setEndDateError("");
        setTimeSlotError("");
        setDayError("");
        setLineAddress1Error("");
        setCityError("");
        setStateError("");
        setPincodeError("");

        // Basic validations
        if (!title.trim()) {
            setTitleError("Please provide title");
            isValid = false;
        }

        if (!description.trim()) {
            setDescriptionError("Please provide description");
            isValid = false;
        }

        if (!typeId) {
            setTypeError("Please select type");
            isValid = false;
        }

        if (selectedCategories.length === 0) {
            setCategoryError("Please select at least one category");
            isValid = false;
        }

        // Location specific validations
        if (locationType === "specificLocation") {
            if (!address.lineAddress1.trim()) {
                setLineAddress1Error("Please provide line address 1");
                isValid = false;
            }

            if (!address.city.trim()) {
                setCityError("Please provide city");
                isValid = false;
            }

            if (!address.state.trim()) {
                setStateError("Please provide state");
                isValid = false;
            }

            if (!address.pincode.trim()) {
                setPincodeError("Please provide pincode");
                isValid = false;
            } else if (address.pincode.length !== 6) {
                setPincodeError("Pincode must be exactly 6 digits");
                isValid = false;
            }
        }

        // Event frequency validations
       
            if (!startDate) {
                setStartDateError("Please provide start date");
                isValid = false;
            }
            if (!endDate) {
                setEndDateError("Please provide end date");
                isValid = false;
            }
        

       
            if (!timeSlots || timeSlots.length === 0) {
                setTimeSlotError("Please add at least one slot");
                isValid = false;
            }
      

        if (eventFrequency === "recurring") {
            const selectedDays = Object.values(days);
            const atLeastOneSelected = selectedDays.some((value) => value === true);
            if (!atLeastOneSelected) {
                setDayError("Please select at least one day");
                isValid = false;
            }
        }

        return isValid;
    };

    const onSave = async (status) => {
        setScrollToTop(false);

        if (!validateForm()) {
            setScrollToTop(true);
            return;
        }

        setLoading(true);

        // Filter out empty youtube videos (both url and description empty)
        const filteredYoutubeVideos = youtubeVideos.filter(video =>
            video.url.trim() !== "" || video.description.trim() !== ""
        ).map(video => ({
            videoUrl: video.url,
            description: video.description
        }));

        // Filter out empty instructions (both title and description empty)
        const filteredInstructions = instructions.filter(instruction =>
            instruction.title.trim() !== "" || instruction.description.trim() !== ""
        );

        // Filter out empty FAQs (both question and answer empty)
        const filteredFaqs = faqs.filter(faq =>
            faq.question.trim() !== "" || faq.answer.trim() !== ""
        );

        // Prepare the data object according to the schema
        const listingData = {
            title: title,
            type: type,
            typeId: typeId,
            categories: selectedCategories,
            subCategories: selectedSubCategories,
            description: description,
            participantfee: registrationFee ? Number(registrationFee) : 0,
            seatCapacity: locationType === "specificLocation" ? Number(seatCapacity) : 0,
            locationType: locationType,
            facebookUrl: facebookUrl,
            instagramUrl: instagramUrl,
            linkedInUrl: linkedInUrl,
            frequency: eventFrequency,
            startDate: startDate,
            endDate: endDate,
            timeSlots: timeSlots,
            days: days,
            images: imgArray,
            isDeleted: false,
            status: status
        };

        // Include listing ID if editing
        if (listing?._id) {
            listingData._id = listing._id;
        }

        // Only include address if location type is specificLocation
        if (locationType === "specificLocation") {
            listingData.address = {
                lineAddress1: address.lineAddress1,
                lineAddress2: address.lineAddress2,
                city: address.city,
                state: address.state,
                pincode: address.pincode,
                landMark: address.landMark,
                lat: address.lat,
                lon: address.lon
            };
        }

        // Only include youtubeVideos if there's data
        if (filteredYoutubeVideos.length > 0) {
            listingData.youtubeVideos = filteredYoutubeVideos;
        }

        // Only include instructions if there's data
        if (filteredInstructions.length > 0) {
            listingData.instructions = filteredInstructions;
        }

        // Only include faqs if there's data
        if (filteredFaqs.length > 0) {
            listingData.faqs = filteredFaqs;
        }

        console.log("Saving listing data:", listingData);

        try {
            let response = {};
            if (listing?._id) {
                response = await updateListing(listing._id, listingData);
            } else {
                response = await createListing(listingData);
            }

            if (response.code === 0) {
                toast.success(listing ? "Listing updated successfully" : "Listing saved successfully");
                navigate('/instructor/listing');
            } else {
                toast.error(response?.message || "Failed to save listing");
            }
        } catch (error) {
            toast.error(error?.message || "Failed to save listing");
        } finally {
            setLoading(false);
        }
    };

    const buttons = [
        {
            label: "Cancel",
            type: "secondary",
            onClick: () => navigate(-1),
            iconType: "roundedRemove",
            disabled: loading,
        },
        {
            label: "Save as Draft",
            type: "primary",
            onClick: () => onSave("draft"),
            iconType: "save",
            disabled: loading,
        },
        {
            label: "Submit",
            type: "primary",
            onClick: () => onSave("pendingApproval"),
            iconType: "save",
            disabled: loading,
        },
    ];

    return (
        <PageLayout
            title={listing ? "Edit Listing" : "Create Listing"}
            buttons={buttons}
            loading={loading}
            scrollToTop={scrollToTop}
        >
            <div className="flex flex-col gap-6">
                {scrollToTop && (
                    <div className="bg-[#FEEDEE] w-full rounded-lg relative">
                        <div className="m-5">
                            <div className="flex justify-between items-start">
                                <ul className="max-w-[90%] space-y-1 text-[#000000] list-disc list-inside">
                                    {[
                                        typeError, titleError, descriptionError, categoryError,
                                        startDateError, endDateError, timeSlotError, dayError,
                                        lineAddress1Error, cityError, stateError, pincodeError
                                    ]
                                        .filter(Boolean)
                                        .map((errorMsg, index) => (
                                            <li key={index}>{errorMsg}</li>
                                        ))}
                                </ul>
                                <span
                                    onClick={() => setScrollToTop(false)}
                                    className="text-red-400 hover:text-red-800 ml-2 w-7 cursor-pointer"
                                >
                                    <Icon type="remove" />
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                <PageSection title={"General Details"}>
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {/* <Autocompletesearch
                                isMandatory={true}
                                value={type}
                                label="Type Of Listing"
                                data={filterListingTypes}
                                filterKey={["label"]}
                                defaultDataCount={100}
                                onChange={(value) => {
                                    setType(value);
                                    setTypeId("");
                                    setSelectedCategories([]);
                                    setSelectedSubCategories([]);
                                    setFilterListingCategories([]);
                                    setFilterListingSubCategories([]);
                                }}
                                onSelect={(item) => {
                                    const categories = allListingCategories.filter((category) =>
                                        category.type.includes(typeId)
                                    );
                                    setFilterListingCategories(categories);
                                    // Clear categories and subcategories when type changes
                                    setSelectedCategories([]);
                                    setSelectedSubCategories([]);
                                    setFilterListingSubCategories([]);
                                    setTypeError("");
                                    setType(item.label);
                                    setTypeId(item.value);
                                }}
                                placeholder="Search type"
                                renderSuggestion={(item, index) => (
                                    <div>{item.label}</div>
                                )}
                                errorMessage={typeError}
                            /> */}
                                 <Autocompletesearch
                                isMandatory={true}
                                value={type}
                                label="Type Of Listing"
                                data={filterListingTypes}
                                filterKey={["label"]}
                                defaultDataCount={100}
                                onChange={(value) => {
                                    setType(value);
                                    setTypeId("");
                                    // setSelectedCategories([]);
                                    // setSelectedSubCategories([]);
                                    // setFilterListingCategories([]);
                                    // setFilterListingSubCategories([]);
                                }}
                                onSelect={(item) => {
                                    setTypeError("");
                                    setType(item.label);
                                    setTypeId(item.value);

                                          const categories = allListingCategories.filter((category) =>
                category.type.includes(item.value)
            );
            setFilterListingCategories(categories);
            setSelectedCategories([]);
            setFilterListingSubCategories([]);
            setSelectedSubCategories([]);
                                    // Categories and SubCategories state will be updated by useEffect on typeId change
                                }}
                                placeholder="Search type"
                                renderSuggestion={(item, index) => (
                                    <div>{item.label}</div>
                                )}
                                errorMessage={typeError}
                            />
                        </div>

                        <Input
                            isMandatory={true}
                            label={"Title"}
                            value={title}
                            onChange={(e) => { setTitle(e.target.value); setTitleError("") }}
                            errorMessage={titleError}
                        />

                        <TextArea
                            isMandatory={true}
                            h={"100px"}
                            label={"Description"}
                            value={description}
                            onChange={(e) => { setDescription(e.target.value); setDescriptionError("") }}
                            errorMessage={descriptionError}
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <Autocompletesearch
                                    isMandatory={true}
                                    value={categorySearchText}
                                    label="Categories"
                                    data={filterListingCategories}
                                    filterKey={["label"]}
                                    defaultDataCount={100}
                                    onChange={(value) => setCategorySearchText(value)}
                                    clearInputValueAfterSelect={true}
                                    onSelect={handleCategorySelect}
                                    placeholder="Search categories"
                                    renderSuggestion={(item, index) => (
                                        <div>{item.label}</div>
                                    )}
                                    errorMessage={categoryError}
                                />

                                {/* Selected Categories */}
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {selectedCategories.map((category, index) => (
                                        <Button
                                            key={index}
                                            type="secondary"
                                        >
                                            {category.label}
                                            <span
                                                onClick={() => removeCategory(index)}
                                                className="w-5 ml-1 text-red-600 hover:text-400 cursor-pointer"
                                            >
                                                <Icon type={"remove"} />
                                            </span>
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <Autocompletesearch
                                    value={subcategorySearchText}
                                    label="Sub Categories"
                                    data={filterListingSubCategories}
                                    filterKey={["label"]}
                                    defaultDataCount={100}
                                    onChange={(value) => setSubCategorySearchText(value)}
                                    onSelect={handleSubCategorySelect}
                                    placeholder="Search sub categories"
                                    renderSuggestion={(item, index) => (
                                        <div>{item.label}</div>
                                    )}
                                    clearInputValueAfterSelect={true}
                                />

                                {/* Selected Sub Categories */}
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {selectedSubCategories.map((subCategory, index) => (
                                        <Button
                                            key={index}
                                            type="secondary"
                                        >
                                            {subCategory.label}
                                            <span
                                                onClick={() => removeSubCategory(index)}
                                                className="w-5 ml-1 text-red-600 hover:text-400 cursor-pointer"
                                            >
                                                <Icon type={"remove"} />
                                            </span>

                                        </Button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </PageSection>

                <PageSection title={"Fee"}>
                    <div className="sm:w-[15%] grid-cols-1 grid gap-6">
                        <Input
                            type="number"
                            label={"Participant Fee"}
                            starttext={currencySymbol()}
                            value={registrationFee}
                            onChange={(e) => { setRegistrationFee(e.target.value) }}
                        />
                    </div>
                </PageSection>

                <PageSection title={"Location"}>
                    <div className="sm:grid-cols-3 grid-cols-1 grid gap-6">
                       <div className="mt-auto">
                         <Select
                            label={""}
                            value={locationType}
                            onChange={(e) => { setLocationType(e.target.value) }}
                            options={[
                                { label: "Online", value: "online" },
                                { label: "Specific Location", value: "specificLocation" }
                            ]}
                        />
                        </div>
                        {locationType === "specificLocation" && (
                            <Input
                                label="No of participants"
                                type="number"
                                value={seatCapacity}
                                onChange={(e) => setSeatCapacity(e.target.value)}
                            />
                        )}
                    </div>
                    <div className="sm:grid-cols-3 grid-cols-1 grid gap-6 mt-6">
                        {locationType === "specificLocation" && (
                            <>
                                <Input
                                    label={"Line Address 1"}
                                    value={address.lineAddress1}
                                    onChange={(e) => {
                                        handleAddressChange('lineAddress1', e.target.value);
                                        setLineAddress1Error("")
                                    }}
                                    errorMessage={lineAddress1Error}
                                />
                                <Input
                                    label={"Line Address 2"}
                                    value={address.lineAddress2}
                                    onChange={(e) => handleAddressChange('lineAddress2', e.target.value)}
                                />
                                <Input
                                    label={"Land Mark"}
                                    value={address.landMark}
                                    onChange={(e) => handleAddressChange('landMark', e.target.value)}
                                />
                                <Input
                                    label={"City"}
                                    value={address.city}
                                    onChange={(e) => {
                                        handleAddressChange('city', e.target.value);
                                        setCityError("")
                                    }}
                                    errorMessage={cityError}
                                />
                                <Input
                                    label={"Pincode"}
                                    type={"number"}
                                    value={address.pincode}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        // allow only 6 digits
                                        if (value.length <= 6) {
                                            handleAddressChange("pincode", value);
                                            setPincodeError("");
                                        }
                                    }}
                                    errorMessage={pincodeError}
                                />
                                <Input
                                    label={"State"}
                                    value={address.state}
                                    onChange={(e) => {
                                        handleAddressChange('state', e.target.value);
                                        setStateError("")
                                    }}
                                    errorMessage={stateError}
                                />
                                <div className="mt-auto">
                                    <Button type="primary" onClick={() => { setShowMap(true) }}>
                                        Open Map
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                </PageSection>

                <PageSection title={type + " Duration"}>
                    <div className="sm:grid-cols-3 grid-cols-1 grid gap-6">
                        <Select
                            label={type + " Frequency"}
                            value={eventFrequency}
                            onChange={(e) => { setEventFrequency(e.target.value), console.log("e.target.value", e.target.value) }}
                            options={[
                                { label: "One Time", value: "oneTime" },
                                { label: "Recurring", value: "recurring" }
                            ]}
                        />
                        <div className="sm:grid-cols-2 grid-cols-1 grid gap-6">

                    
                        <DateInput
                            label={"Start Date"}
                            value={startDate}
                            min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0]}
                            onChange={(e) => {
                                setStartDate(e.target.value);
                                setStartDateError("");
                            }}
                            errorMessage={startDateError}
                        />

                        <DateInput
                            label={"End Date"}
                            value={endDate}
                            onChange={(e) => { setEndDate(e.target.value); setEndDateError("") }}
                            min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0]}
                            errorMessage={endDateError}
                        />
                            </div>
                    </div>

                    {eventFrequency === 'recurring' && (
                        <div className="sm:grid-cols-3 grid-cols-1 sm:grid-cols-2 grid gap-6 mt-6 ">
                            <div className="flex flex-wrap gap-5">
                                {[
                                    { key: 'sunday', label: 'Sunday' },
                                    { key: 'monday', label: 'Monday' },
                                    { key: 'tuesday', label: 'Tuesday' },
                                    { key: 'wednesday', label: 'Wednesday' },
                                    { key: 'thursday', label: 'Thursday' },
                                    { key: 'friday', label: 'Friday' },
                                    { key: 'saturday', label: 'Saturday' }
                                ].map((day) => (
                                    <button
                                        key={day.key}
                                        type="button"
                                        className={`border rounded-lg cursor-pointer px-4 py-2 ${days[day.key]
                                                ? "bg-blue-500 text-white border-blue-500"
                                                : "bg-white border-gray-300 hover:bg-gray-50"
                                            }`}
                                        onClick={() => toggleDay(day.key)}
                                    >
                                        {day.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    <div>
                            {dayError && (
                        <div className="text-red-500 mt-2">{dayError}</div>
                    )}
                    </div>
                    <div className="sm:grid-cols-3 grid-cols-1 grid gap-6 mt-6">
                        <TimeSlot
                            timeSlots={timeSlots}
                            onTimeSlotsChange={(slots) => {
                                console.log("slot", slots);
                                setTimeSlots(slots);
                                setTimeSlotError("");
                            }}
                            label="Daily Time Slots"
                            errorMessage={timeSlotError}
                        />
                    </div>
                
                </PageSection>

                <PageSection title={"Images"}>
                    <div className="grid gap-6 mt-5">
                        <div className="grid lg:grid-cols-1 sm:grid-cols-1">
                            <div className="flex flex-wrap items-start gap-6">
                                {imgLoading ? (
                                    <p>Uploading...</p>
                                ) : (
                                    imgArray.length < 5 && (
                                        <ImageUpload
                                            onImagedelete={() => setImgArray([])}
                                            onImageChange={handleImageUpload}
                                            isMultiple={true}
                                        />
                                    )
                                )}

                                {imgArray.length > 0 && (
                                    <div className="flex flex-wrap gap-4">
                                        {imgArray.map((image, index) => (
                                            <div
                                                key={index}
                                                className="relative transition-transform duration-300 ease-in-out hover:scale-105 border border-[#d7d5e2] shadow rounded"
                                            >
                                                <img
                                                    src={image}
                                                    alt={`preview-${index}`}
                                                    className="h-[200px] w-[200px] object-cover rounded"
                                                />
                                                <button
                                                    onClick={() => handleImageDelete(index)}
                                                    className="cursor-pointer absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                                >
                                                    <FaTimes size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </PageSection>

                <PageSection title={"Social Media Links"}>
                    <div className="sm:grid-cols-3 grid-cols-1 grid gap-6">
                        <Input
                            label={"Facebook URL"}
                            value={facebookUrl}
                            placeholder={"https://www.facebook.com/watch/?v=1234567890123456"}
                            onChange={(e) => setFacebookUrl(e.target.value)}
                            starttext={<span className="w-6 text-blue-500"><Icon type={"facebook"} /></span>}
                        />
                        <Input
                            label={"Instagram URL"}
                            value={instagramUrl}
                            placeholder={"https://www.instagram.com/reel/Cg8eL9uL1x2/"}
                            onChange={(e) => setInstagramUrl(e.target.value)}
                            starttext={<span className="w-6 text-red-500"><Icon type={"instagram"} /></span>}
                        />
                        <Input
                            label={"LinkedIn URL"}
                            value={linkedInUrl}
                            placeholder={"https://www.linkedin.com/posts/username_video-123456789012345"}
                            onChange={(e) => setLinkedInUrl(e.target.value)}
                            starttext={<span className="w-6 text-blue-500"><Icon type={"linkedin"} /></span>}
                        />
                    </div>
                </PageSection>

                <PageSection title={"YouTube Videos"}>
                    <div className="space-y-4">
                        {youtubeVideos.map((video, index) => (
                            <div key={index} className="border border-gray-200 rounded p-4 relative">
                                {index !== 0 && (
                                    <button
                                        onClick={() => removeYoutubeVideo(index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 cursor-pointer"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                )}
                                <div className="grid grid-cols-1 gap-4">
                                    <Input
                                        label="Video URL"
                                        value={video.url}
                                        onChange={(e) => updateYoutubeVideo(index, 'url', e.target.value)}
                                        placeholder="Enter YouTube video URL"
                                    />
                                    <TextArea
                                        h="80px"
                                        label="Video Description"
                                        value={video.description}
                                        onChange={(e) => updateYoutubeVideo(index, 'description', e.target.value)}
                                        placeholder="Enter video description"
                                    />
                                </div>
                            </div>
                        ))}

                        <div className="flex justify-end mt-4">
                            <Button
                                onClick={addYoutubeVideo}
                                iconType={"add"}
                            >
                                Add Video
                            </Button>
                        </div>
                    </div>
                </PageSection>

                <PageSection title={"Instructions"}>
                    <div className="space-y-4">
                        {instructions.map((instruction, index) => (
                            <div key={index} className="border border-gray-200 rounded p-4 relative">
                                {index !== 0 && (
                                    <button
                                        onClick={() => removeInstruction(index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                )}
                                <div className="grid grid-cols-1 gap-4">
                                    <Input
                                        label="Instruction Title"
                                        value={instruction.title}
                                        onChange={(e) => updateInstruction(index, 'title', e.target.value)}
                                        placeholder="Enter instruction"
                                    />
                                    <TextArea
                                        h="80px"
                                        label="Instruction Description"
                                        value={instruction.description}
                                        onChange={(e) => updateInstruction(index, 'description', e.target.value)}
                                        placeholder="Enter instruction description"
                                    />
                                </div>
                            </div>
                        ))}

                        <div className="flex justify-end mt-4">
                            <Button
                                iconType={"add"}
                                onClick={addInstruction}
                            >
                                Add Instruction
                            </Button>
                        </div>
                    </div>
                </PageSection>

                <PageSection title={"FAQ"}>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded p-4 relative">
                                {index !== 0 && (
                                    <button
                                        onClick={() => removeFaq(index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                    >
                                        <FaTimes size={12} />
                                    </button>
                                )}
                                <div className="grid grid-cols-1 gap-4">
                                    <Input
                                        label="Question"
                                        value={faq.question}
                                        onChange={(e) => updateFaq(index, 'question', e.target.value)}
                                        placeholder="Enter your question"
                                    />
                                    <TextArea
                                        h="80px"
                                        label="Answer"
                                        value={faq.answer}
                                        onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                                        placeholder="Enter the answer"
                                    />
                                </div>
                            </div>
                        ))}

                        <div className="flex justify-end mt-4">
                            <Button
                                iconType={"add"}
                                onClick={addFaq}
                            >
                                Add FAQ
                            </Button>
                        </div>
                    </div>
                </PageSection>
            </div>

            {showMap && (
                <LocationPicker
                    onClose={() => { setShowMap(false) }}
                    onLocationSelect={handleLocationSelect}
                    currentAddress={address}
                />
            )}
        </PageLayout>
    );
}

export default CreateListing;