import React from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Menu.css";

const Menu = () => {

  const weeklyMenu = [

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
    },

    {
      day:"Sunday",
      breakfast:"Pav Bhaji",
      lunch:"Special Thali",
      dinner:"Ice Cream + Dinner"
    }

  ];



  return (

    <div className="menu-layout">

      <Sidebar />

      <div className="menu-content">

        <Navbar />



        <h1>
          Weekly Hostel Menu 🍽️
        </h1>



        <div className="weekly-grid">

          {
            weeklyMenu.map((meal,index)=>(

              <div
                className="weekly-card"
                key={index}
              >

                <h2>
                  {meal.day}
                </h2>



                <div className="meal-box breakfast">

                  <h3>
                    Breakfast
                  </h3>

                  <p>
                    {meal.breakfast}
                  </p>

                </div>



                <div className="meal-box lunch">

                  <h3>
                    Lunch
                  </h3>

                  <p>
                    {meal.lunch}
                  </p>

                </div>



                <div className="meal-box dinner">

                  <h3>
                    Dinner
                  </h3>

                  <p>
                    {meal.dinner}
                  </p>

                </div>



                <button
  onClick={() => bookMeal(meal)}
>
  Book Today's Meals
</button>
              </div>

            ))
          }

        </div>

      </div>

    </div>
  );
};

export default Menu;

const bookMeal = (meal) => {

  // GET OLD BOOKINGS

  const existingBookings =
  JSON.parse(
    localStorage.getItem("bookings")
  ) || [];



  // CREATE NEW BOOKING

  const newBooking = {

    id:Date.now(),

    day:meal.day,

    breakfast:meal.breakfast,

    lunch:meal.lunch,

    dinner:meal.dinner,

    status:"Booked"

  };



  // SAVE TO LOCAL STORAGE

  existingBookings.push(newBooking);

  localStorage.setItem(
    "bookings",
    JSON.stringify(existingBookings)
  );



  // SUCCESS MESSAGE

  alert(
    `${meal.day} meals booked successfully!`
  );
};