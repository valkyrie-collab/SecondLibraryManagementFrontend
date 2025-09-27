import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./styles/ManageBooks.css";

function ManageBooks() {
  const token = localStorage.getItem("token");
  const [books, setBooks] = useState([]);
  // const [searchTerm, setSearchTerm] = useState("");
  const [editingBook, setEditingBook] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newBook, setNewBook] = useState({
    id: "",
    title: "",
    author: "",
    isbn: "",
    genre: "",
    availability: "Available",
    copies: 1,
  });

  const handleBookFinding = (event) => {
    const findString = event.target.value;
    const fetchBookData = async () => {
      const response = await fetch("http://localhost:8080/book/search-isbn?encoded_title=" + btoa(findString),
        {
          method: "GET",
          headers: {"Authorization":"Bearer " + token},
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("this id data", data);
        setBooks(data);
      } else {
        console.log("response is not working...");
      }

    }

    fetchBookData();
  }

  const handleSaveEdit = () => {
    console.log(editingBook);
    const sendBookData = async () => {
      const response = await fetch("http://localhost:8080/book/edit",
        {
          method: "POST",
          headers: {
            "Content-Type":"application/json",
            "Authorization":"Bearer " + token
          },
          body: JSON.stringify(editingBook)
        }
      );

      if (response.ok) {
        const data = await response.text();
        console.log("this id data", data);
        alert(data);
      } else {
        console.log("response is not working...");
      }

    }

     sendBookData();
  } 

  const handleAddBook = () => {
    console.log(newBook);
    const jsonBody = {
      isbn_no: newBook.isbn, title: newBook.title, author: newBook.author, genre: newBook.genre, availabilty: true, avail_copies: newBook.copies
    };
    const sendBookData = async () => {
      const response = await fetch("http://localhost:8080/book/addnewbook",
        {
          method: "POST",
          headers: {
            "Content-Type":"application/json",
            "Authorization":"Bearer " + token
          },
          body: JSON.stringify(jsonBody)
        }
      );

      if (response.ok) {
        const data = await response.text();
        console.log("this id data", data);
        alert(data);
      } else {
        console.log("response is not working...");
      }

    }

     sendBookData();
  } 
  

  useEffect(() => {
    // Load books from backend here (fetch GET)
    // setBooks with the fetched data
  }, []);

  // Filter books based on search
  // const filteredBooks = books.filter((book) =>
  //   [book.title, book.author, book.isbn, book.genre].some((field) =>
  //     field.toLowerCase().includes(searchTerm.toLowerCase())
  //   )
  // );

  // const saveEdit = () => {
  //   // Send edited book to backend (PUT)
  //   // Update books state accordingly
  //   setEditingBook(null);
  // };

  // const saveNewBook = () => {
  //   // Send newBook to backend (POST)
  //   // Update books state accordingly
  //   setIsAdding(false);
  //   setNewBook({
  //     id: "",
  //     title: "",
  //     author: "",
  //     isbn: "",
  //     genre: "",
  //     availability: "Available",
  //     copies: 1,
  //   });
  // };

  return (
    <div className="page-container">
      <Header />
      <main className="main-content">
        <h2>Manage Books</h2>
        <p>Search, add, edit, or remove books from the library database.</p>

        {/* Search + Add */}
        <div className="search-add-container">
          <input
            type="text"
            className="search-bar"
            placeholder="Search books by title, author, ISBN, or genre..."
            onChange={handleBookFinding}
          />
          <button className="add-btn" onClick={() => setIsAdding(true)}>
            Add Book
          </button>
        </div>

        {/* Books Table */}
        <div className="book-details">
          <h3>📚 Book Details</h3>
          {books.length === 0 ? (
            <p>No matches found</p>
          ) : (
            <table className="book-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>ISBN</th>
                  <th>Genre</th>
                  <th>Availability</th>
                  <th>Copies</th>
                  <th>Edit</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book, index) => (
                  <tr key={index}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.isbn_no}</td>
                    <td>{book.genre}</td>
                    <td>{book.availabilty ? "Available" : "Not Available"}</td>
                    <td>{book.avail_copies}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => setEditingBook({ ...book })}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Edit Popup */}
        {editingBook && (
          <div className="popup">
            <div className="popup-content">
              <h3>Edit Book</h3>
              {Object.keys(editingBook).map((key) => (
                <input
                  key={key}
                  type="text"
                  value={editingBook[key]}
                  onChange={(e) =>
                    setEditingBook({ ...editingBook, [key]: e.target.value })
                  }
                  placeholder={key}
                />
              ))}
              <div className="popup-actions">
                <button onClick={handleSaveEdit} className="save-btn">
                  Save
                </button>
                <button
                  onClick={() => setEditingBook(null)}
                  className="close-btn"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Book Popup */}
        {isAdding && (
          <div className="popup">
            <div className="popup-content">
              <h3>Add New Book</h3>
              {Object.keys(newBook).filter((key) => key !== "id")
              .map((key) => (
                <input
                  key={key}
                  type="text"
                  value={newBook[key]}
                  onChange={(e) =>
                    setNewBook({ ...newBook, [key]: e.target.value })
                  }
                  placeholder={key}
                />
              ))}
              <div className="popup-actions">
                <button onClick={handleAddBook} className="save-btn">
                  Save
                </button>
                <button onClick={() => setIsAdding(false)} className="close-btn">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default ManageBooks;
