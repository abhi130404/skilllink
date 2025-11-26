import React from "react";

const Step4 = () => {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <img
        src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
        alt="success"
        className="w-24 h-24"
      />
      <h2 className="text-2xl font-bold text-green-600">All Done!</h2>
      <p className="text-gray-600">You’ve successfully completed your setup.</p>
    </div>
  );
};

export default Step4;
