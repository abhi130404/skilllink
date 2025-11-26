import { Outlet, useNavigate } from "react-router-dom";
import InstructorHeader from "../controls/InstructorHeader";
import InstructorFooter from "../controls/Footer";
import SidebarMenu from "../controls/SidebarMenu";

const InstructorLayout = () => {
  return (
    <div className="flex flex-col h-screen w-full bg-white overflow-hidden">
      <InstructorHeader />
      {/* Main Content Area with Sidebar */}
      <div className="flex flex-1 min-h-0 w-full"> {/* Added min-h-0 for proper flexbox scrolling */}
        {/* Sidebar Menu - Hidden on mobile, visible on desktop */}
        <div className="hidden lg:block w-[15%] bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <SidebarMenu />
        </div>
        
        {/* Content Area */}
        {/* sm:px-10 py-10 px-5 */}
        <main className="w-full lg:w-[85%] flex-grow bg-white overflow-x-auto overflow-y-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default InstructorLayout;