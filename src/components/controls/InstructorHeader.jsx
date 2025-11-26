import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IconButton from "./IconButton";
import ImagePreview from "./ImagePreview";
import Searchbar from "./Searchbar";
import Icon from "../../assets/icons/Icon";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/slice/userSlice";

const InstructorHeader = () => {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("");
  const [searchText, setSearchText] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchClick, setIsSearchClick] = useState(false);

   const tabs = [
    { label: "Home", navigate: "/instructor/home", icon: "home" },
    { label: "Create Listing", navigate: "/createlisting", icon: "add" },
    { label: "Listing", navigate: "/instructor/listing", icon: "list" },
    { label: "Participants", navigate: "/instructor/participant", icon: "users" },
    { label: "Payments", navigate: "/instructor/payment", icon: "payment" },
  ];


  return (
    <>
      <header className="flex items-center justify-between bg-white lg:px-[40px] px-[10px] py-[12px] shadow-md border-b border-[#f0f2f5] relative">
        {/* Left: Company Name + Mobile Menu Button */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button - Only show on mobile */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => { setIsMobileMenuOpen(!isMobileMenuOpen); setIsSearchClick(false); }}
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
          <div className="text-medium cursor-pointer" onClick={() => { navigate("/home"); }}>
            Skill Link
          </div>
        </div>

        {/* Right: Search + Alert + Profile */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Search Input - Hidden on mobile, visible on medium screens and up */}
       

       

          {/* Alert Icon */}
          <IconButton iconType={"bell"} />

          {/* Profile Image */}
          <ImagePreview
            imagePath={user?.profileImagePath || "https://ssl.gstatic.com/accounts/ui/avatar_2x.png"}
            onClick={() => { if (user) { navigate("/instructorprofile"); } else { navigate("/login"); } }}
          />
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-[#f0f2f5] lg:hidden z-50 max-h-[80vh] overflow-y-auto">
            {/* Mobile Search Bar */}
            {isSearchClick && (
              <div className="p-4 border-b border-gray-100 sm:hidden">
                <Searchbar
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e);
                  }}
                  placeholder={"Search"}
                />
              </div>
            )}

            {/* Mobile Navigation Menu */}
            {!isSearchClick && (
              <nav className="flex flex-col">
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                  <h3 className="font-semibold text-gray-800">Menu</h3>
                </div>
                {tabs.map((tab) => (
                  <div
                    key={tab.label}
                    className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer ${
                      activeTab === tab.label ? "bg-blue-50 text-blue-600" : ""
                    }`}
                    onClick={() => {
                      setActiveTab(tab.label);
                      navigate(tab.navigate);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <span className="w-6"><Icon iconType={tab.icon}/></span>
                    <span>{tab.label}</span>
                  </div>
                ))}
              </nav>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default InstructorHeader;