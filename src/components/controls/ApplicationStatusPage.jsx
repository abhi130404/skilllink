import React from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { selectUser } from "../../redux/slice/userSlice";
import InstructorHeader from "./InstructorHeader";

const ApplicationStatusPage = () => {
  const location = useLocation();
  const user = useSelector(selectUser);
  const { 
    status, 
    name, 
    type, 
    mobileNo, 
    emailID, 
    instructorId, 
    address, 
    pan, 
    gstin, 
    adharNo,
    accountNo,
    ifscCode,
    bankName,
    cancelledChequeImgPath,
    aadharFrontImgPath,
    aadharBackImgPath,
    panImgPath,
    gstinFilePath
  } = user;

  const getStatusConfig = () => {
    const config = {
      approved: {
        label: "Approved",
        styles: "bg-green-50 text-green-800 border-green-200",
        icon: "✅",
        description: "Your application has been approved successfully."
      },
      rejected: {
        label: "Rejected",
        styles: "bg-red-50 text-red-800 border-red-200",
        icon: "❌",
        description: "Your application has been rejected."
      },
      pendingApproval: {
        label: "Pending Approval",
        styles: "bg-yellow-50 text-yellow-800 border-yellow-200",
        icon: "⏳",
        description: "Your application is under review."
      },
      initiated: {
        label: "Initiated",
        styles: "bg-blue-50 text-blue-800 border-blue-200",
        icon: "📝",
        description: "Application submitted successfully."
      },
      default: {
        label: "Unknown",
        styles: "bg-gray-50 text-gray-800 border-gray-200",
        icon: "❓",
        description: "Application status unknown."
      }
    };

    return config[status] || config.default;
  };

  const statusConfig = getStatusConfig();

  const DetailRow = ({ label, value, className = "" }) => (
    <div className={`flex justify-between items-start py-3 ${className}`}>
      <span className="text-gray-600 font-medium ">{label}</span>
      <span className="text-gray-800  text-right font-semibold">{value || "Not provided"}</span>
    </div>
  );

  const Section = ({ title, children, className = "" }) => (
    <div className={`bg-white rounded-xl border border-gray-200 overflow-hidden ${className}`}>
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="px-6 py-4">{children}</div>
    </div>
  );

  const DocumentImage = ({ imageUrl, alt }) => (
    <div className="border border-gray-200 rounded-lg p-2 mb-2">
      <img 
        src={imageUrl} 
        alt={alt}
        className="w-32 h-32 object-contain"
        onError={(e) => {
          e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%239ca3af'%3EImage not available%3C/text%3E%3C/svg%3E";
        }}
      />
    </div>
  );

  const DownloadFile = ({ fileUrl, fileName }) => (
    <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <svg className="w-6 h-6 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
          <span className=" font-medium text-gray-700">{fileName || "Document"}</span>
        </div>
        <a 
          href={fileUrl} 
          download
          className="bg-blue-600 text-white px-2 py-1 rounded  font-medium hover:bg-blue-700 transition-colors"
        >
          Download
        </a>
      </div>
    </div>
  );

  return (
    <>    <InstructorHeader/>
    <div className="min-h-screen bg-gray-50 py-8 px-4">
  
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Application Status</h1>
          <p className="text-gray-600">Track your instructor application progress</p>
        </div>

        {/* Status Card */}
        <div className={`rounded-2xl border-2 p-6 mb-6 transition-all duration-300 ${statusConfig.styles}`}>
          <div className="flex items-center justify-center mb-3">
            <span className="text-2xl mr-3">{statusConfig.icon}</span>
            <h2 className="text-xl font-bold">{statusConfig.label}</h2>
          </div>
          <p className="text-center  opacity-90">{statusConfig.description}</p>
        </div>

        {/* Application Details */}
        <div className="space-y-6">
          {/* Personal Information */}
          <Section title="Personal Information">
            <div className="space-y-1">
              <DetailRow label={type=="entity" ? " Business Entity Name" :"Name"} value={name} />
              <DetailRow label="Application Type" value={type === "entity" ? "Entity" : "Individual"} />
              <DetailRow label="Mobile Number" value={mobileNo} />
              <DetailRow label="Email Address" value={emailID} />
            </div>
          </Section>

          {/* Document Details */}
          <Section title="Document Details">
            <div className="space-y-1">
              <DetailRow label="PAN Number" value={pan} />
             {user.type=="entity" &&  <DetailRow label="GSTIN" value={gstin} />}
              <DetailRow label="Aadhar Number" value={adharNo} />
            </div>

            {/* Aadhar Images */}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800 mb-3">Aadhar Card Images</h4>
              <div className="flex gap-4">
                {aadharFrontImgPath && (
                  <div className="text-center">
                    <DocumentImage imageUrl={aadharFrontImgPath} alt="Aadhar Front" />
                    <span className="text-xs text-gray-600">Front Side</span>
                  </div>
                )}
                {aadharBackImgPath && (
                  <div className="text-center">
                    <DocumentImage imageUrl={aadharBackImgPath} alt="Aadhar Back" />
                    <span className="text-xs text-gray-600">Back Side</span>
                  </div>
                )}
              </div>
            </div>

            {/* PAN Image */}
            {panImgPath && (
              <div className="mt-4">
                <h4 className="font-semibold text-gray-800 mb-3">PAN Card Image</h4>
                <div className="flex gap-4">
                  <div className="text-center">
                    <DocumentImage imageUrl={panImgPath} alt="PAN Card" />
                  </div>
                </div>
              </div>
            )}

            {/* GSTIN File */}
            {gstinFilePath && (
              <div className="mt-4">
                <h4 className="font-semibold text-gray-800 mb-3">GSTIN Certificate</h4>
                <DownloadFile fileUrl={gstinFilePath} fileName="GSTIN_Certificate.pdf" />
              </div>
            )}
          </Section>

          {/* Bank Details */}
          <Section title="Bank Details">
            <div className="space-y-1">
              <DetailRow label="Bank Name" value={bankName} />
              <DetailRow label="Account Number" value={accountNo} />
              <DetailRow label="IFSC Code" value={ifscCode} />
            </div>

            {/* Cancelled Cheque Image */}
            {cancelledChequeImgPath && (
              <div className="mt-4">
                <h4 className="font-semibold text-gray-800 mb-3">Cancelled Cheque</h4>
                <div className="flex gap-4">
                  <div className="text-center">
                    <DocumentImage imageUrl={cancelledChequeImgPath} alt="Cancelled Cheque" />
                  </div>
                </div>
              </div>
            )}
          </Section>

          {/* Address Information */}
          {address && (
            <Section title="Address Information">
              <div className="space-y-1">
                <DetailRow label="Address Line 1" value={address.lineAddress} />
                <DetailRow label="Address Line 2" value={address.lineAddress2} />
                <DetailRow label="City" value={address.city} />
                <DetailRow label="Land Mark" value={address.landmark} />
                <DetailRow label="State" value={address.state} />
                <DetailRow label="Pincode" value={address.pincode} />
              </div>
            </Section>
          )}

          {/* Additional Information */}
          <Section title="Additional Information">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className=" text-blue-700">
                    You will be notified via email and SMS when your application status changes. 
                    Please keep your documents ready for verification if required.
                  </p>
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8">
          <p className="text-gray-500 ">
            Need help? Contact our support team at skilllink@gmail.com
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default ApplicationStatusPage;