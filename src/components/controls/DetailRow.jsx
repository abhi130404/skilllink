import React from "react";
import { currencySymbol } from "../../utils/CommonFunctions";
import { formatDateTime } from "../../utils/CommonFunctions";

const DetailRow = ({ 
  label, 
  value, 
  condition = true,
  pl = "5", 
  width = "",
  showBold,
  showValueAtRight,
  type,
  dontShowAtRightSide,
  valueClassName,
  labelClassName,
  showInline = false
}) => {

  if (!condition) return null;

  // Dynamic width handling with mobile responsiveness
const getWidthClasses = () => {
  // For mobile: 50% width, for desktop: custom width or default 60%
  const desktopWidth = width ? `sm:w-[${width}]` : "sm:w-[60%]";
  return `w-1/2 ${desktopWidth}`;
};

  const widthClass = getWidthClasses();
  
  // Generate dynamic padding class
  const paddingClass = `pl-${pl}`;

  const renderValue = () => {
    if (value === null || value === undefined || value === "") {
      if (type === "number" || type === "currency") {
        return "0";
      } else {
        return "-";
      }
    }
    if (typeof value === "number") {
      if (value === 0) {
        return "0";
      }
    }
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
    if (value && value.__html) {
      return <div dangerouslySetInnerHTML={value} />;
    }
    if (React.isValidElement(value)) {
      return value;
    }
    if (typeof value === "object" && !Array.isArray(value)) {
      if (value.label && value.value) {
        return value.label;
      }
      return JSON.stringify(value);
    }
    return value || "-";
  };

  const formattedValue = type === "currency" 
    ? `${currencySymbol()}${renderValue()}`
    : type === "date" 
    ? formatDateTime(renderValue())
    : renderValue();

  // When showInline = true → render inside a table row
  if (showInline) {
    return (
      <tr className="align-top">
        <td className={`py-[6px] ${widthClass} ${labelClassName || (showBold ? "text-[#000000] font-semibold" : "text-(--text-gray)")}`}>
          {label}
        </td>
        <td className={`py-[6px] ${paddingClass} ${valueClassName || "text-[#000000]"} ${showBold ? "font-semibold" : ""} ${((showValueAtRight || type === "currency" || type === "number") && !dontShowAtRightSide) ? "text-right" : ""}`}>
          {formattedValue}
        </td>
      </tr>
    );
  }

  // Default stacked layout (for grid mode)
  return (
    <div className="mb-4">
      <div className={`${labelClassName || (showBold ? "font-semibold" : "font-bold")}`}>{label}</div>
      <div className={`${valueClassName || "text-(--text-gray)"}`}>{formattedValue}</div>
    </div>
  );
};

export default DetailRow;