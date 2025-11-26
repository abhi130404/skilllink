import React from "react";
import Input from "../../controls/Input";
import PageSection from "../../controls/PageSection";
import Icon from "../../../assets/icons/Icon";

const Step1 = ({
  name, setName,
}) => {
  return (
    <div className="flex flex-col">
      <PageSection>
       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            isMandatory={true}
          />
        
        </div>
      </PageSection>

      {/* <PageSection title="Links">
     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
     <Input label="Facebook Username" value={facebookUserName} onChange={(e) => setFacebookUserName(e.target.value)} starttext="facebook.com/" infoText="Input your Facebook username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
        <Input label="Instagram Username" value={instagramUserName} onChange={(e) => setInstagramUserName(e.target.value)} starttext="instagram.com/" infoText="Input your instagram username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
        <Input label="LinkedIn public profile URL" value={linkedinProfileUrl} onChange={(e) => setLinkedinProfileUrl(e.target.value)} starttext="linkedin.com/" infoText="LinkedIn public profile URL (e.g. in/johnsmith, company/skilllink)" tooltipPosition="top" tooltipWidth="400px" />
       <Input label="Youtube Username" value={youtubeUserName} onChange={(e) => setYoutubeUserName(e.target.value)} starttext="youtube.com/" infoText="Input your Youtube username (e.g. johnsmith)." tooltipPosition="top" tooltipWidth="400px" />
        </div>
      </PageSection> */}
    </div>
  );
};

export default Step1;
