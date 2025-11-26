import React from "react";
import PageSection from "../../controls/PageSection";
import Input from "../../controls/Input";

const Step12 = ({
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword
}) => {
  return (
    <PageSection title={"Set Password"}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          infoText={"Password should be at least 6 characters long"}
          tooltipPosition="top"
          tooltipWidth={"400px"}
          value={password}
          label={"Create Password"}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <Input
          value={confirmPassword}
          label={"Confirm Password"}
          type="password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>
    </PageSection>
  );
};

export default Step12;
