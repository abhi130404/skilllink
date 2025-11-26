import { useNavigate } from "react-router-dom";
import Icon from "../../assets/icons/Icon";
import { useState } from "react";

const SidebarMenu = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("");

  const tabs = [
    { 
      label: "Home", 
      navigate: "/instructor/home", 
      icon: "dashboard" 
    },
    { 
      label: "Listing", 
      navigate: "/instructor/listing", 
      icon: "list",
      rightSideIcon: "add",
      onRightSideClick: () => navigate("/createlisting")
    },
    { 
      label: "Participants", 
      navigate: "/instructor/participant", 
      icon: "participants" 
    },
    { 
      label: "Payments", 
      navigate: "/instructor/payment", 
      icon: "payment" 
    },
  ];

  return (
    <div className="py-4 h-full">
      <nav>
        {tabs.map((tab) => (
          <div
            key={tab.label}
            className={`flex items-center justify-between gap-3 pl-7 pr-4 p-3 cursor-pointer transition-colors 
            ${
              activeTab === tab.label
                ? "bg-blue-100 text-blue-600 border-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => {
              setActiveTab(tab.label);
              navigate(tab.navigate);
            }}
          >
            {/* Left Icon + Label */}
            <div className="flex items-center gap-3">
              <span className="w-5">
                <Icon type={tab.icon} />
              </span>
              <span className="font-medium">{tab.label}</span>
            </div>

            {/* Right-Side Icon */}
            {tab.rightSideIcon && (
              <span
                className="w-8 cursor-pointer hover:text-blue-600"
                onClick={(e) => {
                  e.stopPropagation(); // prevents main click
                  tab.onRightSideClick && tab.onRightSideClick();
                }}
              >
                <Icon type={tab.rightSideIcon} />
              </span>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default SidebarMenu;
