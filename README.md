# Library Book Catalogue

A simple library management system built with Node.js, Express.js, React.js, and MongoDB.

## Features

### For Members:
- Browse and search books by title, author, or category
- Borrow available books
- View personal borrow history
- Return borrowed books

### For Admins:
- All member features
- Add, edit, and delete books
- View all borrow records
- Manage user accounts
- Mark books as returned

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: React.js with React Router
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Pure CSS

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/library_catalogue
JWT_SECRET=your_jwt_secret_key_here
```

3. Start MongoDB service on your machine

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

### First Time Setup

1. Register a new account (choose "Admin" role for admin features)
2. Login with your credentials
3. If you're an admin, add some books to the catalogue
4. Start browsing and borrowing books!

### Default Test Data

You can create test accounts:
- **Admin**: email: admin@library.com, password: admin123
- **Member**: email: member@library.com, password: member123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Books
- `GET /api/books` - Get all books (with search)
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Add new book (Admin only)
- `PUT /api/books/:id` - Update book (Admin only)
- `DELETE /api/books/:id` - Delete book (Admin only)

### Borrows
- `POST /api/borrows` - Borrow a book
- `PUT /api/borrows/return/:id` - Return a book
- `GET /api/borrows/my-borrows` - Get user's borrows
- `GET /api/borrows` - Get all borrows (Admin only)

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get single user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)

## Project Structure

```
library-book-catalogue/
├── models/           # MongoDB models
├── routes/           # API routes
├── middleware/       # Authentication middleware
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js      # Main app component
│   │   └── App.css     # Styles
├── server.js         # Main server file
├── package.json      # Backend dependencies
└── README.md
```

## Key Features Explained

### Authentication
- JWT-based authentication
- Role-based access control (Admin/Member)
- Protected routes on both frontend and backend

### Book Management
- CRUD operations for books
- Search functionality by title/author
- Category filtering
- Availability tracking

### Borrowing System
- 14-day borrow period
- Automatic availability updates
- Borrow history tracking
- Return functionality

### Admin Panel
- Tabbed interface for different management tasks
- Real-time data updates
- User-friendly forms and tables

## Future Enhancements

- Email notifications for due dates
- Book reservations
- Fine calculation for overdue books
- Book cover images
- Advanced search filters
- Export functionality
- Dashboard statistics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.