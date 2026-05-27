import React,{
  useState
} from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import "../styles/Admin.css";

const Admin = () => {

  const [mealData,setMealData] = useState({

    name:"",
    description:"",
    mealType:"",
    date:""

  });

  const handleChange = (e) => {

    setMealData({

      ...mealData,

      [e.target.name]:
      e.target.value

    });
  };



  const createMeal = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/meals/create",
        mealData
      );

      alert("Meal Created");

      setMealData({

        name:"",
        description:"",
        mealType:"",
        date:""

      });

    } catch (error) {

      console.log(error);

      alert("Failed");
    }
  };

  return (

    <div className="admin-layout">

      <Sidebar />

      <div className="admin-content">

        <Navbar />

        <h1>
          Admin Panel
        </h1>

        <div className="admin-grid">

          <div className="admin-card">

            <h2>
              Add Meal
            </h2>

            <form
              onSubmit={createMeal}
            >

              <input
                type="text"
                name="name"
                placeholder="Meal Name"
                value={mealData.name}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Meal Description"
                value={mealData.description}
                onChange={handleChange}
              />

              <select
                name="mealType"
                value={mealData.mealType}
                onChange={handleChange}
              >

                <option value="">
                  Select Meal Type
                </option>

                <option value="Breakfast">
                  Breakfast
                </option>

                <option value="Lunch">
                  Lunch
                </option>

                <option value="Dinner">
                  Dinner
                </option>

              </select>

              <input
                type="date"
                name="date"
                value={mealData.date}
                onChange={handleChange}
              />

              <button type="submit">
                Create Meal
              </button>

            </form>

          </div>

          <div className="admin-card">

            <h2>
              Quick Analytics
            </h2>

            <div className="analytics-box">

              <h3>
                Total Students
              </h3>

              <p>
                240
              </p>

            </div>

            <div className="analytics-box">

              <h3>
                Today's Bookings
              </h3>

              <p>
                124
              </p>

            </div>

            <div className="analytics-box">

              <h3>
                Food Waste
              </h3>

              <p>
                12%
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Admin;
