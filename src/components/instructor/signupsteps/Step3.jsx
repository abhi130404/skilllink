import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import ImageUpload from "../../controls/ImageUpload";
import Input from "../../controls/Input";

const Step3 = ({
  adharCardFrontUrl,
  adharCardBackUrl,
  onUpload,
  onLoadingChange,
  uploadImagesToServer,
  adharNo,
  setAdharNo
}) => {
  console.log("adharcardfronturl", adharCardFrontUrl);
  console.log("adharbackurl", adharCardBackUrl);
  const [imageLoading, setImageLoading] = useState(false);

  const handleImageUploadOnServer = async (image, type) => {
    setImageLoading(true);
    if (onLoadingChange) onLoadingChange(true);

    try {
      const uploadUrl = await uploadImagesToServer(image);
      if (uploadUrl) {
        if (onUpload) onUpload(type, uploadUrl);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setImageLoading(false);
      if (onLoadingChange) onLoadingChange(false);
    }
  };

  // Handle image deletion - only call onUpload when user explicitly deletes
  const handleImageDelete = (type) => {
    if (onUpload) onUpload(type, null);
  };

  // Handle file info change - DON'T call onUpload here as it clears the stored URL
  const handleFileInfoChange = (type, fileInfo) => {
    // Only handle the file info change internally in ImageUpload
    // Don't call onUpload here as it will clear the stored URL when navigating back
    console.log(`File info changed for ${type}:`, fileInfo);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input 
          type={"number"} 
          value={adharNo}
          isMandatory={true}
          label={"Please provide adhar no "}
          onChange={(e) => { setAdharNo(e.target.value) }}
        />
      </div>
      <PageSection title="Upload your Aadhaar card (front and back)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageUpload
            title="Front Side"
            onImageChange={(img) => handleImageUploadOnServer(img, "front")}
            onFileInfoChange={(fileInfo) => handleFileInfoChange("front", fileInfo)}
            onImagedelete={() => handleImageDelete("front")}
            imageData={adharCardFrontUrl}
            disabled={imageLoading}
          />
          <ImageUpload
            title="Back Side"
            onImageChange={(img) => handleImageUploadOnServer(img, "back")}
            onFileInfoChange={(fileInfo) => handleFileInfoChange("back", fileInfo)}
            onImagedelete={() => handleImageDelete("back")}
            imageData={adharCardBackUrl}
            disabled={imageLoading}
          />
        </div>
      </PageSection>
    </div>
  );
};

export default Step3;