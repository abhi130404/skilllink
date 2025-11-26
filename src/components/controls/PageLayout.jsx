import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../../assets/icons/Icon";
import Button from "./Button";
import Loading from "./Loading";

const PageLayout = ({ 
  title, 
  onRemove, 
  buttons = [], 
  children, 
  showChildrenAtCenter, 
  loading, 
  scrollToTop = false, // Add this prop
  headerIcon=[],
}) => {
  const navigate = useNavigate();
  const headerRef = useRef(null); // Create ref inside PageLayout

  // Scroll to top when scrollToTop prop becomes true
  useEffect(() => {
    if (scrollToTop && headerRef.current) {
      headerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [scrollToTop]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header with ref */}
  <header 
  className="flex items-center justify-between bg-white lg:px-6 px-4 py-3 shadow-md border-b border-[#f0f2f5] fixed top-0 w-full z-50"
>
  <div className="text-medium font-medium">{title}</div>

  <div className="flex items-center gap-3">

    {/* NEW dynamic icons/buttons from props */}
    {headerIcon?.map((item, index) => (
      <React.Fragment key={index}>
        
        {/* Button type */}
        {item.type === "button" && (
          <Button 
            onClick={item.onClick}
            iconType={item.iconType}
            loading={item.loading}
          >
            {item.label}
          </Button>
        )}

        {/* Icon type */}
        {item.type === "icon" && (
          <span
            className="w-8 cursor-pointer text-gray-500 hover:text-black flex items-center justify-center"
            onClick={item.onClick}
          >
            <Icon type={item.iconType} />
          </span>
        )}

      </React.Fragment>
    ))}

    {/* EXISTING STATIC REMOVE ICON (DON’T REMOVE/CHANGE THIS) */}
    <span
      className="w-10 cursor-pointer text-gray-500 hover:text-black"
      onClick={() => (onRemove ? onRemove() : navigate(-1))}
    >
      <Icon type="remove" />
    </span>

  </div>
</header>


      {/* Content */}
      <main ref={headerRef}  className={`${showChildrenAtCenter ? "flex-1 flex justify-center items-center" : ""} mt-[64px] mb-[64px] px-4`}>
        {loading ? <Loading/> : <>{children}</>}
      </main>

      {/* Footer */}
      {buttons.length > 0 && (
        <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-inner py-3 lg:px-6 px-4 flex justify-end items-center gap-3 z-50">
          {buttons.map((btn, index) => (
            <Button
              key={index}
              type={btn.type || "primary"}
              onClick={btn.onClick}
              disabled={btn.disabled}
              iconType={btn.iconType}
            >
              {btn.label}
            </Button>
          ))}
        </footer>
      )}
    </div>
  );
};

export default PageLayout;