import React, { useState } from "react";
import { isMobile } from "../../utils/CommonFunctions";
import Icon from "../../assets/icons/Icon";

const PageSection = ({ title, children,showInfoIcon,infoText,tooltipPosition,tooltipOffset,tooltipWidth,performParentOnclick,showBorder }) => {
  const [showInfoText,setShowInfoText]=useState(false);
  return (
    <div className={` bg-white relative ${showBorder && "border border-gray-200"}  w-full rounded-lg  p-5`}>
      {title &&
      <div className="flex items-center"> <div
          className="text-medium"
      >{title} </div>     
           {showInfoIcon && (
            <div className="relative inline-flex group">
              <span onClick={()=>{setShowInfoText(!showInfoText)}} onMouseEnter={()=>{performParentOnclick ? performParentOnclick() : setShowInfoText(true)}} onMouseLeave={()=>{performParentOnclick ? performParentOnclick() : setShowInfoText(false)}} className="inline-flex items-center justify-center ml-1 border border-[rgb(108,113,138)] text-[rgb(108,113,138)] rounded-full w-4 h-4 text-center leading-4 text-xs cursor-pointer">
                i
              </span>
{(showInfoText && infoText) && (
  <div
    className={`
      z-50 px-3 py-2 rounded whitespace-normal
      ${isMobile()
        ? `fixed left-0 justify-center flex w-full bg-[#4A1E73] text-[#FFFFFF] top-0 }`
        : `
          absolute bg-[#4A1E73] text-[#FFFFFF] 
          ${getTooltipPositionClasses(tooltipPosition)}
          ${tooltipOffset ? `m-${tooltipOffset}` : ""}
        `
      }
    `}
    style={{
      width: isMobile() ? "100%" : tooltipWidth || undefined,
    }}
  >
    {isMobile() && (
      <span
        className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-red-600 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          setShowInfoText(false);
        }}
        aria-label="Close tooltip"
      >
        <span className="w-4">
          <Icon type="remove" />
        </span>
      </span>
    )}
    {infoText}
  </div>
)}

            </div>
          )}
          </div>}
      <div className={title && "mt-4"}>{children}</div>
    </div>
  );
};
const getTooltipPositionClasses = (position) => {
  switch(position) {
    case 'top': return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
    case 'bottom': return 'top-full left-1/2 -translate-x-1/2 mt-2';
    case 'left': return 'right-full top-1/2 -translate-y-1/2 mr-2';
    case 'right': return 'left-full top-1/2 -translate-y-1/2 ml-2';
    default: return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
  }
};
export default PageSection;
