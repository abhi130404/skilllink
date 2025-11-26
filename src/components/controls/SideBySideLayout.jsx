import { isMobile } from "../../utils/CommonFunctions";

const SideBySideLayout = ({leftSideContent,rightSideContent }) => {
  return (
 

  
<div
  className="flex flex-col sm:flex-row  justify-center  gap-10"
>
  {/* Left Side */}
  <div className="sm:w-[20%] w-full h-full">
    {leftSideContent}
  </div>

  {/* Right Side */}
  <div className="sm:w-[70%] w-full h-full">
    {rightSideContent}
  </div>
</div>


  );
};

export default SideBySideLayout;
