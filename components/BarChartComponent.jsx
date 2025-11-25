"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const BarChartComponent = ({ data }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // ensures chart only renders on client
  }, []);

  if (!mounted) return null;

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#C49B6C" /> {/* light brown grid */}
        <XAxis dataKey="destination" stroke="#5A3E2B" /> {/* dark brown */}
        <YAxis stroke="#5A3E2B" />
        <Tooltip
          contentStyle={{
            backgroundColor: "#F5F0EB", // light brown
            border: "1px solid #C49B6C",
            borderRadius: "8px",
            color: "#5A3E2B",
          }}
        />
        <Bar
          dataKey="visits"
          fill="#A67C52" // medium brown bars
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
