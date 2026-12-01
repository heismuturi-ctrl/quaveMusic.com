
"use client";

import { useState } from "react";

const analytics = {
  "7 Days": [35, 55, 42, 75, 60, 90, 80],
  "30 Days": [25, 40, 35, 60, 48, 75, 65, 90, 70, 100],
  "12 Months": [30, 45, 40, 65, 55, 80, 70, 95, 85, 110, 100, 130],
};

export default function AnalyticsChart() {
  const [period, setPeriod] =
    useState<keyof typeof analytics>("7 Days");

  const values = analytics[period];

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - (value / 130) * 85;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section className="analytics-card">
      <div className="section-header">
        <div>
          <h2>Streaming Analytics</h2>
          <p>Your music performance overview</p>
        </div>

        <select
          value={period}
          onChange={(event) =>
            setPeriod(event.target.value as keyof typeof analytics)
          }
        >
          <option>7 Days</option>
          <option>30 Days</option>
          <option>12 Months</option>
        </select>
      </div>

      <div className="chart-container">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="analytics-svg"
        >
          {[20, 40, 60, 80].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeDasharray="2 2"
            />
          ))}

          <polyline
            points={points}
            fill="none"
            stroke="#B7FF45"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <p className="chart-note">
        Sample analytics preview — actual streaming data will be connected later.
      </p>
    </section>
  );
}
