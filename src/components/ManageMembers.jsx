import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./styles/ManageMembers.css";

function ManageMembers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState(null);
  const [books, setBooks] = useState([]);
  const [showAddBook, setShowAddBook] = useState(false);
  const [showFines, setShowFines] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [members, setMembers] = useState([]);
  const [fines, setFines] = useState([]);
  const [returnBook, setReturnBook] = useState(false);
  const [borrowBook, setBorrowBook] = useState(false);
  const [borrowedBookData, setBorrowedBookData] = useState([]);
  // const [transactionBookData, setTransactionBookData] = useState([]);
 const token = localStorage.getItem("token");

  // const encodeBase64 = (str) => btoa(unescape(encodeURIComponent(str)));
  const handleSearch = (e) => {
  const value = e.target.value;
  setSearchTerm(value);
  // setResult(null);
    setShowDropdown(true);
  const fetchData = async () => {


   const response = await fetch("http://localhost:8080/entity/find-by-username?id=" + btoa(value), {
     method: "GET",
     headers:{"Authorization": `Bearer ${token}`}
    }
    )


   if (!response.ok) {
    console.log("response is not ok")
    return;
   } else {
    const data = await response.json();
    setMembers(data);
    console.log(data);
   }


  }

  fetchData();

 };

 const handleSelectMember = (member) => {
  setResult(JSON.parse(JSON.stringify(member)));
  const fetchData = async () => {
    const response = await fetch("http://localhost:8080/transaction/find-non-returned-books?token=" + token, 
      {
        method: "GET",
        headers: {"Authorization": `Bearer ${token}`}
      }
    );

    if (!response.ok) {
      console.log("books not present: ")
      return;
    } else {
      const data = await response.json();
      // console.log(data);
      // console.log(data[0].bookDTO.isbn_no);
      setBooks(data);
    }

  }

  const fetchFineData = async () => {
    const response = await fetch("http://localhost:8080/fine/find-fine?token=" + token,
      {
        method: "GET",
        headers: {"Authorization": `Bearer ${token}`}
      }
    );

    if (response.ok) {
      const fineData = await response.json();
      console.log(fineData);
      setFines(fineData)
    } else {
      console.log("no fine given");
      return;
    }

  }

  fetchData();
  fetchFineData();

 }

 const handleAddBook = (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const borrowId = btoa(formData.get("borrowerId"));
  const issueDate = new Date(formData.get("issue"));
  const returnDate = new Date(formData.get("return"));
  const bookOne = formData.get("isbnOne");
  const bookTwo = formData.get("isbnTwo");
  const bookThree = formData.get("isbnThree");
  const numberOfDays = Math.floor((returnDate - issueDate) / (1000 * 60 * 60 * 24));

  const bookData = {
    borrowerId: borrowId, issueDate: issueDate, returnDate: returnDate, 
    numberOfDueDate: numberOfDays, bookIds: [bookOne, bookTwo, bookThree].filter(Boolean)
  };

  const sendBookData = async () => {
    const response = await fetch("http://localhost:8080/transaction/save-transaction?token=" + token, 
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify(bookData)
      }
    );

    if (response.ok) {
      const data = await response.text();
      console.log(data);
      alert(data);
      return;
    } else {
      console.log("books cannot be added");
      return;
    }

  }

  sendBookData();
  setShowAddBook(false)

 }

 const handleReturnBook = (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const transactionId = formData.get("transactionId");
  const lateReason = formData.get("reason");
  const fetchReturnData = async () => {
    const response = await fetch("http://localhost:8080/transaction/return-book?transactionId="+btoa(transactionId)+"&"+"lateReason="+lateReason, 
      {
        method: "POST",
        headers: {
          "Authorization": "Bearer "+token
        },
      }
    );

    if (response.ok) {
      const data = await response.text();
      console.log(data);
      alert(data);
    } else {
      console.log("response not found:")
      return;
    }

  }

  fetchReturnData();
  setReturnBook(false);

 }

 useEffect(() => {
  
  if (borrowBook) {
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
        // setTransactionBookData(data.books)
      } else {
        console.log("response is not ok")
        return ;
      }

    }
    handleBorrowBook();
  }

 }, [borrowBook, token]);

  return (
    <div className="page-container">
      <Header />
      <main className="main-content">
        <h2>Manage Members</h2>

        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search members by name..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-bar"
          />

          {showDropdown && searchTerm && (
            <div className="dropdown-list">
              {members.map((member) => (
                  <div
                    key={member.id}
                    className="dropdown-item"
                    onClick={() => handleSelectMember(member)}
                  >
                    <strong>{member.id}</strong> — <span>{member.name}</span>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="member-details">
          {result ? (
            <div className="member-card">
              <h3>
                {result.id} <small>({result.name})</small>
              </h3>
              <p>
                <strong>Name:</strong> {result.name} <br />
                <strong>Email:</strong> {result.email}
              </p>
              {/* <p>
                <strong>Status:</strong> OK
              </p> */}

              <h4>Books Borrowed</h4>
              {books.length > 0 ? (
                <ul className="books-list">
                  {books.map((book) => (
                    <li key={book.bookDTO.isbn_no}>
                      <strong>{book.bookDTO.title}</strong> (ID: {book.isbn_no})
                      <p>Issue: {new Date(book.issueDate).toString()}</p>
                      <p>Return: {new Date(book.returnDate).toString()}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No books currently borrowed.</p>
              )}

              {fines.length > 0 && (
                <div className="fines-section">
                  <button onClick={() => setShowFines(!showFines)}>
                    {showFines ? "Hide Fine Details" : "View Fine Details"}
                  </button>

                  {showFines && (
                    <ul className="fines-list">
                      {fines.map((fine) => (
                        <li key={fine.id}>
                          <strong>Fine ID:</strong> {fine.id} <br />
                          <strong>Member ID:</strong> {fine.memberId} <br />
                          <strong>Amount:</strong> {fine.amount} <br />
                          <strong>Reason:</strong> {fine.reason} <br />
                          <strong>Status:</strong> {fine.paidStatus}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div className="card-actions">
                <button onClick={() => setReturnBook(true)}>Return Book</button>
                <button onClick={() => setShowAddBook(true)}>Borrow Book</button>
                <button onClick={() => setBorrowBook(true)}>Borrow History</button>
              </div>
            </div>
          ) : (
            <p>Start typing to search for a member.</p>
          )}
        </div>

        {showAddBook && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h3>Borrow New Book</h3>
              <form onSubmit={handleAddBook}>
                <input type="text" name="borrowerId" placeholder="Borrower ID" required />
                <input type="text" name="isbnOne" placeholder="Book ISBN-NO" />
                <input type="text" name="isbnTwo" placeholder="Book ISBN-NO" />
                <input type="text" name="isbnThree" placeholder="Book ISBN-NO" />
                <input type="date" name="issue" required />
                <input type="date" name="return" required />
                <div className="modal-actions">
                  <button type="submit">Borrow</button>
                  <button type="button" onClick={() => setShowAddBook(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {
          returnBook && (
            <div className="modal-overlay">
              <div className="modal-card">
                <h3>Return Book</h3>
                <form onSubmit={handleReturnBook}>
                  <input type="text" name="transactionId" placeholder="Transaction ID" required />
                  <input type="text" name="reason" placeholder="late reason" required />
                  <div className="modal-actions">
                    <button type="submit">Return</button>
                    <button type="button" onClick={() => setReturnBook(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )
        }
        {
          borrowBook && (
            <div className="modal-overlay">
              <div className="modal-card">
                <h3>Return Book</h3>
                {borrowedBookData ? (
                  borrowedBookData.map((record) => (
                    <div key={record.id}>
                      <p>Borrower ID: {record.borrowerId}</p>
                      <p>Issue Date: {record.issueDate}</p>
                      <p>Return Date: {record.dueDate}</p>
                      <p>Return Date: {record.returnDate}</p>
                      <ul>
                        {Array.isArray(record.books) ? (
                          record.books.map((book) => (
                            <div key={book.id}>
                              <p>Book ISBN number: {book.isbn_no}</p>
                              <p>Name of the Book: {book.title}</p>
                            </div>
                            ))
                          ) : (
                            <p>No books found</p>
                          )
                        }
                      </ul>
                    </div>
                  ))
                ) : (
                  <p>Loading borrowed book data...</p>
                )}

              </div>
            </div>
          )
        }
      </main>
      <Footer />
    </div>
  );
}

export default ManageMembers;
// end of previous code 

