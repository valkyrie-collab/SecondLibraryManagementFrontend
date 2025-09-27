// components/Catalog.jsx
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Filter } from "lucide-react";
import "./styles/Catalog.css"; 
import { useState } from "react";

function Catalog() {
  const [genreBook, setGenreBook] = useState([]);
  const [showGrid, setShowGrid] = useState(false);
  const token = localStorage.getItem("token");

  const handleGenre = (event) => {
    setShowGrid(true);
    const selectedGenre = event.target.value;
    const fetchAllGenreRelatedBook = async () => {
      const response = await fetch("http://localhost:8080/book/search-genre?encoded_title="+btoa(selectedGenre), 
        {
          method: "GET",
          headers: {"Authorization":"Bearer "+token},
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setGenreBook(data);
      } else {
        console.log("response is bad");
      }

    }

    fetchAllGenreRelatedBook();

  }

  return (
    <div className="catalog-page">
      <Header />
      <main className="main-content">
        <div className="catalog-header">
          <h2>Library Catalog</h2>
          <Filter size={24} className="filter-icon" />
        </div>

        <p>Here you will see a list of available books (to be implemented).</p>

        {/* Filter Tab Section */}
        <div className="filter-tab">
          <Filter size={20} className="filter-icon" />

          <select>
            <option value="">Filter by Title</option>
            <option value="book1">Book 1</option>
            <option value="book2">Book 2</option>
          </select>

          <select>
            <option value="">Filter by Author</option>
            <option value="author1">Author 1</option>
            <option value="author2">Author 2</option>
          </select>

          <select onChange={handleGenre}>
            <option value="">Filter by Genre</option>
            <option value="sifi">Si-Fi</option>
            <option value="romantic">Romantic</option>
            <option value="action">Action</option>
            <option value="comic">Comic</option>
          </select>
        </div>
        <div>
          {showGrid && (
            <div className="grid-container">
              {genreBook.map((item, index) => (
                <div key={index} className="grid-item">
                  <h3>{item.title}</h3>
                  <p><strong>Author:</strong> {item.author}</p>
                  <p><strong>Genre:</strong> {item.genre}</p>
                  <p>
                    <strong>Availability:</strong> {item.availabilty ? "Available" : "Not Available"}
                  </p>
                  <p><strong>Available Copies:</strong> {item.avail_copies}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Catalog;