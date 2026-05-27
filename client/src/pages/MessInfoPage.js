import React from 'react';
import '../styles/Mess.css';

const MessInfoPage = () => {
  return (
    <div className="mess-info-page">
      <div className="page-header">
        <h1>Mess Information & Rules</h1>
        <p>Important information about our mess</p>
      </div>

      <div className="info-container">
        <section className="info-section">
          <h2>About the Mess</h2>
          <div className="info-card">
            <p>
              Our mess provides nutritious and hygienic meals to all hostel residents. 
              We maintain high standards of cleanliness and food quality. Our menu is 
              carefully planned by nutritionists to ensure balanced diet.
            </p>
          </div>
        </section>

        <section className="info-section">
          <h2>Meal Timings</h2>
          <div className="timing-grid">
            <div className="timing-card">
              <h3>Breakfast</h3>
              <p className="time">7:00 AM - 9:00 AM</p>
              <p className="desc">Served at Dining Hall A</p>
            </div>
            <div className="timing-card">
              <h3>Lunch</h3>
              <p className="time">12:30 PM - 2:00 PM</p>
              <p className="desc">Served at Dining Hall A & B</p>
            </div>
            <div className="timing-card">
              <h3>Dinner</h3>
              <p className="time">7:30 PM - 9:00 PM</p>
              <p className="desc">Served at Dining Hall A & B</p>
            </div>
            <div className="timing-card">
              <h3>Snacks</h3>
              <p className="time">4:00 PM - 5:00 PM</p>
              <p className="desc">Available at Canteen</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Mess Rules & Regulations</h2>
          <div className="rules-list">
            <div className="rule-item">
              <span className="rule-number">1</span>
              <div className="rule-content">
                <h4>ID Card Requirement</h4>
                <p>All residents must carry their ID card to the dining hall</p>
              </div>
            </div>
            <div className="rule-item">
              <span className="rule-number">2</span>
              <div className="rule-content">
                <h4>Punctuality</h4>
                <p>Please arrive within meal timings. Late arrivals may not be served</p>
              </div>
            </div>
            <div className="rule-item">
              <span className="rule-number">3</span>
              <div className="rule-content">
                <h4>Cleanliness</h4>
                <p>Keep dining areas clean. Dispose waste in designated bins</p>
              </div>
            </div>
            <div className="rule-item">
              <span className="rule-number">4</span>
              <div className="rule-content">
                <h4>Behavior</h4>
                <p>Maintain discipline and respect other diners</p>
              </div>
            </div>
            <div className="rule-item">
              <span className="rule-number">5</span>
              <div className="rule-content">
                <h4>Leave of Absence</h4>
                <p>Inform the mess manager if you'll be absent for more than a day</p>
              </div>
            </div>
            <div className="rule-item">
              <span className="rule-number">6</span>
              <div className="rule-content">
                <h4>Dietary Preferences</h4>
                <p>Inform about dietary restrictions or allergies in advance</p>
              </div>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Mess Committee Contact</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <h4>Mess Manager</h4>
              <p><strong>Name:</strong> Mr. Ram Kumar</p>
              <p><strong>Phone:</strong> +91-9876543210</p>
              <p><strong>Email:</strong> manager@messmate.com</p>
              <p><strong>Office Hours:</strong> 10 AM - 12 PM</p>
            </div>
            <div className="contact-card">
              <h4>Mess Committee President</h4>
              <p><strong>Name:</strong> Rahul Singh</p>
              <p><strong>Phone:</strong> +91-9876543211</p>
              <p><strong>Email:</strong> president@messmate.com</p>
              <p><strong>Available:</strong> Evening 5-7 PM</p>
            </div>
            <div className="contact-card">
              <h4>Emergency Contact</h4>
              <p><strong>Duty Officer:</strong> +91-9999999999</p>
              <p><strong>24/7 Helpline</strong></p>
              <p><strong>For Food Poisoning:</strong> Inform immediately</p>
              <p><strong>Complaints:</strong> File online</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Billing & Payment</h2>
          <div className="info-card">
            <ul>
              <li>Monthly subscription: ₹2,500</li>
              <li>Semester subscription: ₹15,000 (4 months)</li>
              <li>Payment due by 5th of every month</li>
              <li>Late payment fee: ₹100 per day</li>
              <li>Online payment available 24/7</li>
              <li>Cheque and bank transfer accepted</li>
            </ul>
          </div>
        </section>

        <section className="info-section">
          <h2>Food Quality Standards</h2>
          <div className="standards-grid">
            <div className="standard-card">
              <h4>🥗 Nutritional Balance</h4>
              <p>All meals planned by certified nutritionists</p>
            </div>
            <div className="standard-card">
              <h4>🧼 Hygiene</h4>
              <p>Weekly inspections by health department</p>
            </div>
            <div className="standard-card">
              <h4>🍲 Variety</h4>
              <p>Rotating menu every 2 weeks</p>
            </div>
            <div className="standard-card">
              <h4>✓ Quality Control</h4>
              <p>Taste test by committee before serving</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MessInfoPage;
