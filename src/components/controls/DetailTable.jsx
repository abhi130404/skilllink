import React from "react";

const DetailTable = ({ children, showInline = false, title, mt = "mt-[30px]" }) => {
  const rows = React.Children.toArray(children);
  const pairedRows = [];

  for (let i = 0; i < rows.length; i += 2) {
    pairedRows.push(rows.slice(i, i + 2));
  }

  // When showInline = true → use <table>
  if (showInline) {
    return (
      <div className={`${title ? mt : ""}`}>
        {title && <h4 className="text-[16px] mb-3 font-medium text-[#000000]">{title}</h4>}
        <table className="w-full text-left">
          <tbody>{rows}</tbody>
        </table>
      </div>
    );
  }

  // Default grid layout
  return (
    <div className={`${title ? mt : ""}`}>
      {title && <h4 className="text-[15px] mb-3 font-medium text-[#000000]">{title}</h4>}
      {pairedRows.map((pair, index) => (
        <div
          key={index}
          className={`${
            showInline ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
          } grid gap-5`}
        >
          {pair.map((child, i) => (
            <div key={i}>{child}</div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DetailTable;