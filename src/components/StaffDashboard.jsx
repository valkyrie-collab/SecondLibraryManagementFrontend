// import React, { useEffect, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import Header from "./Header.jsx";
// import Footer from "./Footer.jsx";
// import "./styles/StaffDashboard.css";

// function StaffDashboard() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [staff, setStaff] = useState(null);
//   // const [id, setId] = userState(null);
//   // const [name, setName] = userState(null);
//   // const [email, setEmail] = userState(null);
//   // const [number, setNumber] = userState(null);

//   const role = location.state?.role || "Staff"; // optional role display

//   // useEffect(() => {
//   //   const token = localStorage.getItem("token"); // ensure token is stored at login
//   //   console.log("Token From login staff.. ", token);
//   //   if (token === "") {
//   //     navigate("/login-intimation");
//   //     return;
//   //   }

//   //   axios
//   //     .get(`http://localhost:8080/entity/find-entity?token=${token}`)
//   //     .then((res) => {
//   //       setStaff(res.data); // set the fetched staff/entity
//   //     })
//   //     .catch((err) => {
//   //       console.error("Error fetching staff:", err);
//   //       localStorage.removeItem("token");
//   //       navigate("/login-intimation");
//   //     });
//   // }, [navigate]);
//   useEffect(() => {
//   const token = localStorage.getItem("token"); // ensure token is stored at login
//   console.log("Token From login staff.. ", token);

//   // treat missing or empty string as unauthenticated
//   if (!token) {
//     navigate("/login-intimation");
//     return;
//   }

//   const controller = new AbortController();

//   const url = `http://localhost:8080/entity/find-entity?token=${encodeURIComponent(token)}`;

//   fetch(url, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${token}`,
//     },
//     signal: controller.signal,
//   })
//     .then(async (res) => {
//       console.log("The response is: ", res);
//       console.log("The response data: ", res.data);
//       if (!res.ok) {
//         // try to extract server error message
//         const text = await res.text().catch(() => "");
//         throw new Error(`HTTP ${res.status}${text ? ` - ${text}` : ""}`);
//       }
//       return res.json();
//     })
//     .then((data) => {
//       console.log("The data is: ",data);
//       console.log("Id: ", data.id);
//       setStaff(data);
//     })
//     .catch((err) => {
//       if (err.name === "AbortError") return;
//       console.error("Error fetching staff:", err);
//       localStorage.removeItem("token");
//       navigate("/login-intimation");
//     });

//   return () => controller.abort();
// }, [navigate]);


//   if (!staff) {
//     return <div>Loading Staff Dashboard...</div>;
//   }

//   return (
//     <div className="page-container">
//       <Header />

//       <div className="staff-1">
//          {/* use Sidebar here */}
//         {/* <aside className="member-dashboard-sidebar">
//           <h2>{profileName}</h2>
//           <button className="edit-profile">
//             <User size={18} /> Edit Profile
//           </button>
//           <h2>{profileName}</h2>
//           <h3>
//             <LayoutDashboard size={22} /> Dashboard
//           </h3>

//           <div className="menu">
//             <h3>Menu</h3>
//             <ul>
//               <li>
//                 <BookOpen size={18} /> Borrowing History
//               </li>
//               <li>
//                 <Wallet size={18} /> Fines
//               </li>
//               <li>
//                 <Lock size={18} /> Change Password
//               </li>
//             </ul>
//           </div>

//           <div className="preferences">
//             <h3>Preferences</h3>
//             <ul>
//               <li>
//                 <Settings size={18} /> Account
//               </li>
//               <li>
//                 <HelpCircle size={18} /> Help & Support
//               </li>
//               <li>
//                 <LogOut size={18} /> Log Out
//               </li>
//             </ul>
//           </div>
//         </aside> */}

//         <main className="main-content1">
//           {/* Top: Welcome Section */}
//           <div className="dashboard-header-main">
//             <h2>Welcome back, {staff.id} 👋</h2>
//             <p>Here you will manage book, members and other staff task.</p>
//           </div>

//           {/* Quick Stats */}
//           <div className="quick-stats">
//             {/* Books Borrowed */}

//             <div className="dashboard-boxes">
//               <div
//                 className="dashboard-box"
//                 onClick={() => navigate("/staff/managemembers")}
//               >
//                 <h4>Manage Members</h4>
//                 <h6>Edit every detail of members</h6>
//               </div>

//               <div
//                 className="dashboard-box"
//                 onClick={() => navigate("/staff/managebooks")}
//               >
//                 <h4>Manage Store</h4>
//                 <h6>Edit the details of books</h6>
//               </div>

//               <div className="dashboard-box">
//                 <h4>Manage Monetary</h4>
//                 <h6>Edit monetary issues</h6>
//               </div>
//             </div>
            
//           {/* <div className="stat-card"
//             onClick={() => navigate("/borrowed-books")}
//             style={{ cursor: "pointer" }}
//           >
//               <BookOpen size={34} />
//               <h3>3</h3>
//               <p>Books Borrowed</p>
//           </div> */}
            
//             {/* Pending Fines */}
//             {/* <div className="stat-card"
//             onClick={() => navigate("/pending-fines")}
//             style={{ cursor: "pointer" }}
//             >
//               <Wallet size={34} />
//               <h3>₹50</h3>
//               <p>Pending Fines</p>
//             </div> */}

//             {/* Total Borrowed */}
//             {/* <div className="stat-card"
//             onClick={() => navigate("/total-borrowed")}
//             style={{ cursor: "pointer" }}
//             >
//               <LayoutDashboard size={34} />
//               <h3>12</h3>
//               <p>Total Borrowed</p>
//             </div> */}
//           </div>

//           {/* Conditionally show Borrowed Books */}
//           {/* {showBorrowedBooks && (
//             <div className="section borrowed-books">
//               <h3>📖 Currently Borrowed Books</h3>
//               <table>
//                 <thead>
//                   <tr>
//                     <th>ISBN</th>
//                     <th>Title</th>
//                     <th>Author</th>
//                     <th>Borrowed Date</th>
//                     <th>Due Date</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td>978-0132350884</td>
//                     <td>Clean Code</td>
//                     <td>Robert C. Martin</td>
//                     <td>Aug 15, 2025</td>
//                     <td>Sep 15, 2025</td>
//                     <td>
//                       <span className="status on-time">On Time</span>
//                     </td>
//                   </tr>
//                   <tr>
//                     <td>978-0262033848</td>
//                     <td>Introduction to Algorithms</td>
//                     <td>Cormen</td>
//                     <td>Aug 20, 2025</td>
//                     <td>Sep 10, 2025</td>
//                     <td>
//                       <span className="status overdue">Overdue</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           )} */}

//           {/* Alerts Section */}
//           {/* <div className="alerts">
//             <h3>⏳ Alerts</h3>
//             <div className="alert-card">
//               <p>⚠️ “Data Structures in Java” is due in 2 days!</p>
//             </div>
//             <div className="alert-card">
//               <p>📕 “System Design Basics” is overdue by 1 day!</p>
//             </div>
//           </div> */}
//         </main>
//       </div>

//       <Footer />
//     </div>
//   );
// }



// export default StaffDashboard;
//end of prev code 


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import "./styles/StaffDashboard.css"; // ✅ just import CSS

function StaffDashboard() {
  const navigate = useNavigate();
  // const location = useLocation();

  const [staff, setStaff] = useState(null);
  // const role = location.state?.role || "Staff"; // optional role display

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login-intimation");
      return;
    }

    const controller = new AbortController();
    const url = `http://localhost:8080/entity/find-entity-for-search?token=${encodeURIComponent(token)}`;

    fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`HTTP ${res.status}${text ? ` - ${text}` : ""}`);
        }
        return res.json();
      })
      .then((data) => setStaff(data))
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("Error fetching staff:", err);
        localStorage.removeItem("token");
        navigate("/login-intimation");
      });

    return () => controller.abort();
  }, [navigate]);

  if (!staff) {
    return <div>Loading Staff Dashboard...</div>;
  }

  return (
    <div className="page-container">
      <Header />

      <div className="staff-1">
        <main className="main-content1">
          <div className="dashboard-header-main">
            <h2>Welcome back, {staff.username} 👋</h2>
            <p>Here you will manage book, members and other staff tasks.</p>
          </div>

          <div className="dashboard-boxes">
            <div
              className="dashboard-box"
              onClick={() => navigate("/staff/managemembers")}
            >
              <h4>Manage Members</h4>
              <h6>Edit every detail of members</h6>
            </div>

            <div
              className="dashboard-box"
              onClick={() => navigate("/staff/managebooks")}
            >
              <h4>Manage Store</h4>
              <h6>Edit the details of books</h6>
            </div>

            <div className="dashboard-box">
              <h4>Manage Monetary</h4>
              <h6>Edit monetary issues</h6>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default StaffDashboard;

