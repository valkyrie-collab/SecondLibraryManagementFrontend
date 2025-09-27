// components/TotalBorrowed.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import "./styles/MemberDashboard.css";
import "./styles/TotalBorrowed.css";
// import {
//   User,
//   BookOpen,
//   Wallet,
//   Lock,
//   Settings,
//   HelpCircle,
//   LogOut,
//   LayoutDashboard,
// } from "lucide-react";
import "./styles/MemberDashboard.css"; // Reuse same CSS

function TotalBorrowed() {
  const location = useLocation();
  // const [showBorrowedBooks, setShowBorrowedBooks] = useState(false);
  //const profileName = location.state?.profileName || "Member User";
  const profileName =
  location.state?.profileName || localStorage.getItem("profileName") || "Member User";
  const token = localStorage.getItem("token");
  const [borrowedBookData, setBorrowedBookData] = useState([]);
  useEffect(
      () => {
        const handleBorrowBook = async () => {
      const response = await fetch("http://localhost:8080/transaction/borrowed-book?token="+token,
        {
          method: "GET",
          headers: {"Authorization":"Bearer "+token}
        }
      )

      if (response.ok) {
        const data = await response.json();
        console.log("this is the hand borrow book", data[0].books[0].isbn_no);
        setBorrowedBookData(data);
        console.log(data);
        // setTransactionBookData(data.books)
      } else {
        console.log("response is not ok")
        return ;
      }
  }
  handleBorrowBook();

 }, [token]);

return (
    <div className="page-container">
      <Header />
      <div className="member-dashboard">
        <Sidebar profileName={profileName} />
        <main className="main-content">
          <div className="dashboard-header">
            <h2>Total Borrowed Books 📚</h2>
            <p>Here’s the complete history of books you have borrowed.</p>
          </div>
          <div className="section borrowed-books">
            <div className="table-container">
              <h3>📖 All Borrowed Books</h3>
              <table>
                <thead>
                  <tr>
                    <th>Borrowed Date</th>
                    <th>Returned Date</th>
                    <th>ISBN</th>
                    <th>Title</th>
                    <th>Author</th>
                  </tr>
                </thead>
                <tbody>
                  {borrowedBookData.length > 0 ? (
                    borrowedBookData.map((record, recordIndex) =>
                      record.books.map((book, bookIndex) => (
                        <tr
                          key={`record-${recordIndex}-book-${bookIndex}`}
                        >
                          <td>{new Date(record.issueDate).toLocaleDateString()}</td>
                          <td>{new Date(record.returnDate).toLocaleDateString()}</td>
                          <td>{book.isbn_no}</td>
                          <td>{book.title}</td>
                          <td>{book.author}</td>
                        </tr>
                      ))
                    )
                  ) : (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        No borrowed books found.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default TotalBorrowed;
