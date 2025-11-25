"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const LineChartComponent = ({ data }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // ensures chart only renders on client
  }, []);

  if (!mounted) return null;

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#C49B6C" /> {/* light brown grid */}
        <XAxis dataKey="month" stroke="#5A3E2B" /> {/* dark brown */}
        <YAxis stroke="#5A3E2B" />
        <Tooltip
          contentStyle={{
            backgroundColor: "#F5F0EB", // light brown background
            border: "1px solid #C49B6C", // brown border
            borderRadius: "8px",
            color: "#5A3E2B", // dark brown text
          }}
        />
        <Line
          type="monotone"
          dataKey="trips"
          stroke="#5A3E2B" // dark brown line
          strokeWidth={2}
          dot={{ fill: "#A67C52", r: 4 }} // lighter brown dots
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent;
