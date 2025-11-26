import React from "react";

const ImagePreview = ({ imagePath, onClick, size = "sm", title, description,showDefaultUserAvatar,displayType="rounded", titleClass }) => {
  // Define size map
  const sizeMap = {
    sm: "40px",
    md: "70px",
    lg: "150px",
  };

  const finalSize = sizeMap[size] || sizeMap.sm;

  return (
    <div
      className="flex flex-col items-center cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div
      className={`${displayType === "rounded" ? "rounded-full" : displayType === "normal" ? "rounded-lg" : "rounded-full"} overflow-hidden shrink-0  border border-gray-200 hover:border-(--primary-color) transition-all duration-200`}
        style={{
          height: finalSize,
          width: finalSize,
        }}
      >
        <img
          src={imagePath || (showDefaultUserAvatar && "https://ssl.gstatic.com/accounts/ui/avatar_2x.png")}
          alt={title || "Image"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text Section */}
      {(title || description) && (
        <div className="text-center mt-2 leading-tight">
          {title && (
            <div className={`${titleClass ? titleClass :"text-medium"}`}>
              {title}
            </div>
          )}
          {description && (
            <div className="text-(--text-gray)">
              {description}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImagePreview;
