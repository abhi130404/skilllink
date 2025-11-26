import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import ImageUpload from "../../controls/ImageUpload";
import Input from "../../controls/Input";

const Step5 = ({
  onUpload,
  onLoadingChange,
  onBankDetailsChange,
  uploadImagesToServer,
  bankDetails // Added this prop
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
          type: "cancelCheck"
        };

        if (onUpload) onUpload("cancelCheck", imageInfo);
        
        // Also update bank details with the cancel check URL
        if (onBankDetailsChange) {
          onBankDetailsChange(prev => ({
            ...prev,
            cancelCheckUrl: uploadUrl
          }));
        }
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
    if (onUpload) onUpload("cancelCheck", null);
    
    // Also remove cancel check URL from bank details
    if (onBankDetailsChange) {
      onBankDetailsChange(prev => ({
        ...prev,
        cancelCheckUrl: ""
      }));
    }
  };

  // Handle file info change - DON'T call onUpload here as it clears the stored data
  const handleFileInfoChange = (fileInfo) => {
    // Only handle the file info change internally in ImageUpload
    // Don't call onUpload here as it will clear the stored data when navigating back
    console.log("File info changed:", fileInfo);
  };

  // Handle bank details input changes
  const handleInputChange = (field, value) => {
    if (onBankDetailsChange) {
      onBankDetailsChange(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageSection title="Bank Details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            isMandatory={true}
            type="number" 
            label="Account No" 
            value={bankDetails?.accountNo || ""} 
            onChange={(e) => handleInputChange("accountNo", e.target.value)}
            placeholder="Enter your account number"
          />
          <Input 
            isMandatory={true}
            label="IFSC Code" 
            value={bankDetails?.ifscCode || ""} 
            onChange={(e) => handleInputChange("ifscCode", e.target.value)}
            placeholder="Enter IFSC code"
          />
          <Input 
            isMandatory={true}
            label="Bank Name" 
            value={bankDetails?.bankName || ""} 
            onChange={(e) => handleInputChange("bankName", e.target.value)}
            placeholder="Enter bank name"
          />
        </div>
      </PageSection>
      
      <PageSection title="Upload your Cancel Check Photo">
        <div className="grid grid-cols-1 gap-6">
          <ImageUpload
            title="Cancelled Cheque"
            onImageChange={(img) => handleImageUploadOnServer(img)}
            onFileInfoChange={handleFileInfoChange}
            onImagedelete={handleImageDelete}
            imageData={bankDetails?.cancelCheckUrl} // Pass the URL for preview
            disabled={imageLoading}
          />
        </div>
      </PageSection>
    </div>
  );
};

export default Step5;