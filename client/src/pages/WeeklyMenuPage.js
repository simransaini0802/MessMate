import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/Mess.css';

const WeeklyMenuPage = () => {
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState('Monday');

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await api.get('/meals/weekly-menu');
      setMenuData(response.data);
    } catch (err) {
      console.error('Failed to load menu');
      // Set sample menu if API fails
      setSampleMenu();
    } finally {
      setLoading(false);
    }
  };

  const setSampleMenu = () => {
    const sampleMenu = {
      Monday: [
        { meal: 'Breakfast', items: ['Poha', 'Green Tea', 'Bread Omelette'], time: '7:00 AM - 9:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Dal Makhani', 'Paneer Butter Masala', 'Salad'], time: '12:30 PM - 2:00 PM' },
        { meal: 'Dinner', items: ['Roti', 'Chole Bhature', 'Green Salad'], time: '7:30 PM - 9:00 PM' },
      ],
      Tuesday: [
        { meal: 'Breakfast', items: ['Idli Sambar', 'Coconut Chutney', 'Coffee'], time: '7:00 AM - 9:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Rajma', 'Aloo Gobi', 'Raita'], time: '12:30 PM - 2:00 PM' },
        { meal: 'Dinner', items: ['Roti', 'Mutton Curry', 'Mixed Vegetables'], time: '7:30 PM - 9:00 PM' },
      ],
      Wednesday: [
        { meal: 'Breakfast', items: ['Paratha', 'Curd', 'Milk Tea'], time: '7:00 AM - 9:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Chana Dal', 'Bhindi Do Pyaza', 'Salad'], time: '12:30 PM - 2:00 PM' },
        { meal: 'Dinner', items: ['Roti', 'Chicken Biryani', 'Cucumber Raita'], time: '7:30 PM - 9:00 PM' },
      ],
      Thursday: [
        { meal: 'Breakfast', items: ['Upma', 'Coconut Chutney', 'Tea'], time: '7:00 AM - 9:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Moong Dal', 'Mixed Vegetables', 'Pickle'], time: '12:30 PM - 2:00 PM' },
        { meal: 'Dinner', items: ['Roti', 'Paneer Tikka Masala', 'Green Salad'], time: '7:30 PM - 9:00 PM' },
      ],
      Friday: [
        { meal: 'Breakfast', items: ['Dosa', 'Sambar', 'Coconut Chutney', 'Tea'], time: '7:00 AM - 9:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Arhar Dal', 'Brinjal Fry', 'Salad'], time: '12:30 PM - 2:00 PM' },
        { meal: 'Dinner', items: ['Roti', 'Fish Curry', 'Tomato Rice'], time: '7:30 PM - 9:00 PM' },
      ],
      Saturday: [
        { meal: 'Breakfast', items: ['Aloo Puri', 'Jaggery', 'Tea'], time: '8:00 AM - 10:00 AM' },
        { meal: 'Lunch', items: ['Biryani', 'Raita', 'Salad', 'Dessert'], time: '1:00 PM - 2:30 PM' },
        { meal: 'Dinner', items: ['Naan', 'Butter Chicken', 'Mixed Vegetables'], time: '7:30 PM - 9:00 PM' },
      ],
      Sunday: [
        { meal: 'Breakfast', items: ['Halwa Puri', 'Chole', 'Tea'], time: '8:00 AM - 10:00 AM' },
        { meal: 'Lunch', items: ['Rice', 'Egg Curry', 'Lauki Fry', 'Salad'], time: '1:00 PM - 2:30 PM' },
        { meal: 'Dinner', items: ['Roti', 'Lamb Biryani', 'Salad'], time: '7:30 PM - 9:00 PM' },
      ],
    };
    setMenuData(sampleMenu);
  };

  if (loading) return <div className="page-loader">Loading menu...</div>;

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const currentDayMenu = menuData[selectedDay] || [];

  return (
    <div className="menu-page">
      <div className="page-header">
        <h1>Weekly Mess Menu</h1>
        <p>Check our delicious meals for the week</p>
      </div>

      <div className="menu-container">
        <div className="day-selector">
          {days.map(day => (
            <button
              key={day}
              className={`day-btn ${selectedDay === day ? 'active' : ''}`}
              onClick={() => setSelectedDay(day)}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="menu-content">
          <h2>{selectedDay}'s Menu</h2>
          
          {currentDayMenu.length > 0 ? (
            <div className="meals-schedule">
              {currentDayMenu.map((mealData, idx) => (
                <div key={idx} className="meal-schedule-card">
                  <div className="meal-header">
                    <h3>{mealData.meal}</h3>
                    <span className="meal-time">⏰ {mealData.time}</span>
                  </div>
                  <div className="meal-items">
                    {mealData.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="menu-item">
                        <span className="item-dot">•</span>
                        <span className="item-name">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">No menu available for this day</div>
          )}
        </div>
      </div>

      <div className="menu-info">
        <h3>📝 Notes</h3>
        <ul>
          <li>Menu is subject to change based on ingredient availability</li>
          <li>Inform us about food allergies in advance</li>
          <li>Special meals available for dietary restrictions</li>
          <li>Feedback on menu is always welcome</li>
        </ul>
      </div>
    </div>
  );
};

export default WeeklyMenuPage;
