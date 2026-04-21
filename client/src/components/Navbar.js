// Navigation bar component
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, logout }) {
  return (
    <nav className="navbar">
      <h1>Library Catalogue</h1>
      
      <div className="navbar-links">
        <Link to="/catalogue">Books</Link>
        <Link to="/my-borrows">My Borrows</Link>
        {user.role === 'admin' && (
          <Link to="/admin">Admin Panel</Link>
        )}
      </div>

      <div className="navbar-user">
        <div className="user-info">
          Welcome, {user.name} ({user.role})
        </div>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;