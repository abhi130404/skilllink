import React, { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css"; // Import Quill's default theme
import { isMobile } from "../../utils/CommonFunctions";
import Icon from "../../assets/icons/Icon";

const QuillEditor = ({ value, onChange, minHeight = "300px", label, infoText,
  tooltipPosition = "bottom",
  tooltipOffset = "0",
  tooltipWidth = null, }) => {

    const [showInfoText,setShowInfoText]=useState(false);
  const editorRef = useRef(null); // Ref for the editor container
  const quillInstanceRef = useRef(null); // Ref to store the Quill instance

  // Initialize Quill editor
  useEffect(() => {
    if (!editorRef.current || quillInstanceRef.current) return;

    // Create Quill instance
    quillInstanceRef.current = new Quill(editorRef.current, {
      theme: "snow", // Use the Snow theme
      modules: {
        toolbar: [
          [{ header: "1" }, { header: "2" }, { font: [] }],
          [{ size: [] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image", "video"],
          ["clean"],
        ],
      },
    });

    // Listen for changes in the editor
    quillInstanceRef.current.on("text-change", () => {
      const content = quillInstanceRef.current.root.innerHTML; // Get HTML content
      onChange(content); // Pass the content to the parent component

      // Adjust the height dynamically
      const editorElement = editorRef.current;
      editorElement.style.height = "auto"; // Reset height to auto
      editorElement.style.height = `${editorElement.scrollHeight}px`; // Set height to scrollHeight
    });

    // Cleanup on unmount
    return () => {
      if (quillInstanceRef.current) {
        quillInstanceRef.current = null; // Clean up Quill instance
      }
    };
  }, []);

  // Sync the editor's content with the `value` prop
  useEffect(() => {
    if (quillInstanceRef.current && value !== quillInstanceRef.current.root.innerHTML) {
      quillInstanceRef.current.root.innerHTML = value || ""; // Set HTML content

      // Adjust the height dynamically after setting the content
      const editorElement = editorRef.current;
      editorElement.style.height = "auto"; // Reset height to auto
      editorElement.style.height = `${editorElement.scrollHeight}px`; // Set height to scrollHeight
    }
  }, [value]);

  return (
    <div>
      <label
        style={{
          fontFamily: "Inter, Source Sans Pro, Helvetica, Arial, sans-serif",
          marginBottom: "8px", // Apply margin to the label
          display: "block", // Ensure the label is a block element
          fontSize: "16px",
          color: "#000000",
        }}
      >
        {label}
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
      <div
        className="bg-white"
        ref={editorRef}
        style={{
          minHeight: minHeight,
          width: "full", // Ensure the editor respects the container width
          overflowY: "auto", // Enable vertical scrolling
          overflowX: "hidden", // Prevent horizontal scrolling
          border: "1px solid #d7d5e2", // Border color
          borderRadius: "4px", // Optional: Add border radius for rounded corners
          transition: "border-color 0.2s, box-shadow 0.2s", // Smooth transition for hover
          wordWrap: "break-word", // Ensure text wraps properly
          whiteSpace: "normal", // Allow text wrapping at word boundaries
        }}
        onMouseEnter={() => {
          editorRef.current.style.borderColor = "#408dfb"; // Change border color on hover
          editorRef.current.style.boxShadow = "0 0 0 3px rgba(64, 141, 251, 0.16)"; // Add shadow on hover
        }}
        onMouseLeave={() => {
          editorRef.current.style.borderColor = "#d7d5e2"; // Reset border color on mouse leave
          editorRef.current.style.boxShadow = "none"; // Remove shadow
        }}
      ></div>
    </div>
  );
};
const getTooltipPositionClasses = (position) => {
  switch(position) {
    case 'top': return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
    case 'bottom': return 'top-full left-1/2 -translate-x-1/2 mt-2';
    case 'left': return 'right-full top-1/2 -translate-y-1/2 mr-2';
    case 'right': return 'left-full top-1/2 -translate-y-1/2 ml-2';
    default: return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
  }
};

export default QuillEditor;