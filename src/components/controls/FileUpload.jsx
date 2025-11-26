import React, { useRef, useState } from "react";
import Button from "./Button";
import Icon from "../../assets/icons/Icon";

const FileUpload = ({
  acceptedFileTypes = ".pdf",
  onFileChange,
  multiple = false,
  className = "",
  disabled = false,
  label = "Choose file",
}) => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (event) => {
    const files = event.target.files;

    if (files?.length > 0) {
      const returnedFiles = multiple ? Array.from(files) : files[0];
      setFileName(multiple ? `${files.length} files selected` : files[0].name);
      onFileChange?.(returnedFiles);
    } else {
      setFileName("");
      onFileChange?.(null);
    }
  };

  const handleClick = () => {
    if (!disabled) fileInputRef.current?.click();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (disabled) return;

    const files = event.dataTransfer.files;
    if (files?.length > 0) {
      const returnedFiles = multiple ? Array.from(files) : files[0];
      setFileName(multiple ? `${files.length} files selected` : files[0].name);
      onFileChange?.(returnedFiles);
    }
  };

  const handleDragOver = (event) => event.preventDefault();

  return (
    <div              className="bg-[#f9f9fb] border-[1px] border-[#d7d5e2] hover:border-[#6e2d90] border-dashed rounded-lg py-4"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="flex flex-col justify-center items-center mt-3 sm:mt-5">
        {fileName ? (
          <div className="flex flex-col justify-center items-center">
            <span className="w-[45px] sm:w-[55px] text-[#6e2d90]">
              <Icon type={"file"} />
            </span>
            <div className="mt-2 text-sm sm:text-base">{fileName}</div>
          </div>
        ) : (
          <>
            <div
              className="h-[45px] w-[45px] sm:h-[55px] sm:w-[55px] border-[1px] border-[#d7d5e2] rounded-lg flex justify-center items-center hover:text-[#6e2d90] text-[#6c718a]"
              style={{
                boxShadow:
                  "0 2px 10px rgba(177, 176, 186, 0.5), 0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              <span className="h-[20px] w-[20px] sm:h-[25px] sm:w-[25px]">
                <Icon type="download" />
              </span>
            </div>

            <div className="mt-3 sm:mt-5 text-sm sm:text-base">
              Drag and drop file to import
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col justify-center items-center">
        <div className="mt-3 sm:mt-5">
          <Button type="primary" px="px-3 sm:px-4" onClick={handleClick}>
            {fileName ? "Replace File" : "Choose File"}
          </Button>

          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
            accept={acceptedFileTypes}
            multiple={multiple}
            disabled={disabled}
          />
        </div>

        <div className="mt-3 sm:mt-5 text-(--list-item-gray) text-xs sm:text-sm text-center px-2">
          Maximum File Size: 25 MB • File Format: {acceptedFileTypes}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
