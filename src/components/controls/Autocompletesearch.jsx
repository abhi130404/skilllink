import { useEffect, useState, useRef } from "react";
import { useDebounce } from "../../utils/CommonFunctions";
import Icon from "../../assets/icons/Icon";
import { isMobile } from "../../utils/CommonFunctions";

const Autocompletesearch = ({
  label,
  value,
  onChange,
  onSelect,
  placeholder,
  Addbuttonclick,
  Addbutntext,
  showsearch,
  searchbtnclick,
  errorMessage,
  data = [],
  defaultDataCount = 5,
  filterKey = "text",
  renderSuggestion,
  sideButton,
  sideButtonClick,
  clearInputValueAfterSelect,
  disabled,
  showSideLoader,
  isMandatory,
   infoText,
  tooltipPosition = "bottom",
  tooltipOffset = "0",
  tooltipWidth = null,

}) => {
  const getTooltipPositionClasses = (position) => {
  switch(position) {
    case 'top': return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
    case 'bottom': return 'top-full left-1/2 -translate-x-1/2 mt-2';
    case 'left': return 'right-full top-1/2 -translate-y-1/2 mr-2';
    case 'right': return 'left-full top-1/2 -translate-y-1/2 ml-2';
    default: return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
  }
};
  const [showInfoText,setShowInfoText]=useState(false);
  const [inputValue, setInputValue] = useState(value || "");
  const debouncedValue = useDebounce(inputValue, 500);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [forceShowAll, setForceShowAll] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const wrapperRef = useRef(null);
  const suggestionsRef = useRef(null);
  const itemRefs = useRef([]);
  const [dropdownDirection, setDropdownDirection] = useState('down');
  let inputRect = "";

  useEffect(() => {
  if (showSuggestions && wrapperRef.current) {
    const inputRect = wrapperRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - inputRect.bottom;
    const spaceAbove = inputRect.top;
    
    // 250px is approximate space needed for dropdown (you can adjust)
    // 50px is approximate footer height
    if (spaceBelow < 250 && spaceAbove > spaceBelow) {
      setDropdownDirection('up');
    } else {
      setDropdownDirection('down');
    }
  }
}, [showSuggestions]);

  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setForceShowAll(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  // Reset isTyping when suggestions are closed
  useEffect(() => {
    if (!showSuggestions) {
      setIsTyping(false);
    }
  }, [showSuggestions]);

  const searchValue = debouncedValue.toLowerCase();
  const filteredData = (!isTyping && showSuggestions)
    ? data.slice(0, defaultDataCount)
    : debouncedValue
      ? data?.filter((item) => {
        if (Array.isArray(filterKey)) {
          return filterKey.some((key) =>
            String(item[key] || "").toLowerCase().includes(searchValue)
          );
        }
        return String(item[filterKey] || "").toLowerCase().includes(searchValue);
      })
      : data?.slice(0, defaultDataCount);

  const getDefaultDisplayValue = (item) => {
    if (Array.isArray(filterKey)) {
      return item[filterKey[0]] || "";
    }
    return item[filterKey] || "";
  };

  // Check if an item matches the current input value
  const isItemSelected = (item) => {
    const displayValue = getDefaultDisplayValue(item);
    return displayValue === inputValue;
  };

  const handleItemClick = (item) => {
    const displayValue = getDefaultDisplayValue(item);
    if (clearInputValueAfterSelect) {
      setInputValue("");
      onChange("");
    } else {
      setInputValue(displayValue);
      onChange(displayValue);
    }
    if (onSelect) {
      onSelect(item);
    }
    setShowSuggestions(false);
    setForceShowAll(false);
  };
  const handleFocus = () => {
    if (clearInputValueAfterSelect) {
      setInputValue(""); // Clear input value when focusing
      onChange(""); // Notify parent of the change
    }
    setShowSuggestions(true);
    setSelectedIndex(-1);
    setForceShowAll(true);
  };

  const handleToggleSuggestions = () => {
    const willShow = !showSuggestions;
    setShowSuggestions(willShow);
    setForceShowAll(willShow);
    setSelectedIndex(-1);
    setIsTyping(false); // Reset typing state when toggling suggestions
  };

  const defaultRenderSuggestion = (item, index) => (
    <div
      className={`p-3 hover:bg-[#6e2d90] flex flex-col gap-1  cursor-pointer ${selectedIndex === index ? "bg-[#6e2d90] text-white" :
          isItemSelected(item) ? "bg-[#F5EBFB]" : ""
        }`}
      onClick={() => handleItemClick(item)}
      onMouseEnter={() => setSelectedIndex(index)}
      ref={(el) => (itemRefs.current[index] = el)}
    >
      <p className="font-medium">{getDefaultDisplayValue(item)}</p>
    </div>
  );

  const scrollIntoView = (index) => {
    if (itemRefs.current[index] && suggestionsRef.current) {
      const item = itemRefs.current[index];
      const container = suggestionsRef.current;
      const itemTop = item.offsetTop;
      const itemBottom = itemTop + item.offsetHeight;
      const containerTop = container.scrollTop;
      const containerBottom = containerTop + container.offsetHeight;

      if (itemTop < containerTop) {
        container.scrollTop = itemTop;
      } else if (itemBottom > containerBottom) {
        container.scrollTop = itemBottom - container.offsetHeight;
      }
    }
  };

  const handleKeyDown = (e) => {
  if (!showSuggestions || filteredData.length === 0) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    const nextIndex = selectedIndex + 1;
    const newIndex = nextIndex < filteredData.length ? nextIndex : 0;
    setSelectedIndex(newIndex);
    scrollIntoView(newIndex);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    const prevIndex = selectedIndex - 1;
    const newIndex = prevIndex >= 0 ? prevIndex : filteredData.length - 1;
    setSelectedIndex(newIndex);
    scrollIntoView(newIndex);
  } else if (e.key === "Enter") {
    e.preventDefault();
    
    // Handle case when there's only one option
    if (filteredData.length === 1) {
      handleItemClick(filteredData[0]);
    } 
    // Handle case when there's a selected index
    else if (selectedIndex >= 0 && selectedIndex < filteredData.length) {
      handleItemClick(filteredData[selectedIndex]);
    }
  } else if (e.key === "Escape") {
    setShowSuggestions(false);
    setForceShowAll(false);
  }
};
  // const handleKeyDown = (e) => {
  //   if (!showSuggestions || filteredData.length === 0) return;

  //   if (e.key === "ArrowDown") {
  //     e.preventDefault();
  //     const nextIndex = selectedIndex + 1;
  //     const newIndex = nextIndex < filteredData.length ? nextIndex : 0;
  //     setSelectedIndex(newIndex);
  //     scrollIntoView(newIndex);
  //   } else if (e.key === "ArrowUp") {
  //     e.preventDefault();
  //     const prevIndex = selectedIndex - 1;
  //     const newIndex = prevIndex >= 0 ? prevIndex : filteredData.length - 1;
  //     setSelectedIndex(newIndex);
  //     scrollIntoView(newIndex);
  //   } else if (e.key === "Enter") {
  //     e.preventDefault();
  //     if (selectedIndex >= 0 && selectedIndex < filteredData.length) {
  //       handleItemClick(filteredData[selectedIndex]);
  //     }
  //   } else if (e.key === "Escape") {
  //     setShowSuggestions(false);
  //     setForceShowAll(false);
  //   }
  // };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    onChange(e.target.value);
    setSelectedIndex(-1);
    setForceShowAll(false);
    setIsTyping(true); // User is typing, so we'll filter results
    if (!showSuggestions) {
      setShowSuggestions(true);
    }
  };

  return (
    <div
      className="autocomplete-wrapper relative text-[16px]"
      
      ref={wrapperRef}
    >
      {/* Label */}
      <div className="mb-2">
        {label && (
          <label
            className={`mb-5 ${errorMessage ? "text-red-700 " : "text-[#000000]"}`}
          >
          {label} {isMandatory && <span className="text-red-700">*</span>}
        {infoText && (
            <div className="relative inline-flex group">
              <span onClick={()=>{setShowInfoText(!showInfoText)}} onMouseEnter={()=>{setShowInfoText(true)}} onMouseLeave={()=>{setShowInfoText(false)}} className="inline-flex items-center justify-center ml-1 border border-[rgb(108,113,138)] text-[rgb(108,113,138)] rounded-full w-4 h-4 text-center leading-4 text-xs cursor-pointer">
                i
              </span>
{showInfoText && (
  <div
    className={`
      z-50 px-3 py-2 rounded whitespace-normal
      ${isMobile()
        ? `fixed left-0 justify-center flex w-full bg-[#4A1E73] text-[#FFFFFF] top-0 }`
        : `
          absolute bg-[#4A1E73] text-[#FFFFFF] 
          ${getTooltipPositionClasses(tooltipPosition)}
          ${tooltipOffset ? `m-${tooltipOffset}` : ""}
        `
      }
    `}
    style={{
      width: isMobile() ? "100%" : tooltipWidth || undefined,
    }}
  >
    {isMobile() && (
      <span
        className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-red-600 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          setShowInfoText(false);
        }}
        aria-label="Close tooltip"
      >
        <span className="w-4">
          <Icon type="remove" />
        </span>
      </span>
    )}
    {infoText}
  </div>
)}

            </div>
          )}
          </label>
        )}
      </div>

      {/* Input Container */}
      <div
        className={`h-[40px] ${disabled ? "bg-[#EEEEEE] cursor-not-allowed" :"bg-(--input-bg)"} flex justify-between items-center rounded-lg border ${errorMessage
            ? "border-red-700 "
            : "border-[#d7d5e2] hover:border-[#408dfb] focus-within:shadow-[0_0_0_3px_rgba(64,_141,_251,_0.16)]"
          }`}
      >
          {showsearch && (
          <span
            className="w-10 px-2 text-gray-400 hover:text-blue-600 cursor-pointer"
            onClick={searchbtnclick}
          >
            <Icon type="search" />
          </span>
        )}
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full px-2  text-gray-700 border-none rounded-lg outline-none bg-none"
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        {showSideLoader &&
        <div className="pr-2">
        <span className="w-5 h-5 flex items-center justify-center">
      <div className="w-5 h-5 border-2 border-[#BE007B] border-solid border-t-transparent rounded-full animate-spin"></div>
    </span></div>}
        {(inputValue && !disabled ) && (
          <span
            className="inline-block w-8 text-gray-400 hover:text-blue-600 pr-2 cursor-pointer bg-none"
            onClick={() => {
              setInputValue("");
              onChange("");
              setForceShowAll(true);
              setIsTyping(false);
            }}
          >
            <Icon type="remove" />
          </span>
        )}
        {!disabled &&<span
          className="inline-block w-8 text-gray-400 hover:text-blue-600 pr-2 cursor-pointer bg-none"
          onClick={handleToggleSuggestions}
        >
          {showSuggestions && <Icon type="uparrow" />}
          {!showSuggestions && <Icon type="downarrow" />}
        </span>}

      
        
        {sideButton && (
          <span
            className="px-2 border-l border-[#d7d5e2] h-[34px] pt-1.5 text-gray-500 hover:text-blue-600 cursor-pointer text-nowrap"
            onClick={sideButtonClick}
          >
            {sideButton}
          </span>
        )}
      </div>

      {errorMessage && <p className="mt-1  text-red-700">{errorMessage}</p>}

      {/* Suggestions Dropdown */}
      {showSuggestions && (
           <div 
    className={`absolute w-full z-10 rounded-lg shadow-lg bg-white max-h-60 ${
      dropdownDirection === 'down' ? 'mt-1.5' : 'mb-1.5 bottom-full'
    }`}
    style={{
      maxHeight: dropdownDirection === 'up' 
        ? `${Math.min(window.innerHeight * 0.4, inputRect.top - 20)}px` 
        : `${Math.min(window.innerHeight * 0.4, window.innerHeight - inputRect.bottom - 60)}px`
    }}
  >
          <div className="relative z-10 mt-1.5 w-full rounded-lg shadow-lg bg-white max-h-60 flex flex-col">
            <div
              className="flex-1 overflow-y-auto"
              ref={suggestionsRef}
            >
              {filteredData.map((item, index) => (
                <div
                  key={index}
                  className={`p-3 flex justify-between items-center gap-1  cursor-pointer ${selectedIndex === index ? "bg-[#6e2d90] text-white" :
                      isItemSelected(item) ? "bg-[#F5EBFB]" : ""
                    }`}
                  onClick={() => handleItemClick(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  ref={(el) => (itemRefs.current[index] = el)}
                >
                  <div className="flex flex-col gap-1">
                    {renderSuggestion
                      ? renderSuggestion(item, index)
                      : defaultRenderSuggestion(item, index)}
                  </div>
                  {isItemSelected(item) && (
                    <span className="w-3 text-[#6e2d90]">
                      <Icon type="check" />
                    </span>
                  )}
                </div>
              ))}
              {filteredData.length === 0 && (
                <div className="p-3  text-gray-500">
                  No results found
                </div>
              )}
            </div>

            {Addbutntext && (
              <div className="border-t border-gray-200 hover:bg-gray-100 p-3">
                <span
                  className="flex items-center text-[#6e2d90] cursor-pointer"//text-blue-600
                  onClick={Addbuttonclick}
                >
                  <span className="w-10">
                    <Icon type="add" />
                  </span>
                  <span className="ml-2">{Addbutntext}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};


export default Autocompletesearch;