import React from "react";

const BarChart = ({
  data,
  width = 400,
  height = 300,
  barColor = "#4f46e5",
  labelColor = "#6b7280",
}) => {
  const maxValue = Math.max(...data.map((item) => item.value));
  const barWidth = (width - 100) / data.length;
  const scale = (height - 60) / maxValue;

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[400px] sm:min-w-full">
        <svg
          width={Math.max(width, data.length * 80)} // Adjust width dynamically
          height={height}
          className="bar-chart w-full"
        >
          {/* Bars */}
          {data.map((item, index) => {
            const barHeight = item.value * scale;
            const x = 50 + index * barWidth;
            const y = height - 40 - barHeight;

            return (
              <g key={item.label || index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth - 10}
                  height={barHeight}
                  fill={barColor}
                  rx={3}
                />
                {/* Value label */}
                <text
                  x={x + (barWidth - 10) / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fill={labelColor}
                >
                  {item.value}
                </text>
                {/* X-axis label */}
                <text
                  x={x + (barWidth - 10) / 2}
                  y={height - 20}
                  textAnchor="middle"
                  fontSize="12"
                  fill={labelColor}
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* Y-axis */}
          <line
            x1="40"
            y1="20"
            x2="40"
            y2={height - 40}
            stroke="#e5e7eb"
            strokeWidth="2"
          />

          {/* X-axis */}
          <line
            x1="40"
            y1={height - 40}
            x2={width}
            y2={height - 40}
            stroke="#e5e7eb"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
};

export default BarChart;
