import React, { useEffect, useState } from "react";

function BookList() {
  const [books, setBooks] = useState([]);   // holds the list of books
  const [error, setError] = useState(null); // optional: capture fetch errors

useEffect(() => {
  fetch("http://localhost:8080/book-store")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (Array.isArray(data)) setBooks(data);
      else setError("Invalid data received from server.");
    })
    .catch((err) => {
      console.error("Error fetching books:", err);
      setError("Failed to fetch books. Please check backend.");
    });
}, []);


  return (
    <div>
      <h2>Book List</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {Array.isArray(books) && books.length > 0 ? (
          books.map((book) => (
            <li key={book.bookId}>
              <strong>{book.name}</strong> — {book.author} (${book.price})
            </li>
          ))
        ) : (
          <p>No books available</p>
        )}
      </ul>
    </div>
  );
}

export default BookList;

