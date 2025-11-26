import React from "react";
import CustomCheckBox from "../../controls/CustomCheckBox";
import { learningFields } from "../fields";

const Step2 = ({ selectedLearningField, setSelectedLearningField }) => {

  const handleToggle = (item) => {
    
    const exists = selectedLearningField.some((obj) => obj.code === item.code);

    if (exists) {
      // Remove
      setSelectedLearningField(
        selectedLearningField.filter((obj) => obj.code !== item.code)
      );
    } else {
      // Add full object
      setSelectedLearningField([...selectedLearningField, item]);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-xl font-semibold">What fields are you learning for?</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {learningFields.map((item) => (
          <CustomCheckBox
            key={item.code}
            label={item.name}
            checked={selectedLearningField.some((obj) => obj.code === item.code)}
            onChange={() => handleToggle(item)} // pass full object
          />
        ))}
      </div>
    </div>
  );
};

export default Step2;
