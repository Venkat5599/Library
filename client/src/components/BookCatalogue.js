// Book catalogue component - shows all books with search
import React, { useState, useEffect } from 'react';

function BookCatalogue({ user }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  // Get all books
  const fetchBooks = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);

      const response = await fetch(`http://localhost:5000/api/books?${params}`);
      const data = await response.json();

      if (response.ok) {
        setBooks(data);
      } else {
        setError(data.message || 'Failed to fetch books');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    }
    setLoading(false);
  };

  // Borrow a book
  const borrowBook = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/borrows', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ bookId })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Book borrowed successfully!');
        fetchBooks(); // Refresh books to update availability
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to borrow book');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setTimeout(() => setError(''), 3000);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [search, category]);

  const categories = [...new Set(books.map(book => book.category))];

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <div className="main-content">
      <h2>Book Catalogue</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {/* Search and filter */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="category-select"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Books grid */}
      <div className="books-grid">
        {books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          books.map(book => (
            <div key={book._id} className="book-card">
              <h3>{book.title}</h3>
              <p><strong>Author:</strong> {book.author}</p>
              <p><strong>Category:</strong> {book.category}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
              {book.publishedYear && (
                <p><strong>Published:</strong> {book.publishedYear}</p>
              )}
              {book.description && (
                <p><strong>Description:</strong> {book.description}</p>
              )}
              <p><strong>Available:</strong> {book.availableCopies} / {book.totalCopies}</p>

              {user.role === 'member' && (
                <div className="book-actions">
                  <button
                    onClick={() => borrowBook(book._id)}
                    disabled={book.availableCopies === 0}
                    className={`btn btn-small ${book.availableCopies === 0 ? 'btn-danger' : 'btn-success'}`}
                  >
                    {book.availableCopies === 0 ? 'Not Available' : 'Borrow Book'}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BookCatalogue;