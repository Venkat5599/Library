// Admin dashboard component
import React, { useState, useEffect } from 'react';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('books');
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAddBook, setShowAddBook] = useState(false);

  // New book form
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: 1,
    description: '',
    publishedYear: ''
  });

  const token = localStorage.getItem('token');

  // Fetch books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/books');
      const data = await response.json();
      if (response.ok) {
        setBooks(data);
      }
    } catch (error) {
      setError('Failed to fetch books');
    }
    setLoading(false);
  };

  // Fetch borrows
  const fetchBorrows = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/borrows', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setBorrows(data);
      }
    } catch (error) {
      setError('Failed to fetch borrows');
    }
    setLoading(false);
  };

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setUsers(data);
      }
    } catch (error) {
      setError('Failed to fetch users');
    }
    setLoading(false);
  };

  // Add new book
  const addBook = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newBook,
          availableCopies: newBook.totalCopies
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Book added successfully!');
        setNewBook({
          title: '',
          author: '',
          isbn: '',
          category: '',
          totalCopies: 1,
          description: '',
          publishedYear: ''
        });
        setShowAddBook(false);
        fetchBooks();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to add book');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Delete book
  const deleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/books/${bookId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setSuccess('Book deleted successfully!');
        fetchBooks();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to delete book');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Return book (admin can return any book)
  const returnBook = async (borrowId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/borrows/return/${borrowId}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setSuccess('Book returned successfully!');
        fetchBorrows();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to return book');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  useEffect(() => {
    if (activeTab === 'books') fetchBooks();
    else if (activeTab === 'borrows') fetchBorrows();
    else if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="main-content">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        {activeTab === 'books' && (
          <button
            onClick={() => setShowAddBook(!showAddBook)}
            className="btn btn-success"
          >
            {showAddBook ? 'Cancel' : 'Add New Book'}
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          onClick={() => setActiveTab('books')}
          className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
        >
          Manage Books
        </button>
        <button
          onClick={() => setActiveTab('borrows')}
          className={`tab-btn ${activeTab === 'borrows' ? 'active' : ''}`}
        >
          All Borrows
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
        >
          Manage Users
        </button>
      </div>

      {/* Add Book Form */}
      {showAddBook && activeTab === 'books' && (
        <div className="form-container" style={{ maxWidth: '600px', margin: '0 0 2rem 0' }}>
          <h3>Add New Book</h3>
          <form onSubmit={addBook}>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={newBook.title}
                onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Author:</label>
              <input
                type="text"
                value={newBook.author}
                onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>ISBN:</label>
              <input
                type="text"
                value={newBook.isbn}
                onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Category:</label>
              <input
                type="text"
                value={newBook.category}
                onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Total Copies:</label>
              <input
                type="number"
                min="1"
                value={newBook.totalCopies}
                onChange={(e) => setNewBook({...newBook, totalCopies: parseInt(e.target.value)})}
                required
              />
            </div>
            <div className="form-group">
              <label>Published Year:</label>
              <input
                type="number"
                value={newBook.publishedYear}
                onChange={(e) => setNewBook({...newBook, publishedYear: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <textarea
                value={newBook.description}
                onChange={(e) => setNewBook({...newBook, description: e.target.value})}
              />
            </div>
            <button type="submit" className="btn">Add Book</button>
          </form>
        </div>
      )}

      {loading && <div className="loading">Loading...</div>}

      {/* Books Tab */}
      {activeTab === 'books' && !loading && (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Available/Total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book._id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.availableCopies}/{book.totalCopies}</td>
                  <td>
                    <button
                      onClick={() => deleteBook(book._id)}
                      className="btn btn-small btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Borrows Tab */}
      {activeTab === 'borrows' && !loading && (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Book</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {borrows.map(borrow => (
                <tr key={borrow._id}>
                  <td>{borrow.user.name}</td>
                  <td>{borrow.book.title}</td>
                  <td>{formatDate(borrow.borrowDate)}</td>
                  <td>{formatDate(borrow.dueDate)}</td>
                  <td>
                    <span className={`status-badge status-${borrow.status}`}>
                      {borrow.status.charAt(0).toUpperCase() + borrow.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    {borrow.status === 'borrowed' && (
                      <button
                        onClick={() => returnBook(borrow._id)}
                        className="btn btn-small btn-success"
                      >
                        Mark Returned
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && !loading && (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;