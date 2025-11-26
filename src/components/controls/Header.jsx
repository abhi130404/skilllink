import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IconButton from "./IconButton";
import ImagePreview from "./ImagePreview";
import Searchbar from "./Searchbar";

import { useSelector } from "react-redux";
import { selectUser } from "../../redux/slice/userSlice";

const Header = () => {
  const user=useSelector(selectUser);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("");
  const [searchText, setSearchText] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchClick,setIsSearchClick]=useState(false);

  const tabs = [
 { label: "Events", navigate: "/listingpage/events" },
    { label: "Courses", navigate: "/listingpage/courses" },
    { label: "Workshops", navigate: "/listingpage/workshops" },
    { label: "Tutors", navigate: "/tutors" },
    { label: "International Courses", navigate: "/listingpage/internationalcourses" },
  ];

  return (
    <>
    <header className="flex items-center justify-between bg-white lg:px-[40px] px-[10px] py-[12px] shadow-md border-b border-[#f0f2f5] relative">
      {/* Left: Company Name + Navigation */}
      <div className="flex items-center gap-4 md:gap-10">
         <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100"
          onClick={() =>{ setIsMobileMenuOpen(!isMobileMenuOpen),setIsSearchClick(false)}}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Company Name */}
        <div className="text-medium cursor-pointer" onClick={()=>{navigate("/home")}}>Skill Link</div>

        {/* Mobile Menu Button */}
       
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10 font-semibold">
          {tabs.map((tab) => (
            <span
              key={tab.label}
              className={`tab cursor-pointer ${
                activeTab === tab.label ? "active" : ""
              }`}
              onClick={() => {
                setActiveTab(tab.label);
                navigate(tab.navigate);
              }}
            >
              {tab.label}
            </span>
          ))}
        </nav>
      </div>

      {/* Right: Search + Alert + Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Search Input - Hidden on mobile, visible on medium screens and up */}
        <div className="hidden sm:block w-[200px] md:w-[300px]">
          <Searchbar
            value={searchText}
            onChange={(e) => {
              setSearchText(e);
            }}
            placeholder={"Search"}
          />
        </div>

        {/* Mobile Search Button */}
       
        <span className="sm:hidden" onClick={() =>{ setIsMobileMenuOpen(!isMobileMenuOpen),setIsSearchClick(true)}}>
            <IconButton iconType={"search"} />
        </span>
          {/* alert Image */}
          <IconButton iconType={"bell"} />

        {/* Profile Image */}
        
          <ImagePreview
            imagePath={user?.profileImage} showDefaultUserAvatar={true} onClick={()=>{if(user){navigate("/userprofile")}else{ navigate("/login")}}}
          />
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-[#f0f2f5] md:hidden z-50">
          {/* Mobile Search Bar */}
         {isSearchClick && <div className="p-4 border-b border-gray-100 sm:hidden">
            <Searchbar
              value={searchText}
              onChange={(e) => {
                setSearchText(e);
              }}
              placeholder={"Search"}
            />
          </div>}

          {/* Mobile Navigation */}
        {!isSearchClick &&  <nav className="flex flex-col">
            {tabs.map((tab) => (
              <div
                key={tab.label}
                className={`px-4 py-3 border-b border-gray-100 cursor-pointer ${
                  activeTab === tab.label ? "bg-blue-50 text-blue-600" : ""
                }`}
                onClick={() => {
                  setActiveTab(tab.label);
                  navigate(tab.navigate);
                  setIsMobileMenuOpen(false);
                }}
              >
                {tab.label}
              </div>
            ))}
          </nav>}

         
        </div>
      )}
   
    </header>
      
    </>
  );
};

export default Header;