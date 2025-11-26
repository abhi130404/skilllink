import Icon from "../../assets/icons/Icon";

const Button = ({
  isActive = false,
  type = "primary",
  submit = false,
  loading = false,
  children,
  onClick,
  iconType,
  px = "px-3",
  disabled = false,
  showFullWidth
}) => {
  // Base styles that apply to all buttons
  const baseStyles = `
    h-[40px] ${px} rounded-lg font-medium
    transition-all duration-200
    flex items-center justify-center ${showFullWidth &&"w-full"}
    ${(loading || disabled) ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}
  `;

  // Primary button styles
  const primaryStyles = `
    text-white bg-[#60A5FA]
    ${!(loading || disabled) && 'hover:bg-(--primary-hover-color)'}
    shadow-md ${!(loading || disabled) && 'hover:shadow-lg'}
  `;

  // Secondary button styles
  const secondaryStyles = `
    text-gray-700 bg-(--secondary-color) border border-gray-200
    ${!(loading || disabled) && 'hover:bg-(--secondary-hover-color) hover:text-gray-800'}
    shadow-sm
  `;

  // Active state styles (if needed)
  const activeStyles = isActive ? `
    ring-2 ring-offset-2 ring-indigo-500
  ` : '';

  // Combine all styles
  const buttonClassNames = `
    ${baseStyles}
    ${type === "primary" ? primaryStyles : secondaryStyles}
    ${activeStyles}
  `.replace(/\s+/g, ' ').trim(); // Remove extra spaces

  return (
    <button
      type={submit ? "submit" : "button"}
      onClick={onClick}
      className={buttonClassNames}
      disabled={loading || disabled}
      aria-disabled={loading || disabled}
    >
      {loading ? (
        "Loading..."
      ) : (
        <>
          {iconType && (
            <span className="w-7 mr-[4px]">
              <Icon type={iconType} />
            </span>
          )}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;