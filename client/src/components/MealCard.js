import React from 'react';

const MealCard = ({ meal, onBook, booked }) => {
  return (
    <div className="meal-card">
      <div className="meal-header">
        <h3 className="meal-type">{meal.mealType?.toUpperCase()}</h3>
        <span className={`availability ${meal.bookedSeats >= meal.availableSeats ? 'full' : 'available'}`}>
          {meal.bookedSeats}/{meal.availableSeats} booked
        </span>
      </div>
      <div className="meal-content">
        <p className="meal-menu">{meal.menu}</p>
        <p className="meal-date">
          {new Date(meal.date).toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </p>
      </div>
      <div className="meal-footer">
        <button
          className={`book-btn ${booked ? 'booked' : ''} ${meal.bookedSeats >= meal.availableSeats ? 'disabled' : ''}`}
          onClick={() => onBook(meal._id)}
          disabled={booked || meal.bookedSeats >= meal.availableSeats}
        >
          {booked ? 'Already Booked' : meal.bookedSeats >= meal.availableSeats ? 'No Seats' : 'Book Meal'}
        </button>
      </div>
    </div>
  );
};

export default MealCard;
