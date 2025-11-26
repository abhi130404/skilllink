import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import ImageUpload from "../../controls/ImageUpload";
import Input from "../../controls/Input";
import RadioButton from "../../controls/RadioButton";

const Step1 = ({
  userType,
  setUserType,
  name,
  setName
}) => {
  return (
      <PageSection>
        <div className="flex flex-col gap-6">
    <div>
 <div className=" text-[16px]">Please let us know if you are an individual or a business entity</div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <RadioButton
            label="Individual"
            name="userType"
            checked={userType === "individual"}
            onChange={() => {setUserType("individual"),setName("")}}
          />
          <RadioButton
            label="Entity"
            name="userType"
            checked={userType === "entity"}
            onChange={() => {setUserType("entity"),setName("")}}
          />
        </div>
        </div>
       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
          {userType=="individual" &&   <Input 
          isMandatory={true}
            label="Please provide your name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />}
              {userType=="entity" &&   <Input 
              isMandatory={true}
            label="Please provide your business entity name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Please provide your business entity name"
          />}
          <div></div>
          
     
        </div>
    
       
         </div>
      </PageSection>
  );
};

export default Step1;