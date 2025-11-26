import React, { useState } from "react";

const Tab = ({ tabs = [], activeTab, onTabChange,showBorder,mt }) => {
  // Helper function to determine active navigation link style
  const getNavLinkClass = (tab) => {
    return activeTab === tab
      ? "hover:text-[#000000] text-[#333333] border-b-[3px] border-(--primary-color) font-semibold"
      : "text-(--tab-gray) hover:text-[#000000] border-b-2 pb-1 border-transparent ";
  };

  return (
   <div className={`overflow-hidden ${showBorder && "border-b border-solid border-[#eee]"}`} >
      {/* Navbar */}
      <div className={` ${mt ? {mt} : "mt-3"}`}>
        <nav className="navbar bg-white ">
          <div className="flex items-center justify-between overflow-x-auto">
            <div className="flex space-x-6">
            {tabs.map((tab) => (
  <a
    key={tab.value}
    href="#"
    onClick={(e) => {
      e.preventDefault(); // Prevent default anchor behavior
      onTabChange(tab.value);
    }}
    className={getNavLinkClass(tab.value)}
  >
    {tab.label}
  </a>
))}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Tab;