import React, { useEffect } from "react";
import Icon from "../../assets/icons/Icon";
import Button from "./Button";
import { isMobile } from "../../utils/CommonFunctions";
import Loading from "./Loading";

const PopupModal = ({
  size = "large",
  buttons = [],
  title = "",
  children,
  onClose,
  onEdit,
  onDelete,
  loading
}) => {

    useEffect(() => {
  // Disable scroll on mount
  document.body.style.overflow = "hidden";
  
  // Re-enable scroll when unmounted
  return () => {
    document.body.style.overflow = "auto";
  };
}, []);
  // Use default sizing if size is "small" or "large"
  // Otherwise, use the custom sizing string provided.
  let containerClasses;
  if (size === "small") {
    containerClasses =
      "w-screen h-screen sm:w-[80%] lg:w-[35%] sm:h-[80vh] lg:h-[65vh]";
  } else if (size === "large") {
    containerClasses =
      "w-screen h-screen sm:w-[80%] lg:w-[50%] sm:h-[80vh] lg:h-[90vh]";
  } else {
    containerClasses = size; // Expect a complete class string, e.g., "w-[60%] h-[70vh]"
  }

  const closePopUp = () => {
    if (onClose) {
      onClose();
    }
  };

 


  return (
    <div className="fixed inset-0 bg-[#12186721] flex justify-center items-center z-100">
      <div
        className={`${isMobile() ? "w-full h-full" :  `${containerClasses}  rounded-lg shadow-lg`} bg-white    flex flex-col relative`}
      >
  <div
  className="flex sm:rounded-t-lg justify-between items-center py-3 text-lg border-b border-gray-300 text-[#FFFFFF] px-4 bg-(--primary-color)"
>
  <h2 className="text-xl font-bold flex items-center">{title}</h2>

  {/* Icons on the right */}
  <div className="flex items-center gap-4">
    {onEdit && (
      <span
        className="w-7 hover:scale-105 transition-transform duration-200 cursor-pointer"
        onClick={onEdit}
      >
        <Icon type="edit" />
      </span>
    )}

    {onDelete && (
      <span
        className="w-7 hover:scale-105 transition-transform duration-200 cursor-pointer"
        onClick={onDelete}
      >
        <Icon type="delete" />
      </span>
    )}

    <span
      className="w-7 hover:scale-105 transition-transform duration-200 cursor-pointer"
      onClick={closePopUp}
    >
      <Icon type="remove" />
    </span>
  </div>
</div>



        <div className="flex flex-col gap-4 p-6 flex-1 overflow-y-auto custom-scrollable">
          <div>
  {loading ? <Loading /> : children}
</div>
        </div>

        {buttons.length > 0 && (
          <div className="flex justify-between gap-4 p-2 border-t border-gray-300">
            {buttons.map((button, index) => (
              <Button
                key={index}
                type={button.type || "primary"}
                disabled={button.disabled || false}
                iconType={button.iconType}
                onClick={button.onClick}
                loading={button.loading || false}
                showFullWidth={button.showFullWidth || false}
              >
                {button.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PopupModal;