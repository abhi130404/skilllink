
import React, { useState } from "react";
import Icon from "../../assets/icons/Icon";

const IconButton = ({
  iconType,
  onClick,
  textColor,
  infoText,
  tooltipPosition = "bottom",
  tooltipOffset = "0",
  tooltipWidth = null, // Now accepts direct width value like "600px"
  type = "default", // New type prop: "default" or "primary"
}) => {


  return (
<button
  onClick={onClick}
  className="bg-(--input-bg) p-2 rounded-lg h-(--size) w-(--size) flex items-center justify-center overflow-hidden shrink-0 hover:bg-(--hover-text-gray) cursor-pointer"
>
  <span className={`w-5 sm:w-7 text-${textColor}`}>
    <Icon type={iconType} />
  </span>
</button>



  );
};

// Positioning helper remains the same

export default IconButton;