# MessMate - Meal Management System

MessMate is a comprehensive meal management system for hostels/dormitories that allows students to book meals, view menus, and enables administrators to manage meals, track attendance, and analyze waste.

## Features

### For Students
- **User Registration & Login** - Secure authentication with JWT
- **View Weekly Menu** - See breakfast, lunch, and dinner options for each day
- **Book Meals** - Reserve meals in advance with real-time seat availability
- **Manage Bookings** - Cancel bookings as needed
- **Meal History** - Track booked and attended meals
- **QR Code Verification** - QR codes for meal attendance verification

### For Administrators
- **Menu Management** - Create and update weekly menus
- **Meal Creation** - Add meals with available seat capacity
- **Attendance Tracking** - Mark student attendance using QR codes
- **Waste Analytics** - Monitor meal utilization rates and identify waste patterns
- **User Management** - View and manage student accounts
- **Booking Reports** - Generate attendance and booking reports

## Tech Stack

### Backend
- **Node.js & Express** - Server framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **QRCode** - QR code generation

### Frontend
- **React 18** - UI library
- **React Router v6** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

## Project Structure

```
MessMate/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html              # Main HTML
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.js           # Navigation bar
│   │   │   ├── Sidebar.js          # Side navigation
│   │   │   └── MealCard.js         # Meal display component
│   │   ├── pages/                   # Page components
│   │   │   ├── Login.js            # Login page
│   │   │   ├── Register.js         # Registration page
│   │   │   ├── Dashboard.js        # Student dashboard
│   │   │   ├── Admin.js            # Admin dashboard
│   │   │   └── Menu.js             # Menu view page
│   │   ├── context/
│   │   │   └── AuthContext.js      # Authentication context
│   │   ├── services/
│   │   │   └── api.js              # API client
│   │   ├── styles/
│   │   │   └── main.css            # Global styles
│   │   ├── App.js                  # Root component
│   │   ├── index.js                # Entry point
│   │   └── package.json            # Dependencies
│
├── server/                          # Express Backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/                 # Business logic
│   │   ├── authController.js       # Authentication logic
│   │   ├── mealController.js       # Meal management
│   │   └── adminController.js      # Admin operations
│   ├── models/                      # Database schemas
│   │   ├── User.js                 # User model
│   │   ├── Meal.js                 # Meal model
│   │   ├── Booking.js              # Booking model
│   │   └── Menu.js                 # Menu model
│   ├── routes/                      # API routes
│   │   ├── authRoutes.js           # Auth endpoints
│   │   ├── mealRoutes.js           # Meal endpoints
│   │   └── adminRoutes.js          # Admin endpoints
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT verification
│   ├── utils/
│   │   └── qrGenerator.js          # QR code generation
│   ├── server.js                   # Server entry point
│   ├── package.json                # Dependencies
│   └── .env                        # Environment variables
│
└── README.md                       # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/messmate
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)

### Meals
- `GET /api/meals/menu` - Get weekly menu
- `GET /api/meals` - Get available meals (requires auth)
- `POST /api/meals/book` - Book a meal (requires auth)
- `DELETE /api/meals/:bookingId` - Cancel booking (requires auth)
- `GET /api/meals/my-bookings` - Get user's bookings (requires auth)

### Admin
- `POST /api/admin/menu` - Create/update menu (admin only)
- `POST /api/admin/meal` - Create meal (admin only)
- `GET /api/admin/attendance` - Get attendance report (admin only)
- `GET /api/admin/waste-analytics` - Get waste analytics (admin only)
- `GET /api/admin/users` - Get all users (admin only)
- `POST /api/admin/mark-attendance/:bookingId` - Mark attendance (admin only)

## Usage

### Student Workflow
1. Register or login to the application
2. View weekly menu from the Menu page
3. Go to Dashboard to see available meals
4. Click "Book Meal" to reserve a slot
5. View and manage your bookings in the Dashboard
6. Show QR code at meal time for attendance verification

### Admin Workflow
1. Login with admin account
2. Navigate to Admin Panel from sidebar
3. **Analytics Tab** - View meal utilization and waste data
4. **Manage Menu Tab** - Create/update weekly menus
5. **Users Tab** - View all registered students
6. Use QR scanner to mark attendance during meal times

## Authentication

The system uses JWT (JSON Web Tokens) for secure authentication:
- Tokens are stored in localStorage
- Automatically attached to API requests via Authorization header
- Tokens expire after 7 days
- Auto-logout on token expiration

## Database Models

### User
- name, email, password (hashed)
- role (student/admin/manager)
- hostelName, roomNumber, phoneNumber
- subscriptionStatus, subscriptionDates
- mealsBooked (array of booking references)

### Meal
- mealType (breakfast/lunch/dinner)
- date, menu, availableSeats, bookedSeats
- Indexed by date and mealType

### Booking
- user, meal (references)
- status (booked/attended/cancelled)
- bookingDate, attendanceDate
- qrCode, notes

### Menu
- day (Monday-Sunday)
- breakfast, lunch, dinner items
- createdAt, updatedAt

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes with middleware
- Admin-only endpoints with role verification
- CORS enabled for frontend communication
- Input validation on server-side

## Performance Optimizations

- Database indexing on frequently queried fields
- Responsive grid layouts for meal cards
- Lazy loading of menu data
- Efficient state management in React
- API request interceptors for error handling

## Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Tablet (768px to 1024px)
- Mobile (320px to 767px)

## Future Enhancements

- Email notifications for booking confirmations
- SMS alerts for meal reminders
- Payment integration for subscription
- Dietary preferences and allergies tracking
- Feedback/rating system for meals
- Mobile app for iOS/Android
- Push notifications
- Multi-language support
- Batch meal creation
- Advanced analytics dashboard

## Troubleshooting

### Server Won't Start
- Check if MongoDB is running: `mongod`
- Verify MongoDB URI in .env file
- Check if port 5000 is available

### Frontend Won't Connect to Backend
- Ensure backend is running on port 5000
- Check CORS configuration in server.js
- Verify API_BASE_URL in client/src/services/api.js

### Login Issues
- Clear localStorage: `localStorage.clear()`
- Check JWT_SECRET in .env matches server
- Verify user exists in MongoDB

## License

MIT License - feel free to use this project for your needs.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Meal Management! 🍽️**
