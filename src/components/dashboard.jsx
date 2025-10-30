import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "Math", marks: 85 },
  { name: "Science", marks: 90 },
  { name: "English", marks: 75 },
  { name: "IT", marks: 95 },
  { name: "History", marks: 65 },
  { name: "Computer", marks: 55 },
  { name: "Java", marks: 25 },
  { name: "Python", marks: 65 },
  { name: "History", marks: 55 },
];

function Dashboard() {
  const containerStyle = {
    marginLeft: "15%",
    marginTop: "50px",
    height: "calc(100vh - 55px)",
    overflowY: "auto",
    backgroundColor: "#F7F7FE",
  };

  const contentStyle = {
    padding: "20px",
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h2 style={{ fontSize: "17px", fontFamily: "Merriweather Sans" }}>
          Dashboard
        </h2>

        {/* Bar Chart Section with conditional coloring */}
        <div
          style={{
            width: "100%",
            height: 300,
            marginTop: "30px",
            backgroundColor: "#FFFFFF",
            boxShadow: "0px 1px 8px #00000014",
            borderRadius: "8px",
            padding: "10px",
          }}
        >
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="marks" fill="#8884d8">
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.marks > 80
                        ? "#4CAF50" // Green
                        : entry.marks > 60
                          ? "#8884d8" // Yellow
                          : "#F44336" // Red
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
