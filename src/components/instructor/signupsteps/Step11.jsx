import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import OtpInput from "../../controls/OtpInput";
import { getDialCode } from "../../../utils/CommonFunctions";
import { toast } from "react-toastify"; // or your toast library
import Button from "../../controls/Button";
import FileUpload from "../../controls/FileUpload";
import Input from "../../controls/Input";

const Step11 = ({
  gstFileUrl,
  setGstFileUrl,
  gstinNo,
  setGstinNo,
  uploadFileToServer
}) => {
 const uploadFile=async(file)=>{
  const uploadUrl=await uploadFileToServer(file);
  setGstFileUrl(uploadUrl);
 }
  return (
     <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input value={gstinNo}
             isMandatory={true}
          label={"Please provide GSTIN"}
          onChange={(e)=>{setGstinNo(e.target.value)}}/>
      </div>
    <PageSection title={"Please upload GST file"}>
    <FileUpload onFileChange={(file)=>{uploadFile(file)}}
        />
    </PageSection>
    </div>
  );
};

export default Step11;