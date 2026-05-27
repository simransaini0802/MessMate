import React from "react";

import "./MealCard.css";

const MealCard = ({ meal }) => {

  return (

    <div className="meal-card">

      <h2>
        {meal.name}
      </h2>

      <p>
        {meal.description}
      </p>

      <div className="meal-footer">

        <span>
          Seats Left: {meal.seats}
        </span>

        <button>
          Book Meal
        </button>

      </div>

    </div>
  );
};

export default MealCard;