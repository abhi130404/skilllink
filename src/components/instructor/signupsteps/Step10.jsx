import React, { useState } from "react";
import PageSection from "../../controls/PageSection";
import ImageUpload from "../../controls/ImageUpload";
import Input from "../../controls/Input";
import RadioButton from "../../controls/RadioButton";

const Step10 = ({
  lineAddress1,
  lineAddress2,
  landMark,
  city,
  state,
  pincode,
  setLineAddress1,
  setLineAddress2,
  setCity,
  setState,
  setPincode,
  setLandMark
}) => {
  return (
      <PageSection title={"Address"}>
   
       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
         <Input 
            isMandatory={true}
            label="Line Address 1" 
            value={lineAddress1} 
            onChange={(e) => setLineAddress1(e.target.value)}
          />
            <Input 
            label="Line Address 2" 
            value={lineAddress2} 
            onChange={(e) => setLineAddress2(e.target.value)}
          />
               <Input 
            label="Land Mark" 
            value={landMark} 
            onChange={(e) => setLandMark(e.target.value)}
          />
              <Input 
              isMandatory={true}
            label="City" 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
          />
              <Input 
              isMandatory={true}
            label="State" 
            value={state} 
            onChange={(e) => setState(e.target.value)}
          />
              <Input 
              type={"number"}
              isMandatory={true}
            label="Pincode" 
            value={pincode} 
            onChange={(e) => {
                  if (e.target.value.length <= 6) {
                              setPincode(e.target.value);
                              }
            }}
          />
         
    
       
         </div>
      </PageSection>
  );
};

export default Step10;