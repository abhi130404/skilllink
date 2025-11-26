import React from "react";
import Icon from "../../assets/icons/Icon";
import Input from "./Input";
import Searchbar from "./Searchbar";
import Loading from "./Loading";

const DataViewPage = ({
  iconType,
  title,
  header = {},
  children,
  loading,
  
}) => {
  const { search, createButton, options } = header;

  return (
    <div
      className={`flex flex-col w-full bg-white  sm:p-10  p-5`}
    >
      {/* ---------- HEADER ---------- */}
      <div className="flex justify-between items-center flex-wrap gap-3 mb-4">
            {search?.searchBar && (
            <Searchbar value={search.value}
            onChange={(e) => search.onSearchChange(e)}
                placeholder={search.placeholder}/>
          )}

        {/* Left side: Icon + Title */}
        <div className="flex items-center gap-3">
          {iconType && <Icon type={iconType} className="text-large" />}
          {title && <h2 className="text-large">{title}</h2>}
        </div>

       
      </div>

      {/* ---------- CONTENT AREA ---------- */}
      <div className="flex-grow overflow-hidden">{loading ? <Loading/>:<>{children}</>}</div>
    </div>
  );
};

export default DataViewPage;
