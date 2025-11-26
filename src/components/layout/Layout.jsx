import { Outlet } from "react-router-dom";
import Header from "../controls/Header";
import Footer from "../controls/Footer";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/slice/userSlice";
import InstructorHeader from "../controls/InstructorHeader";
import InstructorFooter from "../controls/InstructorFooter";

const Layout = () => {
  const user=useSelector(selectUser);
  return (
 <div className="flex flex-col min-h-screen w-full bg-white overflow-hidden">
      {user?.role=="instructor" ? <InstructorHeader /> : <Header />}
        {/* Content Area */}
  <main className="w-full flex-grow bg-white overflow-x-auto sm:px-10 py-10  px-5">
  <Outlet />
</main>
     {user?.role=="instructor" ? <InstructorFooter /> : <Footer />}
      </div>
  );
};

export default Layout;