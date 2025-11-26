import React from "react";
import PageSection from "../../controls/PageSection";
import Input from "../../controls/Input";
import Select from "../../controls/Select";

const Step8 = ({
  schoolName,
  setSchoolName,
  grade,
  setGrade

}) => {
  return (
    <PageSection >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          isMandatory={true}
          label={"Please enter the full name of your school"}
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
        />
    <div>

    </div>
         <Select
         isMandatory={true}
         infoText={"Select the class/standard you are currently studying in"}
         tooltipPosition="top"
         tooltipWidth={"450px"}
  label={"Select your grade"}
  value={grade}
  onChange={(e) => setGrade(e.target.value)}
  options={[
    { label: "Grade 1", value: "1" },
    { label: "Grade 2", value: "2" },
    { label: "Grade 3", value: "3" },
    { label: "Grade 4", value: "4" },
    { label: "Grade 5", value: "5" },
    { label: "Grade 6", value: "6" },
    { label: "Grade 7", value: "7" },
    { label: "Grade 8", value: "8" },
    { label: "Grade 9", value: "9" },
    { label: "Grade 10", value: "10" },
    { label: "Grade 11", value: "11" },
    { label: "Grade 12", value: "12" }
  ]}
/>

      </div>

   
    </PageSection>
  );
};

export default Step8;
