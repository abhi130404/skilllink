import InstructorDataViewPage from "../../controls/InstructorDataViewPage";
import InstructorFooter from "../../controls/InstructorFooter";
import InstructorHeader from "../../controls/InstructorHeader";

const InstructorHome=()=>{
    const headertotals=[
        {label:"Listings",value:"0"},
         {label:"Pending",value:"0"},
          {label:"Rejected",value:"0"},
           {label:"Participants",value:"0"},
    ]
return(
     <InstructorDataViewPage title={"Dashboard"} iconType={"dashboard"} >
     <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
          {headertotals.map((item, index) => (
            <div key={index} className="flex flex-col p-4  bg-white rounded-lg shadow-lg flex-1">
                {/* First row - Label */}
                <div className="text-gray-600 font-semibold mb-1">
                    {item.label}
                </div>
                {/* Second row - Value */}
                <div className="text-2xl font-bold text-gray-800">
                    {item.value}
                </div>
            </div>
        ))}
        </div>
     </InstructorDataViewPage>

)
}
export default InstructorHome;