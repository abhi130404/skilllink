import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const CollapsableBox = ({ title, description }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => {
    if (description) setIsOpen(!isOpen);
  };

  return (
    <div className="rounded-lg p-3 bg-white border border-[#dbe0e6]">
      {/* Title Row */}
      <div
        className="flex justify-between items-center cursor-pointer select-none"
        onClick={toggleCollapse}
      >
        <span className="font-medium">
          {title}
        </span>
        {description && (
          <div className="text-(--text-gray)">
            {isOpen ? (
              <ChevronUp size={20} />
            ) : (
              <ChevronDown size={20} />
            )}
          </div>
        )}
      </div>

      {/* Description */}
      {isOpen && description && (
        <div className="mt-2 text-(--text-gray)">
          {description}
        </div>
      )}
    </div>
  );
};

export default CollapsableBox;
