import React, {
  useState
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaUtensils,
  FaClipboardList,
  FaUsers,
  FaChartPie,
} from "react-icons/fa";

import "../styles/Dashboard.css";

const Dashboard = () => {

  // POPUP STATES

  const [popup, setPopup] =
  useState(false);

  const [selectedMeal, setSelectedMeal] =
  useState("");



  // WEEKLY MENU

  const weeklyMenu = [

    {
      day:"Sunday",
      breakfast:"Pav Bhaji",
      lunch:"Special Thali",
      dinner:"Ice Cream + Dinner"
    },

    {
      day:"Monday",
      breakfast:"Poha + Tea",
      lunch:"Rajma Rice",
      dinner:"Paneer + Roti"
    },

    {
      day:"Tuesday",
      breakfast:"Sandwich",
      lunch:"Dal Rice",
      dinner:"Chole Bhature"
    },

    {
      day:"Wednesday",
      breakfast:"Upma",
      lunch:"Mix Veg + Chapati",
      dinner:"Fried Rice"
    },

    {
      day:"Thursday",
      breakfast:"Aloo Paratha",
      lunch:"Shahi Paneer",
      dinner:"Dal Makhani"
    },

    {
      day:"Friday",
      breakfast:"Bread Butter",
      lunch:"Kadhi Rice",
      dinner:"Manchurian"
    },

    {
      day:"Saturday",
      breakfast:"Idli Sambar",
      lunch:"Paneer Thali",
      dinner:"Veg Biryani"
    }

  ];



  // CURRENT DAY

  const currentDay =
  new Date().toLocaleDateString(
    "en-US",
    { weekday:"long" }
  );



  // TODAY MENU

  const todayMenu =
  weeklyMenu.find(
    item => item.day === currentDay
  );



  // OPEN POPUP

  const handleBooking = (meal) => {

    setSelectedMeal(meal);

    setPopup(true);
  };



  // CONFIRM BOOKING

  const confirmBooking = () => {

    const existingBookings =
    JSON.parse(
      localStorage.getItem("bookings")
    ) || [];



    const newBooking = {

      id:Date.now(),

      day:currentDay,

      meal:selectedMeal,

      breakfast:todayMenu.breakfast,

      lunch:todayMenu.lunch,

      dinner:todayMenu.dinner,

      status:"Booked"

    };



    existingBookings.push(newBooking);

    localStorage.setItem(

      "bookings",

      JSON.stringify(existingBookings)

    );



    alert(
      `${selectedMeal} booked successfully!`
    );

    setPopup(false);
  };



  return (

    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-content">

        <Navbar />



        {/* HEADER */}

        <div className="dashboard-header">

          <h1>
            Welcome Back 👋
          </h1>

          <p>
            Smart Hostel Mess Management System
          </p>

        </div>



        {/* STATS */}

        <div className="stats-grid">

          <div className="stat-card">

            <FaUtensils className="stat-icon" />

            <h2>120</h2>

            <p>Total Meals</p>

          </div>



          <div className="stat-card">

            <FaClipboardList className="stat-icon" />

            <h2>85</h2>

            <p>Bookings</p>

          </div>



          <div className="stat-card">

            <FaUsers className="stat-icon" />

            <h2>240</h2>

            <p>Students</p>

          </div>



          <div className="stat-card">

            <FaChartPie className="stat-icon" />

            <h2>12%</h2>

            <p>Food Waste</p>

          </div>

        </div>



        {/* BOTTOM SECTION */}

        <div className="dashboard-bottom">



          {/* TODAY MENU */}

          <div className="today-menu">

            <h2>
              Today's Menu 🍽️
            </h2>

            <div className="menu-item">

              <h3>
                Breakfast
              </h3>

              <p>
                {todayMenu.breakfast}
              </p>

            </div>



            <div className="menu-item">

              <h3>
                Lunch
              </h3>

              <p>
                {todayMenu.lunch}
              </p>

            </div>



            <div className="menu-item">

              <h3>
                Dinner
              </h3>

              <p>
                {todayMenu.dinner}
              </p>

            </div>

          </div>



          {/* QUICK BOOKING */}

          <div className="booking-panel">

            <h2>
              Quick Booking
            </h2>

            <button
              onClick={() =>
                handleBooking("Lunch")
              }
            >

              Book Lunch

            </button>



            <button
              onClick={() =>
                handleBooking("Dinner")
              }
            >

              Book Dinner

            </button>

          </div>

        </div>



        {/* BOOKING POPUP */}

        {
          popup && (

            <div className="popup-overlay">

              <div className="popup-box">

                <h2>
                  Confirm Booking
                </h2>

                <p>

                  Do you want to book

                  <strong>
                    {" "}
                    {selectedMeal}
                  </strong>

                  ?

                </p>



                <div className="popup-buttons">

                  <button
                    onClick={confirmBooking}
                  >

                    Confirm

                  </button>



                  <button
                    className="cancel-btn"
                    onClick={() =>
                      setPopup(false)
                    }
                  >

                    Cancel

                  </button>

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>
  );
};

export default Dashboard;