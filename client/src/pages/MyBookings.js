import React,{
  useEffect,
  useState
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Bookings.css";

const MyBookings = () => {

  const [bookings,setBookings] =
  useState([]);

  useEffect(()=>{

    const savedBookings =
    JSON.parse(
      localStorage.getItem("bookings")
    ) || [];

    setBookings(savedBookings);

  },[]);

  return (

    <div className="bookings-layout">

      <Sidebar />

      <div className="bookings-content">

        <Navbar />

        <h1>
          My Bookings 🍽️
        </h1>

        {
          bookings.length === 0 ? (

            <p>
              No meals booked yet.
            </p>

          ) : (

            bookings.map((booking)=>(

              <div
                className="booking-card"
                key={booking.id}
              >

                <h2>
                  {booking.day}
                </h2>

                <p>
                  Breakfast:
                  {" "}
                  {booking.breakfast}
                </p>

                <p>
                  Lunch:
                  {" "}
                  {booking.lunch}
                </p>

                <p>
                  Dinner:
                  {" "}
                  {booking.dinner}
                </p>

                <span>
                  {booking.status}
                </span>

              </div>

            ))

          )
        }

      </div>

    </div>
  );
};

export default MyBookings;
