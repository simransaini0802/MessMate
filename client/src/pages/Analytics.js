import React from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import "../styles/Analytics.css";

const Analytics = () => {

  const pieData = [

    {
      name:"Used",
      value:85
    },

    {
      name:"Wasted",
      value:15
    }

  ];

  const barData = [

    {
      day:"Mon",
      bookings:120
    },

    {
      day:"Tue",
      bookings:98
    },

    {
      day:"Wed",
      bookings:140
    },

    {
      day:"Thu",
      bookings:90
    }

  ];

  return (

    <div className="analytics-layout">

      <Sidebar />

      <div className="analytics-content">

        <Navbar />

        <h1>
          Analytics Dashboard
        </h1>

        <div className="charts">

          <div className="chart-card">

            <h2>
              Food Usage
            </h2>

            <PieChart
              width={300}
              height={300}
            >

              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
              >

                <Cell fill="#2563eb" />

                <Cell fill="#ef4444" />

              </Pie>

              <Tooltip />

            </PieChart>

          </div>

          <div className="chart-card">

            <h2>
              Weekly Bookings
            </h2>

            <BarChart
              width={400}
              height={300}
              data={barData}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="bookings"
                fill="#2563eb"
              />

            </BarChart>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Analytics;