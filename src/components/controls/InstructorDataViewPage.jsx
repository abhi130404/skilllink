import Icon from "../../assets/icons/Icon";
import { isMobile } from "../../utils/CommonFunctions";
import Button from "./Button";
import Loading from "./Loading";
import Searchbar from "./Searchbar";
import IconButton from "./IconButton"; // Import the IconButton component

const InstructorDataViewPage = ({ children, loading, header = {}, title, iconType, subTitle,hideSubtitle }) => {
  const { search, createButton, options } = header;

  return (
    <div>
     <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-[100px]  flex flex-col gap-3 py-4 sm:py-6 px-4">
  
  {/* Title + Subtitle */}
  <div className="flex justify-between items-start flex-wrap">
    <div>
      <h1 className="text-2xl font-bold text-gray-800 flex items-start">
        {iconType && (
          <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-3 w-8 flex-shrink-0">
            <Icon type={iconType} />
          </span>
        )}
        {title}
      </h1>

      {(!isMobile() && (title && !hideSubtitle)) && (
        <p className="text-gray-500 mt-1 ml-11.5">
          {subTitle ? subTitle : `Manage and view all your ${title.toLowerCase()}`}
        </p>
      )}
    </div>

    {/* Desktop Search + Create Button */}
    {/* Desktop Search + Create Button */}
{!isMobile() && (
  <div className="flex flex-row items-center gap-5 ml-auto whitespace-nowrap">
    {search?.searchBar && (
        <div className="w-[400px]">
  <Searchbar
        value={search.value}
        onChange={search.onSearchChange}
        placeholder={search.placeholder || "Search..."}
        handleFilterClick={search.handleFilterClick}
        hideFilter={search.hideFilter}
        hideRefresh={search.hideRefresh}
        handleRefreshClick={search.handleRefreshClick}
        isFilterActive={search.isFilterActive}
      />
        </div>
    
    )}

    {createButton?.createButton && (
      <Button
        type="primary"
        onClick={createButton.onCreateClick || (() => {})}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        {createButton.createButtonText}
      </Button>
    )}
  </div>
)}


  </div>

  {/* Mobile Searchbar INSIDE HEADER */}
  {isMobile() && search?.searchBar && (
    <div className="w-full">
      <Searchbar
        value={search.value}
        onChange={search.onSearchChange}
        placeholder={search.placeholder || "Search..."}
        handleFilterClick={search.handleFilterClick}
        hideFilter={search.hideFilter}
        hideRefresh={search.hideRefresh}
        handleRefreshClick={search.handleRefreshClick}
        isFilterActive={search.isFilterActive}
      />
    </div>
  )}
</div>


      {/* Mobile Search Bar - Full Width in New Row */}
     

      {/* Mobile Floating Create Button */}
      {isMobile() && createButton?.createButton && (
        <div className="fixed bottom-6 right-6 z-50">
          <IconButton
            iconType="add" // Make sure you have a plus icon type in your Icon component
            onClick={createButton.onCreateClick || (() => {})}
            type="primary"
          />
        </div>
      )}

      <main className="p-10">
        {loading ? <Loading /> : <>{children}</>}
      </main>
    </div>
  );
};

export default InstructorDataViewPage;