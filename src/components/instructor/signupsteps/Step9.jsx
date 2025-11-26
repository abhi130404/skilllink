import React from "react";

const Step9 = ({status}) => {
  return (
    <div className="flex flex-col items-center gap-6 text-center py-8">
      <img
        src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
        alt="success"
        className="w-24 h-24"
      />
      <h2 className="text-2xl font-bold text-green-600">All Done!</h2>
      {/* <p className="text-gray-600">You've successfully completed your setup.</p> */}
      
      {/* Application Status Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md w-full">
        <div className="flex items-center justify-center gap-3 mb-3">
          <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span className="text-blue-800 font-semibold">Application Status</span>
        </div>
        <div className="bg-white rounded-md p-3 border border-blue-100">
          <p className="text-gray-700">
            <span className="font-medium">Your application submitted successfully</span>
            <br />
            <span className="text-orange-500 font-semibold">Status:{status}</span>
          </p>
        </div>
      </div>

      {/* Additional Info */}
      <div className="text-sm text-gray-500 max-w-md">
        <p>Your application is under review. You will be notified once it's approved.</p>
      </div>
    </div>
  );
};

export default Step9;