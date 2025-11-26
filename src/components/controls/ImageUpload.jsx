import React, { useState, useRef, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

const ImageUpload = ({ 
  onImagedelete, 
  onImageChange, 
  onFileInfoChange, // To pass file info to parent
  imageData, 
  title, 
  isMultiple = false,
  disabled = false
}) => {
  const [previews, setPreviews] = useState(imageData ? [imageData] : []);
  const [fileInfos, setFileInfos] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Initialize with imageData if provided
  useEffect(() => {
    if (imageData) {
      setPreviews([imageData]);
      // If we have imageData but no fileInfos, it means it's coming from parent state
      if (fileInfos.length === 0) {
        setFileInfos([{ name: "uploaded-image", url: imageData }]);
      }
    } else {
      setPreviews([]);
      setFileInfos([]);
    }
  }, [imageData]);

  // Notify parent when fileInfos changes
useEffect(() => {
  if (onFileInfoChange) {
    onFileInfoChange(fileInfos.length > 0 ? fileInfos[0] : null);
  }
}, [fileInfos]); // ONLY fileInfos


  const handleFileInputChange = (e) => {
    if (disabled) return;
    const files = e.target.files;
    handleFiles(files);
  };

  const handleFiles = (files) => {
    if (disabled) return;
    if (files && files.length > 0) {
      const newFileInfos = [];
      const newPreviews = [];

      Array.from(files).forEach((file) => {
        if (file.type.startsWith("image/")) {
          newFileInfos.push({ 
            name: file.name, 
            size: file.size,
            type: file.type
          });
          readAndPreviewFile(file, newPreviews);
        }
      });

      setFileInfos(newFileInfos);
      setPreviews(newPreviews);
      
      // Notify parent about the new image
      if (onImageChange && newFileInfos.length > 0) {
        onImageChange(files[0]); // Pass the actual file object
      }
    }
  };

  const readAndPreviewFile = (file, newPreviews) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      newPreviews.push(reader.result);
      setPreviews([...newPreviews]); // Force update
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => {
    if (disabled) return;
    fileInputRef.current.click();
  };

  const handleDragOver = (e) => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    handleFiles(files);
  };

  const handleDelete = (index) => {
    if (disabled) return;
    
    const newPreviews = [...previews];
    const newFileInfos = [...fileInfos];
    newPreviews.splice(index, 1);
    newFileInfos.splice(index, 1);
    setPreviews(newPreviews);
    setFileInfos(newFileInfos);

    // Notify parent about deletion
    if (onImagedelete) {
      onImagedelete();
    }

    // Clear file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-1 text-[16px]">
      <p className="mb-1">{title}</p>

      {previews.length > 0 && (
        <div className="space-y-2">
          {previews.map((preview, index) => (
            <div
              key={index}
              className="relative inline-block transition-transform duration-300 ease-in-out hover:scale-[1.02] border border-[#d7d5e2] shadow rounded-lg"
            >
              <img
                src={preview}
                alt="preview"
                className="h-[200px] w-[200px] object-cover rounded-lg"
              />
              {!disabled && (
                <button
                  onClick={() => handleDelete(index)}
                  className="absolute right-1 bottom-1 bg-red-500 text-white rounded-full p-1 cursor-pointer"
                >
                  <FaTimes className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {(isMultiple || previews.length === 0) && (
        <div
          className={`w-[200px] h-[200px] border-2 border-dashed bg-white ${
            isDragging ? "border-blue-500" : "border-[#d7d5e2]"
          } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} overflow-hidden`}
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            className="hidden"
            multiple={isMultiple}
            disabled={disabled}
          />
          <div className="pt-1 pl-1 pr-3">
            {disabled
              ? "Uploading... Please wait"
              : "Try dropping some files here, or click to select files to upload."}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;