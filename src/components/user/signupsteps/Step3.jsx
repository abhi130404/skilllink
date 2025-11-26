import React, { useState } from "react";
import { interestedSkills } from "../fields";
import CustomCheckBox from "../../controls/CustomCheckBox";
import Input from "../../controls/Input";

const Step3 = ({
  selectedLearingFields,
  selectedOccupation,
  setSelectedOccupation,
}) => {
  const [searchText, setSearchText] = useState("");

  // Extract codes from selected fields
  const selectedCodes = selectedLearingFields.map((item) => item.code);

  // Filter by selected learning fields
  const skillsByField = interestedSkills.filter((skill) =>
    selectedCodes.includes(skill.parentCode)
  );

  // Search filter
  const filteredSkills = skillsByField.filter((skill) =>
    skill.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Handle checkbox toggle
const handleToggle = (skill) => {
  const exists = selectedOccupation.some((item) => item.code === skill.code);

  if (exists) {
    setSelectedOccupation(
      selectedOccupation.filter((item) => item.code !== skill.code)
    );
  } else {
    setSelectedOccupation([...selectedOccupation, skill]);
  }
};



  return (
    <div className="flex flex-col gap-6">
      <div className="text-xl font-semibold">What skills are you interested in?</div>

      {/* Search Box */}
      <Input
        placeholder="Search skills..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {filteredSkills.length === 0 && (
        <div className="text-gray-500">No matching skills found.</div>
      )}

      {/* Skills List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {filteredSkills.map((skill) => (
  <CustomCheckBox
    key={skill.code}
    label={skill.name}
    checked={selectedOccupation.some((item) => item.code === skill.code)}
    onChange={() => handleToggle(skill)}
  />
))}


      </div>
    </div>
  );
};

export default Step3;
