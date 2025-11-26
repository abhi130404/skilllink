import React from "react";
import IconButton from "./IconButton";
import Button from "./Button";
import Icon from "../../assets/icons/Icon";
import { useState } from "react";
import Select from "./Select";
import { isMobile } from "../../utils/CommonFunctions";
import PopupModal from "./PopupModal";
import Loading from "./Loading";

const ViewPage = ({
  title,
  description,
  handleEditBtnClick,
  handleDeleteBtnClick,
  handleOnRemove,
  children,
  tabs,
  customHeader,
  backgroundColor,
  iconButtons = [],
  loading
}) => {
   const [showMobileOptions, setShowMobileOptions] = useState(false);


  // Render icon buttons from the array
  const renderIconButtons = () => {
    return iconButtons.map((button, index) => {
      // If type is "button", render Button component
      if (button.type === "button") {
        return (
          <div key={index} className="flex gap-2">
            <Button
              type={button.buttonType || "primary"}
              iconType={button.iconType}
              onClick={button.onClick}
              disabled={button.disabled}
              className={button.className}
            >
              {button.label}
            </Button>
            
            {/* Render select dropdown if button has selectProps */}
            {button.hasSelect && button.selectProps && (
              <Select
                onChange={button.selectProps.onChange}
                value={button.selectProps.value}
                options={button.selectProps.options}
              />
            )}
          </div>
        );
      }
      
      // Otherwise render IconButton (default behavior)
      return (
        <div key={index} className="flex  gap-2">
          <span onClick={button.onClick}>
            <IconButton
              bgColor={button.bgColor || "#F5F5F5"}
              textColor={button.textColor || "#5e5e5e"}
              newhover={button.newhover !== undefined ? button.newhover : true}
              infoText={button.label}
              tooltipWidth={button.tooltipWidth || "100px"}
            >
              {button.icon}
            </IconButton>
          </span>
          
          {/* Render select dropdown if button has selectProps */}
          {button.hasSelect && button.selectProps && (
            <Select
              onChange={button.selectProps.onChange}
              value={button.selectProps.value}
              options={button.selectProps.options}
            />
          )}
        </div>
      );
    });
  };

  console.log("rendericonbuttons",renderIconButtons());

  return (
    <div className="flex flex-col relative h-screen  overflow-hidden bg-white">
      {/* Header */}
      <div className="relative flex-shrink-0 bg-cover bg-left pt-[16px] border-b border-solid border-[#eee] px-4">
        {!customHeader && (
          <div className={`flex justify-between relative z-10 ${!tabs && "pb-2"}`}>
            <div className="flex gap-4 items-start">
            
            {title && (
      <div className="flex flex-col"><h1 className="text-medium">
                 {title}
              </h1>
                 {description &&
        <div className="text-(--tab-gray)">
          {description}
              </div>}
              </div>
            )}
            </div>

            {/* Buttons Container */}
            <div className="flex gap-5 ">
              {!isMobile() && renderIconButtons()}
              
              {/* Legacy buttons for backward compatibility */}
              {handleEditBtnClick && !iconButtons.find(btn => btn.label?.includes("Edit")) && (
                <span onClick={handleEditBtnClick}>
                  <IconButton
                    textColor={"(--text-gray)"}
                    iconType={"edit"}
                  />
                </span>
              )}

              {handleDeleteBtnClick && !iconButtons.find(btn => btn.label?.includes("Delete")) && (
                <span onClick={handleDeleteBtnClick}>
                  <IconButton
                    label="help"
                    iconType={"delete"}
                    textColor={"(--text-gray)"}
                  />
                </span>
              )}

              {handleOnRemove && !iconButtons.find(btn => btn.label?.includes("Remove")) && (
                <span
                  className="w-10 p-0 text-right text-(--list-item-gray) hover:text-gray-900 cursor-pointer mt-1.5 flex-shrink-0"
                  onClick={handleOnRemove}
                >
                  <Icon type={"remove"} />
                </span>
              )}
            </div>
          </div>
        )}
        {customHeader && <span>{customHeader}</span>}
        {tabs && <div>{tabs}</div>}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden ">
        {loading ? <Loading/>:<div className={`flex-1 overflow-y-auto ${backgroundColor && backgroundColor}`}>
          {children}
             {(isMobile() && iconButtons.length>0) &&
               <div className="fixed bottom-20 right-6 shadow-lg z-10">
          <IconButton
           onClick={() => {
                setShowMobileOptions(true);
                console.log("Floating button clicked");
              }}
          type="primary">
 <Icon type="option" />
          </IconButton>
          </div>
          }
        </div>}
      </div>
    {showMobileOptions && (
  <PopupModal
    setPopUp={setShowMobileOptions}
    size="w-[90%] max:h-[70%]"
    title="options"
  >
    {iconButtons.map((button) => {
      return (
        <div key={button.label} className="my-2">
          {button.type=="button" ?
              <Button type={button?.buttonType ||"secondary"} onClick={()=>{button?.onClick(),setShowMobileOptions(false)}} showFullWidth={true}>
             {button?.iconType && (
            <span className="w-5 mr-[4px]">
             <Icon type={button?.iconType}/>
            </span>
          )}  {button?.label}
          </Button> :
             <Button type="secondary" onClick={()=>{button?.onClick(),setShowMobileOptions(false)}} showFullWidth={true}>
             {button?.icon && (
            <span className="w-5 mr-[4px]">
             {button?.icon}
            </span>
          )}  {button?.label}
          </Button>

          }
       
        </div>
      );
    })}
  </PopupModal>
)}
    </div>
    
  );
};

export default ViewPage;