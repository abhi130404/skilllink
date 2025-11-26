import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import ImageUpload from "../../controls/ImageUpload";
import Input from "../../controls/Input";

const Step4 = ({
  pancardUrl,
  onUpload,
  onLoadingChange,
  uploadImagesToServer,
  panNo,
  setPanNo
}) => {
  const [imageLoading, setImageLoading] = useState(false);

  const handleImageUploadOnServer = async (image) => {
    setImageLoading(true);
    if (onLoadingChange) onLoadingChange(true);

    try {
      const uploadUrl = await uploadImagesToServer(image);
      if (uploadUrl) {
        const imageInfo = {
          name: image.name,
          url: uploadUrl,
          size: image.size,
          type: "pancard"
        };

        if (onUpload) onUpload("pancard", imageInfo);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setImageLoading(false);
      if (onLoadingChange) onLoadingChange(false);
    }
  };

  // Handle image deletion - only call onUpload when user explicitly deletes
  const handleImageDelete = () => {
    if (onUpload) onUpload("pancard", null);
  };

  // Handle file info change - DON'T call onUpload here as it clears the stored URL
  const handleFileInfoChange = (fileInfo) => {
    // Only handle the file info change internally in ImageUpload
    // Don't call onUpload here as it will clear the stored URL when navigating back
    console.log("File info changed:", fileInfo);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input 
          value={panNo}
          isMandatory={true}
          label={"Please provide pan no "}
          onChange={(e) => { setPanNo(e.target.value) }}
        />
      </div>
      <PageSection title="Upload your Pan Card">
        <div className="grid grid-cols-1 gap-6">
          <ImageUpload
            title="Pan Card"
            onImageChange={(img) => handleImageUploadOnServer(img)}
            onFileInfoChange={handleFileInfoChange}
            onImagedelete={handleImageDelete}
            imageData={pancardUrl}
            disabled={imageLoading}
          />
        </div>
      </PageSection>
    </div>
  );
};

export default Step4;