// My borrows component - shows user's borrow history
import React, { useState, useEffect } from 'react';

function MyBorrows() {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Get user's borrows
  const fetchBorrows = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/borrows/my-borrows', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setBorrows(data);
      } else {
        setError(data.message || 'Failed to fetch borrows');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    }
    setLoading(false);
  };

  // Return a book
  const returnBook = async (borrowId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/borrows/return/${borrowId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Book returned successfully!');
        fetchBorrows(); // Refresh the list
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to return book');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  useEffect(() => {
    fetchBorrows();
  }, []);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  // Check if book is overdue
  const isOverdue = (dueDate, status) => {
    return status === 'borrowed' && new Date(dueDate) < new Date();
  };

  if (loading) {
    return <div className="loading">Loading your borrows...</div>;
  }

  return (
    <div className="main-content">
      <h2>My Borrowed Books</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {borrows.length === 0 ? (
        <p>You haven't borrowed any books yet.</p>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Book Title</th>
                <th>Author</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {borrows.map(borrow => (
                <tr key={borrow._id}>
                  <td>{borrow.book.title}</td>
                  <td>{borrow.book.author}</td>
                  <td>{formatDate(borrow.borrowDate)}</td>
                  <td>{formatDate(borrow.dueDate)}</td>
                  <td>
                    {borrow.returnDate ? formatDate(borrow.returnDate) : '-'}
                  </td>
                  <td>
                    <span className={`status-badge status-${
                      isOverdue(borrow.dueDate, borrow.status) ? 'overdue' : borrow.status
                    }`}>
                      {isOverdue(borrow.dueDate, borrow.status) ? 'Overdue' : 
                       borrow.status.charAt(0).toUpperCase() + borrow.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    {borrow.status === 'borrowed' && (
                      <button
                        onClick={() => returnBook(borrow._id)}
                        className="btn btn-small btn-success"
                      >
                        Return Book
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyBorrows;